"use strict";
// 数据接口回归测试（静态契约）：
// 1) plugin.api 暴露完整的读/写方法与版本；
// 2) CLI 处理器只在能力存在时注册，写出命令支持 dryRun 预览；
// 3) Bases 自定义视图只在 1.10+ 存在 registerBasesView 时注册；
// 4) 写入复用现有数据函数，保留已打开视图的保存与撤销栈，且不绕过 vault 写盘。
// 运行：node tests/data-api.test.js
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const root = path.join(__dirname, "..");
const main = fs.readFileSync(path.join(root, "main.js"), "utf8");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));

// 1) 插件加载时挂载 API，且方法齐全
assert.match(main, /\(this\.api = createGridApi\(this\)\)/, "plugin should expose this.api on load");
for (const method of [
  "describe()",
  "list(options)",
  "schema(target)",
  "query(target, options)",
  "addRow(target, cells, options)",
  "updateRow(target, rowId, cells, options)",
  "updateCell(target, rowId, column, value, options)",
  "deleteRow(target, rowId, options)",
  "batch(target, ops, options)",
]) {
  const name = method.split("(")[0];
  assert.match(
    main,
    new RegExp(`(?:^|\\n)\\s{4}(?:async )?${name}\\(`, "m"),
    `createGridApi should define ${method}`,
  );
}
assert.match(main, /const GRID_API_VERSION = 1;/, "API should declare a version");

// 2) CLI：能力检测 + 命令注册 + dry 预览
assert.match(
  main,
  /function registerGridCliHandlers\(plugin\) \{\s*if \(typeof plugin\.registerCliHandler !== "function"\) return;/,
  "CLI handlers must be skipped when registerCliHandler is unavailable",
);
for (const command of [
  "grid-multitable:list",
  "grid-multitable:query",
  "grid-multitable:schema",
  "grid-multitable:add-row",
  "grid-multitable:update-row",
  "grid-multitable:update-cell",
  "grid-multitable:delete-row",
  "grid-multitable:batch",
]) {
  assert.ok(main.includes(`"${command}"`), `CLI command ${command} should be registered`);
}
assert.match(main, /dryRun: gridCliBool\(params\.dry\)/, "CLI write commands should pass dry=1 to dryRun");
assert.match(main, /function gridApiFormatMarkdownQuery\(result\)/, "query CLI should support markdown output");

// 3) Bases 自定义视图：能力检测与注册
assert.match(
  main,
  /function registerGridBasesView\(plugin\) \{\s*if \(typeof plugin\.registerBasesView !== "function" \|\| typeof N\.BasesView !== "function"\) return;/,
  "Bases view must be skipped when Bases APIs are unavailable",
);
assert.match(
  main,
  /plugin\.registerBasesView\("grid-multitable",\s*\{\s*name: __t\("多维表格", "Grid Multitable"\),/,
  "Bases custom view should register under grid-multitable",
);
assert.match(main, /renderGridBasesView\(\)[\s\S]*?og-bases-table/, "Bases view should render a table");
assert.strictEqual(manifest.minAppVersion, "1.8.7", "optional CLI/Bases integration must not raise minAppVersion");

// 4) 数据写入：复用现有数据层、同步打开视图并保证串行/原子写
assert.match(main, /function gridApiEnqueue\(plugin, key, task\)/, "writes should be queued per file");
assert.match(main, /gridApiFindOpenView\(plugin, file\)[\s\S]*?await openView\.flushSave\(\)/, "reads/writes should flush an open view first");
assert.match(
  main,
  /openView\.commit\(nextDoc\);\s*await openView\.flushSave\(\);/,
  "writes with an open view should commit into the view (preserving undo) then flush",
);
assert.match(main, /plugin\.app\.vault\.process\(file, \(\) => text\)/, "writes without an open view should use vault.process");
assert.match(main, /function gridApiCreateRow\(doc, cells, index\)[\s\S]*?me\(doc, index, now\)/, "addRow should use the existing row factory");
assert.match(
  main,
  /function gridApiUpdateRow\(doc, rowId, cells\)[\s\S]*?gridApiApplyUpdates\(doc, existing\.id, updates, new Date\(\)\.toISOString\(\)\)/,
  "updateRow should apply normalized cell updates to the existing row",
);
assert.match(
  main,
  /function gridApiApplyUpdates\(doc, rowId, updates, now\)[\s\S]*?S\(next, rowId, col\.id, value, now\)/,
  "update should reuse the existing cell update helper",
);
assert.match(main, /function gridApiDeleteRow\(doc, rowId\)[\s\S]*?Lt\(doc, existing\.id\)/, "deleteRow should use the existing delete helper");
assert.match(main, /let rows = _\(doc, state\);/, "query should reuse existing filter/sort/query pipeline");

// 5) 类型安全：只读字段拒绝写入，错误统一结构化
for (const type of ["formula", "autoNumber", "createdTime", "lastModifiedTime"]) {
  assert.ok(main.includes(`type === "${type}"`), `read-only type ${type} should be guarded`);
}
assert.match(main, /throw gridApiError\("READ_ONLY_FIELD"/, "read-only fields should return READ_ONLY_FIELD");
assert.match(main, /throw gridApiError\("INVALID_OPTION"/, "unknown select options should return INVALID_OPTION");
assert.match(main, /function gridApiErrorJson\(e\) \{\s*const code = e && e\.code \? e\.code : "INTERNAL";/, "errors should be structured JSON");

// 6) 测试入口登记
assert.ok(
  pkg.scripts.test.includes("node tests/data-api.test.js"),
  "npm test should include tests/data-api.test.js",
);

console.log("data-api tests passed");