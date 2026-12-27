"use strict";
// 子记录（同表父子记录）回归测试：
// 1) parentId 解析、非法父引用与环清理、v2 往返保留；
// 2) 树遍历顺序、层级编号与折叠；
// 3) 添加子记录、同级插入、提升一级、复制、移动、级联删除；
// 4) API parent 参数、setParent、级联删除与旧调用兼容；
// 5) UI 与 CLI 关键入口静态契约。
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = path.join(__dirname, "..");
const mainSource = fs.readFileSync(path.join(root, "main.js"), "utf8");
const cssSource = fs.readFileSync(path.join(root, "styles.css"), "utf8");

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
    "\n;globalThis.__test = { De, serializeWorkbook, cleanRowParents, collectRowEntries, insertChildRow, insertSiblingRow, outdentRow, tt, Bt, Tt, Lt, Dt, createGridApi, gridApiCreateChildRow, gridApiSetParent };";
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

function makeDoc(rows) {
  return {
    format: "obsidian-grid",
    version: 1,
    columns: [{ id: "c1", name: "名称", type: "text", width: 200 }],
    rows,
  };
}

// 1) 解析与清理
const raw = {
  format: "obsidian-grid",
  version: 2,
  activeSheetId: "s1",
  sheets: [
    {
      id: "s1",
      name: "任务",
      columns: [{ id: "c1", name: "名称", type: "text" }],
      rows: [
        { id: "r1", cells: { c1: "父" } },
        { id: "r2", parentId: "r1", cells: { c1: "子" } },
        { id: "r3", parentId: "missing", cells: { c1: "孤儿" } },
        { id: "r4", parentId: "r4", cells: { c1: "自引用" } },
        { id: "r5", parentId: "r6", cells: { c1: "环 A" } },
        { id: "r6", parentId: "r5", cells: { c1: "环 B" } },
        { id: "r7", parentId: "r2", cells: { c1: "孙" } },
      ],
      views: [{ id: "v1", name: "表格", type: "table", collapsedRows: ["r1", "missing", 3] }],
    },
  ],
};
const parsed = t.De(JSON.stringify(raw));
const rowsById = new Map(parsed.doc.rows.map((r) => [r.id, r]));
assert.strictEqual(rowsById.get("r2").parentId, "r1");
assert.strictEqual(rowsById.get("r7").parentId, "r2");
assert.strictEqual(rowsById.get("r3").parentId, undefined, "orphan parentId should be removed");
assert.strictEqual(rowsById.get("r4").parentId, undefined, "self parentId should be removed");
assert.strictEqual(rowsById.get("r5").parentId, undefined, "cycle parentId should be removed");
assert.strictEqual(rowsById.get("r6").parentId, undefined, "cycle parentId should be removed");
assert.strictEqual(
  JSON.stringify(parsed.doc.views[0].collapsedRows),
  JSON.stringify(["r1"]),
  "collapsedRows should keep valid row ids only",
);
const saved = t.serializeWorkbook(parsed.workbook);
const round = t.De(JSON.stringify(saved));
assert.strictEqual(round.doc.rows.find((r) => r.id === "r2").parentId, "r1");
assert.strictEqual(round.doc.rows.find((r) => r.id === "r7").parentId, "r2");
assert.strictEqual(JSON.stringify(round.doc.views[0].collapsedRows), JSON.stringify(["r1"]));

// 2) 树遍历与折叠
const treeDoc = makeDoc([
  { id: "r1", cells: {} },
  { id: "r2", parentId: "r1", cells: {} },
  { id: "r3", parentId: "r2", cells: {} },
  { id: "r4", cells: {} },
  { id: "r5", parentId: "r4", cells: {} },
]);
let entries = t.collectRowEntries(treeDoc.rows, new Set()).entries;
assert.strictEqual(entries.map((e) => e.row.id).join(","), "r1,r2,r3,r4,r5");
assert.strictEqual(entries.map((e) => e.label).join(","), "1,1.1,1.1.1,2,2.1");
assert.strictEqual(entries.map((e) => e.depth).join(","), "0,1,2,0,1");
assert.strictEqual(entries[0].hasChildren, true);
assert.strictEqual(entries[0].childCount, 1);
assert.strictEqual(entries[1].childCount, 1);
assert.strictEqual(entries[2].hasChildren, false);
assert.strictEqual(entries[2].childCount, 0);
entries = t.collectRowEntries(treeDoc.rows, new Set(["r1"])).entries;
assert.strictEqual(entries.map((e) => e.row.id).join(","), "r1,r4,r5");
assert.strictEqual(entries[0].collapsed, true);
entries = t.collectRowEntries(treeDoc.rows, new Set(["r2"])).entries;
assert.strictEqual(entries.map((e) => e.row.id).join(","), "r1,r2,r4,r5");
assert.strictEqual(entries[1].collapsed, true);
// 过滤后父记录不可见时，子记录提升为顶层显示
entries = t.collectRowEntries([treeDoc.rows[1], treeDoc.rows[2]], new Set()).entries;
assert.strictEqual(entries.map((e) => e.row.id).join(","), "r2,r3");
assert.strictEqual(entries[0].depth, 0);
assert.strictEqual(entries[0].label, "1");
assert.strictEqual(entries[1].label, "1.1");

// 3) 行操作
let res = t.insertChildRow(treeDoc, "r1");
assert.ok(res);
assert.strictEqual(res.row.parentId, "r1");
const idsAfterAdd = res.doc.rows.map((r) => r.id);
assert.ok(idsAfterAdd.indexOf(res.row.id) > idsAfterAdd.indexOf("r3"), "new child should be appended after parent's subtree");
assert.ok(idsAfterAdd.indexOf(res.row.id) < idsAfterAdd.indexOf("r4"), "new child should stay before next root");

const siblingBefore = t.insertSiblingRow(treeDoc, "r2", true);
assert.strictEqual(siblingBefore.row.parentId, "r1");
assert.strictEqual(
  siblingBefore.doc.rows.map((r) => r.id).join(","),
  "r1," + siblingBefore.row.id + ",r2,r3,r4,r5",
);
const siblingAfter = t.insertSiblingRow(treeDoc, "r2", false);
assert.strictEqual(siblingAfter.row.parentId, "r1");
assert.strictEqual(
  siblingAfter.doc.rows.map((r) => r.id).join(","),
  "r1,r2,r3," + siblingAfter.row.id + ",r4,r5",
);

const out1 = t.outdentRow(treeDoc, "r2");
assert.strictEqual(out1.rows.find((r) => r.id === "r2").parentId, undefined);
assert.strictEqual(out1.rows.map((r) => r.id).join(","), "r1,r2,r3,r4,r5");
const out2 = t.outdentRow(treeDoc, "r3");
assert.strictEqual(out2.rows.find((r) => r.id === "r3").parentId, "r1");
assert.strictEqual(out2.rows.map((r) => r.id).join(","), "r1,r2,r3,r4,r5");

const dupParent = t.Tt(treeDoc, "r1");
assert.strictEqual(dupParent.row.parentId, undefined);
assert.strictEqual(dupParent.row.cells.c1, undefined);
assert.ok(dupParent.doc.rows.indexOf(dupParent.row) > dupParent.doc.rows.indexOf("r3"));
const dupChild = t.Tt(treeDoc, "r2");
assert.strictEqual(dupChild.row.parentId, "r1");
assert.ok(dupChild.doc.rows.indexOf(dupChild.row) > dupChild.doc.rows.indexOf("r3"));

const sibDoc = makeDoc([
  { id: "a", parentId: "p", cells: {} },
  { id: "b", parentId: "p", cells: {} },
  { id: "c", parentId: "p", cells: {} },
  { id: "p", cells: {} },
]);
const moved = t.tt(sibDoc, "b", -1);
assert.strictEqual(moved.rows.filter((r) => r.parentId === "p").map((r) => r.id).join(","), "b,a,c");
const dragged = t.Bt(sibDoc, "c", "a", true);
assert.strictEqual(dragged.rows.filter((r) => r.parentId === "p").map((r) => r.id).join(","), "c,a,b");
const cross = t.Bt(sibDoc, "a", "p", true);
assert.strictEqual(cross, sibDoc, "drag across parent levels should be ignored");

const del = t.Lt(treeDoc, "r1");
assert.strictEqual(del.rows.map((r) => r.id).join(","), "r4,r5");
const delMulti = t.Dt(treeDoc, new Set(["r1", "r5"]));
assert.strictEqual(delMulti.rows.map((r) => r.id).join(","), "r4");

// 4) API：parent 添加、查询层级、移动、级联删除、错误码
(async () => {
  const apiDoc = {
    format: "obsidian-grid",
    version: 2,
    activeSheetId: "s1",
    sheets: [
      {
        id: "s1",
        name: "任务",
        columns: [{ id: "c1", name: "名称", type: "text" }],
        rows: [{ id: "r1", cells: { c1: "父任务" }, views: undefined }],
      },
    ],
  };
  delete apiDoc.sheets[0].rows[0].views;
  const { plugin, map } = makePlugin([makeFile("Tree.grid", JSON.stringify(apiDoc))]);
  const api = t.createGridApi(plugin);

  const addRoot = await api.addRow("Tree.grid", { 名称: "根任务" });
  assert.strictEqual(addRoot.row.parentId, null);
  assert.strictEqual(addRoot.row.depth, 0);

  const addChild = await api.addRow("Tree.grid", { 名称: "子任务" }, { parent: "r1" });
  assert.strictEqual(addChild.row.parentId, "r1");
  assert.strictEqual(addChild.row.depth, 1);

  const addGrand = await api.addRow("Tree.grid", { 名称: "孙任务" }, { parent: addChild.row.id });
  assert.strictEqual(addGrand.row.parentId, addChild.row.id);
  assert.strictEqual(addGrand.row.depth, 2);

  const query = await api.query("Tree.grid");
  const qById = new Map(query.rows.map((r) => [r.id, r]));
  assert.strictEqual(qById.get(addChild.row.id).parentId, "r1");
  assert.strictEqual(qById.get(addGrand.row.id).depth, 2);

  const movedRoot = await api.setParent("Tree.grid", addChild.row.id, "");
  assert.strictEqual(movedRoot.row.parentId, null);
  assert.strictEqual(movedRoot.row.depth, 0);
  const movedBack = await api.setParent("Tree.grid", addChild.row.id, "r1");
  assert.strictEqual(movedBack.row.parentId, "r1");

  await assert.rejects(
    () => api.setParent("Tree.grid", "r1", addGrand.row.id),
    (e) => e && e.code === "INVALID_PARENT",
    "moving a parent under its descendant should return INVALID_PARENT",
  );
  await assert.rejects(
    () => api.addRow("Tree.grid", { 名称: "孤儿" }, { parent: "no_such_row" }),
    (e) => e && e.code === "PARENT_NOT_FOUND",
    "unknown parent should return PARENT_NOT_FOUND",
  );

  const delParent = await api.deleteRow("Tree.grid", "r1");
  assert.strictEqual(delParent.deletedRowId, "r1");
  assert.ok(delParent.deletedRowIds.includes("r1"));
  assert.ok(delParent.deletedRowIds.includes(addChild.row.id));
  assert.ok(delParent.deletedRowIds.includes(addGrand.row.id));
  const afterDelete = JSON.parse(map.get("Tree.grid").text);
  assert.strictEqual(afterDelete.sheets[0].rows.length, 1, "only the unrelated root row should remain");

  await api.batch("Tree.grid", [
    { op: "add-row", cells: { 名称: "批量子" }, parent: addRoot.row.id },
    { op: "set-parent", rowId: addRoot.row.id, parent: "" },
  ]);
  const batchSaved = JSON.parse(map.get("Tree.grid").text);
  const batchChild = batchSaved.sheets[0].rows.find((r) => r.cells.c1 === "批量子");
  assert.ok(batchChild);
  assert.strictEqual(batchChild.parentId, addRoot.row.id);

  // 5) UI / CLI 静态契约
  assert.match(mainSource, /addChildRow\(parentId,/);
  assert.match(mainSource, /og-row-child-toggle/);
  assert.match(mainSource, /og-row-add-child/);
  assert.match(mainSource, /og-rd-children/);
  assert.match(mainSource, /collapsedRows/);
  assert.match(mainSource, /"grid-multitable:set-parent"/);
  assert.match(cssSource, /--og-indent/);
  assert.match(cssSource, /\.og-rd-children/);
  assert.match(mainSource, /childCount: kids\.length/);
  assert.match(mainSource, /og-row-sub-controls/);
  assert.match(mainSource, /listTree/);
  assert.match(mainSource, /og-row-child-count/);
  assert.match(cssSource, /border-left: 1px dashed/);
  assert.match(cssSource, /\.og-row\.has-children/);
  assert.match(cssSource, /button\.og-row-child-toggle/);
  assert.match(cssSource, /\.og-row\.is-child \.og-row-num/);

  console.log("subrecords tests passed");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
