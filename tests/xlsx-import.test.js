"use strict";
// XLSX / CSV 导入回归测试：零依赖，Node 18+（需要全局 DecompressionStream / Blob / Response）。
// 运行：node tests/xlsx-import.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");
const assert = require("assert");

const MAIN_PATH = path.join(__dirname, "..", "main.js");
const SOURCE = fs.readFileSync(MAIN_PATH, "utf8");

// 在 vm 中加载 main.js：顶层函数声明会挂到 sandbox，便于直接测试纯函数。
function loadPluginSandbox() {
  const obsidian = new Proxy(
    {},
    {
      get(_t, key) {
        if (key === "__esModule") return false;
        if (typeof key === "string" && /^[A-Z]/.test(key)) return class {};
        return () => {};
      },
    },
  );
  const sandbox = {
    console,
    require(id) {
      if (id === "obsidian") return obsidian;
      throw new Error(`unexpected require: ${id}`);
    },
    module: { exports: {} },
    exports: {},
    setTimeout,
    clearTimeout,
    TextDecoder,
    TextEncoder,
    Blob,
    Response,
    DecompressionStream,
    CompressionStream,
    Uint8Array,
    DataView,
    Buffer,
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(SOURCE, sandbox, { filename: "main.js" });
  return sandbox;
}

const app = loadPluginSandbox();

// ---- 测试用 ZIP 打包（支持 stored / deflate） ----
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function buildZip(files, method = 8) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const f of files) {
    const nameBuf = Buffer.from(f.name, "utf8");
    const raw = Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data, "utf8");
    const crc = crc32(raw);
    const comp = method === 8 ? zlib.deflateRawSync(raw) : raw;
    const m = method === 8 ? 8 : 0;
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6);
    lh.writeUInt16LE(m, 8);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(comp.length, 18);
    lh.writeUInt32LE(raw.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    chunks.push(lh, nameBuf, comp);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(m, 10);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(comp.length, 20);
    ch.writeUInt32LE(raw.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt32LE(offset, 42);
    central.push(ch, nameBuf);
    offset += 30 + nameBuf.length + comp.length;
  }
  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return new Uint8Array(Buffer.concat([...chunks, cd, eocd]));
}

// ---- 示例工作簿：共享字符串 + 富文本/拼音 + 内联字符串 + 公式缓存 + 稀疏单元格 + 日期样式 ----
const XML_HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const SHARED_STRINGS =
  XML_HEAD +
  '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="15" uniqueCount="15">' +
  "<si><t>名称</t></si>" + // 0
  "<si><t>数量</t></si>" + // 1
  "<si><t>截止日期</t></si>" + // 2
  "<si><t>完成</t></si>" + // 3
  "<si><t>备注</t></si>" + // 4
  "<si><t>重量</t></si>" + // 5
  "<si><t>更新时间</t></si>" + // 6
  "<si><t>写周报</t></si>" + // 7
  '<si><r><rPr><b/></rPr><t>A &amp; B</t></r><r><t xml:space="preserve"> &lt;test&gt;</t></r><rPh sb="0" eb="1"><t>拼音</t></rPh></si>' + // 8
  "<si><t>回顾</t></si>" + // 9
  "<si/>" + // 10 空共享字符串
  "</sst>";
const STYLES =
  XML_HEAD +
  '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
  '<numFmts count="2"><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/><numFmt numFmtId="165" formatCode="0.00&quot;kg&quot;"/></numFmts>' +
  '<cellXfs count="5"><xf numFmtId="0"/><xf numFmtId="14"/><xf numFmtId="22"/><xf numFmtId="164" applyNumberFormat="1"/><xf numFmtId="165" applyNumberFormat="1"/></cellXfs>' +
  "</styleSheet>";
const SHEET1 =
  XML_HEAD +
  '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
  '<row r="1">' +
  '<c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>2</v></c>' +
  '<c r="D1" t="s"><v>3</v></c><c r="E1" t="s"><v>4</v></c><c r="F1" t="s"><v>5</v></c><c r="G1" t="s"><v>6</v></c>' +
  "</row>" +
  '<row r="2">' +
  '<c r="A2" t="s"><v>7</v></c><c r="B2"><v>12.5</v></c><c r="C2" s="1"><v>46037</v></c>' +
  '<c r="D2" t="b"><v>1</v></c><c r="E2" t="s"><v>8</v></c><c r="F2" s="4"><v>12.5</v></c>' +
  "</row>" +
  '<row r="3">' +
  '<c r="A3" t="inlineStr"><is><t>内联文本</t></is></c><c r="B3"><f>1+2</f><v>3</v></c><c r="C3" s="3"><v>46037</v></c>' +
  '<c r="D3" t="b"><v>0</v></c><c r="E3" t="str"><f>"x"&amp;"y"</f><v>xy</v></c>' +
  "</row>" +
  '<row r="4">' +
  '<c r="A4" t="s"><v>9</v></c><c r="B4"><v>7</v></c><c r="C4" s="1"><v>46037</v></c>' +
  '<c r="E4" t="e"><v>#DIV/0!</v></c><c r="F4" s="4"><v>8</v></c><c r="G4" s="2"><v>46037.5</v></c>' +
  "</row>" +
  '<row r="5"/>' +
  '<row r="6">' +
  '<c r="A6" t="inlineStr"><is><t>补行</t></is></c><c r="C6" s="1"><v>45000</v></c>' +
  "</row>" +
  "</sheetData></worksheet>";
const SHEET2 =
  XML_HEAD +
  '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
  '<row r="1"><c r="A1" t="inlineStr"><is><t>标题</t></is></c><c r="B1" t="inlineStr"><is><t>值</t></is></c></row>' +
  '<row r="2"><c r="A2" t="inlineStr"><is><t>甲</t></is></c><c r="B2"><v>1</v></c></row>' +
  "</sheetData></worksheet>";
const WORKBOOK =
  XML_HEAD +
  '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
  '<workbookPr/><sheets><sheet name="任务" sheetId="1" r:id="rId1"/><sheet name="备份" sheetId="2" state="hidden" r:id="rId2"/><sheet name="图表" sheetId="3" r:id="rId3"/></sheets></workbook>';
const WB_RELS =
  XML_HEAD +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
  '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>' +
  '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet" Target="chartsheets/sheet1.xml"/>' +
  '<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>' +
  '<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
  "</Relationships>";
const ROOT_RELS =
  XML_HEAD +
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
  "</Relationships>";
function sampleWorkbookFiles() {
  return [
    { name: "[Content_Types].xml", data: XML_HEAD + "<Types/>" },
    { name: "_rels/.rels", data: ROOT_RELS },
    { name: "xl/workbook.xml", data: WORKBOOK },
    { name: "xl/_rels/workbook.xml.rels", data: WB_RELS },
    { name: "xl/sharedStrings.xml", data: SHARED_STRINGS },
    { name: "xl/styles.xml", data: STYLES },
    { name: "xl/worksheets/sheet1.xml", data: SHEET1 },
    { name: "xl/worksheets/sheet2.xml", data: SHEET2 },
  ];
}

const norm = (x) => JSON.parse(JSON.stringify(x));
const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}
function colByName(doc, name) {
  const col = doc.columns.find((c) => c.name === name);
  assert.ok(col, `缺少列：${name}`);
  return col;
}
function rowValue(doc, rowIndex, colName) {
  const col = colByName(doc, colName);
  return doc.rows[rowIndex].cells[col.id];
}

test("xlsx：解析 deflate 压缩的多工作表工作簿（表头、类型、富文本、公式缓存、稀疏单元格、空行）", async () => {
  const bytes = buildZip(sampleWorkbookFiles(), 8);
  const book = await app.parseXlsxWorkbook(bytes);
  assert.deepStrictEqual(
    norm(book.sheets.map((s) => s.name)),
    ["任务", "备份"],
    "应跳过 chartsheet，只保留普通工作表",
  );
  assert.strictEqual(book.sheets[1].hidden, true);
  const res = app.buildXlsxGridDoc(book, 0, true);
  assert.ok(!res.error, res.error);
  const doc = res.doc;
  assert.strictEqual(res.stats.columns, 7);
  assert.strictEqual(res.stats.rows, 4);
  assert.deepStrictEqual(
    norm(doc.columns.map((c) => [c.name, c.type])),
    [
      ["名称", "text"],
      ["数量", "number"],
      ["截止日期", "date"],
      ["完成", "checkbox"],
      ["备注", "text"],
      ["重量", "number"],
      ["更新时间", "text"],
    ],
  );
  assert.strictEqual(rowValue(doc, 0, "名称"), "写周报");
  assert.strictEqual(rowValue(doc, 0, "数量"), 12.5);
  assert.strictEqual(rowValue(doc, 0, "截止日期"), "2026-01-15");
  assert.strictEqual(rowValue(doc, 0, "完成"), true);
  assert.strictEqual(rowValue(doc, 0, "备注"), "A & B <test>", "富文本应拼接并忽略拼音 run");
  assert.strictEqual(rowValue(doc, 0, "重量"), 12.5, "带引号单位的数字格式不应误判为日期");
  assert.strictEqual(rowValue(doc, 0, "更新时间"), undefined);
  assert.strictEqual(rowValue(doc, 1, "名称"), "内联文本");
  assert.strictEqual(rowValue(doc, 1, "数量"), 3, "公式单元格取缓存值");
  assert.strictEqual(rowValue(doc, 1, "截止日期"), "2026-01-15", "自定义 yyyy-mm-dd 样式");
  assert.strictEqual(rowValue(doc, 1, "完成"), false);
  assert.strictEqual(rowValue(doc, 1, "备注"), "xy");
  assert.strictEqual(rowValue(doc, 2, "名称"), "回顾");
  assert.strictEqual(rowValue(doc, 2, "数量"), 7);
  assert.strictEqual(rowValue(doc, 2, "完成"), undefined);
  assert.strictEqual(rowValue(doc, 2, "备注"), undefined, "错误值单元格应留空");
  assert.strictEqual(rowValue(doc, 2, "重量"), 8);
  assert.strictEqual(rowValue(doc, 2, "更新时间"), "2026-01-15 12:00", "日期时间格式按文本保留");
  assert.strictEqual(rowValue(doc, 3, "名称"), "补行", "空行之后的稀疏行仍应导入");
  assert.strictEqual(rowValue(doc, 3, "截止日期"), "2023-03-15");
});

test("xlsx：stored（未压缩）ZIP 也能读取", async () => {
  const bytes = buildZip(sampleWorkbookFiles(), 0);
  const book = await app.parseXlsxWorkbook(bytes);
  assert.strictEqual(book.sheets.length, 2);
  const res = app.buildXlsxGridDoc(book, 0, true);
  assert.strictEqual(res.stats.rows, 4);
  assert.strictEqual(rowValue(res.doc, 0, "截止日期"), "2026-01-15");
});

test("xlsx：选择第 2 个工作表 / 关闭首行表头", async () => {
  const book = await app.parseXlsxWorkbook(buildZip(sampleWorkbookFiles(), 8));
  const sheet2 = app.buildXlsxGridDoc(book, 1, true);
  assert.deepStrictEqual(
    norm(sheet2.doc.columns.map((c) => c.name)),
    ["标题", "值"],
  );
  assert.strictEqual(sheet2.stats.rows, 1);
  const noHeader = app.buildXlsxGridDoc(book, 1, false);
  assert.deepStrictEqual(
    norm(noHeader.doc.columns.map((c) => c.name)),
    ["列 1", "列 2"],
  );
  assert.strictEqual(noHeader.stats.rows, 2);
});

test("xlsx：日期序列号换算（1900 / 1904 纪元与边界）", () => {
  assert.strictEqual(app.excelSerialToDateTime(1, false, false), "1900-01-01");
  assert.strictEqual(app.excelSerialToDateTime(59, false, false), "1900-02-28");
  assert.strictEqual(app.excelSerialToDateTime(60, false, false), null, "1900-02-29 不存在");
  assert.strictEqual(app.excelSerialToDateTime(61, false, false), "1900-03-01");
  assert.strictEqual(app.excelSerialToDateTime(44927, false, false), "2023-01-01");
  assert.strictEqual(app.excelSerialToDateTime(46037, false, false), "2026-01-15");
  assert.strictEqual(app.excelSerialToDateTime(46037.5, false, true), "2026-01-15 12:00");
  assert.strictEqual(app.excelSerialToDateTime(0.5, false, true), "12:00");
  assert.strictEqual(app.excelSerialToDateTime(0, true, false), "1904-01-01");
  assert.strictEqual(app.excelSerialToDateTime(-1, false, false), null);
});

test("xlsx：日期格式识别（内置 / 自定义 / 文本干扰）", () => {
  assert.strictEqual(app.classifyXlsxDateFormat(0, null), null);
  assert.strictEqual(app.classifyXlsxDateFormat(2, null), null);
  assert.strictEqual(app.classifyXlsxDateFormat(14, null), "date");
  assert.strictEqual(app.classifyXlsxDateFormat(22, null), "datetime");
  assert.strictEqual(app.classifyXlsxDateFormat(164, "yyyy-mm-dd"), "date");
  assert.strictEqual(app.classifyXlsxDateFormat(165, "0.00\"kg\""), null);
  assert.strictEqual(app.classifyXlsxDateFormat(166, "[$-409]h:mm AM/PM"), "datetime");
  assert.strictEqual(app.classifyXlsxDateFormat(167, "General"), null);
  assert.strictEqual(app.classifyXlsxDateFormat(168, "[h]:mm:ss"), "datetime");
  assert.strictEqual(app.classifyXlsxDateFormat(169, "0.00"), null);
});

test("xlsx：与插件自身 XLSX 导出往返一致", async () => {
  const csv = app.buildCsvGridDoc(
    "名称,数量,截止日期,完成\n苹果,3,2026-01-15,是\n香蕉,2.5,2026/02/01,否\n",
    ",",
    true,
  );
  assert.ok(!csv.error, csv.error);
  const bytes = app.Ut(csv.doc, "表格");
  const book = await app.parseXlsxWorkbook(bytes);
  const back = app.buildXlsxGridDoc(book, 0, true);
  assert.ok(!back.error, back.error);
  assert.deepStrictEqual(
    norm(back.doc.columns.map((c) => [c.name, c.type])),
    norm(csv.doc.columns.map((c) => [c.name, c.type])),
  );
  assert.strictEqual(back.stats.rows, 2);
  assert.strictEqual(rowValue(back.doc, 0, "名称"), "苹果");
  assert.strictEqual(rowValue(back.doc, 0, "数量"), 3);
  assert.strictEqual(rowValue(back.doc, 0, "截止日期"), "2026-01-15");
  assert.strictEqual(rowValue(back.doc, 0, "完成"), true);
  assert.strictEqual(rowValue(back.doc, 1, "截止日期"), "2026-02-01");
  assert.strictEqual(rowValue(back.doc, 1, "完成"), false);
});

test("xlsx：损坏文件 / 加密工作簿 / 缺工作簿 / 无工作表 给出明确错误", async () => {
  await assert.rejects(() => app.parseXlsxWorkbook(new Uint8Array([1, 2, 3, 4])), /不是有效的 XLSX/);
  await assert.rejects(
    () => app.parseXlsxWorkbook(new Uint8Array([0xd0, 0xcf, 0x11, 0xe0, 1, 2, 3, 4])),
    /不支持加密工作簿或旧版 \.xls/,
  );
  const noWorkbook = buildZip([{ name: "hello.txt", data: "hi" }], 8);
  await assert.rejects(() => app.parseXlsxWorkbook(noWorkbook), /缺少工作簿内容/);
  const noSheets = buildZip(
    [
      { name: "_rels/.rels", data: ROOT_RELS },
      {
        name: "xl/workbook.xml",
        data: XML_HEAD + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets/></workbook>',
      },
      { name: "xl/_rels/workbook.xml.rels", data: XML_HEAD + "<Relationships/>" },
    ],
    8,
  );
  await assert.rejects(() => app.parseXlsxWorkbook(noSheets), /没有可用的工作表/);
  const badBook = app.buildXlsxGridDoc(null, 0, true);
  assert.ok(badBook.error);
});

test("xlsx：空工作表与行列上限沿用 CSV 导入规则", async () => {
  const emptySheet = buildZip(
    [
      { name: "_rels/.rels", data: ROOT_RELS },
      {
        name: "xl/workbook.xml",
        data:
          XML_HEAD +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="空" sheetId="1" r:id="rId1"/></sheets></workbook>',
      },
      {
        name: "xl/_rels/workbook.xml.rels",
        data:
          XML_HEAD +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="/xl/worksheets/sheet1.xml"/></Relationships>',
      },
      { name: "xl/worksheets/sheet1.xml", data: XML_HEAD + "<worksheet><sheetData/></worksheet>" },
    ],
    8,
  );
  const book = await app.parseXlsxWorkbook(emptySheet);
  const emptyRes = app.buildXlsxGridDoc(book, 0, true);
  assert.ok(/没有可导入的数据/.test(emptyRes.error), emptyRes.error);
  const wide = app.buildImportGridDoc([Array.from({ length: 201 }, (_, i) => `c${i}`), Array.from({ length: 201 }, () => "1")], true);
  assert.ok(/最多 200 列/.test(wide.error), wide.error);
  const tall = app.buildImportGridDoc([["名称"], ...Array.from({ length: 50001 }, (_, i) => [`row${i}`])], true);
  assert.ok(/最多 50000 行/.test(tall.error), tall.error);
});

test("csv：现有 CSV / TSV 解析回归（类型推断、未闭合引号提示保留）", () => {
  const res = app.buildCsvGridDoc('名称,数量,日期,勾选\n"苹果, 红",3,2026-01-15,是\n"带""引号",2.5,2026/02/01,否\n', ",", true);
  assert.ok(!res.error, res.error);
  assert.strictEqual(res.unclosed, false);
  assert.deepStrictEqual(
    norm(res.doc.columns.map((c) => [c.name, c.type])),
    [
      ["名称", "text"],
      ["数量", "number"],
      ["日期", "date"],
      ["勾选", "checkbox"],
    ],
  );
  assert.strictEqual(rowValue(res.doc, 0, "名称"), "苹果, 红");
  assert.strictEqual(rowValue(res.doc, 1, "名称"), '带"引号');
  assert.strictEqual(rowValue(res.doc, 1, "数量"), 2.5);
  const tsv = app.buildCsvGridDoc("a\tb\n1\t2\n", "\t", true);
  assert.strictEqual(tsv.stats.columns, 2);
  const unclosed = app.buildCsvGridDoc('a,b\n"未闭合,1\n', ",", true);
  assert.strictEqual(unclosed.unclosed, true);
});


test("xlsx：单元格边界（空共享字符串索引、布尔空白、ISO 日期不截断、科学计数法数字）", async () => {
  const ss =
    XML_HEAD +
    '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="1" uniqueCount="1"><si><t>不应出现</t></si></sst>';
  const sheet =
    XML_HEAD +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="inlineStr"><is><t>空串</t></is></c><c r="B1" t="inlineStr"><is><t>布尔</t></is></c>' +
    '<c r="C1" t="inlineStr"><is><t>ISO时间</t></is></c><c r="D1" t="inlineStr"><is><t>科学计数</t></is></c></row>' +
    '<row r="2"><c r="A2" t="s"><v></v></c><c r="B2" t="b"><v> 1 </v></c>' +
    '<c r="C2" t="d"><v>2026-01-15T12:34:56</v></c><c r="D2"><v>1.5e-7</v></c></row>' +
    '<row r="3"><c r="A3" t="s"><v>0</v></c><c r="B3" t="b"><v> false </v></c>' +
    '<c r="C3" t="d"><v>2026-01-16</v></c><c r="D3"><v>2.5E+3</v></c></row>' +
    "</sheetData></worksheet>";
  const files = [
    { name: "_rels/.rels", data: ROOT_RELS },
    {
      name: "xl/workbook.xml",
      data:
        XML_HEAD +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><workbookPr/><sheets><sheet name="边界" sheetId="1" r:id="rId1"/></sheets></workbook>',
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      data:
        XML_HEAD +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>',
    },
    { name: "xl/sharedStrings.xml", data: ss },
    { name: "xl/worksheets/sheet1.xml", data: sheet },
  ];
  const book = await app.parseXlsxWorkbook(buildZip(files, 8));
  const res = app.buildXlsxGridDoc(book, 0, true);
  assert.ok(!res.error, res.error);
  assert.deepStrictEqual(
    norm(res.doc.columns.map((c) => [c.name, c.type])),
    [
      ["空串", "text"],
      ["布尔", "checkbox"],
      ["ISO时间", "text"],
      ["科学计数", "number"],
    ],
  );
  assert.strictEqual(rowValue(res.doc, 0, "空串"), undefined, "空索引不应误取首个共享字符串");
  assert.strictEqual(rowValue(res.doc, 1, "空串"), "不应出现");
  assert.strictEqual(rowValue(res.doc, 0, "布尔"), true, "布尔值应允许首尾空白");
  assert.strictEqual(rowValue(res.doc, 1, "布尔"), false);
  assert.strictEqual(rowValue(res.doc, 0, "ISO时间"), "2026-01-15T12:34:56", "t=d 的日期时间不应被截断");
  assert.strictEqual(rowValue(res.doc, 1, "ISO时间"), "2026-01-16");
  assert.strictEqual(rowValue(res.doc, 0, "科学计数"), 1.5e-7, "科学计数法数值应识别为数字");
  assert.strictEqual(rowValue(res.doc, 1, "科学计数"), 2500);
  assert.strictEqual(app.plainXlsxNumberText("1e+21"), "1000000000000000000000");
  assert.strictEqual(app.plainXlsxNumberText("-2.5E-3"), "-0.0025");
  assert.strictEqual(app.plainXlsxNumberText("12.5"), "12.5");
});

test("xlsx：1904 日期纪元与序列号上限", async () => {
  assert.strictEqual(app.excelSerialToDateTime(2958465, false, false), "9999-12-31");
  assert.strictEqual(app.excelSerialToDateTime(2958466, false, false), null, "超出 9999 年应返回 null");
  const sheet =
    XML_HEAD +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="inlineStr"><is><t>日期</t></is></c></row>' +
    '<row r="2"><c r="A2" s="1"><v>0</v></c></row>' +
    '<row r="3"><c r="A3" s="1"><v>1</v></c></row>' +
    "</sheetData></worksheet>";
  const styles =
    XML_HEAD +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cellXfs count="2"><xf numFmtId="0"/><xf numFmtId="14"/></cellXfs></styleSheet>';
  const files = [
    { name: "_rels/.rels", data: ROOT_RELS },
    {
      name: "xl/workbook.xml",
      data:
        XML_HEAD +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><workbookPr date1904="1"/><sheets><sheet name="纪元" sheetId="1" r:id="rId1"/></sheets></workbook>',
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      data:
        XML_HEAD +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    },
    { name: "xl/styles.xml", data: styles },
    { name: "xl/worksheets/sheet1.xml", data: sheet },
  ];
  const book = await app.parseXlsxWorkbook(buildZip(files, 8));
  const res = app.buildXlsxGridDoc(book, 0, true);
  assert.ok(!res.error, res.error);
  assert.strictEqual(rowValue(res.doc, 0, "日期"), "1904-01-01");
  assert.strictEqual(rowValue(res.doc, 1, "日期"), "1904-01-02");
});

test("xlsx：解压体积上限保护（声明体积超限时拒绝）", async () => {
  const bytes = buildZip(sampleWorkbookFiles(), 8);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= 0; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  assert.ok(eocd >= 0);
  let p = view.getUint32(eocd + 16, true);
  const count = view.getUint16(eocd + 10, true);
  for (let n = 0; n < count; n++) {
    const nameLen = view.getUint16(p + 28, true),
      extraLen = view.getUint16(p + 30, true),
      commentLen = view.getUint16(p + 32, true);
    const name = Buffer.from(bytes.subarray(p + 46, p + 46 + nameLen)).toString("utf8");
    if (name === "xl/worksheets/sheet1.xml") view.setUint32(p + 24, 300 * 1024 * 1024, true);
    p += 46 + nameLen + extraLen + commentLen;
  }
  await assert.rejects(() => app.parseXlsxWorkbook(bytes), /XLSX 内容过大/);
});

(async () => {
  let failed = 0;
  for (const t of tests) {
    try {
      await t.fn();
      console.log(`ok - ${t.name}`);
    } catch (err) {
      failed += 1;
      console.error(`FAIL - ${t.name}\n  ${(err && err.stack) || err}`);
    }
  }
  console.log(`\n${tests.length - failed}/${tests.length} passed`);
  process.exit(failed ? 1 : 0);
})();