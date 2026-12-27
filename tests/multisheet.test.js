"use strict";
// 多工作表回归测试：
// 1) v1 单表文件自动包装为 v2 工作簿，v2 保存结构稳定；
// 2) 每个 Sheet 的字段、行、视图彼此独立；
// 3) API 支持 sheet 参数（名称或 ID），缺省使用活动/首个 Sheet，并兼容旧调用；
// 4) CLI 所有相关命令透传 sheet 参数。
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = path.join(__dirname, "..");
const mainSource = fs.readFileSync(path.join(root, "main.js"), "utf8");

function loadPlugin() {
  const obsidian = {
    getLanguage: () => "zh",
    FileView: class {},
    Modal: class {},
    FuzzySuggestModal: class {},
    Plugin: class {},
    PluginSettingTab: class {},
    TFile: class {},
    TFolder: class {},
    Notice: class {},
    Menu: class {},
    Setting: class {},
    Platform: { isMobile: false, isDesktop: true },
  };
  const nodeStub = {
    setAttribute() {},
    appendChild() {},
    addEventListener() {},
    classList: { add() {}, remove() {}, toggle() {} },
    style: {},
  };
  const docStub = {
    createElementNS: () => ({ ...nodeStub }),
    createElement: () => ({ ...nodeStub }),
    body: {},
    querySelector: () => null,
  };
  const ctx = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Promise,
    Date,
    Math,
    JSON,
    Object,
    Array,
    Set,
    Map,
    RegExp,
    Error,
    Number,
    String,
    Boolean,
    Symbol,
    WeakMap,
    TextDecoder,
    TextEncoder,
    Uint8Array,
    Buffer,
    require: (name) => {
      if (name === "obsidian") {
        return new Proxy(obsidian, {
          get(target, key) {
            if (key in target) return target[key];
            return class {};
          },
        });
      }
      throw new Error(`Unexpected require: ${name}`);
    },
    module: { exports: {} },
    exports: {},
    window: {
      setTimeout,
      clearTimeout,
      matchMedia: () => ({ matches: false, addEventListener() {} }),
      addEventListener() {},
    },
    activeDocument: docStub,
    document: docStub,
    navigator: { userAgent: "node" },
  };
  ctx.globalThis = ctx;
  const source =
    mainSource +
    "\n;globalThis.__test = { De, serializeWorkbook, createWorkbookFromSheetDoc, emptyWorkbookDoc, createGridApi, gridApiReadWorkbook, gridApiResolveSheet };";
  vm.runInNewContext(source, ctx, { filename: "main.js" });
  return ctx.__test;
}

function makeFile(pathname, text) {
  return {
    path: pathname,
    basename: path.posix.basename(pathname, ".grid"),
    extension: "grid",
    parent: { path: path.posix.dirname(pathname) === "." ? "" : path.posix.dirname(pathname) },
    text,
  };
}

function makePlugin(files) {
  const map = new Map(files.map((f) => [f.path, f]));
  const vault = {
    getFiles: () => Array.from(map.values()),
    getAbstractFileByPath: (p) => map.get(p) || null,
    read: async (file) => map.get(file.path).text,
    modify: async (file, text) => {
      map.get(file.path).text = text;
    },
    process: async (file, fn) => {
      map.get(file.path).text = fn(map.get(file.path).text);
      return map.get(file.path).text;
    },
  };
  const plugin = {
    app: { vault, workspace: { getLeavesOfType: () => [] } },
    settings: { applyTemplateToBlank: true, lastViews: {}, language: "zh" },
  };
  return { plugin, map };
}

const t = loadPlugin();

// 1) v1 兼容与 v2 序列化
const legacy = {
  format: "obsidian-grid",
  version: 1,
  columns: [{ id: "c1", name: "名称", type: "text" }],
  rows: [{ id: "r1", cells: { c1: "旧数据" } }],
};
const parsedLegacy = t.De(JSON.stringify(legacy));
assert.strictEqual(parsedLegacy.legacy, true);
assert.strictEqual(parsedLegacy.workbook.version, 2);
assert.strictEqual(parsedLegacy.workbook.sheets.length, 1);
assert.strictEqual(parsedLegacy.doc.name, "工作表 1");
assert.strictEqual(parsedLegacy.doc.rows[0].cells.c1, "旧数据");
const legacySaved = t.serializeWorkbook(parsedLegacy.workbook);
assert.strictEqual(legacySaved.version, 2);
assert.strictEqual(legacySaved.sheets.length, 1);
assert.strictEqual(legacySaved.sheets[0].rows[0].cells.c1, "旧数据");

// 2) v2 多 Sheet 解析与往返：字段、行、视图互相独立
const v2raw = {
  format: "obsidian-grid",
  version: 2,
  activeSheetId: "s_b",
  sheets: [
    {
      id: "s_a",
      name: "任务",
      columns: [{ id: "ca", name: "标题", type: "text" }],
      rows: [{ id: "ra", cells: { ca: "A 行" } }],
      views: [{ id: "va", name: "任务表格", type: "table" }],
    },
    {
      id: "s_b",
      name: "客户",
      announcement: "只属于客户表",
      columns: [
        { id: "cb1", name: "客户名", type: "text" },
        { id: "cb2", name: "金额", type: "number" },
      ],
      rows: [{ id: "rb", cells: { cb1: "甲公司", cb2: 100 } }],
      views: [{ id: "vb", name: "客户看板", type: "kanban" }],
    },
  ],
};
const parsedV2 = t.De(JSON.stringify(v2raw));
assert.strictEqual(parsedV2.doc.id, "s_b");
assert.strictEqual(parsedV2.workbook.sheets.length, 2);
assert.strictEqual(
  JSON.stringify(parsedV2.workbook.sheets[0].columns.map((c) => c.name)),
  JSON.stringify(["标题"]),
);
assert.strictEqual(
  JSON.stringify(parsedV2.workbook.sheets[1].columns.map((c) => c.name)),
  JSON.stringify(["客户名", "金额"]),
);
assert.strictEqual(parsedV2.workbook.sheets[0].announcement, undefined);
assert.strictEqual(parsedV2.workbook.sheets[1].announcement, "只属于客户表");
const roundtrip = t.De(JSON.stringify(t.serializeWorkbook(parsedV2.workbook)));
assert.strictEqual(roundtrip.doc.id, "s_b");
assert.strictEqual(roundtrip.workbook.sheets[0].views[0].name, "任务表格");
assert.strictEqual(roundtrip.workbook.sheets[1].views[0].type, "kanban");

// 重名 Sheet 自动去重；缺失的 id/name 自动补齐
const messy = t.De(
  JSON.stringify({
    format: "obsidian-grid",
    version: 2,
    sheets: [
      { name: "同名", columns: [], rows: [] },
      { name: "同名", columns: [], rows: [] },
      { columns: [], rows: [] },
    ],
  }),
);
assert.strictEqual(new Set(messy.workbook.sheets.map((s) => s.id)).size, 3);
assert.strictEqual(messy.workbook.sheets[0].name, "同名");
assert.ok(messy.workbook.sheets[1].name !== "同名");
assert.ok(messy.workbook.sheets[2].name);

// 导入单表文档包装为单工作表工作簿（工作表以文件名为名）
const wrapped = t.createWorkbookFromSheetDoc(legacy, "导入表");
const wrappedSaved = t.serializeWorkbook(wrapped.workbook);
assert.strictEqual(wrappedSaved.version, 2);
assert.strictEqual(wrappedSaved.sheets.length, 1);
assert.strictEqual(wrappedSaved.sheets[0].name, "导入表");
assert.strictEqual(wrappedSaved.sheets[0].rows[0].cells.c1, "旧数据");

// 3) API 多 Sheet 读写与旧调用兼容
(async () => {
  const { plugin, map } = makePlugin([makeFile("Demo.grid", JSON.stringify(legacy))]);
  const api = t.createGridApi(plugin);

  const listBefore = await api.list();
  assert.strictEqual(listBefore.count, 1);
  assert.strictEqual(listBefore.grids[0].sheetCount, 1);
  assert.strictEqual(listBefore.grids[0].rows, 1);
  assert.strictEqual(listBefore.grids[0].sheets[0].name, "工作表 1");

  const schemaLegacy = await api.schema("Demo.grid");
  assert.strictEqual(schemaLegacy.sheets.length, 1);
  assert.strictEqual(schemaLegacy.columns[0].name, "名称");

  // 旧调用无 sheet：写到活动/首个 Sheet，并把 v1 文件升级为 v2
  const added = await api.addRow("Demo.grid", { 名称: "新任务" });
  assert.strictEqual(added.sheet.name, "工作表 1");
  const diskAfterAdd = JSON.parse(map.get("Demo.grid").text);
  assert.strictEqual(diskAfterAdd.version, 2);
  assert.strictEqual(diskAfterAdd.sheets.length, 1);
  assert.strictEqual(diskAfterAdd.sheets[0].rows.length, 2);

  // 准备两张字段结构完全不同的 Sheet
  const multiRaw = {
    format: "obsidian-grid",
    version: 2,
    activeSheetId: "s_a",
    sheets: [
      {
        id: "s_a",
        name: "任务",
        columns: [{ id: "ca", name: "标题", type: "text" }],
        rows: [{ id: "ra", cells: { ca: "A 行" } }],
      },
      {
        id: "s_b",
        name: "客户",
        columns: [
          { id: "cb1", name: "客户名", type: "text" },
          { id: "cb2", name: "金额", type: "number" },
        ],
        rows: [{ id: "rb", cells: { cb1: "甲公司", cb2: 100 } }],
      },
    ],
  };
  const multiFile = makeFile("Multi.grid", JSON.stringify(multiRaw));
  map.set(multiFile.path, multiFile);
  const multiApi = t.createGridApi(plugin);

  const schemaB = await multiApi.schema("Multi.grid", { sheet: "客户" });
  assert.strictEqual(schemaB.sheet.name, "客户");
  assert.strictEqual(JSON.stringify(schemaB.columns.map((c) => c.name)), JSON.stringify(["客户名", "金额"]));
  assert.strictEqual(schemaB.sheets.length, 2);

  const qB = await multiApi.query("Multi.grid", { sheet: "客户" });
  assert.strictEqual(qB.sheet.name, "客户");
  assert.strictEqual(qB.total, 1);
  assert.strictEqual(qB.rows[0].display["客户名"], "甲公司");

  // 写非活动 Sheet：只改目标 Sheet，另一张字段与行保持不变
  const addB = await multiApi.addRow("Multi.grid", { 客户名: "乙公司", 金额: 200 }, { sheet: "客户" });
  assert.strictEqual(addB.sheet.id, "s_b");
  let disk = JSON.parse(map.get("Multi.grid").text);
  assert.strictEqual(disk.activeSheetId, "s_a");
  assert.strictEqual(JSON.stringify(disk.sheets[0].columns.map((c) => c.name)), JSON.stringify(["标题"]));
  assert.strictEqual(disk.sheets[0].rows.length, 1);
  assert.strictEqual(JSON.stringify(disk.sheets[1].columns.map((c) => c.name)), JSON.stringify(["客户名", "金额"]));
  assert.strictEqual(disk.sheets[1].rows.length, 2);

  // 写活动 Sheet（无 sheet 参数）与按 ID 更新/批量/删除
  const addA = await multiApi.addRow("Multi.grid", { 标题: "A 新行" });
  assert.strictEqual(addA.sheet.id, "s_a");
  const newRowA = addA.row.id;
  const updB = await multiApi.updateCell("Multi.grid", "rb", "金额", 150, { sheet: "s_b" });
  assert.strictEqual(updB.sheet.id, "s_b");
  const batchA = await multiApi.batch(
    "Multi.grid",
    [{ op: "update-cell", rowId: newRowA, column: "标题", value: "A 批量改" }],
    { sheet: "任务" },
  );
  assert.strictEqual(batchA.sheet.id, "s_a");
  disk = JSON.parse(map.get("Multi.grid").text);
  assert.strictEqual(disk.sheets[1].rows.find((r) => r.id === "rb").cells.cb2, 150);
  assert.strictEqual(disk.sheets[0].rows.find((r) => r.id === newRowA).cells.ca, "A 批量改");

  // dryRun 不写盘
  const textBeforeDry = map.get("Multi.grid").text;
  const dry = await multiApi.addRow("Multi.grid", { 客户名: "丙公司" }, { sheet: "客户", dryRun: true });
  assert.strictEqual(dry.dry, true);
  assert.strictEqual(map.get("Multi.grid").text, textBeforeDry);

  // 未知 Sheet 给出结构化错误
  await assert.rejects(
    () => multiApi.query("Multi.grid", { sheet: "不存在" }),
    (err) => err && err.code === "SHEET_NOT_FOUND",
  );

  // 删除行只影响指定 Sheet
  const delB = await multiApi.deleteRow("Multi.grid", "rb", { sheet: "客户" });
  assert.strictEqual(delB.sheet.id, "s_b");
  disk = JSON.parse(map.get("Multi.grid").text);
  assert.strictEqual(disk.sheets[0].rows.length, 2);
  assert.strictEqual(disk.sheets[1].rows.length, 1);

  // 4) CLI 透传 sheet 参数（静态契约）
  for (const fn of ["api.query", "api.schema", "api.addRow", "api.updateRow", "api.updateCell", "api.deleteRow", "api.batch"]) {
    assert.ok(mainSource.includes(fn), `should call ${fn}`);
  }
  const cliSheetCount = (mainSource.match(/sheet: params\.sheet/g) || []).length;
  assert.ok(cliSheetCount >= 7, "all sheet-aware CLI handlers should pass sheet param");
  assert.match(mainSource, /name: "og-sheet-tab|og-sheet-tab/, "sheet tab class should exist");
  assert.match(mainSource, /renderSheetTabs\(\)/, "view should render sheet tabs");
  assert.match(mainSource, /SHEET_NOT_FOUND/, "API should report unknown sheet errors");
  const posGridShell = mainSource.indexOf('this.gridWrapEl = this.contentEl.createDiv');
  const posSheetBar = mainSource.indexOf('this.sheetBarEl = this.contentEl.createDiv');
  const posFooter = mainSource.indexOf('this.footerEl = this.contentEl.createDiv');
  assert.ok(
    posGridShell > 0 && posGridShell < posSheetBar && posSheetBar < posFooter,
    "sheet tabs should be created at the bottom, after the grid and before the footer",
  );
  assert.doesNotMatch(
    mainSource,
    /blurPendingEditor\(\) \{\s*this\.blurPendingEditor\(\)/,
    "blurPendingEditor must not recurse into itself",
  );

  console.log("multisheet tests passed");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
