"use strict";
const _e = Object.defineProperty;
const Kt = Object.getOwnPropertyDescriptor;
const Xt = Object.getOwnPropertyNames;
const Yt = Object.prototype.hasOwnProperty;
const jt = (o, i) => {
    for (const e in i) _e(o, e, { get: i[e], enumerable: !0 });
  },
  Zt = (o, i, e, t) => {
    if ((i && typeof i == "object") || typeof i == "function")
      for (let n of Xt(i))
        !Yt.call(o, n) &&
          n !== e &&
          _e(o, n, { get: () => i[n], enumerable: !(t = Kt(i, n)) || t.enumerable });
    return o;
  };
const Qt = (o) => Zt(_e({}, "__esModule", { value: !0 }), o);
const Gn = {};
jt(Gn, { default: () => $e });
module.exports = Qt(Gn);
const N = require("obsidian");
const E = require("obsidian");
let CURRENT_LANG = "zh";
function isSimplifiedChinese(e) {
  return /^zh/i.test(String(e || "").trim());
}
function detectObsidianLanguage() {
  try {
    const e = typeof E.getLanguage == "function" ? E.getLanguage() : null;
    if (e) return e;
  } catch { /* ignore */ }
  return navigator.language || "en";
}
function initLanguage(e) {
  CURRENT_LANG =
    e === "zh" || e === "en" ? e : isSimplifiedChinese(detectObsidianLanguage()) ? "zh" : "en";
}
function winOf(o) {
  return (
    (o && (o.win || (o.ownerDocument && o.ownerDocument.defaultView))) ||
    (typeof window < "u" ? window : null)
  );
}
function isNode(o) {
  return !!o && typeof o.nodeType == "number";
}
function isEl(o) {
  return !!o && o.nodeType === 1;
}
function __t(e, t) {
  return CURRENT_LANG === "en"
    ? t !== void 0
      ? t
      : Object.prototype.hasOwnProperty.call(EN_UI, e)
        ? EN_UI[e]
        : e
    : e;
}
const EN_UI = {
  "1 分组": "1 Group",
  "1 排序": "1 Sort",
  "Excel 工作簿": "Excel Workbook",
  "ZIP 压缩包": "ZIP Archive",
  一: "Mon",
  一般: "Normal",
  三: "Wed",
  上一年: "Previous year",
  上一条记录: "Previous record",
  上个月: "Previous month",
  上移: "Move up",
  下一年: "Next year",
  下一条记录: "Next record",
  下个月: "Next month",
  下移: "Move down",
  不为空: "Is not empty",
  不包含: "Does not contain",
  不包含选项: "Does not include option",
  不早于: "On or after",
  不是: "Is not",
  '不是多维表格文件（缺少 format: "obsidian-grid"）':
    'Not a Grid Multitable file (missing format: "obsidian-grid").',
  "不是有效的数字，已保留原值": "Invalid number; original value preserved.",
  不晚于: "On or before",
  不等于: "Not equal",
  不能为空: "Cannot be empty",
  中: "Medium",
  为空: "Is empty",
  二: "Tue",
  五: "Fri",
  今天: "Today",
  "从库内已有文件夹中选择；选择「库根目录」表示直接放在库根目录。":
    'Choose an existing folder in this vault; choose "Vault root" to save directly in the vault root.',
  "保存中…": "Saving...",
  "先在「字段管理」里添加字段，日历就能按日期字段铺排记录。":
    "Add fields in Fields first, then the calendar can place records by a date field.",
  "先在「字段管理」里添加字段，画册就能按字段展示封面与信息。":
    "Add fields in Fields first, then the gallery can display covers and information.",
  "先在「字段管理」里添加字段，看板就能按单选 / 多选等字段分列。":
    "Add fields in Fields first, then the board can group columns by select fields.",
  "先添加一个字段，再添加行": "Add a field before adding rows.",
  "先添加字段，再导出": "Add fields before exporting.",
  "先添加字段，再添加行": "Add fields before adding rows.",
  "先添加字段，再筛选": "Add fields before filtering.",
  "先添加字段，再设置分组条件。": "Add fields before setting group conditions.",
  "先添加字段，再设置排序条件。": "Add fields before setting sort conditions.",
  "先添加字段，再设置筛选条件。": "Add fields before setting filter conditions.",
  全选或取消全选已显示行: "Select or deselect all displayed rows",
  全选行: "Select all rows",
  公告: "Announcement",
  公告内容: "Announcement content",
  六: "Sat",
  关键词: "Keyword",
  分组: "Group",
  创建时间: "Created time",
  删除: "Delete",
  删除字段: "Delete field",
  删除当前视图: "Delete current view",
  删除所选: "Delete selected",
  删除所选行: "Delete selected rows",
  删除记录: "Delete record",
  删除这一行: "Delete this row",
  删除选项: "Delete option",
  包含: "Contains",
  包含选项: "Includes option",
  升序: "Ascending",
  单选: "Single select",
  反馈表单链接暂未配置: "Feedback form link is not configured.",
  取消: "Cancel",
  取消分组: "Remove grouping",
  取消按此字段分组: "Ungroup by this field",
  可选项: "Options",
  名称: "Name",
  向右移动: "Move right",
  向左移动: "Move left",
  否: "No",
  四: "Thu",
  图片: "Image",
  图片无法预览: "Image preview unavailable",
  在上方插入行: "Insert row above",
  在下方插入行: "Insert row below",
  在当前多维表格中搜索: "Search in current multitable",
  在这一天添加一行: "Add a row on this day",
  备注: "Notes",
  复制记录: "Duplicate record",
  复制这一行: "Duplicate row",
  复选框: "Checkbox",
  多维表格: "Multitable",
  多选: "Multi select",
  大于: "Greater than",
  大于等于: "Greater than or equal",
  字段名称: "Field name",
  "字段名称，例如「状态」「优先级」": 'Field name, e.g. "Status", "Priority"',
  字段操作: "Field actions",
  字段管理: "Fields",
  字段类型: "Field type",
  完成: "Done",
  完成编辑: "Finish editing",
  导出: "Export",
  "导出为 XLSX": "Export as XLSX",
  导出多维表格: "Export multitable",
  封面字段: "Cover field",
  小于: "Less than",
  小于等于: "Less than or equal",
  展开: "Expand",
  展开公告: "Expand announcement",
  展开分组: "Expand group",
  展开记录: "Expand record",
  "已删除一行（可用撤销恢复）": "Row deleted (undo to restore).",
  已勾选: "Checked",
  已勾选在前: "Checked first",
  已完成: "Done",
  "已清除公告（可撤销）": "Announcement cleared (undoable).",
  常规: "Regular",
  库根目录: "Vault root",
  开头是: "Starts with",
  "当前表格尚未成功加载，无法导出": "The table has not loaded successfully; cannot export.",
  待办: "To do",
  截止日期: "Due date",
  "打开一个空的 .grid 文件时，直接生成「名称 / 状态 / 标签 / 截止日期 / 备注」这几个默认字段。":
    "When opening an empty .grid file, create default fields Name / Status / Tags / Due date / Notes.",
  打开链接: "Open link",
  找不到引用的笔记: "Referenced note not found",
  拖动调整字段顺序: "Drag to reorder fields",
  拖动调整行顺序: "Drag to reorder rows",
  "按住 Shift 可连选一段": "Hold Shift to select a range",
  按修改时间升序: "Sort by modified time ascending",
  按修改时间降序: "Sort by modified time descending",
  按创建时间升序: "Sort by created time ascending",
  按创建时间降序: "Sort by created time descending",
  按图片路径升序: "Sort by image path ascending",
  按图片路径降序: "Sort by image path descending",
  按字段升序: "Sort by field ascending",
  按字段降序: "Sort by field descending",
  按数字升序: "Sort by number ascending",
  按数字降序: "Sort by number descending",
  按文本升序: "Sort by text ascending",
  按文本降序: "Sort by text descending",
  按日期升序: "Sort by date ascending",
  按日期降序: "Sort by date descending",
  按此字段分组: "Group by this field",
  按笔记路径升序: "Sort by note path ascending",
  按笔记路径降序: "Sort by note path descending",
  按编号升序: "Sort by auto number ascending",
  按编号降序: "Sort by auto number descending",
  按进度升序: "Sort by progress ascending",
  按进度降序: "Sort by progress descending",
  按选项倒序: "Sort by option order reversed",
  按选项顺序: "Sort by option order",
  按链接升序: "Sort by link ascending",
  按链接降序: "Sort by link descending",
  "换个关键词，或清空搜索和筛选条件。": "Try another keyword or clear search and filters.",
  排序: "Sort",
  提交优化建议: "Submit feedback",
  搜索字段: "Search fields",
  "搜索字段…": "Search fields...",
  "搜索或添加选项…": "Search or add an option...",
  "搜索或输入新选项…": "Search or type a new option...",
  搜索表格: "Search table",
  "搜索表格…": "Search table...",
  "搜索要引用的笔记…": "Search for a note to reference...",
  撤销: "Undo",
  收起: "Collapse",
  收起公告: "Collapse announcement",
  收起分组: "Collapse group",
  收起记录: "Collapse record",
  数值: "Value",
  数字: "Number",
  "数据就是同一个 .grid 文件里的 JSON，不会拆成一堆笔记。可用命令面板「新建多维表格」，或点左侧栏的表格图标。":
    'Data is JSON inside one .grid file, not split into notes. Use the command "New multitable" or click the table icon in the ribbon.',
  "文件在外部被修改，已重新载入": "File modified externally; reloaded.",
  "文件结构不完整：columns 和 rows 必须是数组":
    "Invalid file structure: columns and rows must be arrays",
  文本: "Text",
  新建多维表格: "New multitable",
  新建文件的默认文件夹: "Default folder for new files",
  新建视图: "New view",
  "新选项名称，回车添加": "New option name; press Enter to add",
  "无法打开这个 .grid 文件": "Cannot open this .grid file",
  无法打开链接: "Unable to open link",
  "无法打开：不是有效的链接": "Unable to open: invalid link",
  日: "Sun",
  日历视图: "Calendar view",
  日历视图需要日期字段: "Calendar view needs a date field",
  日期: "Date",
  日期字段: "Date field",
  早于: "Before",
  是: "Yes",
  显示字段: "Show field",
  晚于: "After",
  更换图片: "Replace image",
  更换笔记: "Replace note",
  最后修改时间: "Last modified time",
  未勾选: "Unchecked",
  未勾选在前: "Unchecked first",
  未命名: "Untitled",
  未命名字段: "Untitled field",
  未命名记录: "Untitled record",
  未知错误: "Unknown error",
  未设置: "Unset",
  未选择图片: "No image selected",
  未选择笔记: "No note selected",
  标签: "Tags",
  标题字段: "Title field",
  橙: "Orange",
  "每行一个选项，或用逗号分隔": "One option per line, or comma-separated",
  没有关联文件: "No associated file",
  没有匹配的字段: "No matching fields",
  没有匹配的行: "No matching rows",
  没有匹配的记录: "No matching records",
  没有可用字段: "No available fields",
  没有可用日期字段: "No available date fields",
  没有可选选项: "No options available",
  没有选项: "No options",
  添加: "Add",
  "添加一个「日期」字段，或在视图菜单的「日期字段」里选择。":
    "Add a Date field, or choose one in the view menu under Date field.",
  "添加一个单选 / 多选字段，或手动选择任意字段作为看板列。":
    "Add a single/multi select field, or choose any field as board columns.",
  添加卡片: "Add card",
  添加字段: "Add field",
  添加行: "Add row",
  清空: "Clear",
  清空选择: "Clear selection",
  清除: "Clear",
  清除公告: "Clear announcement",
  清除排序: "Clear sort",
  清除筛选: "Clear filters",
  清除选项: "Clear option",
  满足任一条件: "Match any condition",
  满足所有条件: "Match all conditions",
  灰: "Gray",
  "点击编辑公告…": "Click to edit announcement...",
  点击选择笔记: "Click to select a note",
  "点右上角的 + 添加第一个字段：文本、数字、日期、单选、多选都可以。":
    "Click + in the top right to add your first field: Text, Number, Date, Select, Multi select, and more.",
  "点工具栏「添加行」开始记录第一条。":
    'Click "Add row" in the toolbar to create your first record.',
  "点左上角的 + 或工具栏「添加行」开始记录第一条。":
    'Click + in the top-left or "Add row" in the toolbar to create your first record.',
  状态: "Status",
  用默认模板覆盖: "Overwrite with default template",
  画册视图: "Gallery view",
  画册视图不需要分组: "Gallery view does not need grouping",
  看板分组: "Board grouping",
  看板视图: "Board view",
  看板视图需要分组字段: "Board view needs a grouping field",
  确定: "OK",
  确认: "Confirm",
  移除: "Remove",
  移除此筛选条件: "Remove this filter condition",
  稍后: "Later",
  空文件自动套用默认模板: "Auto-apply default template to empty files",
  笔记引用: "Note reference",
  等于: "Equals",
  筛选: "Filter",
  筛选条件: "Filter condition",
  管理选项: "Manage options",
  "管理选项…": "Manage options...",
  粉: "Pink",
  紫: "Purple",
  红: "Red",
  结尾是: "Ends with",
  绿: "Green",
  编号: "Auto number",
  编辑公告: "Edit announcement",
  至少保留一个可见字段: "At least one visible field is required",
  蓝: "Blue",
  行高: "Row height",
  表格: "Table",
  表格视图: "Table view",
  表格还是空的: "This table is empty",
  覆盖: "Overwrite",
  覆盖并重载: "Overwrite and reload",
  覆盖文件: "Overwrite file",
  视图名称: "View name",
  记录详情: "Record details",
  设置分组条件: "Group conditions",
  设置排序条件: "Sort conditions",
  设置筛选条件: "Filter conditions",
  请填写字段名称: "Please enter a field name",
  "请输入「删除」确认": 'Please type "Delete" to confirm',
  "请输入「覆盖」确认": 'Please type "Overwrite" to confirm',
  超高: "Extra tall",
  "输入 删除 确认（此字段已有数据，删除后可撤销）":
    "Type Delete to confirm (this field has data; deletion can be undone)",
  "输入 覆盖 确认": "Type Overwrite to confirm",
  输入文本: "Enter text",
  还没有分组条件: "No group conditions yet",
  还没有字段: "No fields yet",
  还没有排序条件: "No sort conditions yet",
  还没有筛选条件: "No filter conditions yet",
  还没有记录: "No records yet",
  "还没有选项，在下面添加。": "No options yet. Add one below.",
  "这个字段已经不是单选/多选类型了。": "This field is no longer a single/multi select field.",
  进度: "Progress",
  进行中: "In progress",
  选择分组字段: "Select group field",
  选择图片: "Select image",
  选择日期: "Select date",
  选择条件: "Select field",
  选择笔记: "Select note",
  选择这一行: "Select this row",
  "选择选项…": "Select option...",
  选项名称: "Option name",
  重做: "Redo",
  重命名: "Rename",
  重命名字段: "Rename field",
  重命名视图: "Rename view",
  重新读取: "Reload",
  重要: "Important",
  链接: "Link",
  降序: "Descending",
  隐藏字段: "Hide field",
  青: "Teal",
  高: "Tall",
  黄: "Yellow",
  "＋ 图片": "+ Image",
  "上传中…": "Uploading...",
  关闭: "Close",
  图片文件已丢失: "Image file missing",
  删除图片: "Delete image",
  移除引用: "Remove reference",
  重新上传: "Upload again",
  "点击上传图片": "Click to upload an image",
  "或将图片拖到此处": "or drop an image here",
  "请选择图片文件": "Please choose an image file.",
  "仅从这一格移除，不会删除库内文件。":
    "Removes it from this cell only; the vault file is not deleted.",
  "库内找不到该图片文件，可重新上传或移除引用。":
    "The image file is missing from the vault. Upload it again or remove the reference.",
  "支持 PNG、JPG、GIF、WebP 等图片格式。":
    "Supports PNG, JPG, GIF, WebP, and other image formats.",
  "列汇总": "Column summary",
  不汇总: "No summary",
  优先级: "Priority",
  取反: "Not",
  取反此条件: "Negate this condition",
  唯一值数: "Unique count",
  对整组结果取反: "Negate whole group",
  已勾选数: "Checked count",
  平均值: "Average",
  提高优先级: "Move priority up",
  最大值: "Maximum",
  最小值: "Minimum",
  最早日期: "Earliest date",
  最晚日期: "Latest date",
  条件组: "Condition group",
  求和: "Sum",
  汇总: "Summary",
  添加排序条件: "Add sort condition",
  点击修改: "Click to edit",
  移除分组: "Remove group",
  移除此排序条件: "Remove this sort",
  空值数: "Empty count",
  "粘贴的内容与字段类型不匹配，未写入": "Pasted content does not match field types; nothing was written",
  "计数（已填）": "Count (filled)",
  设置列汇总: "Set column summary",
  降低优先级: "Move priority down",
  非: "Not",
  "在当前多维表格中新建一行": "Add a row in current grid",
  复制选中单元格: "Copy selected cells",
  "编辑公式": "Edit formula",
  "公式": "Formula",
  "固定首列": "Pin first column",
  "按结果升序": "Sort by result ascending",
  "按结果降序": "Sort by result descending",
};
const Jt = "view_default",
  ht = {
    table: "\u8868\u683C\u89C6\u56FE",
    kanban: "\u770B\u677F\u89C6\u56FE",
    gallery: "\u753B\u518C\u89C6\u56FE",
    calendar: "\u65E5\u5386\u89C6\u56FE",
  };
function pt() {
  return { id: Jt, name: __t("\u8868\u683C\u89C6\u56FE"), type: "table" };
}
const ie = [
    "text",
    "number",
    "progress",
    "link",
    "image",
    "note",
    "checkbox",
    "date",
    "select",
    "multiselect",
    "autoNumber",
    "createdTime",
    "lastModifiedTime",
    "formula",
  ],
  se = {
    text: "\u6587\u672C",
    number: "\u6570\u5B57",
    progress: "\u8FDB\u5EA6",
    link: "\u94FE\u63A5",
    image: "\u56FE\u7247",
    note: "\u7B14\u8BB0\u5F15\u7528",
    checkbox: "\u590D\u9009\u6846",
    date: "\u65E5\u671F",
    select: "\u5355\u9009",
    multiselect: "\u591A\u9009",
    autoNumber: "\u7F16\u53F7",
    createdTime: "\u521B\u5EFA\u65F6\u95F4",
    lastModifiedTime: "\u6700\u540E\u4FEE\u6539\u65F6\u95F4",
    formula: "\u516C\u5F0F",
  };
function Te(o) {
  return o === "autoNumber" || o === "createdTime" || o === "lastModifiedTime" || o === "formula";
}
function de(o) {
  return o === "text" || o === "number" || o === "progress" || o === "link";
}
function $(o) {
  return Number.isFinite(o) ? Math.max(0, Math.min(100, Math.round(o))) : 0;
}
function mt(o) {
  let i = o.trim();
  return i
    ? /^(https?:\/\/|mailto:|tel:)/i.test(i)
      ? i
      : /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(i)
        ? null
        : `https://${i}`
    : null;
}
function ue(o) {
  let i = new Date(o);
  if (Number.isNaN(i.getTime())) return o;
  let e = (t) => String(t).padStart(2, "0");
  return `${i.getFullYear()}-${e(i.getMonth() + 1)}-${e(i.getDate())} ${e(i.getHours())}:${e(i.getMinutes())}`;
}
const j = ["blue", "green", "yellow", "orange", "red", "purple", "pink", "teal", "gray"],
  en = 72,
  tn = 160,
  nn = {
    text: 150,
    number: 88,
    progress: 120,
    link: 150,
    image: 140,
    note: 160,
    checkbox: 76,
    date: 120,
    select: 108,
    multiselect: 136,
    autoNumber: 84,
    createdTime: 140,
    lastModifiedTime: 140,
    formula: 130,
  },
  sn = 140,
  qe = 60,
  ze = 800,
  ft = 100,
  rn = {
    text: [200, 240, 180],
    number: [110, 180],
    progress: [180],
    link: [180],
    image: [140, 200, 180],
    note: [160, 220, 180],
    checkbox: [76, 180],
    date: [142, 180],
    select: [132, 180],
    multiselect: [200, 180],
    autoNumber: [180],
    createdTime: [180],
    lastModifiedTime: [180],
    formula: [130, 180],
  },
  H = 34,
  he = 24,
  pe = 400,
  gt = [
    { label: "\u5E38\u89C4", height: H, lines: 1 },
    { label: "\u4E2D", height: 52, lines: 2 },
    { label: "\u9AD8", height: 80, lines: 4 },
    { label: "\u8D85\u9AD8", height: 120, lines: 6 },
  ];
function Le(o) {
  return Number.isFinite(o) ? Math.max(he, Math.min(pe, Math.round(o))) : H;
}
function D(o) {
  let i = Math.random().toString(36).slice(2, 8),
    e = Date.now().toString(36).slice(-4);
  return `${o}_${e}${i}`;
}
function P(o) {
  let i = nn[o] ?? sn;
  return Math.max(en, Math.min(tn, i));
}
function Ke(o, i, e) {
  return { id: e ?? D("o"), name: o.trim(), color: j[i % j.length] };
}
function ee(o, i, e = [], t) {
  let n = { id: t ?? D("c"), name: o, type: i, width: P(i) };
  return ((i === "select" || i === "multiselect") && (n.options = e.map((s, r) => Ke(s, r))), n);
}
function on() {
  return {
    format: "obsidian-grid",
    version: 1,
    columns: [
      ee(__t("\u540D\u79F0"), "text"),
      ee(__t("\u72B6\u6001"), "select", [
        __t("\u5F85\u529E"),
        __t("\u8FDB\u884C\u4E2D"),
        __t("\u5DF2\u5B8C\u6210"),
      ]),
      ee(__t("\u6807\u7B7E"), "multiselect", [
        __t("\u91CD\u8981"),
        __t("\u4E00\u822C"),
        __t("\u7A0D\u540E"),
      ]),
      ee(__t("\u622A\u6B62\u65E5\u671F"), "date"),
      ee(__t("\u5907\u6CE8"), "text"),
    ],
    rows: [],
  };
}
const Z = class extends Error {};
function ne(o) {
  return typeof o == "object" && o !== null && !Array.isArray(o);
}
function normalizeCondRule(o) {
  if (!ne(o)) return null;
  const columnId = typeof o.columnId === "string" ? o.columnId : "",
    op = typeof o.op === "string" ? o.op : "",
    color = j.includes(o.color) ? o.color : "blue";
  if (!columnId || !op) return null;
  let value = o.value;
  if (value == null) value = "";
  if (!["string", "number", "boolean"].includes(typeof value)) return null;
  return { id: typeof o.id === "string" && o.id ? o.id : D("cf"), columnId, op, value, color };
}
function condRuleMatch(col, value, rule) {
  const op = rule.op;
  if (op === "isEmpty") return ke(value);
  if (op === "notEmpty") return !ke(value);
  if (op === "isTrue") return value === true;
  if (op === "isFalse") return value !== true;
  if (ke(value)) return false;
  const q = String(rule.value ?? "").trim();
  const text = W(col, value).trim(),
    lower = text.toLowerCase(),
    ql = q.toLowerCase();
  if (op === "includes" || op === "excludes") {
    const ids = Array.isArray(value) ? value.map((v) => String(v)) : [];
    const targetOpt = M(col, q);
    const targetNames = new Set([q.toLowerCase()]);
    if (targetOpt) {
      targetNames.add(targetOpt.id.toLowerCase());
      targetNames.add(targetOpt.name.trim().toLowerCase());
    }
    const hit =
      ids.some((id) => {
        if (targetNames.has(id.toLowerCase())) return true;
        const opt = M(col, id);
        return !!opt && targetNames.has(opt.name.trim().toLowerCase());
      }) || targetNames.has(lower);
    return op === "includes" ? hit : !hit;
  }
  if (col.type === "select" && (op === "eq" || op === "ne")) {
    const targetOpt = M(col, q);
    const raw = typeof value === "string" ? value : "";
    const targetNames = new Set([ql]);
    if (targetOpt) {
      targetNames.add(targetOpt.id.toLowerCase());
      targetNames.add(targetOpt.name.trim().toLowerCase());
    }
    const hit =
      targetNames.has(lower) ||
      (raw !== "" && targetNames.has(raw.toLowerCase())) ||
      (targetNames.size === 1 && targetNames.has(ql) && lower === ql);
    return op === "eq" ? hit : !hit;
  }
  const numericCol = col.type === "number" || col.type === "progress" || col.type === "autoNumber" || (col.type === "formula" && typeof value === "number");
  const num = numericCol && typeof value === "number" ? value : NaN;
  const qn = q === "" ? NaN : Number(q.replace(/,/g, ""));
  const numeric = Number.isFinite(num) && Number.isFinite(qn);
  if (op === "eq" || op === "ne") {
    if (col.type === "checkbox" && typeof rule.value === "boolean") {
      const hit = value === rule.value;
      return op === "eq" ? hit : !hit;
    }
    const hit = numeric ? num === qn : lower === ql;
    return op === "eq" ? hit : !hit;
  }
  if (["contains", "notContains", "startsWith", "endsWith"].includes(op)) {
    const hit =
      op === "contains"
        ? lower.includes(ql)
        : op === "notContains"
          ? !lower.includes(ql)
          : op === "startsWith"
            ? lower.startsWith(ql)
            : lower.endsWith(ql);
    return hit;
  }
  if (["gt", "gte", "lt", "lte"].includes(op)) {
    const cmp = numeric ? num - qn : text.localeCompare(q, "zh-Hans-CN", { numeric: true, sensitivity: "base" });
    return op === "gt" ? cmp > 0 : op === "gte" ? cmp >= 0 : op === "lt" ? cmp < 0 : cmp <= 0;
  }
  return false;
}
function Ue(o, i) {
  return Number.isFinite(o) ? Math.max(qe, Math.min(ze, Math.round(o))) : P(i);
}
function ln(o) {
  if (!ne(o)) return null;
  let i = ie.includes(o.type) ? o.type : "text",
    e =
      typeof o.name == "string" && o.name.trim()
        ? o.name.trim()
        : __t("\u672A\u547D\u540D\u5B57\u6BB5"),
    t = typeof o.id == "string" && o.id ? o.id : D("c"),
    n =
      typeof o.width == "number"
        ? o.width
        : typeof o.width == "string" && o.width.trim() !== ""
          ? Number(o.width)
          : Number.NaN,
    s = o.customWidth === !0,
    r,
    l = s;
  Number.isFinite(n)
    ? s
      ? (r = Ue(n, i))
      : n === P(i) || rn[i].includes(n)
        ? (r = P(i))
        : ((r = Ue(n, i)), (l = !0))
    : (r = P(i));
  let a = { id: t, name: e, type: i, width: r };
  if ((l && (a.customWidth = !0), i === "select" || i === "multiselect")) {
    let c = [],
      d = new Set();
    if (Array.isArray(o.options))
      for (let u of o.options) {
        if (!ne(u)) continue;
        let h = typeof u.name == "string" && u.name.trim() ? u.name.trim() : "";
        if (!h) continue;
        let p = typeof u.id == "string" && u.id ? u.id : D("o");
        (d.has(p) && (p = D("o")), d.add(p));
        let m = j.includes(u.color) ? u.color : j[c.length % j.length];
        c.push({ id: p, name: h, color: m });
      }
    a.options = c;
  }
  if (i === "formula") a.formula = typeof o.formula == "string" ? o.formula.slice(0, 500) : "";
  return a;
}
function an(o) {
  if (!ne(o)) return null;
  let i = typeof o.id == "string" && o.id ? o.id : D("r"),
    e = {};
  if (ne(o.cells))
    for (let [t, n] of Object.entries(o.cells))
      (typeof n == "string" ||
        typeof n == "number" ||
        typeof n == "boolean" ||
        n === null ||
        (Array.isArray(n) && n.every((s) => typeof s == "string"))) &&
        (e[t] = n);
  const row = { id: i, cells: e };
  if (typeof o.parentId == "string" && o.parentId && o.parentId !== i)
    row.parentId = o.parentId;
  return row;
}
function rowChildrenMap(rows) {
  const ids = new Set(rows.map((r) => r.id));
  const children = new Map();
  for (const r of rows) {
    const p = r && r.parentId;
    if (!p || p === r.id || !ids.has(p)) continue;
    if (!children.has(p)) children.set(p, []);
    children.get(p).push(r);
  }
  return children;
}
function rowSubtreeIdSet(rows, roots) {
  const ids = new Set(rows.map((r) => r.id));
  const children = rowChildrenMap(rows);
  const out = new Set();
  const stack = [];
  for (const id of roots instanceof Set ? roots : roots || []) if (ids.has(id)) stack.push(id);
  while (stack.length) {
    const id = stack.pop();
    if (out.has(id)) continue;
    out.add(id);
    const kids = children.get(id);
    if (kids) for (const k of kids) stack.push(k.id);
  }
  return out;
}
function cleanRowParents(rows) {
  const byId = new Map(rows.map((r) => [r.id, r]));
  return rows.map((r) => {
    if (typeof r.parentId != "string" || !r.parentId) {
      if ("parentId" in r) {
        const { parentId, ...rest } = r;
        return rest;
      }
      return r;
    }
    const seen = new Set([r.id]);
    let cur = r.parentId;
    let ok = true;
    while (cur) {
      if (seen.has(cur)) {
        ok = false;
        break;
      }
      seen.add(cur);
      const parent = byId.get(cur);
      if (!parent) {
        ok = false;
        break;
      }
      cur = parent.parentId || "";
    }
    if (ok) return r;
    const { parentId, ...rest } = r;
    return rest;
  });
}
function rowDepthOf(rows, row) {
  const byId = new Map(rows.map((r) => [r.id, r]));
  const seen = new Set();
  let cur = row;
  let depth = 0;
  while (cur && cur.parentId && !seen.has(cur.id)) {
    seen.add(cur.id);
    cur = byId.get(cur.parentId);
    if (!cur) break;
    depth += 1;
  }
  return depth;
}
function collectRowEntries(rows, collapsedRows, startRoot = 0) {
  const visible = new Set(rows.map((r) => r.id));
  const children = rowChildrenMap(rows);
  const entries = [];
  const seen = new Set();
  const hidden = new Set();
  let rootCount = startRoot;
  const hideDescendants = (row) => {
    for (const kid of children.get(row.id) || []) {
      if (hidden.has(kid.id)) continue;
      hidden.add(kid.id);
      hideDescendants(kid);
    }
  };
  const walk = (row, depth, label) => {
    if (seen.has(row.id)) return;
    seen.add(row.id);
    const kids = (children.get(row.id) || []).filter((k) => visible.has(k.id));
    const hasChildren = kids.length > 0;
    const collapsed = hasChildren && collapsedRows && collapsedRows.has(row.id);
    entries.push({ row, depth, label, hasChildren, childCount: kids.length, collapsed });
    if (!collapsed)
      for (let k = 0; k < kids.length; k += 1)
        walk(kids[k], depth + 1, `${label}.${k + 1}`);
    else hideDescendants(row);
  };
  const hasVisibleParent = (r) =>
    !!r.parentId && r.parentId !== r.id && visible.has(r.parentId);
  for (const r of rows) {
    if (hasVisibleParent(r)) continue;
    rootCount += 1;
    walk(r, 0, String(rootCount));
  }
  for (const r of rows) {
    if (seen.has(r.id) || hidden.has(r.id)) continue;
    rootCount += 1;
    walk(r, 0, String(rootCount));
  }
  return { entries, nextRoot: rootCount };
}
function insertChildRow(doc, parentId, now = new Date().toISOString()) {
  const parent = doc.rows.find((r) => r.id === parentId);
  if (!parent) return null;
  const row = { id: D("r"), cells: {}, parentId: parent.id };
  dn(doc, row, now);
  const subtree = rowSubtreeIdSet(doc.rows, [parent.id]);
  let at = 0;
  doc.rows.forEach((r, idx) => {
    if (subtree.has(r.id)) at = idx + 1;
  });
  const rows = doc.rows.slice();
  rows.splice(at, 0, row);
  return { doc: { ...doc, rows }, row };
}
function insertSiblingRow(doc, rowId, before, now = new Date().toISOString()) {
  const target = doc.rows.find((r) => r.id === rowId);
  if (!target) return null;
  const row = { id: D("r"), cells: {} };
  if (target.parentId) row.parentId = target.parentId;
  dn(doc, row, now);
  let at;
  if (before) {
    at = doc.rows.findIndex((r) => r.id === rowId);
    if (at < 0) return null;
  } else {
    const subtree = rowSubtreeIdSet(doc.rows, [rowId]);
    at = 0;
    doc.rows.forEach((r, idx) => {
      if (subtree.has(r.id)) at = idx + 1;
    });
  }
  const rows = doc.rows.slice();
  rows.splice(at, 0, row);
  return { doc: { ...doc, rows }, row };
}
function moveRowToParent(doc, rowId, parentId, anchorParentId = null) {
  const row = doc.rows.find((r) => r.id === rowId);
  if (!row) return null;
  if (parentId) {
    if (parentId === rowId) return null;
    const parent = doc.rows.find((r) => r.id === parentId);
    if (!parent) return null;
    if (rowSubtreeIdSet(doc.rows, [rowId]).has(parentId)) return null;
  }
  const nextRows = doc.rows.map((r) => {
    if (r.id !== rowId) return r;
    if (parentId) return { ...r, parentId };
    if (!r.parentId) return r;
    const { parentId: oldParent, ...rest } = r;
    return rest;
  });
  const blockIds = rowSubtreeIdSet(nextRows, [rowId]);
  const block = nextRows.filter((r) => blockIds.has(r.id));
  const rest = nextRows.filter((r) => !blockIds.has(r.id));
  let at = rest.length;
  const anchor = parentId || anchorParentId;
  if (anchor) {
    const anchorSub = rowSubtreeIdSet(rest, [anchor]);
    if (anchorSub.size) {
      let last = -1;
      rest.forEach((r, idx) => {
        if (anchorSub.has(r.id)) last = idx;
      });
      if (last >= 0) at = last + 1;
    }
  }
  const rows = rest.slice();
  rows.splice(at, 0, ...block);
  return { ...doc, rows };
}
function outdentRow(doc, rowId) {
  const row = doc.rows.find((r) => r.id === rowId);
  if (!row || !row.parentId) return doc;
  const parent = doc.rows.find((r) => r.id === row.parentId);
  if (!parent) {
    return {
      ...doc,
      rows: doc.rows.map((r) => {
        if (r.id !== rowId) return r;
        const { parentId, ...rest } = r;
        return rest;
      }),
    };
  }
  return moveRowToParent(doc, rowId, parent.parentId || null, parent.id) || doc;
}
function sheetBaseName() {
  return __t("\u5DE5\u4F5C\u8868", "Sheet");
}
function nextDefaultSheetName(sheets) {
  const base = sheetBaseName();
  const names = new Set((sheets || []).map((s) => s && s.name));
  let n = 1;
  while (names.has(`${base} ${n}`)) n += 1;
  return `${base} ${n}`;
}
function uniqueSheetName(sheets, desired) {
  const base = String(desired || "").trim() || sheetBaseName();
  const names = new Set((sheets || []).map((s) => s && s.name));
  if (!names.has(base)) return base;
  let n = 2;
  while (names.has(`${base} ${n}`)) n += 1;
  return `${base} ${n}`;
}
function sheetRecordFromDoc(o) {
  const out = {
    id: typeof o.id === "string" && o.id ? o.id : D("s"),
    name: typeof o.name === "string" && o.name.trim() ? o.name.trim() : nextDefaultSheetName([]),
    columns: Array.isArray(o.columns) ? o.columns : [],
    rows: Array.isArray(o.rows) ? o.rows : [],
  };
  if (Array.isArray(o.views) && o.views.length) out.views = o.views;
  if (typeof o.announcement === "string" && o.announcement.trim()) out.announcement = o.announcement;
  return out;
}
function serializeWorkbook(wb) {
  const sheets = (Array.isArray(wb && wb.sheets) ? wb.sheets : []).map(sheetRecordFromDoc);
  let activeId = wb && wb.activeSheetId;
  if (!activeId || !sheets.some((s) => s.id === activeId)) activeId = sheets[0] ? sheets[0].id : "";
  const out = { format: "obsidian-grid", version: 2 };
  if (activeId) out.activeSheetId = activeId;
  out.sheets = sheets;
  return out;
}
function makeEmptySheetDoc(name) {
  return {
    format: "obsidian-grid",
    version: 1,
    id: D("s"),
    name: typeof name === "string" && name.trim() ? name.trim() : nextDefaultSheetName([]),
    columns: [],
    rows: [],
  };
}
function makeTemplateSheetDoc(name) {
  const doc = on();
  doc.id = D("s");
  doc.name = typeof name === "string" && name.trim() ? name.trim() : nextDefaultSheetName([]);
  return doc;
}
function createWorkbookFromSheetDoc(doc, name) {
  const record = sheetRecordFromDoc(doc);
  if (typeof name === "string" && name.trim()) record.name = name.trim();
  const sheet = { format: "obsidian-grid", version: 1, ...record };
  const workbook = {
    format: "obsidian-grid",
    version: 2,
    activeSheetId: sheet.id,
    sheets: [sheet],
  };
  return { workbook, sheet };
}
function emptyWorkbookDoc() {
  const sheet = makeEmptySheetDoc();
  return {
    workbook: { format: "obsidian-grid", version: 2, activeSheetId: sheet.id, sheets: [sheet] },
    sheet,
  };
}
function normalizeSheetObject(i, meta) {
  if (!ne(i))
    throw new Z(__t("\u5DE5\u4F5C\u8868\u7ED3\u6784\u65E0\u6548", "Invalid sheet structure"));
  if (!Array.isArray(i.columns) || !Array.isArray(i.rows))
    throw new Z(
      __t(
        "\u6587\u4EF6\u7ED3\u6784\u4E0D\u5B8C\u6574\uFF1Acolumns \u548C rows \u5FC5\u987B\u662F\u6570\u7EC4",
        "Invalid file structure: columns and rows must be arrays",
      ),
    );
  let e = [],
    t = new Set();
  for (let l of i.columns) {
    let a = ln(l);
    a && (t.has(a.id) && (a.id = D("c")), t.add(a.id), e.push(a));
  }
  let n = [],
    s = new Set();
  for (let l of i.rows) {
    let a = an(l);
    a && (s.has(a.id) && (a.id = D("r")), s.add(a.id), n.push(a));
  }
  n = cleanRowParents(n);
  const rowIds = new Set(n.map((r) => r.id));
  for (let l of e) {
    if (l.type !== "autoNumber") continue;
    let a = 0;
    for (let d of n) {
      let u = d.cells[l.id];
      typeof u == "number" && Number.isFinite(u) && u > a && (a = u);
    }
    let c = Math.floor(a) + 1;
    for (let d of n) {
      let u = d.cells[l.id];
      (typeof u != "number" || !Number.isFinite(u)) && ((d.cells[l.id] = c), (c += 1));
    }
  }
  let r = { format: "obsidian-grid", version: 1, columns: e, rows: n };
  let l = [],
    a = new Set();
  if (Array.isArray(i.views)) {
    for (let c of i.views) {
      if (!ne(c)) continue;
      let d =
          c.type === "kanban" || c.type === "gallery" || c.type === "calendar" ? c.type : "table",
        u = typeof c.id == "string" && c.id ? c.id : D("v");
      (a.has(u) && (u = D("v")), a.add(u));
      let h = typeof c.name == "string" && c.name.trim() ? c.name.trim() : __t(ht[d]),
        p = { id: u, name: h, type: d };
      (typeof c.groupBy == "string" && c.groupBy && (p.groupBy = c.groupBy),
        typeof c.groupSort == "string" &&
          (c.groupSort === "asc" || c.groupSort === "desc") &&
          (p.groupSort = c.groupSort),
        typeof c.coverField == "string" && c.coverField && (p.coverField = c.coverField),
        typeof c.titleField == "string" && c.titleField && (p.titleField = c.titleField),
        typeof c.dateField == "string" && c.dateField && (p.dateField = c.dateField));
      if (Array.isArray(c.filters)) {
        let fl = [];
        for (let f of c.filters) {
          if (
            !ne(f) ||
            typeof f.columnId != "string" ||
            !f.columnId ||
            typeof f.op != "string" ||
            !f.op
          )
            continue;
          let val = f.value;
          if (val === void 0) val = "";
          if (
            val !== null &&
            typeof val != "string" &&
            typeof val != "number" &&
            typeof val != "boolean"
          )
            continue;
          fl.push({ columnId: f.columnId, op: f.op, value: val });
        }
        fl.length && (p.filters = fl);
      }
      typeof c.filterMatch == "string" &&
        (c.filterMatch === "all" || c.filterMatch === "any") &&
        (p.filterMatch = c.filterMatch);
      let fg = normalizeFilterNode(c.filterGroup);
      if (fg) p.filterGroup = fg;
      else if (p.filters && p.filters.length)
        p.filterGroup = {
          conj: p.filterMatch === "any" ? "or" : "and",
          items: p.filters.map((f) => ({ ...f })),
        };
      if (Array.isArray(c.sorts)) {
        let ss = [];
        for (let s of c.sorts)
          ne(s) &&
            typeof s.columnId == "string" &&
            s.columnId &&
            (s.dir === "asc" || s.dir === "desc") &&
            !ss.some((x) => x.columnId === s.columnId) &&
            ss.push({ columnId: s.columnId, dir: s.dir });
        ss.length && (p.sorts = ss);
      }
      if (
        ne(c.sort) &&
        typeof c.sort.columnId == "string" &&
        c.sort.columnId &&
        (c.sort.dir === "asc" || c.sort.dir === "desc") &&
        !(p.sorts && p.sorts.length)
      )
        p.sorts = [{ columnId: c.sort.columnId, dir: c.sort.dir }];
      if (ne(c.summaries)) {
        let sm = {};
        for (let k of Object.keys(c.summaries)) {
          let v = c.summaries[k];
          if (
            typeof v == "string" &&
            v !== "none" &&
            ["sum", "avg", "min", "max", "count", "unique", "empty", "checked"].includes(v)
          )
            sm[k] = v;
        }
        Object.keys(sm).length && (p.summaries = sm);
      }
      c.pinFirstColumn === !0 && (p.pinFirstColumn = !0);
      if (Array.isArray(c.conditionalFormats)) {
        const cf = [];
        for (const r of c.conditionalFormats) {
          const nr = normalizeCondRule(r);
          nr && cf.length < 30 && cf.push(nr);
        }
        cf.length && (p.conditionalFormats = cf);
      }
      if (Array.isArray(c.hiddenColumns)) {
        let hc = [];
        for (let x of c.hiddenColumns) typeof x == "string" && x && !hc.includes(x) && hc.push(x);
        hc.length && (p.hiddenColumns = hc);
      }
      if (Array.isArray(c.collapsedGroups)) {
        let cg = [];
        for (let x of c.collapsedGroups)
          typeof x == "string" && x && x.includes("|") && !cg.includes(x) && cg.length < 400 && cg.push(x);
        cg.length && (p.collapsedGroups = cg);
      }
      if (Array.isArray(c.collapsedRows)) {
        let cr = [];
        for (let x of c.collapsedRows)
          typeof x == "string" && x && rowIds.has(x) && !cr.includes(x) && cr.length < 500 && cr.push(x);
        cr.length && (p.collapsedRows = cr);
      }
      if (typeof c.rowHeight == "number" && Number.isFinite(c.rowHeight)) {
        let rh = Le(c.rowHeight);
        rh !== H && (p.rowHeight = rh);
      }
      l.push(p);
    }
  }
  let legacyH =
    typeof i.rowHeight == "number" && Number.isFinite(i.rowHeight) ? Le(i.rowHeight) : null;
  if (l.length || legacyH) {
    l.length || l.push({ id: Jt, name: __t("表格视图"), type: "table" });
    if (legacyH && legacyH !== H)
      for (let p of l) typeof p.rowHeight != "number" && (p.rowHeight = legacyH);
    r.views = l;
  }
  if (typeof i.announcement == "string") {
    let l = vt(i.announcement);
    l && (r.announcement = l);
  }
  r.id = meta && meta.id ? meta.id : D("s");
  r.name = meta && meta.name ? meta.name : nextDefaultSheetName([]);
  return r;
}
function De(o) {
  if (!o || !o.trim()) {
    const sheet = makeTemplateSheetDoc();
    const workbook = {
      format: "obsidian-grid",
      version: 2,
      activeSheetId: sheet.id,
      sheets: [sheet],
    };
    return { workbook, doc: sheet, blank: !0, legacy: !1 };
  }
  let i;
  try {
    i = JSON.parse(o);
  } catch (l) {
    throw new Z(
      CURRENT_LANG === "en"
        ? `Invalid JSON: ${l instanceof Error ? l.message : String(l)}`
        : `\u4E0D\u662F\u6709\u6548\u7684 JSON\uFF1A${l instanceof Error ? l.message : String(l)}`,
    );
  }
  if (!ne(i) || i.format !== "obsidian-grid")
    throw new Z(
      __t(
        '\u4E0D\u662F\u591A\u7EF4\u8868\u683C\u6587\u4EF6\uFF08\u7F3A\u5C11 format: "obsidian-grid"\uFF09',
        'Not a Grid Multitable file (missing format: "obsidian-grid").',
      ),
    );
  if (Array.isArray(i.sheets)) {
    const sheets = [];
    const ids = new Set();
    for (const raw of i.sheets) {
      if (!ne(raw)) continue;
      let id = typeof raw.id === "string" && raw.id && !ids.has(raw.id) ? raw.id : D("s");
      ids.add(id);
      let name =
        typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : nextDefaultSheetName(sheets);
      if (sheets.some((s) => s.name.toLowerCase() === name.toLowerCase()))
        name = uniqueSheetName(sheets, name);
      sheets.push(normalizeSheetObject(raw, { id, name }));
    }
    if (!sheets.length) {
      const sheet = makeEmptySheetDoc();
      sheets.push(sheet);
    }
    const active = sheets.find((s) => s.id === i.activeSheetId) || sheets[0];
    const workbook = { format: "obsidian-grid", version: 2, activeSheetId: active.id, sheets };
    return { workbook, doc: active, blank: !1, legacy: !1 };
  }
  if (Array.isArray(i.columns) && Array.isArray(i.rows)) {
    const id = D("s");
    const name = nextDefaultSheetName([]);
    const sheet = normalizeSheetObject(i, { id, name });
    const workbook = { format: "obsidian-grid", version: 2, activeSheetId: id, sheets: [sheet] };
    return { workbook, doc: sheet, blank: !1, legacy: !0 };
  }
  throw new Z(
    __t(
      "\u6587\u4EF6\u7ED3\u6784\u4E0D\u5B8C\u6574\uFF1A\u9700\u8981 sheets \u6570\u7EC4\uFF0C\u6216\u65E7\u7248\u7684 columns \u548C rows \u6570\u7EC4",
      "Invalid file structure: expected sheets, or legacy columns and rows arrays",
    ),
  );
}
function vt(o) {
  return o
    .replace(
      /\r\n?/g,
      `
`,
    )
    .trim();
}
function Xe(o, i) {
  let e = vt(i);
  if (e === (o.announcement ?? "")) return o;
  if (!e) {
    let t = { ...o };
    return (delete t.announcement, t);
  }
  return { ...o, announcement: e };
}
function Ye(o) {
  return (
    JSON.stringify(o, null, 2) +
    `
`
  );
}
function je(o) {
  return o.views && o.views.length ? o.views : [pt()];
}
function Ze(o) {
  return o.views && o.views.length ? o : { ...o, views: [pt()] };
}
function cn(o, i) {
  let e = new Set(o.map((n) => n.name));
  if (!e.has(i)) return i;
  let t = 2;
  for (; e.has(`${i} ${t}`);) t += 1;
  return `${i} ${t}`;
}
function wt(o, i, e) {
  let t = Ze(o),
    n = t.views,
    s = e?.trim() || __t(ht[i]) || __t("\u8868\u683C\u89C6\u56FE"),
    r = { id: D("v"), name: cn(n, s), type: i };
  if (i === "kanban") {
    let l = o.columns.find((a) => a.type === "select" || a.type === "multiselect");
    l && (r.groupBy = l.id);
  } else if (i === "gallery") {
    let l = o.columns.find((u) => u.type === "link"),
      a = o.columns.find((u) => u.type === "text"),
      c = l ?? a;
    c && (r.coverField = c.id);
    let d = o.columns.find((u) => u.type === "text" && u.id !== c?.id);
    d && (r.titleField = d.id);
  } else if (i === "calendar") {
    let l = o.columns.find((u) => u.type === "date");
    l && (r.dateField = l.id);
    let a = o.columns.find((u) => u.type === "text" || u.type === "link");
    a && (r.titleField = a.id);
  }
  return { doc: { ...t, views: [...n, r] }, view: r };
}
function Et(o, i, e) {
  let t = e.trim();
  if (!t) return o;
  let n = Ze(o),
    s = n.views,
    r = s.find((l) => l.id === i);
  return !r || r.name === t
    ? o
    : { ...n, views: s.map((l) => (l.id === i ? { ...l, name: t } : l)) };
}
function Ct(o, i) {
  return !o.views || o.views.length <= 1 || !o.views.some((e) => e.id === i)
    ? o
    : { ...o, views: o.views.filter((e) => e.id !== i) };
}
function xt(o, i, e) {
  let t = Ze(o),
    n = t.views,
    s = n.find((c) => c.id === i);
  if (!s) return o;
  let r = (c) => o.columns.some((d) => d.id === c),
    l = { ...s },
    a = !1;
  for (let c of ["groupBy", "coverField", "titleField", "dateField"]) {
    if (!(c in e)) continue;
    let d = e[c];
    d === null
      ? l[c] !== void 0 && (delete l[c], (a = !0))
      : typeof d == "string" && r(d) && l[c] !== d && ((l[c] = d), (a = !0));
  }
  return a ? { ...t, views: n.map((c) => (c.id === i ? l : c)) } : o;
}
function updateViewConfig(o, i, e) {
  let t = Ze(o),
    n = t.views.find((c) => c.id === i);
  if (!n) return o;
  let s = { ...n },
    a = !1;
  for (let k of Object.keys(e)) {
    let d = e[k];
    if (d === null || d === void 0 || (Array.isArray(d) && d.length === 0))
      k in s && (delete s[k], (a = !0));
    else {
      let u = s[k];
      if (u === d) continue;
      try {
        if (JSON.stringify(u) === JSON.stringify(d)) continue;
      } catch { /* ignore */ }
      ((s[k] = d), (a = !0));
    }
  }
  return a ? { ...t, views: t.views.map((c) => (c.id === i ? s : c)) } : o;
}
function kt(o, i) {
  let e = 0;
  for (let t of o.rows) {
    let n = t.cells[i];
    typeof n == "number" && Number.isFinite(n) && n > e && (e = n);
  }
  return Math.max(Math.floor(e), o.rows.length) + 1;
}
function dn(o, i, e) {
  for (let t of o.columns)
    t.type === "createdTime" || t.type === "lastModifiedTime"
      ? (i.cells[t.id] = e)
      : t.type === "autoNumber" && (i.cells[t.id] = kt(o, t.id));
}
function me(o, i, e = new Date().toISOString()) {
  let t = { id: D("r"), cells: {} };
  dn(o, t, e);
  let n = o.rows.slice(),
    s = i === void 0 ? n.length : Math.max(0, Math.min(n.length, i));
  return (n.splice(s, 0, t), { doc: { ...o, rows: n }, row: t });
}
function Tt(o, i, e = new Date().toISOString()) {
  let t = o.rows.findIndex((l) => l.id === i);
  if (t < 0) return null;
  let n = o.rows[t],
    s = { id: D("r"), cells: { ...n.cells } };
  if (n.parentId) s.parentId = n.parentId;
  for (let l of o.columns)
    l.type === "createdTime" || l.type === "lastModifiedTime"
      ? (s.cells[l.id] = e)
      : l.type === "autoNumber" && (s.cells[l.id] = kt(o, l.id));
  const subtree = rowSubtreeIdSet(o.rows, [i]);
  let at = t + 1;
  for (let k = t; k < o.rows.length; k += 1) if (subtree.has(o.rows[k].id)) at = k + 1;
  let r = o.rows.slice();
  return (r.splice(at, 0, s), { doc: { ...o, rows: r }, row: s });
}
function Lt(o, i) {
  return Dt(o, [i]);
}
function Dt(o, i) {
  let e = i instanceof Set ? i : new Set(i);
  if (e.size === 0) return o;
  const remove = rowSubtreeIdSet(o.rows, e);
  if (remove.size === 0) return o;
  let t = o.rows.filter((n) => !remove.has(n.id));
  return t.length === o.rows.length ? o : { ...o, rows: t };
}
function un(o, i) {
  let e = o.name.trim() || __t("\u672A\u547D\u540D\u5B57\u6BB5"),
    t = ie.includes(o.type) ? o.type : "text",
    n = new Set(),
    s = [];
  for (let r of o.options ?? []) {
    let l = r.trim();
    !l || n.has(l) || (n.add(l), s.push(l));
  }
  let f = ee(e, t, s, i);
  return (t === "formula" && (f.formula = typeof o.formula == "string" ? o.formula.trim().slice(0, 500) : ""), f);
}
function Mt(o, i, e) {
  let t = un(i),
    n = o.columns.slice(),
    s = e === void 0 ? n.length : Math.max(0, Math.min(n.length, e));
  return (n.splice(s, 0, t), { doc: { ...o, columns: n }, column: t });
}
function Qe(o, i) {
  if (!o.columns.some((s) => s.id === i)) return o;
  let e = o.columns.filter((s) => s.id !== i),
    t = o.rows.map((s) => {
      if (!(i in s.cells)) return s;
      let r = { ...s.cells };
      return (delete r[i], { ...s, cells: r });
    }),
    n = { ...o, columns: e, rows: t };
  return (
    o.views &&
      (n.views = o.views.map((s) => {
        let r = { ...s },
          a = !1;
        for (let c of ["groupBy", "coverField", "titleField", "dateField"])
          r[c] === i && (delete r[c], (a = !0));
        if (Array.isArray(r.filters) && r.filters.some((c) => c.columnId === i)) {
          let c = r.filters.filter((l) => l.columnId !== i);
          (c.length ? (r.filters = c) : delete r.filters, (a = !0));
        }
        if (r.sort && r.sort.columnId === i) (delete r.sort, (a = !0));
        if (Array.isArray(r.hiddenColumns) && r.hiddenColumns.includes(i)) {
          let c = r.hiddenColumns.filter((l) => l !== i);
          (c.length ? (r.hiddenColumns = c) : delete r.hiddenColumns, (a = !0));
        }
        if (Array.isArray(r.conditionalFormats) && r.conditionalFormats.some((c) => c.columnId === i)) {
          let c = r.conditionalFormats.filter((l) => l.columnId !== i);
          (c.length ? (r.conditionalFormats = c) : delete r.conditionalFormats, (a = !0));
        }
        return a ? r : s;
      })),
    n
  );
}
function St(o, i, e) {
  let t = e.trim();
  if (!t) return o;
  const old = o.columns.find((n) => n.id === i);
  if (!old || old.name === t) return o;
  const esc = old.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    refRe = new RegExp("\\{\\s*" + esc + "\\s*\\}", "g");
  return {
    ...o,
    columns: o.columns.map((n) =>
      n.id === i
        ? { ...n, name: t }
        : n.type === "formula" && typeof n.formula === "string"
          ? { ...n, formula: n.formula.replace(refRe, `{${t}}`) }
          : n,
    ),
  };
}
function At(o, i, e) {
  if (!Number.isFinite(e)) return o;
  let t = o.columns.find((s) => s.id === i);
  if (!t) return o;
  let n = Ue(e, t.type);
  return n === t.width && t.customWidth === !0
    ? o
    : {
        ...o,
        columns: o.columns.map((s) => (s.id === i ? { ...s, width: n, customWidth: !0 } : s)),
      };
}
function S(o, i, e, t, n = new Date().toISOString()) {
  let s = !1,
    r = o.columns.filter((a) => a.type === "lastModifiedTime"),
    l = o.rows.map((a) => {
      if (a.id !== i) return a;
      let c = a.cells[e],
        d = null;
      if (
        (t == null
          ? c != null && ((d = { ...a.cells }), delete d[e])
          : JSON.stringify(c) !== JSON.stringify(t) && (d = { ...a.cells, [e]: t }),
        !d)
      ) {
        if (o.columns.find((h) => h.id === e)?.type !== "lastModifiedTime" || c === n) return a;
        d = { ...a.cells };
      }
      s = !0;
      for (let u of r) d[u.id] = n;
      return { ...a, cells: d };
    });
  return s ? { ...o, rows: l } : o;
}
function Me(o, i, e) {
  let t = o.columns.find((a) => a.id === i),
    n = e.trim();
  if (!t || (t.type !== "select" && t.type !== "multiselect") || !n)
    return { doc: o, option: null };
  let s = (t.options ?? []).find((a) => a.name === n);
  if (s) return { doc: o, option: s };
  let r = Ke(n, (t.options ?? []).length),
    l = { ...t, options: [...(t.options ?? []), r] };
  return { doc: { ...o, columns: o.columns.map((a) => (a.id === i ? l : a)) }, option: r };
}
function Nt(o, i, e, t = new Date().toISOString()) {
  let n = o.columns.find((a) => a.id === i);
  if (!n || !(n.options ?? []).some((a) => a.id === e)) return o;
  let s = { ...n, options: (n.options ?? []).filter((a) => a.id !== e) },
    r = o.columns.filter((a) => a.type === "lastModifiedTime"),
    l = o.rows.map((a) => {
      let c = a.cells[i],
        d = null;
      if (n.type === "select") {
        if (c !== e) return a;
        ((d = { ...a.cells }), delete d[i]);
      } else if (n.type === "multiselect" && Array.isArray(c) && c.includes(e)) {
        let u = c.filter((h) => h !== e);
        ((d = { ...a.cells }), u.length ? (d[i] = u) : delete d[i]);
      }
      if (!d) return a;
      for (let u of r) d[u.id] = t;
      return { ...a, cells: d };
    });
  return { ...o, columns: o.columns.map((a) => (a.id === i ? s : a)), rows: l };
}
function te(o, i) {
  return W(o, i);
}
function hn(o, i, e, t) {
  if (i == null) return null;
  if (e === "text") {
    let r = te(o, i);
    return r === "" ? null : r;
  }
  if (e === "link" || e === "image" || e === "note") {
    let r = te(o, i).trim();
    return r === "" ? null : r;
  }
  if (e === "progress") {
    let r = null;
    if (typeof i == "number") r = i;
    else if (typeof i == "boolean") r = i ? 100 : 0;
    else if (typeof i == "string") {
      let l = i.trim().replace(/%$/, "");
      if (l) {
        let a = Number(l);
        Number.isFinite(a) && (r = a);
      }
    }
    return r === null || !Number.isFinite(r) ? null : $(r);
  }
  if (e === "number") {
    if (typeof i == "number") return Number.isFinite(i) ? i : null;
    if (typeof i == "string") {
      let r = i.trim();
      if (!r) return null;
      let l = Number(r);
      return Number.isFinite(l) ? l : null;
    }
    return typeof i == "boolean" ? (i ? 1 : 0) : null;
  }
  if (e === "checkbox") {
    if (typeof i == "boolean") return i;
    let r = String(i).trim().toLowerCase();
    return r === "true" || r === "\u662F" || r === "1" || r === "yes"
      ? !0
      : Array.isArray(i)
        ? i.length > 0
        : !1;
  }
  if (e === "date") {
    if (typeof i == "string") {
      let r = i.trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(r)) return r;
      if (/^\d{4}-\d{2}-\d{2}T/.test(r)) return r.slice(0, 10);
    }
    if (Array.isArray(i)) {
      for (let r of i) if (/^\d{4}-\d{2}-\d{2}$/.test(r)) return r;
    }
    return null;
  }
  if (e === "select") {
    if (o.type === "multiselect" && Array.isArray(i)) {
      for (let l of i) if (t.some((a) => a.id === l)) return l;
      return null;
    }
    if (typeof i == "string") {
      if (t.some((a) => a.id === i)) return i;
      let l = t.find((a) => a.name === i.trim());
      if (l) return l.id;
    }
    if (o.type === "select" || o.type === "multiselect") return null;
    let r = te(o, i).trim();
    return r ? (t.find((l) => l.name === r)?.id ?? null) : null;
  }
  if (o.type === "multiselect" && Array.isArray(i)) {
    let r = i.filter((l) => t.some((a) => a.id === l));
    return r.length ? r : null;
  }
  if (o.type === "select" && typeof i == "string") return t.some((r) => r.id === i) ? [i] : null;
  if (o.type === "select" || o.type === "multiselect") {
    let r = te(o, i).trim();
    if (!r) return null;
    let l = t.find((a) => a.name === r);
    return l ? [l.id] : null;
  }
  let n = te(o, i).trim();
  if (!n) return null;
  let s = t.find((r) => r.name === n);
  return s ? [s.id] : null;
}
function Ft(o, i, e) {
  let t = o.columns.findIndex((d) => d.id === i);
  if (t < 0) return o;
  let n = o.columns[t];
  if (n.type === e) return o;
  if (e === "formula") {
    let p = { ...n, type: "formula", formula: "" };
    (n.customWidth || (p.width = P(e)), delete p.options);
    let h = o.rows.map((g) => {
        if (!(i in g.cells)) return g;
        let f = { ...g.cells };
        return (delete f[i], { ...g, cells: f });
      }),
      m = o.columns.slice();
    return ((m[t] = p), { ...o, columns: m, rows: h });
  }
  if (e === "createdTime" || e === "lastModifiedTime" || e === "autoNumber") {
    let d = new Date().toISOString(),
      u = 0,
      h = o.rows.map((g) => {
        let f = { ...g.cells };
        return (e === "autoNumber" ? ((u += 1), (f[i] = u)) : (f[i] = d), { ...g, cells: f });
      }),
      p = { ...n, type: e };
    (n.customWidth || (p.width = P(e)), delete p.options, delete p.formula);
    let m = o.columns.slice();
    return ((m[t] = p), { ...o, columns: m, rows: h });
  }
  let s = e === "select" || e === "multiselect",
    r;
  if (s)
    if (n.type === "select" || n.type === "multiselect")
      r = (n.options ?? []).map((d) => ({ ...d }));
    else {
      let d = new Map();
      for (let u of o.rows) {
        let h = te(n, cellValueOf(o.columns, u, n)).trim();
        if (!(!h || d.has(h))) {
          if (d.size >= 100) break;
          d.set(h, Ke(h, d.size));
        }
      }
      r = [...d.values()];
    }
  let l = { ...n, type: e, options: r };
  (n.customWidth || (l.width = P(e)), s || delete l.options, delete l.formula);
  let a = o.rows.map((d) => {
      if (n.type !== "formula" && !(i in d.cells)) return d;
      let u = n.type === "formula" ? cellValueOf(o.columns, d, n) : d.cells[i],
        h = hn(n, u, e, r ?? []),
        p = { ...d.cells };
      return (h == null ? delete p[i] : (p[i] = h), { ...d, cells: p });
    }),
    c = o.columns.slice();
  return ((c[t] = l), { ...o, columns: c, rows: a });
}
function M(o, i) {
  if (typeof i == "string") return (o.options ?? []).find((e) => e.id === i);
}
function W(o, i) {
  if (i == null) return "";
  switch (o.type) {
    case "text":
      return typeof i == "string" ? i : String(i);
    case "number":
      return typeof i == "number" ? String(i) : "";
    case "progress":
      return typeof i == "number" ? `${$(i)}%` : "";
    case "link":
      return typeof i == "string" ? i : "";
    case "image":
    case "note":
      return typeof i == "string" ? i : "";
    case "checkbox":
      return i === !0 ? __t("\u662F") : __t("\u5426");
    case "date":
      return typeof i == "string" ? i : "";
    case "autoNumber":
      return typeof i == "number" ? String(i) : "";
    case "createdTime":
    case "lastModifiedTime":
      return typeof i == "string" ? ue(i) : "";
    case "formula":
      return typeof i == "number"
        ? String(i)
        : typeof i == "boolean"
          ? i
            ? "TRUE"
            : "FALSE"
          : typeof i == "string"
            ? i
            : "";
    case "select": {
      let e = M(o, i);
      return e ? e.name : "";
    }
    case "multiselect":
      return Array.isArray(i)
        ? i
            .map((e) => M(o, e)?.name ?? "")
            .filter(Boolean)
            .join(" ")
        : "";
  }
}
const formulaCache = new Map();
const FormulaErr = class extends Error {};
function formulaTokens(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i += 1;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      const m = /^(?:\d+\.?\d*|\.\d+)/.exec(src.slice(i));
      if (!m) throw new FormulaErr("syntax");
      out.push({ t: "num", v: Number(m[0]) });
      i += m[0].length;
      continue;
    }
    if (c === '"' || c === "'") {
      let val = "",
        j = i + 1,
        closed = false;
      while (j < src.length) {
        if (src[j] === "\\" && j + 1 < src.length) {
          val += src[j + 1];
          j += 2;
          continue;
        }
        if (src[j] === c) {
          closed = true;
          j += 1;
          break;
        }
        val += src[j++];
      }
      if (!closed) throw new FormulaErr("syntax");
      out.push({ t: "str", v: val });
      i = j;
      continue;
    }
    if (c === "{") {
      const j = src.indexOf("}", i + 1);
      if (j < 0) throw new FormulaErr("syntax");
      const name = src.slice(i + 1, j).trim();
      if (!name) throw new FormulaErr("syntax");
      out.push({ t: "ref", v: name });
      i = j + 1;
      continue;
    }
    if (/[A-Za-z_\u4e00-\u9fff]/.test(c)) {
      const m = /^[A-Za-z0-9_\u4e00-\u9fff]+/.exec(src.slice(i));
      const w = m[0],
        lw = w.toLowerCase();
      out.push(lw === "true" || lw === "false" ? { t: "bool", v: lw === "true" } : { t: "id", v: w });
      i += w.length;
      continue;
    }
    const two = src.slice(i, i + 2);
    if (["<=", ">=", "==", "!=", "<>", "&&", "||"].includes(two)) {
      out.push({ t: "op", v: two });
      i += 2;
      continue;
    }
    if (/[+\-*/%&(),<>!=]/.test(c)) {
      out.push({ t: c === "(" || c === ")" || c === "," ? "p" : "op", v: c });
      i += 1;
      continue;
    }
    throw new FormulaErr("syntax");
  }
  return out;
}
function formulaParse(src) {
  const toks = formulaTokens(src);
  let p = 0;
  const peek = () => toks[p],
    isP = (v) => {
      const t = peek();
      return !!t && t.t === "p" && t.v === v;
    },
    isOp = (...vs) => {
      const t = peek();
      return !!t && t.t === "op" && vs.includes(t.v);
    };
  function primary() {
    const t = toks[p++];
    if (!t) throw new FormulaErr("syntax");
    if (t.t === "num" || t.t === "str" || t.t === "bool") return { t: t.t, v: t.v };
    if (t.t === "ref") return { t: "ref", v: t.v };
    if (t.t === "id") {
      if (!isP("(")) throw new FormulaErr("syntax");
      p += 1;
      const args = [];
      if (!isP(")")) {
        args.push(expr());
        while (isP(",")) {
          p += 1;
          args.push(expr());
        }
      }
      if (!isP(")")) throw new FormulaErr("syntax");
      p += 1;
      return { t: "call", name: t.v.toLowerCase(), args };
    }
    if (t.t === "p" && t.v === "(") {
      const e = expr();
      if (!isP(")")) throw new FormulaErr("syntax");
      p += 1;
      return e;
    }
    throw new FormulaErr("syntax");
  }
  function unary() {
    if (isOp("-", "+", "!")) {
      const op = toks[p++].v;
      return { t: "un", op, a: unary() };
    }
    return primary();
  }
  function mul() {
    let a = unary();
    while (isOp("*", "/", "%")) {
      const op = toks[p++].v;
      a = { t: "bin", op, a, b: unary() };
    }
    return a;
  }
  function add() {
    let a = mul();
    while (isOp("+", "-")) {
      const op = toks[p++].v;
      a = { t: "bin", op, a, b: mul() };
    }
    return a;
  }
  function concat() {
    let a = add();
    while (isOp("&")) {
      const op = toks[p++].v;
      a = { t: "bin", op, a, b: add() };
    }
    return a;
  }
  function cmp() {
    let a = concat();
    while (isOp("=", "==", "!=", "<>", "<", ">", "<=", ">=")) {
      const op = toks[p++].v;
      a = { t: "bin", op, a, b: concat() };
    }
    return a;
  }
  function and() {
    let a = cmp();
    while (isOp("&&")) {
      p += 1;
      a = { t: "bin", op: "&&", a, b: cmp() };
    }
    return a;
  }
  function or() {
    let a = and();
    while (isOp("||")) {
      p += 1;
      a = { t: "bin", op: "||", a, b: and() };
    }
    return a;
  }
  function expr() {
    return or();
  }
  return expr();
}
function compileFormula(src) {
  const key = String(src ?? "");
  if (formulaCache.has(key)) return formulaCache.get(key);
  let res;
  try {
    res = { ast: formulaParse(key), error: null };
  } catch (e) {
    res = { ast: null, error: e instanceof FormulaErr ? e.message : "syntax" };
  }
  if (formulaCache.size > 200) formulaCache.clear();
  formulaCache.set(key, res);
  return res;
}
function formulaCollectRefs(node, out = []) {
  if (!node) return out;
  if (node.t === "ref") out.push(node.v);
  else if (node.t === "un") formulaCollectRefs(node.a, out);
  else if (node.t === "bin") {
    formulaCollectRefs(node.a, out);
    formulaCollectRefs(node.b, out);
  } else if (node.t === "call") for (const a of node.args) formulaCollectRefs(a, out);
  return out;
}
function formulaNum(v) {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v == null || v === "") return 0;
  const t = String(v).trim();
  if (t === "") return 0;
  const n = Number(t.replace(/,/g, ""));
  return Number.isFinite(n) ? n : NaN;
}
function formulaStr(v) {
  if (v == null) return "";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return String(Math.round(v * 1e10) / 1e10);
  return String(v);
}
function formulaBool(v) {
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return v !== 0;
  if (typeof v === "string") {
    const t = v.trim().toLowerCase();
    return t !== "" && t !== "false" && t !== "0";
  }
  return !!v;
}
function formulaDateMs(v) {
  const parsed = it(String(v ?? "").trim().slice(0, 10));
  if (!parsed) throw new FormulaErr("date");
  return new Date(parsed.y, parsed.m - 1, parsed.d).getTime();
}
function formulaEvalNode(node, getRef) {
  if (node.t === "num" || node.t === "str" || node.t === "bool") return node.v;
  if (node.t === "ref") return getRef(node.v);
  if (node.t === "un") {
    const val = formulaEvalNode(node.a, getRef);
    if (node.op === "!") return !formulaBool(val);
    const n = formulaNum(val);
    if (!Number.isFinite(n)) throw new FormulaErr("value");
    return node.op === "-" ? -n : n;
  }
  if (node.t === "bin") {
    if (node.op === "&&" || node.op === "||") {
      const left = formulaBool(formulaEvalNode(node.a, getRef));
      if (node.op === "&&") return left ? formulaBool(formulaEvalNode(node.b, getRef)) : false;
      return left ? true : formulaBool(formulaEvalNode(node.b, getRef));
    }
    const a = formulaEvalNode(node.a, getRef),
      b = formulaEvalNode(node.b, getRef);
    if (node.op === "&") return formulaStr(a) + formulaStr(b);
    if (["+", "-", "*", "/", "%"].includes(node.op)) {
      const x = formulaNum(a),
        y = formulaNum(b);
      if (!Number.isFinite(x) || !Number.isFinite(y)) throw new FormulaErr("value");
      if ((node.op === "/" || node.op === "%") && y === 0) throw new FormulaErr("#DIV/0!");
      return node.op === "+" ? x + y : node.op === "-" ? x - y : node.op === "*" ? x * y : node.op === "/" ? x / y : x % y;
    }
    let cmp;
    if (typeof a === "number" && typeof b === "number") cmp = a - b;
    else if (typeof a === "boolean" || typeof b === "boolean") cmp = Number(formulaBool(a)) - Number(formulaBool(b));
    else {
      const sa = formulaStr(a).trim(),
        sb = formulaStr(b).trim(),
        na = sa === "" ? NaN : Number(sa.replace(/,/g, "")),
        nb = sb === "" ? NaN : Number(sb.replace(/,/g, ""));
      cmp = Number.isFinite(na) && Number.isFinite(nb) ? na - nb : sa.localeCompare(sb, "zh-Hans-CN", { numeric: true, sensitivity: "base" });
    }
    return node.op === "=" || node.op === "==" ? cmp === 0 : node.op === "!=" || node.op === "<>" ? cmp !== 0 : node.op === "<" ? cmp < 0 : node.op === ">" ? cmp > 0 : node.op === "<=" ? cmp <= 0 : cmp >= 0;
  }
  if (node.t === "call") {
    if (node.name === "if") {
      if (node.args.length < 2) throw new FormulaErr("syntax");
      return formulaBool(formulaEvalNode(node.args[0], getRef))
        ? formulaEvalNode(node.args[1], getRef)
        : node.args[2]
          ? formulaEvalNode(node.args[2], getRef)
          : "";
    }
    const args = node.args.map((a) => formulaEvalNode(a, getRef));
    const nums = () => args.map((v) => {
      const n = formulaNum(v);
      if (!Number.isFinite(n)) throw new FormulaErr("value");
      return n;
    });
    switch (node.name) {
      case "round": {
        if (!args.length) throw new FormulaErr("syntax");
        const x = formulaNum(args[0]);
        if (!Number.isFinite(x)) throw new FormulaErr("value");
        const d = args.length > 1 ? Math.trunc(formulaNum(args[1])) : 0;
        if (!Number.isFinite(d)) throw new FormulaErr("value");
        const f = Math.pow(10, Math.max(-10, Math.min(10, d)));
        return Math.round((x + Number.EPSILON) * f) / f;
      }
      case "abs": {
        if (!args.length) throw new FormulaErr("syntax");
        const x = formulaNum(args[0]);
        if (!Number.isFinite(x)) throw new FormulaErr("value");
        return Math.abs(x);
      }
      case "floor":
      case "ceil": {
        if (!args.length) throw new FormulaErr("syntax");
        const x = formulaNum(args[0]);
        if (!Number.isFinite(x)) throw new FormulaErr("value");
        return node.name === "floor" ? Math.floor(x) : Math.ceil(x);
      }
      case "min":
      case "max": {
        if (!args.length) throw new FormulaErr("syntax");
        const ns = nums();
        return node.name === "min" ? Math.min(...ns) : Math.max(...ns);
      }
      case "sum":
      case "avg": {
        if (!args.length) throw new FormulaErr("syntax");
        const ns = nums(),
          s = ns.reduce((a, b) => a + b, 0);
        return node.name === "sum" ? s : s / ns.length;
      }
      case "concat":
        return args.map(formulaStr).join("");
      case "today": {
        const d = He();
        return re(d.y, d.m, d.d);
      }
      case "days": {
        if (args.length < 2) throw new FormulaErr("syntax");
        return Math.round((formulaDateMs(args[0]) - formulaDateMs(args[1])) / 86400000);
      }
      default:
        throw new FormulaErr("syntax");
    }
  }
  throw new FormulaErr("syntax");
}
function formulaCellOperand(cols, row, col, seen) {
  if (col.type === "formula") return evalFormula(cols, row, col, seen);
  const raw = row.cells[col.id];
  if (col.type === "checkbox") return raw === true;
  if (col.type === "number" || col.type === "progress" || col.type === "autoNumber")
    return typeof raw === "number" && Number.isFinite(raw) ? raw : null;
  if (col.type === "select") return M(col, raw)?.name ?? "";
  if (col.type === "multiselect")
    return Array.isArray(raw)
      ? raw.map((x) => M(col, x)?.name ?? "").filter(Boolean).join(", ")
      : "";
  if (col.type === "date") return typeof raw === "string" ? raw : "";
  if (col.type === "createdTime" || col.type === "lastModifiedTime")
    return typeof raw === "string" ? ue(raw) : "";
  return raw == null ? "" : raw;
}
function formulaResolveRef(cols, row, name, seen) {
  const t = String(name).trim(),
    lower = t.toLowerCase();
  let col = cols.find((c) => c.id === t) || cols.find((c) => c.name === t);
  if (!col) col = cols.find((c) => c.name.trim().toLowerCase() === lower);
  if (!col) throw new FormulaErr("ref");
  return formulaCellOperand(cols, row, col, seen);
}
function evalFormula(cols, row, col, seen = new Set()) {
  if (seen.has(col.id)) return "#循环引用";
  seen.add(col.id);
  try {
    const c = compileFormula(col.formula ?? "");
    if (c.error || !c.ast) return "#错误";
    const val = formulaEvalNode(c.ast, (name) => formulaResolveRef(cols, row, name, seen));
    if (typeof val === "number") {
      if (!Number.isFinite(val)) return "#错误";
      return Math.round(val * 1e10) / 1e10;
    }
    return val;
  } catch (e) {
    if (e instanceof FormulaErr) return e.message === "date" || e.message === "value" || e.message === "ref" || e.message === "syntax" ? "#错误" : e.message;
    return "#错误";
  } finally {
    seen.delete(col.id);
  }
}
function cellValueOf(cols, row, col) {
  if (!col) return void 0;
  return col.type === "formula" ? evalFormula(cols, row, col, new Set()) : row.cells[col.id];
}
function validateFormulaExpression(cols, expr, selfId) {
  const src = String(expr ?? "").trim();
  if (!src) return null;
  const c = compileFormula(src);
  if (c.error || !c.ast)
    return CURRENT_LANG === "en" ? "Invalid formula syntax" : "公式格式有误";
  const allowedFns = ["round", "abs", "floor", "ceil", "min", "max", "sum", "avg", "if", "concat", "today", "days"];
  const checkCalls = (node) => {
    if (!node) return null;
    if (node.t === "call") {
      if (!allowedFns.includes(node.name))
        return CURRENT_LANG === "en" ? `Unknown function: ${node.name}` : `未知函数：${node.name}`;
      for (const a of node.args) {
        const r = checkCalls(a);
        if (r) return r;
      }
    } else if (node.t === "un") return checkCalls(node.a);
    else if (node.t === "bin") return checkCalls(node.a) || checkCalls(node.b);
    return null;
  };
  const fnErr = checkCalls(c.ast);
  if (fnErr) return fnErr;
  for (const name of formulaCollectRefs(c.ast)) {
    let col = cols.find((x) => x.id === name) || cols.find((x) => x.name === name);
    if (!col) col = cols.find((x) => x.name.trim().toLowerCase() === name.toLowerCase());
    if (!col)
      return CURRENT_LANG === "en"
        ? `Field not found: ${name}`
        : `找不到字段「${name}」`;
    if (col.id === selfId)
      return CURRENT_LANG === "en" ? "A formula cannot reference itself" : "公式不能引用自身";
  }
  return null;
}
function setColumnFormula(o, i, e) {
  const f = o.columns.find((c) => c.id === i);
  if (!f || f.type !== "formula") return o;
  const v = String(e ?? "").trim().slice(0, 500);
  return v === (f.formula ?? "")
    ? o
    : { ...o, columns: o.columns.map((c) => (c.id === i ? { ...c, formula: v } : c)) };
}
function ke(o) {
  return o == null
    ? !0
    : typeof o == "string"
      ? o.trim() === ""
      : Array.isArray(o)
        ? o.length === 0
        : !1;
}
function xe(o, i) {
  let e = (o.options ?? []).findIndex((t) => t.id === i);
  return e < 0 ? Number.MAX_SAFE_INTEGER : e;
}
function pn(o, i, e) {
  switch (o.type) {
    case "number":
    case "progress":
    case "autoNumber":
    case "checkbox":
      return (
        (typeof i == "number" ? i : i === !0 ? 1 : 0) -
        (typeof e == "number" ? e : e === !0 ? 1 : 0)
      );
    case "date":
      return String(i).localeCompare(String(e));
    case "select":
      return xe(o, String(i)) - xe(o, String(e));
    case "multiselect": {
      let t = Array.isArray(i) ? i : [],
        n = Array.isArray(e) ? e : [],
        s = Math.min(t.length, n.length);
      for (let r = 0; r < s; r++) {
        let l = xe(o, t[r]) - xe(o, n[r]);
        if (l !== 0) return l;
      }
      return t.length - n.length;
    }
    case "formula":
      if (typeof i == "number" && typeof e == "number") return i - e;
      return W(o, i).localeCompare(W(o, e), "zh-Hans-CN", { numeric: !0, sensitivity: "base" });
    case "text":
    default: {
      let t = typeof i == "string" ? i : String(i),
        n = typeof e == "string" ? e : String(e);
      try {
        return t.localeCompare(n, "zh-Hans-CN", { numeric: !0, sensitivity: "base" });
      } catch {
        return t.localeCompare(n, void 0, { numeric: !0, sensitivity: "base" });
      }
    }
  }
}
function multiSort(o, i, e) {
  let t = o.map((s, r) => ({ row: s, i: r }));
  return (
    t.sort((s, r) => {
      for (let k of e) {
        let c = i.find((d) => d.id === k.columnId);
        if (!c) continue;
        let d = cellValueOf(i, s.row, c),
          u = cellValueOf(i, r.row, c),
          h = ke(d),
          p = ke(u);
        if (h && p) continue;
        if (h) return 1;
        if (p) return -1;
        let m = pn(c, d, u);
        if (m !== 0) return m * (k.dir === "desc" ? -1 : 1);
      }
      return s.i - r.i;
    }),
    t.map((s) => s.row)
  );
}
function normalizeFilterCondition(o) {
  if (!ne(o) || typeof o.columnId != "string" || !o.columnId || typeof o.op != "string" || !o.op)
    return null;
  let i = o.value;
  if (i === void 0) i = "";
  if (i !== null && typeof i != "string" && typeof i != "number" && typeof i != "boolean")
    return null;
  let e = { columnId: o.columnId, op: o.op, value: i };
  return (o.negate === !0 && (e.negate = !0), e);
}
function normalizeFilterNode(o, i = 0) {
  if (!ne(o) || i > 4) return null;
  if (Array.isArray(o.items)) {
    let e = [];
    for (let t of o.items) {
      let n = normalizeFilterNode(t, i + 1);
      n && e.push(n);
    }
    if (e.length === 0) return null;
    let t = { conj: o.conj === "or" ? "or" : "and", items: e };
    return (o.negate === !0 && (t.negate = !0), t);
  }
  return normalizeFilterCondition(o);
}
function filterFlat(o, i = []) {
  if (!o) return i;
  Array.isArray(o.items) ? o.items.forEach((e) => filterFlat(e, i)) : i.push(o);
  return i;
}
function filterIsGroup(o) {
  return !!o && Array.isArray(o.items);
}
function pruneFilterTree(o, i) {
  if (!o) return null;
  if (!filterIsGroup(o)) return i(o.columnId) ? o : null;
  let e = [];
  for (let t of o.items) {
    let n = pruneFilterTree(t, i);
    n && e.push(n);
  }
  if (e.length === 0) return null;
  let t = { conj: o.conj === "or" ? "or" : "and", items: e };
  return (o.negate === !0 && (t.negate = !0), t);
}
function cloneFilterTree(o) {
  if (!o) return null;
  if (!filterIsGroup(o)) {
    let i = { columnId: o.columnId, op: o.op, value: o.value };
    return (o.negate === !0 && (i.negate = !0), i);
  }
  let e = { conj: o.conj === "or" ? "or" : "and", items: o.items.map(cloneFilterTree) };
  return (o.negate === !0 && (e.negate = !0), e);
}
function removeFilterNode(o, i) {
  if (!o) return null;
  if (!filterIsGroup(o)) return o === i ? null : o;
  o.items = o.items
    .map((e) => (filterIsGroup(e) ? removeFilterNode(e, i) : e === i ? null : e))
    .filter(Boolean);
  return o.items.length > 0 ? o : null;
}
function filterNeedsValue(o, i) {
  let e = Se(o.type),
    t = e.find((n) => n.op === i.op) ?? e[0];
  return !!t && t.needsValue !== "none" && (i.value == null || String(i.value).trim() === "");
}
function evalFilterNode(o, i, e) {
  if (!e) return null;
  if (filterIsGroup(e)) {
    let t = [];
    for (let n of e.items) {
      let s = evalFilterNode(o, i, n);
      s !== null && t.push(s);
    }
    if (t.length === 0) return null;
    let n = e.conj === "or" ? t.some(Boolean) : t.every(Boolean);
    return e.negate === !0 ? !n : n;
  }
  let t = o.columns.find((n) => n.id === e.columnId);
  if (!t || filterNeedsValue(t, e)) return null;
  let n = gn(t, cellValueOf(o.columns, i, t), e);
  return e.negate === !0 ? !n : n;
}
function summarizeOptions(o) {
  let i = [
      { key: "count", label: __t("计数（已填）") },
      { key: "empty", label: __t("空值数") },
      { key: "unique", label: __t("唯一值数") },
    ],
    e =
      o.type === "number" || o.type === "progress" || o.type === "autoNumber" || o.type === "formula"
        ? [
            { key: "sum", label: __t("求和") },
            { key: "avg", label: __t("平均值") },
            { key: "min", label: __t("最小值") },
            { key: "max", label: __t("最大值") },
          ]
        : o.type === "date"
          ? [
              { key: "min", label: __t("最早日期") },
              { key: "max", label: __t("最晚日期") },
            ]
          : o.type === "checkbox"
            ? [{ key: "checked", label: __t("已勾选数") }]
            : [];
  return [{ key: "none", label: __t("不汇总") }, { separator: !0 }, ...e, ...(e.length ? [{ separator: !0 }] : []), ...i];
}
function summaryLabel(o, i) {
  let e = summarizeOptions(o).find((t) => t.key === i);
  return e ? e.label : "";
}
function formatAggregateNumber(o) {
  let i = Math.round(o * 100) / 100;
  try {
    return i.toLocaleString("zh-Hans-CN", { maximumFractionDigits: 2 });
  } catch {
    return String(i);
  }
}
function summarizeColumn(o, i, e, cols) {
  if (!e || e === "none") return "";
  const lookup = cols || [o];
  let t = i.map((s) => cellValueOf(lookup, s, o)),
    n = t.filter((s) => !ke(s)),
    s = o.type === "number" || o.type === "progress" || o.type === "autoNumber" || o.type === "formula";
  if (e === "count") return String(n.length);
  if (e === "empty") return String(t.length - n.length);
  if (e === "unique") {
    let r = new Set();
    for (let l of n) r.add(o.type === "select" || o.type === "multiselect" ? W(o, l) : String(l));
    return String(r.size);
  }
  if (e === "checked") return String(n.filter((r) => r === !0).length);
  if (e === "min" || e === "max") {
    if (o.type === "date") {
      let r = n.map(String).filter(Boolean).sort();
      return r.length ? (e === "min" ? r[0] : r[r.length - 1]) : "";
    }
    if (s) {
      let r = n.filter((l) => typeof l == "number" && Number.isFinite(l));
      return r.length ? formatAggregateNumber(e === "min" ? Math.min(...r) : Math.max(...r)) : "";
    }
    return "";
  }
  if (!s) return "";
  let r = n.filter((l) => typeof l == "number" && Number.isFinite(l));
  if (r.length === 0) return "";
  if (e === "sum") return formatAggregateNumber(r.reduce((l, a) => l + a, 0));
  if (e === "avg")
    return formatAggregateNumber(r.reduce((l, a) => l + a, 0) / r.length);
  return "";
}
function escapeTsv(o) {
  let i = String(o ?? "");
  return /[\t\n\r"]/.test(i) ? `"${i.replace(/"/g, '""')}"` : i;
}
function parseTSV(o) {
  let i = String(o ?? "").replace(/\r\n?/g, "\n");
  i.endsWith("\n") && (i = i.slice(0, -1));
  if (i === "") return [];
  let e = [],
    t = [],
    n = "",
    s = !1;
  for (let r = 0; r < i.length; r++) {
    let l = i[r];
    if (s)
      l === '"'
        ? i[r + 1] === '"'
          ? ((n += '"'), r++)
          : (s = !1)
        : (n += l);
    else if (l === '"' && n === "") s = !0;
    else if (l === "\t") (t.push(n), (n = ""));
    else if (l === "\n") (t.push(n), e.push(t), (t = []), (n = ""));
    else n += l;
  }
  return (t.push(n), e.push(t), e);
}
function parsePastedValue(o, i) {
  let e = typeof i == "string" ? i : String(i ?? "");
  if (Te(o.type) || o.type === "image") return { skip: !0 };
  if (o.type === "text") return { value: e.trim() === "" ? null : e };
  if (o.type === "link") {
    let t = e.trim();
    return { value: t === "" ? null : t };
  }
  if (o.type === "number") {
    let t = e.trim();
    if (t === "") return { value: null };
    let n = Number(t.replace(/,/g, ""));
    return Number.isFinite(n) ? { value: n } : { skip: !0 };
  }
  if (o.type === "progress") {
    let t = e.trim().replace(/%$/, "");
    if (t === "") return { value: null };
    let n = Number(t);
    return Number.isFinite(n) ? { value: $(n) } : { skip: !0 };
  }
  if (o.type === "checkbox") {
    let t = e.trim().toLowerCase();
    if (t === "") return { value: null };
    if (["true", "1", "yes", "y", "✓", "是", "已勾选", "已完成"].includes(t)) return { value: !0 };
    if (["false", "0", "no", "n", "✗", "否", "未勾选", "未完成"].includes(t)) return { value: !1 };
    return { skip: !0 };
  }
  if (o.type === "date") {
    let t = e.trim().replace(/[/.]/g, "-");
    if (t === "") return { value: null };
    let n = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (!n) return { skip: !0 };
    let s = `${n[1]}-${n[2].padStart(2, "0")}-${n[3].padStart(2, "0")}`,
      r = new Date(`${s}T00:00:00`);
    return !Number.isNaN(r.getTime()) &&
      r.getFullYear() === +n[1] &&
      r.getMonth() + 1 === +n[2] &&
      r.getDate() === +n[3]
      ? { value: s }
      : { skip: !0 };
  }
  if (o.type === "select") {
    let t = e.trim();
    if (t === "") return { value: null };
    let n = (o.options ?? []).find(
      (s) => s.id === t || s.name.trim().toLowerCase() === t.toLowerCase(),
    );
    return n ? { value: n.id } : { skip: !0 };
  }
  if (o.type === "multiselect") {
    let t = e.trim();
    if (t === "") return { value: null };
    let n = [],
      s = t.split(/\s*[,，、;；]\s*/).filter(Boolean);
    for (let r of s) {
      let l = (o.options ?? []).find(
        (a) => a.id === r || a.name.trim().toLowerCase() === r.toLowerCase(),
      );
      if (!l) return { skip: !0 };
      n.includes(l.id) || n.push(l.id);
    }
    return { value: n.length ? n : null };
  }
  if (o.type === "note") {
    let t = e
      .trim()
      .replace(/^!?\[\[/, "")
      .replace(/\]\]$/, "")
      .split("|")[0]
      .trim();
    return { value: t === "" ? null : t };
  }
  return { skip: !0 };
}
function fn(o, i, e) {
  let t = e.trim().toLowerCase();
  if (!t) return !0;
  const terms = t.split(/\s+/).filter(Boolean);
  if (terms.length === 1) {
    for (let n of o.columns) if (W(n, cellValueOf(o.columns, i, n)).toLowerCase().includes(t)) return !0;
    return !1;
  }
  const cells = o.columns.map((n) => W(n, cellValueOf(o.columns, i, n)).toLowerCase());
  return terms.every((term) => cells.some((c) => c.includes(term)));
}
function A(o, i, e) {
  let t = o.rows.find((n) => n.id === i);
  return t ? t.cells[e] : void 0;
}
function Rt(o, i, e, t) {
  let n = t.trim();
  if (!n) return o;
  let s = o.columns.find((l) => l.id === i);
  if (!s || !(s.options ?? []).some((l) => l.id === e)) return o;
  let r = (s.options ?? []).map((l) => (l.id === e && l.name !== n ? { ...l, name: n } : l));
  return { ...o, columns: o.columns.map((l) => (l.id === i ? { ...l, options: r } : l)) };
}
function Ht(o, i, e, t) {
  let n = o.columns.find((r) => r.id === i);
  if (!n || !(n.options ?? []).some((r) => r.id === e)) return o;
  let s = (n.options ?? []).map((r) => (r.id === e && r.color !== t ? { ...r, color: t } : r));
  return { ...o, columns: o.columns.map((r) => (r.id === i ? { ...r, options: s } : r)) };
}
function Je(o, i, e) {
  let t = o.columns.findIndex((l) => l.id === i),
    n = t + e;
  if (t < 0 || n < 0 || n >= o.columns.length) return o;
  let s = o.columns.slice(),
    [r] = s.splice(t, 1);
  return (s.splice(n, 0, r), { ...o, columns: s });
}
function et(o, i, e) {
  let t = o.columns.findIndex((a) => a.id === i);
  if (t < 0) return o;
  let n = Math.max(0, Math.min(o.columns.length, e));
  if (n === t || n === t + 1) return o;
  let s = o.columns.slice(),
    [r] = s.splice(t, 1),
    l = t < n ? n - 1 : n;
  return (s.splice(l, 0, r), { ...o, columns: s });
}
function tt(o, i, e) {
  const row = o.rows.find((r) => r.id === i);
  if (!row) return o;
  const siblings = o.rows.filter((r) => (r.parentId || null) === (row.parentId || null));
  const idx = siblings.findIndex((r) => r.id === i);
  const target = siblings[idx + e];
  if (!target) return o;
  return Bt(o, i, target.id, e < 0);
}
function Bt(o, i, e, before) {
  const drag = o.rows.find((r) => r.id === i);
  const target = o.rows.find((r) => r.id === e);
  if (!drag || !target || i === e) return o;
  if ((drag.parentId || null) !== (target.parentId || null)) return o;
  const blockIds = rowSubtreeIdSet(o.rows, [i]);
  const block = o.rows.filter((r) => blockIds.has(r.id));
  const rest = o.rows.filter((r) => !blockIds.has(r.id));
  const targetIdx = rest.findIndex((r) => r.id === e);
  if (targetIdx < 0) return o;
  let at;
  if (before) at = targetIdx;
  else {
    const targetSub = rowSubtreeIdSet(rest, [e]);
    let last = targetIdx;
    rest.forEach((r, idx) => {
      if (idx >= targetIdx && targetSub.has(r.id)) last = idx;
    });
    at = last + 1;
  }
  const rows = rest.slice();
  rows.splice(at, 0, ...block);
  return { ...o, rows };
}
function Se(o) {
  let i = [
    { op: "isEmpty", label: __t("为空"), needsValue: "none" },
    { op: "notEmpty", label: __t("不为空"), needsValue: "none" },
  ];
  switch (o) {
    case "formula":
      return [
        { op: "eq", label: __t("等于"), needsValue: "text" },
        { op: "ne", label: __t("不等于"), needsValue: "text" },
        { op: "gt", label: __t("大于"), needsValue: "text" },
        { op: "gte", label: __t("大于等于"), needsValue: "text" },
        { op: "lt", label: __t("小于"), needsValue: "text" },
        { op: "lte", label: __t("小于等于"), needsValue: "text" },
        { op: "contains", label: __t("包含"), needsValue: "text" },
        { op: "notContains", label: __t("不包含"), needsValue: "text" },
        { op: "startsWith", label: __t("开头是"), needsValue: "text" },
        { op: "endsWith", label: __t("结尾是"), needsValue: "text" },
        ...i,
      ];
    case "text":
    case "link":
    case "image":
    case "note":
    case "createdTime":
    case "lastModifiedTime":
      return [
        { op: "contains", label: __t("包含"), needsValue: "text" },
        { op: "notContains", label: __t("不包含"), needsValue: "text" },
        { op: "eq", label: __t("等于"), needsValue: "text" },
        { op: "ne", label: __t("不等于"), needsValue: "text" },
        { op: "startsWith", label: __t("开头是"), needsValue: "text" },
        { op: "endsWith", label: __t("结尾是"), needsValue: "text" },
        ...i,
      ];
    case "number":
    case "progress":
    case "autoNumber":
      return [
        { op: "eq", label: __t("等于"), needsValue: "number" },
        { op: "ne", label: __t("不等于"), needsValue: "number" },
        { op: "gt", label: __t("大于"), needsValue: "number" },
        { op: "gte", label: __t("大于等于"), needsValue: "number" },
        { op: "lt", label: __t("小于"), needsValue: "number" },
        { op: "lte", label: __t("小于等于"), needsValue: "number" },
        ...i,
      ];
    case "date":
      return [
        { op: "eq", label: __t("等于"), needsValue: "date" },
        { op: "ne", label: __t("不等于"), needsValue: "date" },
        { op: "gt", label: __t("晚于"), needsValue: "date" },
        { op: "gte", label: __t("不早于"), needsValue: "date" },
        { op: "lt", label: __t("早于"), needsValue: "date" },
        { op: "lte", label: __t("不晚于"), needsValue: "date" },
        ...i,
      ];
    case "select":
      return [
        { op: "eq", label: __t("是"), needsValue: "option" },
        { op: "ne", label: __t("不是"), needsValue: "option" },
        ...i,
      ];
    case "multiselect":
      return [
        { op: "includes", label: __t("包含选项"), needsValue: "option" },
        { op: "excludes", label: __t("不包含选项"), needsValue: "option" },
        ...i,
      ];
    case "checkbox":
      return [
        { op: "isTrue", label: __t("已勾选"), needsValue: "none" },
        { op: "isFalse", label: __t("未勾选"), needsValue: "none" },
      ];
  }
}
function gn(o, i, e) {
  if (e.op === "isEmpty") return ke(i);
  if (e.op === "notEmpty") return !ke(i);
  if (e.op === "isTrue") return i === !0;
  if (e.op === "isFalse") return i !== !0;
  if (i == null) return !1;
  switch (o.type) {
    case "number":
    case "progress":
    case "autoNumber": {
      let t = typeof i == "number" ? i : Number(i),
        n = Number(e.value);
      return !Number.isFinite(t) || !Number.isFinite(n) || String(e.value).trim() === ""
        ? !1
        : e.op === "eq"
          ? t === n
          : e.op === "ne"
            ? t !== n
            : e.op === "gt"
              ? t > n
              : e.op === "gte"
                ? t >= n
                : e.op === "lt"
                  ? t < n
                  : e.op === "lte"
                    ? t <= n
                    : !1;
    }
    case "date": {
      let t = String(i),
        n = String(e.value ?? "").trim();
      return n === ""
        ? !1
        : e.op === "eq"
          ? t === n
          : e.op === "ne"
            ? t !== n
            : e.op === "gt"
              ? t > n
              : e.op === "gte"
                ? t >= n
                : e.op === "lt"
                  ? t < n
                  : e.op === "lte"
                    ? t <= n
                    : !1;
    }
    case "select":
      return e.op === "eq" ? i === e.value : e.op === "ne" ? i !== e.value : !1;
    case "multiselect":
      return Array.isArray(i)
        ? e.op === "includes"
          ? i.includes(e.value)
          : e.op === "excludes"
            ? !i.includes(e.value)
            : !1
        : !1;
    case "formula": {
      const text = W(o, i).trim(),
        q = String(e.value ?? "").trim();
      const num = typeof i === "number" ? i : text === "" ? NaN : Number(text.replace(/,/g, "")),
        qn = q === "" ? NaN : Number(q.replace(/,/g, ""));
      if (["eq", "ne", "gt", "gte", "lt", "lte"].includes(e.op) && Number.isFinite(num) && Number.isFinite(qn))
        return e.op === "eq"
          ? num === qn
          : e.op === "ne"
            ? num !== qn
            : e.op === "gt"
              ? num > qn
              : e.op === "gte"
                ? num >= qn
                : e.op === "lt"
                  ? num < qn
                  : num <= qn;
      const lower = text.toLowerCase(),
        ql = q.toLowerCase();
      return e.op === "eq"
        ? lower === ql
        : e.op === "ne"
          ? lower !== ql
          : e.op === "contains"
            ? lower.includes(ql)
            : e.op === "notContains"
              ? !lower.includes(ql)
              : e.op === "startsWith"
                ? lower.startsWith(ql)
                : e.op === "endsWith"
                  ? lower.endsWith(ql)
                  : !1;
    }
    case "text":
    default: {
      let t = W(o, i),
        n = String(e.value ?? "")
          .trim()
          .toLowerCase(),
        s = t.trim().toLowerCase();
      return e.op === "eq"
        ? s === n
        : e.op === "ne"
          ? s !== n
          : e.op === "contains"
            ? t.toLowerCase().includes(n)
            : e.op === "notContains"
              ? !t.toLowerCase().includes(n)
              : e.op === "startsWith"
                ? s.startsWith(n)
                : e.op === "endsWith"
                  ? s.endsWith(n)
                  : !1;
    }
  }
}
function _(o, i) {
  let e = o.rows.filter((t) => fn(o, t, i.query));
  if (i.filterGroup) {
    let t = i.filterGroup;
    e = e.filter((n) => {
      let s = evalFilterNode(o, n, t);
      return s === null ? !0 : s;
    });
  }
  if (Array.isArray(i.sorts) && i.sorts.length > 0) e = multiSort(e, o.columns, i.sorts);
  return e;
}
const R = "__empty__";
function Ae(o, i, e) {
  let t = o.columns.find((r) => r.id === e);
  if (!t) return [];
  if (t.type === "select") {
    let r = [];
    for (let a of t.options ?? []) {
      let c = i.filter((d) => cellValueOf(o.columns, d, t) === a.id);
      c.length && r.push({ key: `o:${a.id}`, label: a.name, color: a.color, rows: c });
    }
    let l = i.filter((a) => !M(t, cellValueOf(o.columns, a, t)));
    return (l.length && r.push({ key: R, label: __t("\u672A\u8BBE\u7F6E"), rows: l }), r);
  }
  if (t.type === "multiselect") {
    let r = t.options ?? [],
      l = (d) => {
        let u = r.findIndex((h) => h.id === d);
        return u < 0 ? Number.MAX_SAFE_INTEGER : u;
      },
      a = new Map();
    for (let d of i) {
      let u = cellValueOf(o.columns, d, t),
        h = Array.isArray(u)
          ? u
              .filter((g) => r.some((f) => f.id === g))
              .slice()
              .sort((g, f) => l(g) - l(f))
          : [],
        p = h.length ? `m:${h.join(",")}` : R,
        m = a.get(p);
      (m || ((m = { ids: h, rows: [] }), a.set(p, m)), m.rows.push(d));
    }
    return Array.from(a.keys())
      .sort((d, u) => {
        if (d === R) return 1;
        if (u === R) return -1;
        let h = a.get(d).ids,
          p = a.get(u).ids,
          m = Math.min(h.length, p.length);
        for (let g = 0; g < m; g++) {
          let f = l(h[g]) - l(p[g]);
          if (f !== 0) return f;
        }
        return h.length - p.length;
      })
      .map((d) => {
        let u = a.get(d);
        if (d === R) return { key: d, label: __t("\u672A\u8BBE\u7F6E"), rows: u.rows };
        let h = u.ids.map((p) => M(t, p)?.name ?? "").filter(Boolean);
        return { key: d, label: h.join("\u3001"), color: M(t, u.ids[0])?.color, rows: u.rows };
      });
  }
  if (t.type === "checkbox") {
    let r = i.filter((c) => cellValueOf(o.columns, c, t) !== !0),
      l = i.filter((c) => cellValueOf(o.columns, c, t) === !0),
      a = [];
    return (
      r.length && a.push({ key: "b:false", label: __t("\u672A\u52FE\u9009"), rows: r }),
      l.length && a.push({ key: "b:true", label: __t("\u5DF2\u52FE\u9009"), rows: l }),
      a
    );
  }
  let n = new Map();
  for (let r of i) {
    let l = W(t, cellValueOf(o.columns, r, t)).trim(),
      a = l ? `v:${l}` : R,
      c = n.get(a);
    c ? c.push(r) : n.set(a, [r]);
  }
  return Array.from(n.keys())
    .sort((r, l) =>
      r === R
        ? 1
        : l === R
          ? -1
          : r
              .slice(2)
              .localeCompare(l.slice(2), "zh-Hans-CN", { numeric: !0, sensitivity: "base" }),
    )
    .map((r) => ({
      key: r,
      label: r === R ? __t("\u672A\u8BBE\u7F6E") : r.slice(2),
      rows: n.get(r),
    }));
}
const O = require("obsidian");
const vn = "http://www.w3.org/2000/svg",
  bn = {
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    filter: '<path d="M4 5h16l-6.2 7.4V19l-3.6-1.8v-4.8L4 5z"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    minusCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    expand:
      '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    shrink:
      '<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="M14 10l7-7"/><path d="M3 21l7-7"/>',
    note: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronUp: '<path d="m18 15-6-6-6 6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    chevronsLeft: '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
    chevronsRight: '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
    group:
      '<rect x="3" y="4" width="18" height="6" rx="1.6"/><path d="M3 14h18"/><path d="M3 19h12"/>',
    trash:
      '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    type: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
    calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01"/><path d="M12 11h.01"/><path d="M16 11h.01"/><path d="M8 15h.01"/><path d="M12 15h.01"/><path d="M16 15h.01"/><path d="M8 19h.01"/><path d="M12 19h.01"/><path d="M16 19h.01"/>',
    hash: '<path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="M16 3l-2 18"/>',
    checkbox: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 2.7 2.7L16 9"/>',
    calendar:
      '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    circleDot:
      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>',
    listChecks:
      '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 18h8"/>',
    listTree:
      '<path d="M21 12h-8"/><path d="M21 6H8"/><path d="M21 18h-8"/><path d="M3 6v4c0 1.1.9 2 2 2h3"/><path d="M3 10v6c0 1.1.9 2 2 2h3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    table:
      '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18"/><path d="M3 15h18"/><path d="M9 4v16"/><path d="M15 4v16"/>',
    upload:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    palette:
      '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    inbox:
      '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    rows3:
      '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/>',
    layoutGrid:
      '<rect width="7" height="7" x="3" y="3" rx="1.4"/><rect width="7" height="7" x="14" y="3" rx="1.4"/><rect width="7" height="7" x="14" y="14" rx="1.4"/><rect width="7" height="7" x="3" y="14" rx="1.4"/>',
    eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:
      '<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="m2 2 20 20"/>',
    moreHorizontal:
      '<circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    arrowUpDown:
      '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    gripVertical:
      '<circle cx="9" cy="5" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="19" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="19" r="1.2" fill="currentColor" stroke="none"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    externalLink:
      '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    percent:
      '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    history:
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    kanban:
      '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 7v7"/><path d="M12 7v4"/><path d="M16 7v9"/>',
    gallery:
      '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    image:
      '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    listOrdered:
      '<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
  };
function v(o, i) {
  let e = activeDocument.createElementNS(vn, "svg");
  if (
    (e.setAttribute("viewBox", "0 0 24 24"),
    e.setAttribute("fill", "none"),
    e.setAttribute("stroke", "currentColor"),
    e.setAttribute("stroke-width", "1.8"),
    e.setAttribute("stroke-linecap", "round"),
    e.setAttribute("stroke-linejoin", "round"),
    e.setAttribute("aria-hidden", "true"),
    e.setAttribute("focusable", "false"),
    e.classList.add("og-ic"),
    i)
  )
    for (let t of i.split(" ")) t && e.classList.add(t);
  let n = bn[o] ?? "";
  if (n) {
    try {
      const r = new DOMParser().parseFromString(`<svg xmlns="${vn}">${n}</svg>`, "image/svg+xml");
      for (const l of Array.from(r.documentElement.childNodes))
        e.appendChild(activeDocument.importNode(l, !0));
    } catch { /* ignore */ }
  }
  return e;
}
function B(o) {
  switch (o) {
    case "number":
      return "hash";
    case "progress":
      return "percent";
    case "link":
      return "link";
    case "image":
      return "image";
    case "note":
      return "note";
    case "checkbox":
      return "checkbox";
    case "date":
      return "calendar";
    case "select":
      return "circleDot";
    case "multiselect":
      return "listChecks";
    case "autoNumber":
      return "listOrdered";
    case "createdTime":
      return "clock";
    case "lastModifiedTime":
      return "history";
    case "formula":
      return "calculator";
    case "text":
    default:
      return "type";
  }
}
const Q = class extends O.Modal {
  constructor(e, t) {
    super(e);
    this.errorEl = null;
    ((this.opts = t), (this.value = t.value ?? ""));
  }
  onOpen() {
    let { contentEl: e } = this;
    (this.modalEl.addClass("og-modal-shell"),
      this.titleEl.setText(this.opts.title),
      e.empty(),
      e.addClass("og-modal"));
    let t = e.createEl("input", {
      cls: "og-modal-input",
      type: "text",
      value: this.value,
      attr: { placeholder: this.opts.placeholder ?? "" },
    });
    (this.opts.label && t.setAttribute("aria-label", this.opts.label),
      t.addEventListener("input", () => {
        ((this.value = t.value), this.errorEl && this.errorEl.setText(""));
      }),
      (this.errorEl = e.createDiv({ cls: "og-modal-error" })));
    let n = e.createDiv({ cls: "og-modal-buttons" });
    n.createEl("button", { text: __t("\u53D6\u6D88"), cls: "og-btn" }).addEventListener(
      "click",
      () => this.close(),
    );
    let r = n.createEl("button", {
        text: this.opts.confirmLabel ?? __t("\u786E\u5B9A"),
        cls: "og-btn mod-cta",
      }),
      l = () => {
        let a = t.value.trim(),
          c = this.opts.validate
            ? this.opts.validate(a)
            : a
              ? null
              : __t("\u4E0D\u80FD\u4E3A\u7A7A");
        if (c) {
          (this.errorEl?.setText(c), t.focus());
          return;
        }
        (this.close(), this.opts.onSubmit(a));
      };
    (r.addEventListener("click", l),
      this.scope.register([], "Enter", (a) => (a.preventDefault(), l(), !1)),
      this.scope.register([], "Escape", (a) => (a.preventDefault(), this.close(), !1)),
      window.setTimeout(() => {
        (t.focus(), t.select());
      }, 0));
  }
  onClose() {
    this.contentEl.empty();
  }
};
const GridConfirmModal = class extends O.Modal {
  constructor(e, t) {
    super(e);
    this.opts = t;
  }
  onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass("og-modal");
    this.modalEl.addClass("og-modal-shell");
    this.titleEl.setText(this.opts.title);
    this.contentEl.createDiv({ cls: "og-modal-hint", text: this.opts.message });
    const buttons = this.contentEl.createDiv({ cls: "og-modal-buttons" });
    buttons
      .createEl("button", { cls: "og-btn", text: __t("\u53D6\u6D88", "Cancel") })
      .addEventListener("click", () => this.close());
    buttons
      .createEl("button", {
        cls: "og-btn mod-warning",
        text: this.opts.confirmLabel ?? __t("\u5220\u9664", "Delete"),
      })
      .addEventListener("click", () => {
        this.close();
        this.opts.onConfirm?.();
      });
    this.scope.register([], "Escape", (e) => (e.preventDefault(), this.close(), !1));
  }
  onClose() {
    this.contentEl.empty();
  }
};
function yn(o) {
  return o
    .split(/[\n,，、;；]+/)
    .map((i) => i.trim())
    .filter(Boolean);
}
const NotePicker = class extends E.FuzzySuggestModal {
  constructor(e, t) {
    super(e);
    ((this.onPick = t), this.setPlaceholder(__t("搜索要引用的笔记…")));
  }
  getItems() {
    return this.app.vault
      .getMarkdownFiles()
      .slice()
      .sort((e, t) =>
        e.path.localeCompare(t.path, "zh-Hans-CN", { numeric: !0, sensitivity: "base" }),
      );
  }
  getItemText(e) {
    return e.path;
  }
  onChooseItem(e) {
    this.onPick(e.path);
  }
};
function autosizeRecordTextarea(ta) {
  if (!ta || !ta.isConnected) return;
  ta.style.height = "auto";
  const cs = getComputedStyle(ta),
    border =
      (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
  ta.style.height = Math.ceil(ta.scrollHeight + border) + "px";
}
function buildRecordControl(field, col, val, onChange, onFirst, view) {
  const type = col.type,
    set = (v) => onChange(col.id, v),
    first = (el) => onFirst && onFirst(el);
  if (type === "formula") {
    const wrap = field.createDiv({ cls: "og-rowedit-formula" }),
      text = wrap.createSpan({
        cls:
          "og-rowedit-formula-text" +
          (typeof val === "string" && val.startsWith("#") ? " is-error" : ""),
        text: W(col, val) || "—",
      });
    if (view && typeof view.promptFormulaColumn === "function") {
      const editBtn = wrap.createEl("button", {
        cls: "og-rowedit-image-btn",
        type: "button",
        text: __t("编辑公式"),
      });
      editBtn.addEventListener("click", () => view.promptFormulaColumn(col.id));
      first(editBtn);
    }
    text.setAttribute("title", col.formula ?? "");
    return;
  }
  if (type === "text") {
    const ta = field.createEl("textarea", {
      cls: "og-modal-textarea og-rowedit-textarea og-rd-textarea",
      attr: { rows: "1", placeholder: __t("输入文本") },
    });
    ((ta.value = typeof val == "string" ? val : ""),
      ta.addEventListener("input", () => {
        const t = ta.value;
        set(t.trim() === "" ? null : t);
        autosizeRecordTextarea(ta);
      }),
      first(ta));
  } else if (type === "link") {
    const input = field.createEl("input", {
      cls: "og-modal-input og-rowedit-input",
      type: "text",
      attr: { placeholder: "https://…" },
    });
    ((input.value = typeof val == "string" ? val : ""),
      input.addEventListener("input", () => {
        const t = input.value.trim();
        set(t === "" ? null : t);
      }),
      first(input));
  } else if (type === "note") {
    const wrap = field.createDiv({ cls: "og-rowedit-note" }),
      card = wrap.createDiv({ cls: "og-rowedit-note-card" }),
      actions = wrap.createDiv({ cls: "og-rowedit-image-actions" });
    let cur = typeof val == "string" ? val.trim() : "";
    const ic = card.createSpan({ cls: "og-rowedit-note-ic" });
    ic.appendChild(v("note"));
    const label = card.createSpan({ cls: "og-rowedit-note-text" });
    const pickBtn = actions.createEl("button", { cls: "og-rowedit-image-btn", type: "button" }),
      clearBtn = actions.createEl("button", {
        cls: "og-rowedit-image-btn is-subtle",
        type: "button",
        text: __t("清除"),
      });
    const sync = () => {
      ((label.textContent = cur ? (view ? view.noteDisplayName(cur) : cur) : __t("未选择笔记")),
        label.classList.toggle("is-placeholder", !cur),
        (card.title = cur || __t("点击选择笔记")),
        clearBtn.classList.toggle("is-hidden", !cur),
        (pickBtn.textContent = cur ? __t("更换笔记") : __t("选择笔记")));
    };
    pickBtn.addEventListener("click", () => {
      if (!view) return;
      view.pickNoteReference((dest) => {
        ((cur = dest), sync(), set(dest));
      });
    });
    clearBtn.addEventListener("click", () => {
      ((cur = ""), sync(), set(null));
    });
    card.addEventListener("click", () => {
      cur && view ? view.openNoteReference(cur) : pickBtn.click();
    });
    (sync(), first(pickBtn));
  } else if (type === "image") {
    const wrap = field.createDiv({ cls: "og-rowedit-image" }),
      preview = wrap.createDiv({ cls: "og-rowedit-image-preview" }),
      actions = wrap.createDiv({ cls: "og-rowedit-image-actions" });
    let cur = typeof val == "string" ? val.trim() : "";
    const pickBtn = actions.createEl("button", { cls: "og-rowedit-image-btn", type: "button" }),
      clearBtn = actions.createEl("button", {
        cls: "og-rowedit-image-btn is-subtle",
        type: "button",
        text: __t("清除"),
      }),
      pathEl = wrap.createSpan({ cls: "og-rowedit-image-path" });
    const sync = () => {
      preview.empty();
      const info = view
        ? view.imageInfoForValue(cur)
        : { hasValue: !!cur, exists: false, src: null, path: cur };
      if (info.src) {
        const img = activeDocument.createElement("img");
        ((img.src = info.src),
          (img.alt = ""),
          img.addEventListener(
            "error",
            () => {
              (preview.empty(),
                preview.createSpan({ cls: "og-rowedit-image-empty", text: __t("图片无法预览") }));
            },
            { once: !0 },
          ),
          preview.appendChild(img));
      } else if (info.hasValue && !info.exists)
        preview.createSpan({
          cls: "og-rowedit-image-empty is-missing",
          text: __t("图片文件已丢失"),
        });
      else if (info.hasValue)
        preview.createSpan({ cls: "og-rowedit-image-empty", text: __t("图片无法预览") });
      else preview.createSpan({ cls: "og-rowedit-image-empty", text: __t("未选择图片") });
      ((pickBtn.textContent = cur
        ? info.hasValue && !info.exists
          ? __t("重新上传")
          : __t("更换图片")
        : __t("选择图片")),
        clearBtn.classList.toggle("is-hidden", !cur),
        (clearBtn.textContent = info.hasValue && !info.exists ? __t("移除引用") : __t("清除")),
        (pathEl.textContent = cur),
        (pathEl.title = cur),
        pathEl.classList.toggle("is-hidden", !cur));
    };
    pickBtn.addEventListener("click", async () => {
      if (!view) return;
      try {
        const dest = await view.pickAndImportImage();
        if (!dest) return;
        ((cur = dest), sync(), set(dest));
      } catch (err) {
        new E.Notice(
          CURRENT_LANG === "en"
            ? `Failed to select image: ${err instanceof Error ? err.message : String(err)}`
            : `选择图片失败：${err instanceof Error ? err.message : String(err)}`,
        );
      }
    });
    clearBtn.addEventListener("click", () => {
      ((cur = ""), sync(), set(null));
    });
    (sync(), first(pickBtn));
  } else if (type === "number" || type === "progress") {
    const input = field.createEl("input", {
      cls: "og-modal-input og-rowedit-input",
      type: "number",
      attr:
        type === "progress"
          ? { min: "0", max: "100", step: "1", placeholder: "0–100" }
          : { step: "any", placeholder: __t("数值") },
    });
    input.value = typeof val == "number" ? String(val) : "";
    (input.addEventListener("input", () => {
      const t = input.value.trim();
      if (t === "") {
        set(null);
        return;
      }
      let n = Number(t);
      if (!Number.isFinite(n)) return;
      (type === "progress" && (n = Math.max(0, Math.min(100, Math.round(n)))), set(n));
    }),
      first(input));
  } else if (type === "checkbox") {
    const input = field.createEl("input", {
      cls: "og-checkbox og-rowedit-check",
      type: "checkbox",
    });
    ((input.checked = val === !0),
      input.addEventListener("change", () => set(input.checked)),
      first(input));
  } else if (type === "date") {
    const btn = field.createEl("button", { cls: "og-rowedit-date", type: "button" });
    btn.appendChild(v("calendar", "og-rowedit-date-ic"));
    const text = btn.createSpan({ cls: "og-rowedit-date-text" });
    let cur = typeof val == "string" && /^\d{4}-\d{2}-\d{2}$/.test(val) ? val : "";
    const sync = () => {
      ((text.textContent = cur || __t("选择日期")), text.classList.toggle("is-placeholder", !cur));
    };
    (sync(),
      btn.addEventListener("click", () => {
        Be.open({
          anchor: btn,
          value: cur || null,
          onPick: (r) => {
            ((cur = r ?? ""), sync(), set(r ?? null));
          },
        });
      }),
      first(btn));
  } else if (type === "select") {
    const sel = field.createEl("select", { cls: "og-rowedit-select" });
    const empty = sel.createEl("option", { text: __t("未设置") });
    empty.value = "";
    for (const opt of col.options ?? []) {
      const o = sel.createEl("option", { text: opt.name });
      o.value = opt.id;
    }
    ((sel.value = typeof val == "string" ? val : ""),
      sel.addEventListener("change", () => set(sel.value || null)),
      first(sel));
  } else if (type === "multiselect") {
    const wrap = field.createDiv({ cls: "og-rowedit-options" }),
      selected = Array.isArray(val) ? val : [],
      checks = [];
    for (const opt of col.options ?? []) {
      const label = wrap.createEl("label", { cls: "og-rowedit-opt" }),
        cb = label.createEl("input", { cls: "og-checkbox", type: "checkbox" });
      ((cb.checked = selected.includes(opt.id)),
        label.appendChild(Ve(opt.name, opt.color)),
        checks.push({ id: opt.id, cb }),
        first(cb));
      cb.addEventListener("change", () => {
        const list = (col.options ?? [])
          .filter((o) => checks.some((x) => x.id === o.id && x.cb.checked))
          .map((o) => o.id);
        set(list.length ? list : null);
      });
    }
  } else {
    const text = W(col, val).trim();
    field.createSpan({ cls: "og-rowedit-readonly", text: text || "—" });
  }
}
const Ne = class extends O.Modal {
    constructor(e, t, n = [], cols = []) {
      super(e);
      this.errorEl = null;
      ((this.onSubmit = t), (this.existingNames = n), (this.columns = cols), (this.autoName = ""));
    }
    onOpen() {
      let { contentEl: e } = this;
      (this.modalEl.addClass("og-modal-shell"),
        this.titleEl.setText(__t("\u6DFB\u52A0\u5B57\u6BB5")),
        e.empty(),
        e.addClass("og-modal"));
      let t = "text",
        n = e.createEl("input", {
          cls: "og-modal-input",
          type: "text",
          attr: {
            placeholder: __t(
              "\u5B57\u6BB5\u540D\u79F0\uFF0C\u4F8B\u5982\u300C\u72B6\u6001\u300D\u300C\u4F18\u5148\u7EA7\u300D",
            ),
          },
        });
      let I = () => {
        let f = cn(
          this.existingNames.map((b) => ({ name: b })),
          __t(se[t]),
        );
        return ((this.autoName = f), f);
      };
      ((this.autoName = I()),
        (n.value = this.autoName),
        n.addEventListener("input", () => {
          this.errorEl && this.errorEl.setText("");
        }));
      let s = e.createDiv({ cls: "og-modal-field" });
      s.createSpan({ cls: "og-modal-label", text: __t("\u5B57\u6BB5\u7C7B\u578B") });
      let r = s.createDiv({ cls: "og-type-picker" }),
        l = new Map();
      for (let f of ie) {
        let b = r.createEl("button", {
          cls: "og-type-option",
          type: "button",
          attr: { "aria-pressed": f === t ? "true" : "false", "data-type": f },
        });
        (b.appendChild(v(B(f), "og-type-option-ic")),
          b.createSpan({ text: __t(se[f]) }),
          f === t && b.addClass("is-active"),
          b.addEventListener("click", () => {
            let C = n.value.trim();
            ((C === "" || C === this.autoName) &&
              ((t = f), (this.autoName = I()), (n.value = this.autoName)),
              (t = f),
              l.forEach((T, tt) => {
                (T.toggleClass("is-active", tt === f),
                  T.setAttribute("aria-pressed", tt === f ? "true" : "false"));
              }),
              u());
          }),
          l.set(f, b));
      }
      let a = e.createDiv({ cls: "og-modal-field og-modal-options" }),
        c = a.createSpan({ cls: "og-modal-label", text: __t("\u53EF\u9009\u9879") }),
        d = a.createEl("textarea", {
          cls: "og-modal-textarea",
          attr: {
            rows: "3",
            placeholder: __t(
              "\u6BCF\u884C\u4E00\u4E2A\u9009\u9879\uFF0C\u6216\u7528\u9017\u53F7\u5206\u9694",
            ),
          },
        }),
        fa = e.createDiv({ cls: "og-modal-field og-modal-formula" }),
        fc = fa.createSpan({ cls: "og-modal-label", text: __t("公式") }),
        fm = fa.createEl("textarea", {
          cls: "og-modal-textarea",
          attr: {
            rows: "2",
            placeholder: __t(
              "例如 {单价} * {数量}；支持 + - * / ( ) & 与 round/abs/floor/ceil/min/max/sum/avg/if/concat/today/days",
              "e.g. {Price} * {Qty}; supports + - * / ( ) & and round/abs/floor/ceil/min/max/sum/avg/if/concat/today/days",
            ),
          },
        }),
        u = () => {
          let f = t === "select" || t === "multiselect",
            ff = t === "formula";
          (a.toggleClass("is-visible", f),
            c.toggleClass("is-visible", f),
            fa.toggleClass("is-visible", ff),
            fc.toggleClass("is-visible", ff));
        };
      (u(), (this.errorEl = e.createDiv({ cls: "og-modal-error" })));
      let h = e.createDiv({ cls: "og-modal-buttons" });
      h.createEl("button", { text: __t("\u53D6\u6D88"), cls: "og-btn" }).addEventListener(
        "click",
        () => this.close(),
      );
      let m = h.createEl("button", { text: __t("\u6DFB\u52A0"), cls: "og-btn mod-cta" }),
        g = () => {
          let f = n.value.trim();
          if (!f) {
            (this.errorEl?.setText(__t("\u8BF7\u586B\u5199\u5B57\u6BB5\u540D\u79F0")), n.focus());
            return;
          }
          const formula = t === "formula" ? fm.value.trim() : "";
          if (formula) {
            const err = validateFormulaExpression(this.columns || [], formula, null);
            if (err) {
              (this.errorEl?.setText(err), fm.focus());
              return;
            }
          }
          (this.close(),
            this.onSubmit({
              name: f,
              type: t,
              options: t === "select" || t === "multiselect" ? yn(d.value) : [],
              formula,
            }));
        };
      (m.addEventListener("click", g),
        this.scope.register([], "Enter", (f) =>
          f.target?.tagName === "TEXTAREA" ? !0 : (f.preventDefault(), g(), !1),
        ),
        this.scope.register([], "Escape", (f) => (f.preventDefault(), this.close(), !1)),
        window.setTimeout(() => {
          (n.focus(), n.select());
        }, 0));
    }
    onClose() {
      this.contentEl.empty();
    }
  },
  wn = {
    blue: "\u84DD",
    green: "\u7EFF",
    yellow: "\u9EC4",
    orange: "\u6A59",
    red: "\u7EA2",
    purple: "\u7D2B",
    pink: "\u7C89",
    teal: "\u9752",
    gray: "\u7070",
  },
  Fe = class extends O.Modal {
    constructor(i, e, t, n) {
      (super(i), (this.gridDoc = e), (this.columnId = t), (this.onChange = n));
    }
    apply(i) {
      ((this.gridDoc = i), this.onChange(i), this.renderBody());
    }
    onOpen() {
      (this.modalEl.addClass("og-modal-shell", "og-modal-wide"),
        this.titleEl.setText(__t("\u7BA1\u7406\u9009\u9879")),
        this.contentEl.empty(),
        this.contentEl.addClass("og-modal"),
        this.renderBody());
    }
    renderBody() {
      let { contentEl: i } = this;
      i.empty();
      let e = this.gridDoc.columns.find((d) => d.id === this.columnId);
      if (!e || (e.type !== "select" && e.type !== "multiselect")) {
        i.createDiv({
          text: __t(
            "\u8FD9\u4E2A\u5B57\u6BB5\u5DF2\u7ECF\u4E0D\u662F\u5355\u9009/\u591A\u9009\u7C7B\u578B\u4E86\u3002",
          ),
        });
        return;
      }
      let t = e.options ?? [];
      (i.createDiv({
        cls: "og-modal-hint",
        text:
          CURRENT_LANG === "en"
            ? `Options for field "${e.name}" (changes apply immediately and are undoable)`
            : `\u5B57\u6BB5\u300C${e.name}\u300D\u7684\u9009\u9879\uFF08\u6539\u5B8C\u5373\u751F\u6548\uFF0C\u53EF\u64A4\u9500\uFF09`,
      }),
        t.length === 0 &&
          i.createDiv({
            cls: "og-empty-hint",
            text: __t("\u8FD8\u6CA1\u6709\u9009\u9879\uFF0C\u5728\u4E0B\u9762\u6DFB\u52A0\u3002"),
          }));
      for (let d of t) this.renderOptionRow(d, e.type);
      let n = i.createDiv({ cls: "og-modal-add-row" }),
        s = n.createEl("input", {
          cls: "og-modal-input",
          type: "text",
          attr: {
            placeholder: __t("\u65B0\u9009\u9879\u540D\u79F0\uFF0C\u56DE\u8F66\u6DFB\u52A0"),
          },
        }),
        r = n.createEl("button", { text: __t("\u6DFB\u52A0"), cls: "og-btn mod-cta" }),
        l = () => {
          let d = s.value.trim();
          if (!d) return;
          let u = Me(this.gridDoc, e.id, d);
          ((s.value = ""),
            u.doc !== this.gridDoc
              ? this.apply(u.doc)
              : u.option &&
                new O.Notice(
                  CURRENT_LANG === "en"
                    ? `Option "${u.option.name}" already exists`
                    : `\u9009\u9879\u300C${u.option.name}\u300D\u5DF2\u5B58\u5728`,
                ));
        };
      (r.addEventListener("click", l),
        s.addEventListener("keydown", (d) => {
          d.key === "Enter" && (d.preventDefault(), l());
        }),
        i
          .createDiv({ cls: "og-modal-buttons" })
          .createEl("button", { text: __t("\u5B8C\u6210"), cls: "og-btn mod-cta" })
          .addEventListener("click", () => this.close()));
    }
    renderOptionRow(i, e) {
      let t = this.contentEl.createDiv({ cls: "og-opt-row" });
      t.createSpan({ cls: "og-opt-preview" }).createSpan({
        cls: `og-pill og-opt-${i.color}`,
        text: i.name || __t("\u672A\u547D\u540D"),
      });
      let s = t.createEl("input", {
          cls: "og-opt-name-input",
          type: "text",
          value: i.name,
          attr: { placeholder: __t("\u9009\u9879\u540D\u79F0") },
        }),
        r = () => {
          let c = s.value.trim();
          if (!c || c === i.name) {
            s.value = i.name;
            return;
          }
          this.apply(Rt(this.gridDoc, this.columnId, i.id, c));
        };
      (s.addEventListener("blur", r),
        s.addEventListener("keydown", (c) => {
          c.key === "Enter" && (c.preventDefault(), s.blur());
        }));
      let l = t.createDiv({ cls: "og-opt-swatches" });
      for (let c of j)
        l.createEl("button", {
          cls: `og-opt-swatch og-swatch-${c}${c === i.color ? " is-active" : ""}`,
          type: "button",
          attr: {
            "aria-label":
              CURRENT_LANG === "en" ? `Color: ${__t(wn[c])}` : `\u989C\u8272\uFF1A${__t(wn[c])}`,
          },
        }).addEventListener("click", () => {
          c !== i.color && this.apply(Ht(this.gridDoc, this.columnId, i.id, c));
        });
      let a = t.createEl("button", {
        cls: "og-icon-btn og-opt-del",
        type: "button",
        attr: { "aria-label": __t("\u5220\u9664\u9009\u9879") },
      });
      (a.appendChild(v("trash")),
        a.addEventListener("click", () => {
          (new O.Notice(
            CURRENT_LANG === "en"
              ? `Option "${i.name}" deleted (undoable)`
              : `\u5DF2\u5220\u9664\u9009\u9879\u300C${i.name}\u300D\uFF08\u53EF\u64A4\u9500\uFF09`,
          ),
            this.apply(Nt(this.gridDoc, this.columnId, i.id)));
        }));
    }
    onClose() {
      this.contentEl.empty();
    }
  };
function Ot(o) {
  return /\.grid$/i.test(o) ? o : `${o}.grid`;
}
function nt(o, i) {
  let e = o.trim() ? (0, O.normalizePath)(o.trim()) : "",
    t = Ot(i.trim());
  return e ? (0, O.normalizePath)(`${e}/${t}`) : t;
}
let fe = null;
function x() {
  fe && fe.close();
}
const Re = class o {
  constructor(i) {
    this.query = "";
    this.activeIndex = 0;
    this.createCandidate = null;
    this.cleanup = [];
    this.closed = !1;
    ((this.params = i),
      (this.multi = i.column.type === "multiselect"),
      (this.options = (i.column.options ?? []).map((c) => ({ ...c }))));
    let e = i.selected;
    ((this.selectedIds = Array.isArray(e) ? e.slice() : typeof e == "string" ? [e] : []),
      (this.el = activeDocument.createElement("div")),
      (this.el.className = "og-popover"),
      this.el.setAttribute("role", "listbox"));
    let t = activeDocument.createElement("div");
    if (
      ((t.className = "og-pop-search-wrap"),
      t.appendChild(v("search")),
      (this.searchEl = activeDocument.createElement("input")),
      (this.searchEl.className = "og-pop-search"),
      (this.searchEl.type = "text"),
      (this.searchEl.placeholder = this.multi
        ? __t("\u641C\u7D22\u6216\u6DFB\u52A0\u9009\u9879\u2026")
        : __t("\u641C\u7D22\u6216\u8F93\u5165\u65B0\u9009\u9879\u2026")),
      t.appendChild(this.searchEl),
      this.el.appendChild(t),
      (this.listEl = activeDocument.createElement("div")),
      (this.listEl.className = "og-pop-list"),
      this.el.appendChild(this.listEl),
      !this.multi && i.onClear)
    ) {
      let c = activeDocument.createElement("div");
      c.className = "og-pop-footer";
      let d = activeDocument.createElement("button");
      ((d.className = "og-pop-clear"),
        (d.type = "button"),
        (d.textContent = __t("\u6E05\u7A7A")),
        d.addEventListener("click", () => {
          (i.onClear?.(), this.close());
        }),
        c.appendChild(d),
        this.el.appendChild(c));
    }
    (activeDocument.body.appendChild(this.el),
      this.searchEl.addEventListener("input", () => {
        ((this.query = this.searchEl.value), (this.activeIndex = 0), this.renderList());
      }),
      this.searchEl.addEventListener("keydown", (c) => this.onSearchKeydown(c)));
    let n = (c) => {
        let d = c.target;
        this.el.contains(d) || this.params.anchor.contains(d) || this.close();
      },
      s = (c) => {
        c.key === "Escape" && (c.preventDefault(), c.stopPropagation(), this.close());
      },
      r = () => this.close(),
      l = () => this.close();
    (activeDocument.addEventListener("mousedown", n, !0),
      activeDocument.addEventListener("keydown", s, !0),
      winOf(this.el).addEventListener("resize", r),
      winOf(this.el).addEventListener("blur", l));
    let a = (c) => {
      this.el.contains(c.target) || this.close();
    };
    (activeDocument.addEventListener("scroll", a, !0),
      this.cleanup.push(
        () => activeDocument.removeEventListener("mousedown", n, !0),
        () => activeDocument.removeEventListener("keydown", s, !0),
        () => winOf(this.el).removeEventListener("resize", r),
        () => winOf(this.el).removeEventListener("blur", l),
        () => activeDocument.removeEventListener("scroll", a, !0),
      ),
      this.renderList(),
      this.position(),
      this.searchEl.focus());
  }
  position() {
    let e = this.params.anchor.getBoundingClientRect(),
      t = 8,
      n = this.el.offsetWidth,
      s = this.el.offsetHeight,
      r = Math.min(e.left, winOf(this.el).innerWidth - n - t);
    r = Math.max(t, r);
    let l = e.bottom + 4;
    (l + s > winOf(this.el).innerHeight - t && (l = Math.max(t, e.top - s - 4)),
      (this.el.style.left = `${Math.round(r)}px`),
      (this.el.style.top = `${Math.round(l)}px`));
  }
  visibleOptions() {
    let i = this.query.trim().toLowerCase();
    if (!i) return this.options;
    let e = this.options.some((t) => t.name.toLowerCase() === i);
    return (
      (this.createCandidate = e ? null : this.query.trim()),
      this.options.filter((t) => t.name.toLowerCase().includes(i))
    );
  }
  renderList() {
    this.createCandidate = null;
    let i = this.visibleOptions(),
      e = this.query.trim();
    if (
      (e &&
        this.createCandidate === null &&
        (i.find((s) => s.name.toLowerCase() === e.toLowerCase()) || (this.createCandidate = e)),
      this.listEl.empty(),
      i.length === 0 && !this.createCandidate)
    ) {
      let n = activeDocument.createElement("div");
      ((n.className = "og-pop-empty"),
        (n.textContent = __t("\u6CA1\u6709\u9009\u9879")),
        this.listEl.appendChild(n));
    }
    if (
      (i.forEach((n, s) => {
        let r = activeDocument.createElement("div");
        if (
          ((r.className = "og-pop-item"),
          (r.dataset.optionId = n.id),
          s === this.activeIndex && r.classList.add("is-active"),
          this.multi)
        ) {
          let a = activeDocument.createElement("input");
          ((a.type = "checkbox"),
            (a.className = "og-pop-check"),
            (a.checked = this.selectedIds.includes(n.id)),
            (a.tabIndex = -1),
            r.appendChild(a));
        }
        let l = activeDocument.createElement("span");
        if (
          ((l.className = `og-pill og-opt-${n.color}`),
          (l.textContent = n.name),
          r.appendChild(l),
          !this.multi && this.selectedIds.includes(n.id))
        ) {
          let a = activeDocument.createElement("span");
          ((a.className = "og-pop-checkmark"), a.appendChild(v("check")), r.appendChild(a));
        }
        (r.addEventListener("mousedown", (a) => a.preventDefault()),
          r.addEventListener("click", () => this.pickOption(n)),
          this.listEl.appendChild(r));
      }),
      this.createCandidate)
    ) {
      let n = i.length,
        s = activeDocument.createElement("div");
      ((s.className = "og-pop-item og-pop-create"),
        n === this.activeIndex && s.classList.add("is-active"),
        (s.dataset.create = "1"));
      let r = activeDocument.createElement("span");
      ((r.className = "og-pop-create-ic"), r.appendChild(v("plus")), s.appendChild(r));
      let l = activeDocument.createElement("span");
      ((l.textContent =
        CURRENT_LANG === "en"
          ? `Create option "${this.createCandidate}"`
          : `\u521B\u5EFA\u9009\u9879\u300C${this.createCandidate}\u300D`),
        s.appendChild(l),
        s.addEventListener("mousedown", (a) => a.preventDefault()),
        s.addEventListener("click", () => this.createAndPick(this.createCandidate)),
        this.listEl.appendChild(s));
    }
    let t = this.listEl.querySelector(".og-pop-item.is-active");
    t && t.scrollIntoView({ block: "nearest" });
  }
  itemCount() {
    return Array.from(this.listEl.querySelectorAll(".og-pop-item")).length;
  }
  setActive(i) {
    let e = this.itemCount();
    if (e === 0) return;
    this.activeIndex = Math.max(0, Math.min(e - 1, i));
    let t = this.listEl.querySelectorAll(".og-pop-item");
    (t.forEach((n, s) => n.classList.toggle("is-active", s === this.activeIndex)),
      t[this.activeIndex].scrollIntoView({ block: "nearest" }));
  }
  onSearchKeydown(i) {
    (i.key === "ArrowDown"
      ? (i.preventDefault(), this.setActive(this.activeIndex + 1))
      : i.key === "ArrowUp"
        ? (i.preventDefault(), this.setActive(this.activeIndex - 1))
        : i.key === "Enter"
          ? (i.preventDefault(), this.pickActive())
          : i.key === "Tab" && this.close(),
      i.stopPropagation());
  }
  pickActive() {
    let e = this.listEl.querySelectorAll(".og-pop-item")[this.activeIndex];
    if (!e) {
      let s = this.query.trim();
      s && this.createAndPick(s);
      return;
    }
    if (e.dataset.create) {
      this.createAndPick(this.createCandidate ?? this.query.trim());
      return;
    }
    let t = e.dataset.optionId,
      n = t ? this.options.find((s) => s.id === t) : void 0;
    n && this.pickOption(n);
  }
  pickOption(i) {
    let e = !this.selectedIds.includes(i.id);
    (this.multi
      ? e
        ? this.selectedIds.push(i.id)
        : (this.selectedIds = this.selectedIds.filter((t) => t !== i.id))
      : (this.selectedIds = e ? [i.id] : []),
      this.params.onToggle(i.id, e),
      this.multi
        ? ((this.options = [...this.options]), this.renderList(), this.searchEl.focus())
        : this.close());
  }
  createAndPick(i) {
    let e = i.trim();
    if (!e) return;
    let t = this.options.find((s) => s.name.toLowerCase() === e.toLowerCase());
    if (t) {
      this.pickOption(t);
      return;
    }
    let n = this.params.onCreate(e);
    n &&
      ((this.options = [...this.options, n]),
      (this.query = ""),
      (this.searchEl.value = ""),
      (this.selectedIds = this.multi ? [...this.selectedIds, n.id] : [n.id]),
      this.params.onToggle(n.id, !0),
      this.multi ? (this.renderList(), this.searchEl.focus()) : this.close());
  }
  close() {
    if (!this.closed) {
      this.closed = !0;
      for (let i of this.cleanup) i();
      ((this.cleanup = []), this.el.remove(), fe === this && (fe = null));
    }
  }
  static open(i) {
    x();
    let e = new o(i);
    return ((fe = e), e);
  }
};
const En = /^(\d{4})-(\d{2})-(\d{2})$/;
function it(o) {
  if (typeof o != "string") return null;
  let i = En.exec(o.trim());
  if (!i) return null;
  let e = Number(i[1]),
    t = Number(i[2]),
    n = Number(i[3]);
  if (t < 1 || t > 12 || n < 1 || n > 31) return null;
  let s = new Date(e, t - 1, n);
  return s.getFullYear() !== e || s.getMonth() !== t - 1 || s.getDate() !== n
    ? null
    : { y: e, m: t, d: n };
}
function Gt(o) {
  return o < 10 ? `0${o}` : String(o);
}
function re(o, i, e) {
  return `${String(o).padStart(4, "0")}-${Gt(i)}-${Gt(e)}`;
}
function He(o = new Date()) {
  return { y: o.getFullYear(), m: o.getMonth() + 1, d: o.getDate() };
}
function It(o, i) {
  let t = new Date(o, i - 1, 1).getDay(),
    n = [],
    s = new Date(o, i - 1, 1 - t);
  for (let r = 0; r < 42; r++) {
    let l = new Date(s.getFullYear(), s.getMonth(), s.getDate() + r),
      a = l.getFullYear(),
      c = l.getMonth() + 1,
      d = l.getDate();
    n.push({ iso: re(a, c, d), day: d, inMonth: a === o && c === i });
  }
  return n;
}
function ge(o, i, e) {
  let t = o * 12 + (i - 1) + e,
    n = Math.floor(t / 12),
    s = (((t % 12) + 12) % 12) + 1;
  return { y: n, m: s };
}
function ve(o, i) {
  let e = new Date(o.y, o.m - 1, o.d + i);
  return { y: e.getFullYear(), m: e.getMonth() + 1, d: e.getDate() };
}
function Vt() {
  return [
    __t("\u65E5"),
    __t("\u4E00"),
    __t("\u4E8C"),
    __t("\u4E09"),
    __t("\u56DB"),
    __t("\u4E94"),
    __t("\u516D"),
  ];
}
let be = null;
function k() {
  be && be.close();
}
const Be = class o {
  constructor(i) {
    this.cleanup = [];
    this.closed = !1;
    this.params = i;
    let e = He(),
      t = it(i.value) ?? e;
    ((this.selectedISO = it(i.value) ? i.value : null),
      (this.cursor = t),
      (this.viewY = t.y),
      (this.viewM = t.m),
      (this.el = activeDocument.createElement("div")),
      (this.el.className = "og-popover og-datepop"),
      this.el.setAttribute("role", "dialog"),
      this.el.setAttribute("aria-label", __t("\u9009\u62E9\u65E5\u671F")),
      (this.el.tabIndex = -1),
      activeDocument.body.appendChild(this.el),
      this.render(),
      this.position(),
      this.el.addEventListener("keydown", (c) => this.onKeydown(c)));
    let n = (c) => {
        let d = c.target;
        this.el.contains(d) || this.params.anchor.contains(d) || this.close();
      },
      s = (c) => {
        c.key === "Escape" && (c.preventDefault(), c.stopPropagation(), this.close());
      },
      r = () => this.close(),
      l = () => this.close(),
      a = (c) => {
        this.el.contains(c.target) || this.close();
      };
    (activeDocument.addEventListener("mousedown", n, !0),
      activeDocument.addEventListener("keydown", s, !0),
      winOf(this.el).addEventListener("resize", r),
      winOf(this.el).addEventListener("blur", l),
      activeDocument.addEventListener("scroll", a, !0),
      this.cleanup.push(
        () => activeDocument.removeEventListener("mousedown", n, !0),
        () => activeDocument.removeEventListener("keydown", s, !0),
        () => winOf(this.el).removeEventListener("resize", r),
        () => winOf(this.el).removeEventListener("blur", l),
        () => activeDocument.removeEventListener("scroll", a, !0),
      ),
      this.el.focus({ preventScroll: !0 }));
  }
  position() {
    let i = this.params.anchor.getBoundingClientRect(),
      e = 8,
      t = this.el.offsetWidth,
      n = this.el.offsetHeight,
      s = Math.min(i.left, winOf(this.el).innerWidth - t - e);
    s = Math.max(e, s);
    let r = i.bottom + 4;
    (r + n > winOf(this.el).innerHeight - e && (r = Math.max(e, i.top - n - 4)),
      (this.el.style.left = `${Math.round(s)}px`),
      (this.el.style.top = `${Math.round(r)}px`));
  }
  navButton(i, e, t, n) {
    let s = activeDocument.createElement("button");
    ((s.type = "button"),
      (s.className = "og-dp-nav"),
      s.setAttribute("aria-label", t),
      (s.tabIndex = -1),
      s.appendChild(v(e)),
      s.addEventListener("click", (r) => {
        (r.preventDefault(), n());
      }),
      i.appendChild(s));
  }
  render() {
    let i = He(),
      e = re(i.y, i.m, i.d),
      t = re(this.cursor.y, this.cursor.m, this.cursor.d);
    this.el.empty();
    let n = activeDocument.createElement("div");
    ((n.className = "og-dp-head"),
      this.navButton(n, "chevronsLeft", __t("\u4E0A\u4E00\u5E74"), () => {
        ((this.viewY -= 1), this.render());
      }),
      this.navButton(n, "chevronLeft", __t("\u4E0A\u4E2A\u6708"), () => {
        let u = ge(this.viewY, this.viewM, -1);
        ((this.viewY = u.y), (this.viewM = u.m), this.render());
      }));
    let s = activeDocument.createElement("div");
    ((s.className = "og-dp-title"),
      (s.textContent =
        CURRENT_LANG === "en"
          ? `${this.viewY}-${this.viewM}`
          : `${this.viewY}\u5E74${this.viewM}\u6708`),
      n.appendChild(s),
      this.navButton(n, "chevronRight", __t("\u4E0B\u4E2A\u6708"), () => {
        let u = ge(this.viewY, this.viewM, 1);
        ((this.viewY = u.y), (this.viewM = u.m), this.render());
      }),
      this.navButton(n, "chevronsRight", __t("\u4E0B\u4E00\u5E74"), () => {
        ((this.viewY += 1), this.render());
      }),
      this.el.appendChild(n));
    let r = activeDocument.createElement("div");
    r.className = "og-dp-week";
    for (let u of Vt()) {
      let h = activeDocument.createElement("span");
      ((h.className = "og-dp-weekday"), (h.textContent = u), r.appendChild(h));
    }
    this.el.appendChild(r);
    let l = activeDocument.createElement("div");
    l.className = "og-dp-grid";
    for (let u of It(this.viewY, this.viewM)) {
      let h = activeDocument.createElement("button");
      ((h.type = "button"),
        (h.className = "og-dp-day"),
        (h.textContent = String(u.day)),
        (h.dataset.iso = u.iso),
        (h.tabIndex = -1),
        u.inMonth || h.classList.add("is-out"),
        u.iso === e && h.classList.add("is-today"),
        u.iso === this.selectedISO && h.classList.add("is-selected"),
        u.iso === t && h.classList.add("is-cursor"),
        h.setAttribute("aria-label", u.iso),
        u.iso === this.selectedISO && h.setAttribute("aria-pressed", "true"),
        h.addEventListener("mousedown", (p) => p.preventDefault()),
        h.addEventListener("click", () => this.pick(u.iso)),
        l.appendChild(h));
    }
    this.el.appendChild(l);
    let a = activeDocument.createElement("div");
    a.className = "og-dp-foot";
    let c = activeDocument.createElement("button");
    ((c.type = "button"),
      (c.className = "og-dp-action"),
      (c.textContent = __t("\u6E05\u9664")),
      (c.tabIndex = -1),
      c.addEventListener("click", () => {
        let u = this.params.value;
        (this.close(), u && this.params.onPick(null));
      }));
    let d = activeDocument.createElement("button");
    ((d.type = "button"),
      (d.className = "og-dp-action is-primary"),
      (d.textContent = __t("\u4ECA\u5929")),
      (d.tabIndex = -1),
      d.addEventListener("click", () => this.pick(e)),
      a.appendChild(c),
      a.appendChild(d),
      this.el.appendChild(a));
  }
  syncViewToCursor() {
    (this.cursor.y !== this.viewY || this.cursor.m !== this.viewM) &&
      ((this.viewY = this.cursor.y), (this.viewM = this.cursor.m));
  }
  pick(i) {
    ((this.selectedISO = i), this.close(), this.params.onPick(i));
  }
  onKeydown(i) {
    let e = !0;
    switch (i.key) {
      case "ArrowLeft":
        this.cursor = ve(this.cursor, -1);
        break;
      case "ArrowRight":
        this.cursor = ve(this.cursor, 1);
        break;
      case "ArrowUp":
        this.cursor = ve(this.cursor, -7);
        break;
      case "ArrowDown":
        this.cursor = ve(this.cursor, 7);
        break;
      case "PageUp": {
        let t = ge(this.cursor.y, this.cursor.m, -1),
          n = new Date(t.y, t.m, 0).getDate();
        this.cursor = { y: t.y, m: t.m, d: Math.min(this.cursor.d, n) };
        break;
      }
      case "PageDown": {
        let t = ge(this.cursor.y, this.cursor.m, 1),
          n = new Date(t.y, t.m, 0).getDate();
        this.cursor = { y: t.y, m: t.m, d: Math.min(this.cursor.d, n) };
        break;
      }
      case "Enter":
      case " ":
        (i.preventDefault(), this.pick(re(this.cursor.y, this.cursor.m, this.cursor.d)));
        return;
      case "t":
      case "T": {
        let t = He();
        this.pick(re(t.y, t.m, t.d));
        return;
      }
      default:
        e = !1;
    }
    e && (i.preventDefault(), i.stopPropagation(), this.syncViewToCursor(), this.render());
  }
  close() {
    if (!this.closed) {
      this.closed = !0;
      for (let i of this.cleanup) i();
      ((this.cleanup = []), this.el.remove(), be === this && (be = null));
    }
  }
  static open(i) {
    k();
    let e = new o(i);
    return ((be = e), e);
  }
};
let imagePop = null;
function closeImagePopover() {
  imagePop && imagePop.close();
}
const ImagePopover = class {
  constructor(params) {
    this.params = params;
    this.cleanup = [];
    this.closed = !1;
    this.busy = !1;
    this.el = activeDocument.createElement("div");
    ((this.el.className = "og-popover og-imagepop"),
      this.el.setAttribute("role", "dialog"),
      this.el.setAttribute("aria-label", __t("图片")),
      (this.el.tabIndex = -1),
      activeDocument.body.appendChild(this.el));
    (this.render(),
      this.position());
    const onDown = (ev) => {
        const t = ev.target;
        if (!isNode(t) || this.el.contains(t)) return;
        const anchor = this.getAnchor();
        if (anchor && anchor.contains(t)) return;
        this.close();
      },
      onKey = (ev) => {
        ev.key === "Escape" && (ev.preventDefault(), ev.stopPropagation(), this.close());
      },
      onResize = () => this.position(),
      onScroll = (ev) => {
        this.el.contains(ev.target) || this.close();
      };
    (activeDocument.addEventListener("mousedown", onDown, !0),
      activeDocument.addEventListener("keydown", onKey, !0),
      winOf(this.el).addEventListener("resize", onResize),
      activeDocument.addEventListener("scroll", onScroll, !0),
      this.cleanup.push(
        () => activeDocument.removeEventListener("mousedown", onDown, !0),
        () => activeDocument.removeEventListener("keydown", onKey, !0),
        () => winOf(this.el).removeEventListener("resize", onResize),
        () => activeDocument.removeEventListener("scroll", onScroll, !0),
      ));
  }
  getAnchor() {
    const { view, rowId, colId } = this.params;
    return (
      view.gridWrapEl?.querySelector(
        `.og-cell[data-row-id="${F(rowId)}"][data-col-id="${F(colId)}"]`,
      ) ?? null
    );
  }
  currentValue() {
    const { view, rowId, colId } = this.params;
    return A(view.doc, rowId, colId);
  }
  position() {
    const anchor = this.getAnchor();
    if (!anchor) {
      this.close();
      return;
    }
    const rect = anchor.getBoundingClientRect(),
      win = winOf(this.el),
      w = this.el.offsetWidth,
      h = this.el.offsetHeight,
      margin = 8,
      gap = 6;
    let left = Math.max(margin, Math.min(rect.left, win.innerWidth - w - margin)),
      top = rect.bottom + gap;
    if (top + h > win.innerHeight - margin) top = Math.max(margin, rect.top - h - gap);
    (top = Math.max(margin, Math.min(win.innerHeight - h - margin, top)),
      (this.el.style.left = `${Math.round(left)}px`),
      (this.el.style.top = `${Math.round(top)}px`));
  }
  isImageFile(file) {
    if (!file) return !1;
    if (String(file.type || "").toLowerCase().startsWith("image/")) return !0;
    return /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(file.name || "");
  }
  async uploadFile(file) {
    if (this.closed || this.busy) return;
    if (!this.isImageFile(file)) {
      new E.Notice(__t("请选择图片文件"));
      return;
    }
    this.busy = !0;
    (this.render(), this.position());
    const { view, rowId, colId } = this.params;
    let dest = null;
    try {
      dest = await view.importImageFileToVault(file);
    } catch (err) {
      this.busy = !1;
      if (!this.closed) {
        (this.render(), this.position());
        new E.Notice(
          CURRENT_LANG === "en"
            ? `Failed to upload image: ${err instanceof Error ? err.message : String(err)}`
            : `图片上传失败：${err instanceof Error ? err.message : String(err)}`,
        );
      }
      return;
    }
    this.busy = !1;
    if (dest) view.updateRowCellInline(rowId, colId, dest);
    if (!this.closed) (this.render(), this.position());
  }
  render() {
    const { view, rowId, colId } = this.params;
    const col = view.doc.columns.find((c) => c.id === colId);
    if (!col) {
      this.close();
      return;
    }
    const value = this.currentValue(),
      path = typeof value == "string" ? value.trim() : "",
      info = view.imageInfoForValue(path),
      missing = info.hasValue && !info.exists,
      broken = info.hasValue && info.exists && !info.src,
      src = info.src;
    this.el.empty();
    const head = this.el.createDiv({ cls: "og-imgpop-head" });
    head.createSpan({ cls: "og-imgpop-title", text: col.name || __t("图片") });
    const closeBtn = head.createEl("button", { cls: "og-icon-btn og-imgpop-close", type: "button" });
    (closeBtn.setAttribute("aria-label", __t("关闭")),
      closeBtn.setAttribute("title", __t("关闭")),
      closeBtn.appendChild(v("x")),
      closeBtn.addEventListener("click", () => this.close()));
    const zone = this.el.createDiv({ cls: "og-imgpop-zone" });
    (zone.setAttribute("role", "button"),
      zone.setAttribute("tabindex", "0"),
      zone.setAttribute(
        "aria-label",
        info.hasValue ? __t("更换图片") : __t("选择图片"),
      ),
      zone.classList.toggle("is-missing", missing && !this.busy),
      zone.classList.toggle("is-busy", this.busy));
    const input = activeDocument.createElement("input");
    ((input.type = "file"),
      (input.accept = "image/*"),
      (input.hidden = !0),
      input.addEventListener("click", (ev) => ev.stopPropagation()),
      input.addEventListener("change", () => {
        const f = input.files && input.files[0];
        input.value = "";
        f && this.uploadFile(f);
      }),
      this.el.appendChild(input));
    const pick = () => {
        this.busy || input.click();
      },
      onDrop = (ev) => {
        (ev.preventDefault(), zone.classList.remove("is-dragover"));
        const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
        f && this.uploadFile(f);
      };
    (zone.addEventListener("click", pick),
      zone.addEventListener("keydown", (ev) => {
        (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), pick());
      }),
      zone.addEventListener("dragover", (ev) => {
        (ev.preventDefault(),
          ev.dataTransfer && (ev.dataTransfer.dropEffect = "copy"),
          zone.classList.add("is-dragover"));
      }),
      zone.addEventListener("dragleave", () => zone.classList.remove("is-dragover")),
      zone.addEventListener("drop", onDrop));
    if (this.busy) {
      const box = zone.createDiv({ cls: "og-imgpop-empty" });
      (box.appendChild(v("image", "og-imgpop-empty-ic")),
        box.createSpan({ cls: "og-imgpop-upload-sub", text: __t("上传中…") }));
    } else if (src) {
      const img = activeDocument.createElement("img");
      ((img.className = "og-imgpop-preview"),
        (img.src = src),
        (img.alt = ""),
        (img.draggable = !1),
        img.addEventListener(
          "error",
          () => {
            (img.remove(),
              zone
                .createDiv({ cls: "og-imgpop-empty" })
                .createSpan({ cls: "og-imgpop-upload-sub", text: __t("图片无法预览") }));
          },
          { once: !0 },
        ),
        zone.appendChild(img));
    } else if (missing) {
      const box = zone.createDiv({ cls: "og-imgpop-empty og-imgpop-missing" });
      (box.appendChild(v("image", "og-imgpop-empty-ic")),
        box.createSpan({ cls: "og-imgpop-missing-title", text: __t("图片文件已丢失") }));
    } else if (broken) {
      const box = zone.createDiv({ cls: "og-imgpop-empty" });
      (box.appendChild(v("image", "og-imgpop-empty-ic")),
        box.createSpan({ cls: "og-imgpop-upload-sub", text: __t("图片无法预览") }));
    } else {
      const box = zone.createDiv({ cls: "og-imgpop-empty" });
      (box.appendChild(v("image", "og-imgpop-empty-ic")),
        box.createSpan({ cls: "og-imgpop-upload-title", text: __t("点击上传图片") }),
        box.createSpan({ cls: "og-imgpop-upload-sub", text: __t("或将图片拖到此处") }));
    }
    if (path) {
      const pathEl = this.el.createDiv({ cls: "og-imgpop-path", text: path });
      pathEl.setAttribute("title", path);
    }
    const actions = this.el.createDiv({ cls: "og-imgpop-actions" });
    const uploadBtn = actions.createEl("button", {
      cls: "og-imgpop-btn is-primary",
      type: "button",
      text: path ? (missing ? __t("重新上传") : __t("更换图片")) : __t("选择图片"),
    });
    uploadBtn.addEventListener("click", pick);
    if (path) {
      const removeBtn = actions.createEl("button", {
        cls: "og-imgpop-btn is-danger",
        type: "button",
        text: missing ? __t("移除引用") : __t("删除图片"),
      });
      removeBtn.addEventListener("click", () => {
        view.updateRowCellInline(rowId, colId, null);
        this.closed || (this.render(), this.position());
      });
    }
    this.el.createDiv({
      cls: "og-imgpop-hint",
      text: missing
        ? __t("库内找不到该图片文件，可重新上传或移除引用。")
        : path
          ? __t("仅从这一格移除，不会删除库内文件。")
          : __t("支持 PNG、JPG、GIF、WebP 等图片格式。"),
    });
  }
  close() {
    if (!this.closed) {
      this.closed = !0;
      for (const fn of this.cleanup) fn();
      ((this.cleanup = []), this.el.remove(), imagePop === this && (imagePop = null));
    }
  }
  static open(params) {
    closeImagePopover();
    const pop = new ImagePopover(params);
    imagePop = pop;
    return pop;
  }
};
let ye = null;
function setRowHeightPopover(i) {
  ye = i;
}
function U() {
  ye && ye.close();
}
const Oe = class {
  constructor(i) {
    this.presetItems = [];
    this.cleanup = [];
    this.closed = !1;
    ((this.params = i),
      (this.currentHeight = i.rowHeight || H),
      (this.el = activeDocument.createElement("div")),
      (this.el.className = "og-popover og-rowheight-menu"),
      this.el.setAttribute("role", "menu"),
      this.el.setAttribute("aria-label", __t("行高")),
      (this.el.tabIndex = -1),
      activeDocument.body.appendChild(this.el),
      this.render(),
      this.position());
    let e = (l) => {
        let a = l.target;
        this.el.contains(a) || this.params.anchor.contains(a) || this.close();
      },
      t = (l) => {
        l.key === "Escape" && (l.preventDefault(), l.stopPropagation(), this.close());
      },
      n = () => this.close(),
      s = () => this.close(),
      r = (l) => {
        this.el.contains(l.target) || this.close();
      };
    (activeDocument.addEventListener("mousedown", e, !0),
      activeDocument.addEventListener("keydown", t, !0),
      winOf(this.el).addEventListener("resize", n),
      winOf(this.el).addEventListener("blur", s),
      activeDocument.addEventListener("scroll", r, !0),
      this.cleanup.push(
        () => activeDocument.removeEventListener("mousedown", e, !0),
        () => activeDocument.removeEventListener("keydown", t, !0),
        () => winOf(this.el).removeEventListener("resize", n),
        () => winOf(this.el).removeEventListener("blur", s),
        () => activeDocument.removeEventListener("scroll", r, !0),
      ),
      setRowHeightPopover(this),
      this.el.focus({ preventScroll: !0 }));
  }
  close() {
    if (!this.closed) {
      this.closed = !0;
      for (let i of this.cleanup) i();
      ((this.cleanup = []), this.el.remove(), ye === this && (ye = null), this.params.onClose?.());
    }
  }
  position() {
    let i = this.params.anchor.getBoundingClientRect(),
      e = 8,
      t = this.el.offsetWidth,
      n = this.el.offsetHeight,
      s = Math.min(i.left, winOf(this.el).innerWidth - t - e);
    s = Math.max(e, s);
    let r = i.bottom + 6;
    (r + n > winOf(this.el).innerHeight - e && (r = Math.max(e, i.top - n - 6)),
      (this.el.style.left = `${Math.round(s)}px`),
      (this.el.style.top = `${Math.round(r)}px`));
  }
  makeCheckSlot() {
    let i = activeDocument.createElement("span");
    return ((i.className = "og-rh-check"), i.appendChild(v("check")), i);
  }
  render() {
    this.el.empty();
    for (let c of gt) {
      let d = activeDocument.createElement("button");
      ((d.type = "button"),
        (d.className = "og-rh-item"),
        d.setAttribute("role", "menuitemradio"),
        (d.dataset.height = String(c.height)));
      let u = this.makeCheckSlot();
      (d.appendChild(u), d.appendChild(v("rows3", "og-rh-ic")));
      let h = activeDocument.createElement("span");
      ((h.className = "og-rh-label"),
        (h.textContent = __t(c.label)),
        d.appendChild(h),
        d.addEventListener("click", () => {
          (this.setHeight(c.height), this.close());
        }),
        this.el.appendChild(d),
        this.presetItems.push({ el: d, checkEl: u, height: c.height }));
    }
    this.updateActive();
  }
  updateActive() {
    for (let t of this.presetItems) {
      let n = t.height === this.currentHeight;
      (t.el.classList.toggle("is-active", n),
        t.el.setAttribute("aria-checked", n ? "true" : "false"),
        t.checkEl.classList.toggle("is-visible", n));
    }
  }
  setHeight(i) {
    let e = Le(i);
    e !== this.currentHeight && ((this.currentHeight = e), this.params.onSelectHeight(e));
  }
};
let we = null;
function setFieldManagerPopover(i) {
  we = i;
}
function q() {
  we && we.close();
}
const Ge = class {
  constructor(i) {
    this.query = "";
    this.dragColId = null;
    this.dropTarget = null;
    this.cleanup = [];
    this.closed = !1;
    ((this.params = i),
      (this.el = activeDocument.createElement("div")),
      (this.el.className = "og-popover og-field-manager"),
      this.el.setAttribute("role", "dialog"),
      this.el.setAttribute("aria-label", __t("\u5B57\u6BB5\u7BA1\u7406")));
    let e = activeDocument.createElement("div");
    ((e.className = "og-fm-search-wrap"),
      e.appendChild(v("search", "og-fm-search-ic")),
      (this.searchEl = activeDocument.createElement("input")),
      (this.searchEl.type = "text"),
      (this.searchEl.className = "og-fm-search"),
      (this.searchEl.placeholder = __t("\u641C\u7D22\u5B57\u6BB5\u2026")),
      this.searchEl.setAttribute("aria-label", __t("\u641C\u7D22\u5B57\u6BB5")),
      (this.searchEl.spellcheck = !1),
      e.appendChild(this.searchEl),
      this.el.appendChild(e),
      (this.listEl = activeDocument.createElement("div")),
      (this.listEl.className = "og-fm-list"),
      this.el.appendChild(this.listEl));
    let t = activeDocument.createElement("div");
    t.className = "og-fm-footer";
    let n = activeDocument.createElement("button");
    ((n.type = "button"), (n.className = "og-fm-add"), n.appendChild(v("plus", "og-fm-add-ic")));
    let s = activeDocument.createElement("span");
    ((s.textContent = __t("\u6DFB\u52A0\u5B57\u6BB5")),
      n.appendChild(s),
      n.addEventListener("click", () => {
        (this.close(), this.params.onAddField());
      }),
      t.appendChild(n),
      this.el.appendChild(t),
      activeDocument.body.appendChild(this.el),
      this.renderList(),
      this.position(),
      this.searchEl.addEventListener("input", () => {
        ((this.query = this.searchEl.value), this.renderList());
      }));
    let r = (u) => {
        let h = u.target;
        this.el.contains(h) ||
          this.params.anchor.contains(h) ||
          (isEl(h) && h.closest(".og-colmenu,.og-cm-submenu")) ||
          this.close();
      },
      l = (u) => {
        u.key === "Escape" && (u.preventDefault(), u.stopPropagation(), this.close());
      },
      a = () => this.close(),
      c = () => this.close(),
      d = (u) => {
        this.el.contains(u.target) || this.close();
      };
    (activeDocument.addEventListener("mousedown", r, !0),
      activeDocument.addEventListener("keydown", l, !0),
      winOf(this.el).addEventListener("resize", a),
      winOf(this.el).addEventListener("blur", c),
      activeDocument.addEventListener("scroll", d, !0),
      this.cleanup.push(
        () => activeDocument.removeEventListener("mousedown", r, !0),
        () => activeDocument.removeEventListener("keydown", l, !0),
        () => winOf(this.el).removeEventListener("resize", a),
        () => winOf(this.el).removeEventListener("blur", c),
        () => activeDocument.removeEventListener("scroll", d, !0),
      ),
      setFieldManagerPopover(this),
      this.searchEl.focus({ preventScroll: !0 }));
  }
  close() {
    if (!this.closed) {
      (this.endDrag(), (this.closed = !0));
      for (let i of this.cleanup) i();
      ((this.cleanup = []), this.el.remove(), we === this && (we = null), this.params.onClose?.());
    }
  }
  position() {
    let i = this.params.anchor.getBoundingClientRect(),
      e = 8,
      t = this.el.offsetWidth,
      n = this.el.offsetHeight,
      s = Math.min(i.left, winOf(this.el).innerWidth - t - e);
    s = Math.max(e, s);
    let r = i.bottom + 6;
    (r + n > winOf(this.el).innerHeight - e && (r = Math.max(e, winOf(this.el).innerHeight - n - e)),
      (this.el.style.left = `${Math.round(s)}px`),
      (this.el.style.top = `${Math.round(r)}px`));
  }
  filteredColumns() {
    let i = this.query.trim().toLowerCase(),
      e = this.params.getColumns();
    return i ? e.filter((t) => t.name.toLowerCase().includes(i)) : e;
  }
  renderList() {
    let i = this.listEl;
    i.empty();
    let e = this.filteredColumns(),
      t = this.params.getHidden(),
      n = this.query.trim() === "" && this.params.getColumns().length > 1;
    if (e.length === 0) {
      let s = activeDocument.createElement("div");
      ((s.className = "og-fm-empty"),
        (s.textContent = __t("\u6CA1\u6709\u5339\u914D\u7684\u5B57\u6BB5")),
        i.appendChild(s));
      return;
    }
    for (let s of e) {
      let r = t.has(s.id),
        l = activeDocument.createElement("div");
      ((l.className = `og-fm-row${r ? " is-hidden-field" : ""}`), (l.dataset.colId = s.id));
      let a = activeDocument.createElement("span");
      ((a.className = `og-fm-grip${n ? "" : " is-static"}`),
        (a.draggable = n),
        a.setAttribute("aria-label", __t("\u62D6\u52A8\u8C03\u6574\u5B57\u6BB5\u987A\u5E8F")),
        a.appendChild(v("gripVertical")),
        n &&
          (a.addEventListener("dragstart", (p) => this.onDragStart(p, s.id, l)),
          a.addEventListener("dragend", () => this.endDrag())),
        l.appendChild(a));
      let c = activeDocument.createElement("span");
      ((c.className = "og-fm-type"), c.appendChild(v(B(s.type))), l.appendChild(c));
      let d = activeDocument.createElement("span");
      ((d.className = "og-fm-name"), (d.textContent = s.name), l.appendChild(d));
      let u = activeDocument.createElement("button");
      ((u.type = "button"),
        (u.className = "og-fm-icon og-fm-eye"),
        u.appendChild(v(r ? "eyeOff" : "eye")),
        u.setAttribute(
          "aria-label",
          r
            ? CURRENT_LANG === "en"
              ? `Show field "${s.name}"`
              : `\u663E\u793A\u5B57\u6BB5\u300C${s.name}\u300D`
            : CURRENT_LANG === "en"
              ? `Hide field "${s.name}"`
              : `\u9690\u85CF\u5B57\u6BB5\u300C${s.name}\u300D`,
        ),
        u.setAttribute("aria-pressed", r ? "true" : "false"),
        u.addEventListener("click", (p) => {
          (p.stopPropagation(), this.params.onToggleHidden(s.id), this.renderList());
        }),
        l.appendChild(u));
      let h = activeDocument.createElement("button");
      ((h.type = "button"),
        (h.className = "og-fm-icon og-fm-more"),
        h.appendChild(v("moreHorizontal")),
        h.setAttribute(
          "aria-label",
          CURRENT_LANG === "en"
            ? `Field actions: ${s.name}`
            : `\u5B57\u6BB5\u64CD\u4F5C\u300C${s.name}\u300D`,
        ),
        h.addEventListener("click", (p) => {
          (p.stopPropagation(), this.params.onOpenColumnMenu(p, s.id));
        }),
        l.appendChild(h),
        n &&
          (l.addEventListener("dragover", (p) => this.onDragOver(p, s.id, l)),
          l.addEventListener("dragleave", (p) => this.onDragLeave(p, l)),
          l.addEventListener("drop", (p) => this.onDrop(p, s.id))),
        i.appendChild(l));
    }
  }
  onDragStart(i, e, t) {
    i.dataTransfer &&
      (i.stopPropagation(),
      (this.dragColId = e),
      (this.dropTarget = null),
      (i.dataTransfer.effectAllowed = "move"),
      i.dataTransfer.setData("text/plain", e),
      window.setTimeout(() => {
        this.dragColId === e && t.classList.add("is-dragging");
      }, 0),
      activeDocument.body.classList.add("og-fm-dragging"));
  }
  onDragOver(i, e, t) {
    if (!this.dragColId) return;
    if (
      (i.preventDefault(),
      i.dataTransfer && (i.dataTransfer.dropEffect = "move"),
      e === this.dragColId)
    ) {
      this.setDropIndicator(null);
      return;
    }
    let n = t.getBoundingClientRect(),
      s = i.clientY < n.top + n.height / 2;
    (this.dropTarget && this.dropTarget.columnId === e && this.dropTarget.before === s) ||
      this.setDropIndicator({ columnId: e, before: s });
  }
  onDragLeave(i, e) {
    if (!this.dragColId) return;
    let t = i.relatedTarget;
    (t && e.contains(t)) ||
      (this.dropTarget &&
        this.dropTarget.columnId === e.dataset.colId &&
        this.setDropIndicator(null));
  }
  onDrop(i, e) {
    if (!this.dragColId) return;
    i.preventDefault();
    let t = this.dragColId,
      n = this.dropTarget;
    if ((this.endDrag(), t === e || !n)) return;
    let r = this.params.getColumns().findIndex((a) => a.id === e);
    if (r < 0) return;
    let l = n.before ? r : r + 1;
    (this.params.onReorder(t, l), this.renderList());
  }
  setDropIndicator(i) {
    if (
      (this.listEl
        .querySelectorAll(".og-fm-row.is-drop-before, .og-fm-row.is-drop-after")
        .forEach((t) => t.classList.remove("is-drop-before", "is-drop-after")),
      (this.dropTarget = i),
      !i)
    )
      return;
    let e = this.listEl.querySelector(`.og-fm-row[data-col-id="${F(i.columnId)}"]`);
    e && e.classList.add(i.before ? "is-drop-before" : "is-drop-after");
  }
  endDrag() {
    (this.setDropIndicator(null),
      (this.dragColId = null),
      activeDocument.body.classList.remove("og-fm-dragging"),
      this.listEl &&
        this.listEl
          .querySelectorAll(".og-fm-row.is-dragging")
          .forEach((i) => i.classList.remove("is-dragging")));
  }
};
let I = null;
function setColumnMenuPopover(i) {
  I = i;
}
function z() {
  I && I.close();
}
function Ie(o) {
  return !!I && !!o && I.anchor() === o;
}
const oe = class {
  constructor(i) {
    this.subEl = null;
    this.submenuParent = null;
    this.cleanup = [];
    this.closed = !1;
    (I && I.close(),
      (this.params = i),
      (this.el = activeDocument.createElement("div")),
      (this.el.className = "og-popover og-colmenu"),
      this.el.setAttribute("role", "menu"),
      this.el.setAttribute("aria-label", i.label ?? __t("\u5B57\u6BB5\u64CD\u4F5C")),
      (this.el.tabIndex = -1),
      activeDocument.body.appendChild(this.el),
      this.renderItems(this.el, i.entries, !1));
    let e = (a) => {
        let c = a.target;
        this.el.contains(c) ||
          this.subEl?.contains(c) ||
          (this.params.anchor && this.params.anchor.contains(c)) ||
          this.close();
      },
      t = (a) => {
        if (a.key === "Escape")
          if ((a.preventDefault(), a.stopPropagation(), this.subEl)) {
            let c = this.submenuParent;
            (this.closeSubmenu(), c?.focus());
          } else this.close();
      },
      n = () => this.close(),
      s = () => this.close(),
      r = (a) => {
        let c = a.target;
        this.el.contains(c) || this.subEl?.contains(c) || this.close();
      };
    (activeDocument.addEventListener("mousedown", e, !0),
      activeDocument.addEventListener("keydown", t, !0),
      winOf(this.el).addEventListener("resize", n),
      winOf(this.el).addEventListener("blur", s),
      activeDocument.addEventListener("scroll", r, !0),
      this.cleanup.push(
        () => activeDocument.removeEventListener("mousedown", e, !0),
        () => activeDocument.removeEventListener("keydown", t, !0),
        () => winOf(this.el).removeEventListener("resize", n),
        () => winOf(this.el).removeEventListener("blur", s),
        () => activeDocument.removeEventListener("scroll", r, !0),
      ));
    let l = (a) => this.onNavKey(a);
    (this.el.addEventListener("keydown", l),
      setColumnMenuPopover(this),
      this.positionMenu(),
      this.el.focus({ preventScroll: !0 }));
  }
  anchor() {
    return this.params.anchor ?? null;
  }
  close() {
    if (!this.closed) {
      (this.closeSubmenu(), (this.closed = !0));
      for (let i of this.cleanup) i();
      ((this.cleanup = []), this.el.remove(), I === this && (I = null), this.params.onClose?.());
    }
  }
  positionMenu() {
    let e = this.el.offsetWidth,
      t = this.el.offsetHeight,
      n = this.params.x;
    (n + e > winOf(this.el).innerWidth - 8 && (n = this.params.x - e),
      (n = Math.max(8, Math.min(winOf(this.el).innerWidth - e - 8, n))));
    let s = this.params.y + 2;
    (s + t > winOf(this.el).innerHeight - 8 && (s = Math.max(8, winOf(this.el).innerHeight - t - 8)),
      (this.el.style.left = `${Math.round(n)}px`),
      (this.el.style.top = `${Math.round(s)}px`));
  }
  renderItems(i, e, t) {
    for (let n of e) {
      if (n.separator) {
        let a = activeDocument.createElement("div");
        ((a.className = "og-cm-sep"), i.appendChild(a));
        continue;
      }
      let s = activeDocument.createElement("button");
      ((s.type = "button"),
        (s.className = "og-cm-item"),
        s.setAttribute("role", "menuitem"),
        n.checked && s.classList.add("is-checked"),
        n.danger && s.classList.add("is-danger"),
        n.disabled && (s.disabled = !0),
        n.submenu &&
          (s.classList.add("has-submenu"),
          s.setAttribute("aria-haspopup", "menu"),
          s.setAttribute("aria-expanded", "false")));
      let r = activeDocument.createElement("span");
      ((r.className = "og-cm-ic"), n.icon && r.appendChild(v(n.icon)), s.appendChild(r));
      let l = activeDocument.createElement("span");
      if (
        ((l.className = "og-cm-label"),
        (l.textContent = n.label ?? ""),
        s.appendChild(l),
        n.checked)
      ) {
        let a = activeDocument.createElement("span");
        ((a.className = "og-cm-check"), a.appendChild(v("check")), s.appendChild(a));
      }
      if (n.submenu) {
        let a = activeDocument.createElement("span");
        ((a.className = "og-cm-chevron"),
          a.appendChild(v("chevronRight")),
          s.appendChild(a),
          s.addEventListener("mouseenter", () => {
            n.disabled || this.openSubmenu(s, n);
          }),
          s.addEventListener("click", (c) => {
            (c.stopPropagation(), !n.disabled && this.openSubmenu(s, n));
          }));
      } else
        (t || s.addEventListener("mouseenter", () => this.closeSubmenu()),
          s.addEventListener("click", (a) => {
            (a.stopPropagation(), !n.disabled && (this.close(), n.onSelect?.()));
          }));
      i.appendChild(s);
    }
  }
  openSubmenu(i, e) {
    if (!e.submenu || e.submenu.length === 0 || (this.submenuParent === i && this.subEl)) return;
    this.closeSubmenu();
    let t = activeDocument.createElement("div");
    ((t.className = "og-popover og-cm-submenu"),
      t.setAttribute("role", "menu"),
      (t.tabIndex = -1),
      activeDocument.body.appendChild(t),
      this.renderItems(t, e.submenu, !0),
      t.addEventListener("keydown", (d) => this.onNavKey(d)),
      (this.subEl = t),
      (this.submenuParent = i),
      i.classList.add("is-open"),
      i.setAttribute("aria-expanded", "true"));
    let n = 8,
      s = i.getBoundingClientRect(),
      r = t.offsetWidth,
      l = t.offsetHeight,
      a = s.right - 4;
    (a + r > winOf(this.el).innerWidth - n && (a = s.left - r + 4),
      (a = Math.max(n, Math.min(winOf(this.el).innerWidth - r - n, a))));
    let c = s.top - 6;
    (c + l > winOf(this.el).innerHeight - n && (c = Math.max(n, winOf(this.el).innerHeight - l - n)),
      (c = Math.max(n, c)),
      (t.style.left = `${Math.round(a)}px`),
      (t.style.top = `${Math.round(c)}px`));
  }
  closeSubmenu() {
    (this.subEl && (this.subEl.remove(), (this.subEl = null)),
      this.submenuParent &&
        (this.submenuParent.classList.remove("is-open"),
        this.submenuParent.setAttribute("aria-expanded", "false"),
        (this.submenuParent = null)));
  }
  activeContainer() {
    let i = winOf(this.el).document.activeElement;
    return this.subEl && i && this.subEl.contains(i) ? this.subEl : this.el;
  }
  onNavKey(i) {
    let e = this.activeContainer(),
      t = Array.from(e.querySelectorAll(".og-cm-item:not(:disabled)"));
    if (i.key === "ArrowDown" || i.key === "ArrowUp") {
      if ((i.preventDefault(), i.stopPropagation(), t.length === 0)) return;
      let n = t.indexOf(winOf(this.el).document.activeElement),
        s;
      (n < 0
        ? (s = i.key === "ArrowDown" ? 0 : t.length - 1)
        : (s = (n + (i.key === "ArrowDown" ? 1 : -1) + t.length) % t.length),
        t[s].focus());
      return;
    }
    if (i.key === "ArrowRight") {
      let n = winOf(this.el).document.activeElement;
      n &&
        n.classList.contains("has-submenu") &&
        e === this.el &&
        (i.preventDefault(),
        i.stopPropagation(),
        n.click(),
        this.subEl?.querySelector(".og-cm-item:not(:disabled)")?.focus());
      return;
    }
    if (i.key === "ArrowLeft" && this.subEl && e === this.subEl) {
      (i.preventDefault(), i.stopPropagation());
      let n = this.submenuParent;
      (this.closeSubmenu(), n?.focus());
    }
  }
};
const rt = 5 * 1024 * 1024,
  xn = 1048575,
  V = new TextEncoder(),
  kn = (() => {
    let o = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let e = i;
      for (let t = 0; t < 8; t++) e = e & 1 ? 3988292384 ^ (e >>> 1) : e >>> 1;
      o[i] = e >>> 0;
    }
    return o;
  })();
function $t(o) {
  let i = 4294967295;
  for (let e = 0; e < o.length; e++) i = kn[(i ^ o[e]) & 255] ^ (i >>> 8);
  return (i ^ 4294967295) >>> 0;
}
function Tn(o) {
  let i = Math.max(1980, o.getFullYear()),
    e = (o.getHours() << 11) | (o.getMinutes() << 5) | (o.getSeconds() >>> 1),
    t = ((i - 1980) << 9) | ((o.getMonth() + 1) << 5) | o.getDate();
  return { time: e, date: t };
}
function Wt(o) {
  let { time: i, date: e } = Tn(new Date()),
    t = [],
    n = [],
    s = 0;
  for (let h of o) {
    let p = new Uint8Array(30 + h.nameBytes.length),
      m = new DataView(p.buffer);
    (m.setUint32(0, 67324752, !0),
      m.setUint16(4, 20, !0),
      m.setUint16(6, 2048, !0),
      m.setUint16(8, h.method, !0),
      m.setUint16(10, i, !0),
      m.setUint16(12, e, !0),
      m.setUint32(14, h.crc, !0),
      m.setUint32(18, h.data.length, !0),
      m.setUint32(22, h.data.byteLength, !0),
      m.setUint16(26, h.nameBytes.length, !0),
      m.setUint16(28, 0, !0),
      p.set(h.nameBytes, 30),
      t.push(p, h.data));
    let g = new Uint8Array(46 + h.nameBytes.length),
      f = new DataView(g.buffer);
    (f.setUint32(0, 33639248, !0),
      f.setUint16(4, 20, !0),
      f.setUint16(6, 20, !0),
      f.setUint16(8, 2048, !0),
      f.setUint16(10, h.method, !0),
      f.setUint16(12, i, !0),
      f.setUint16(14, e, !0),
      f.setUint32(16, h.crc, !0),
      f.setUint32(20, h.data.length, !0),
      f.setUint32(24, h.data.byteLength, !0),
      f.setUint16(28, h.nameBytes.length, !0),
      f.setUint32(38, 0, !0),
      f.setUint32(42, s, !0),
      g.set(h.nameBytes, 46),
      n.push(g),
      (s += p.length + h.data.length));
  }
  let r = 0;
  for (let h of n) r += h.length;
  let l = new Uint8Array(22),
    a = new DataView(l.buffer);
  (a.setUint32(0, 101010256, !0),
    a.setUint16(8, o.length, !0),
    a.setUint16(10, o.length, !0),
    a.setUint32(12, r, !0),
    a.setUint32(16, s, !0));
  let c = s + r + l.length,
    d = new Uint8Array(c),
    u = 0;
  for (let h of t) (d.set(h, u), (u += h.length));
  for (let h of n) (d.set(h, u), (u += h.length));
  return (d.set(l, u), d);
}
function Ln(o) {
  return Wt(
    o.map((i) => ({ nameBytes: V.encode(i.name), data: i.data, method: 0, crc: $t(i.data) })),
  );
}
async function Dn(o) {
  let i = window.CompressionStream;
  if (!i) return null;
  try {
    let e = new Blob([o.slice()]).stream().pipeThrough(new i("deflate-raw")),
      t = await new Response(e).arrayBuffer();
    return new Uint8Array(t);
  } catch {
    return null;
  }
}
async function Mn(o, i) {
  let e = [];
  for (let t of o) {
    let n = $t(t.data);
    if (i) {
      let s = await Dn(t.data);
      if (s && s.length < t.data.length) {
        e.push({ nameBytes: V.encode(t.name), data: s, method: 8, crc: n });
        continue;
      }
    }
    e.push({ nameBytes: V.encode(t.name), data: t.data, method: 0, crc: n });
  }
  return Wt(e);
}
function replaceControlChars(o, replacement) {
  let out = "";
  for (const ch of String(o)) {
    const c = ch.charCodeAt(0);
    if (c <= 31 && !(c === 9 || c === 10 || c === 13)) {
      out += replacement;
      continue;
    }
    out += ch;
  }
  return out;
}
function Sn(o) {
  let i = replaceControlChars(o, " ")
    .replace(/[[\]:*?/\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return ((i = i.replace(/^'+|'+$/g, "").trim()), i || (i = "Sheet1"), i.slice(0, 31));
}
function _t(o) {
  return replaceControlChars(o, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
function st(o) {
  let i = o,
    e = "";
  for (; i > 0;) {
    let t = (i - 1) % 26;
    ((e = String.fromCharCode(65 + t) + e), (i = Math.floor((i - 1) / 26)));
  }
  return e;
}
function An(o) {
  return Math.max(8, Math.min(80, Math.round(((o - 5) / 7) * 10) / 10));
}
function Nn(o, i) {
  switch (o.type) {
    case "number":
      return typeof i != "number" || !Number.isFinite(i) ? null : { kind: "number", value: i };
    case "checkbox":
      return { kind: "boolean", value: i === !0 };
    case "date":
      return typeof i != "string" || !i ? null : { kind: "string", value: i };
    case "progress":
      return typeof i != "number" || !Number.isFinite(i) ? null : { kind: "number", value: $(i) };
    case "link":
      return typeof i == "string" && i ? { kind: "string", value: i } : null;
    case "autoNumber":
      return typeof i == "number" && Number.isFinite(i) ? { kind: "number", value: i } : null;
    case "formula":
      return typeof i == "number" && Number.isFinite(i)
        ? { kind: "number", value: i }
        : typeof i == "boolean"
          ? { kind: "boolean", value: i }
          : typeof i == "string" && i
            ? { kind: "string", value: i }
            : null;
    case "createdTime":
    case "lastModifiedTime":
      return typeof i == "string" && i ? { kind: "string", value: ue(i) } : null;
    case "select": {
      let e = M(o, i);
      return e ? { kind: "string", value: e.name } : null;
    }
    case "multiselect": {
      if (!Array.isArray(i)) return null;
      let e = i.map((t) => M(o, t)?.name ?? "").filter(Boolean);
      return e.length ? { kind: "string", value: e.join("\u3001") } : null;
    }
    case "text":
    default:
      return typeof i == "string"
        ? i
          ? { kind: "string", value: i }
          : null
        : typeof i == "number" || typeof i == "boolean"
          ? { kind: "string", value: String(i) }
          : null;
  }
}
function Pt(o, i, e = 0) {
  if (!i) return "";
  let t = e ? ` s="${e}"` : "";
  if (i.kind === "number") {
    let n = Object.is(i.value, -0) ? 0 : i.value;
    return `<c r="${o}"${t}><v>${String(n)}</v></c>`;
  }
  return i.kind === "boolean"
    ? `<c r="${o}" t="b"${t}><v>${i.value ? 1 : 0}</v></c>`
    : `<c r="${o}" t="inlineStr"${t}><is><t xml:space="preserve">${_t(String(i.value))}</t></is></c>`;
}
function Fn(o, i) {
  let e = [];
  (e.push('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'),
    e.push('<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'));
  let t = o.length > 0,
    n = st(o.length),
    s = i.length + 1;
  if (
    (e.push(`<dimension ref="${t ? `A1:${n}${s}` : "A1"}"/>`),
    e.push(
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A2" sqref="A2"/></sheetView></sheetViews>',
    ),
    e.push('<sheetFormatPr defaultRowHeight="16"/>'),
    t)
  ) {
    e.push("<cols>");
    for (let r = 0; r < o.length; r++) {
      let l = An(o[r].width);
      e.push(`<col min="${r + 1}" max="${r + 1}" width="${l}" customWidth="1"/>`);
    }
    (e.push("</cols>"), e.push("<sheetData>"), e.push('<row r="1" ht="22" customHeight="1">'));
    for (let r = 0; r < o.length; r++)
      e.push(Pt(`${st(r + 1)}1`, { kind: "string", value: o[r].name }, 1));
    e.push("</row>");
    for (let r = 0; r < i.length; r++) {
      let l = i[r],
        a = r + 2,
        c = [];
      for (let d = 0; d < o.length; d++) {
        let u = o[d],
          h = Pt(`${st(d + 1)}${a}`, Nn(u, cellValueOf(o, l, u)));
        h && c.push(h);
      }
      e.push(`<row r="${a}">${c.join("")}</row>`);
    }
    (e.push("</sheetData>"), e.push(`<autoFilter ref="A1:${n}${s}"/>`));
  } else e.push("<sheetData/>");
  return (e.push("</worksheet>"), e.join(""));
}
const Rn =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE8E8F0"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles><tableStyles count="0" defaultTableStyle="TableStyleMedium2" defaultPivotStyle="PivotStyleLight16"/></styleSheet>';
function Ut(o, i, e = {}) {
  let t = o.columns,
    n = Math.max(1, Math.floor(e.maxRowsPerSheet ?? xn)),
    s = Sn(i || __t("\u8868\u683C")),
    r = [];
  if (o.rows.length === 0) r.push([]);
  else for (let b = 0; b < o.rows.length; b += n) r.push(o.rows.slice(b, b + n));
  let l = r.length > 1,
    a = r.map((b, C) => {
      let T;
      if (!l) T = s;
      else {
        let w = ` ${C + 1}`;
        T = `${s.slice(0, 31 - w.length)}${w}`;
      }
      return { name: T, xml: Fn(t, b) };
    }),
    d = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${a.map((b, C) => `<sheet name="${_t(b.name)}" sheetId="${C + 1}" r:id="rId${C + 1}"/>`).join("")}</sheets></workbook>`,
    u = [];
  for (let b = 0; b < a.length; b++)
    u.push(
      `<Relationship Id="rId${b + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${b + 1}.xml"/>`,
    );
  u.push(
    `<Relationship Id="rId${a.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,
  );
  let h = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${u.join("")}</Relationships>`,
    m = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${a.map((b, C) => `<Override PartName="/xl/worksheets/sheet${C + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
    f = [
      { name: "[Content_Types].xml", data: V.encode(m) },
      {
        name: "_rels/.rels",
        data: V.encode(
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        ),
      },
      { name: "xl/workbook.xml", data: V.encode(d) },
      { name: "xl/_rels/workbook.xml.rels", data: V.encode(h) },
      { name: "xl/styles.xml", data: V.encode(Rn) },
    ];
  for (let b = 0; b < a.length; b++)
    f.push({ name: `xl/worksheets/sheet${b + 1}.xml`, data: V.encode(a[b].xml) });
  return Ln(f);
}
async function qt(o, i, e = {}) {
  let t = e.threshold ?? rt;
  return o.byteLength <= t
    ? { data: o, zipped: !1 }
    : { data: await Mn([{ name: i, data: o }], e.compress !== !1), zipped: !0 };
}
const REPO_URL = "https://github.com/rockdork/grid-multitable",
  Ee = "obsidian-grid-view",
  Pe = "grid",
  Hn = 250,
  Bn = 600,
  ot = 80,
  lt = 46,
  On = 260,
  K = class extends E.FileView {
    constructor(e, t) {
      super(e);
      this.doc = { format: "obsidian-grid", version: 1, columns: [], rows: [] };
      this.workbook = null;
      this.activeSheetId = null;
      this.sheetBarEl = null;
      this.undoStack = [];
      this.redoStack = [];
      this.lastCommitToken = "";
      this.lastCommitTime = 0;
      this.query = "";
      this.filterGroup = null;
      this.hiddenColumns = new Set();
      this.activeViewId = null;
      this.sorts = [];
      this.summaries = {};
      this.pinFirstColumn = !1;
      this.conditionalFormats = [];
      this.groupBy = null;
      this.groupSort = "asc";
      this.collapsedGroups = new Set();
      this.collapsedRows = new Set();
      this.selectedRows = new Set();
      this.expandedRowId = null;
      this.rowDrawerEl = null;
      this.rowDrawerResizeObserver = null;
      this.rowDrawerKeyHandler = null;
      this.rowDrawerOutsideHandler = null;
      this.lastCheckedRowId = null;
      this.dragColId = null;
      this.dropTarget = null;
      this.resizingColumn = !1;
      this.dragRowId = null;
      this.rowDropTarget = null;
      this.displayedRowIds = [];
      this.checkAllEl = null;
      this.cornerEl = null;
      this.editing = null;
      this.focused = null;
      this.selectedCells = new Set();
      this.cellAnchor = null;
      this.cellDragCleanup = null;
      this.suppressCellClickUntil = 0;
      this.loadError = null;
      this.loadedOnce = !1;
      this.dirty = !1;
      this.lastSavedText = "";
      this.writing = !1;
      this.saveTimer = null;
      this.saveQueue = null;
      this.noticeTimer = null;
      this.viewBtnKey = "";
      this.rowHeightMenuOpen = !1;
      this.rowHeightSession = 0;
      this.focusOutBound = !1;
      this.fieldManagerOpen = !1;
      this.exporting = !1;
      this.announcementEditing = !1;
      this.announcementTextarea = null;
      this.announcementExpanded = !1;
      this.colGroupEl = null;
      ((this.plugin = t), (this.navigation = !0));
    }
    getViewType() {
      return Ee;
    }
    getDisplayText() {
      return this.file?.basename ?? __t("\u591A\u7EF4\u8868\u683C");
    }
    getIcon() {
      return "table";
    }
    canAcceptExtension(e) {
      return e.toLowerCase() === Pe;
    }
    async onClose() {
      (x(),
        k(),
        U(),
        q(),
        z(),
        closeImagePopover(),
        this.closeFilterPanel(),
        this.closeGroupPanel(),
        this.closeSortPanel(),
        this.closeRowDrawer(!0),
        this.endCellSelectionDrag(),
        this.finishAnnouncementEdit(),
        this.noticeTimer && window.clearTimeout(this.noticeTimer),
        await this.flushSave(),
        (this.workbook = null),
        (this.activeSheetId = null),
        (this.sheetBarEl = null));
    }
    async onRename(e) {
      let t = this._lastPath,
        n = e?.path;
      if (t && n && t !== n) {
        let r = this.plugin.settings.lastViews || {};
        const nextViews = { ...r };
        let changed = !1;
        for (const key of Object.keys(r)) {
          if (key === t) {
            nextViews[n] = r[key];
            delete nextViews[t];
            changed = !0;
          } else if (key.startsWith(`${t}::`)) {
            nextViews[`${n}${key.slice(t.length)}`] = r[key];
            delete nextViews[key];
            changed = !0;
          }
        }
        if (changed) {
          this.plugin.settings.lastViews = nextViews;
          this.plugin.saveSettings();
        }
        this._lastPath = n;
      }
    }
    async onUnloadFile(e) {
      (x(),
        k(),
        U(),
        q(),
        z(),
        closeImagePopover(),
        this.closeFilterPanel(),
        this.closeGroupPanel(),
        this.closeSortPanel(),
        this.closeRowDrawer(!0),
        this.endCellSelectionDrag(),
        this.selectedCells.clear(),
        (this.cellAnchor = null),
        this.endColumnDrag(),
        this.endRowDrag(),
        this.selectedRows.clear(),
        this.finishAnnouncementEdit(),
        await this.flushSave(),
        this.saveTimer && (window.clearTimeout(this.saveTimer), (this.saveTimer = null)),
        (this.loadedOnce = !1),
        (this.editing = null),
        (this.focused = null),
        (this.suppressCellClickUntil = 0),
        (this.announcementEditing = !1),
        (this.announcementTextarea = null),
        (this.announcementExpanded = !1),
        (this.workbook = null),
        (this.activeSheetId = null),
        (this.sheetBarEl = null));
    }
    async onLoadFile(e) {
      (closeImagePopover(), this.closeFilterPanel(),
        this.closeGroupPanel(),
        this.closeSortPanel(),
        this.closeRowDrawer(!0),
        U(),
        q(),
        z(),
        this.contentEl.empty(),
        this.contentEl.addClass("og-root"),
        (this.loadError = null),
        (this.loadedOnce = !1),
        (this._lastPath = this.file?.path || null),
        (this.editing = null),
        (this.focused = null),
        this.selectedCells.clear(),
        (this.cellAnchor = null),
        this.endCellSelectionDrag(),
        (this.suppressCellClickUntil = 0),
        (this.announcementEditing = !1),
        (this.announcementTextarea = null),
        (this.announcementExpanded = !1),
        (this.fieldManagerOpen = !1),
        (this.rowHeightMenuOpen = !1),
        (this.undoStack = []),
        (this.redoStack = []),
        (this.lastCommitToken = ""),
        (this.filterGroup = null),
        this.hiddenColumns.clear(),
        (this.activeViewId = null),
        (this.calendarCursor = null),
        (this.sorts = []),
        (this.summaries = {}),
        (this.pinFirstColumn = !1),
        (this.conditionalFormats = []),
        (this.query = ""),
        (this.groupBy = null),
        (this.groupSort = "asc"),
        this.collapsedGroups.clear(),
        this.selectedRows.clear(),
        (this.expandedRowId = null),
        (this.lastCheckedRowId = null),
        (this.dragColId = null),
        (this.dropTarget = null),
        (this.dragRowId = null),
        (this.rowDropTarget = null),
        (this.displayedRowIds = []),
        (this.checkAllEl = null),
        (this.cornerEl = null),
        (this.workbook = null),
        (this.activeSheetId = null),
        (this.sheetBarEl = null));
      let t = "";
      try {
        if (!this.file) throw new Error(__t("\u6CA1\u6709\u5173\u8054\u6587\u4EF6"));
        t = await this.app.vault.read(this.file);
      } catch (s) {
        ((this.loadError =
          CURRENT_LANG === "en"
            ? `Failed to read file: ${s instanceof Error ? s.message : String(s)}`
            : `\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25\uFF1A${s instanceof Error ? s.message : String(s)}`),
          this.renderAll());
        return;
      }
      this.lastSavedText = t;
      let n;
      try {
        n = De(t);
      } catch (s) {
        ((this.loadError =
          s instanceof Z
            ? CURRENT_LANG === "en"
              ? `Failed to parse file: ${s.message}`
              : `\u6587\u4EF6\u89E3\u6790\u5931\u8D25\uFF1A${s.message}`
            : CURRENT_LANG === "en"
              ? `Failed to parse file: ${s instanceof Error ? s.message : String(s)}`
              : `\u6587\u4EF6\u89E3\u6790\u5931\u8D25\uFF1A${s instanceof Error ? s.message : String(s)}`),
          this.renderAll());
        return;
      }
      let workbook = n.workbook;
      let activeSheet = n.doc;
      let dirtyOnLoad = !1;
      if (n.blank) {
        if (this.plugin.settings.applyTemplateToBlank) {
          dirtyOnLoad = !0;
        } else {
          const empty = emptyWorkbookDoc();
          workbook = empty.workbook;
          activeSheet = empty.sheet;
        }
      }
      ((this.workbook = workbook),
        (this.activeSheetId = activeSheet.id),
        (this.workbook.activeSheetId = activeSheet.id),
        (this.doc = activeSheet),
        dirtyOnLoad && ((this.dirty = !0), this.scheduleSave()),
        (this.loadedOnce = !0),
        this.restoreActiveView(),
        this.applyViewState(this.currentView()),
        this.renderAll());
    }
    commit(e, t, n) {
      if (e === this.doc) return;
      let s = Date.now();
      ((!!t && t === this.lastCommitToken && s - this.lastCommitTime < Bn) ||
        (this.undoStack.push(this.doc), this.undoStack.length > ft && this.undoStack.shift()),
        (this.lastCommitToken = t ?? ""),
        (this.lastCommitTime = s),
        (this.redoStack = []),
        (this.doc = e),
        (this.dirty = !0),
        this.scheduleSave(),
        n?.renderTable !== !1 && (this.renderTable(), this.renderAnnouncementBar()),
        this.renderToolbarState(),
        this.renderFooter());
    }
    scheduleSave() {
      (this.saveTimer && window.clearTimeout(this.saveTimer),
        (this.saveTimer = window.setTimeout(() => {
          ((this.saveTimer = null), this.flushSave());
        }, Hn)));
    }
    flushSave() {
      const run = (this.saveQueue || Promise.resolve()).then(() => this.flushSaveNow());
      this.saveQueue = run.catch(() => {});
      return run;
    }
    async flushSaveNow() {
      if (!this.dirty || !this.file || !this.loadedOnce) return;
      (this.saveTimer && (window.clearTimeout(this.saveTimer), (this.saveTimer = null)),
        this.syncViewStateToDoc(),
        this.syncActiveSheetToWorkbook());
      if (this.workbook) this.workbook.activeSheetId = this.activeSheetId;
      let e = this.file,
        t = Ye(this.workbook ? serializeWorkbook(this.workbook) : this.doc);
      ((this.dirty = !1), (this.lastSavedText = t), (this.writing = !0));
      try {
        await this.app.vault.modify(e, t);
      } catch (n) {
        ((this.dirty = !0),
          new E.Notice(
            CURRENT_LANG === "en"
              ? `Save failed: ${n instanceof Error ? n.message : String(n)}`
              : `\u4FDD\u5B58\u5931\u8D25\uFF1A${n instanceof Error ? n.message : String(n)}`,
          ));
      } finally {
        this.writing = !1;
      }
    }
    undo() {
      this.undoStack.length !== 0 &&
        (this.redoStack.push(this.doc),
        (this.doc = this.undoStack.pop()),
        !je(this.doc).some((e) => e.id === this.activeViewId) &&
          ((this.activeViewId = null), this.applyViewState(this.currentView())),
        (this.editing = null),
        (this.announcementEditing = !1),
        (this.announcementTextarea = null),
        (this.dirty = !0),
        (this.lastCommitToken = ""),
        this.scheduleSave(),
        this.renderTable(),
        this.renderAnnouncementBar(),
        this.renderToolbarState(),
        this.renderFooter());
    }
    redo() {
      this.redoStack.length !== 0 &&
        (this.undoStack.push(this.doc),
        (this.doc = this.redoStack.pop()),
        !je(this.doc).some((e) => e.id === this.activeViewId) &&
          ((this.activeViewId = null), this.applyViewState(this.currentView())),
        (this.editing = null),
        (this.announcementEditing = !1),
        (this.announcementTextarea = null),
        (this.dirty = !0),
        (this.lastCommitToken = ""),
        this.scheduleSave(),
        this.renderTable(),
        this.renderAnnouncementBar(),
        this.renderToolbarState(),
        this.renderFooter());
    }
    async reloadFromDisk() {
      if (!this.file) return;
      let e = await this.app.vault.read(this.file);
      if (e !== this.lastSavedText) {
        (U(),
          q(),
          z(),
          closeImagePopover(),
          this.closeFilterPanel(),
          this.closeGroupPanel(),
          this.closeSortPanel(),
          this.closeRowDrawer(!0),
          (this.lastSavedText = e));
        try {
          let t = De(e);
          let wb = t.workbook;
          if (t.blank && !this.plugin.settings.applyTemplateToBlank) wb = emptyWorkbookDoc().workbook;
          let active = wb.sheets.find((sh) => sh.id === wb.activeSheetId) || wb.sheets[0];
          ((this.workbook = wb),
            (this.activeSheetId = active.id),
            (this.doc = active),
            (this.loadError = null),
            (this.undoStack = []),
            (this.redoStack = []),
            this.selectedRows.clear(),
            (this.announcementEditing = !1),
            (this.announcementTextarea = null),
            (this.announcementExpanded = !1),
            !je(this.doc).some((n) => n.id === this.activeViewId) && (this.activeViewId = null),
            this.applyViewState(this.currentView()),
            (this.loadedOnce = !0),
            this.renderAll(),
            this.notice(
              __t(
                "\u6587\u4EF6\u5728\u5916\u90E8\u88AB\u4FEE\u6539\uFF0C\u5DF2\u91CD\u65B0\u8F7D\u5165",
              ),
            ));
        } catch (t) {
          this.notice(
            CURRENT_LANG === "en"
              ? `Unable to parse external change: ${t instanceof Error ? t.message : String(t)}`
              : `\u5916\u90E8\u4FEE\u6539\u65E0\u6CD5\u89E3\u6790\uFF1A${t instanceof Error ? t.message : String(t)}`,
          );
        }
      }
    }
    handleExternalModify() {
      if (!(this.writing || !this.file)) {
        if (!this.loadedOnce) {
          (this.loadError || !this.loadedOnce) && this.reloadFromDisk();
          return;
        }
        if (this.dirty || this.saveTimer || this.announcementEditing) {
          (this.finishAnnouncementEdit(), this.flushSave());
          return;
        }
        this.reloadFromDisk();
      }
    }
    notice(e) {
      (this.noticeTimer && window.clearTimeout(this.noticeTimer),
        this.statusEl?.setText(e),
        (this.noticeTimer = window.setTimeout(() => {
          this.renderFooter();
        }, 4e3)));
    }
    renderAll() {
      if (this.loadError) {
        this.renderError();
        return;
      }
      (this.buildShell(),
        this.renderAnnouncementBar(),
        this.renderTable(),
        this.renderToolbarState(),
        this.renderFooter());
    }
    renderError() {
      this.contentEl.empty();
      let e = this.contentEl.createDiv({ cls: "og-error" });
      (e.createDiv({
        cls: "og-error-title",
        text: __t("\u65E0\u6CD5\u6253\u5F00\u8FD9\u4E2A .grid \u6587\u4EF6"),
      }),
        e.createDiv({
          cls: "og-error-msg",
          text: this.loadError ?? __t("\u672A\u77E5\u9519\u8BEF"),
        }));
      let t = e.createDiv({ cls: "og-error-buttons" });
      (t
        .createEl("button", { cls: "og-btn", text: __t("\u91CD\u65B0\u8BFB\u53D6") })
        .addEventListener("click", () => {
          this.file && this.reloadFile();
        }),
        t
          .createEl("button", {
            cls: "og-btn mod-warning",
            text: __t("\u7528\u9ED8\u8BA4\u6A21\u677F\u8986\u76D6"),
          })
          .addEventListener("click", () => {
            new Q(this.app, {
              title: __t("\u8986\u76D6\u6587\u4EF6"),
              label: __t("\u786E\u8BA4"),
              placeholder: __t("\u8F93\u5165 \u8986\u76D6 \u786E\u8BA4"),
              confirmLabel: __t("\u8986\u76D6\u5E76\u91CD\u8F7D"),
              validate: (r) =>
                r === __t("\u8986\u76D6")
                  ? null
                  : __t("\u8BF7\u8F93\u5165\u300C\u8986\u76D6\u300D\u786E\u8BA4"),
              onSubmit: async () => {
                if (!this.file) return;
                let wb = this.plugin.settings.applyTemplateToBlank
                  ? De("").workbook
                  : emptyWorkbookDoc().workbook;
                let r = wb.sheets.find((sh) => sh.id === wb.activeSheetId) || wb.sheets[0];
                ((this.dirty = !1), (this.lastSavedText = Ye(serializeWorkbook(wb))), (this.writing = !0));
                try {
                  if (!this.file) return;
                  await this.app.vault.modify(this.file, this.lastSavedText);
                } finally {
                  this.writing = !1;
                }
                ((this.loadError = null),
                  (this.workbook = wb),
                  (this.activeSheetId = r.id),
                  (this.doc = r),
                  (this.loadedOnce = !0),
                  (this.undoStack = []),
                  (this.redoStack = []),
                  this.restoreActiveView(),
                  this.applyViewState(this.currentView()),
                  this.renderAll());
              },
            }).open();
          }));
    }
    async reloadFile() {
      this.file && (await this.onLoadFile(this.file));
    }
    buildShell() {
      (this.contentEl.empty(),
        this.contentEl.addClass("og-root"),
        (this.toolbarEl = this.contentEl.createDiv({ cls: "og-toolbar" })));
      let e = this.toolbarEl.createDiv({ cls: "og-tb-group og-tb-views" });
      ((this.viewBtn = e.createEl("button", {
        cls: "og-btn og-tb-btn og-view-btn",
        attr: { type: "button", "aria-haspopup": "menu" },
      })),
        (this.viewBtnKey = ""),
        this.viewBtn.addEventListener("click", (p) => this.openViewMenu(p)));
      let t = this.toolbarEl.createDiv({ cls: "og-tb-group" });
      this.makeButton(t, "plus", __t("\u6DFB\u52A0\u884C"), () => this.onAddRow(), !0).addClass(
        "mod-cta",
        "og-tb-add-row",
      );
      let s = this.makeButton(t, "layoutGrid", __t("\u5B57\u6BB5\u7BA1\u7406"), () =>
        this.onFieldManagerButton(),
      );
      (s.addClass("og-tb-fields"), (this.fieldManagerBtn = s));
      let r = this.makeButton(t, "filter", __t("\u7B5B\u9009"), () => this.toggleFilterPanel());
      (r.addClass("og-tb-filter"), (this.filterBtn = r));
      let l = this.makeButton(t, "group", __t("\u5206\u7EC4"), () => this.toggleGroupPanel());
      (l.addClass("og-tb-groupby"), (this.groupBtn = l));
      let sortButton = this.makeButton(t, "arrowUpDown", __t("\u6392\u5E8F"), () =>
        this.toggleSortPanel(),
      );
      (sortButton.addClass("og-tb-sort"), (this.sortBtn = sortButton));
      let a = this.makeButton(t, "rows3", __t("\u884C\u9AD8"), () => this.onRowHeightButton());
      (a.addClass("og-tb-rowheight"), (this.rowHeightBtn = a));
      let c = this.makeButton(t, "megaphone", __t("\u516C\u544A"), () =>
        this.onAnnouncementButton(),
      );
      (c.addClass("og-tb-announce"),
        c.addEventListener("mousedown", (p) => {
          this.announcementEditing && p.preventDefault();
        }),
        (this.announcementBtn = c),
        this.makeButton(t, "download", __t("\u5BFC\u51FA"), () => {
          this.exportXlsx();
        }).addClass("og-tb-export"),
        this.toolbarEl.createDiv({ cls: "og-toolbar-spacer" }));
      let u = this.toolbarEl.createDiv({ cls: "og-search-wrap" });
      (u.appendChild(v("search", "og-search-icon")),
        (this.searchEl = u.createEl("input", {
          cls: "og-search",
          type: "search",
          attr: {
            placeholder: __t("\u641C\u7D22\u8868\u683C\u2026"),
            "aria-label": __t("\u641C\u7D22\u8868\u683C"),
            title: __t("搜索表格（空格分隔多个关键词）", "Search table (separate keywords with spaces)"),
          },
        })),
        this.searchEl.addEventListener("input", () => {
          ((this.query = this.searchEl.value), this.renderTable(), this.renderFooter());
        }),
        this.focusOutBound ||
          ((this.focusOutBound = !0),
          this.contentEl.addEventListener("focusout", (p) => {
            let m = p.relatedTarget;
            (m && this.contentEl.contains(m)) ||
              window.setTimeout(() => {
                this.contentEl.contains(winOf(this.contentEl).document.activeElement) || this.clearFocused();
              }, 0);
          })));
      let h = this.toolbarEl.createDiv({ cls: "og-tb-history" });
      ((this.undoBtn = this.makeButton(h, "undo", __t("\u64A4\u9500"), () => this.undo(), !1, !0)),
        (this.redoBtn = this.makeButton(
          h,
          "redo",
          __t("\u91CD\u505A"),
          () => this.redo(),
          !1,
          !0,
        )),
        (this.moreBtn = this.makeButton(
          h,
          "moreHorizontal",
          __t("\u66F4\u591A", "More"),
          (p) => this.openMoreMenu(p),
          !1,
          !0,
        )),
        this.moreBtn.setAttribute("aria-haspopup", "menu"),
        this.moreBtn.setAttribute("title", __t("\u66F4\u591A", "More")));
      ((this.announcementEl = this.contentEl.createDiv({ cls: "og-announce" })),
        (this.gridWrapEl = this.contentEl.createDiv({ cls: "og-grid-wrap" })),
        this.gridWrapEl.addEventListener("paste", (ev) => this.onGridPaste(ev)),
        (this.sheetBarEl = this.contentEl.createDiv({ cls: "og-sheets" })),
        (this.footerEl = this.contentEl.createDiv({ cls: "og-footer" })),
        (this.statusEl = this.footerEl.createSpan({ cls: "og-status" })),
        this.renderSheetTabs());
    }
    blurPendingEditor() {
      this.finishAnnouncementEdit();
      const ae = winOf(this.contentEl)?.document?.activeElement;
      if (ae && this.contentEl?.contains(ae) && typeof ae.blur === "function") ae.blur();
    }
    syncActiveSheetToWorkbook() {
      if (!this.workbook || !this.doc) return;
      if (!this.activeSheetId) this.activeSheetId = this.doc.id || this.workbook.activeSheetId;
      if (!this.activeSheetId) return;
      const existing = this.workbook.sheets.find((s) => s.id === this.activeSheetId);
      const sheet = {
        ...this.doc,
        format: "obsidian-grid",
        version: 1,
        id: this.activeSheetId,
        name: existing?.name || this.doc.name || nextDefaultSheetName(this.workbook.sheets),
      };
      const sheets = this.workbook.sheets.map((s) => (s.id === this.activeSheetId ? sheet : s));
      if (!sheets.some((s) => s.id === this.activeSheetId)) sheets.push(sheet);
      this.workbook.sheets = sheets;
      this.workbook.activeSheetId = this.activeSheetId;
    }
    resetSheetViewState() {
      (x(),
        k(),
        U(),
        q(),
        z(),
        closeImagePopover(),
        this.closeFilterPanel(),
        this.closeGroupPanel(),
        this.closeSortPanel(),
        this.closeRowDrawer(!0),
        this.endCellSelectionDrag(),
        this.endColumnDrag?.(),
        this.endRowDrag?.(),
        this.selectedCells.clear(),
        (this.cellAnchor = null),
        this.selectedRows.clear(),
        (this.expandedRowId = null),
        (this.lastCheckedRowId = null),
        (this.editing = null),
        (this.focused = null),
        (this.suppressCellClickUntil = 0),
        (this.announcementEditing = !1),
        (this.announcementTextarea = null),
        (this.announcementExpanded = !1),
        (this.fieldManagerOpen = !1),
        (this.rowHeightMenuOpen = !1),
        (this.undoStack = []),
        (this.redoStack = []),
        (this.lastCommitToken = ""),
        (this.filterGroup = null),
        this.hiddenColumns.clear(),
        (this.activeViewId = null),
        (this.calendarCursor = null),
        (this.sorts = []),
        (this.summaries = {}),
        (this.pinFirstColumn = !1),
        (this.conditionalFormats = []),
        (this.query = ""),
        (this.groupBy = null),
        (this.groupSort = "asc"),
        this.collapsedGroups.clear(),
        this.collapsedRows.clear(),
        (this.dragColId = null),
        (this.dropTarget = null),
        (this.dragRowId = null),
        (this.rowDropTarget = null),
        (this.displayedRowIds = []),
        (this.checkAllEl = null),
        (this.cornerEl = null));
    }
    switchSheet(id) {
      if (!this.workbook || !this.loadedOnce || !id || id === this.activeSheetId) return;
      if (!this.workbook.sheets.some((s) => s.id === id)) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const next = this.workbook.sheets.find((s) => s.id === id);
      if (!next) return;
      ((this.activeSheetId = id),
        (this.workbook.activeSheetId = id),
        (this.doc = next),
        this.resetSheetViewState(),
        this.restoreActiveView(),
        this.applyViewState(this.currentView()),
        (this.dirty = !0),
        this.scheduleSave(),
        this.renderAll());
    }
    addSheet() {
      if (!this.workbook) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const name = nextDefaultSheetName(this.workbook.sheets);
      const sheet = this.plugin.settings.applyTemplateToBlank
        ? makeTemplateSheetDoc(name)
        : makeEmptySheetDoc(name);
      this.workbook = {
        ...this.workbook,
        sheets: [...this.workbook.sheets, sheet],
        activeSheetId: sheet.id,
      };
      ((this.activeSheetId = sheet.id),
        (this.doc = sheet),
        this.resetSheetViewState(),
        this.restoreActiveView(),
        this.applyViewState(this.currentView()),
        (this.dirty = !0),
        this.scheduleSave(),
        this.renderAll());
    }
    openRenameSheetModal(id) {
      if (!this.workbook) return;
      const sheet = this.workbook.sheets.find((s) => s.id === id);
      if (!sheet) return;
      new Q(this.app, {
        title: __t("\u91CD\u547D\u540D\u5DE5\u4F5C\u8868", "Rename sheet"),
        label: __t("\u5DE5\u4F5C\u8868\u540D\u79F0", "Sheet name"),
        placeholder: __t("\u5DE5\u4F5C\u8868\u540D\u79F0", "Sheet name"),
        value: sheet.name,
        confirmLabel: __t("\u91CD\u547D\u540D", "Rename"),
        validate: (name) => {
          if (!name) return __t("\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A", "Name cannot be empty");
          if (
            this.workbook?.sheets.some(
              (s) => s.id !== id && s.name.toLowerCase() === name.toLowerCase(),
            )
          )
            return __t("\u5DE5\u4F5C\u8868\u540D\u79F0\u5DF2\u5B58\u5728", "That sheet name is already in use");
          return null;
        },
        onSubmit: (name) => this.renameSheet(id, name),
      }).open();
    }
    renameSheet(id, name) {
      if (!this.workbook) return;
      const sheet = this.workbook.sheets.find((s) => s.id === id);
      const nextName = String(name || "").trim();
      if (!sheet || !nextName) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const sheets = this.workbook.sheets.map((s) =>
        s.id === id ? { ...s, name: nextName } : s,
      );
      this.workbook = { ...this.workbook, sheets };
      if (this.activeSheetId === id) {
        const active = sheets.find((s) => s.id === id);
        if (active) this.doc = active;
      }
      ((this.dirty = !0), this.scheduleSave(), this.renderSheetTabs());
    }
    duplicateSheet(id) {
      if (!this.workbook) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const idx = this.workbook.sheets.findIndex((s) => s.id === id);
      if (idx < 0) return;
      const src = this.workbook.sheets[idx];
      const record = JSON.parse(JSON.stringify(sheetRecordFromDoc(src)));
      record.id = D("s");
      record.name = uniqueSheetName(
        this.workbook.sheets,
        `${src.name} ${__t("\u526F\u672C", "Copy")}`,
      );
      const copy = normalizeSheetObject(record, { id: record.id, name: record.name });
      const sheets = [...this.workbook.sheets];
      sheets.splice(idx + 1, 0, copy);
      this.workbook = { ...this.workbook, sheets };
      this.switchSheet(copy.id);
    }
    moveSheet(id, delta) {
      if (!this.workbook) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const sheets = this.workbook.sheets.slice();
      const idx = sheets.findIndex((s) => s.id === id);
      const next = idx + delta;
      if (idx < 0 || next < 0 || next >= sheets.length) return;
      const [item] = sheets.splice(idx, 1);
      sheets.splice(next, 0, item);
      this.workbook = { ...this.workbook, sheets };
      ((this.dirty = !0), this.scheduleSave(), this.renderSheetTabs());
    }
    reorderSheet(dragId, targetId, after) {
      if (!this.workbook || !dragId || !targetId || dragId === targetId) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const sheets = this.workbook.sheets.slice();
      const from = sheets.findIndex((s) => s.id === dragId);
      if (from < 0) return;
      const [item] = sheets.splice(from, 1);
      let to = sheets.findIndex((s) => s.id === targetId);
      if (to < 0) return;
      if (after) to += 1;
      sheets.splice(to, 0, item);
      this.workbook = { ...this.workbook, sheets };
      ((this.dirty = !0), this.scheduleSave(), this.renderSheetTabs());
    }
    confirmDeleteSheet(id) {
      if (!this.workbook || this.workbook.sheets.length <= 1) return;
      const sheet = this.workbook.sheets.find((s) => s.id === id);
      if (!sheet) return;
      new GridConfirmModal(this.app, {
        title: __t("\u5220\u9664\u5DE5\u4F5C\u8868", "Delete sheet"),
        message:
          CURRENT_LANG === "en"
            ? `Delete sheet "${sheet.name}" and all its rows?`
            : `\u786E\u5B9A\u5220\u9664\u5DE5\u4F5C\u8868\u300C${sheet.name}\u300D\u53CA\u5176\u5168\u90E8\u8BB0\u5F55\u5417\uFF1F`,
        confirmLabel: __t("\u5220\u9664", "Delete"),
        onConfirm: () => this.deleteSheet(id),
      }).open();
    }
    deleteSheet(id) {
      if (!this.workbook || this.workbook.sheets.length <= 1) return;
      this.blurPendingEditor();
      this.syncViewStateToDoc();
      this.syncActiveSheetToWorkbook();
      const idx = this.workbook.sheets.findIndex((s) => s.id === id);
      if (idx < 0) return;
      const wasActive = this.activeSheetId === id;
      const remaining = this.workbook.sheets.filter((s) => s.id !== id);
      if (!remaining.length) return;
      if (wasActive) {
        const next = remaining[Math.min(idx, remaining.length - 1)] || remaining[0];
        this.workbook = { ...this.workbook, sheets: remaining, activeSheetId: next.id };
        ((this.activeSheetId = next.id),
          (this.doc = next),
          this.resetSheetViewState(),
          this.restoreActiveView(),
          this.applyViewState(this.currentView()),
          (this.dirty = !0),
          this.scheduleSave(),
          this.renderAll());
      } else {
        this.workbook = { ...this.workbook, sheets: remaining };
        ((this.dirty = !0), this.scheduleSave(), this.renderSheetTabs());
      }
    }
    openSheetMenu(e, id) {
      if (!this.workbook) return;
      const sheets = this.workbook.sheets;
      const idx = sheets.findIndex((s) => s.id === id);
      if (idx < 0) return;
      const menu = new E.Menu();
      menu.addItem((item) =>
        item
          .setTitle(__t("\u91CD\u547D\u540D", "Rename"))
          .setIcon("pencil")
          .onClick(() => this.openRenameSheetModal(id)),
      );
      menu.addItem((item) =>
        item
          .setTitle(__t("\u590D\u5236\u5DE5\u4F5C\u8868", "Duplicate sheet"))
          .setIcon("copy")
          .onClick(() => this.duplicateSheet(id)),
      );
      menu.addSeparator();
      menu.addItem((item) =>
        item
          .setTitle(__t("\u5411\u5DE6\u79FB\u52A8", "Move left"))
          .setIcon("arrow-left")
          .setDisabled(idx <= 0)
          .onClick(() => this.moveSheet(id, -1)),
      );
      menu.addItem((item) =>
        item
          .setTitle(__t("\u5411\u53F3\u79FB\u52A8", "Move right"))
          .setIcon("arrow-right")
          .setDisabled(idx >= sheets.length - 1)
          .onClick(() => this.moveSheet(id, 1)),
      );
      menu.addSeparator();
      menu.addItem((item) =>
        item
          .setTitle(__t("\u5220\u9664\u5DE5\u4F5C\u8868", "Delete sheet"))
          .setIcon("trash-2")
          .setDisabled(sheets.length <= 1)
          .onClick(() => this.confirmDeleteSheet(id)),
      );
      if (e && typeof e.clientX === "number") menu.showAtMouseEvent(e);
      else if (e?.currentTarget?.getBoundingClientRect) {
        const r = e.currentTarget.getBoundingClientRect();
        menu.showAtPosition({ x: r.left, y: r.bottom + 4 });
      }
    }
    renderSheetTabs() {
      if (!this.sheetBarEl || !this.workbook) return;
      const bar = this.sheetBarEl;
      bar.empty();
      bar.setAttribute("role", "tablist");
      bar.setAttribute("aria-label", __t("\u5DE5\u4F5C\u8868", "Sheets"));
      for (const sheet of this.workbook.sheets) {
        const active = sheet.id === this.activeSheetId;
        const tab = bar.createEl("button", {
          cls: `og-sheet-tab${active ? " is-active" : ""}`,
          attr: {
            type: "button",
            role: "tab",
            "aria-selected": active ? "true" : "false",
            title: sheet.name,
            draggable: "true",
          },
        });
        tab.createSpan({ cls: "og-sheet-name", text: sheet.name });
        tab.addEventListener("click", () => this.switchSheet(sheet.id));
        tab.addEventListener("dblclick", (ev) => {
          ev.preventDefault();
          this.openRenameSheetModal(sheet.id);
        });
        tab.addEventListener("contextmenu", (ev) => {
          ev.preventDefault();
          this.openSheetMenu(ev, sheet.id);
        });
        tab.addEventListener("dragstart", (ev) => {
          this.sheetDragId = sheet.id;
          tab.addClass("is-dragging");
          ev.dataTransfer?.setData("text/plain", sheet.id);
          if (ev.dataTransfer) ev.dataTransfer.effectAllowed = "move";
        });
        tab.addEventListener("dragend", () => {
          this.sheetDragId = null;
          tab.removeClass("is-dragging");
          bar.querySelectorAll(".is-drop-before,.is-drop-after").forEach((el) => {
            el.classList.remove("is-drop-before", "is-drop-after");
          });
        });
        tab.addEventListener("dragover", (ev) => {
          if (!this.sheetDragId || this.sheetDragId === sheet.id) return;
          ev.preventDefault();
          const rect = tab.getBoundingClientRect();
          const after = ev.clientX > rect.left + rect.width / 2;
          tab.classList.toggle("is-drop-after", after);
          tab.classList.toggle("is-drop-before", !after);
        });
        tab.addEventListener("dragleave", () => {
          tab.classList.remove("is-drop-before", "is-drop-after");
        });
        tab.addEventListener("drop", (ev) => {
          ev.preventDefault();
          const dragId = this.sheetDragId || ev.dataTransfer?.getData("text/plain");
          const rect = tab.getBoundingClientRect();
          const after = ev.clientX > rect.left + rect.width / 2;
          tab.classList.remove("is-drop-before", "is-drop-after");
          this.reorderSheet(dragId, sheet.id, after);
        });
      }
      const addBtn = bar.createEl("button", {
        cls: "og-sheet-add",
        attr: {
          type: "button",
          "aria-label": __t("\u65B0\u5EFA\u5DE5\u4F5C\u8868", "New sheet"),
          title: __t("\u65B0\u5EFA\u5DE5\u4F5C\u8868", "New sheet"),
        },
      });
      addBtn.appendChild(v("plus", "og-sheet-add-icon"));
      addBtn.addEventListener("click", () => this.addSheet());
    }
    makeButton(e, t, n, s, r = !0, l = !1) {
      let a = e.createEl("button", {
        cls: `og-btn og-tb-btn${l ? " is-icon-only" : ""}${r ? "" : " no-label"}`,
        attr: { "aria-label": n, type: "button" },
      });
      return (
        a.appendChild(v(t, "og-tb-icon")),
        r && a.createSpan({ cls: "og-tb-label", text: n }),
        a.addEventListener("click", s),
        a
      );
    }
    openMoreMenu(e) {
      const menu = new E.Menu();
      menu.addItem((item) =>
        item
          .setTitle(__t("\u8BBE\u7F6E\u4E2D\u5FC3", "Settings"))
          .setIcon("settings")
          .onClick(() => this.openPluginSettings()),
      );
      const anchor = e && e.currentTarget;
      const rect =
        anchor && typeof anchor.getBoundingClientRect === "function"
          ? anchor.getBoundingClientRect()
          : null;
      rect
        ? menu.showAtPosition({ x: rect.left, y: rect.bottom + 6 })
        : e && typeof e.clientX === "number"
          ? menu.showAtMouseEvent(e)
          : menu.showAtPosition({ x: 0, y: 0 });
    }
    openPluginSettings() {
      const setting = this.app.setting;
      if (
        setting &&
        typeof setting.open === "function" &&
        typeof setting.openTabById === "function"
      ) {
        setting.open();
        setting.openTabById(this.plugin.manifest.id);
        return;
      }
      this.app.commands?.executeCommandById?.("app:open-settings");
    }
    renderToolbarState() {
      if (!this.loadedOnce) return;
      ((this.undoBtn.disabled = this.undoStack.length === 0),
        (this.redoBtn.disabled = this.redoStack.length === 0));
      let e = filterFlat(this.filterGroup).length > 0;
      this.filterBtn.toggleClass("is-active", e);
      let fl = this.filterBtn.querySelector(".og-tb-label");
      fl &&
        (fl.textContent = e
          ? CURRENT_LANG === "en"
            ? `Filter(${filterFlat(this.filterGroup).length})`
            : `筛选(${filterFlat(this.filterGroup).length})`
          : __t("筛选"));
      let t = this.currentView();
      (this.updateViewButton(t), this.rememberView(t.id));
      let n = t.type === "kanban" ? !!this.kanbanGroupColumn(t) : !!this.groupBy;
      (this.groupBtn.toggleClass("is-active", n),
        this.groupBtn.toggleClass("is-hidden", t.type === "gallery" || t.type === "calendar"));
      let gl = this.groupBtn.querySelector(".og-tb-label");
      gl && (gl.textContent = n ? __t("1 分组") : __t("分组"));
      let so = this.sorts.length > 0;
      this.sortBtn?.toggleClass("is-active", so);
      let sl = this.sortBtn?.querySelector(".og-tb-label");
      sl &&
        (sl.textContent = so
          ? CURRENT_LANG === "en"
            ? `Sort(${this.sorts.length})`
            : `排序(${this.sorts.length})`
          : __t("排序"));
      (this.rowHeightBtn.toggleClass("is-hidden", t.type !== "table"),
        this.announcementBtn?.toggleClass(
          "is-active",
          !!this.doc.announcement || this.announcementEditing,
        ));
    }
    currentView() {
      let e = je(this.doc),
        t = this.activeViewId ? e.find((s) => s.id === this.activeViewId) : void 0;
      if (t) return t;
      let n = e[0];
      return ((this.activeViewId = n.id), n);
    }
    sheetViewKey() {
      const path = this.file?.path || "";
      if (!path) return "";
      return this.activeSheetId ? `${path}::${this.activeSheetId}` : path;
    }
    restoreActiveView() {
      if (!this.file?.path) {
        this.activeViewId = null;
        return;
      }
      const e = this.plugin.settings.lastViews || {};
      const sheetKey = this.sheetViewKey();
      const t = e[sheetKey] ?? (this.activeSheetId ? e[this.file.path] : null);
      this.activeViewId = t && je(this.doc).some((n) => n.id === t) ? t : null;
    }
    rememberView(e) {
      if (!this.file?.path) return;
      const key = this.sheetViewKey();
      const t = this.plugin.settings;
      if ((t.lastViews || {})[key] === e) return;
      ((t.lastViews = { ...(t.lastViews || {}), [key]: e }), this.plugin.saveSettings());
    }
    viewStatePatch() {
      let flatFilters = filterFlat(this.filterGroup),
        fg =
          this.filterGroup && flatFilters.length > 0
            ? pruneFilterTree(cloneFilterTree(this.filterGroup), (c) =>
                this.doc.columns.some((d) => d.id === c),
              )
            : null,
        prunedFlat = fg ? filterFlat(fg) : [],
        simpleLegacy =
          fg && fg.negate !== !0 && !fg.items.some(filterIsGroup) && !prunedFlat.some((c) => c.negate),
        t = {
          filters: simpleLegacy
            ? prunedFlat.map((n) => ({ columnId: n.columnId, op: n.op, value: n.value }))
            : null,
          filterMatch: simpleLegacy && fg.conj === "or" ? "any" : null,
          filterGroup: fg,
          sort: null,
          sorts: this.sorts.map((n) => ({ columnId: n.columnId, dir: n.dir })),
          summaries: Object.keys(this.summaries).length > 0 ? { ...this.summaries } : null,
          pinFirstColumn: this.pinFirstColumn ? !0 : null,
          conditionalFormats: this.conditionalFormats.length
            ? this.conditionalFormats.map((r) => ({ ...r }))
            : null,
          hiddenColumns: Array.from(this.hiddenColumns),
        };
      return (
        (t.groupBy = this.groupBy || null),
        (t.groupSort = this.groupSort === "desc" ? "desc" : null),
        (t.collapsedGroups = this.groupBy
          ? Array.from(this.collapsedGroups).filter((n) => n.startsWith(`${this.groupBy}|`) && n.length > this.groupBy.length + 1)
          : []),
        (t.collapsedRows = Array.from(this.collapsedRows)),
        t
      );
    }
    syncViewStateToDoc() {
      if (!this.doc) return;
      let e = this.currentView();
      this.doc = updateViewConfig(this.doc, e.id, this.viewStatePatch());
    }
    persistViewState() {
      if (!this.loadedOnce || !this.file) return;
      let e = this.doc;
      (this.syncViewStateToDoc(), this.doc !== e && ((this.dirty = !0), this.scheduleSave()));
    }
    applyViewState(e) {
      e = e || this.currentView();
      let t = this.doc.columns || [],
        n = (s) => t.some((r) => r.id === s),
        fg = normalizeFilterNode(e?.filterGroup);
      if (!fg && Array.isArray(e?.filters))
        fg = normalizeFilterNode({
          conj: e?.filterMatch === "any" ? "or" : "and",
          items: e.filters.map((s) => ({ ...s })),
        });
      ((this.filterGroup = pruneFilterTree(fg, n)),
        (this.sorts = Array.isArray(e?.sorts)
          ? e.sorts
              .filter((s) => s && n(s.columnId) && (s.dir === "asc" || s.dir === "desc"))
              .map((s) => ({ columnId: s.columnId, dir: s.dir }))
          : e?.sort && n(e.sort.columnId)
            ? [{ columnId: e.sort.columnId, dir: e.sort.dir }]
            : []),
        (this.summaries = {}));
      if (ne(e?.summaries))
        for (let s of Object.keys(e.summaries)) {
          const sc = t.find((r) => r.id === s),
            key = e.summaries[s];
          sc &&
            summarizeOptions(sc).some((o) => o.key === key) &&
            (this.summaries[s] = key);
        }
      ((this.pinFirstColumn = e?.pinFirstColumn === !0 && e?.type === "table"),
        (this.conditionalFormats = Array.isArray(e?.conditionalFormats)
          ? e.conditionalFormats.map((r) => ({ ...r }))
          : []),
        (this.groupBy = typeof e?.groupBy == "string" && n(e.groupBy) ? e.groupBy : null),
        (this.groupSort = e?.groupSort === "desc" ? "desc" : "asc"),
        (this.hiddenColumns = new Set(
          Array.isArray(e?.hiddenColumns) ? e.hiddenColumns.filter((s) => n(s)) : [],
        )),
        (this.collapsedGroups = new Set(
          this.groupBy && Array.isArray(e?.collapsedGroups)
            ? e.collapsedGroups.filter(
                (s) => typeof s == "string" && s.startsWith(`${this.groupBy}|`) && s.length > this.groupBy.length + 1,
              )
            : [],
        )),
        (this.collapsedRows = new Set(
          Array.isArray(e?.collapsedRows)
            ? e.collapsedRows.filter((s) => typeof s == "string" && s)
            : [],
        )));
      if (t.length > 0 && this.hiddenColumns.size >= t.length)
        for (let s of t)
          if (this.hiddenColumns.has(s.id)) {
            this.hiddenColumns.delete(s.id);
            break;
          }
    }
    patchCurrentView(e, t) {
      let n = this.currentView(),
        s = updateViewConfig(this.doc, n.id, e);
      s !== this.doc && this.commit(s, t);
    }
    viewTypeIcon(e) {
      return e === "kanban"
        ? "kanban"
        : e === "gallery"
          ? "gallery"
          : e === "calendar"
            ? "calendar"
            : "table";
    }
    updateViewButton(e = this.currentView()) {
      let t = this.viewBtn;
      if (!t) return;
      let n = `${e.id}|${e.name}|${e.type}`;
      if (n === this.viewBtnKey && t.childElementCount > 0) return;
      ((this.viewBtnKey = n), t.empty(), t.appendChild(v(this.viewTypeIcon(e.type), "og-tb-icon")));
      let s = activeDocument.createElement("span");
      ((s.className = "og-view-name"),
        (s.textContent = e.name),
        t.appendChild(s),
        t.appendChild(v("chevronDown", "og-view-caret")),
        t.setAttribute(
          "aria-label",
          CURRENT_LANG === "en"
            ? `Switch view: ${e.name}`
            : `\u5207\u6362\u89C6\u56FE\uFF1A${e.name}`,
        ));
    }
    openViewMenu(e) {
      if (!this.loadedOnce || this.loadError) return;
      let t = this.viewBtn;
      if (Ie(t)) {
        z();
        return;
      }
      (x(), k(), U(), q());
      let n = this.currentView(),
        s = je(this.doc),
        r = s.map((a) => ({
          label: a.name,
          icon: this.viewTypeIcon(a.type),
          checked: a.id === n.id,
          onSelect: () => this.switchView(a.id),
        }));
      r.push(
        { separator: !0 },
        {
          label: __t("\u65B0\u5EFA\u89C6\u56FE"),
          icon: "plus",
          submenu: [
            {
              label: __t("\u8868\u683C\u89C6\u56FE"),
              icon: "table",
              onSelect: () => this.createView("table"),
            },
            {
              label: __t("\u770B\u677F\u89C6\u56FE"),
              icon: "kanban",
              onSelect: () => this.createView("kanban"),
            },
            {
              label: __t("\u753B\u518C\u89C6\u56FE"),
              icon: "gallery",
              onSelect: () => this.createView("gallery"),
            },
            {
              label: __t("\u65E5\u5386\u89C6\u56FE"),
              icon: "calendar",
              onSelect: () => this.createView("calendar"),
            },
          ],
        },
      );
      let l = this.visibleColumns();
      if (n.type === "kanban") {
        let a = this.kanbanGroupColumn(n);
        r.push({
          label: __t("\u770B\u677F\u5206\u7EC4"),
          icon: "group",
          submenu: l.length
            ? l.map((c) => ({
                label: c.name,
                icon: B(c.type),
                checked: a?.id === c.id,
                onSelect: () => this.updateCurrentView({ groupBy: c.id }),
              }))
            : [{ label: __t("\u6CA1\u6709\u53EF\u7528\u5B57\u6BB5"), icon: "type", disabled: !0 }],
        });
      } else if (n.type === "gallery") {
        let a = this.galleryCoverColumn(n, l),
          c = l.map((h) => ({
            label: h.name,
            icon: B(h.type),
            checked: a?.id === h.id,
            onSelect: () => this.updateCurrentView({ coverField: h.id }),
          }));
        r.push({
          label: __t("\u5C01\u9762\u5B57\u6BB5"),
          icon: "image",
          submenu: c.length
            ? c
            : [{ label: __t("\u6CA1\u6709\u53EF\u7528\u5B57\u6BB5"), icon: "type", disabled: !0 }],
        });
        let d = this.galleryTitleColumn(n, l, a),
          u = l.map((h) => ({
            label: h.name,
            icon: B(h.type),
            checked: d?.id === h.id,
            onSelect: () => this.updateCurrentView({ titleField: h.id }),
          }));
        r.push({
          label: __t("\u6807\u9898\u5B57\u6BB5"),
          icon: "type",
          submenu: u.length
            ? u
            : [{ label: __t("\u6CA1\u6709\u53EF\u7528\u5B57\u6BB5"), icon: "type", disabled: !0 }],
        });
      } else if (n.type === "table") {
        (r.push({
          label: __t("固定首列"),
          icon: "pin",
          checked: !!this.pinFirstColumn,
          onSelect: () => {
            this.pinFirstColumn = !this.pinFirstColumn;
            (this.persistViewState(), this.applyViewPreferences(), this.renderTable());
          },
        }),
          r.push({
            label: __t("条件格式…", "Conditional formatting…"),
            icon: "palette",
            onSelect: () => this.openCondFormatModal(),
          }));
      } else if (n.type === "calendar") {
        let a = l.filter((c) => c.type === "date"),
          c = a.map((h) => ({
            label: h.name,
            icon: B(h.type),
            checked: this.calendarDateColumn(n, l)?.id === h.id,
            onSelect: () => this.updateCurrentView({ dateField: h.id }),
          }));
        r.push({
          label: __t("\u65E5\u671F\u5B57\u6BB5"),
          icon: "calendar",
          submenu: c.length
            ? c
            : [
                {
                  label: __t("\u6CA1\u6709\u53EF\u7528\u65E5\u671F\u5B57\u6BB5"),
                  icon: "type",
                  disabled: !0,
                },
              ],
        });
        let d = l.map((h) => ({
          label: h.name,
          icon: B(h.type),
          checked: this.calendarTitleColumn(n, l)?.id === h.id,
          onSelect: () => this.updateCurrentView({ titleField: h.id }),
        }));
        r.push({
          label: __t("\u6807\u9898\u5B57\u6BB5"),
          icon: "type",
          submenu: d.length
            ? d
            : [{ label: __t("\u6CA1\u6709\u53EF\u7528\u5B57\u6BB5"), icon: "type", disabled: !0 }],
        });
      }
      (r.push(
        { separator: !0 },
        {
          label: __t("\u91CD\u547D\u540D\u89C6\u56FE"),
          icon: "pencil",
          onSelect: () => this.promptRenameView(),
        },
        {
          label: __t("\u5220\u9664\u5F53\u524D\u89C6\u56FE"),
          icon: "trash",
          danger: !0,
          disabled: s.length <= 1,
          onSelect: () => this.deleteCurrentView(),
        },
      ),
        new oe({ x: e.clientX, y: e.clientY, anchor: t, entries: r, label: __t("\u89C6\u56FE\u64CD\u4F5C") }));
    }
    switchView(e) {
      e !== this.currentView().id &&
        (this.closeFilterPanel(),
        this.closeGroupPanel(),
        this.closeSortPanel(),
        this.closeRowDrawer(!0),
        this.persistViewState(),
        (this.activeViewId = e),
        (this.calendarCursor = null),
        this.applyViewState(this.currentView()),
        (this.editing = null),
        (this.focused = null),
        this.selectedRows.clear(),
        x(),
        k(),
        this.renderTable(),
        this.renderToolbarState(),
        this.renderFooter());
    }
    createView(e) {
      (this.closeFilterPanel(),
        this.closeGroupPanel(),
        this.closeSortPanel(),
        this.closeRowDrawer(!0),
        this.persistViewState());
      let t = wt(this.doc, e);
      ((this.activeViewId = t.view.id),
        (this.calendarCursor = null),
        this.applyViewState(t.view),
        (this.editing = null),
        this.selectedRows.clear(),
        x(),
        k(),
        this.commit(t.doc),
        this.renderFooter());
    }
    promptRenameView() {
      let e = this.currentView();
      new Q(this.app, {
        title: __t("\u91CD\u547D\u540D\u89C6\u56FE"),
        label: __t("\u89C6\u56FE\u540D\u79F0"),
        value: e.name,
        onSubmit: (t) => {
          let n = Et(this.doc, e.id, t);
          n !== this.doc && this.commit(n);
        },
      }).open();
    }
    deleteCurrentView() {
      let e = this.currentView(),
        t = Ct(this.doc, e.id);
      if (t !== this.doc) {
        (this.closeFilterPanel(),
          this.closeGroupPanel(),
          this.closeSortPanel(),
          this.closeRowDrawer(!0));
        let n = je(t)[0];
        ((this.activeViewId = n ? n.id : null),
          (this.calendarCursor = null),
          this.applyViewState(n),
          (this.editing = null),
          this.selectedRows.clear(),
          this.commit(t),
          this.renderFooter());
      }
    }
    updateCurrentView(e) {
      let t = this.currentView(),
        n = xt(this.doc, t.id, e);
      ("groupBy" in e && (this.groupBy = e.groupBy ?? null), n !== this.doc && this.commit(n));
    }
    kanbanGroupColumn(e = this.currentView()) {
      let t = this.visibleColumns();
      if (e.groupBy) {
        let n = t.find((s) => s.id === e.groupBy);
        if (n) return n;
      }
      return t.find((n) => n.type === "select" || n.type === "multiselect") ?? null;
    }
    galleryCoverColumn(e, t = this.visibleColumns()) {
      if (e.coverField) {
        let n = t.find((s) => s.id === e.coverField);
        if (n) return n;
      }
      return (
        t.find((n) => n.type === "image") ??
        t.find((n) => n.type === "link") ??
        t.find((n) => n.type === "text") ??
        t[0] ??
        null
      );
    }
    galleryTitleColumn(e, t = this.visibleColumns(), n = this.galleryCoverColumn(e, t)) {
      if (e.titleField) {
        let s = t.find((r) => r.id === e.titleField);
        if (s) return s;
      }
      return (
        t.find((s) => s.id !== n?.id && (s.type === "text" || s.type === "link")) ??
        t.find((s) => s.id !== n?.id) ??
        n
      );
    }
    calendarDateColumn(e, t = this.visibleColumns()) {
      if (e.dateField) {
        let n = t.find((s) => s.id === e.dateField);
        if (n && n.type === "date") return n;
      }
      return t.find((n) => n.type === "date") ?? null;
    }
    calendarTitleColumn(e, t = this.visibleColumns(), n = this.calendarDateColumn(e, t)) {
      if (e.titleField) {
        let s = t.find((r) => r.id === e.titleField);
        if (s) return s;
      }
      return (
        t.find((s) => s.id !== n?.id && (s.type === "text" || s.type === "link")) ??
        t.find((s) => s.id !== n?.id) ??
        n
      );
    }
    onFieldManagerButton() {
      if (!(!this.loadedOnce || this.loadError)) {
        if (this.fieldManagerOpen) {
          q();
          return;
        }
        (x(),
          k(),
          U(),
          (this.fieldManagerOpen = !0),
          this.fieldManagerBtn.classList.add("is-active"),
          new Ge({
            anchor: this.fieldManagerBtn,
            getColumns: () => this.doc.columns,
            getHidden: () => this.hiddenColumns,
            onToggleHidden: (e) => this.toggleColumnHidden(e),
            onReorder: (e, t) => {
              let n = et(this.doc, e, t);
              n !== this.doc && this.commit(n);
            },
            onOpenColumnMenu: (e, t) => {
              this.openColumnMenu(e, t);
            },
            onAddField: () => this.onAddColumn(),
            onClose: () => {
              ((this.fieldManagerOpen = !1), this.fieldManagerBtn?.classList.remove("is-active"));
            },
          }));
      }
    }
    visibleColumns() {
      return this.doc.columns.filter((e) => !this.hiddenColumns.has(e.id));
    }
    firstVisibleColumn() {
      return this.doc.columns.find((e) => !this.hiddenColumns.has(e.id));
    }
    pruneHiddenColumns() {
      if (this.hiddenColumns.size === 0) return;
      let e = new Set(this.doc.columns.map((t) => t.id));
      for (let t of Array.from(this.hiddenColumns)) e.has(t) || this.hiddenColumns.delete(t);
    }
    toggleColumnHidden(e) {
      if (this.doc.columns.find((n) => n.id === e)) {
        if (this.hiddenColumns.has(e)) this.hiddenColumns.delete(e);
        else {
          if (this.visibleColumns().length <= 1) {
            new E.Notice(__t("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u53EF\u89C1\u5B57\u6BB5"));
            return;
          }
          (this.hiddenColumns.add(e),
            this.focused?.colId === e && this.clearFocused(),
            this.editing?.colId === e && (this.editing = null));
        }
        (this.persistViewState(), this.renderTable(), this.renderFooter());
      }
    }
    onRowHeightButton() {
      if (!this.loadedOnce || this.loadError) return;
      if (this.rowHeightMenuOpen) {
        U();
        return;
      }
      (x(), k(), (this.rowHeightMenuOpen = !0), this.rowHeightBtn.classList.add("is-active"));
      let e = `rowHeight:${++this.rowHeightSession}`,
        t = this.currentView();
      new Oe({
        anchor: this.rowHeightBtn,
        rowHeight: t.rowHeight ?? H,
        onSelectHeight: (n) => {
          let s = this.currentView(),
            r = Le(n);
          if (!Number.isFinite(r) || r === (s.rowHeight ?? H)) return;
          this.patchCurrentView({ rowHeight: r === H ? null : r }, e);
        },
        onClose: () => {
          ((this.rowHeightMenuOpen = !1), this.rowHeightBtn?.classList.remove("is-active"));
        },
      });
    }
    applyViewPreferences() {
      let e = this.currentView().rowHeight ?? H;
      this.contentEl.style.setProperty("--og-row-h", `${e}px`);
      if (this.gridWrapEl) {
        this.gridWrapEl.classList.add("is-row-fixed");
        let t = gt.find((n) => n.height === e),
          n = t
            ? t.lines
            : Math.max(
                1,
                Math.floor(
                  (e - 7) / ((parseFloat(getComputedStyle(this.gridWrapEl).fontSize) || 16) * 1.35),
                ),
              );
        this.gridWrapEl.style.setProperty("--og-row-lines", String(n));
        this.gridWrapEl.classList.toggle(
          "is-pin-first",
          !!this.pinFirstColumn && this.currentView().type === "table",
        );
      }
    }
    onAnnouncementButton() {
      if (!(!this.loadedOnce || this.loadError)) {
        if (this.announcementEditing) {
          this.finishAnnouncementEdit();
          return;
        }
        this.startAnnouncementEdit();
      }
    }
    startAnnouncementEdit() {
      if (!this.loadedOnce || this.loadError || !this.announcementEl) return;
      ((this.editing = null),
        x(),
        k(),
        this.clearFocused(),
        (this.announcementEditing = !0),
        this.renderAnnouncementBar(),
        this.renderToolbarState());
      let e = this.announcementTextarea;
      if (e) {
        e.focus();
        let t = e.value.length;
        try {
          e.setSelectionRange(t, t);
        } catch { /* ignore */ }
      }
    }
    finishAnnouncementEdit() {
      if (!this.announcementEditing) return;
      let e = this.announcementTextarea,
        t = e ? e.value : (this.doc.announcement ?? "");
      ((this.announcementEditing = !1),
        (this.announcementTextarea = null),
        (this.announcementExpanded = !1));
      let n = Xe(this.doc, t);
      if (n === this.doc) {
        (this.renderAnnouncementBar(), this.renderToolbarState());
        return;
      }
      this.commit(n, "announcement");
    }
    renderAnnouncementBar() {
      let e = this.announcementEl;
      if (!e) return;
      (e.empty(), e.classList.remove("is-collapsed"));
      let t = this.doc.announcement ?? "",
        n = this.announcementEditing;
      if (
        (e.toggleClass("is-visible", n || t !== ""), e.toggleClass("is-editing", n), !n && t === "")
      ) {
        this.announcementTextarea = null;
        return;
      }
      if ((e.appendChild(v("megaphone", "og-announce-ic")), n)) {
        let c = e.createEl("textarea", {
          cls: "og-announce-input",
          attr: {
            placeholder: __t("\u70B9\u51FB\u7F16\u8F91\u516C\u544A\u2026"),
            "aria-label": __t("\u516C\u544A\u5185\u5BB9"),
            rows: "1",
            spellcheck: "false",
          },
        });
        ((c.value = t), (this.announcementTextarea = c));
        let d = () => {
          ((c.style.height = ""), (c.style.height = `${Math.min(c.scrollHeight, 220)}px`));
        };
        (d(),
          c.addEventListener("input", d),
          c.addEventListener("keydown", (h) => {
            h.key === "Escape" &&
              (h.preventDefault(), h.stopPropagation(), this.finishAnnouncementEdit());
          }),
          c.addEventListener("blur", (h) => {
            let p = h.relatedTarget;
            (p && e.contains(p)) || this.finishAnnouncementEdit();
          }));
        let u = e.createEl("button", {
          cls: "og-announce-btn og-announce-done",
          type: "button",
          attr: { "aria-label": __t("\u5B8C\u6210\u7F16\u8F91") },
        });
        (u.appendChild(v("check")),
          u.createSpan({ text: __t("\u5B8C\u6210") }),
          u.addEventListener("mousedown", (h) => h.preventDefault()),
          u.addEventListener("click", () => this.finishAnnouncementEdit()));
        return;
      }
      let s = e.createDiv({
        cls: "og-announce-text",
        text: t,
        attr: { role: "button", tabindex: "0", "aria-label": __t("\u7F16\u8F91\u516C\u544A") },
      });
      (s.addEventListener("click", () => this.startAnnouncementEdit()),
        s.addEventListener("keydown", (c) => {
          (c.key === "Enter" || c.key === " ") &&
            (c.preventDefault(), this.startAnnouncementEdit());
        }));
      let r = e.createEl("button", {
        cls: "og-announce-btn",
        type: "button",
        attr: { "aria-label": __t("\u7F16\u8F91\u516C\u544A") },
      });
      (r.appendChild(v("pencil")), r.addEventListener("click", () => this.startAnnouncementEdit()));
      let l = e.createEl("button", {
        cls: "og-announce-btn og-announce-remove",
        type: "button",
        attr: { "aria-label": __t("\u6E05\u9664\u516C\u544A") },
      });
      if (
        (l.appendChild(v("x")),
        l.addEventListener("click", () => {
          ((this.announcementEditing = !1),
            (this.announcementTextarea = null),
            (this.announcementExpanded = !1));
          let c = Xe(this.doc, "");
          if (c === this.doc) {
            (this.renderAnnouncementBar(), this.renderToolbarState());
            return;
          }
          (this.commit(c, "announcement"),
            new E.Notice(
              __t("\u5DF2\u6E05\u9664\u516C\u544A\uFF08\u53EF\u64A4\u9500\uFF09"),
              1800,
            ));
        }),
        this.isAnnouncementLong(s, t))
      ) {
        let c = this.announcementExpanded,
          d = activeDocument.createElement("button");
        ((d.type = "button"),
          (d.className = "og-announce-toggle"),
          d.setAttribute("aria-expanded", c ? "true" : "false"),
          d.setAttribute(
            "aria-label",
            c ? __t("\u6536\u8D77\u516C\u544A") : __t("\u5C55\u5F00\u516C\u544A"),
          ),
          d.appendChild(v(c ? "chevronUp" : "chevronDown")));
        let u = activeDocument.createElement("span");
        ((u.textContent = c ? __t("\u6536\u8D77") : __t("\u5C55\u5F00")),
          d.appendChild(u),
          d.addEventListener("click", (h) => {
            (h.stopPropagation(),
              (this.announcementExpanded = !this.announcementExpanded),
              this.renderAnnouncementBar(),
              e.querySelector(".og-announce-toggle")?.focus({ preventScroll: !0 }));
          }),
          e.insertBefore(d, r),
          e.classList.toggle("is-collapsed", !c));
      } else this.announcementExpanded && (this.announcementExpanded = !1);
    }
    isAnnouncementLong(e, t) {
      if (e.scrollHeight <= 0)
        return (
          t.split(`
`).length > 2 || t.length > 120
        );
      let n = winOf(e).getComputedStyle(e),
        s = parseFloat(n.lineHeight) || 20.15,
        r = (parseFloat(n.paddingTop) || 0) + (parseFloat(n.paddingBottom) || 0),
        l = s * 2 + r + 1;
      return e.scrollHeight > l;
    }
    toggleFilterPanel() {
      this.filterPopEl ? this.closeFilterPanel() : this.openFilterPanel();
    }
    openFilterPanel() {
      if (!this.loadedOnce || this.loadError) return;
      if (this.filterPopEl) return;
      (x(), k(), U(), q(), z(), this.closeGroupPanel(), this.closeSortPanel());
      const anchor = this.filterBtn;
      if (!anchor) return;
      const el = activeDocument.createElement("div");
      ((el.className = "og-popover og-filterpop"),
        el.setAttribute("role", "dialog"),
        el.setAttribute("aria-label", __t("设置筛选条件")),
        (el.tabIndex = -1));
      (activeDocument.body.appendChild(el), (this.filterPopEl = el), (this.filterPopCleanup = []));
      const onDown = (ev) => {
        const t = ev.target;
        if (!isNode(t)) return;
        if (
          el.contains(t) ||
          anchor.contains(t) ||
          (isEl(t) && t.closest(".og-colmenu,.og-cm-submenu"))
        )
          return;
        this.closeFilterPanel();
      };
      const onKey = (ev) => {
        if (ev.key === "Escape") {
          if (I) return;
          (ev.preventDefault(), ev.stopPropagation(), this.closeFilterPanel());
        }
      };
      const onResize = () => this.closeFilterPanel(),
        onBlur = () => this.closeFilterPanel();
      (activeDocument.addEventListener("mousedown", onDown, !0),
        activeDocument.addEventListener("keydown", onKey, !0),
        winOf(this.contentEl).addEventListener("resize", onResize),
        winOf(this.contentEl).addEventListener("blur", onBlur));
      this.filterPopCleanup.push(
        () => activeDocument.removeEventListener("mousedown", onDown, !0),
        () => activeDocument.removeEventListener("keydown", onKey, !0),
        () => winOf(this.contentEl).removeEventListener("resize", onResize),
        () => winOf(this.contentEl).removeEventListener("blur", onBlur),
      );
      (this.renderFilterPanel(), this.positionFilterPanel());
      el.focus({ preventScroll: !0 });
    }
    closeFilterPanel() {
      const e = this.filterPopEl;
      if (!e) return;
      for (const t of this.filterPopCleanup || []) t();
      ((this.filterPopCleanup = []), (this.filterPopEl = null), e.remove(), z());
    }
    positionFilterPanel() {
      const e = this.filterPopEl,
        a = this.filterBtn;
      if (!e || !a) return;
      const t = a.getBoundingClientRect(),
        n = 8,
        s = e.offsetWidth,
        r = e.offsetHeight;
      let l = Math.min(t.left, winOf(this.contentEl).innerWidth - s - n);
      l = Math.max(n, l);
      let c = t.bottom + 8;
      (c + r > winOf(this.contentEl).innerHeight - n && (c = Math.max(n, t.top - r - 8)),
        (e.style.left = `${Math.round(l)}px`),
        (e.style.top = `${Math.round(c)}px`));
    }
    renderFilterPanel() {
      const el = this.filterPopEl;
      if (!el) return;
      el.empty();
      const head = el.createDiv({ cls: "og-fp-head" });
      head.createDiv({ cls: "og-fp-title", text: __t("设置筛选条件") });
      const body = el.createDiv({ cls: "og-fp-body" });
      if (this.doc.columns.length === 0) {
        body.createDiv({ cls: "og-fp-empty", text: __t("先添加字段，再设置筛选条件。") });
        return;
      }
      if (!this.filterGroup || !Array.isArray(this.filterGroup.items) || this.filterGroup.items.length === 0) {
        this.filterGroup = null;
        body.createDiv({ cls: "og-fp-empty", text: __t("还没有筛选条件") });
        const add = body.createEl("button", { cls: "og-gp-add", type: "button" });
        (add.appendChild(v("plus", "og-gp-add-ic")),
          add.createSpan({ text: __t("选择条件") }),
          add.appendChild(v("chevronDown", "og-gp-add-chevron")));
        add.addEventListener("click", () => this.openFilterFieldMenu(add, null));
        return;
      }
      this.buildFilterGroup(body, this.filterGroup, 0);
      const actions = body.createDiv({ cls: "og-fp-actions" });
      const clear = actions.createEl("button", {
        cls: "og-fp-clear",
        type: "button",
        text: __t("清除筛选"),
      });
      clear.addEventListener("click", () => {
        this.filterGroup = null;
        this.applyFilterPanelChange(!0);
      });
    }
    buildFilterGroup(container, group, depth) {
      const box = container.createDiv({ cls: "og-fg" + (depth === 0 ? " is-root" : "") });
      const ghead = box.createDiv({ cls: "og-fg-head" });
      const conjBtn = ghead.createEl("button", { cls: "og-fg-conj", type: "button" });
      (conjBtn.createSpan({
        text: group.conj === "or" ? __t("满足任一条件") : __t("满足所有条件"),
      }),
        conjBtn.appendChild(v("chevronDown", "og-fp-match-ic")));
      conjBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const rc = conjBtn.getBoundingClientRect();
        new oe({
          x: Math.round(rc.left),
          y: Math.round(rc.bottom + 4),
          anchor: conjBtn,
          entries: [
            {
              label: __t("满足所有条件"),
              checked: group.conj !== "or",
              onSelect: () => {
                group.conj = "and";
                this.applyFilterPanelChange(!0);
              },
            },
            {
              label: __t("满足任一条件"),
              checked: group.conj === "or",
              onSelect: () => {
                group.conj = "or";
                this.applyFilterPanelChange(!0);
              },
            },
          ],
        });
      });
      const negBtn = ghead.createEl("button", {
        cls: "og-fg-neg" + (group.negate ? " is-active" : ""),
        type: "button",
        text: __t("取反"),
        attr: {
          "aria-pressed": group.negate ? "true" : "false",
          title: __t("对整组结果取反"),
        },
      });
      negBtn.addEventListener("click", () => {
        group.negate ? delete group.negate : (group.negate = !0);
        this.applyFilterPanelChange(!0);
      });
      if (depth > 0) {
        const rmG = ghead.createEl("button", {
          cls: "og-fp-remove",
          type: "button",
          attr: { "aria-label": __t("移除分组"), title: __t("移除分组") },
        });
        (rmG.appendChild(v("x", "og-fp-remove-ic")),
          rmG.addEventListener("click", () => {
            this.filterGroup = removeFilterNode(this.filterGroup, group);
            this.applyFilterPanelChange(!0);
          }));
      }
      const list = box.createDiv({ cls: "og-fg-items" });
      for (const item of group.items) {
        if (filterIsGroup(item)) this.buildFilterGroup(list, item, depth + 1);
        else list.appendChild(this.buildFilterPanelRow(item, group));
      }
      const acts = box.createDiv({ cls: "og-fg-actions" });
      const addC = acts.createEl("button", { cls: "og-fp-add", type: "button" });
      (addC.appendChild(v("plus", "og-fp-add-ic")),
        addC.createSpan({ text: __t("筛选条件") }),
        addC.addEventListener("click", () => this.openFilterFieldMenu(addC, group)));
      if (depth < 2) {
        const addG = acts.createEl("button", { cls: "og-fp-add", type: "button" });
        (addG.appendChild(v("plus", "og-fp-add-ic")),
          addG.createSpan({ text: __t("条件组") }),
          addG.addEventListener("click", () => {
            if (this.doc.columns.length === 0) return;
            const usedCols = new Set(filterFlat(this.filterGroup).map((c) => c.columnId));
            const col = this.doc.columns.find((c) => !usedCols.has(c.id)) || this.doc.columns[0],
              op = Se(col.type)[0];
            group.items.push({
              conj: "and",
              items: [{ columnId: col.id, op: op ? op.op : "contains", value: "" }],
            });
            this.applyFilterPanelChange(!0);
          }));
      }
    }
    buildFilterPanelRow(filter, parent) {
      const row = ct("og-fp-row"),
        col = this.doc.columns.find((c) => c.id === filter.columnId);
      if (!col) return row;
      const ops = Se(col.type),
        curOp = ops.find((o) => o.op === filter.op) ?? ops[0];
      const fieldWrap = row.createDiv({ cls: "og-fp-control og-fp-field" });
      (fieldWrap.appendChild(v(B(col.type), "og-fp-ic")),
        fieldWrap.createSpan({ cls: "og-fp-label", text: col.name }),
        fieldWrap.createSpan({ cls: "og-fp-caret" }).appendChild(v("chevronDown")));
      fieldWrap.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const rc = fieldWrap.getBoundingClientRect();
        new oe({
          x: Math.round(rc.left),
          y: Math.round(rc.bottom + 4),
          anchor: fieldWrap,
          entries: this.doc.columns.map((c) => ({
            label: c.name,
            icon: B(c.type),
            checked: c.id === filter.columnId,
            onSelect: () => this.changeFilterField(filter, c.id),
          })),
        });
      });
      const opWrap = row.createDiv({ cls: "og-fp-control og-fp-op" });
      (opWrap.createSpan({ cls: "og-fp-label", text: curOp.label }),
        opWrap.createSpan({ cls: "og-fp-caret" }).appendChild(v("chevronDown")));
      opWrap.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const rc = opWrap.getBoundingClientRect();
        new oe({
          x: Math.round(rc.left),
          y: Math.round(rc.bottom + 4),
          anchor: opWrap,
          entries: ops.map((o) => ({
            label: o.label,
            checked: o.op === curOp.op,
            onSelect: () => this.changeFilterOp(filter, o.op),
          })),
        });
      });
      const valWrap = row.createDiv({ cls: "og-fp-val" }),
        needs = curOp.needsValue;
      if (needs === "none") valWrap.createSpan({ cls: "og-fp-noval", text: "—" });
      else if (needs === "option") {
        const cur = (col.options ?? []).find((o) => o.id === filter.value),
          btn = valWrap.createEl("button", {
            cls: "og-fp-control og-fp-value-btn",
            type: "button",
          });
        (btn.createSpan({
          cls: cur ? "og-fp-label" : "og-fp-label is-placeholder",
          text: cur ? cur.name : __t("选择选项…"),
        }),
          btn.createSpan({ cls: "og-fp-caret" }).appendChild(v("chevronDown")));
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const rc = btn.getBoundingClientRect(),
            entries = (col.options ?? []).map((o) => ({
              label: o.name,
              icon: "circleDot",
              checked: o.id === filter.value,
              onSelect: () => {
                filter.value = o.id;
                this.applyFilterPanelChange(!0);
              },
            }));
          (entries.length || entries.push({ label: __t("没有可选选项"), disabled: !0 }),
            filter.value &&
              entries.push(
                { separator: !0 },
                {
                  label: __t("清除选项"),
                  icon: "x",
                  onSelect: () => {
                    filter.value = "";
                    this.applyFilterPanelChange(!0);
                  },
                },
              ));
          new oe({ x: Math.round(rc.left), y: Math.round(rc.bottom + 4), anchor: btn, entries });
        });
      } else {
        const input = valWrap.createEl("input", {
          cls: "og-fp-input",
          type: needs === "number" ? "number" : needs === "date" ? "date" : "text",
          value: filter.value ?? "",
          attr: {
            placeholder:
              needs === "number" ? __t("数值") : needs === "date" ? "YYYY-MM-DD" : __t("关键词"),
          },
        });
        input.addEventListener("input", () => {
          filter.value = input.value;
          this.applyFilterPanelChange(!1);
        });
      }
      const neg = row.createEl("button", {
        cls: "og-f-neg" + (filter.negate ? " is-active" : ""),
        type: "button",
        text: __t("非"),
        attr: {
          "aria-pressed": filter.negate ? "true" : "false",
          "aria-label": __t("取反此条件"),
          title: __t("取反此条件"),
        },
      });
      neg.addEventListener("click", (ev) => {
        ev.stopPropagation();
        filter.negate ? delete filter.negate : (filter.negate = !0);
        this.applyFilterPanelChange(!0);
      });
      const rm = row.createEl("button", {
        cls: "og-fp-remove",
        type: "button",
        attr: { "aria-label": __t("移除此筛选条件"), title: __t("移除") },
      });
      (rm.appendChild(v("minusCircle", "og-fp-remove-ic")),
        rm.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this.filterGroup = removeFilterNode(this.filterGroup, filter);
          this.applyFilterPanelChange(!0);
        }));
      return row;
    }
    changeFilterField(filter, colId) {
      const col = this.doc.columns.find((c) => c.id === colId);
      if (!col) return;
      const op = Se(col.type)[0];
      ((filter.columnId = colId), (filter.op = op ? op.op : "contains"), (filter.value = ""),
        this.applyFilterPanelChange(!0));
    }
    changeFilterOp(filter, op) {
      ((filter.op = op), (filter.value = filter.value ?? ""), this.applyFilterPanelChange(!0));
    }
    openFilterFieldMenu(anchor, group) {
      const rc = anchor.getBoundingClientRect(),
        entries = this.doc.columns.map((c) => ({
          label: c.name,
          icon: B(c.type),
          onSelect: () => {
            const op = Se(c.type)[0];
            if (!this.filterGroup) this.filterGroup = { conj: "and", items: [] };
            const target = group && filterIsGroup(group) ? group : this.filterGroup;
            target.items.push({ columnId: c.id, op: op ? op.op : "contains", value: "" });
            this.applyFilterPanelChange(!0);
          },
        }));
      entries.length || entries.push({ label: __t("没有可用字段"), icon: "type", disabled: !0 });
      new oe({ x: Math.round(rc.left), y: Math.round(rc.bottom + 4), anchor, entries });
    }
    addDefaultFilter() {
      if (this.doc.columns.length === 0) return null;
      if (!this.filterGroup) this.filterGroup = { conj: "and", items: [] };
      const used = new Set(filterFlat(this.filterGroup).map((f) => f.columnId)),
        col = this.doc.columns.find((c) => !used.has(c.id)) ?? this.doc.columns[0],
        op = Se(col.type)[0];
      const filter = { columnId: col.id, op: op ? op.op : "contains", value: "" };
      return (this.filterGroup.items.push(filter), filter);
    }
    addFilterFromPanel() {
      if (this.doc.columns.length === 0) {
        new E.Notice(__t("先添加字段，再筛选"));
        return;
      }
      (this.addDefaultFilter(), this.applyFilterPanelChange(!0));
    }
    applyFilterPanelChange(rebuildPanel) {
      (this.persistViewState(),
        rebuildPanel && this.renderFilterPanel(),
        this.renderToolbarState(),
        this.renderTable(),
        this.renderFooter());
    }
    toggleGroupPanel() {
      this.groupPopEl ? this.closeGroupPanel() : this.openGroupPanel();
    }
    openGroupPanel() {
      if (!this.loadedOnce || this.loadError) return;
      if (this.groupPopEl) return;
      const view = this.currentView();
      if (view.type === "gallery") {
        new E.Notice(__t("画册视图不需要分组"));
        return;
      }
      (x(), k(), U(), q(), z(), this.closeFilterPanel(), this.closeSortPanel());
      const anchor = this.groupBtn;
      if (!anchor) return;
      const el = activeDocument.createElement("div");
      ((el.className = "og-popover og-grouppop"),
        el.setAttribute("role", "dialog"),
        el.setAttribute("aria-label", __t("设置分组条件")),
        (el.tabIndex = -1));
      (activeDocument.body.appendChild(el), (this.groupPopEl = el), (this.groupPopCleanup = []));
      const onDown = (ev) => {
        const t = ev.target;
        if (!isNode(t)) return;
        if (
          el.contains(t) ||
          anchor.contains(t) ||
          (isEl(t) && t.closest(".og-colmenu,.og-cm-submenu"))
        )
          return;
        this.closeGroupPanel();
      };
      const onKey = (ev) => {
        if (ev.key === "Escape") {
          if (I || this.filterPopEl) return;
          (ev.preventDefault(), ev.stopPropagation(), this.closeGroupPanel());
        }
      };
      const onResize = () => this.closeGroupPanel(),
        onBlur = () => this.closeGroupPanel();
      (activeDocument.addEventListener("mousedown", onDown, !0),
        activeDocument.addEventListener("keydown", onKey, !0),
        winOf(this.contentEl).addEventListener("resize", onResize),
        winOf(this.contentEl).addEventListener("blur", onBlur));
      this.groupPopCleanup.push(
        () => activeDocument.removeEventListener("mousedown", onDown, !0),
        () => activeDocument.removeEventListener("keydown", onKey, !0),
        () => winOf(this.contentEl).removeEventListener("resize", onResize),
        () => winOf(this.contentEl).removeEventListener("blur", onBlur),
      );
      (this.renderGroupPanel(), this.positionGroupPanel());
      el.focus({ preventScroll: !0 });
    }
    closeGroupPanel() {
      const e = this.groupPopEl;
      if (!e) return;
      for (const t of this.groupPopCleanup || []) t();
      ((this.groupPopCleanup = []), (this.groupPopEl = null), e.remove(), z());
    }
    positionGroupPanel() {
      const e = this.groupPopEl,
        a = this.groupBtn;
      if (!e || !a) return;
      const t = a.getBoundingClientRect(),
        n = 8,
        s = e.offsetWidth,
        r = e.offsetHeight;
      let l = Math.min(t.left, winOf(this.contentEl).innerWidth - s - n);
      l = Math.max(n, l);
      let c = t.bottom + 8;
      (c + r > winOf(this.contentEl).innerHeight - n && (c = Math.max(n, t.top - r - 8)),
        (e.style.left = `${Math.round(l)}px`),
        (e.style.top = `${Math.round(c)}px`));
    }
    effectiveGroupField() {
      const view = this.currentView();
      if (view.type === "kanban" && !this.groupBy) return this.kanbanGroupColumn(view)?.id ?? null;
      return this.groupBy || null;
    }
    renderGroupPanel() {
      const el = this.groupPopEl;
      if (!el) return;
      el.empty();
      const head = el.createDiv({ cls: "og-gp-head" });
      head.createDiv({ cls: "og-gp-title", text: __t("设置分组条件") });
      const body = el.createDiv({ cls: "og-gp-body" });
      if (this.doc.columns.length === 0) {
        body.createDiv({ cls: "og-gp-empty", text: __t("先添加字段，再设置分组条件。") });
        return;
      }
      const view = this.currentView(),
        colId = this.effectiveGroupField(),
        col = this.doc.columns.find((c) => c.id === colId);
      if (!col) {
        body.createDiv({ cls: "og-gp-empty", text: __t("还没有分组条件") });
        const add = body.createEl("button", { cls: "og-gp-add", type: "button" });
        (add.appendChild(v("plus", "og-gp-add-ic")),
          add.createSpan({ text: __t("选择条件") }),
          add.appendChild(v("chevronDown", "og-gp-add-chevron")));
        add.addEventListener("click", () => this.openGroupFieldMenu(add));
        return;
      }
      const row = body.createDiv({ cls: "og-gp-row" });
      const field = row.createEl("button", { cls: "og-gp-field", type: "button" });
      (field.appendChild(v(B(col.type), "og-gp-ic")),
        field.createSpan({ cls: "og-gp-label", text: col.name }),
        field.createSpan({ cls: "og-gp-caret" }).appendChild(v("chevronDown")));
      field.addEventListener("click", () => this.openGroupFieldMenu(field));
      const sortWrap = row.createDiv({ cls: "og-gp-sort" });
      const asc = sortWrap.createEl("button", {
        cls: "og-gp-sortbtn" + (this.groupSort !== "desc" ? " is-active" : ""),
        type: "button",
        text: "A → Z",
        attr: { "aria-pressed": this.groupSort !== "desc" ? "true" : "false" },
      });
      const desc = sortWrap.createEl("button", {
        cls: "og-gp-sortbtn" + (this.groupSort === "desc" ? " is-active" : ""),
        type: "button",
        text: "Z → A",
        attr: { "aria-pressed": this.groupSort === "desc" ? "true" : "false" },
      });
      asc.addEventListener("click", () => {
        this.groupSort !== "desc" &&
          ((this.groupSort = "asc"),
          this.persistViewState(),
          this.renderGroupPanel(),
          this.renderTable(),
          this.renderFooter());
      });
      desc.addEventListener("click", () => {
        this.groupSort !== "desc" &&
          ((this.groupSort = "desc"),
          this.persistViewState(),
          this.renderGroupPanel(),
          this.renderTable(),
          this.renderFooter());
      });
      if (view.type === "table") {
        const rm = row.createEl("button", {
          cls: "og-gp-remove",
          type: "button",
          attr: { "aria-label": __t("取消分组"), title: __t("取消分组") },
        });
        (rm.appendChild(v("x", "og-gp-remove-ic")),
          rm.addEventListener("click", () => {
            (this.setGroupBy(null), this.renderGroupPanel());
          }));
      }
    }
    openGroupFieldMenu(anchor) {
      const rc = anchor.getBoundingClientRect(),
        current = this.effectiveGroupField();
      const entries = this.doc.columns.map((c) => ({
        label: c.name,
        icon: B(c.type),
        checked: c.id === current,
        onSelect: () => {
          (this.setGroupBy(c.id), this.renderGroupPanel());
        },
      }));
      entries.length || entries.push({ label: __t("没有可用字段"), icon: "type", disabled: !0 });
      new oe({ x: Math.round(rc.left), y: Math.round(rc.bottom + 4), anchor, entries });
    }
    toggleSortPanel() {
      this.sortPopEl ? this.closeSortPanel() : this.openSortPanel();
    }
    openSortPanel() {
      if (!this.loadedOnce || this.loadError) return;
      if (this.sortPopEl) return;
      (x(), k(), U(), q(), z(), this.closeFilterPanel(), this.closeGroupPanel());
      const anchor = this.sortBtn;
      if (!anchor) return;
      const el = activeDocument.createElement("div");
      ((el.className = "og-popover og-sortpop"),
        el.setAttribute("role", "dialog"),
        el.setAttribute("aria-label", __t("设置排序条件")),
        (el.tabIndex = -1));
      (activeDocument.body.appendChild(el), (this.sortPopEl = el), (this.sortPopCleanup = []));
      const onDown = (ev) => {
        const t = ev.target;
        if (!isNode(t)) return;
        if (
          el.contains(t) ||
          anchor.contains(t) ||
          (isEl(t) && t.closest(".og-colmenu,.og-cm-submenu"))
        )
          return;
        this.closeSortPanel();
      };
      const onKey = (ev) => {
        if (ev.key === "Escape") {
          if (I || this.filterPopEl || this.groupPopEl) return;
          (ev.preventDefault(), ev.stopPropagation(), this.closeSortPanel());
        }
      };
      const onResize = () => this.closeSortPanel(),
        onBlur = () => this.closeSortPanel();
      (activeDocument.addEventListener("mousedown", onDown, !0),
        activeDocument.addEventListener("keydown", onKey, !0),
        winOf(this.contentEl).addEventListener("resize", onResize),
        winOf(this.contentEl).addEventListener("blur", onBlur));
      this.sortPopCleanup.push(
        () => activeDocument.removeEventListener("mousedown", onDown, !0),
        () => activeDocument.removeEventListener("keydown", onKey, !0),
        () => winOf(this.contentEl).removeEventListener("resize", onResize),
        () => winOf(this.contentEl).removeEventListener("blur", onBlur),
      );
      (this.renderSortPanel(), this.positionSortPanel());
      el.focus({ preventScroll: !0 });
    }
    closeSortPanel() {
      const e = this.sortPopEl;
      if (!e) return;
      for (const t of this.sortPopCleanup || []) t();
      ((this.sortPopCleanup = []), (this.sortPopEl = null), e.remove(), z());
    }
    positionSortPanel() {
      const e = this.sortPopEl,
        a = this.sortBtn;
      if (!e || !a) return;
      const t = a.getBoundingClientRect(),
        n = 8,
        s = e.offsetWidth,
        r = e.offsetHeight;
      let l = Math.min(t.left, winOf(this.contentEl).innerWidth - s - n);
      l = Math.max(n, l);
      let c = t.bottom + 8;
      (c + r > winOf(this.contentEl).innerHeight - n && (c = Math.max(n, t.top - r - 8)),
        (e.style.left = `${Math.round(l)}px`),
        (e.style.top = `${Math.round(c)}px`));
    }
    applySortChange(e) {
      (this.persistViewState(),
        e && this.renderSortPanel(),
        this.renderTable(),
        this.renderFooter(),
        this.renderToolbarState());
    }
    renderSortPanel() {
      const el = this.sortPopEl;
      if (!el) return;
      el.empty();
      const head = el.createDiv({ cls: "og-gp-head" });
      head.createDiv({ cls: "og-gp-title", text: __t("设置排序条件") });
      const body = el.createDiv({ cls: "og-gp-body" });
      if (this.doc.columns.length === 0) {
        body.createDiv({ cls: "og-gp-empty", text: __t("先添加字段，再设置排序条件。") });
        return;
      }
      this.sorts = this.sorts.filter((s) => this.doc.columns.some((c) => c.id === s.columnId));
      if (this.sorts.length === 0) {
        body.createDiv({ cls: "og-gp-empty", text: __t("还没有排序条件") });
        const add = body.createEl("button", { cls: "og-gp-add", type: "button" });
        (add.appendChild(v("plus", "og-gp-add-ic")),
          add.createSpan({ text: __t("选择条件") }),
          add.appendChild(v("chevronDown", "og-gp-add-chevron")));
        add.addEventListener("click", () => this.openSortFieldMenu(add, null));
        return;
      }
      for (let idx = 0; idx < this.sorts.length; idx++) {
        const sort = this.sorts[idx],
          col = this.doc.columns.find((c) => c.id === sort.columnId);
        if (!col) continue;
        const row = body.createDiv({ cls: "og-gp-row" });
        row.createSpan({ cls: "og-gp-prio", text: String(idx + 1), title: __t("优先级") });
        const field = row.createEl("button", { cls: "og-gp-field", type: "button" });
        (field.appendChild(v(B(col.type), "og-gp-ic")),
          field.createSpan({ cls: "og-gp-label", text: col.name }),
          field.createSpan({ cls: "og-gp-caret" }).appendChild(v("chevronDown")));
        field.addEventListener("click", () => this.openSortFieldMenu(field, idx));
        const dir = sort.dir === "desc" ? "desc" : "asc",
          sortWrap = row.createDiv({ cls: "og-gp-sort" });
        const asc = sortWrap.createEl("button", {
          cls: "og-gp-sortbtn" + (dir === "asc" ? " is-active" : ""),
          type: "button",
          text: __t("升序"),
          attr: { "aria-pressed": dir === "asc" ? "true" : "false" },
        });
        const desc = sortWrap.createEl("button", {
          cls: "og-gp-sortbtn" + (dir === "desc" ? " is-active" : ""),
          type: "button",
          text: __t("降序"),
          attr: { "aria-pressed": dir === "desc" ? "true" : "false" },
        });
        asc.addEventListener("click", () => {
          dir !== "asc" && ((this.sorts[idx] = { columnId: col.id, dir: "asc" }), this.applySortChange(!0));
        });
        desc.addEventListener("click", () => {
          dir !== "desc" &&
            ((this.sorts[idx] = { columnId: col.id, dir: "desc" }), this.applySortChange(!0));
        });
        const up = row.createEl("button", {
          cls: "og-gp-move",
          type: "button",
          disabled: idx === 0,
          attr: { "aria-label": __t("提高优先级"), title: __t("提高优先级") },
        });
        up.appendChild(v("chevronUp", "og-gp-move-ic"));
        up.addEventListener("click", () => {
          if (idx === 0) return;
          const t = this.sorts.slice();
          [t[idx - 1], t[idx]] = [t[idx], t[idx - 1]];
          ((this.sorts = t), this.applySortChange(!0));
        });
        const down = row.createEl("button", {
          cls: "og-gp-move",
          type: "button",
          disabled: idx === this.sorts.length - 1,
          attr: { "aria-label": __t("降低优先级"), title: __t("降低优先级") },
        });
        down.appendChild(v("chevronDown", "og-gp-move-ic"));
        down.addEventListener("click", () => {
          if (idx === this.sorts.length - 1) return;
          const t = this.sorts.slice();
          [t[idx + 1], t[idx]] = [t[idx], t[idx + 1]];
          ((this.sorts = t), this.applySortChange(!0));
        });
        const rm = row.createEl("button", {
          cls: "og-gp-remove",
          type: "button",
          attr: { "aria-label": __t("移除此排序条件"), title: __t("移除") },
        });
        (rm.appendChild(v("x", "og-gp-remove-ic")),
          rm.addEventListener("click", () => {
            (this.sorts.splice(idx, 1), this.applySortChange(!0));
          }));
      }
      const actions = body.createDiv({ cls: "og-fp-actions" });
      const addBtn = actions.createEl("button", { cls: "og-fp-add", type: "button" });
      (addBtn.appendChild(v("plus", "og-fp-add-ic")),
        addBtn.createSpan({ text: __t("添加排序条件") }),
        addBtn.addEventListener("click", () => this.openSortFieldMenu(addBtn, null)));
      const clear = actions.createEl("button", {
        cls: "og-fp-clear",
        type: "button",
        text: __t("清除排序"),
      });
      clear.addEventListener("click", () => {
        ((this.sorts = []), this.applySortChange(!0));
      });
    }
    openSortFieldMenu(anchor, idx) {
      const rc = anchor.getBoundingClientRect(),
        current = idx == null ? null : this.sorts[idx]?.columnId;
      const entries = this.doc.columns.map((c) => {
        const exists = this.sorts.some((s) => s.columnId === c.id);
        return {
          label: c.name,
          icon: B(c.type),
          checked: c.id === current,
          disabled: exists && idx == null,
          onSelect: () => {
            if (idx == null) this.sorts.push({ columnId: c.id, dir: "asc" });
            else if (current !== c.id) {
              let old = this.sorts[idx];
              let t = this.sorts.filter((s, k) => k === idx || s.columnId !== c.id);
              let at = t.indexOf(old);
              t[at] = { columnId: c.id, dir: old?.dir ?? "asc" };
              this.sorts = t;
            }
            this.applySortChange(!0);
          },
        };
      });
      entries.length || entries.push({ label: __t("没有可用字段"), icon: "type", disabled: !0 });
      new oe({ x: Math.round(rc.left), y: Math.round(rc.bottom + 4), anchor, entries });
    }
    currentQueryState() {
      return {
        query: this.query,
        filterGroup: this.filterGroup,
        sorts: this.sorts,
      };
    }
    renderFooter() {
      if (!this.footerEl) return;
      let e = this.doc.rows.length,
        t = this.currentView(),
        n = t.type === "table" ? this.computeGroups() : null,
        s = _(this.doc, this.currentQueryState()).length,
        r = n ? this.displayedOrder().length : s,
        a = [
          s !== e || r !== s || this.query.trim() !== "" || filterFlat(this.filterGroup).length > 0
            ? CURRENT_LANG === "en"
              ? `${e} rows total · ${r} shown`
              : `\u5171 ${e} \u884C \xB7 \u663E\u793A ${r} \u884C`
            : CURRENT_LANG === "en"
              ? `${e} rows`
              : `\u5171 ${e} \u884C`,
        ];
      if (n)
        a.push(
          CURRENT_LANG === "en"
            ? `${n.groups.length} groups`
            : `${n.groups.length} \u4E2A\u5206\u7EC4`,
        );
      else if (t.type === "kanban") {
        let d = this.kanbanGroupColumn(t);
        d &&
          a.push(
            CURRENT_LANG === "en"
              ? `Board grouping · ${d.name}`
              : `\u770B\u677F\u5206\u7EC4 \xB7 ${d.name}`,
          );
      } else if (t.type === "calendar") {
        let d = this.calendarDateColumn(t);
        d &&
          a.push(
            CURRENT_LANG === "en"
              ? `Calendar field · ${d.name}`
              : `\u65E5\u5386\u5B57\u6BB5 \xB7 ${d.name}`,
          );
      }
      let c = this.doc.columns.length;
      (a.push(CURRENT_LANG === "en" ? `${c} fields` : `${c} \u4E2A\u5B57\u6BB5`),
        (this.dirty || this.saveTimer) && a.push(__t("\u4FDD\u5B58\u4E2D\u2026")),
        this.statusEl?.setText(a.join(" \xB7 ")));
    }
    collapseKey(e, t) {
      return `${e}|${t}`;
    }
    computeGroups() {
      if (!this.groupBy) return null;
      let e = this.doc.columns.find((n) => n.id === this.groupBy);
      if (!e) return ((this.groupBy = null), null);
      let t = _(this.doc, this.currentQueryState()),
        s = Ae(this.doc, t, e.id);
      if (this.groupSort === "desc") {
        s = s
          .filter((a) => a.key !== R)
          .reverse()
          .concat(s.filter((a) => a.key === R));
      }
      return { col: e, groups: s };
    }
    displayedOrder() {
      let e = this.computeGroups(),
        t = [];
      if (!e) t = _(this.doc, this.currentQueryState());
      else
        for (let n of e.groups)
          this.collapsedGroups.has(this.collapseKey(e.col.id, n.key)) || t.push(...n.rows);
      if (this.currentView().type === "table")
        return collectRowEntries(t, this.collapsedRows, 0).entries.map((x) => x.row);
      return t;
    }
    toggleRowCollapsed(id) {
      const row = this.doc.rows.find((r) => r.id === id);
      if (!row) return;
      const hasChildren = this.doc.rows.some((r) => r.parentId === id);
      if (!hasChildren) return;
      if (this.collapsedRows.has(id)) this.collapsedRows.delete(id);
      else this.collapsedRows.add(id);
      (this.persistViewState(), this.renderTable(), this.renderFooter());
    }
    expandRowAncestors(id) {
      let changed = !1;
      let row = this.doc.rows.find((r) => r.id === id);
      const seen = new Set();
      while (row && row.parentId && !seen.has(row.id)) {
        seen.add(row.id);
        if (this.collapsedRows.delete(row.parentId)) changed = !0;
        row = this.doc.rows.find((r) => r.id === row.parentId);
      }
      if (changed) this.persistViewState();
    }
    focusRowFirstCell(rowId) {
      window.setTimeout(() => {
        const t = this.firstVisibleColumn();
        if (!t) return;
        const n = this.gridWrapEl?.querySelector(
          `.og-cell[data-row-id="${F(rowId)}"][data-col-id="${F(t.id)}"]`,
        );
        n && (n.scrollIntoView({ block: "nearest" }), this.focusCell(rowId, t.id));
      }, 0);
    }
    addChildRow(parentId, options = {}) {
      if (!this.doc.rows.some((r) => r.id === parentId)) return null;
      this.blurPendingEditor();
      const res = insertChildRow(this.doc, parentId);
      if (!res) return null;
      this.collapsedRows.delete(parentId);
      this.expandGroupForRow(res.doc, res.row.id);
      this.commit(res.doc, `child:${parentId}`);
      if (options.openDrawer) this.openRowDrawer(res.row.id);
      else this.focusRowFirstCell(res.row.id);
      return res.row;
    }
    toggleGroupCollapsed(e, t) {
      let n = this.collapseKey(e, t);
      (this.collapsedGroups.has(n) ? this.collapsedGroups.delete(n) : this.collapsedGroups.add(n),
        this.persistViewState(),
        this.renderTable(),
        this.renderFooter());
    }
    setGroupBy(e) {
      (this.groupBy !== e && (this.collapsedGroups = new Set()),
        (this.groupBy = e),
        this.persistViewState(),
        (this.editing = null),
        x(),
        this.renderToolbarState(),
        this.renderTable(),
        this.renderFooter());
    }
    expandGroupForRow(e, t) {
      if (!this.groupBy) return;
      let n = e.columns.find((r) => r.id === this.groupBy);
      if (!n) return;
      let s = _(e, this.currentQueryState());
      let changed = !1;
      for (let r of Ae(e, s, n.id))
        if (r.rows.some((l) => l.id === t)) {
          let k = this.collapseKey(n.id, r.key);
          this.collapsedGroups.has(k) && ((this.collapsedGroups.delete(k), (changed = !0)), this.persistViewState());
          break;
        }
    }
    updateHeaderCheckbox() {
      let e = this.checkAllEl,
        t = this.displayedRowIds.length,
        n = this.displayedRowIds.reduce((r, l) => r + (this.selectedRows.has(l) ? 1 : 0), 0);
      e &&
        ((e.disabled = t === 0),
        (e.checked = t > 0 && n === t),
        (e.indeterminate = n > 0 && n < t));
      let sc = this.selCheckEl;
      sc &&
        ((sc.disabled = t === 0),
        (sc.checked = t > 0 && n === t),
        (sc.indeterminate = n > 0 && n < t));
      let s = this.cornerEl;
      s && (s.classList.toggle("has-rows", t > 0), s.classList.toggle("has-selection", n > 0));
    }
    applySelectionToDom() {
      let e = this.gridWrapEl;
      e &&
        e.querySelectorAll("tr.og-row").forEach((t) => {
          let n = t,
            s = n.dataset.rowId ?? "",
            r = this.selectedRows.has(s);
          n.classList.toggle("is-selected", r);
          let l = n.querySelector("input.og-row-check");
          l && (l.checked = r);
        });
    }
    setRowSelected(e, t, n = !1) {
      let s = this.displayedRowIds,
        r = s.indexOf(e),
        l = this.lastCheckedRowId ? s.indexOf(this.lastCheckedRowId) : -1;
      if (n && r >= 0 && l >= 0 && l !== r) {
        let [a, c] = l < r ? [l, r] : [r, l];
        for (let d = a; d <= c; d++)
          t ? this.selectedRows.add(s[d]) : this.selectedRows.delete(s[d]);
      } else
        (t ? this.selectedRows.add(e) : this.selectedRows.delete(e), (this.lastCheckedRowId = e));
      (this.applySelectionToDom(), this.updateHeaderCheckbox(), this.renderSelectionBar());
    }
    toggleSelectAll(e) {
      for (let t of this.displayedRowIds)
        e ? this.selectedRows.add(t) : this.selectedRows.delete(t);
      ((this.lastCheckedRowId = null),
        this.applySelectionToDom(),
        this.updateHeaderCheckbox(),
        this.renderSelectionBar());
    }
    clearSelection() {
      this.selectedRows.size !== 0 &&
        (this.selectedRows.clear(),
        (this.lastCheckedRowId = null),
        this.applySelectionToDom(),
        this.updateHeaderCheckbox(),
        this.renderSelectionBar());
    }
    renderSelectionBar() {
      let e = this.selHeaderEl;
      if (!e) return;
      let t = this.selectedRows.size;
      (e.empty(), e.toggleClass("is-visible", t > 0), (this.selCheckEl = null));
      if (t === 0) return;
      let total = this.displayedRowIds.length,
        sel = this.displayedRowIds.reduce((r, l) => r + (this.selectedRows.has(l) ? 1 : 0), 0);
      let ck = activeDocument.createElement("input");
      ((ck.type = "checkbox"),
        (ck.className = "og-checkbox og-sel-check"),
        (ck.disabled = total === 0),
        (ck.checked = total > 0 && sel === total),
        (ck.indeterminate = sel > 0 && sel < total),
        ck.setAttribute("aria-label", __t("全选或取消全选已显示行")));
      (ck.addEventListener("change", () => this.toggleSelectAll(ck.checked)),
        (this.selCheckEl = ck),
        e.appendChild(ck));
      (e.appendChild(v("listChecks", "og-selbar-ic")),
        e.createSpan({
          cls: "og-sel-count",
          text: CURRENT_LANG === "en" ? `${t} selected` : `已选 ${t} 行`,
        }),
        e.createSpan({ cls: "og-selbar-tip", text: __t("按住 Shift 可连选一段") }),
        e.createDiv({ cls: "og-selbar-spacer" }));
      let n = e.createEl("button", {
        cls: "og-selbar-btn is-danger",
        type: "button",
        attr: { "aria-label": __t("删除所选行") },
      });
      (n.appendChild(v("trash")),
        n.createSpan({ text: __t("删除所选") }),
        n.addEventListener("click", () => this.deleteSelectedRows()));
      let s = e.createEl("button", {
        cls: "og-selbar-btn",
        type: "button",
        attr: { "aria-label": __t("清空选择") },
      });
      (s.appendChild(v("x")),
        s.createSpan({ text: __t("清空选择") }),
        s.addEventListener("click", () => this.clearSelection()));
    }
    deleteSelectedRows() {
      let e = Array.from(this.selectedRows);
      e.length !== 0 &&
        (x(),
        (this.editing = null),
        this.selectedRows.clear(),
        this.clearCellSelection(),
        this.commit(Dt(this.doc, e)),
        new E.Notice(
          CURRENT_LANG === "en"
            ? `Deleted ${e.length} rows (undoable)`
            : `\u5DF2\u5220\u9664 ${e.length} \u884C\uFF08\u53EF\u64A4\u9500\uFF09`,
          2e3,
        ));
    }
    renderTable() {
      closeImagePopover();
      let e = this.gridWrapEl;
      if (!e) return;
      let n = e.scrollTop,
        s = e.scrollLeft;
      we && we.renderList();
      (this.expandedRowId &&
        !this.doc.rows.some((t) => t.id === this.expandedRowId) &&
        this.closeRowDrawer(!0),
        this.applyViewPreferences(),
        this.pruneHiddenColumns());
      let t = this.currentView();
      if (
        (e.classList.toggle("is-kanban-view", t.type === "kanban"),
        e.classList.toggle("is-gallery-view", t.type === "gallery"),
        e.classList.toggle("is-calendar-view", t.type === "calendar"),
        t.type !== "table")
      ) {
        (this.endColumnDrag(),
          this.endRowDrag(),
          x(),
          k(),
          (this.colGroupEl = null),
          (this.checkAllEl = null),
          (this.selHeaderEl = null),
          (this.selCheckEl = null),
          (this.cornerEl = null),
          (this.displayedRowIds = []),
          this.selectedRows.clear(),
          (this.lastCheckedRowId = null),
          (this.editing = null),
          (this.focused = null),
          this.renderSelectionBar(),
          t.type === "kanban"
            ? this.renderKanbanView(e, t)
            : t.type === "calendar"
              ? this.renderCalendarView(e, t)
              : this.renderGalleryView(e, t));
        ((e.scrollTop = n), (e.scrollLeft = s));
        return;
      }
      e.empty();
      let r = this.visibleColumns(),
        l = this.computeGroups(),
        a = l ? l.groups.flatMap((y) => y.rows) : _(this.doc, this.currentQueryState()),
        plans = [];
      let rootCounter = 0;
      if (l) {
        for (const grp of l.groups) {
          const collapsed = this.collapsedGroups.has(this.collapseKey(l.col.id, grp.key));
          let entries = [];
          if (!collapsed) {
            const res = collectRowEntries(grp.rows, this.collapsedRows, rootCounter);
            rootCounter = res.nextRoot;
            entries = res.entries;
          }
          plans.push({ grp, collapsed, entries });
        }
      } else {
        const res = collectRowEntries(a, this.collapsedRows, 0);
        plans.push({ entries: res.entries });
      }
      let c = plans.flatMap((plan) => plan.entries.map((entry) => entry.row)),
        d = new Set(c.map((y) => y.id));
      (this.selectedRows.forEach((y) => {
        d.has(y) || this.selectedRows.delete(y);
      }),
        this.lastCheckedRowId && !d.has(this.lastCheckedRowId) && (this.lastCheckedRowId = null),
        (this.displayedRowIds = c.map((y) => y.id)));
      let u = activeDocument.createElement("table");
      u.className = "og-table";
      let h = ot + lt + r.reduce((y, L) => y + L.width, 0);
      ((u.style.width = `${h}px`), r.length === 0 && u.classList.add("is-empty"));
      let p = activeDocument.createElement("colgroup");
      p.appendChild(at(ot));
      for (let y of r) p.appendChild(at(y.width));
      (p.appendChild(at(lt)), u.appendChild(p), (this.colGroupEl = p));
      let m = activeDocument.createElement("thead"),
        g = activeDocument.createElement("tr"),
        f = activeDocument.createElement("th");
      ((f.className = "og-th og-th-index"), (f.textContent = ""));
      let b = activeDocument.createElement("button");
      ((b.className = "og-icon-btn og-th-add"),
        (b.type = "button"),
        b.appendChild(v("plus")),
        b.setAttribute("aria-label", __t("\u6DFB\u52A0\u884C")),
        b.addEventListener("click", () => this.onAddRow()),
        f.appendChild(b));
      let C = activeDocument.createElement("input");
      ((C.type = "checkbox"),
        (C.className = "og-checkbox og-check-all"),
        C.setAttribute("aria-label", __t("\u5168\u9009\u884C")),
        C.addEventListener("click", (y) => y.stopPropagation()),
        C.addEventListener("change", () => this.toggleSelectAll(C.checked)),
        f.appendChild(C),
        (this.checkAllEl = C),
        (this.cornerEl = f),
        g.appendChild(f));
      for (let y of r) g.appendChild(this.buildHeaderCell(y));
      let T = activeDocument.createElement("th");
      T.className = "og-th og-th-actions";
      let w = activeDocument.createElement("button");
      ((w.className = "og-icon-btn og-th-add og-th-add-col"),
        (w.type = "button"),
        w.appendChild(v("plus")),
        w.setAttribute("aria-label", __t("\u6DFB\u52A0\u5B57\u6BB5")),
        w.addEventListener("click", () => this.onAddColumn()),
        T.appendChild(w),
        g.appendChild(T),
        m.appendChild(g),
        u.appendChild(m));
      let G = activeDocument.createElement("tbody");
      if (a.length === 0) {
        let y = activeDocument.createElement("tr"),
          L = activeDocument.createElement("td");
        ((L.colSpan = r.length + 2), (L.className = "og-empty-cell"));
        let le = activeDocument.createElement("div");
        le.className = "og-empty-box";
        let We = activeDocument.createElement("div");
        ((We.className = "og-empty-art"),
          We.appendChild(
            v(r.length === 0 ? "table" : this.doc.rows.length === 0 ? "inbox" : "search"),
          ),
          le.appendChild(We));
        let ae = activeDocument.createElement("div");
        ae.className = "og-empty-title";
        let ce = activeDocument.createElement("div");
        ((ce.className = "og-empty-sub"),
          r.length === 0
            ? ((ae.textContent = __t("\u8FD8\u6CA1\u6709\u5B57\u6BB5")),
              (ce.textContent = __t(
                "\u70B9\u53F3\u4E0A\u89D2\u7684 + \u6DFB\u52A0\u7B2C\u4E00\u4E2A\u5B57\u6BB5\uFF1A\u6587\u672C\u3001\u6570\u5B57\u3001\u65E5\u671F\u3001\u5355\u9009\u3001\u591A\u9009\u90FD\u53EF\u4EE5\u3002",
              )))
            : this.doc.rows.length === 0
              ? ((ae.textContent = __t("\u8868\u683C\u8FD8\u662F\u7A7A\u7684")),
                (ce.textContent = __t(
                  "\u70B9\u5DE6\u4E0A\u89D2\u7684 + \u6216\u5DE5\u5177\u680F\u300C\u6DFB\u52A0\u884C\u300D\u5F00\u59CB\u8BB0\u5F55\u7B2C\u4E00\u6761\u3002",
                )))
              : ((ae.textContent = __t("\u6CA1\u6709\u5339\u914D\u7684\u884C")),
                (ce.textContent = __t(
                  "\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u548C\u7B5B\u9009\u6761\u4EF6\u3002",
                ))),
          le.appendChild(ae),
          le.appendChild(ce),
          L.appendChild(le),
          y.appendChild(L),
          G.appendChild(y));
      }
      if (l) {
        for (const plan of plans) {
          G.appendChild(this.buildGroupHeaderRow(l.col, plan.grp, r));
          if (!plan.collapsed) {
            for (const entry of plan.entries)
              G.appendChild(this.buildDataRow(entry.row, entry.label, r, entry));
            G.appendChild(this.buildGroupAddRow(l.col, plan.grp, r));
          }
        }
      } else
        for (const entry of plans[0].entries)
          G.appendChild(this.buildDataRow(entry.row, entry.label, r, entry));
      let Y = activeDocument.createElement("tr");
      Y.className = "og-add-row";
      let Ce = activeDocument.createElement("td");
      ((Ce.className = "og-add-cell"), (Ce.colSpan = r.length + 2));
      let J = activeDocument.createElement("button");
      ((J.type = "button"), (J.className = "og-add-row-btn"));
      let addInner = activeDocument.createElement("span");
      addInner.className = "og-add-row-inner";
      addInner.appendChild(v("plus", "og-add-row-ic"));
      let ut = activeDocument.createElement("span");
      if (
        ((ut.textContent =
          r.length === 0
            ? __t("\u5148\u6DFB\u52A0\u5B57\u6BB5\uFF0C\u518D\u6DFB\u52A0\u884C")
            : __t("\u6DFB\u52A0\u884C")),
        addInner.appendChild(ut),
        J.appendChild(addInner),
        J.addEventListener("click", () => this.onAddRow()),
        Ce.appendChild(J),
        Y.appendChild(Ce),
        l && l.groups.length > 0 ? u.appendChild(G) : (G.appendChild(Y), u.appendChild(G)),
        Object.keys(this.summaries).length > 0 &&
          r.length > 0 &&
          a.length > 0 &&
          (() => {
            const tf = activeDocument.createElement("tfoot");
            ((tf.className = "og-sum-foot"),
              tf.appendChild(this.buildSummaryRow(r, a)),
              u.appendChild(tf));
          })(),
        (this.selHeaderEl = activeDocument.createElement("div")),
        (this.selHeaderEl.className = "og-sel-header"),
        e.appendChild(this.selHeaderEl),
        e.appendChild(u),
        (e.scrollTop = n),
        (e.scrollLeft = s),
        this.updateHeaderCheckbox(),
        this.renderSelectionBar(),
        this.editing)
      ) {
        let y = `.og-cell-input[data-row-id="${F(this.editing.rowId)}"][data-col-id="${F(this.editing.colId)}"]`,
          L = e.querySelector(y);
        L ? (L.focus(), L.dataset.selectOnFocus === "1" && L.select()) : (this.editing = null);
      }
    }
    buildSummaryRow(cols, rows) {
      const tr = activeDocument.createElement("tr");
      tr.className = "og-sum-row";
      const idxTd = activeDocument.createElement("td");
      ((idxTd.className = "og-td og-td-index og-sum-index"),
        (idxTd.textContent = __t("汇总")),
        tr.appendChild(idxTd));
      for (const col of cols) {
        const td = activeDocument.createElement("td");
        ((td.className =
          "og-td og-sum-cell" +
          (col.type === "number" ||
          col.type === "progress" ||
          col.type === "autoNumber" ||
          col.type === "formula"
            ? " is-num"
            : "")),
          (td.dataset.colId = col.id));
        const key = this.summaries[col.id],
          val = key ? summarizeColumn(col, rows, key, cols) : "",
          btn = activeDocument.createElement("button");
        ((btn.type = "button"),
          (btn.className = "og-sum-btn" + (key ? " is-set" : "")),
          (btn.textContent = key ? val || "—" : "＋"),
          (btn.title = key
            ? `${summaryLabel(col, key)} · ${__t("点击修改")}`
            : __t("设置列汇总")),
          btn.setAttribute(
            "aria-label",
            key ? `${summaryLabel(col, key)}: ${val || "—"}` : __t("设置列汇总"),
          ),
          btn.addEventListener("click", (ev) => {
            (ev.stopPropagation(), this.openSummaryMenu(btn, col.id));
          }),
          td.appendChild(btn),
          tr.appendChild(td));
      }
      const tail = activeDocument.createElement("td");
      ((tail.className = "og-td og-td-actions"), tr.appendChild(tail));
      return tr;
    }
    openSummaryMenu(anchor, colId) {
      const col = this.doc.columns.find((c) => c.id === colId);
      if (!col) return;
      const rc = anchor.getBoundingClientRect(),
        cur = this.summaries[colId] ?? "none",
        entries = summarizeOptions(col).map((o) =>
          o.separator
            ? o
            : {
                label: o.label,
                icon: o.key === "none" ? "x" : "calculator",
                checked: cur === o.key,
                onSelect: () => {
                  if (o.key === "none") delete this.summaries[colId];
                  else this.summaries[colId] = o.key;
                  (this.persistViewState(),
                    this.renderTable(),
                    this.renderToolbarState(),
                    this.renderFooter());
                },
              },
        );
      new oe({ x: Math.round(rc.left), y: Math.round(rc.bottom + 4), anchor, entries });
    }
    renderViewEmpty(e, t, n, s, r) {
      e.empty();
      let l = e.createDiv({ cls: "og-view-empty" });
      (l.createDiv({ cls: "og-view-empty-art" }).appendChild(v(t)),
        l.createDiv({ cls: "og-view-empty-title", text: n }),
        l.createDiv({ cls: "og-view-empty-sub", text: s }),
        r &&
          l
            .createEl("button", { cls: "og-btn", type: "button", text: r.label })
            .addEventListener("click", (d) => r.onClick(d)));
    }
    renderCalendarView(container, view) {
      container.empty();
      const cols = this.visibleColumns();
      if (cols.length === 0) {
        this.renderViewEmpty(
          container,
          "calendar",
          __t("还没有字段"),
          __t("先在「字段管理」里添加字段，日历就能按日期字段铺排记录。"),
          { label: __t("添加字段"), onClick: () => this.onAddColumn() },
        );
        return;
      }
      const dateCol = this.calendarDateColumn(view, cols);
      if (!dateCol) {
        this.renderViewEmpty(
          container,
          "calendar",
          __t("日历视图需要日期字段"),
          __t("添加一个「日期」字段，或在视图菜单的「日期字段」里选择。"),
          { label: __t("添加字段"), onClick: () => this.onAddColumn() },
        );
        return;
      }
      const titleCol = this.calendarTitleColumn(view, cols, dateCol);
      const rows = _(this.doc, this.currentQueryState());
      if (rows.length === 0) {
        if (this.doc.rows.length === 0)
          this.renderViewEmpty(
            container,
            "calendar",
            __t("还没有记录"),
            __t("点工具栏「添加行」开始记录第一条。"),
            { label: __t("添加行"), onClick: () => this.onAddRow() },
          );
        else
          this.renderViewEmpty(
            container,
            "search",
            __t("没有匹配的记录"),
            __t("换个关键词，或清空搜索和筛选条件。"),
          );
        return;
      }
      if (!this.calendarCursor) {
        const now = He();
        this.calendarCursor = { y: now.y, m: now.m };
      }
      const curY = this.calendarCursor.y,
        curM = this.calendarCursor.m;
      const today = He(),
        todayIso = re(today.y, today.m, today.d);
      const byDate = new Map();
      let undated = 0;
      for (const row of rows) {
        const raw = row.cells[dateCol.id];
        const parsed = typeof raw === "string" ? it(raw.trim().slice(0, 10)) : null;
        if (!parsed) {
          undated += 1;
          continue;
        }
        const key = re(parsed.y, parsed.m, parsed.d);
        if (!byDate.has(key)) byDate.set(key, []);
        byDate.get(key).push(row);
      }
      const root = container.createDiv({ cls: "og-calendar" });
      const head = root.createDiv({ cls: "og-cal-head" });
      head.createDiv({
        cls: "og-cal-title",
        text: CURRENT_LANG === "en" ? `${curY}-${curM}` : `${curY}年${curM}月`,
      });
      const nav = head.createDiv({ cls: "og-cal-nav" });
      const makeNav = (label, icon, delta) => {
        const btn = nav.createEl("button", {
          cls: "og-cal-navbtn",
          type: "button",
          attr: { "aria-label": label, title: label },
        });
        btn.appendChild(v(icon));
        btn.addEventListener("click", () => {
          const next = ge(this.calendarCursor.y, this.calendarCursor.m, delta);
          this.calendarCursor = { y: next.y, m: next.m };
          (this.renderTable(), this.renderFooter());
        });
      };
      makeNav(__t("上个月"), "chevronLeft", -1);
      const todayBtn = nav.createEl("button", {
        cls: "og-cal-today",
        type: "button",
        text: __t("今天"),
      });
      todayBtn.addEventListener("click", () => {
        const now = He();
        this.calendarCursor = { y: now.y, m: now.m };
        (this.renderTable(), this.renderFooter());
      });
      makeNav(__t("下个月"), "chevronRight", 1);
      const week = root.createDiv({ cls: "og-cal-week" });
      for (const label of Vt()) week.createEl("span", { cls: "og-cal-weekday", text: label });
      const grid = root.createDiv({ cls: "og-cal-grid" });
      for (const day of It(curY, curM)) {
        const cell = grid.createDiv({ cls: "og-cal-cell" });
        if (!day.inMonth) cell.classList.add("is-out");
        if (day.iso === todayIso) cell.classList.add("is-today");
        cell.addEventListener("dragover", (ev) => {
          if (!this.dragCalendarRowId && !(ev.dataTransfer && Array.from(ev.dataTransfer.types || []).includes("text/plain"))) return;
          ev.preventDefault();
          if (ev.dataTransfer) ev.dataTransfer.dropEffect = "move";
          cell.classList.add("is-drop-target");
        });
        cell.addEventListener("dragleave", (ev) => {
          if (!cell.contains(ev.relatedTarget)) cell.classList.remove("is-drop-target");
        });
        cell.addEventListener("drop", (ev) => {
          ev.preventDefault();
          cell.classList.remove("is-drop-target");
          const rid = this.dragCalendarRowId || (ev.dataTransfer && ev.dataTransfer.getData("text/plain"));
          this.dragCalendarRowId = null;
          if (!rid) return;
          const row = this.doc.rows.find((r) => r.id === rid);
          if (!row || row.cells[dateCol.id] === day.iso) return;
          this.commit(S(this.doc, rid, dateCol.id, day.iso));
          new E.Notice(
            CURRENT_LANG === "en" ? `Moved to ${day.iso}` : `已改期到 ${day.iso}`,
            1800,
          );
        });
        const dayHead = cell.createDiv({ cls: "og-cal-day" });
        const num = dayHead.createEl("span", { cls: "og-cal-daynum", text: String(day.day) });
        if (day.iso === todayIso) num.classList.add("is-today");
        const addBtn = dayHead.createEl("button", {
          cls: "og-cal-add",
          type: "button",
          attr: {
            "aria-label":
              CURRENT_LANG === "en" ? `Add a row on ${day.iso}` : `在 ${day.iso} 添加一行`,
            title: __t("在这一天添加一行"),
          },
        });
        addBtn.appendChild(v("plus"));
        addBtn.addEventListener("click", (ev) => {
          (ev.stopPropagation(), this.addRowWithDate(dateCol.id, day.iso));
        });
        const items = cell.createDiv({ cls: "og-cal-items" });
        const dayRows = byDate.get(day.iso) || [];
        for (const row of dayRows) {
          const chip = items.createDiv({ cls: "og-cal-chip" });
          chip.dataset.rowId = row.id;
          chip.setAttribute("draggable", "true");
          chip.addEventListener("dragstart", (ev) => {
            this.dragCalendarRowId = row.id;
            if (ev.dataTransfer) {
              ev.dataTransfer.effectAllowed = "move";
              ev.dataTransfer.setData("text/plain", row.id);
            }
            chip.classList.add("is-dragging");
          });
          chip.addEventListener("dragend", () => {
            this.dragCalendarRowId = null;
            chip.classList.remove("is-dragging");
            root.querySelectorAll(".og-cal-cell.is-drop-target").forEach((el) => el.classList.remove("is-drop-target"));
          });
          const title = titleCol ? W(titleCol, row.cells[titleCol.id]).trim() : "";
          chip.createSpan({ cls: "og-cal-chip-dot" });
          chip.createSpan({ cls: "og-cal-chip-text", text: title || __t("未命名") });
          chip.setAttribute("title", title || __t("未命名"));
          chip.addEventListener("click", (ev) => {
            (ev.stopPropagation(), x(), k(), this.openRowDrawer(row.id));
          });
          chip.addEventListener("contextmenu", (ev) => {
            (ev.preventDefault(), x(), k(), this.openRowMenu(ev, row.id));
          });
        }
      }
      if (undated > 0) {
        const note = root.createDiv({ cls: "og-cal-note" });
        note.createSpan({
          text:
            CURRENT_LANG === "en"
              ? `${undated} records have no "${dateCol.name}" date and are hidden from the calendar`
              : `有 ${undated} 条记录未设置「${dateCol.name}」，未显示在日历中`,
        });
      }
    }
    addRowWithDate(colId, iso) {
      const added = me(this.doc);
      const next = S(added.doc, added.row.id, colId, iso);
      this.commit(next);
    }
    renderKanbanView(e, t) {
      e.empty();
      let n = this.visibleColumns();
      if (n.length === 0) {
        this.renderViewEmpty(
          e,
          "kanban",
          __t("\u8FD8\u6CA1\u6709\u5B57\u6BB5"),
          __t(
            "\u5148\u5728\u300C\u5B57\u6BB5\u7BA1\u7406\u300D\u91CC\u6DFB\u52A0\u5B57\u6BB5\uFF0C\u770B\u677F\u5C31\u80FD\u6309\u5355\u9009 / \u591A\u9009\u7B49\u5B57\u6BB5\u5206\u5217\u3002",
          ),
          { label: __t("\u6DFB\u52A0\u5B57\u6BB5"), onClick: () => this.onAddColumn() },
        );
        return;
      }
      let s = this.kanbanGroupColumn(t);
      if (!s) {
        this.renderViewEmpty(
          e,
          "kanban",
          __t("\u770B\u677F\u89C6\u56FE\u9700\u8981\u5206\u7EC4\u5B57\u6BB5"),
          __t(
            "\u6DFB\u52A0\u4E00\u4E2A\u5355\u9009 / \u591A\u9009\u5B57\u6BB5\uFF0C\u6216\u624B\u52A8\u9009\u62E9\u4EFB\u610F\u5B57\u6BB5\u4F5C\u4E3A\u770B\u677F\u5217\u3002",
          ),
          {
            label: __t("\u9009\u62E9\u5206\u7EC4\u5B57\u6BB5"),
            onClick: () => this.openGroupPanel(),
          },
        );
        return;
      }
      let r = _(this.doc, this.currentQueryState());
      if (r.length === 0) {
        this.doc.rows.length === 0
          ? this.renderViewEmpty(
              e,
              "kanban",
              __t("\u8FD8\u6CA1\u6709\u8BB0\u5F55"),
              __t(
                "\u70B9\u5DE5\u5177\u680F\u300C\u6DFB\u52A0\u884C\u300D\u5F00\u59CB\u8BB0\u5F55\u7B2C\u4E00\u6761\u3002",
              ),
              { label: __t("\u6DFB\u52A0\u884C"), onClick: () => this.onAddRow() },
            )
          : this.renderViewEmpty(
              e,
              "search",
              __t("\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55"),
              __t(
                "\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u548C\u7B5B\u9009\u6761\u4EF6\u3002",
              ),
            );
        return;
      }
      let l = Ae(this.doc, r, s.id),
        a = e.createDiv({ cls: "og-kanban" });
      for (let c of l) {
        let d = a.createDiv({ cls: "og-kanban-lane" });
        d.dataset.groupKey = c.key;
        let u = d.createDiv({ cls: "og-kanban-head" });
        if (s.type === "select" || s.type === "multiselect")
          u.appendChild(Ve(c.label, c.color ?? "gray"));
        else {
          let f = activeDocument.createElement("span");
          ((f.className = "og-kanban-label"), (f.textContent = c.label), u.appendChild(f));
        }
        let h = activeDocument.createElement("span");
        ((h.className = "og-kanban-count"),
          (h.textContent = String(c.rows.length)),
          u.appendChild(h),
          d.appendChild(u));
        let p = d.createDiv({ cls: "og-kanban-cards" });
        for (let f of c.rows) p.appendChild(this.buildKanbanCard(f, n, s));
        let m = activeDocument.createElement("button");
        ((m.type = "button"), (m.className = "og-kanban-add"), m.appendChild(v("plus")));
        let g = activeDocument.createElement("span");
        ((g.textContent = __t("\u6DFB\u52A0\u5361\u7247")),
          m.appendChild(g),
          m.addEventListener("click", () => this.addRowToGroup(s, c.key)),
          p.appendChild(m),
          d.appendChild(p),
          a.appendChild(d));
      }
    }
    buildKanbanCard(e, t, n) {
      let s = activeDocument.createElement("div");
      ((s.className = "og-kanban-card"), (s.dataset.rowId = e.id));
      let r =
          t.find((u) => u.id !== n.id && (u.type === "text" || u.type === "link")) ??
          t.find((u) => u.id !== n.id) ??
          null,
        l = r ? W(r, cellValueOf(this.doc.columns, e, r)).trim() : "",
        a = activeDocument.createElement("div");
      ((a.className = l ? "og-card-title" : "og-card-title og-placeholder"),
        (a.textContent = l || __t("\u672A\u547D\u540D")),
        s.appendChild(a));
      let c = t.filter((u) => u.id !== r?.id && u.id !== n.id),
        d = 5;
      for (let u of c.slice(0, d)) {
        let h = activeDocument.createElement("div");
        h.className = "og-card-field";
        let p = activeDocument.createElement("span");
        ((p.className = "og-card-field-label"),
          (p.textContent = u.name),
          h.appendChild(p),
          h.appendChild(this.buildCardValue(u, cellValueOf(this.doc.columns, e, u))),
          s.appendChild(h));
      }
      if (c.length > d) {
        let u = activeDocument.createElement("div");
        ((u.className = "og-card-more"),
          (u.textContent =
            CURRENT_LANG === "en"
              ? `+${c.length - d} fields`
              : `+${c.length - d} \u4E2A\u5B57\u6BB5`),
          s.appendChild(u));
      }
      return (
        s.addEventListener("click", (u) => {
          (x(), k(), this.openRowDrawer(e.id));
        }),
        s.addEventListener("contextmenu", (u) => {
          (u.preventDefault(), x(), k(), this.openRowMenu(u, e.id));
        }),
        s
      );
    }
    buildCardValue(e, t) {
      if (e.type === "select" || e.type === "multiselect") {
        let r = activeDocument.createElement("span");
        r.className = "og-card-pills";
        let l = [];
        e.type === "select" ? typeof t == "string" && (l = [t]) : Array.isArray(t) && (l = t);
        let a = 0;
        for (let c of l) {
          let d = M(e, c);
          if (d && (r.appendChild(Ve(d.name, d.color)), (a += 1), a >= 3)) break;
        }
        if (a === 0) {
          let c = activeDocument.createElement("span");
          ((c.className = "og-placeholder"), (c.textContent = "\u2014"), r.appendChild(c));
        }
        return r;
      }
      if (e.type === "image") {
        let r = activeDocument.createElement("span"),
          info = this.imageInfoForValue(t);
        r.className = "og-card-image-wrap";
        if (info.src) {
          let a = activeDocument.createElement("img");
          ((a.className = "og-card-image-thumb"),
            (a.src = info.src),
            (a.alt = ""),
            (a.loading = "lazy"),
            r.appendChild(a));
        } else if (info.hasValue) {
          let a = activeDocument.createElement("span");
          ((a.className = "og-card-image-missing"),
            (a.title = info.path),
            (a.textContent = __t("图片文件已丢失")),
            r.appendChild(a));
        } else {
          let a = activeDocument.createElement("span");
          ((a.className = "og-placeholder"), (a.textContent = "\u2014"), r.appendChild(a));
        }
        return r;
      }
      if (e.type === "note") {
        let r = activeDocument.createElement("span");
        r.className = "og-card-note";
        if (typeof t == "string" && t.trim()) {
          r.appendChild(v("note", "og-card-note-ic"));
          let l = activeDocument.createElement("span");
          ((l.textContent = this.noteDisplayName(t)), (l.title = t), r.appendChild(l));
        } else {
          let l = activeDocument.createElement("span");
          ((l.className = "og-placeholder"), (l.textContent = "\u2014"), r.appendChild(l));
        }
        return r;
      }
      let n = activeDocument.createElement("span");
      n.className = "og-card-value";
      let s = W(e, t).trim();
      return (
        e.type === "checkbox" && (s = t === !0 ? __t("\u662F") : __t("\u5426")),
        s
          ? (e.type === "link" && n.classList.add("og-card-link"),
            (e.type === "createdTime" || e.type === "lastModifiedTime") &&
              n.classList.add("og-card-muted"),
            (n.textContent = s))
          : (n.classList.add("og-placeholder"), (n.textContent = "\u2014")),
        n
      );
    }
    addRowToGroup(e, t) {
      let n = me(this.doc),
        s = n.doc,
        r = this.groupValueFromKey(e, t);
      (!Te(e.type) && r !== null && r !== void 0 && (s = S(s, n.row.id, e.id, r)), this.commit(s));
    }
    groupValueFromKey(e, t) {
      if (t === R) return null;
      if (t.startsWith("o:")) return t.slice(2);
      if (t.startsWith("m:")) {
        let n = t.slice(2).split(",").filter(Boolean);
        return n.length ? n : null;
      }
      if (t.startsWith("b:")) return t.slice(2) === "true";
      if (t.startsWith("v:")) {
        let n = t.slice(2);
        if (e.type === "number" || e.type === "autoNumber") {
          let s = Number(n);
          return Number.isFinite(s) ? s : null;
        }
        if (e.type === "progress") {
          let s = Number(n.replace(/%$/, ""));
          return Number.isFinite(s) ? $(s) : null;
        }
        return e.type === "checkbox" ? n === __t("\u662F") : n;
      }
      return null;
    }
    noteDisplayName(e) {
      if (typeof e != "string") return "";
      const t = e.trim();
      if (!t) return "";
      const n = (0, E.normalizePath)(t.replace(/^\/+/, ""));
      try {
        const s = this.app.vault.getAbstractFileByPath(n);
        if (s && s.name) return s.name.replace(/\.md$/i, "");
      } catch { /* ignore */ }
      const r = n.split("/").pop() || n;
      return r.replace(/\.md$/i, "");
    }
    openNoteReference(e) {
      if (typeof e != "string" || !e.trim()) return;
      const t = (0, E.normalizePath)(e.trim().replace(/^\/+/, ""));
      let n = null;
      try {
        ((n = this.app.vault.getAbstractFileByPath(t)),
          n || (n = this.app.metadataCache.getFirstLinkpathDest(t, "")));
      } catch { /* ignore */ }
      if (n && typeof n.path == "string") {
        this.app.workspace.getLeaf(false).openFile(n);
        return;
      }
      new E.Notice(__t("找不到引用的笔记"));
    }
    pickNoteReference(e) {
      new NotePicker(this.app, e).open();
    }
    pickNoteForCell(e, t) {
      this.pickNoteReference((n) => {
        const s = S(this.doc, e, t, n);
        s !== this.doc && this.commit(s, `note:${e}:${t}`);
      });
    }
    pickImageFile() {
      return new Promise((resolve) => {
        const input = activeDocument.createElement("input");
        ((input.type = "file"),
          (input.accept = "image/*"),
          (input.hidden = !0),
          activeDocument.body.appendChild(input));
        let done = !1;
        const win = winOf(input);
        const onFocus = () =>
          win.setTimeout(() => {
            if (!done && (!input.files || !input.files.length)) finish(null);
          }, 500);
        const finish = (f) => {
          if (done) return;
          ((done = !0),
            win.removeEventListener("focus", onFocus),
            input.remove(),
            resolve(f || null));
        };
        input.addEventListener("change", () => finish((input.files && input.files[0]) || null));
        input.addEventListener("cancel", () => finish(null));
        win.addEventListener("focus", onFocus, { once: !0 });
        input.click();
      });
    }
    async importImageFileToVault(file) {
      const base = file && file.name ? file.name : "image";
      let t = null;
      try {
        this.app.fileManager?.getAvailablePathForAttachment &&
          (t = await this.app.fileManager.getAvailablePathForAttachment(base));
      } catch { /* ignore */ }
      if (!t) {
        const s = base.lastIndexOf("."),
          r = s > 0 ? base.slice(0, s) : base,
          l = s > 0 ? base.slice(s) : "";
        let a = base,
          c = (0, E.normalizePath)(a),
          d = 1;
        while (this.app.vault.getAbstractFileByPath(c)) {
          ((a = `${r} ${d}${l}`), (c = (0, E.normalizePath)(a)), d++);
        }
        t = c;
      }
      const segs = t.split("/");
      segs.pop();
      let cur = "";
      for (const seg of segs) {
        cur = cur ? `${cur}/${seg}` : seg;
        if (!this.app.vault.getAbstractFileByPath(cur)) {
          try {
            await this.app.vault.createFolder(cur);
          } catch { /* ignore */ }
        }
      }
      const ab = await file.arrayBuffer();
      await this.app.vault.createBinary(t, ab);
      return t;
    }
    async pickAndImportImage() {
      const e = await this.pickImageFile();
      return e ? await this.importImageFileToVault(e) : null;
    }
    openImagePopover(e, t) {
      if (!t || t.type !== "image") return;
      (x(),
        k(),
        U(),
        q(),
        z(),
        this.setFocused(e, t.id),
        ImagePopover.open({ view: this, rowId: e, colId: t.id }));
    }
    imageInfoForValue(e) {
      if (typeof e != "string") return { hasValue: !1, exists: !1, src: null, path: "" };
      let t = e.trim();
      if (!t) return { hasValue: !1, exists: !1, src: null, path: "" };
      if (/^data:image\//i.test(t) || /^app:\/\//i.test(t))
        return { hasValue: !0, exists: !0, src: t, path: t };
      let n = (0, E.normalizePath)(t.replace(/^\/+/, ""));
      let a = null;
      try {
        a = this.app.vault.getAbstractFileByPath(n) || null;
      } catch {
        a = null;
      }
      if (!a) return { hasValue: !0, exists: !1, src: null, path: n };
      try {
        return { hasValue: !0, exists: !0, src: this.app.vault.adapter.getResourcePath(n), path: n };
      } catch {
        return { hasValue: !0, exists: !0, src: null, path: n };
      }
    }
    imageSrcForValue(e) {
      let t = this.imageInfoForValue(e);
      return t.hasValue && t.exists ? t.src : null;
    }
    renderGalleryView(e, t) {
      e.empty();
      let n = this.visibleColumns();
      if (n.length === 0) {
        this.renderViewEmpty(
          e,
          "gallery",
          __t("\u8FD8\u6CA1\u6709\u5B57\u6BB5"),
          __t(
            "\u5148\u5728\u300C\u5B57\u6BB5\u7BA1\u7406\u300D\u91CC\u6DFB\u52A0\u5B57\u6BB5\uFF0C\u753B\u518C\u5C31\u80FD\u6309\u5B57\u6BB5\u5C55\u793A\u5C01\u9762\u4E0E\u4FE1\u606F\u3002",
          ),
          { label: __t("\u6DFB\u52A0\u5B57\u6BB5"), onClick: () => this.onAddColumn() },
        );
        return;
      }
      let s = this.galleryCoverColumn(t, n),
        r = this.galleryTitleColumn(t, n, s),
        l = _(this.doc, this.currentQueryState());
      if (l.length === 0) {
        this.doc.rows.length === 0
          ? this.renderViewEmpty(
              e,
              "gallery",
              __t("\u8FD8\u6CA1\u6709\u8BB0\u5F55"),
              __t(
                "\u70B9\u5DE5\u5177\u680F\u300C\u6DFB\u52A0\u884C\u300D\u5F00\u59CB\u8BB0\u5F55\u7B2C\u4E00\u6761\u3002",
              ),
              { label: __t("\u6DFB\u52A0\u884C"), onClick: () => this.onAddRow() },
            )
          : this.renderViewEmpty(
              e,
              "search",
              __t("\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55"),
              __t(
                "\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u548C\u7B5B\u9009\u6761\u4EF6\u3002",
              ),
            );
        return;
      }
      let a = e.createDiv({ cls: "og-gallery" });
      for (let c of l) {
        let d = a.createDiv({ cls: "og-gallery-card" });
        d.dataset.rowId = c.id;
        let u = d.createDiv({ cls: "og-gallery-cover" }),
          h = () => {
            (u.empty(), u.classList.add("is-fallback"));
            let w = activeDocument.createElement("div");
            ((w.className = "og-gallery-fallback"),
              w.appendChild(v(s ? B(s.type) : "image")),
              u.appendChild(w));
          },
          p = s ? this.imageSrcForValue(c.cells[s.id]) : null;
        if (p) {
          let w = activeDocument.createElement("img");
          ((w.className = "og-gallery-img"),
            (w.loading = "lazy"),
            (w.alt = ""),
            (w.src = p),
            w.addEventListener(
              "error",
              () => {
                (w.remove(), h());
              },
              { once: !0 },
            ),
            u.appendChild(w));
        } else h();
        let m = d.createDiv({ cls: "og-gallery-body" }),
          g = r ? W(r, cellValueOf(this.doc.columns, c, r)).trim() : "",
          f = activeDocument.createElement("div");
        ((f.className = g ? "og-gallery-title" : "og-gallery-title og-placeholder"),
          (f.textContent = g || __t("\u672A\u547D\u540D")),
          m.appendChild(f));
        let b = new Set();
        (s && b.add(s.id), r && b.add(r.id));
        let C = n.filter((w) => !b.has(w.id)).slice(0, 3);
        if (C.length) {
          let w = m.createDiv({ cls: "og-gallery-fields" });
          for (let G of C) {
            let X = w.createDiv({ cls: "og-gallery-field" }),
              Y = activeDocument.createElement("span");
            ((Y.className = "og-gallery-field-label"),
              (Y.textContent = G.name),
              X.appendChild(Y),
              X.appendChild(this.buildCardValue(G, cellValueOf(this.doc.columns, c, G))));
          }
        }
        let T = n.length - b.size - C.length;
        if (T > 0) {
          let w = m.createDiv({ cls: "og-gallery-more" });
          w.textContent = CURRENT_LANG === "en" ? `+${T} fields` : `+${T} \u4E2A\u5B57\u6BB5`;
        }
        (d.addEventListener("click", (w) => {
          (x(), k(), this.openRowDrawer(c.id));
        }),
          d.addEventListener("contextmenu", (w) => {
            (w.preventDefault(), x(), k(), this.openRowMenu(w, c.id));
          }));
      }
    }
    buildDataRow(e, t, n, entry) {
      const depth = entry?.depth ?? 0,
        hasChildren = !!entry?.hasChildren,
        childCount = entry?.childCount ?? (hasChildren ? 1 : 0),
        childCollapsed = !!entry?.collapsed;
      let s = activeDocument.createElement("tr");
      ((s.className = "og-row"),
        (s.dataset.rowId = e.id),
        (s.dataset.depth = String(depth)),
        depth > 0 && s.classList.add("is-child"),
        hasChildren && s.classList.add("has-children"),
        s.style.setProperty("--og-indent", `${Math.min(depth, 4) * 14}px`));
      this.editing &&
        this.editing.rowId === e.id &&
        this.editingRowHeight > 0 &&
        s.style.setProperty("--og-row-h", `${this.editingRowHeight}px`);
      let r = activeDocument.createElement("td");
      r.className = "og-td og-td-index";
      let l = this.selectedRows.has(e.id);
      l && s.classList.add("is-selected");
      let a = !this.groupBy && this.sorts.length === 0;
      if (a) {
        let g = activeDocument.createElement("span");
        ((g.className = "og-row-grip"),
          (g.draggable = !0),
          g.setAttribute("aria-label", __t("\u62D6\u52A8\u8C03\u6574\u884C\u987A\u5E8F")),
          g.appendChild(v("gripVertical")),
          g.addEventListener("dragstart", (f) => this.onRowDragStart(f, e.id, s)),
          g.addEventListener("dragend", () => this.endRowDrag()),
          r.appendChild(g));
      }
      let c = activeDocument.createElement("input");
      ((c.type = "checkbox"),
        (c.className = "og-checkbox og-row-check"),
        (c.checked = l),
        c.setAttribute("aria-label", __t("\u9009\u62E9\u8FD9\u4E00\u884C")));
      let d = !1;
      (c.addEventListener("click", (g) => {
        (g.stopPropagation(), (d = g.shiftKey));
      }),
        c.addEventListener("change", () => {
          (this.setRowSelected(e.id, c.checked, d), (d = !1));
        }),
        r.appendChild(c));
      let u = activeDocument.createElement("span");
      ((u.className = "og-row-num"),
        (u.textContent = String(t)),
        r.appendChild(u),
        u.addEventListener("click", () => {
          let g = this.firstVisibleColumn();
          g && this.focusCell(e.id, g.id);
        }));
      let expanded = this.expandedRowId === e.id;
      expanded && s.classList.add("is-expanded");
      let h = activeDocument.createElement("button");
      ((h.className = "og-icon-btn og-row-expand" + (expanded ? " is-expanded" : "")),
        (h.type = "button"),
        h.appendChild(v(expanded ? "shrink" : "expand")),
        h.setAttribute("aria-label", expanded ? __t("收起记录") : __t("展开记录")),
        (h.dataset.tip = expanded ? __t("收起记录") : __t("展开记录")),
        h.setAttribute("aria-expanded", expanded ? "true" : "false"),
        h.addEventListener("click", (g) => {
          (g.stopPropagation(), this.toggleRowDrawer(e.id));
        }),
        r.appendChild(h),
        s.appendChild(r));
      const makeAddChild = () => {
        const addChild = activeDocument.createElement("button");
        addChild.type = "button";
        addChild.className = "og-icon-btn og-row-add-child";
        addChild.setAttribute("aria-label", __t("添加子记录", "Add sub-record"));
        addChild.appendChild(v("plus"));
        addChild.addEventListener("mousedown", (g) => g.stopPropagation());
        addChild.addEventListener("click", (g) => {
          (g.stopPropagation(), this.addChildRow(e.id));
        });
        return addChild;
      };
      let rowControls = null;
      if (hasChildren) {
        rowControls = activeDocument.createElement("div");
        rowControls.className = "og-row-sub-controls";
        rowControls.appendChild(makeAddChild());
        const tg = activeDocument.createElement("button");
        tg.type = "button";
        tg.className = "og-icon-btn og-row-child-toggle";
        const toggleLabel = childCollapsed
          ? __t(`展开子记录（${childCount}）`, `Expand ${childCount} sub-records`)
          : __t(`收起子记录（${childCount}）`, `Collapse ${childCount} sub-records`);
        tg.setAttribute("aria-expanded", childCollapsed ? "false" : "true");
        tg.setAttribute("aria-label", toggleLabel);
        tg.appendChild(v("listTree"));
        const count = activeDocument.createElement("span");
        count.className = "og-row-child-count";
        count.textContent = String(childCount);
        tg.appendChild(count);
        tg.addEventListener("mousedown", (g) => g.stopPropagation());
        tg.addEventListener("click", (g) => {
          (g.stopPropagation(), this.toggleRowCollapsed(e.id));
        });
        rowControls.appendChild(tg);
      }
      let controlsPlaced = false;
      for (let gi = 0; gi < n.length; gi += 1) {
        const g = n[gi];
        const cell = this.buildCell(e.id, cellValueOf(this.doc.columns, e, g), g);
        if (gi === 0 && rowControls) {
          cell.appendChild(rowControls);
          controlsPlaced = true;
        }
        s.appendChild(cell);
      }
      let p = activeDocument.createElement("td");
      p.className = "og-td og-td-actions";
      if (rowControls) {
        if (!controlsPlaced) p.appendChild(rowControls);
      } else p.appendChild(makeAddChild());
      s.appendChild(p);
      return (
        s.addEventListener("contextmenu", (g) => {
          (g.preventDefault(), x(), k(), this.openRowMenu(g, e.id));
        }),
        a &&
          (s.addEventListener("dragover", (g) => this.onRowDragOver(g, e.id)),
          s.addEventListener("dragleave", (g) => this.onRowDragLeave(g, s)),
          s.addEventListener("drop", (g) => this.onRowDrop(g, e.id))),
        s
      );
    }
    buildGroupAddRow(col, group, cols) {
      const tr = activeDocument.createElement("tr");
      tr.className = "og-add-row og-group-add-row";
      const td = activeDocument.createElement("td");
      ((td.className = "og-add-cell"), (td.colSpan = cols.length + 2));
      const btn = activeDocument.createElement("button");
      ((btn.type = "button"), (btn.className = "og-add-row-btn"));
      const inner = activeDocument.createElement("span");
      inner.className = "og-add-row-inner";
      inner.appendChild(v("plus", "og-add-row-ic"));
      const label = activeDocument.createElement("span");
      ((label.textContent = __t("添加行")), inner.appendChild(label), btn.appendChild(inner));
      btn.setAttribute(
        "aria-label",
        CURRENT_LANG === "en" ? `Add a row in "${group.label}"` : `在「${group.label}」中添加行`,
      );
      btn.addEventListener("click", () => this.addRowToGroup(col, group.key));
      (td.appendChild(btn), tr.appendChild(td));
      return tr;
    }
    buildGroupHeaderRow(e, t, n) {
      let s = activeDocument.createElement("tr");
      s.className = "og-group-row";
      let r = activeDocument.createElement("td");
      ((r.colSpan = n.length + 2), (r.className = "og-group-cell"));
      let l = this.collapsedGroups.has(this.collapseKey(e.id, t.key)),
        a = activeDocument.createElement("button");
      if (
        ((a.type = "button"),
        (a.className = "og-group-head"),
        a.setAttribute("aria-expanded", l ? "false" : "true"),
        a.setAttribute(
          "aria-label",
          l ? __t("\u5C55\u5F00\u5206\u7EC4") : __t("\u6536\u8D77\u5206\u7EC4"),
        ),
        a.appendChild(v(l ? "chevronRight" : "chevronDown", "og-group-chevron")),
        e.type === "select" || e.type === "multiselect")
      ) {
        let d = activeDocument.createElement("span");
        ((d.className = `og-pill og-opt-${t.color ?? "gray"}`),
          (d.textContent = t.label),
          a.appendChild(d));
      } else {
        let d = activeDocument.createElement("span");
        ((d.className = "og-group-label"), (d.textContent = t.label), a.appendChild(d));
      }
      let c = activeDocument.createElement("span");
      return (
        (c.className = "og-group-count"),
        (c.textContent = String(t.rows.length)),
        a.appendChild(c),
        a.addEventListener("click", () => this.toggleGroupCollapsed(e.id, t.key)),
        r.appendChild(a),
        s.appendChild(r),
        s
      );
    }
    buildHeaderCell(e) {
      let t = activeDocument.createElement("th");
      ((t.className = "og-th og-th-col"), (t.dataset.colId = e.id));
      let sortIdx = this.sorts.findIndex((s) => s.columnId === e.id);
      (sortIdx >= 0 && t.classList.add("is-sorted"),
        (t.dataset.sortPrio = sortIdx >= 0 ? String(sortIdx + 1) : ""));
      let n = activeDocument.createElement("div");
      n.className = "og-th-inner";
      let s = activeDocument.createElement("span");
      ((s.className = "og-type-badge"), s.appendChild(v(B(e.type))), n.appendChild(s));
      let r = activeDocument.createElement("span");
      if (
        ((r.className = "og-col-name"),
        (r.textContent = e.name),
        n.appendChild(r),
        sortIdx >= 0)
      ) {
        let c = activeDocument.createElement("span");
        ((c.className = "og-sort-mark"),
          c.appendChild(v(this.sorts[sortIdx].dir === "desc" ? "arrowDown" : "arrowUp")),
          this.sorts.length > 1 &&
            c.createSpan({ cls: "og-sort-prio", text: String(sortIdx + 1) }),
          n.appendChild(c));
      }
      let l = activeDocument.createElement("button");
      ((l.className = "og-icon-btn og-col-menu"),
        (l.type = "button"),
        l.appendChild(v("chevronDown")),
        l.setAttribute("aria-label", __t("\u5B57\u6BB5\u64CD\u4F5C")),
        l.addEventListener("click", (c) => {
          (c.stopPropagation(), this.openColumnMenu(c, e.id));
        }),
        n.appendChild(l),
        n.addEventListener("dblclick", (c) => {
          (c.stopPropagation(), this.promptRenameColumn(e.id));
        }),
        t.appendChild(n));
      let a = activeDocument.createElement("div");
      return (
        (a.className = "og-col-resize"),
        a.addEventListener("mousedown", (c) => this.startColumnResize(c, e)),
        a.addEventListener("dragstart", (c) => {
          (c.preventDefault(), c.stopPropagation());
        }),
        t.appendChild(a),
        (t.draggable = !0),
        t.addEventListener("dragstart", (c) => this.onColumnDragStart(c, e.id)),
        t.addEventListener("dragover", (c) => this.onColumnDragOver(c, e.id)),
        t.addEventListener("dragleave", (c) => this.onColumnDragLeave(c, t)),
        t.addEventListener("drop", (c) => this.onColumnDrop(c, e.id)),
        t.addEventListener("dragend", () => this.endColumnDrag()),
        t
      );
    }
    onColumnDragStart(e, t) {
      if (this.resizingColumn) {
        e.preventDefault();
        return;
      }
      if (!e.dataTransfer) return;
      (x(),
        (this.editing = null),
        (this.dragColId = t),
        (this.dropTarget = null),
        (e.dataTransfer.effectAllowed = "move"),
        e.dataTransfer.setData("text/plain", t));
      let n = e.currentTarget;
      (window.setTimeout(() => {
        this.dragColId === t && n.classList.add("is-dragging");
      }, 0),
        activeDocument.body.classList.add("og-col-dragging"));
    }
    onColumnDragOver(e, t) {
      if (!this.dragColId) return;
      if (
        (e.preventDefault(),
        e.dataTransfer && (e.dataTransfer.dropEffect = "move"),
        t === this.dragColId)
      ) {
        this.setDropIndicator(null);
        return;
      }
      let s = e.currentTarget.getBoundingClientRect(),
        r = e.clientX < s.left + s.width / 2;
      (this.dropTarget && this.dropTarget.colId === t && this.dropTarget.before === r) ||
        this.setDropIndicator({ colId: t, before: r });
    }
    onColumnDragLeave(e, t) {
      if (!this.dragColId) return;
      let n = e.relatedTarget;
      (n && t.contains(n)) ||
        (this.dropTarget &&
          this.dropTarget.colId === t.dataset.colId &&
          this.setDropIndicator(null));
    }
    onColumnDrop(e, t) {
      if (!this.dragColId) return;
      e.preventDefault();
      let n = this.dragColId,
        s = this.dropTarget;
      if ((this.endColumnDrag(), n === t || !s)) return;
      let r = this.doc.columns.findIndex((c) => c.id === t);
      if (r < 0) return;
      let l = s.before ? r : r + 1,
        a = et(this.doc, n, l);
      a !== this.doc && this.commit(a);
    }
    setDropIndicator(e) {
      let t = this.gridWrapEl;
      if (
        (t &&
          t
            .querySelectorAll(".og-th-col.is-drop-before, .og-th-col.is-drop-after")
            .forEach((n) => n.classList.remove("is-drop-before", "is-drop-after")),
        (this.dropTarget = e),
        e && t)
      ) {
        let n = t.querySelector(`.og-th-col[data-col-id="${F(e.colId)}"]`);
        n && n.classList.add(e.before ? "is-drop-before" : "is-drop-after");
      }
    }
    endColumnDrag() {
      (this.setDropIndicator(null),
        (this.dragColId = null),
        activeDocument.body.classList.remove("og-col-dragging"));
      let e = this.gridWrapEl;
      e &&
        e
          .querySelectorAll(".og-th-col.is-dragging")
          .forEach((t) => t.classList.remove("is-dragging"));
    }
    onRowDragStart(e, t, n) {
      if (!e.dataTransfer || this.groupBy || this.sorts.length > 0) {
        e.preventDefault();
        return;
      }
      (x(),
        k(),
        (this.editing = null),
        (this.dragRowId = t),
        (this.rowDropTarget = null),
        (e.dataTransfer.effectAllowed = "move"),
        e.dataTransfer.setData("text/plain", t),
        window.setTimeout(() => {
          this.dragRowId === t && n.classList.add("is-dragging");
        }, 0),
        activeDocument.body.classList.add("og-row-dragging"));
    }
    onRowDragOver(e, t) {
      if (!this.dragRowId) return;
      const dragRow = this.doc.rows.find((r) => r.id === this.dragRowId),
        targetRow = this.doc.rows.find((r) => r.id === t);
      if (
        (e.preventDefault(),
        e.dataTransfer && (e.dataTransfer.dropEffect = "move"),
        t === this.dragRowId ||
          !dragRow ||
          !targetRow ||
          (dragRow.parentId || null) !== (targetRow.parentId || null))
      ) {
        this.setRowDropIndicator(null);
        return;
      }
      let s = e.currentTarget.getBoundingClientRect(),
        r = e.clientY < s.top + s.height / 2;
      (this.rowDropTarget && this.rowDropTarget.rowId === t && this.rowDropTarget.before === r) ||
        this.setRowDropIndicator({ rowId: t, before: r });
    }
    onRowDragLeave(e, t) {
      if (!this.dragRowId) return;
      let n = e.relatedTarget;
      (n && t.contains(n)) ||
        (this.rowDropTarget &&
          this.rowDropTarget.rowId === t.dataset.rowId &&
          this.setRowDropIndicator(null));
    }
    onRowDrop(e, t) {
      if (!this.dragRowId) return;
      e.preventDefault();
      let n = this.dragRowId,
        s = this.rowDropTarget;
      if ((this.endRowDrag(), n === t || !s)) return;
      const dragRow = this.doc.rows.find((r) => r.id === n),
        targetRow = this.doc.rows.find((r) => r.id === t);
      if (!dragRow || !targetRow) return;
      if ((dragRow.parentId || null) !== (targetRow.parentId || null)) return;
      let a = Bt(this.doc, n, t, s.before);
      a !== this.doc && this.commit(a);
    }
    setRowDropIndicator(e) {
      let t = this.gridWrapEl;
      if (
        (t &&
          t
            .querySelectorAll("tr.og-row.is-drop-before, tr.og-row.is-drop-after")
            .forEach((n) => n.classList.remove("is-drop-before", "is-drop-after")),
        (this.rowDropTarget = e),
        e && t)
      ) {
        let n = t.querySelector(`tr.og-row[data-row-id="${F(e.rowId)}"]`);
        n && n.classList.add(e.before ? "is-drop-before" : "is-drop-after");
      }
    }
    endRowDrag() {
      (this.setRowDropIndicator(null),
        (this.dragRowId = null),
        activeDocument.body.classList.remove("og-row-dragging"));
      let e = this.gridWrapEl;
      e &&
        e
          .querySelectorAll("tr.og-row.is-dragging")
          .forEach((t) => t.classList.remove("is-dragging"));
    }
    applyCondFormatClasses(el, col, value) {
      if (!el) return;
      for (const cls of [...el.classList]) if (cls.startsWith("is-cond-")) el.classList.remove(cls);
      if (!this.conditionalFormats?.length) return;
      const hit = this.conditionalFormats.find(
        (r) => r.columnId === col.id && condRuleMatch(col, value, r),
      );
      hit && el.classList.add(`is-cond-${hit.color}`);
    }
    buildCell(e, t, n) {
      let s = activeDocument.createElement("td");
      if (
        ((s.className = `og-td og-cell og-cell-${n.type}`),
        (s.dataset.rowId = e),
        (s.dataset.colId = n.id),
        (s.tabIndex = -1),
        this.editing && this.editing.rowId === e && this.editing.colId === n.id && de(n.type))
      ) {
        s.classList.add("is-editing");
        let l = n.type === "number" || n.type === "progress";
        l ? s.classList.add("is-number") : s.classList.add("is-editing-multiline");
        let a,
          c = null;
        if (l) {
          let p = activeDocument.createElement("input");
          ((p.className = "og-cell-input"),
            (p.type = "number"),
            n.type === "progress" && ((p.min = "0"), (p.max = "100"), (p.step = "1")),
            (a = p));
        } else {
          let p = activeDocument.createElement("textarea");
          ((p.className = "og-cell-input og-cell-textarea"),
            (p.rows = 1),
            (p.spellcheck = !1),
            n.type === "link" && (p.placeholder = "https://\u2026"),
            (a = p),
            (c = () => {
              let m = this.currentView().rowHeight ?? H;
              this.editing &&
                this.editing.rowId === e &&
                this.editing.colId === n.id &&
                this.editingRowHeight > 0 &&
                (m = Math.max(m, this.editingRowHeight));
              let g = Math.max(On, m);
              p.style.minHeight = "0px";
              p.style.height = "0px";
              let raw = p.scrollHeight,
                f = Math.max(m, Math.min(g, raw));
              p.style.minHeight = "";
              p.style.height = `${f}px`;
            }),
            p.addEventListener("input", c));
        }
        ((a.dataset.rowId = e),
          (a.dataset.colId = n.id),
          (a.dataset.selectOnFocus = l ? "0" : "1"),
          (a.value = typeof t == "number" ? String(t) : typeof t == "string" ? t : ""));
        let d = !1,
          u = (p) => {
            if (!d) {
              if (
                ((d = !0),
                this.editing &&
                  this.editing.rowId === e &&
                  this.editing.colId === n.id &&
                  (this.editing = null),
                !p)
              ) {
                this.renderTable();
                return;
              }
              (this.applyEditedValue(e, n, a.value), this.focusCell(e, n.id));
            }
          },
          h = () => {
            if (
              d ||
              ((d = !0), !(this.editing && this.editing.rowId === e && this.editing.colId === n.id))
            )
              return;
            this.editing = null;
            let rowEl = s.closest("tr.og-row");
            rowEl && rowEl.style.removeProperty("--og-row-h");
            let p = A(this.doc, e, n.id),
              m = this.parseEditedInput(n, a.value);
            if (!m.ok) {
              (new E.Notice(
                __t(
                  "\u4E0D\u662F\u6709\u6548\u7684\u6570\u5B57\uFF0C\u5DF2\u4FDD\u7559\u539F\u503C",
                ),
              ),
                this.fillCellDisplay(s, n, p ?? null));
              return;
            }
            let g = m.value;
            ((p ?? null) !== g &&
              (this.commit(S(this.doc, e, n.id, g), void 0, { renderTable: !1 }),
              this.refreshTimestampCells(e)),
              this.fillCellDisplay(s, n, g));
          };
        return (
          a.addEventListener("blur", () => {
            h();
          }),
          a.addEventListener("keydown", (p) => {
            let m = p;
            if ((m.stopPropagation(), m.key === "Enter")) {
              if (n.type === "text" && m.shiftKey) return;
              (m.preventDefault(), u(!0));
            } else
              m.key === "Escape"
                ? (m.preventDefault(), u(!1))
                : m.key === "Tab" &&
                  (m.preventDefault(), u(!0), this.moveFocusFrom(e, n.id, m.shiftKey ? -1 : 1));
          }),
          s.appendChild(a),
          window.setTimeout(() => {
            a.isConnected && (c?.(), a.focus(), a.dataset.selectOnFocus === "1" && a.select());
          }, 0),
          this.bindCellEvents(s, e, n)
        );
      }
      if (n.type === "checkbox") {
        s.classList.add("is-center");
        let l = activeDocument.createElement("input");
        ((l.type = "checkbox"),
          (l.className = "og-checkbox"),
          (l.checked = t === !0),
          l.setAttribute("aria-label", n.name),
          l.addEventListener("change", () => {
            this.commit(S(this.doc, e, n.id, l.checked), `cell:${e}:${n.id}`);
          }),
          s.appendChild(l));
      } else if (n.type === "select" || n.type === "multiselect") {
        s.classList.add("og-cell-pills");
        let l = activeDocument.createElement("div");
        if (((l.className = "og-pills"), n.type === "select")) {
          let a = M(n, t);
          if (a) l.appendChild(Ve(a.name, a.color));
          else {
            let c = activeDocument.createElement("span");
            ((c.className = "og-placeholder"), (c.textContent = "\u2014"), l.appendChild(c));
          }
        } else {
          let a = Array.isArray(t) ? t : [],
            c = 0;
          for (let d of a) {
            let u = M(n, d);
            if (u) {
              if (c >= 3) {
                let h = activeDocument.createElement("span");
                ((h.className = "og-more"), (h.textContent = `+${a.length - 3}`), l.appendChild(h));
                break;
              }
              (l.appendChild(Ve(u.name, u.color)), (c += 1));
            }
          }
          if (a.length === 0) {
            let d = activeDocument.createElement("span");
            ((d.className = "og-placeholder"), (d.textContent = "\u2014"), l.appendChild(d));
          }
        }
        s.appendChild(l);
      } else if (n.type === "date") {
        let l = typeof t == "string" && t,
          a = activeDocument.createElement("span");
        ((a.className = l ? "og-text" : "og-placeholder"),
          l && (a.dataset.iso = t),
          (a.textContent = l ? t : "\u2014"),
          s.appendChild(a));
      } else if (n.type === "image") {
        s.classList.add("og-cell-image");
        let info = this.imageInfoForValue(t);
        if (info.src) {
          let a = activeDocument.createElement("img");
          ((a.className = "og-image-thumb"),
            (a.src = info.src),
            (a.alt = ""),
            (a.loading = "lazy"),
            (a.title = info.path),
            a.addEventListener(
              "error",
              () => {
                a.remove();
                let c = activeDocument.createElement("span");
                ((s.classList.add("is-missing"),
                  (c.className = "og-image-missing"),
                  (c.title = info.path),
                  (c.textContent = __t("图片文件已丢失")),
                  s.appendChild(c)));
              },
              { once: !0 },
            ),
            s.appendChild(a));
        } else if (info.hasValue && !info.exists) {
          s.classList.add("is-missing");
          let a = activeDocument.createElement("span");
          ((a.className = "og-image-missing"),
            (a.title = info.path),
            (a.textContent = __t("图片文件已丢失")),
            s.appendChild(a));
        } else if (info.hasValue) {
          let a = activeDocument.createElement("span");
          ((a.className = "og-placeholder"),
            (a.title = info.path),
            (a.textContent = __t("图片无法预览")),
            s.appendChild(a));
        } else {
          let a = activeDocument.createElement("span");
          ((a.className = "og-placeholder"),
            (a.textContent = __t("＋ 图片")),
            s.appendChild(a));
        }
      } else if (n.type === "note") {
        s.classList.add("og-cell-note");
        let l = typeof t == "string" ? t.trim() : "";
        if (l) {
          let a = activeDocument.createElement("span");
          ((a.className = "og-note-chip"), (a.title = l));
          a.appendChild(v("note", "og-note-ic"));
          let c = activeDocument.createElement("span");
          ((c.className = "og-note-text"),
            (c.textContent = this.noteDisplayName(l)),
            a.appendChild(c),
            s.appendChild(a));
        } else {
          let a = activeDocument.createElement("span");
          ((a.className = "og-placeholder"), (a.textContent = "\u2014"), s.appendChild(a));
        }
      } else this.fillCellDisplay(s, n, t);
      return (
        this.applyCondFormatClasses(s, n, t),
        this.selectedCells &&
          this.selectedCells.has(`${e}|${n.id}`) &&
          s.classList.add("is-cell-selected"),
        this.focused &&
          this.focused.rowId === e &&
          this.focused.colId === n.id &&
          s.classList.add("is-focused"),
        this.bindCellEvents(s, e, n)
      );
    }
    bindCellEvents(s, e, n) {
      return (
        s.addEventListener("mousedown", (l) => this.onCellMouseDown(l, e, n.id)),
        s.addEventListener("click", (l) => this.onCellClick(l, e, n)),
        s.addEventListener("dblclick", (l) => {
          let a = l.target;
          if (a && a.closest && a.closest("input,textarea,select,button,a")) return;
          de(n.type) && (l.stopPropagation(), this.startEdit(e, n.id));
        }),
        s.addEventListener("keydown", (l) => this.onCellKeydown(l, e, n)),
        s.addEventListener("focus", () => {
          this.setFocused(e, n.id);
        }),
        s
      );
    }
    fillCellDisplay(e, t, n) {
      for (const child of Array.from(e.childNodes))
        if (!(child.classList?.contains("og-row-sub-controls"))) e.removeChild(child);
      if (
        (e.classList.remove("is-editing", "is-editing-multiline"),
        e.classList.toggle("is-number", t.type === "number" || (t.type === "formula" && typeof n == "number")),
        t.type === "progress")
      ) {
        if (typeof n == "number" && Number.isFinite(n)) {
          let l = $(n),
            a = activeDocument.createElement("div");
          a.className = "og-progress";
          let c = activeDocument.createElement("div");
          c.className = "og-progress-track";
          let d = activeDocument.createElement("div");
          ((d.className = "og-progress-fill"),
            (d.style.width = `${l}%`),
            c.appendChild(d),
            a.appendChild(c));
          let u = activeDocument.createElement("span");
          ((u.className = "og-progress-text"),
            (u.textContent = `${l}%`),
            a.appendChild(u),
            e.appendChild(a));
        } else {
          let l = activeDocument.createElement("span");
          ((l.className = "og-placeholder"), (l.textContent = "\u2014"), e.appendChild(l));
        }
        return;
      }
      if (t.type === "link") {
        if (typeof n == "string" && n) {
          let l = activeDocument.createElement("div");
          l.className = "og-link-wrap";
          let a = activeDocument.createElement("span");
          ((a.className = "og-link"), (a.textContent = n), (a.title = n), l.appendChild(a));
          let c = activeDocument.createElement("button");
          ((c.type = "button"),
            (c.className = "og-link-open"),
            c.setAttribute("aria-label", __t("\u6253\u5F00\u94FE\u63A5")),
            c.appendChild(v("externalLink")),
            c.addEventListener("click", (d) => {
              (d.preventDefault(), d.stopPropagation(), this.openLinkValue(n));
            }),
            l.appendChild(c),
            e.appendChild(l));
        } else {
          let l = activeDocument.createElement("span");
          ((l.className = "og-placeholder"), (l.textContent = "\u2014"), e.appendChild(l));
        }
        return;
      }
      if (t.type === "createdTime" || t.type === "lastModifiedTime") {
        let l = activeDocument.createElement("span"),
          a = typeof n == "string" && n ? ue(n) : "";
        ((l.className = a ? "og-text" : "og-placeholder"),
          (l.textContent = a || "\u2014"),
          e.appendChild(l));
        return;
      }
      if (t.type === "autoNumber") {
        let l = activeDocument.createElement("span"),
          a = typeof n == "number" && Number.isFinite(n) ? String(n) : "";
        ((l.className = a ? "og-text" : "og-placeholder"),
          (l.textContent = a || "\u2014"),
          e.appendChild(l));
        return;
      }
      let s = activeDocument.createElement("span"),
        r = typeof n == "string" ? n : typeof n == "number" ? String(n) : typeof n == "boolean" ? (n ? "TRUE" : "FALSE") : "";
      ((s.className = r ? "og-text" : "og-placeholder"),
        t.type === "formula" && typeof n === "string" && n.startsWith("#") && s.classList.add("is-formula-error"),
        (s.textContent = r),
        t.type === "text" && r && (s.title = r),
        e.appendChild(s));
      this.applyCondFormatClasses(e, t, n);
    }
    openLinkValue(e) {
      let t = mt(e);
      if (!t) {
        new E.Notice(
          __t("\u65E0\u6CD5\u6253\u5F00\uFF1A\u4E0D\u662F\u6709\u6548\u7684\u94FE\u63A5"),
        );
        return;
      }
      try {
        window.open(t, "_blank", "noopener,noreferrer");
      } catch {
        new E.Notice(__t("\u65E0\u6CD5\u6253\u5F00\u94FE\u63A5"));
      }
    }
    refreshTimestampCells(e) {
      let t = this.gridWrapEl;
      if (t)
        for (let n of this.doc.columns) {
          if (n.type !== "lastModifiedTime" && n.type !== "createdTime") continue;
          let s = t.querySelector(`.og-cell[data-row-id="${F(e)}"][data-col-id="${F(n.id)}"]`);
          !s ||
            s.classList.contains("is-editing") ||
            this.fillCellDisplay(s, n, A(this.doc, e, n.id));
        }
    }
    clearFocused() {
      this.focused = null;
      let e = this.gridWrapEl;
      e &&
        e.querySelectorAll(".og-cell.is-focused").forEach((t) => {
          (t.classList.remove("is-focused"), (t.tabIndex = -1));
        });
    }
    setFocused(e, t) {
      if (this.focused && this.focused.rowId === e && this.focused.colId === t) return;
      this.focused = { rowId: e, colId: t };
      let n = this.gridWrapEl;
      if (!n) return;
      n.querySelectorAll(".og-cell.is-focused").forEach((l) => {
        (l.classList.remove("is-focused"), (l.tabIndex = -1));
      });
      let s = `.og-cell[data-row-id="${F(e)}"][data-col-id="${F(t)}"]`,
        r = n.querySelector(s);
      r && (r.classList.add("is-focused"), (r.tabIndex = 0));
    }
    focusCell(e, t, preventScroll = false) {
      this.setFocused(e, t);
      let n = this.gridWrapEl;
      if (!n) return;
      let s = `.og-cell[data-row-id="${F(e)}"][data-col-id="${F(t)}"]`,
        r = n.querySelector(s);
      r && r.focus({ preventScroll });
    }
    moveFocusFrom(e, t, n) {
      let s = this.displayedOrder(),
        r = this.visibleColumns(),
        l = s.findIndex((u) => u.id === e),
        a = r.findIndex((u) => u.id === t);
      if (l < 0 || a < 0) return;
      let c = a + n,
        d = l;
      (c < 0 ? ((c = r.length - 1), (d -= 1)) : c >= r.length && ((c = 0), (d += 1)),
        !(d < 0 || d >= s.length || r.length === 0) && this.focusCell(s[d].id, r[c].id));
    }
    cellKey(e, t) {
      return e + "|" + t;
    }
    applyCellSelectionToDom() {
      const e = this.gridWrapEl;
      if (!e) return;
      e.querySelectorAll("td.og-cell").forEach((t) => {
        const n = t.dataset.rowId,
          r = t.dataset.colId;
        t.classList.toggle("is-cell-selected", !!n && !!r && this.selectedCells.has(`${n}|${r}`));
      });
    }
    clearCellSelection() {
      if (this.selectedCells.size === 0 && !this.cellAnchor) return;
      (this.selectedCells.clear(), (this.cellAnchor = null), this.applyCellSelectionToDom());
    }
    selectCellRange(e, t) {
      const n = this.displayedOrder(),
        r = this.visibleColumns(),
        l = n.findIndex((s) => s.id === e.rowId),
        a = n.findIndex((s) => s.id === t.rowId),
        c = r.findIndex((s) => s.id === e.colId),
        d = r.findIndex((s) => s.id === t.colId);
      if (l < 0 || a < 0 || c < 0 || d < 0) return;
      const u = Math.min(l, a),
        h = Math.max(l, a),
        p = Math.min(c, d),
        m = Math.max(c, d);
      this.selectedCells.clear();
      for (let g = u; g <= h; g++)
        for (let f = p; f <= m; f++) this.selectedCells.add(`${n[g].id}|${r[f].id}`);
      this.applyCellSelectionToDom();
    }
    endCellSelectionDrag() {
      this.cellDragCleanup && (this.cellDragCleanup(), (this.cellDragCleanup = null));
    }
    cellAtPoint(e, t) {
      const n = this.gridWrapEl;
      if (!n) return null;
      const s = n.getBoundingClientRect();
      if (s.width <= 0 || s.height <= 0) return null;
      const head = n.querySelector("table.og-table thead"),
        headBottom = head
          ? Math.max(s.top, Math.min(head.getBoundingClientRect().bottom, s.bottom))
          : s.top,
        x = Math.max(s.left + 1, Math.min(s.right - 1, e)),
        y = Math.max(headBottom + 1, Math.min(s.bottom - 1, t)),
        hit = activeDocument.elementFromPoint(x, y),
        direct = hit && hit.closest ? hit.closest("td.og-cell") : null;
      if (direct && n.contains(direct)) return direct;
      let row = null,
        best = Infinity;
      for (const tr of n.querySelectorAll("tr.og-row")) {
        const r = tr.getBoundingClientRect();
        if (r.height <= 0) continue;
        const d = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
        if (d < best) ((best = d), (row = tr));
      }
      if (!row) return null;
      let cell = null,
        cbest = Infinity;
      for (const td of row.querySelectorAll("td.og-cell")) {
        const r = td.getBoundingClientRect(),
          d = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
        if (d < cbest) ((cbest = d), (cell = td));
      }
      return cell;
    }
    onCellMouseDown(e, t, n) {
      if (e.button !== 0) return;
      const r = e.target;
      if (r && r.closest && r.closest("input,textarea,select,button,a")) return;
      if (e.shiftKey) {
        if (this.cellAnchor) {
          (e.preventDefault(),
            this.selectCellRange(this.cellAnchor, { rowId: t, colId: n }),
            (this.suppressCellClickUntil = Date.now() + 250));
        }
        return;
      }
      const col = this.doc.columns.find((s) => s.id === n);
      if (
        e.detail >= 2 &&
        col &&
        de(col.type) &&
        !(col.type === "link" && (e.metaKey || e.ctrlKey))
      ) {
        e.preventDefault();
        this.suppressCellClickUntil = Date.now() + 300;
        this.setFocused(t, n);
        this.startEdit(t, n);
        return;
      }
      this.clearCellSelection();
      const l = { rowId: t, colId: n };
      ((this.cellAnchor = l), this.endCellSelectionDrag());
      let a = !1,
        startX = e.clientX,
        startY = e.clientY,
        lastX = startX,
        lastY = startY,
        lastTarget = "",
        raf = 0;
      const win = winOf(this.contentEl) || window,
        apply = () => {
          const u = this.cellAtPoint(lastX, lastY);
          if (!u) return;
          const h = u.dataset.rowId,
            p = u.dataset.colId;
          if (!h || !p) return;
          (h !== t || p !== n) && (a = !0);
          if (!a) return;
          const k = h + "|" + p;
          k !== lastTarget && ((lastTarget = k), this.selectCellRange(l, { rowId: h, colId: p }));
        },
        step = () => {
          raf = 0;
          const wrap = this.gridWrapEl;
          if (!wrap) return;
          const rect = wrap.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          const zone = Math.min(32, rect.width / 4, rect.height / 4),
            speed = (d) => Math.sign(d) * Math.min(26, Math.max(2, Math.ceil(Math.abs(d) * 0.75)));
          let dy = 0,
            dx = 0;
          if (lastY < rect.top + zone) dy = speed(lastY - (rect.top + zone));
          else if (lastY > rect.bottom - zone) dy = speed(lastY - (rect.bottom - zone));
          if (lastX < rect.left + zone) dx = speed(lastX - (rect.left + zone));
          else if (lastX > rect.right - zone) dx = speed(lastX - (rect.right - zone));
          if (!dx && !dy) return;
          const maxY = Math.max(0, wrap.scrollHeight - wrap.clientHeight),
            maxX = Math.max(0, wrap.scrollWidth - wrap.clientWidth),
            oy = wrap.scrollTop,
            ox = wrap.scrollLeft;
          if (dy) wrap.scrollTop = Math.max(0, Math.min(maxY, oy + dy));
          if (dx) wrap.scrollLeft = Math.max(0, Math.min(maxX, ox + dx));
          if (wrap.scrollTop === oy && wrap.scrollLeft === ox) return;
          (apply(), (raf = win.requestAnimationFrame(step)));
        },
        c = (s) => {
          ((lastX = s.clientX), (lastY = s.clientY));
          if (Math.abs(lastX - startX) > 3 || Math.abs(lastY - startY) > 3) {
            (s.preventDefault(), apply());
            raf || (raf = win.requestAnimationFrame(step));
          } else apply();
        },
        d = () => {
          (this.endCellSelectionDrag(),
            a &&
              ((this.suppressCellClickUntil = Date.now() + 250), this.applyCellSelectionToDom()));
        };
      (activeDocument.addEventListener("mousemove", c),
        activeDocument.addEventListener("mouseup", d),
        win.addEventListener("blur", d),
        (this.cellDragCleanup = () => {
          (raf && win.cancelAnimationFrame(raf),
            (raf = 0),
            activeDocument.removeEventListener("mousemove", c),
            activeDocument.removeEventListener("mouseup", d),
            win.removeEventListener("blur", d));
        }));
    }
    selectionBounds() {
      const ro = this.displayedOrder(),
        co = this.visibleColumns();
      let cells = Array.from(this.selectedCells);
      if (cells.length === 0) {
        if (!this.focused) return null;
        cells = [`${this.focused.rowId}|${this.focused.colId}`];
      }
      let rs = new Set(),
        cs = new Set();
      for (const k of cells) {
        const i = k.indexOf("|");
        if (i < 0) continue;
        let r = ro.findIndex((x) => x.id === k.slice(0, i)),
          c = co.findIndex((x) => x.id === k.slice(i + 1));
        if (r >= 0 && c >= 0) {
          rs.add(r);
          cs.add(c);
        }
      }
      if (rs.size === 0 || cs.size === 0) return null;
      let r0 = Math.min(...rs),
        r1 = Math.max(...rs),
        c0 = Math.min(...cs),
        c1 = Math.max(...cs);
      return { rows: ro.slice(r0, r1 + 1), cols: co.slice(c0, c1 + 1) };
    }
    copyCellText(o, i, cols) {
      let e = o.type === "formula" ? cellValueOf(cols || [o], i, o) : i.cells[o.id];
      if (o.type === "formula") return typeof e === "number" ? String(e) : e == null ? "" : String(e);
      if (o.type === "checkbox") return e === !0 ? "TRUE" : "FALSE";
      if (o.type === "select") return M(o, e)?.name ?? "";
      if (o.type === "multiselect")
        return Array.isArray(e)
          ? e
              .map((t) => M(o, t)?.name ?? "")
              .filter(Boolean)
              .join(", ")
          : "";
      if (o.type === "progress" || o.type === "number" || o.type === "autoNumber")
        return typeof e == "number" && Number.isFinite(e) ? String(e) : "";
      if (o.type === "note" || o.type === "image") return typeof e == "string" ? e : "";
      return W(o, e).replace(/\r\n?/g, "\n");
    }
    copySelectionToClipboard() {
      const b = this.selectionBounds();
      if (!b) return;
      const text = b.rows
        .map((r) => b.cols.map((c) => escapeTsv(this.copyCellText(c, r, this.doc.columns))).join("\t"))
        .join("\n");
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText == "function") {
          navigator.clipboard.writeText(text).catch(() => this.writeClipboardFallback(text));
        } else this.writeClipboardFallback(text);
      } catch {
        this.writeClipboardFallback(text);
      }
    }
    writeClipboardFallback(e) {
      try {
        const prev = activeDocument.activeElement,
          t = activeDocument.createElement("textarea");
        ((t.value = e),
          (t.style.position = "fixed"),
          (t.style.left = "-9999px"),
          (t.style.opacity = "0"),
          activeDocument.body.appendChild(t),
          t.select(),
          activeDocument.execCommand("copy"),
          t.remove(),
          prev && typeof prev.focus == "function" && prev.focus());
      } catch { /* ignore */ }
    }
    onGridPaste(e) {
      if (!this.loadedOnce || this.loadError) return;
      if (this.currentView().type !== "table") return;
      if (this.editing) return;
      const target = e.target;
      if (target && target.closest && target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      let start = this.focused;
      if (this.selectedCells.size > 0) {
        const b = this.selectionBounds();
        if (b) start = { rowId: b.rows[0].id, colId: b.cols[0].id };
        else if (!start) return;
      }
      if (!start) return;
      const text = e.clipboardData?.getData("text/plain");
      if (!text) return;
      e.preventDefault();
      this.pasteTextAt(start.rowId, start.colId, text);
    }
    resolvePastedNote(e) {
      let t = String(e ?? "").trim();
      if (!t) return null;
      try {
        let n = N.normalizePath(t),
          s =
            this.app.vault.getAbstractFileByPath(n) ||
            this.app.vault.getAbstractFileByPath(`${n}.md`);
        return s ? s.path : null;
      } catch {
        return null;
      }
    }
    pasteTextAt(e, t, n) {
      const ro = this.displayedOrder(),
        co = this.visibleColumns(),
        ri = ro.findIndex((x) => x.id === e),
        ci = co.findIndex((x) => x.id === t);
      if (ri < 0 || ci < 0) return;
      const grid = parseTSV(n);
      if (grid.length === 0) return;
      let doc = this.doc,
        changed = 0,
        skipped = 0,
        overflow = 0;
      for (let a = 0; a < grid.length; a++) {
        const row = ro[ri + a];
        if (!row) {
          overflow += grid[a].length;
          continue;
        }
        for (let b = 0; b < grid[a].length; b++) {
          const col = co[ci + b];
          if (!col) {
            overflow += 1;
            continue;
          }
          const p = parsePastedValue(col, grid[a][b]);
          if (p.skip || p.value === void 0) {
            skipped += 1;
            continue;
          }
          let val = p.value;
          if (col.type === "note" && val !== null) {
            const resolved = this.resolvePastedNote(val);
            if (resolved === null) {
              skipped += 1;
              continue;
            }
            val = resolved;
          }
          const cur = row.cells[col.id] ?? null;
          if (JSON.stringify(cur) === JSON.stringify(val)) continue;
          doc = S(doc, row.id, col.id, val);
          changed += 1;
        }
      }
      if (changed > 0) {
        this.commit(doc, `paste:${Date.now()}`);
        this.applyCellSelectionToDom();
      }
      if (skipped > 0 || overflow > 0) {
        const parts = [];
        changed > 0 &&
          parts.push(
            CURRENT_LANG === "en"
              ? `Pasted ${changed} cells`
              : `已写入 ${changed} 格`,
          );
        skipped > 0 &&
          parts.push(
            CURRENT_LANG === "en"
              ? `${skipped} skipped (type mismatch or missing note)`
              : `跳过 ${skipped} 格（类型不匹配或笔记不存在）`,
          );
        overflow > 0 &&
          parts.push(
            CURRENT_LANG === "en"
              ? `${overflow} out of range`
              : `${overflow} 格超出表格范围`,
          );
        new E.Notice(parts.join("，"), 2600);
      }
    }
    clearSelectedCells() {
      if (this.selectedCells.size === 0) return;
      let e = this.doc,
        t = !1;
      for (const n of Array.from(this.selectedCells)) {
        const r = n.indexOf("|"),
          l = n.slice(0, r),
          a = n.slice(r + 1),
          c = this.doc.columns.find((u) => u.id === a);
        if (!c || Te(c.type)) continue;
        const d = this.doc.rows.find((u) => u.id === l);
        if (!d || d.cells[a] === void 0 || d.cells[a] === null) continue;
        const u = S(e, l, a, null);
        u !== e && ((e = u), (t = !0));
      }
      t && (this.commit(e, `cellclear:${Date.now()}`), this.applyCellSelectionToDom());
    }
    onCellClick(e, t, n) {
      if (e.defaultPrevented) return;
      let s = e.currentTarget;
      if (s.classList.contains("is-editing") || (e.target && e.target.closest && e.target.closest("textarea")))
        return;
      if (this.suppressCellClickUntil) {
        if (Date.now() < this.suppressCellClickUntil) {
          this.suppressCellClickUntil = 0;
          return;
        }
        this.suppressCellClickUntil = 0;
      }
      if (n.type === "select" || n.type === "multiselect") {
        (this.setFocused(t, n.id), this.openOptionPopover(s, t, n));
        return;
      }
      if (n.type === "checkbox") {
        if (e.target.classList.contains("og-checkbox")) return;
        this.setFocused(t, n.id);
        let r = A(this.doc, t, n.id) === !0;
        this.commit(S(this.doc, t, n.id, !r), `cell:${t}:${n.id}`);
        return;
      }
      if (n.type === "date") {
        (this.setFocused(t, n.id), this.openDatePopover(s, t, n));
        return;
      }
      if (n.type === "image") {
        this.openImagePopover(t, n);
        return;
      }
      if (n.type === "note") {
        this.setFocused(t, n.id);
        let r = A(this.doc, t, n.id);
        if (typeof r == "string" && r.trim()) this.openNoteReference(r);
        else this.pickNoteForCell(t, n.id);
        return;
      }
      if (Te(n.type)) {
        this.setFocused(t, n.id);
        return;
      }
      if (de(n.type)) {
        if (n.type === "link" && (e.metaKey || e.ctrlKey)) {
          let r = A(this.doc, t, n.id);
          if (typeof r == "string" && r) {
            (e.preventDefault(), this.openLinkValue(r));
            return;
          }
        }
        this.startEdit(t, n.id);
      }
    }
    onCellKeydown(e, t, n) {
      if (e.target !== e.currentTarget) return;
      let s = this.displayedOrder(),
        r = this.visibleColumns(),
        l = s.findIndex((h) => h.id === t),
        a = r.findIndex((h) => h.id === n.id),
        c = e.metaKey || e.ctrlKey;
      if (c && e.key.toLowerCase() === "z") {
        (e.preventDefault(), e.shiftKey ? this.redo() : this.undo());
        return;
      }
      if (c && e.key.toLowerCase() === "y") {
        (e.preventDefault(), this.redo());
        return;
      }
      if (c && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        this.copySelectionToClipboard();
        return;
      }
      if (
        e.shiftKey &&
        !c &&
        (e.key === "ArrowUp" ||
          e.key === "ArrowDown" ||
          e.key === "ArrowLeft" ||
          e.key === "ArrowRight")
      ) {
        e.preventDefault();
        const anchor = this.cellAnchor || { rowId: t, colId: n.id };
        let nr = l,
          nc = a;
        if (e.key === "ArrowUp") nr = l - 1;
        else if (e.key === "ArrowDown") nr = l + 1;
        else if (e.key === "ArrowLeft") nc = a - 1;
        else nc = a + 1;
        if (nr >= 0 && nr < s.length && nc >= 0 && nc < r.length) {
          const target = { rowId: s[nr].id, colId: r[nc].id };
          (this.selectCellRange(anchor, target), this.focusCell(target.rowId, target.colId));
        }
        return;
      }
      let d = l,
        u = a;
      switch (e.key) {
        case "ArrowUp":
          d = l - 1;
          break;
        case "ArrowDown":
          d = l + 1;
          break;
        case "ArrowLeft":
          u = a - 1;
          break;
        case "ArrowRight":
          u = a + 1;
          break;
        case "Tab":
          u = a + (e.shiftKey ? -1 : 1);
          break;
        case "Enter":
        case "F2":
          if ((e.preventDefault(), n.type === "select" || n.type === "multiselect")) {
            let h = e.currentTarget;
            this.openOptionPopover(h, t, n);
          } else if (n.type === "date") {
            let h = e.currentTarget;
            this.openDatePopover(h, t, n);
          } else if (n.type === "image") this.openImagePopover(t, n);
          else if (n.type === "note") {
            let h = A(this.doc, t, n.id);
            typeof h == "string" && h.trim()
              ? this.openNoteReference(h)
              : this.pickNoteForCell(t, n.id);
          } else
            n.type === "checkbox"
              ? this.commit(S(this.doc, t, n.id, A(this.doc, t, n.id) !== !0), `cell:${t}:${n.id}`)
              : this.startEdit(t, n.id);
          return;
        case " ":
          n.type === "checkbox" &&
            (e.preventDefault(),
            this.commit(S(this.doc, t, n.id, A(this.doc, t, n.id) !== !0), `cell:${t}:${n.id}`),
            this.focusCell(t, n.id));
          return;
        case "Delete":
        case "Backspace": {
          if (this.selectedCells.size > 0) {
            (e.preventDefault(), this.clearSelectedCells());
            return;
          }
          if (Te(n.type)) return;
          A(this.doc, t, n.id) !== void 0 &&
            (e.preventDefault(),
            this.commit(S(this.doc, t, n.id, null), `cell:${t}:${n.id}`),
            this.focusCell(t, n.id));
          return;
        }
        default:
          break;
      }
      (d !== l || u !== a) &&
        (u < 0 ? ((u = r.length - 1), (d -= 1)) : u >= r.length && ((u = 0), (d += 1)),
        d >= 0 &&
          d < s.length &&
          r.length > 0 &&
          (e.preventDefault(),
          this.clearCellSelection(),
          this.focusCell(s[d].id, r[u].id),
          (this.cellAnchor = { rowId: s[d].id, colId: r[u].id })));
    }
    startEdit(e, t) {
      let n = this.doc.columns.find((s) => s.id === t);
      if (!n || !de(n.type)) return;
      if (this.editing && this.editing.rowId === e && this.editing.colId === t) return;
      let r = this.gridWrapEl?.querySelector(`tr.og-row[data-row-id="${F(e)}"]`);
      this.editingRowHeight = r ? Math.ceil(r.getBoundingClientRect().height) : 0;
      x();
      k();
      this.focused = { rowId: e, colId: t };
      this.editing = { rowId: e, colId: t };
      this.renderTable();
    }
    parseEditedInput(e, t) {
      if (e.type === "number" || e.type === "progress") {
        let n = t.trim();
        if (n === "") return { ok: !0, value: null };
        let s = Number(n);
        return Number.isFinite(s)
          ? { ok: !0, value: e.type === "progress" ? $(s) : s }
          : { ok: !1, value: null };
      }
      if (e.type === "link") {
        let n = t.trim();
        return { ok: !0, value: n === "" ? null : n };
      }
      return { ok: !0, value: t.trim() === "" ? null : t };
    }
    applyEditedValue(e, t, n) {
      let s = A(this.doc, e, t.id),
        r = this.parseEditedInput(t, n);
      if (((this.editing = null), !r.ok)) {
        (new E.Notice(
          __t("\u4E0D\u662F\u6709\u6548\u7684\u6570\u5B57\uFF0C\u5DF2\u4FDD\u7559\u539F\u503C"),
        ),
          this.renderTable());
        return;
      }
      let l = r.value;
      if ((s ?? null) === l) {
        this.renderTable();
        return;
      }
      this.commit(S(this.doc, e, t.id, l));
    }
    openDatePopover(e, t, n) {
      (x(), closeImagePopover());
      let s = A(this.doc, t, n.id);
      Be.open({
        anchor: e,
        value: typeof s == "string" && s ? s : null,
        onPick: (r) => {
          let l = A(this.doc, t, n.id),
            a = r ?? null;
          (l ?? null) !== a && (this.commit(S(this.doc, t, n.id, a)), this.focusCell(t, n.id));
        },
      });
    }
    openOptionPopover(e, t, n) {
      (k(), closeImagePopover());
      let s = this.doc.columns.find((l) => l.id === n.id);
      if (!s) return;
      let r = A(this.doc, t, s.id);
      Re.open({
        anchor: e,
        column: s,
        selected: Array.isArray(r) ? r.slice() : typeof r == "string" ? r : null,
        onToggle: (l, a) => {
          let c = this.doc.columns.find((u) => u.id === s.id);
          if (!c) return;
          let d = A(this.doc, t, c.id);
          if (c.type === "select")
            this.commit(S(this.doc, t, c.id, a ? l : null), `popover:${t}:${c.id}`);
          else {
            let u = Array.isArray(d) ? [...d] : [],
              h = u.indexOf(l);
            (a && h < 0 && u.push(l), !a && h >= 0 && u.splice(h, 1));
            let p = (c.options ?? []).map((m) => m.id);
            (u.sort((m, g) => p.indexOf(m) - p.indexOf(g)),
              this.commit(S(this.doc, t, c.id, u.length ? u : null), `popover:${t}:${c.id}`));
          }
        },
        onClear: () => {
          this.commit(S(this.doc, t, s.id, null), `popover:${t}:${s.id}`);
        },
        onCreate: (l) => {
          let a = Me(this.doc, s.id, l);
          return a.option
            ? (a.doc !== this.doc && this.commit(a.doc, `popover:${t}:${s.id}`), a.option)
            : null;
        },
      });
    }
    openColumnMenu(e, t) {
      let n = this.doc.columns.find((f) => f.id === t);
      if (!n) return;
      let s = isEl(e.currentTarget) ? e.currentTarget : null;
      if (Ie(s)) {
        z();
        return;
      }
      (x(), k());
      let r = {
          text: "type",
          number: "hash",
          progress: "percent",
          link: "link",
          image: "image",
          note: "note",
          checkbox: "checkbox",
          date: "calendar",
          select: "circleDot",
          multiselect: "listChecks",
          autoNumber: "listOrdered",
          createdTime: "clock",
          lastModifiedTime: "history",
          formula: "calculator",
        },
        sortIdx0 = this.sorts.findIndex((s) => s.columnId === t),
        l = sortIdx0 >= 0 && this.sorts[sortIdx0].dir === "asc",
        a = sortIdx0 >= 0 && this.sorts[sortIdx0].dir === "desc",
        c = {
          text: [__t("\u6309\u6587\u672C\u5347\u5E8F"), __t("\u6309\u6587\u672C\u964D\u5E8F")],
          number: [__t("\u6309\u6570\u5B57\u5347\u5E8F"), __t("\u6309\u6570\u5B57\u964D\u5E8F")],
          progress: [__t("\u6309\u8FDB\u5EA6\u5347\u5E8F"), __t("\u6309\u8FDB\u5EA6\u964D\u5E8F")],
          link: [__t("\u6309\u94FE\u63A5\u5347\u5E8F"), __t("\u6309\u94FE\u63A5\u964D\u5E8F")],
          image: [
            __t("\u6309\u56FE\u7247\u8DEF\u5F84\u5347\u5E8F"),
            __t("\u6309\u56FE\u7247\u8DEF\u5F84\u964D\u5E8F"),
          ],
          note: [
            __t("\u6309\u7B14\u8BB0\u8DEF\u5F84\u5347\u5E8F"),
            __t("\u6309\u7B14\u8BB0\u8DEF\u5F84\u964D\u5E8F"),
          ],
          checkbox: [__t("\u672A\u52FE\u9009\u5728\u524D"), __t("\u5DF2\u52FE\u9009\u5728\u524D")],
          date: [__t("\u6309\u65E5\u671F\u5347\u5E8F"), __t("\u6309\u65E5\u671F\u964D\u5E8F")],
          select: [__t("\u6309\u9009\u9879\u987A\u5E8F"), __t("\u6309\u9009\u9879\u5012\u5E8F")],
          multiselect: [
            __t("\u6309\u9009\u9879\u987A\u5E8F"),
            __t("\u6309\u9009\u9879\u5012\u5E8F"),
          ],
          autoNumber: [
            __t("\u6309\u7F16\u53F7\u5347\u5E8F"),
            __t("\u6309\u7F16\u53F7\u964D\u5E8F"),
          ],
          createdTime: [
            __t("\u6309\u521B\u5EFA\u65F6\u95F4\u5347\u5E8F"),
            __t("\u6309\u521B\u5EFA\u65F6\u95F4\u964D\u5E8F"),
          ],
          lastModifiedTime: [
            __t("\u6309\u4FEE\u6539\u65F6\u95F4\u5347\u5E8F"),
            __t("\u6309\u4FEE\u6539\u65F6\u95F4\u964D\u5E8F"),
          ],
          formula: [__t("按结果升序"), __t("按结果降序")],
        },
        [d, u] = c[n.type] || [__t("按字段升序"), __t("按字段降序")],
        h = [
          { label: d, icon: "arrowUp", checked: l, onSelect: () => this.toggleSort(t, "asc") },
          { label: u, icon: "arrowDown", checked: a, onSelect: () => this.toggleSort(t, "desc") },
        ];
      (l || a) &&
        h.push(
          { separator: !0 },
          {
            label: __t("\u6E05\u9664\u6392\u5E8F"),
            icon: "x",
            onSelect: () => {
              ((this.sorts = this.sorts.filter((f) => f.columnId !== t)),
                this.persistViewState(),
                this.renderToolbarState(),
                this.renderTable(),
                this.renderFooter());
            },
          },
        );
      let p = ie.map((f) => ({
          label: __t(se[f]),
          icon: r[f],
          checked: f === n.type,
          onSelect: () => {
            if (f === n.type) return;
            this.changeType(t, f);
            f === "formula" && this.promptFormulaColumn(t);
          },
        })),
        m = this.hiddenColumns.has(t),
        g = [
          {
            label: __t("\u91CD\u547D\u540D"),
            icon: "pencil",
            onSelect: () => this.promptRenameColumn(t),
          },
        ];
      (n.type === "formula" &&
        g.push({
          label: __t("编辑公式"),
          icon: "calculator",
          onSelect: () => this.promptFormulaColumn(t),
        }),
        (n.type === "select" || n.type === "multiselect") &&
        g.push({
          label: __t("\u7BA1\u7406\u9009\u9879\u2026"),
          icon: "listChecks",
          onSelect: () => this.openOptionsModal(t),
        }),
        g.push(
          { separator: !0 },
          { label: __t("\u6392\u5E8F"), icon: "arrowUpDown", checked: l || a, submenu: h },
          {
            label: __t("\u5217\u6C47\u603B"),
            icon: "calculator",
            checked: !!this.summaries[t],
            submenu: summarizeOptions(n).map((o) =>
              o.separator
                ? o
                : {
                    label: o.label,
                    icon: o.key === "none" ? "x" : "calculator",
                    checked: (this.summaries[t] ?? "none") === o.key,
                    onSelect: () => {
                      if (o.key === "none") delete this.summaries[t];
                      else this.summaries[t] = o.key;
                      (this.persistViewState(),
                        this.renderTable(),
                        this.renderToolbarState(),
                        this.renderFooter());
                    },
                  },
            ),
          },
          {
            label:
              this.groupBy === t
                ? __t("\u53D6\u6D88\u6309\u6B64\u5B57\u6BB5\u5206\u7EC4")
                : __t("\u6309\u6B64\u5B57\u6BB5\u5206\u7EC4"),
            icon: "group",
            checked: this.groupBy === t,
            onSelect: () => this.setGroupBy(this.groupBy === t ? null : t),
          },
          { label: __t("\u5B57\u6BB5\u7C7B\u578B"), icon: r[n.type], submenu: p },
          { separator: !0 },
          {
            label: __t("\u5411\u5DE6\u79FB\u52A8"),
            icon: "arrowLeft",
            disabled: this.doc.columns[0]?.id === t,
            onSelect: () => this.commit(Je(this.doc, t, -1)),
          },
          {
            label: __t("\u5411\u53F3\u79FB\u52A8"),
            icon: "arrowRight",
            disabled: this.doc.columns[this.doc.columns.length - 1]?.id === t,
            onSelect: () => this.commit(Je(this.doc, t, 1)),
          },
          {
            label: m ? __t("\u663E\u793A\u5B57\u6BB5") : __t("\u9690\u85CF\u5B57\u6BB5"),
            icon: m ? "eye" : "eyeOff",
            onSelect: () => this.toggleColumnHidden(t),
          },
          { separator: !0 },
          {
            label: __t("\u5220\u9664\u5B57\u6BB5"),
            icon: "trash",
            danger: !0,
            onSelect: () => this.deleteColumnWithConfirm(t),
          },
        ),
        new oe({ x: e.clientX, y: e.clientY, anchor: s, entries: g }));
    }
    rowMenuDeleteTargets(t) {
      let ids = new Set();
      if (this.selectedRows.has(t) && this.selectedRows.size > 1)
        this.selectedRows.forEach((id) => ids.add(id));
      else if (this.selectedCells.size > 1) {
        let rows = new Set();
        for (const key of this.selectedCells) {
          let sep = key.indexOf("|");
          sep > 0 && rows.add(key.slice(0, sep));
        }
        if (rows.size > 1 && rows.has(t)) rows.forEach((id) => ids.add(id));
      }
      ids.size === 0 && ids.add(t);
      return ids;
    }
    openRowMenu(e, t) {
      let n = this.doc.rows.findIndex((r) => r.id === t);
      if (n < 0) return;
      const row = this.doc.rows[n];
      let targets = this.rowMenuDeleteTargets(t);
      const deleteIds = rowSubtreeIdSet(this.doc.rows, targets);
      let s = new E.Menu();
      {
        const exp = this.expandedRowId === t;
        s.addItem((r) =>
          r
            .setTitle(exp ? __t("收起记录") : __t("展开记录"))
            .setIcon(exp ? "shrink" : "expand")
            .onClick(() => this.toggleRowDrawer(t)),
        );
      }
      (s.addItem((r) =>
        r
          .setTitle(__t("\u6DFB\u52A0\u5B50\u8BB0\u5F55", "Add sub-record"))
          .setIcon("plus")
          .onClick(() => this.addChildRow(t)),
      ),
        row.parentId &&
          s.addItem((r) => {
            const parent = this.doc.rows.find((x) => x.id === row.parentId);
            const label = parent && parent.parentId ? __t("\u63D0\u5347\u4E00\u7EA7", "Outdent one level") : __t("\u79FB\u51FA\u5B50\u8BB0\u5F55", "Remove from parent");
            return r
              .setTitle(label)
              .setIcon("arrowLeft")
              .onClick(() => {
                const next = outdentRow(this.doc, t);
                next !== this.doc && this.commit(next);
              });
          }),
        s.addSeparator(),
        s.addItem((r) =>
          r
            .setTitle(__t("\u5728\u4E0A\u65B9\u63D2\u5165\u884C"))
            .setIcon("arrow-up")
            .onClick(() => {
              let l = insertSiblingRow(this.doc, t, !0);
              l && this.commit(l.doc);
            }),
        ),
        s.addItem((r) =>
          r
            .setTitle(__t("\u5728\u4E0B\u65B9\u63D2\u5165\u884C"))
            .setIcon("arrow-down")
            .onClick(() => {
              let l = insertSiblingRow(this.doc, t, !1);
              l && this.commit(l.doc);
            }),
        ),
        s.addItem((r) =>
          r
            .setTitle(__t("\u590D\u5236\u8FD9\u4E00\u884C"))
            .setIcon("copy")
            .onClick(() => {
              let l = Tt(this.doc, t);
              l && this.commit(l.doc);
            }),
        ),
        s.addSeparator(),
        s.addItem((r) =>
          r
            .setTitle(__t("\u4E0A\u79FB"))
            .setIcon("arrow-up")
            .setDisabled(!this.doc.rows.some((x) => x.id !== t && (x.parentId || null) === (row.parentId || null) && this.doc.rows.indexOf(x) < n))
            .onClick(() => this.commit(tt(this.doc, t, -1))),
        ),
        s.addItem((r) =>
          r
            .setTitle(__t("\u4E0B\u79FB"))
            .setIcon("arrow-down")
            .setDisabled(!this.doc.rows.some((x) => x.id !== t && (x.parentId || null) === (row.parentId || null) && this.doc.rows.indexOf(x) > n))
            .onClick(() => this.commit(tt(this.doc, t, 1))),
        ),
        s.addSeparator(),
        s.addItem((r) =>
          r
            .setTitle(
              deleteIds.size > 1
                ? CURRENT_LANG === "en"
                  ? `Delete ${deleteIds.size} rows (including sub-records)`
                  : `\u5220\u9664 ${deleteIds.size} \u884C\uFF08\u542B\u5B50\u8BB0\u5F55\uFF09`
                : __t("\u5220\u9664\u8FD9\u4E00\u884C"),
            )
            .setIcon("trash-2")
            .setWarning(!0)
            .onClick(() => this.deleteRowsWithUndo(targets)),
        ),
        e && typeof e.clientX == "number" ? s.showAtMouseEvent(e) : s.showAtPosition({ x: 0, y: 0 }));
    }
    toggleRowDrawer(e) {
      this.expandedRowId === e && this.rowDrawerEl ? this.closeRowDrawer() : this.openRowDrawer(e);
    }
    drawerRowOrder() {
      let ids = this.displayedOrder().map((r) => r.id);
      if (this.expandedRowId && !ids.includes(this.expandedRowId))
        ids = this.doc.rows.map((r) => r.id);
      return ids;
    }
    navigateRowDrawer(e) {
      if (!this.expandedRowId) return;
      const order = this.drawerRowOrder(),
        idx = order.indexOf(this.expandedRowId);
      if (idx < 0) return;
      const nextId = order[idx + e];
      if (!nextId) return;
      ((this.editing = null),
        x(),
        k(),
        closeImagePopover(),
        U(),
        q(),
        z(),
        this.openRowDrawer(nextId));
    }
    openRowDrawer(e) {
      if (!this.loadedOnce || this.loadError) return;
      const row = this.doc.rows.find((r) => r.id === e);
      if (!row) return;
      this.expandRowAncestors(e);
      this.closeRowDrawer(!0);
      this.expandedRowId = e;
      const el = activeDocument.createElement("aside");
      ((el.className = "og-record-drawer"), el.setAttribute("aria-label", __t("记录详情")));
      ((this.rowDrawerEl = el), this.contentEl.appendChild(el));
      (this.renderRowDrawer(), this.currentView().type === "table" && this.renderTable());
      const key = (ev) => {
        if (
          ev.key === "Escape" &&
          !I &&
          !this.filterPopEl &&
          !this.groupPopEl &&
          !this.sortPopEl &&
          !this.fieldManagerOpen &&
          !this.rowHeightMenuOpen
        ) {
          (ev.preventDefault(), ev.stopPropagation(), this.closeRowDrawer());
        }
      };
      (activeDocument.addEventListener("keydown", key, !0), (this.rowDrawerKeyHandler = key));
      const outside = (ev) => {
        const t = ev.target;
        if (!isNode(t)) return;
        if (t.isConnected === false) return;
        if (this.rowDrawerEl && this.rowDrawerEl.contains(t)) return;
        if (
          isEl(t) &&
          t.closest(".og-row-expand,.og-cal-chip,.og-kanban-card,.og-gallery-card,.og-popover")
        )
          return;
        this.closeRowDrawer();
      };
      (activeDocument.addEventListener("click", outside), (this.rowDrawerOutsideHandler = outside));
    }
    closeRowDrawer(e) {
      const t = this.rowDrawerEl;
      if (t) t.remove();
      if (this.rowDrawerResizeObserver)
        (this.rowDrawerResizeObserver.disconnect(), (this.rowDrawerResizeObserver = null));
      if (this.rowDrawerKeyHandler)
        (activeDocument.removeEventListener("keydown", this.rowDrawerKeyHandler, !0),
          (this.rowDrawerKeyHandler = null));
      if (this.rowDrawerOutsideHandler)
        (activeDocument.removeEventListener("click", this.rowDrawerOutsideHandler),
          (this.rowDrawerOutsideHandler = null));
      const n = this.expandedRowId;
      ((this.rowDrawerEl = null), (this.expandedRowId = null));
      e || (n && this.loadedOnce && this.currentView().type === "table" && this.renderTable());
    }
    recordDisplayTitle(e) {
      const t =
        this.doc.columns.find((n) => n.type === "text" || n.type === "link") ?? this.doc.columns[0];
      const n = t ? W(t, cellValueOf(this.doc.columns, e, t)).trim() : "";
      return n || __t("未命名记录");
    }
    duplicateRowFromDrawer(e) {
      const res = Tt(this.doc, e);
      if (!res) return;
      ((this.editing = null),
        (this.focused = null),
        x(),
        k(),
        this.commit(res.doc, `dup:${e}`),
        this.openRowDrawer(res.row.id));
    }
    renderRowDrawer() {
      const el = this.rowDrawerEl;
      if (!el) return;
      const row = this.doc.rows.find((r) => r.id === this.expandedRowId);
      if (!row) {
        this.closeRowDrawer();
        return;
      }
      el.empty();
      const rowId = this.expandedRowId,
        head = el.createDiv({ cls: "og-rd-head" }),
        titleWrap = head.createDiv({ cls: "og-rd-titlewrap" });
      titleWrap.createDiv({ cls: "og-rd-title", text: this.recordDisplayTitle(row) });
      const actions = head.createDiv({ cls: "og-rd-actions" });
      const order = this.drawerRowOrder(),
        at = order.indexOf(rowId),
        nav = actions.createDiv({ cls: "og-rd-nav" }),
        makeNav = (delta, icon, active) => {
          const btn = nav.createEl("button", {
            cls: "og-icon-btn og-rd-action",
            type: "button",
            attr: {
              "aria-label": __t(delta < 0 ? "上一条记录" : "下一条记录"),
              title: __t(delta < 0 ? "上一条记录" : "下一条记录"),
            },
          });
          (btn.appendChild(v(icon)),
            (btn.disabled = !active),
            btn.addEventListener("click", () => this.navigateRowDrawer(delta)));
          return btn;
        };
      makeNav(-1, "chevronLeft", at > 0);
      makeNav(1, "chevronRight", at >= 0 && at < order.length - 1);
      const dup = actions.createEl("button", {
        cls: "og-icon-btn og-rd-action",
        type: "button",
        attr: { "aria-label": __t("复制记录"), title: __t("复制记录") },
      });
      (dup.appendChild(v("copy")),
        dup.addEventListener("click", () => this.duplicateRowFromDrawer(rowId)));
      const del = actions.createEl("button", {
        cls: "og-icon-btn og-rd-action is-danger",
        type: "button",
        attr: { "aria-label": __t("删除记录"), title: __t("删除记录") },
      });
      (del.appendChild(v("trash")),
        del.addEventListener("click", () => this.deleteRowWithUndo(rowId)));
      const close = actions.createEl("button", {
        cls: "og-icon-btn og-rd-close",
        type: "button",
        attr: { "aria-label": __t("收起记录"), title: __t("收起记录") },
      });
      (close.appendChild(v("x")), close.addEventListener("click", () => this.closeRowDrawer()));
      const body = el.createDiv({ cls: "og-rd-body" }),
        parentRow = row.parentId ? this.doc.rows.find((r) => r.id === row.parentId) : null;
      if (parentRow) {
        const pbar = body.createDiv({ cls: "og-rd-parent" });
        const pbtn = pbar.createEl("button", { cls: "og-rd-parent-btn", type: "button" });
        pbtn.appendChild(v("arrowLeft", "og-rd-parent-ic"));
        pbtn.createSpan({
          text: `${__t("父记录", "Parent")}：${this.recordDisplayTitle(parentRow)}`,
        });
        pbtn.addEventListener("click", () => this.openRowDrawer(parentRow.id));
      }
      const card = body.createDiv({ cls: "og-rd-card" });
      for (const col of this.doc.columns) {
        const field = card.createDiv({ cls: "og-rd-field" });
        const label = field.createEl("span", { cls: "og-rd-label" });
        (label.appendChild(v(B(col.type), "og-rd-type-ic")), label.createSpan({ text: col.name }));
        const value = field.createDiv({ cls: "og-rd-value" });
        buildRecordControl(
          value,
          col,
          col.type === "formula" ? cellValueOf(this.doc.columns, row, col) : row.cells[col.id],
          (colId, val) => this.updateRowCellInline(rowId, colId, val),
          null,
          this,
        );
      }
      const directChildren = this.doc.rows.filter((r) => r.parentId === rowId);
      const childSection = body.createDiv({ cls: "og-rd-children" });
      const childHead = childSection.createDiv({ cls: "og-rd-children-head" });
      childHead.createSpan({
        cls: "og-rd-children-title",
        text: `${__t("子记录", "Sub-records")} · ${directChildren.length}`,
      });
      const childAdd = childHead.createEl("button", { cls: "og-rd-child-add", type: "button" });
      childAdd.appendChild(v("plus", "og-rd-child-add-ic"));
      childAdd.createSpan({ text: __t("添加子记录", "Add sub-record") });
      childAdd.addEventListener("click", () => this.addChildRow(rowId, { openDrawer: true }));
      const childList = childSection.createDiv({ cls: "og-rd-child-list" });
      if (!directChildren.length) {
        childList.createDiv({
          cls: "og-rd-child-empty",
          text: __t("暂无子记录", "No sub-records"),
        });
      } else {
        for (const child of directChildren) {
          const cbtn = childList.createEl("button", { cls: "og-rd-child", type: "button" });
          cbtn.createSpan({ cls: "og-rd-child-name", text: this.recordDisplayTitle(child) });
          const grandCount = this.doc.rows.filter((r) => r.parentId === child.id).length;
          if (grandCount) {
            cbtn.createSpan({
              cls: "og-rd-child-meta",
              text: `${grandCount} ${__t("子记录", "sub")}`,
            });
          }
          cbtn.appendChild(v("chevronRight", "og-rd-child-go"));
          cbtn.addEventListener("click", () => this.openRowDrawer(child.id));
        }
      }
      const fitTextareas = () =>
        el.querySelectorAll("textarea.og-rd-textarea").forEach(autosizeRecordTextarea);
      fitTextareas();
      if (this.rowDrawerResizeObserver) this.rowDrawerResizeObserver.disconnect();
      this.rowDrawerResizeObserver = null;
      if (typeof ResizeObserver === "function") {
        this.rowDrawerResizeObserver = new ResizeObserver(fitTextareas);
        this.rowDrawerResizeObserver.observe(el);
      }
    }
    updateRowCellInline(e, t, n) {
      const s = S(this.doc, e, t, n);
      if (s === this.doc) return;
      this.commit(s, `rowdetail:${e}:${t}`, { renderTable: !1 });
      const row = this.doc.rows.find((r) => r.id === e),
        col = this.doc.columns.find((r) => r.id === t);
      if (!row || !col) return;
      if (this.currentView().type !== "table") {
        this.renderTable();
      } else {
        if (!this.hiddenColumns.has(t) && this.gridWrapEl) {
          const td = this.gridWrapEl.querySelector(
            `tr.og-row[data-row-id="${F(e)}"] > td.og-cell[data-col-id="${F(t)}"]`,
          );
          if (td) {
            const fresh = this.buildCell(e, row.cells[t], col);
            td.replaceWith(fresh);
          }
          for (const fc of this.doc.columns) {
            if (fc.type !== "formula" || this.hiddenColumns.has(fc.id)) continue;
            const ftd = this.gridWrapEl.querySelector(
              `tr.og-row[data-row-id="${F(e)}"] > td.og-cell[data-col-id="${F(fc.id)}"]`,
            );
            ftd && ftd.replaceWith(this.buildCell(e, cellValueOf(this.doc.columns, row, fc), fc));
          }
          const tf = this.gridWrapEl.querySelector("tfoot.og-sum-foot");
          tf &&
            tf.replaceChildren(
              this.buildSummaryRow(
                this.visibleColumns(),
                _(this.doc, this.currentQueryState()),
              ),
            );
        }
        this.refreshTimestampCells(e);
      }
      if (this.rowDrawerEl && this.expandedRowId === e) {
        const titleEl = this.rowDrawerEl.querySelector(".og-rd-title");
        titleEl && (titleEl.textContent = this.recordDisplayTitle(row));
      }
    }
    onAddRow() {
      if (this.doc.columns.length === 0) {
        new E.Notice(
          __t("\u5148\u6DFB\u52A0\u4E00\u4E2A\u5B57\u6BB5\uFF0C\u518D\u6DFB\u52A0\u884C"),
        );
        return;
      }
      let e = me(this.doc);
      (this.expandGroupForRow(e.doc, e.row.id),
        this.commit(e.doc),
        window.setTimeout(() => {
          let t = this.firstVisibleColumn();
          if (!t) return;
          let n = this.gridWrapEl.querySelector(
            `.og-cell[data-row-id="${F(e.row.id)}"][data-col-id="${F(t.id)}"]`,
          );
          n && (n.scrollIntoView({ block: "nearest" }), this.focusCell(e.row.id, t.id));
        }, 0));
    }
    onAddColumn() {
      new Ne(
        this.app,
        (e) => {
          let t = Mt(this.doc, { name: e.name, type: e.type, options: e.options, formula: e.formula });
          this.commit(t.doc);
        },
        this.doc.columns.map((t) => t.name),
        this.doc.columns,
      ).open();
    }
    promptRenameColumn(e) {
      let t = this.doc.columns.find((n) => n.id === e);
      t &&
        new Q(this.app, {
          title: __t("\u91CD\u547D\u540D\u5B57\u6BB5"),
          label: __t("\u5B57\u6BB5\u540D\u79F0"),
          value: t.name,
          onSubmit: (n) => {
            this.commit(St(this.doc, e, n));
          },
        }).open();
    }
    openOptionsModal(e) {
      new Fe(this.app, this.doc, e, (t) => {
        this.commit(t, `options:${e}`);
      }).open();
    }
    openCondFormatModal() {
      new CondFormatModal(
        this.app,
        this.doc.columns,
        this.conditionalFormats || [],
        (rules) => {
          this.conditionalFormats = rules;
          (this.persistViewState(), this.renderTable());
        },
      ).open();
    }
    promptFormulaColumn(e) {
      const col = this.doc.columns.find((c) => c.id === e);
      if (!col || col.type !== "formula") return;
      new Q(this.app, {
        title: __t("编辑公式"),
        label: __t("公式"),
        value: col.formula ?? "",
        placeholder: __t("例如 {单价} * {数量}", "e.g. {Price} * {Qty}"),
        validate: (v) => validateFormulaExpression(this.doc.columns, v, e),
        onSubmit: (v) => {
          const next = setColumnFormula(this.doc, e, v);
          next !== this.doc && this.commit(next, `formula:${e}`);
        },
      }).open();
    }
    changeType(e, t) {
      let n = this.doc.columns.find((a) => a.id === e);
      if (!n) return;
      let s = Ft(this.doc, e, t);
      if (s === this.doc) return;
      this.commit(s);
      if (
        this.summaries[e] &&
        !summarizeOptions({ type: t }).some((o) => o.key === this.summaries[e])
      ) {
        (delete this.summaries[e],
          this.persistViewState(),
          this.renderTable(),
          this.renderToolbarState(),
          this.renderFooter());
      }
      let r = __t(se[n.type]),
        l = __t(se[t]);
      if (t === "select" || t === "multiselect") {
        let a = s.columns.find((c) => c.id === e)?.options?.length ?? 0;
        new E.Notice(
          CURRENT_LANG === "en"
            ? `Field changed from "${r}" to "${l}" and generated ${a} options (edit them via ⋮ → Manage options).`
            : `\u5B57\u6BB5\u5DF2\u4ECE\u300C${r}\u300D\u8F6C\u4E3A\u300C${l}\u300D\uFF0C\u751F\u6210\u4E86 ${a} \u4E2A\u9009\u9879\uFF08\u53EF\u5728 \u22EE \u83DC\u5355\u300C\u7BA1\u7406\u9009\u9879\u300D\u4E2D\u7F16\u8F91\uFF09`,
        );
      } else
        new E.Notice(
          CURRENT_LANG === "en"
            ? `Field changed from "${r}" to "${l}".`
            : `\u5B57\u6BB5\u5DF2\u4ECE\u300C${r}\u300D\u8F6C\u4E3A\u300C${l}\u300D`,
        );
    }
    deleteColumnWithConfirm(e) {
      let t = this.doc.columns.find((r) => r.id === e);
      if (!t) return;
      let n = this.doc.rows.some(
          (r) => r.cells[e] !== void 0 && r.cells[e] !== null && r.cells[e] !== "",
        ),
        s = () => {
          (this.groupBy === e && (this.groupBy = null),
            (this.filterGroup = pruneFilterTree(this.filterGroup, (r) => r !== e)),
            (this.sorts = this.sorts.filter((r) => r.columnId !== e)),
            delete this.summaries[e],
            (this.conditionalFormats = (this.conditionalFormats || []).filter((r) => r.columnId !== e)),
            this.hiddenColumns.delete(e),
            this.collapsedGroups.forEach((r) => {
              r.startsWith(`${e}|`) && this.collapsedGroups.delete(r);
            }),
            this.persistViewState(),
            this.renderToolbarState());
        };
      if (!n) {
        (s(), this.commit(Qe(this.doc, e)));
        return;
      }
      new Q(this.app, {
        title:
          CURRENT_LANG === "en"
            ? `Delete field "${t.name}"`
            : `\u5220\u9664\u5B57\u6BB5\u300C${t.name}\u300D`,
        label: __t("\u786E\u8BA4"),
        placeholder: __t(
          "\u8F93\u5165 \u5220\u9664 \u786E\u8BA4\uFF08\u6B64\u5B57\u6BB5\u5DF2\u6709\u6570\u636E\uFF0C\u5220\u9664\u540E\u53EF\u64A4\u9500\uFF09",
        ),
        confirmLabel: __t("\u5220\u9664\u5B57\u6BB5"),
        validate: (r) =>
          r === __t("\u5220\u9664")
            ? null
            : __t("\u8BF7\u8F93\u5165\u300C\u5220\u9664\u300D\u786E\u8BA4"),
        onSubmit: () => {
          (s(), this.commit(Qe(this.doc, e)));
        },
      }).open();
    }
    deleteRowsWithUndo(e) {
      const roots = Array.from(e instanceof Set ? e : e || []).filter((id) =>
        this.doc.rows.some((r) => r.id === id),
      );
      if (roots.length === 0) return;
      const ids = rowSubtreeIdSet(this.doc.rows, roots);
      if (ids.size === 1) {
        this.deleteRowWithUndo(roots[0]);
        return;
      }
      (x(), (this.editing = null));
      ids.forEach((id) => this.selectedRows.delete(id));
      this.clearCellSelection();
      this.commit(Dt(this.doc, ids));
      new E.Notice(
        CURRENT_LANG === "en"
          ? `Deleted ${ids.size} rows (including sub-records, undoable)`
          : `\u5DF2\u5220\u9664 ${ids.size} \u884C\uFF08\u542B\u5B50\u8BB0\u5F55\uFF0C\u53EF\u64A4\u9500\uFF09`,
        2e3,
      );
    }
    deleteRowWithUndo(e) {
      (this.selectedRows.delete(e), this.clearCellSelection());
      const ids = rowSubtreeIdSet(this.doc.rows, [e]);
      if (ids.size === 0) return;
      let t = this.doc.columns[0];
      if (this.doc.columns.length > 0) {
        const hasContent = Array.from(ids).some((id) => {
          const n = this.doc.rows.find((r) => r.id === id);
          return (
            n &&
            this.doc.columns.some((r) => {
              let l = n.cells[r.id];
              return l != null && l !== "" && !(Array.isArray(l) && l.length === 0);
            })
          );
        });
        hasContent &&
          t &&
          new E.Notice(
            ids.size > 1
              ? CURRENT_LANG === "en"
                ? `Deleted ${ids.size} rows including sub-records (undoable)`
                : `\u5DF2\u5220\u9664 ${ids.size} \u884C\uFF08\u542B\u5B50\u8BB0\u5F55\uFF0C\u53EF\u64A4\u9500\uFF09`
              : __t("\u5DF2\u5220\u9664\u4E00\u884C\uFF08\u53EF\u7528\u64A4\u9500\u6062\u590D\uFF09"),
            2e3,
          );
      }
      this.commit(Dt(this.doc, ids));
    }
    toggleSort(e, t) {
      let n = this.sorts.findIndex((s) => s.columnId === e);
      n >= 0 && this.sorts[n].dir === t
        ? this.sorts.splice(n, 1)
        : n >= 0
          ? this.sorts.splice(n, 1, { columnId: e, dir: t })
          : this.sorts.unshift({ columnId: e, dir: t });
      (this.persistViewState(),
        this.renderToolbarState(),
        this.renderTable(),
        this.renderFooter());
    }
    startColumnResize(e, t) {
      if (e.button !== 0) return;
      (e.preventDefault(), e.stopPropagation());
      let n = e.clientX,
        s = t.width,
        r = s,
        l = this.visibleColumns(),
        a = l.findIndex((m) => m.id === t.id),
        c = this.colGroupEl?.children[a + 1],
        d = this.colGroupEl?.parentElement,
        u = ot + lt + l.reduce((m, g) => m + g.width, 0);
      ((this.resizingColumn = !0), activeDocument.body.classList.add("og-resizing"));
      let h = (m) => {
          let g = m.clientX - n;
          ((r = Math.max(qe, Math.min(ze, Math.round(s + g)))),
            c && (c.style.width = `${r}px`),
            d && (d.style.width = `${u - s + r}px`));
        },
        p = () => {
          (activeDocument.removeEventListener("mousemove", h),
            activeDocument.removeEventListener("mouseup", p),
            activeDocument.body.classList.remove("og-resizing"),
            (this.resizingColumn = !1),
            r !== s && this.commit(At(this.doc, t.id, r)));
        };
      (activeDocument.addEventListener("mousemove", h), activeDocument.addEventListener("mouseup", p));
    }
    uniqueExportPath(e) {
      let t = this.file,
        n = t && t.parent && t.parent.path && t.parent.path !== "/" ? t.parent.path : "",
        s = t?.basename || __t("\u8868\u683C"),
        r = s,
        l = 1;
      for (;;) {
        let a = `${r}.${e}`,
          c = (0, E.normalizePath)(n ? `${n}/${a}` : a);
        if (!this.app.vault.getAbstractFileByPath(c)) return { path: c, baseName: r };
        ((r = `${s} ${l}`), (l += 1));
      }
    }
    async pickExportPath(e, t) {
      let n = null;
      try {
        let s = window.require("electron");
        n = s?.remote?.dialog || null;
      } catch { /* ignore */ }
      if (!n) {
        try {
          n = window.require("@electron/remote")?.dialog || null;
        } catch { /* ignore */ }
      }
      if (!n || typeof n.showSaveDialog !== "function") return;
      let s = await n.showSaveDialog({
        title: __t("\u5BFC\u51FA\u591A\u7EF4\u8868\u683C"),
        defaultPath: `${t}.${e}`,
        filters:
          e === "zip"
            ? [{ name: __t("ZIP \u538B\u7F29\u5305"), extensions: ["zip"] }]
            : [{ name: __t("Excel \u5DE5\u4F5C\u7C3F"), extensions: ["xlsx"] }],
      });
      if (!s || s.canceled || !s.filePath) return null;
      return s.filePath;
    }
    async exportXlsx() {
      if (!this.file) return;
      if (!this.loadedOnce || this.loadError) {
        new E.Notice(
          __t(
            "\u5F53\u524D\u8868\u683C\u5C1A\u672A\u6210\u529F\u52A0\u8F7D\uFF0C\u65E0\u6CD5\u5BFC\u51FA",
          ),
        );
        return;
      }
      if (this.exporting) return;
      if (this.doc.columns.length === 0) {
        new E.Notice(__t("\u5148\u6DFB\u52A0\u5B57\u6BB5\uFF0C\u518D\u5BFC\u51FA"));
        return;
      }
      this.exporting = !0;
      try {
        let e = this.doc,
          t = Ut(e, this.file.basename),
          n = t.byteLength > rt,
          s = n ? "zip" : "xlsx",
          l = this.file.basename || __t("\u8868\u683C"),
          i = await this.pickExportPath(s, l);
        if (i === null) return;
        let r,
          a = t;
        if (typeof i == "string") r = i;
        else {
          let c = this.uniqueExportPath(s);
          ((r = c.path), (l = c.baseName));
        }
        if (n) a = (await qt(t, `${l}.xlsx`, { threshold: 0 })).data;
        if (typeof i == "string") window.require("fs").writeFileSync(r, Buffer.from(a));
        else {
          let c = new ArrayBuffer(a.byteLength);
          (new Uint8Array(c).set(a), await this.app.vault.createBinary(r, c));
        }
        if (n) {
          let d = (t.byteLength / 1048576).toFixed(1);
          new E.Notice(
            CURRENT_LANG === "en"
              ? `Table is large (XLSX ${d} MB); exported ZIP containing XLSX: ${r}`
              : `\u8868\u683C\u8F83\u5927\uFF08XLSX ${d} MB\uFF09\uFF0C\u5DF2\u5BFC\u51FA ZIP\uFF08\u5185\u542B XLSX\uFF09\uFF1A${r}`,
            5e3,
          );
        } else
          new E.Notice(
            CURRENT_LANG === "en" ? `Exported XLSX: ${r}` : `\u5DF2\u5BFC\u51FA XLSX\uFF1A${r}`,
            4500,
          );
      } catch (e) {
        new E.Notice(
          CURRENT_LANG === "en"
            ? `Export failed: ${e instanceof Error ? e.message : String(e)}`
            : `\u5BFC\u51FA\u5931\u8D25\uFF1A${e instanceof Error ? e.message : String(e)}`,
          6e3,
        );
      } finally {
        this.exporting = !1;
      }
    }
    focusSearch() {
      (this.searchEl?.focus(), this.searchEl?.select());
    }
    revealSearchRow(rowId, query) {
      if (!this.doc?.rows?.some((r) => r.id === rowId)) return;
      if (this.searchEl) {
        this.query = query || "";
        this.searchEl.value = this.query;
      }
      this.renderTable();
      this.renderFooter();
      this.openRowDrawer(rowId);
      const rowEl = this.gridWrapEl?.querySelector(
        `tr.og-row[data-row-id="${F(rowId)}"]`,
      );
      if (rowEl) {
        rowEl.scrollIntoView({ block: "center" });
        rowEl.classList.add("is-search-hit");
        window.setTimeout(() => rowEl.classList.remove("is-search-hit"), 1800);
      }
    }
  };
function at(o) {
  let i = activeDocument.createElement("col");
  return ((i.style.width = `${o}px`), i);
}
function ct(o) {
  let i = activeDocument.createElement("div");
  return ((i.className = o), i);
}
function Ve(o, i) {
  let e = activeDocument.createElement("span");
  return ((e.className = `og-pill og-opt-${i}`), (e.textContent = o), (e.title = o), e);
}
function F(o) {
  return typeof CSS < "u" && typeof CSS.escape == "function"
    ? CSS.escape(o)
    : o.replace(/["\\]/g, "\\$&");
}
const CondFormatModal = class extends O.Modal {
  constructor(app, columns, rules, onChange) {
    super(app);
    this.columns = columns;
    this.rules = rules.map((r) => ({ ...r }));
    this.onChange = onChange;
    this.selectedColor = j[0];
  }
  opLabel(col, op) {
    return Se(col.type).find((o) => o.op === op)?.label ?? op;
  }
  colorLabel(color) {
    const labels = {
      blue: ["蓝色", "Blue"],
      green: ["绿色", "Green"],
      yellow: ["黄色", "Yellow"],
      orange: ["橙色", "Orange"],
      red: ["红色", "Red"],
      purple: ["紫色", "Purple"],
      pink: ["粉色", "Pink"],
      teal: ["青色", "Teal"],
      gray: ["灰色", "Gray"],
    };
    return labels[color] ? __t(labels[color][0], labels[color][1]) : color;
  }
  ruleDesc(rule) {
    const col = this.columns.find((c) => c.id === rule.columnId);
    if (!col) return __t("（字段已删除）", "(field removed)");
    const op = this.opLabel(col, rule.op);
    const noVal = rule.op === "isEmpty" || rule.op === "notEmpty" || rule.op === "isTrue" || rule.op === "isFalse";
    let valueText = String(rule.value ?? "");
    if (col.type === "select" || col.type === "multiselect") {
      const opt = M(col, String(rule.value ?? ""));
      if (opt) valueText = opt.name;
    } else if (col.type === "checkbox" && typeof rule.value === "boolean")
      valueText = rule.value ? __t("已勾选", "checked") : __t("未勾选", "unchecked");
    return `${col.name} ${op}${noVal ? "" : ` ${valueText}`}`;
  }
  onOpen() {
    const { contentEl } = this;
    (this.modalEl.addClass("og-modal-shell"),
      this.titleEl.setText(__t("条件格式", "Conditional formatting")),
      contentEl.empty(),
      contentEl.addClass("og-modal"),
      contentEl.addClass("og-cf-modal"));
    const rulesBox = contentEl.createDiv({ cls: "og-cf-rules" });
    if (!this.rules.length) {
      rulesBox.createDiv({
        cls: "og-cf-empty",
        text: __t("还没有条件格式规则", "No conditional formatting rules yet"),
      });
    } else {
      for (const rule of this.rules) {
        const row = rulesBox.createDiv({ cls: "og-cf-rule" });
        row.createSpan({ cls: `og-cf-dot og-swatch-${rule.color}` });
        row.createSpan({ cls: "og-cf-rule-text", text: this.ruleDesc(rule) });
        const del = row.createEl("button", {
          cls: "og-cf-del",
          type: "button",
          text: __t("删除", "Remove"),
        });
        del.addEventListener("click", () => {
          this.rules = this.rules.filter((r) => r.id !== rule.id);
          this.onChange(this.rules.slice());
          this.onOpen();
        });
      }
    }
    const form = contentEl.createDiv({ cls: "og-cf-form" });
    form.createDiv({ cls: "og-cf-form-title", text: __t("新增规则", "Add a rule") });
    const fields = form.createDiv({ cls: "og-cf-fields" });
    const colSel = fields.createEl("select", { cls: "og-cf-select og-cf-col" });
    for (const col of this.columns) {
      colSel.createEl("option", { text: col.name, value: col.id });
    }
    const opSel = fields.createEl("select", { cls: "og-cf-select og-cf-op" });
    const valWrap = fields.createDiv({ cls: "og-cf-valwrap" });
    const colorRow = form.createDiv({ cls: "og-cf-colors" });
    const curCol = () => this.columns.find((c) => c.id === colSel.value) || this.columns[0];
    const curOp = () => Se(curCol()?.type || "text").find((o) => o.op === opSel.value) || { op: opSel.value, needsValue: "text" };
    const syncOp = () => {
      const col = curCol();
      const ops = Se(col?.type || "text");
      opSel.empty();
      for (const o of ops) opSel.createEl("option", { text: o.label, value: o.op });
      syncVal();
    };
    const syncVal = () => {
      valWrap.empty();
      const col = curCol(),
        op = curOp();
      if (!col || op.needsValue === "none") return;
      if (op.needsValue === "option" || col.type === "select" || col.type === "multiselect") {
        const sel = valWrap.createEl("select", { cls: "og-cf-select og-cf-val" });
        for (const o of col.options ?? []) sel.createEl("option", { text: o.name, value: o.id });
        return;
      }
      const type = op.needsValue === "number" ? "number" : col.type === "date" ? "date" : "text";
      valWrap.createEl("input", {
        cls: "og-modal-input og-cf-val",
        type,
        attr: { placeholder: __t("值", "Value") },
      });
    };
    colSel.addEventListener("change", syncOp);
    opSel.addEventListener("change", syncVal);
    syncOp();
    for (const color of j) {
      const btn = colorRow.createEl("button", {
        cls: `og-opt-swatch og-swatch-${color}${color === this.selectedColor ? " is-active" : ""}`,
        type: "button",
        attr: { "aria-label": this.colorLabel(color), title: this.colorLabel(color) },
      });
      btn.addEventListener("click", () => {
        this.selectedColor = color;
        colorRow.querySelectorAll(".og-opt-swatch").forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    }
    this.errorEl = form.createDiv({ cls: "og-modal-error" });
    const btns = form.createDiv({ cls: "og-modal-buttons" });
    btns.createEl("button", { cls: "og-btn", type: "button", text: __t("关闭", "Close") }).addEventListener("click", () => this.close());
    btns.createEl("button", { cls: "og-btn mod-cta", type: "button", text: __t("添加", "Add") }).addEventListener("click", () => {
      const col = curCol();
      if (!col) {
        this.errorEl.setText(__t("请先添加字段", "Add a field first"));
        return;
      }
      if (this.rules.length >= 30) {
        this.errorEl.setText(__t("最多添加 30 条规则", "Up to 30 rules are supported"));
        return;
      }
      const op = curOp();
      let value = "";
      const vEl = valWrap.querySelector(".og-cf-val");
      if (op.needsValue !== "none") {
        value = vEl ? vEl.value.trim() : "";
        if (value === "") {
          this.errorEl.setText(__t("请填写比较值", "Enter a value"));
          return;
        }
      }
      this.rules = [
        ...this.rules,
        { id: D("cf"), columnId: col.id, op: op.op, value, color: this.selectedColor },
      ];
      this.onChange(this.rules.slice());
      this.onOpen();
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
function parseDelimitedText(input, delim) {
  let text = String(input ?? "");
  text.charCodeAt(0) === 0xfeff && (text = text.slice(1));
  const rows = [];
  let row = [],
    field = "",
    inQuotes = !1,
    unclosed = !1;
  const pushField = () => (row.push(field), (field = ""));
  const pushRow = () => {
    (pushField(), rows.push(row), (row = []));
  };
  for (let i = 0; i < text.length; ) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') ((field += '"'), (i += 2));
        else ((inQuotes = !1), (i += 1));
      } else ((field += ch), (i += 1));
      continue;
    }
    if (ch === '"' && field === "") {
      ((inQuotes = !0), (i += 1));
      continue;
    }
    if (ch === delim) {
      (pushField(), (i += 1));
      continue;
    }
    if (ch === "\r" || ch === "\n") {
      (pushRow(), ch === "\r" && text[i + 1] === "\n" ? (i += 2) : (i += 1));
      continue;
    }
    ((field += ch), (i += 1));
  }
  inQuotes && (unclosed = !0);
  (field !== "" || row.length > 0) && pushRow();
  const cleaned = rows.filter((r) => r.some((c) => String(c).trim() !== ""));
  return { rows: cleaned, unclosed };
}
function detectDelimiter(text) {
  const sample = String(text ?? "").slice(0, 65536);
  let best = ",",
    bestScore = 0;
  for (const delim of [",", "\t", ";"]) {
    const { rows } = parseDelimitedText(sample, delim);
    if (!rows.length) continue;
    const freq = new Map();
    for (const row of rows) freq.set(row.length, (freq.get(row.length) || 0) + 1);
    let mode = 1,
      hits = 0;
    for (const [count, n] of freq) if (count > mode && n >= hits) ((mode = count), (hits = n));
    const score = mode > 1 ? mode * hits : 0;
    if (score > bestScore) ((best = delim), (bestScore = score));
  }
  return best;
}
const CSV_TRUE = new Set(["true", "yes", "y", "是", "对", "✓", "✔", "√"]),
  CSV_FALSE = new Set(["false", "no", "n", "否", "错", "✗", "✘", "×"]);
function parseCsvNumber(raw) {
  const rawText = String(raw).trim();
  if (!/^[+-]?(?:(?:0|[1-9]\d*)|(?:[1-9]\d{0,2}(?:,\d{3})+))(?:\.\d+)?$/.test(rawText)) return null;
  const n = Number(rawText.replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}
function parseCsvDate(raw) {
  const m = String(raw).trim().match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (!m) return null;
  const y = Number(m[1]),
    mo = Number(m[2]),
    d = Number(m[3]);
  if (y < 1000 || y > 9999 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return `${String(y).padStart(4, "0")}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function buildImportGridDoc(inputRows, hasHeader) {
  if (!inputRows.length) return { error: __t("文件为空或没有可导入的数据", "The file is empty or has no data") };
  const rawRows = inputRows
    .map((r) => r.map((c) => String(c ?? "").trim()))
    .filter((r) => r.some((c) => c !== ""));
  if (!rawRows.length) return { error: __t("文件为空或没有可导入的数据", "The file is empty or has no data") };
  const headerRow = hasHeader ? rawRows[0] : null;
  const dataRows = hasHeader ? rawRows.slice(1) : rawRows;
  let colCount = 0;
  for (const r of rawRows) colCount = Math.max(colCount, r.length);
  while (colCount > 0) {
    const last = colCount - 1;
    if (headerRow && headerRow[last] !== "") break;
    if (dataRows.some((r) => (r[last] ?? "") !== "")) break;
    colCount -= 1;
  }
  if (colCount === 0) return { error: __t("没有找到有效的列", "No columns found") };
  if (colCount > 200) return { error: __t("列数过多（最多 200 列）", "Too many columns (max 200)") };
  if (dataRows.length > 5e4) return { error: __t("行数过多（最多 50000 行）", "Too many rows (max 50000)") };
  const usedNames = new Set(),
    columns = [],
    colTypes = [];
  for (let c = 0; c < colCount; c++) {
    let base = headerRow && headerRow[c] ? headerRow[c] : "";
    base = base.replace(/\s+/g, " ").trim();
    if (!base) base = CURRENT_LANG === "en" ? `Column ${c + 1}` : `列 ${c + 1}`;
    let name = base,
      k = 2;
    while (usedNames.has(name)) ((name = `${base} ${k}`), (k += 1));
    usedNames.add(name);
    const vals = [];
    for (const r of dataRows) {
      const v = r[c] ?? "";
      v !== "" && vals.push(v);
    }
    let type = "text",
      kind = "text";
    if (vals.length) {
      if (vals.every((v) => CSV_TRUE.has(v.toLowerCase()) || CSV_FALSE.has(v.toLowerCase()))) {
        ((type = "checkbox"), (kind = "checkbox"));
      } else if (vals.every((v) => parseCsvDate(v) !== null)) {
        ((type = "date"), (kind = "date"));
      } else if (vals.every((v) => parseCsvNumber(v) !== null)) {
        ((type = "number"), (kind = "number"));
      }
    }
    const col = ee(name, type);
    (columns.push(col), colTypes.push(kind));
  }
  const rows = [];
  for (const r of dataRows) {
    if (r.every((v) => (v ?? "") === "")) continue;
    const cells = {};
    for (let c = 0; c < columns.length; c++) {
      const raw = r[c] ?? "";
      if (raw === "") continue;
      const kind = colTypes[c];
      if (kind === "number") cells[columns[c].id] = parseCsvNumber(raw);
      else if (kind === "date") cells[columns[c].id] = parseCsvDate(raw);
      else if (kind === "checkbox") cells[columns[c].id] = CSV_TRUE.has(raw.toLowerCase());
      else cells[columns[c].id] = raw;
    }
    rows.push({ id: D("r"), cells });
  }
  const doc = {
    format: "obsidian-grid",
    version: 1,
    columns,
    rows,
    views: [{ id: Jt, name: __t("表格", "Table"), type: "table" }],
  };
  return { doc, stats: { rows: rows.length, columns: columns.length } };
}
function buildCsvGridDoc(text, delim, hasHeader) {
  const { rows: parsedAll, unclosed } = parseDelimitedText(text, delim);
  const res = buildImportGridDoc(parsedAll, hasHeader);
  return res.error ? res : { ...res, unclosed };
}
// ---- XLSX 导入：ZIP 读取使用标准 Web API（DecompressionStream），OOXML 由轻量扫描解析，无第三方依赖 ----
const XLSX_DATE_BUILTINS = new Set([14, 15, 16, 17, 18, 19, 20, 21, 22, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 45, 46, 47, 50, 51, 52, 53, 54, 55, 56, 57, 58]),
  XLSX_DATETIME_BUILTINS = new Set([18, 19, 20, 21, 22, 45, 46, 47]),
  XLSX_MAX_UNCOMPRESSED_BYTES = 256 * 1024 * 1024;
function xlsxTooLargeError() {
  return new Error(__t("XLSX 内容过大，无法导入", "The XLSX content is too large to import"));
}
function decodeXmlText(s) {
  return String(s ?? "").replace(/&(#x[0-9a-fA-F]+|#X[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (m, code) => {
    if (code[0] === "#") {
      const cp = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      if (!Number.isFinite(cp) || cp < 0 || cp > 0x10ffff) return "";
      try {
        return String.fromCodePoint(cp);
      } catch {
        return "";
      }
    }
    return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[code] ?? m;
  });
}
function parseXmlAttrs(raw) {
  const attrs = {},
    re = /([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let m;
  for (; (m = re.exec(raw)); ) {
    const key = m[1].includes(":") ? m[1].slice(m[1].indexOf(":") + 1) : m[1];
    attrs[key] = decodeXmlText(m[2] ?? m[3] ?? "");
  }
  return attrs;
}
function scanXmlElements(xml, tagName, onElement) {
  const tag = `(?:[A-Za-z0-9_]+:)?${tagName}`,
    re = new RegExp(`<${tag}(?=[\\s/>])([^>]*?)(?:\\/>|>([\\s\\S]*?)<\\/${tag}>)`, "g");
  let m;
  for (; (m = re.exec(String(xml ?? ""))); ) onElement(parseXmlAttrs(m[1]), m[2] ?? "");
}
function collectXmlText(inner) {
  const cleaned = String(inner ?? "").replace(/<(?:[A-Za-z0-9_]+:)?rPh\b[^>]*>[\s\S]*?<\/(?:[A-Za-z0-9_]+:)?rPh>/g, "");
  let out = "",
    m;
  const re = /<(?:[A-Za-z0-9_]+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?t>/g;
  for (; (m = re.exec(cleaned)); ) out += decodeXmlText(m[1]);
  return out;
}
function readZipDirectory(bytes) {
  const len = bytes.length;
  if (len < 22) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = len - 22; i >= Math.max(0, len - 65557); i--) {
    if (view.getUint32(i, !0) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return null;
  const count = view.getUint16(eocd + 10, !0),
    cdOffset = view.getUint32(eocd + 16, !0);
  if (count === 0xffff || cdOffset === 0xffffffff || cdOffset >= len) return null;
  const entries = new Map(),
    td = new TextDecoder("utf-8");
  let p = cdOffset;
  for (let n = 0; n < count; n++) {
    if (p + 46 > len || view.getUint32(p, !0) !== 0x02014b50) return null;
    const method = view.getUint16(p + 10, !0),
      compSize = view.getUint32(p + 20, !0),
      uncompSize = view.getUint32(p + 24, !0),
      nameLen = view.getUint16(p + 28, !0),
      extraLen = view.getUint16(p + 30, !0),
      commentLen = view.getUint16(p + 32, !0),
      localOffset = view.getUint32(p + 42, !0);
    if (p + 46 + nameLen > len || compSize === 0xffffffff || localOffset === 0xffffffff) return null;
    const name = td.decode(bytes.subarray(p + 46, p + 46 + nameLen));
    entries.set(name, { method, compSize, uncompSize, localOffset });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}
function findZipKey(entries, name) {
  if (entries.has(name)) return name;
  const lower = name.toLowerCase();
  for (const key of entries.keys()) if (key.toLowerCase() === lower) return key;
  return null;
}
async function readZipEntry(bytes, entries, name, budget) {
  const key = findZipKey(entries, name);
  if (!key) return null;
  const e = entries.get(key),
    view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength),
    invalid = () => new Error(__t("XLSX 文件已损坏，无法读取", "The XLSX file is corrupted and cannot be read")),
    limit = budget ? budget.remaining : XLSX_MAX_UNCOMPRESSED_BYTES;
  if (e.uncompSize > limit) throw xlsxTooLargeError();
  if (e.localOffset + 30 > bytes.length || view.getUint32(e.localOffset, !0) !== 0x04034b50) throw invalid();
  const start = e.localOffset + 30 + view.getUint16(e.localOffset + 26, !0) + view.getUint16(e.localOffset + 28, !0),
    end = start + e.compSize;
  if (end > bytes.length) throw invalid();
  const data = bytes.subarray(start, end);
  if (e.method === 0) {
    if (data.length > limit) throw xlsxTooLargeError();
    budget && (budget.remaining -= data.length);
    return data;
  }
  if (e.method !== 8) throw new Error(__t("XLSX 使用了不支持的压缩方式", "The XLSX uses an unsupported compression method"));
  if (typeof DecompressionStream != "function")
    throw new Error(__t("当前环境不支持解压 XLSX", "XLSX decompression is not supported in this environment"));
  const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw")),
    reader = stream.getReader(),
    chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > limit) {
      try {
        await reader.cancel();
      } catch {}
      throw xlsxTooLargeError();
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) (out.set(chunk, offset), (offset += chunk.length));
  budget && (budget.remaining -= total);
  return out;
}
function resolveXlsxPath(baseDir, target) {
  let t = String(target || "").replace(/\\/g, "/");
  if (t.startsWith("/")) return t.slice(1);
  const parts = (baseDir ? baseDir.split("/") : []).concat(t.split("/")),
    out = [];
  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") out.pop();
    else out.push(part);
  }
  return out.join("/");
}
function classifyXlsxDateFormat(fmtId, code) {
  if (XLSX_DATE_BUILTINS.has(fmtId)) return XLSX_DATETIME_BUILTINS.has(fmtId) ? "datetime" : "date";
  if (code == null) return null;
  const fmt = String(code);
  if (!fmt || /^\s*general\s*$/i.test(fmt)) return null;
  const stripped = fmt
    .replace(/"[^"]*"/g, "")
    .replace(/\\./g, "")
    .replace(/_.|\*./g, "")
    .replace(/\[[^\]]*\]/g, (m) => (/^\[(h+|m+|s+)\]$/i.test(m) ? "h" : ""));
  if (!/[ymdhs]/i.test(stripped)) return null;
  return /[hs]/i.test(stripped) || /am\/pm|a\/p/i.test(stripped) ? "datetime" : "date";
}
function parseXlsxStyles(xml) {
  if (!xml) return () => null;
  const customFmt = new Map(),
    xfFmt = [],
    cellXfs = String(xml).match(/<(?:[A-Za-z0-9_]+:)?cellXfs\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?cellXfs>/);
  scanXmlElements(xml, "numFmt", (attrs) => {
    if (attrs.numFmtId != null) customFmt.set(Number(attrs.numFmtId), attrs.formatCode || "");
  });
  cellXfs &&
    scanXmlElements(cellXfs[1], "xf", (attrs) => {
      xfFmt.push(attrs.numFmtId != null ? Number(attrs.numFmtId) : 0);
    });
  return (styleIdx) => {
    if (!Number.isInteger(styleIdx) || styleIdx < 0 || styleIdx >= xfFmt.length) return null;
    const id = xfFmt[styleIdx];
    return classifyXlsxDateFormat(id, customFmt.get(id));
  };
}
function parseXlsxSharedStrings(xml) {
  const list = [];
  xml &&
    scanXmlElements(xml, "si", (_attrs, inner) => {
      list.push(collectXmlText(inner));
    });
  return list;
}
function excelSerialToDateTime(serial, date1904, withTime) {
  if (!Number.isFinite(serial) || serial < 0 || serial > 2958466) return null;
  let days = Math.floor(serial),
    frac = serial - days;
  if (!date1904 && days === 60) return null; // Excel 的 1900-02-29 并不存在
  let ms = date1904
    ? Date.UTC(1904, 0, 1) + days * 86400000
    : Date.UTC(1899, 11, 31) + days * 86400000 - (days > 60 ? 86400000 : 0);
  let sec = Math.round(frac * 86400);
  if (sec >= 86400) ((sec -= 86400), (ms += 86400000));
  const d = new Date(ms),
    year = d.getUTCFullYear();
  if (!Number.isFinite(ms) || year > 9999 || (year < 1900 && days !== 0)) return null;
  const pad = (n) => String(n).padStart(2, "0"),
    datePart = `${year}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  if (!withTime) return datePart;
  const hh = Math.floor(sec / 3600),
    mm = Math.floor((sec % 3600) / 60),
    ss = sec % 60,
    timePart = `${pad(hh)}:${pad(mm)}` + (ss ? `:${pad(ss)}` : "");
  return days === 0 ? timePart : `${datePart} ${timePart}`;
}
function plainXlsxNumberText(rawText) {
  if (!/[eE]/.test(rawText)) return rawText;
  const m = /^([+-]?)(\d+)(?:\.(\d+))?[eE]([+-]?\d+)$/.exec(rawText);
  if (!m) return rawText;
  const exp = Number(m[4]);
  if (!Number.isInteger(exp) || Math.abs(exp) > 308) return rawText;
  const digits = m[2] + (m[3] || ""),
    point = m[2].length + exp;
  let out;
  if (point <= 0) out = "0." + "0".repeat(-point) + digits;
  else if (point >= digits.length) out = digits + "0".repeat(point - digits.length);
  else out = digits.slice(0, point) + "." + digits.slice(point);
  if (out.includes(".")) out = out.replace(/0+$/, "").replace(/\.$/, "");
  out = out.replace(/^0+(?=\d)/, "");
  if (!out) return rawText;
  return (m[1] === "-" ? "-" : m[1] === "+" ? "+" : "") + out;
}
function readXlsxCellValue(attrs, inner, ctx) {
  const t = attrs.t || "n";
  if (t === "inlineStr") {
    const isMatch = inner && inner.match(/<(?:[A-Za-z0-9_]+:)?is\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?is>/);
    return isMatch ? collectXmlText(isMatch[1]) : "";
  }
  const vMatch = inner && inner.match(/<(?:[A-Za-z0-9_]+:)?v(?:\s[^>]*)?>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?v>/);
  if (!vMatch) return "";
  const raw = decodeXmlText(vMatch[1]);
  if (t === "s") {
    const rawIdx = raw.trim();
    const idx = rawIdx === "" ? NaN : Number(rawIdx);
    return Number.isInteger(idx) && idx >= 0 && idx < ctx.sharedStrings.length ? ctx.sharedStrings[idx] : "";
  }
  if (t === "b") {
    const b = raw.trim().toLowerCase();
    return b === "1" || b === "true" ? "true" : "false";
  }
  if (t === "e") return "";
  if (t === "str") return raw;
  if (t === "d") return raw.trim();
  const rawText = raw.trim();
  if (!rawText) return "";
  const num = Number(rawText);
  if (!Number.isFinite(num)) return rawText;
  const kind = ctx.dateKindOfStyle(attrs.s != null ? Number(attrs.s) : 0);
  if (kind === "date" || kind === "datetime") {
    const text = excelSerialToDateTime(num, ctx.date1904, kind === "datetime");
    if (text) return text;
  }
  return plainXlsxNumberText(rawText);
}
function parseXlsxSheetRows(xml, ctx) {
  const sdMatch = String(xml ?? "").match(/<(?:[A-Za-z0-9_]+:)?sheetData\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?sheetData>/);
  if (!sdMatch) return [];
  const rows = [];
  scanXmlElements(sdMatch[1], "row", (_rowAttrs, rowInner) => {
    const cells = [];
    scanXmlElements(rowInner, "c", (attrs, cellInner) => {
      let col = cells.length;
      if (attrs.r) {
        const m = /^([A-Z]+)\d+$/i.exec(attrs.r.trim());
        if (m) {
          col = 0;
          const letters = m[1].toUpperCase();
          for (let k = 0; k < letters.length; k++) col = col * 26 + (letters.charCodeAt(k) - 64);
          col -= 1;
        }
      }
      if (col >= 0 && col < 16384) cells[col] = readXlsxCellValue(attrs, cellInner, ctx);
    });
    for (let k = 0; k < cells.length; k++) if (cells[k] === void 0) cells[k] = "";
    rows.push(cells);
  });
  return rows;
}
async function parseXlsxWorkbook(bytes) {
  const invalid = () =>
    new Error(__t("不是有效的 XLSX 文件（文件可能已损坏）", "Not a valid XLSX file (it may be corrupted)"));
  if (!bytes || bytes.length < 4) throw invalid();
  if (bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0)
    throw new Error(
      __t(
        "不支持加密工作簿或旧版 .xls；请在 Excel 中另存为未加密的 .xlsx 或 CSV",
        "Encrypted workbooks and legacy .xls are not supported; save as an unencrypted .xlsx or CSV from Excel",
      ),
    );
  const entries = readZipDirectory(bytes);
  if (!entries) throw invalid();
  const td = new TextDecoder("utf-8"),
    budget = { remaining: XLSX_MAX_UNCOMPRESSED_BYTES },
    readText = async (name) => {
      const data = await readZipEntry(bytes, entries, name, budget);
      return data ? td.decode(data) : null;
    };
  let wbPath = "xl/workbook.xml";
  const rootRels = await readText("_rels/.rels");
  rootRels &&
    scanXmlElements(rootRels, "Relationship", (attrs) => {
      /\/officeDocument$/.test(attrs.Type || "") && attrs.Target && (wbPath = resolveXlsxPath("", attrs.Target));
    });
  const wbXml = await readText(wbPath);
  if (!wbXml)
    throw new Error(__t("不是有效的 XLSX 文件（缺少工作簿内容）", "Not a valid XLSX file (workbook content is missing)"));
  const slash = wbPath.lastIndexOf("/"),
    wbDir = slash >= 0 ? wbPath.slice(0, slash) : "",
    wbFile = slash >= 0 ? wbPath.slice(slash + 1) : wbPath,
    rels = new Map();
  const relsXml = await readText((wbDir ? wbDir + "/" : "") + "_rels/" + wbFile + ".rels");
  relsXml &&
    scanXmlElements(relsXml, "Relationship", (attrs) => {
      attrs.Id && rels.set(attrs.Id, { target: attrs.Target || "", type: attrs.Type || "" });
    });
  const relTarget = (suffix, fallback) => {
    for (const rel of rels.values()) if (rel.type.endsWith(suffix) && rel.target) return resolveXlsxPath(wbDir, rel.target);
    return resolveXlsxPath(wbDir, fallback);
  };
  let date1904 = !1;
  scanXmlElements(wbXml, "workbookPr", (attrs) => {
    date1904 = attrs.date1904 === "1" || attrs.date1904 === "true";
  });
  const ctx = {
    sharedStrings: parseXlsxSharedStrings(await readText(relTarget("/sharedStrings", "sharedStrings.xml"))),
    dateKindOfStyle: parseXlsxStyles(await readText(relTarget("/styles", "styles.xml"))),
    date1904,
  };
  const sheetDefs = [];
  scanXmlElements(wbXml, "sheet", (attrs) => {
    const rel = attrs.id ? rels.get(attrs.id) : null;
    if (!rel || !rel.target) return;
    if (rel.type && !rel.type.endsWith("/worksheet")) return;
    sheetDefs.push({
      name: attrs.name || `Sheet${sheetDefs.length + 1}`,
      hidden: !!attrs.state && attrs.state !== "visible",
      path: resolveXlsxPath(wbDir, rel.target),
    });
  });
  if (!sheetDefs.length) throw new Error(__t("工作簿中没有可用的工作表", "The workbook has no sheets"));
  const sheetXmls = [];
  for (const def of sheetDefs) {
    const xml = await readText(def.path);
    if (!xml) throw new Error(__t("读取工作表失败", "Failed to read worksheet"));
    sheetXmls.push(xml);
  }
  const sheets = sheetDefs.map((def, idx) => {
    let cached = null;
    return {
      name: def.name,
      hidden: def.hidden,
      getRows: () => (cached ? cached : (cached = parseXlsxSheetRows(sheetXmls[idx], ctx))),
    };
  });
  return { sheets };
}
function buildXlsxGridDoc(book, sheetIndex, hasHeader) {
  if (!book || !Array.isArray(book.sheets) || !book.sheets.length)
    return { error: __t("工作簿中没有可用的工作表", "The workbook has no sheets") };
  const rawIdx = Number.isFinite(Number(sheetIndex)) ? Math.floor(Number(sheetIndex)) : 0,
    idx = Math.max(0, Math.min(rawIdx, book.sheets.length - 1)),
    rows = book.sheets[idx].getRows();
  return buildImportGridDoc(rows, hasHeader);
}
function appendHighlightedTerms(el, text, terms) {
  const lower = text.toLowerCase(),
    ranges = [];
  for (const t of terms) {
    if (!t) continue;
    let idx = 0;
    while ((idx = lower.indexOf(t, idx)) !== -1) {
      (ranges.push([idx, idx + t.length]), (idx += Math.max(1, t.length)));
    }
  }
  if (!ranges.length) {
    el.appendText(text);
    return;
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [a, b] of ranges) {
    const last = merged[merged.length - 1];
    last && a <= last[1] ? (last[1] = Math.max(last[1], b)) : merged.push([a, b]);
  }
  let pos = 0;
  for (const [a, b] of merged) {
    a > pos && el.appendText(text.slice(pos, a));
    el.createEl("mark", { text: text.slice(a, b) });
    pos = b;
  }
  pos < text.length && el.appendText(text.slice(pos));
}
function searchSnippet(text, terms, radius = 34) {
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i !== -1 && (at === -1 || i < at)) at = i;
  }
  if (text.length <= radius * 2 + 8 || at === -1) return text.length > radius * 2 ? text.slice(0, radius * 2) + "…" : text;
  const start = Math.max(0, at - radius),
    end = Math.min(text.length, at + radius * 2);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}
const GlobalSearchModal = class extends O.Modal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.query = "";
    this.terms = [];
    this.results = [];
    this.activeIndex = -1;
    this.searchTimer = null;
    this.token = 0;
    this.loading = !1;
  }
  onOpen() {
    const { contentEl } = this;
    (this.modalEl.addClass("og-modal-shell"),
      this.titleEl.setText(__t("全局搜索多维表格", "Search all grids")),
      contentEl.empty(),
      contentEl.addClass("og-modal"),
      contentEl.addClass("og-gs-modal"));
    const wrap = contentEl.createDiv({ cls: "og-gs-input-wrap" });
    wrap.appendChild(v("search", "og-search-icon"));
    this.inputEl = wrap.createEl("input", {
      cls: "og-gs-input",
      type: "search",
      attr: {
        placeholder: __t("搜索所有多维表格中的内容…", "Search across all grids…"),
        "aria-label": __t("全局搜索多维表格", "Search all grids"),
      },
    });
    this.metaEl = contentEl.createDiv({ cls: "og-gs-meta" });
    this.listEl = contentEl.createDiv({ cls: "og-gs-list" });
    this.metaEl.setText(
      __t(
        "用空格分隔多个关键词可同时匹配；回车打开第一条，↑↓ 切换。",
        "Separate keywords with spaces to match all of them; Enter opens the first hit, ↑↓ to move.",
      ),
    );
    this.listEl.createDiv({
      cls: "og-gs-empty",
      text: __t("输入关键词开始搜索所有 .grid 文件。", "Type a keyword to search all .grid files."),
    });
    this.inputEl.addEventListener("input", () => {
      this.query = this.inputEl.value;
      this.searchTimer && window.clearTimeout(this.searchTimer);
      this.searchTimer = window.setTimeout(() => this.runSearch(), 160);
    });
    this.inputEl.addEventListener("keydown", (ev) => this.onKeydown(ev));
    this.inputEl.focus();
  }
  onKeydown(ev) {
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      if (!this.results.length) return;
      ev.preventDefault();
      const dir = ev.key === "ArrowDown" ? 1 : -1;
      let next = this.activeIndex + dir;
      if (next < 0) next = this.results.length - 1;
      if (next >= this.results.length) next = 0;
      this.setActive(next);
      return;
    }
    if (ev.key === "Enter") {
      if (!this.results.length) return;
      ev.preventDefault();
      this.openResult(this.activeIndex >= 0 ? this.activeIndex : 0);
    }
  }
  setActive(i) {
    this.activeIndex = i;
    this.listEl.querySelectorAll(".og-gs-item").forEach((el, idx) => {
      el.classList.toggle("is-active", idx === i);
      if (idx === i) el.scrollIntoView({ block: "nearest" });
    });
  }
  rowTitle(doc, row) {
    const firstText = doc.columns.find((c) => c.type === "text");
    const candidates = firstText ? [firstText, ...doc.columns] : doc.columns;
    for (const col of candidates) {
      const text = W(col, cellValueOf(doc.columns, row, col)).trim();
      if (text) return text.replace(/\s+/g, " ").slice(0, 80);
    }
    return __t("（空记录）", "(empty row)");
  }
  openResult(i) {
    const hit = this.results[i];
    if (!hit) return;
    (this.close(), this.onPick(hit.path, hit.rowId, this.query.trim(), hit.sheetId));
  }
  async runSearch() {
    const rawQuery = this.query.trim();
    const token = ++this.token;
    if (!rawQuery) {
      this.results = [];
      this.activeIndex = -1;
      this.loading = !1;
      this.metaEl.setText(
        __t(
          "用空格分隔多个关键词可同时匹配；回车打开第一条，↑↓ 切换。",
          "Separate keywords with spaces to match all of them; Enter opens the first hit, ↑↓ to move.",
        ),
      );
      this.listEl.empty();
      this.listEl.createDiv({
        cls: "og-gs-empty",
        text: __t("输入关键词开始搜索所有 .grid 文件。", "Type a keyword to search all .grid files."),
      });
      return;
    }
    const terms = rawQuery.toLowerCase().split(/\s+/).filter(Boolean);
    this.loading = !0;
    this.results = [];
    this.activeIndex = -1;
    this.listEl.empty();
    this.listEl.createDiv({
      cls: "og-gs-empty",
      text: __t("正在搜索…", "Searching…"),
    });
    const files = this.app.vault
      .getFiles()
      .filter((f) => f.extension.toLowerCase() === "grid")
      .sort((a, b) =>
        a.basename.localeCompare(b.basename, "zh-Hans-CN", { numeric: !0, sensitivity: "base" }),
      );
    if (!files.length) {
      this.loading = !1;
      this.metaEl.setText("");
      this.listEl.empty();
      this.listEl.createDiv({
        cls: "og-gs-empty",
        text: __t("当前库里还没有 .grid 多维表格文件。", "This vault has no .grid files yet."),
      });
      return;
    }
    const results = [];
    let scanned = 0,
      skipped = 0,
      truncated = !1;
    for (let fi = 0; fi < files.length; fi++) {
      if (token !== this.token) return;
      const file = files[fi];
      let workbook = null;
      try {
        const parsed = De(await this.app.vault.cachedRead(file));
        workbook = parsed && parsed.workbook ? parsed.workbook : null;
      } catch {
        skipped += 1;
        continue;
      }
      scanned += 1;
      if (scanned === 1 || scanned % 8 === 0) {
        this.metaEl.setText(
          __t(
            `已搜索 ${scanned} / ${files.length} 个表格…`,
            `Searched ${scanned} / ${files.length} grids…`,
          ),
        );
        await new Promise((r) => window.setTimeout(r, 0));
        if (token !== this.token) return;
      }
      if (!workbook || !Array.isArray(workbook.sheets)) continue;
      for (const sheet of workbook.sheets) {
        if (token !== this.token) return;
        if (!sheet || !sheet.columns.length) continue;
        for (const row of sheet.rows) {
          if (token !== this.token) return;
          const cells = [];
          for (const col of sheet.columns) {
            const val = W(col, cellValueOf(sheet.columns, row, col));
            if (val.trim()) cells.push({ col, val, lv: val.toLowerCase() });
          }
          if (!cells.length) continue;
          let ok = !0,
            matched = [];
          for (const term of terms) {
            const hitCells = cells.filter((c) => c.lv.includes(term));
            if (!hitCells.length) {
              ok = !1;
              break;
            }
            for (const hc of hitCells) matched.includes(hc) || matched.push(hc);
          }
          if (!ok) continue;
          results.push({
            path: file.path,
            basename: file.basename,
            folder: file.parent && file.parent.path && file.parent.path !== "/" ? file.parent.path : "",
            sheetId: sheet.id,
            sheetName: sheet.name,
            rowId: row.id,
            title: this.rowTitle(sheet, row),
            matched,
          });
          if (results.length >= 200) {
            truncated = !0;
            break;
          }
        }
        if (truncated) break;
      }
      if (truncated) break;
    }
    if (token !== this.token) return;
    this.loading = !1;
    this.results = results;
    this.activeIndex = results.length ? 0 : -1;
    this.metaEl.setText(
      results.length
        ? __t(
            `找到 ${results.length} 条匹配${truncated ? "（仅显示前 200 条）" : ""}${skipped ? `，跳过 ${skipped} 个无法解析的文件` : ""}`,
            `${results.length} matches${truncated ? " (showing first 200)" : ""}${skipped ? `, skipped ${skipped} unreadable files` : ""}`,
          )
        : __t(
            `没有找到匹配记录${skipped ? `（跳过 ${skipped} 个无法解析的文件）` : ""}`,
            `No matches${skipped ? ` (skipped ${skipped} unreadable files)` : ""}`,
          ),
    );
    this.listEl.empty();
    if (!results.length) {
      this.listEl.createDiv({
        cls: "og-gs-empty",
        text: __t("换个关键词试试，或检查拼写。", "Try another keyword."),
      });
      return;
    }
    results.forEach((hit, idx) => {
      const item = this.listEl.createDiv({ cls: "og-gs-item" });
      idx === this.activeIndex && item.classList.add("is-active");
      const loc = item.createDiv({ cls: "og-gs-file" });
      loc.createSpan({ cls: "og-gs-file-name", text: hit.basename });
      if (hit.sheetName)
        loc.createSpan({ cls: "og-gs-sheet", text: hit.sheetName });
      loc.createSpan({
        cls: "og-gs-file-dir",
        text: hit.folder ? hit.folder : __t("库根目录", "Vault root"),
      });
      const titleEl = item.createDiv({ cls: "og-gs-title" });
      appendHighlightedTerms(titleEl, hit.title, terms);
      const snippetEl = item.createDiv({ cls: "og-gs-snippet" });
      const shown = hit.matched.slice(0, 2);
      shown.forEach((cell, ci) => {
        if (ci > 0) snippetEl.appendText("  ·  ");
        snippetEl.createSpan({
          cls: "og-gs-field",
          text: CURRENT_LANG === "en" ? `${cell.col.name}: ` : `${cell.col.name}：`,
        });
        appendHighlightedTerms(snippetEl, searchSnippet(cell.val, terms), terms);
      });
      if (hit.matched.length > 2)
        snippetEl.createSpan({
          cls: "og-gs-more",
          text: __t(` 等 ${hit.matched.length} 处`, ` +${hit.matched.length - 2} more`),
        });
      item.addEventListener("click", () => this.openResult(idx));
      item.addEventListener("mouseenter", () => this.setActive(idx));
    });
  }
  onClose() {
    (this.searchTimer && window.clearTimeout(this.searchTimer),
      (this.searchTimer = null),
      (this.token += 1),
      this.contentEl.empty());
  }
};
const CsvImportModal = class extends O.Modal {
  constructor(app, folder, onImport) {
    super(app);
    this.folder = folder || "";
    this.onImport = onImport;
    this.text = "";
    this.fileName = "";
    this.delimMode = "auto";
    this.hasHeader = !0;
    this.busy = !1;
    this.fileKind = "text";
    this.book = null;
    this.sheetIndex = 0;
  }
  readFileBuffer(buf) {
    const bytes = new Uint8Array(buf);
    if (bytes.length >= 2) {
      if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(buf);
      if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(buf);
    }
    try {
      return new TextDecoder("utf-8", { fatal: !0 }).decode(buf);
    } catch {
      try {
        return new TextDecoder("gb18030").decode(buf);
      } catch {
        return new TextDecoder("utf-8").decode(buf);
      }
    }
  }
  buildDoc() {
    if (this.fileKind === "xlsx") return buildXlsxGridDoc(this.book, this.sheetIndex, this.hasHeader);
    const text = this.text;
    if (!text.trim()) return { error: __t("文件为空或没有可导入的数据", "The file is empty or has no data") };
    const delim = this.delimMode === "auto" ? detectDelimiter(text) : this.delimMode;
    return buildCsvGridDoc(text, delim, this.hasHeader);
  }
  onOpen() {
    const { contentEl } = this;
    (this.modalEl.addClass("og-modal-shell"),
      this.titleEl.setText(__t("导入为新表格", "Import as new grid")),
      contentEl.empty(),
      contentEl.addClass("og-modal"),
      contentEl.addClass("og-csv-modal"));
    const pickRow = contentEl.createDiv({ cls: "og-csv-pick" });
    const fileInput = pickRow.createEl("input", {
      cls: "og-csv-file-input",
      type: "file",
      attr: {
        accept:
          ".csv,.tsv,.txt,.xlsx,text/csv,text/tab-separated-values,text/plain,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
    fileInput.style.display = "none";
    const pickBtn = pickRow.createEl("button", {
      cls: "og-btn",
      type: "button",
      text: __t("选择文件", "Choose file"),
    });
    pickBtn.addEventListener("click", () => fileInput.click());
    const pickName = pickRow.createSpan({ cls: "og-csv-filename" });
    pickRow.createDiv({
      cls: "og-csv-hint",
      text: __t(
        "支持 CSV / TSV / XLSX，可拖入文件；上限 20 MB / 50000 行 / 200 列。",
        "CSV / TSV / XLSX, drag-and-drop supported; max 20 MB / 50,000 rows / 200 columns.",
      ),
    });
    const options = contentEl.createDiv({ cls: "og-csv-options" });
    const headerLabel = options.createEl("label", { cls: "og-csv-check" });
    const headerChk = headerLabel.createEl("input", { type: "checkbox" });
    headerChk.checked = !0;
    headerLabel.createSpan({ text: __t("首行作为表头", "First row as header") });
    const delimWrap = options.createEl("label", { cls: "og-csv-field" });
    delimWrap.createSpan({ text: __t("分隔符", "Delimiter") });
    const delimSel = delimWrap.createEl("select", { cls: "og-cf-select og-csv-delim" });
    for (const [v, zh, en] of [
      ["auto", "自动识别", "Auto detect"],
      [",", "逗号 ( , )", "Comma ( , )"],
      ["\t", "制表符 ( Tab )", "Tab"],
      [";", "分号 ( ; )", "Semicolon ( ; )"],
    ])
      delimSel.createEl("option", { text: __t(zh, en), value: v });
    const sheetWrap = options.createEl("label", { cls: "og-csv-field og-csv-sheet" });
    sheetWrap.createSpan({ text: __t("工作表", "Sheet") });
    const sheetSel = sheetWrap.createEl("select", { cls: "og-cf-select og-csv-sheet-select" });
    sheetWrap.style.display = "none";
    const nameWrap = contentEl.createDiv({ cls: "og-csv-field og-csv-name-row" });
    nameWrap.createSpan({ text: __t("新表格名称", "New grid name") });
    const nameInput = nameWrap.createEl("input", {
      cls: "og-modal-input og-csv-name",
      type: "text",
      attr: { placeholder: __t("新表格", "New grid") },
    });
    const dest = contentEl.createDiv({
      cls: "og-csv-dest",
      text:
        __t("保存到：", "Save to: ") +
        (this.folder || __t("库根目录", "Vault root")) +
        __t("（同名自动另存）", " (same name gets a number)"),
    });
    const meta = contentEl.createDiv({ cls: "og-csv-meta" });
    const preview = contentEl.createDiv({ cls: "og-csv-preview" });
    this.errorEl = contentEl.createDiv({ cls: "og-modal-error" });
    let fileError = "",
      fileSeq = 0,
      loading = !1;
    const refresh = () => {
      meta.empty();
      preview.empty();
      this.errorEl.empty();
      if (loading) {
        preview.createDiv({
          cls: "og-csv-placeholder",
          text: __t("正在读取文件…", "Reading file…"),
        });
        importBtn.disabled = true;
        return;
      }
      if (fileError) {
        preview.createDiv({
          cls: "og-csv-placeholder",
          text: __t("无法预览该文件。", "Unable to preview this file."),
        });
        this.errorEl.setText(fileError);
        importBtn.disabled = true;
        return;
      }
      if (this.fileKind === "xlsx" ? !this.book : !this.text) {
        preview.createDiv({
          cls: "og-csv-placeholder",
          text: __t("尚未选择文件", "No file selected"),
        });
        importBtn.disabled = true;
        return;
      }
      const res = this.buildDoc();
      if (res.error) {
        importBtn.disabled = true;
        this.errorEl.setText(res.error);
        return;
      }
      importBtn.disabled = false;
      const typeNames = {
        text: __t("文本", "Text"),
        number: __t("数字", "Number"),
        date: __t("日期", "Date"),
        checkbox: __t("勾选", "Checkbox"),
      };
      meta.setText(
        __t(
          `共 ${res.stats.rows} 行、${res.stats.columns} 列`,
          `${res.stats.rows} rows, ${res.stats.columns} columns`,
        ),
      );
      if (res.unclosed)
        this.errorEl.setText(__t("检测到未闭合的引号，已按文件末尾补齐。", "Unclosed quote detected; closed at end of file."));
      const tbl = preview.createEl("table", { cls: "og-csv-table" });
      const thead = tbl.createEl("thead");
      const htr = thead.createEl("tr");
      for (const col of res.doc.columns.slice(0, 12)) {
        const th = htr.createEl("th");
        th.createSpan({ text: col.name });
        th.createSpan({ cls: "og-csv-type", text: typeNames[col.type] || col.type });
      }
      if (res.doc.columns.length > 12)
        htr.createEl("th", { cls: "og-csv-more", text: `+${res.doc.columns.length - 12}` });
      const tbody = tbl.createEl("tbody");
      for (const row of res.doc.rows.slice(0, 8)) {
        const tr = tbody.createEl("tr");
        for (const col of res.doc.columns.slice(0, 12)) {
          const v = row.cells[col.id];
          let text = "";
          if (v !== void 0) text = col.type === "checkbox" ? (v ? "✓" : "✗") : String(v);
          tr.createEl("td", { text });
        }
      }
    };
    const updateNamePlaceholder = () => {
      if (nameInput.value.trim()) return;
      const base = this.fileName || (CURRENT_LANG === "en" ? "Imported table" : "导入表格");
      nameInput.placeholder = base;
    };
    const resetFile = () => {
      this.text = "";
      this.fileKind = "text";
      this.book = null;
      this.sheetIndex = 0;
      this.fileName = "";
    };
    const syncControls = () => {
      const xlsx = this.fileKind === "xlsx";
      delimWrap.style.display = xlsx ? "none" : "";
      sheetSel.empty();
      if (xlsx && this.book) {
        sheetWrap.style.display = "";
        this.book.sheets.forEach((sheet, idx) => {
          sheetSel.createEl("option", { text: sheet.name, value: String(idx) });
        });
        sheetSel.value = String(this.sheetIndex);
      } else sheetWrap.style.display = "none";
    };
    const handleFile = async (file) => {
      if (!file) return;
      const seq = ++fileSeq;
      fileError = "";
      const rawName = file.name || "";
      let kind = "text";
      try {
        const ext = ((rawName.match(/\.([^.]+)$/) || [])[1] || "").toLowerCase();
        kind = ext === "xlsx" || ext === "xls" || ext === "xlsb" || ext === "ods" || ext === "numbers" ? "xlsx" : "text";
        resetFile();
        this.fileKind = kind;
        syncControls();
        nameInput.value = "";
        pickName.setText(rawName);
        if (file.size > 20 * 1024 * 1024) {
          fileError = __t("文件过大（上限 20 MB）", "File is too large (20 MB max)");
          refresh();
          return;
        }
        if (ext === "xls" || ext === "xlsb" || ext === "ods" || ext === "numbers") {
          throw new Error(
            __t("不支持该格式，请另存为 .xlsx 或 CSV 后再导入", "This format is not supported; save it as .xlsx or CSV first"),
          );
        }
        loading = !0;
        refresh();
        const buf = await file.arrayBuffer();
        if (seq !== fileSeq) return;
        if (ext === "xlsx") {
          const book = await parseXlsxWorkbook(new Uint8Array(buf));
          if (seq !== fileSeq) return;
          loading = !1;
          resetFile();
          this.fileKind = "xlsx";
          this.book = book;
          const firstVisible = book.sheets.findIndex((s) => !s.hidden);
          this.sheetIndex = firstVisible >= 0 ? firstVisible : 0;
          this.fileName = rawName.replace(/\.xlsx$/i, "").trim() || (CURRENT_LANG === "en" ? "Imported table" : "导入表格");
          pickName.setText(rawName);
          nameInput.value = this.fileName;
          updateNamePlaceholder();
          syncControls();
          refresh();
          return;
        }
        const text = this.readFileBuffer(buf);
        loading = !1;
        resetFile();
        this.fileKind = "text";
        this.text = text;
        this.fileName = rawName.replace(/\.(csv|tsv|txt)$/i, "").trim() || (CURRENT_LANG === "en" ? "Imported table" : "导入表格");
        pickName.setText(rawName);
        nameInput.value = this.fileName;
        updateNamePlaceholder();
        syncControls();
        refresh();
      } catch (err) {
        if (seq !== fileSeq) return;
        loading = !1;
        const msg = err instanceof Error ? err.message : String(err);
        resetFile();
        this.fileKind = kind;
        syncControls();
        pickName.setText(rawName);
        nameInput.value = "";
        fileError = kind === "xlsx"
          ? msg
          : CURRENT_LANG === "en"
            ? `Failed to read file: ${msg}`
            : `读取文件失败：${msg}`;
        refresh();
      }
    };
    fileInput.addEventListener("change", () => {
      handleFile(fileInput.files && fileInput.files[0]);
      fileInput.value = "";
    });
    const pickRowEl = contentEl.querySelector(".og-csv-pick");
    if (pickRowEl) {
      pickRowEl.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        pickRowEl.addClass("is-dragover");
      });
      pickRowEl.addEventListener("dragleave", () => pickRowEl.removeClass("is-dragover"));
      pickRowEl.addEventListener("drop", (ev) => {
        ev.preventDefault();
        pickRowEl.removeClass("is-dragover");
        const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
        handleFile(f);
      });
    }
    headerChk.addEventListener("change", () => {
      this.hasHeader = headerChk.checked;
      refresh();
    });
    delimSel.addEventListener("change", () => {
      this.delimMode = delimSel.value;
      refresh();
    });
    sheetSel.addEventListener("change", () => {
      this.sheetIndex = Math.max(0, Number(sheetSel.value) || 0);
      refresh();
    });
    const btns = contentEl.createDiv({ cls: "og-modal-buttons" });
    btns.createEl("button", { cls: "og-btn", type: "button", text: __t("取消", "Cancel") }).addEventListener("click", () => this.close());
    const importBtn = btns.createEl("button", {
      cls: "og-btn mod-cta",
      type: "button",
      text: __t("创建新表格", "Create new grid"),
    });
    importBtn.disabled = true;
    refresh();
    importBtn.addEventListener("click", async () => {
      if (this.busy) return;
      let name = nameInput.value.trim() || this.fileName || (CURRENT_LANG === "en" ? "Imported table" : "导入表格");
      name = name.replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || (CURRENT_LANG === "en" ? "Imported table" : "导入表格");
      const res = this.buildDoc();
      if (res.error) {
        this.errorEl.setText(res.error);
        return;
      }
      this.busy = !0;
      importBtn.disabled = !0;
      try {
        await this.onImport(name, res.doc);
        this.close();
      } catch (err) {
        this.busy = !1;
        importBtn.disabled = !1;
        this.errorEl.setText(
          CURRENT_LANG === "en"
            ? `Import failed: ${err instanceof Error ? err.message : String(err)}`
            : `导入失败：${err instanceof Error ? err.message : String(err)}`,
        );
      }
      this.busy = !1;
      importBtn.disabled = !1;
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
const TemplatePickerModal = class extends O.Modal {
  constructor(app, onPick, onImport) {
    super(app);
    this.onPick = onPick;
    this.onImport = onImport;
  }
  onOpen() {
    const { contentEl } = this;
    (this.modalEl.addClass("og-modal-shell"),
      this.titleEl.setText(__t("新建多维表格", "New grid")),
      contentEl.empty(),
      contentEl.addClass("og-modal"),
      contentEl.addClass("og-template-modal"));
    const items = [
      {
        id: "blank",
        icon: "table",
        name: __t("新建空白表格", "New blank grid"),
        desc: __t(
          "默认字段：名称、状态、标签、截止日期、备注。",
          "Default fields: Name, Status, Tags, Due date, Notes.",
        ),
      },
      {
        id: "import",
        icon: "upload",
        name: __t("导入", "Import"),
        desc: __t(
          "从 CSV / TSV / XLSX 文件创建新表格，自动识别字段类型。",
          "Create a new grid from a CSV / TSV / XLSX file with automatic field type detection.",
        ),
      },
    ];
    for (const item of items) {
      const btn = contentEl.createEl("button", { cls: "og-template-item", type: "button" });
      const ic = btn.createDiv({ cls: "og-template-ic" });
      ic.appendChild(v(item.icon));
      const body = btn.createDiv({ cls: "og-template-body" });
      body.createDiv({ cls: "og-template-name", text: item.name });
      body.createDiv({ cls: "og-template-desc", text: item.desc });
      btn.addEventListener("click", () => {
        this.close();
        item.id === "import" && this.onImport ? this.onImport() : this.onPick(item.id);
      });
    }
  }
  onClose() {
    this.contentEl.empty();
  }
};
const GRID_API_VERSION = 1;
class GridApiError extends Error {
  constructor(code, message, details) {
    super(message);
    this.name = "GridApiError";
    this.code = code;
    if (details !== void 0) this.details = details;
  }
}
function gridApiError(code, message, details) {
  return new GridApiError(code, message, details);
}
function gridApiErrorJson(e) {
  const code = e && e.code ? e.code : "INTERNAL";
  const message = e instanceof Error ? e.message : String(e);
  const out = { ok: !1, error: { code, message } };
  if (e && e.details !== void 0) out.error.details = e.details;
  return out;
}
function gridApiColumnSchema(col) {
  const out = { id: col.id, name: col.name, type: col.type };
  if (Array.isArray(col.options)) {
    out.options = col.options.map((o) => ({ id: o.id, name: o.name, color: o.color }));
  }
  if (col.type === "formula") out.formula = col.formula ?? "";
  return out;
}
function gridApiColumnsSchema(doc) {
  return doc.columns.map(gridApiColumnSchema);
}
function gridApiSerializeRow(doc, row) {
  const cells = {};
  const display = {};
  for (const col of doc.columns) {
    let value;
    try {
      value = col.type === "formula" ? cellValueOf(doc.columns, row, col) : row.cells[col.id];
    } catch (e) {
      value = null;
    }
    if (value === void 0 || (typeof value === "number" && Number.isNaN(value))) value = null;
    cells[col.id] = value;
    display[col.name] = W(col, value);
  }
  return {
    id: row.id,
    parentId: row.parentId || null,
    depth: rowDepthOf(doc.rows, row),
    cells,
    display,
  };
}
function gridApiResolveFile(plugin, target) {
  if (typeof target !== "string" || !target.trim()) {
    throw gridApiError("MISSING_FILE", "缺少目标 .grid 文件（file 或 path）");
  }
  const raw = target.trim().replace(/^!?\[\[/, "").replace(/\]\]$/, "").split("|")[0].trim();
  if (!raw) throw gridApiError("MISSING_FILE", "缺少目标 .grid 文件（file 或 path）");
  const vault = plugin.app.vault;
  let file = vault.getAbstractFileByPath(raw);
  if (!file && !raw.toLowerCase().endsWith("." + Pe)) {
    file = vault.getAbstractFileByPath(raw + "." + Pe);
  }
  if (file && file.extension && file.extension.toLowerCase() === Pe) return file;
  const needle = raw.replace(/\\/g, "/").replace(/\.grid$/i, "").toLowerCase();
  const matches = vault
    .getFiles()
    .filter((f) => f.extension.toLowerCase() === Pe)
    .filter((f) => {
      const pathNoExt = f.path.replace(/\.grid$/i, "").toLowerCase();
      return pathNoExt === needle || f.basename.toLowerCase() === needle;
    });
  if (matches.length === 1) return matches[0];
  if (matches.length > 1) {
    throw gridApiError("AMBIGUOUS_FILE", `找到多个匹配的 .grid 文件：${raw}`, {
      candidates: matches.map((f) => f.path),
    });
  }
  throw gridApiError("FILE_NOT_FOUND", `找不到 .grid 文件：${raw}`);
}
function gridApiFindOpenView(plugin, file) {
  for (const leaf of plugin.app.workspace.getLeavesOfType(Ee)) {
    const view = leaf.view;
    if (view && view.file && view.file.path === file.path && typeof view.commit === "function") {
      return view;
    }
  }
  return null;
}
function gridApiEnqueue(plugin, key, task) {
  if (!plugin._gridApiQueues) plugin._gridApiQueues = new Map();
  const previous = plugin._gridApiQueues.get(key) || Promise.resolve();
  const run = previous.catch(() => {}).then(task);
  plugin._gridApiQueues.set(key, run);
  const cleanup = () => {
    if (plugin._gridApiQueues.get(key) === run) plugin._gridApiQueues.delete(key);
  };
  run.then(cleanup, cleanup);
  return run;
}
function gridApiIsBlankDoc(doc) {
  return !doc.columns.length && !doc.rows.length;
}
function gridApiSheetInfo(sheet) {
  return { id: sheet.id, name: sheet.name };
}
function gridApiResolveSheet(workbook, sheetSpec) {
  const sheets = Array.isArray(workbook?.sheets) ? workbook.sheets : [];
  if (!sheets.length) {
    const empty = makeEmptySheetDoc();
    workbook.sheets = [empty];
    workbook.activeSheetId = empty.id;
    return empty;
  }
  if (sheetSpec === null || sheetSpec === void 0 || sheetSpec === "") {
    return sheets.find((s) => s.id === workbook.activeSheetId) || sheets[0];
  }
  const needle = String(sheetSpec).trim();
  const sheet =
    sheets.find((s) => s.id === sheetSpec) ||
    sheets.find((s) => s.name === sheetSpec) ||
    sheets.find((s) => s.name.trim().toLowerCase() === needle.toLowerCase());
  if (!sheet) {
    throw gridApiError("SHEET_NOT_FOUND", `找不到工作表：${sheetSpec}`, {
      sheets: sheets.map((s) => ({ id: s.id, name: s.name })),
    });
  }
  return sheet;
}
async function gridApiReadWorkbook(plugin, file) {
  const openView = gridApiFindOpenView(plugin, file);
  if (openView && openView.loadedOnce && !openView.loadError) {
    await openView.flushSave();
    if (typeof openView.syncActiveSheetToWorkbook === "function") openView.syncActiveSheetToWorkbook();
    if (openView.workbook) return { workbook: openView.workbook, view: openView };
    const record = sheetRecordFromDoc(openView.doc || {});
    const sheet = { format: "obsidian-grid", version: 1, ...record };
    const workbook = { format: "obsidian-grid", version: 2, activeSheetId: sheet.id, sheets: [sheet] };
    return { workbook, view: openView };
  }
  const text = await plugin.app.vault.read(file);
  const parsed = De(text);
  let workbook = parsed.workbook;
  if (parsed.blank && !(plugin.settings && plugin.settings.applyTemplateToBlank))
    workbook = emptyWorkbookDoc().workbook;
  if (!workbook || !Array.isArray(workbook.sheets) || !workbook.sheets.length)
    workbook = emptyWorkbookDoc().workbook;
  return { workbook, view: null };
}
async function gridApiReadDoc(plugin, file, options) {
  const opts = options || {};
  const { workbook, view } = await gridApiReadWorkbook(plugin, file);
  const sheet = gridApiResolveSheet(workbook, opts.sheet);
  const doc = Ze(sheet);
  return { doc, sheet, workbook, view };
}
async function gridApiPersistDoc(plugin, file, workbook, sheet, nextDoc, openView) {
  const nextSheet = {
    ...nextDoc,
    format: "obsidian-grid",
    version: 1,
    id: sheet.id,
    name: sheet.name || nextDoc.name,
  };
  if (openView && openView.file && openView.file.path === file.path) {
    if (openView.activeSheetId === sheet.id) {
      openView.commit(nextDoc);
      await openView.flushSave();
      if (openView.dirty) throw gridApiError("WRITE_FAILED", "写入 .grid 文件失败");
      return;
    }
    if (openView.workbook) {
      if (typeof openView.syncViewStateToDoc === "function") openView.syncViewStateToDoc();
      if (typeof openView.syncActiveSheetToWorkbook === "function") openView.syncActiveSheetToWorkbook();
      openView.workbook.sheets = (openView.workbook.sheets || []).map((s) =>
        s.id === sheet.id ? nextSheet : s,
      );
      openView.workbook.activeSheetId = openView.activeSheetId || openView.workbook.activeSheetId;
      openView.dirty = !0;
      await openView.flushSave();
      if (openView.dirty) throw gridApiError("WRITE_FAILED", "写入 .grid 文件失败");
      return;
    }
  }
  const activeId = workbook.activeSheetId;
  const sheets = (workbook.sheets || []).map((s) => (s.id === sheet.id ? nextSheet : s));
  const nextWorkbook = {
    ...workbook,
    sheets,
    activeSheetId: sheets.some((s) => s.id === activeId) ? activeId : sheets[0]?.id || sheet.id,
  };
  const text = Ye(serializeWorkbook(nextWorkbook));
  if (typeof plugin.app.vault.process === "function") {
    await plugin.app.vault.process(file, () => text);
  } else {
    await plugin.app.vault.modify(file, text);
  }
}
async function gridApiMutate(plugin, target, mutator, options) {
  const opts = options || {};
  const file = gridApiResolveFile(plugin, target);
  return gridApiEnqueue(plugin, file.path, async () => {
    const { doc, sheet, workbook, view } = await gridApiReadDoc(plugin, file, { sheet: opts.sheet });
    const result = mutator(doc, file, sheet);
    if (!result || !result.doc) throw gridApiError("INTERNAL", "写入操作没有返回文档");
    if (!opts.dryRun && result.doc !== doc) {
      await gridApiPersistDoc(plugin, file, workbook, sheet, result.doc, view);
    }
    const payload = result.payload || { ok: !0, path: file.path };
    if (opts.dryRun) payload.dry = !0;
    payload.sheet = gridApiSheetInfo(sheet);
    return payload;
  });
}
function gridApiFindColumn(doc, key) {
  if (typeof key !== "string" || !key.trim()) throw gridApiError("MISSING_COLUMN", "缺少字段名或字段 ID");
  const needle = key.trim();
  const col =
    doc.columns.find((c) => c.id === key) ||
    doc.columns.find((c) => c.name === key) ||
    doc.columns.find((c) => c.name.trim().toLowerCase() === needle.toLowerCase());
  if (!col) {
    throw gridApiError("UNKNOWN_COLUMN", `找不到字段：${key}`, {
      columns: doc.columns.map((c) => ({ id: c.id, name: c.name, type: c.type })),
    });
  }
  return col;
}
function gridApiFindRow(doc, rowId) {
  if (typeof rowId !== "string" || !rowId) throw gridApiError("MISSING_ROW", "缺少行 ID");
  const row = doc.rows.find((r) => r.id === rowId);
  if (!row) throw gridApiError("ROW_NOT_FOUND", `找不到行：${rowId}`);
  return row;
}
function gridApiIsReadOnlyType(type) {
  return (
    type === "formula" ||
    type === "autoNumber" ||
    type === "createdTime" ||
    type === "lastModifiedTime"
  );
}
function gridApiNormalizeCell(col, value) {
  if (gridApiIsReadOnlyType(col.type)) {
    throw gridApiError("READ_ONLY_FIELD", `字段「${col.name}」(${col.type}) 为只读，不能直接写入`);
  }
  if (value === null || value === void 0) return null;
  switch (col.type) {
    case "text": {
      if (typeof value === "string") return value.trim() === "" ? null : value;
      return String(value);
    }
    case "link":
    case "image":
    case "note": {
      const s = String(value).trim();
      return s === "" ? null : s;
    }
    case "number": {
      let n = NaN;
      if (typeof value === "number") n = value;
      else if (typeof value === "string" && value.trim() !== "") n = Number(value);
      if (!Number.isFinite(n)) {
        throw gridApiError("INVALID_VALUE", `字段「${col.name}」需要数字`);
      }
      return n;
    }
    case "progress": {
      let n = NaN;
      if (typeof value === "number") n = value;
      else if (typeof value === "string" && value.trim() !== "") n = Number(value.replace(/%$/, ""));
      if (!Number.isFinite(n)) {
        throw gridApiError("INVALID_VALUE", `字段「${col.name}」需要 0-100 的数字`);
      }
      return Math.max(0, Math.min(100, n));
    }
    case "checkbox": {
      if (typeof value === "boolean") return value;
      if (typeof value === "number" && (value === 0 || value === 1)) return value === 1;
      if (typeof value === "string") {
        const s = value.trim().toLowerCase();
        if (["true", "1", "yes", "y", "是", "✓", "已完成"].includes(s)) return true;
        if (["false", "0", "no", "n", "否", "✗", "未完成"].includes(s)) return false;
      }
      throw gridApiError("INVALID_VALUE", `字段「${col.name}」需要布尔值（true/false）`);
    }
    case "date": {
      const s = String(value).trim().replace(/[/.]/g, "-");
      if (s === "") return null;
      const m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (!m) throw gridApiError("INVALID_VALUE", `字段「${col.name}」需要 YYYY-MM-DD 日期`);
      const normalized = `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
      const d = new Date(`${normalized}T00:00:00`);
      if (
        Number.isNaN(d.getTime()) ||
        d.getFullYear() !== +m[1] ||
        d.getMonth() + 1 !== +m[2] ||
        d.getDate() !== +m[3]
      ) {
        throw gridApiError("INVALID_VALUE", `字段「${col.name}」日期无效：${value}`);
      }
      return normalized;
    }
    case "select": {
      if (typeof value !== "string") {
        throw gridApiError("INVALID_VALUE", `字段「${col.name}」需要选项名称或选项 ID`);
      }
      const s = value.trim();
      if (s === "") return null;
      const option =
        (col.options || []).find((o) => o.id === s) ||
        (col.options || []).find((o) => o.name.trim().toLowerCase() === s.toLowerCase());
      if (!option) {
        throw gridApiError("INVALID_OPTION", `字段「${col.name}」没有选项「${value}」`, {
          options: (col.options || []).map((o) => o.name),
        });
      }
      return option.id;
    }
    case "multiselect": {
      let list;
      if (Array.isArray(value)) list = value;
      else if (typeof value === "string") {
        const s = value.trim();
        if (s === "") return null;
        list = s.split(/\s*[,，、;；]\s*/).filter(Boolean);
      } else {
        throw gridApiError("INVALID_VALUE", `字段「${col.name}」需要选项数组或逗号分隔的选项名`);
      }
      const ids = [];
      for (const raw of list) {
        if (raw === null || raw === void 0) continue;
        const s = String(raw).trim();
        if (!s) continue;
        const option =
          (col.options || []).find((o) => o.id === s) ||
          (col.options || []).find((o) => o.name.trim().toLowerCase() === s.toLowerCase());
        if (!option) {
          throw gridApiError("INVALID_OPTION", `字段「${col.name}」没有选项「${raw}」`, {
            options: (col.options || []).map((o) => o.name),
          });
        }
        if (!ids.includes(option.id)) ids.push(option.id);
      }
      return ids.length ? ids : null;
    }
    default:
      throw gridApiError("UNSUPPORTED_FIELD", `暂不支持写入字段类型：${col.type}`);
  }
}
function gridApiNormalizeCells(doc, cells) {
  let source = cells;
  if (typeof source === "string") {
    try {
      source = JSON.parse(source);
    } catch (e) {
      throw gridApiError("INVALID_JSON", `cells 不是有效 JSON：${e instanceof Error ? e.message : String(e)}`);
    }
  }
  if (source === null || source === void 0) source = {};
  if (typeof source !== "object" || Array.isArray(source)) {
    throw gridApiError("INVALID_CELLS", "cells 必须是 { 字段名或字段ID: 值 } 对象");
  }
  const updates = [];
  const seen = new Set();
  for (const [key, value] of Object.entries(source)) {
    const col = gridApiFindColumn(doc, key);
    if (seen.has(col.id)) throw gridApiError("DUPLICATE_COLUMN", `同一字段被重复指定：${col.name}`);
    seen.add(col.id);
    updates.push({ col, value: gridApiNormalizeCell(col, value) });
  }
  return updates;
}
function gridApiApplyUpdates(doc, rowId, updates, now) {
  let next = doc;
  for (const { col, value } of updates) {
    next = S(next, rowId, col.id, value, now);
  }
  return next;
}
function gridApiCreateRow(doc, cells, index) {
  const now = new Date().toISOString();
  const updates = gridApiNormalizeCells(doc, cells);
  const added = me(doc, index, now);
  let next = added.doc;
  const rowId = added.row.id;
  for (const { col, value } of updates) {
    next = S(next, rowId, col.id, value, now);
  }
  return { doc: next, row: next.rows.find((r) => r.id === rowId) };
}
function gridApiCreateChildRow(doc, cells, parentKey) {
  const parentId = typeof parentKey === "string" ? parentKey.trim() : "";
  if (!parentId) throw gridApiError("INVALID_PARENT", "parent 必须是父记录的行 ID");
  const parent = doc.rows.find((r) => r.id === parentId);
  if (!parent) throw gridApiError("PARENT_NOT_FOUND", `找不到父记录：${parentKey}`);
  const now = new Date().toISOString();
  const updates = gridApiNormalizeCells(doc, cells);
  const added = insertChildRow(doc, parent.id, now);
  if (!added) throw gridApiError("PARENT_NOT_FOUND", `找不到父记录：${parentKey}`);
  let next = added.doc;
  const rowId = added.row.id;
  for (const { col, value } of updates) {
    next = S(next, rowId, col.id, value, now);
  }
  return { doc: next, row: next.rows.find((r) => r.id === rowId) };
}
function gridApiSetParent(doc, rowId, parentKey) {
  const existing = gridApiFindRow(doc, rowId);
  let parentId = null;
  if (parentKey !== null && parentKey !== void 0 && String(parentKey).trim() !== "") {
    const parent = doc.rows.find((r) => r.id === String(parentKey).trim());
    if (!parent) throw gridApiError("PARENT_NOT_FOUND", `找不到父记录：${parentKey}`);
    if (parent.id === existing.id)
      throw gridApiError("INVALID_PARENT", "记录不能作为自己的父记录");
    if (rowSubtreeIdSet(doc.rows, [existing.id]).has(parent.id))
      throw gridApiError("INVALID_PARENT", "不能移动到自己的子记录下");
    parentId = parent.id;
  }
  const next = moveRowToParent(doc, existing.id, parentId, existing.parentId || null);
  if (!next) throw gridApiError("INVALID_PARENT", "无法移动父记录");
  return { doc: next, row: next.rows.find((r) => r.id === existing.id) };
}
function gridApiUpdateRow(doc, rowId, cells) {
  const existing = gridApiFindRow(doc, rowId);
  const updates = gridApiNormalizeCells(doc, cells);
  const next = gridApiApplyUpdates(doc, existing.id, updates, new Date().toISOString());
  return { doc: next, row: next.rows.find((r) => r.id === rowId) };
}
function gridApiUpdateCell(doc, rowId, columnKey, value) {
  const existing = gridApiFindRow(doc, rowId);
  const col = gridApiFindColumn(doc, columnKey);
  const normalized = gridApiNormalizeCell(col, value);
  const next = S(doc, existing.id, col.id, normalized, new Date().toISOString());
  return { doc: next, row: next.rows.find((r) => r.id === rowId), column: col };
}
function gridApiDeleteRow(doc, rowId) {
  const existing = gridApiFindRow(doc, rowId);
  const deletedIds = Array.from(rowSubtreeIdSet(doc.rows, [existing.id]));
  return { doc: Lt(doc, existing.id), deleted: existing, deletedIds };
}
function gridApiResolveView(doc, spec) {
  const views = je(doc);
  if (spec === null || spec === void 0 || spec === "") return views[0];
  const needle = String(spec).trim();
  const view =
    views.find((v) => v.id === spec) ||
    views.find((v) => v.name === spec) ||
    views.find((v) => v.name.trim().toLowerCase() === needle.toLowerCase());
  if (!view) {
    throw gridApiError("VIEW_NOT_FOUND", `找不到视图：${spec}`, {
      views: views.map((v) => ({ id: v.id, name: v.name, type: v.type })),
    });
  }
  return view;
}
function gridApiParseNonNegativeInt(value, label, fallback) {
  if (value === null || value === void 0 || value === "") return fallback;
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(n) || n < 0) throw gridApiError("INVALID_PARAM", `${label} 必须是非负整数`);
  return n;
}
function gridApiQueryRows(doc, view, options) {
  const opts = options || {};
  const query = typeof opts.query === "string" ? opts.query : "";
  const state = {
    query,
    filterGroup: view.filterGroup ?? null,
    sorts: Array.isArray(view.sorts) ? view.sorts : view.sort ? [view.sort] : [],
  };
  let rows = _(doc, state);
  const total = rows.length;
  const offset = gridApiParseNonNegativeInt(opts.offset, "offset", 0);
  const limit = gridApiParseNonNegativeInt(opts.limit, "limit", total);
  rows = rows.slice(offset, offset + limit);
  return { rows, total, state };
}
function gridApiFormatMarkdownQuery(result) {
  const esc = (s) =>
    String(s ?? "")
      .replace(/\\/g, "\\\\")
      .replace(/\|/g, "\\|")
      .replace(/\r?\n/g, "<br>");
  const cols = result.columns || [];
  const rows = result.rows || [];
  const lines = [];
  lines.push(`| _row | ${cols.map((c) => esc(c.name)).join(" | ")} |`);
  lines.push(`| --- | ${cols.map(() => "---").join(" | ")} |`);
  for (const row of rows) {
    const vals = cols.map((c) => esc(row.display ? row.display[c.name] : ""));
    lines.push(`| ${esc(row.id)} | ${vals.join(" | ")} |`);
  }
  return lines.join("\n");
}
function createGridApi(plugin) {
  const api = {
    version: GRID_API_VERSION,
    describe() {
      return {
        ok: !0,
        plugin: "grid-multitable",
        apiVersion: GRID_API_VERSION,
        dataSource: ".grid file (single source of truth)",
        methods: [
          "describe()",
          "list({folder?})",
          "schema(file,{sheet?})",
          "query(file,{sheet?,view?,query?,limit?,offset?})",
          "addRow(file,cells,{sheet?,index?,parent?,dryRun?})",
          "updateRow(file,rowId,cells,{sheet?,dryRun?})",
          "updateCell(file,rowId,column,value,{sheet?,dryRun?})",
          "deleteRow(file,rowId,{sheet?,dryRun?})",
          "setParent(file,rowId,parent,{sheet?,dryRun?})",
          "batch(file,ops,{sheet?,dryRun?})",
        ],
        cli: [
          "grid-multitable:list",
          "grid-multitable:query",
          "grid-multitable:schema",
          "grid-multitable:add-row",
          "grid-multitable:update-row",
          "grid-multitable:update-cell",
          "grid-multitable:delete-row",
          "grid-multitable:set-parent",
          "grid-multitable:batch",
        ],
        notes: [
          "A .grid file is a workbook containing one or more independent sheets; pass sheet (name or ID) or omit it to use the active/first sheet.",
          "select/multiselect cells store option IDs; API accepts option names or IDs on write.",
          "formula, autoNumber, createdTime, lastModifiedTime are read-only.",
          "Rows support optional parentId for same-sheet parent/child records; pass parent (row ID) to addRow or use setParent, and deleteRow cascades to descendants.",
          "Use dry=1 with CLI or dryRun:true with API to preview writes without persisting.",
        ],
      };
    },
    async list(options) {
      const opts = options || {};
      const folder = String(opts.folder || "").trim().replace(/^\/+|\/+$/g, "").toLowerCase();
      const files = plugin.app.vault
        .getFiles()
        .filter((f) => f.extension.toLowerCase() === Pe && (!folder || f.path.toLowerCase().startsWith(folder + "/")))
        .sort((a, b) => a.path.localeCompare(b.path));
      const grids = [];
      for (const file of files) {
        try {
          const { workbook } = await gridApiReadWorkbook(plugin, file);
          const active = gridApiResolveSheet(workbook, null);
          const activeDoc = Ze(active);
          const activeViews = je(activeDoc).map((v) => ({ id: v.id, name: v.name, type: v.type }));
          const sheets = workbook.sheets.map((sh) => {
            const viewDoc = Ze(sh);
            return {
              id: sh.id,
              name: sh.name,
              rows: sh.rows.length,
              columns: sh.columns.length,
              views: je(viewDoc).map((v) => ({ id: v.id, name: v.name, type: v.type })),
            };
          });
          grids.push({
            path: file.path,
            name: file.basename,
            sheetCount: sheets.length,
            sheets,
            activeSheetId: active.id,
            rows: activeDoc.rows.length,
            columns: activeDoc.columns.length,
            views: activeViews,
          });
        } catch (e) {
          grids.push({ path: file.path, name: file.basename, error: e instanceof Error ? e.message : String(e) });
        }
      }
      return { ok: !0, count: grids.length, grids };
    },
    async schema(target, options) {
      const opts = options || {};
      const file = gridApiResolveFile(plugin, target);
      return gridApiEnqueue(plugin, file.path, async () => {
        const { doc, sheet, workbook } = await gridApiReadDoc(plugin, file, { sheet: opts.sheet });
        return {
          ok: !0,
          path: file.path,
          name: file.basename,
          sheet: gridApiSheetInfo(sheet),
          sheets: workbook.sheets.map((sh) => ({
            id: sh.id,
            name: sh.name,
            rows: sh.rows.length,
            columns: sh.columns.length,
          })),
          rowCount: doc.rows.length,
          columns: gridApiColumnsSchema(doc),
          views: je(doc),
        };
      });
    },
    async query(target, options) {
      const opts = options || {};
      const file = gridApiResolveFile(plugin, target);
      return gridApiEnqueue(plugin, file.path, async () => {
        const { doc, sheet } = await gridApiReadDoc(plugin, file, { sheet: opts.sheet });
        const view = gridApiResolveView(doc, opts.view);
        const { rows, total } = gridApiQueryRows(doc, view, opts);
        return {
          ok: !0,
          path: file.path,
          sheet: gridApiSheetInfo(sheet),
          view: { id: view.id, name: view.name, type: view.type },
          columns: gridApiColumnsSchema(doc),
          total,
          count: rows.length,
          rows: rows.map((r) => gridApiSerializeRow(doc, r)),
        };
      });
    },
    async addRow(target, cells, options) {
      const opts = options || {};
      const index =
        opts.index === null || opts.index === void 0 || opts.index === ""
          ? void 0
          : gridApiParseNonNegativeInt(opts.index, "index", 0);
      const parent = typeof opts.parent === "string" ? opts.parent.trim() : "";
      return gridApiMutate(
        plugin,
        target,
        (doc, file) => {
          const created = parent
            ? gridApiCreateChildRow(doc, cells, parent)
            : gridApiCreateRow(doc, cells, index);
          return {
            doc: created.doc,
            payload: {
              ok: !0,
              path: file.path,
              row: gridApiSerializeRow(created.doc, created.row),
              dry: !!opts.dryRun,
            },
          };
        },
        { dryRun: !!opts.dryRun, sheet: opts.sheet },
      );
    },
    async updateRow(target, rowId, cells, options) {
      const opts = options || {};
      return gridApiMutate(
        plugin,
        target,
        (doc, file) => {
          const updated = gridApiUpdateRow(doc, rowId, cells);
          return {
            doc: updated.doc,
            payload: {
              ok: !0,
              path: file.path,
              row: gridApiSerializeRow(updated.doc, updated.row),
              dry: !!opts.dryRun,
            },
          };
        },
        { dryRun: !!opts.dryRun, sheet: opts.sheet },
      );
    },
    async updateCell(target, rowId, column, value, options) {
      const opts = options || {};
      return gridApiMutate(
        plugin,
        target,
        (doc, file) => {
          const updated = gridApiUpdateCell(doc, rowId, column, value);
          return {
            doc: updated.doc,
            payload: {
              ok: !0,
              path: file.path,
              row: gridApiSerializeRow(updated.doc, updated.row),
              column: { id: updated.column.id, name: updated.column.name, type: updated.column.type },
              dry: !!opts.dryRun,
            },
          };
        },
        { dryRun: !!opts.dryRun, sheet: opts.sheet },
      );
    },
    async deleteRow(target, rowId, options) {
      const opts = options || {};
      return gridApiMutate(
        plugin,
        target,
        (doc, file) => {
          const deleted = gridApiDeleteRow(doc, rowId);
          return {
            doc: deleted.doc,
            payload: {
              ok: !0,
              path: file.path,
              deletedRowId: deleted.deleted.id,
              deletedRowIds: deleted.deletedIds || [deleted.deleted.id],
              dry: !!opts.dryRun,
            },
          };
        },
        { dryRun: !!opts.dryRun, sheet: opts.sheet },
      );
    },
    async setParent(target, rowId, parent, options) {
      const opts = options || {};
      return gridApiMutate(
        plugin,
        target,
        (doc, file) => {
          const moved = gridApiSetParent(doc, rowId, parent);
          return {
            doc: moved.doc,
            payload: {
              ok: !0,
              path: file.path,
              row: gridApiSerializeRow(moved.doc, moved.row),
              dry: !!opts.dryRun,
            },
          };
        },
        { dryRun: !!opts.dryRun, sheet: opts.sheet },
      );
    },
    async batch(target, ops, options) {
      const opts = options || {};
      let parsedOps = ops;
      if (typeof parsedOps === "string") {
        try {
          parsedOps = JSON.parse(parsedOps);
        } catch (e) {
          throw gridApiError("INVALID_JSON", `ops 不是有效 JSON：${e instanceof Error ? e.message : String(e)}`);
        }
      }
      if (!Array.isArray(parsedOps) || !parsedOps.length) {
        throw gridApiError("INVALID_BATCH", "ops 必须是非空数组");
      }
      return gridApiMutate(
        plugin,
        target,
        (doc, file) => {
          let current = doc;
          const results = [];
          for (let i = 0; i < parsedOps.length; i++) {
            const op = parsedOps[i];
            if (!op || typeof op !== "object" || Array.isArray(op)) {
              throw gridApiError("INVALID_OP", `ops[${i}] 必须是操作对象`);
            }
            if (op.op === "add-row") {
              const parent = typeof op.parent === "string" ? op.parent.trim() : "";
              const created = parent
                ? gridApiCreateChildRow(current, op.cells, parent)
                : gridApiCreateRow(current, op.cells, op.index);
              current = created.doc;
              results.push({ index: i, op: "add-row", row: gridApiSerializeRow(current, created.row) });
            } else if (op.op === "update-row") {
              const updated = gridApiUpdateRow(current, op.rowId, op.cells);
              current = updated.doc;
              results.push({ index: i, op: "update-row", row: gridApiSerializeRow(current, updated.row) });
            } else if (op.op === "update-cell") {
              const updated = gridApiUpdateCell(current, op.rowId, op.column, op.value);
              current = updated.doc;
              results.push({ index: i, op: "update-cell", row: gridApiSerializeRow(current, updated.row) });
            } else if (op.op === "delete-row") {
              const deleted = gridApiDeleteRow(current, op.rowId);
              current = deleted.doc;
              results.push({
                index: i,
                op: "delete-row",
                deletedRowId: deleted.deleted.id,
                deletedRowIds: deleted.deletedIds || [deleted.deleted.id],
              });
            } else if (op.op === "set-parent") {
              const moved = gridApiSetParent(current, op.rowId, op.parent);
              current = moved.doc;
              results.push({ index: i, op: "set-parent", row: gridApiSerializeRow(current, moved.row) });
            } else {
              throw gridApiError("INVALID_OP", `ops[${i}] 未知操作：${String(op.op)}`);
            }
          }
          return {
            doc: current,
            payload: {
              ok: !0,
              path: file.path,
              applied: results.length,
              results,
              dry: !!opts.dryRun,
            },
          };
        },
        { dryRun: !!opts.dryRun, sheet: opts.sheet },
      );
    },
  };
  return api;
}
function gridCliParseJson(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw gridApiError("MISSING_PARAM", `缺少 ${label} 参数`);
  }
  try {
    return JSON.parse(value);
  } catch (e) {
    throw gridApiError("INVALID_JSON", `${label} 不是有效 JSON：${e instanceof Error ? e.message : String(e)}`);
  }
}
function gridCliFile(params) {
  const target = params.file || params.path;
  if (!target) throw gridApiError("MISSING_PARAM", "缺少 file= 参数（文件名或路径）");
  return target;
}
function gridCliBool(value) {
  return value === !0 || value === "true" || value === "1" || value === "yes";
}
function gridCliJson(result) {
  return JSON.stringify(result, null, 2);
}
function gridCliWrap(fn) {
  return async (params) => {
    try {
      return await fn(params || {});
    } catch (e) {
      return gridCliJson(gridApiErrorJson(e));
    }
  };
}
function registerGridCliHandlers(plugin) {
  if (typeof plugin.registerCliHandler !== "function") return;
  const api = plugin.api;
  plugin.registerCliHandler(
    "grid-multitable:list",
    "List .grid files in the vault with row/column/view counts.",
    {
      folder: { value: "<folder>", description: "Only include grids under this vault folder" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      const result = await api.list({ folder: params.folder || "" });
      const format = String(params.format || "json").toLowerCase();
      if (format !== "json") throw gridApiError("INVALID_FORMAT", "list 仅支持 format=json");
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:query",
    "Query rows from a .grid file using a saved view's filter/sort.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      view: { value: "<view>", description: "View name or ID (default: first view)" },
      query: { value: "<text>", description: "Full-text search within the grid" },
      limit: { value: "<n>", description: "Maximum rows to return" },
      offset: { value: "<n>", description: "Rows to skip before returning" },
      format: { value: "json", description: "Output format: json or md" },
    },
    gridCliWrap(async (params) => {
      const result = await api.query(gridCliFile(params), {
        sheet: params.sheet,
        view: params.view,
        query: params.query,
        limit: params.limit,
        offset: params.offset,
      });
      const format = String(params.format || "json").toLowerCase();
      if (format === "md" || format === "markdown") return gridApiFormatMarkdownQuery(result);
      if (format !== "json") throw gridApiError("INVALID_FORMAT", "query 仅支持 format=json 或 format=md");
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:schema",
    "Show sheets, columns and views for a .grid file.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      const result = await api.schema(gridCliFile(params), { sheet: params.sheet });
      const format = String(params.format || "json").toLowerCase();
      if (format !== "json") throw gridApiError("INVALID_FORMAT", "schema 仅支持 format=json");
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:add-row",
    "Append (or insert) a row in a .grid file. cells is a JSON object keyed by column name or ID.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      cells: { value: "<json>", description: "JSON object of cell values, e.g. '{\"名称\":\"新任务\"}'" },
      index: { value: "<n>", description: "Optional zero-based insertion index (ignored when parent is set)" },
      parent: { value: "<row-id>", description: "Optional parent row ID to add this row as a sub-record" },
      dry: { description: "Preview the new row without writing to disk" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      const cells = gridCliParseJson(params.cells, "cells");
      const result = await api.addRow(gridCliFile(params), cells, {
        sheet: params.sheet,
        index: params.index,
        parent: params.parent,
        dryRun: gridCliBool(params.dry),
      });
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:update-row",
    "Update multiple cells in one row of a .grid file.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      row: { value: "<row-id>", description: "Row ID to update (required)" },
      cells: { value: "<json>", description: "JSON object of cell values keyed by column name or ID" },
      dry: { description: "Preview the update without writing to disk" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      const cells = gridCliParseJson(params.cells, "cells");
      if (!params.row) throw gridApiError("MISSING_PARAM", "缺少 row= 参数");
      const result = await api.updateRow(gridCliFile(params), params.row, cells, {
        sheet: params.sheet,
        dryRun: gridCliBool(params.dry),
      });
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:update-cell",
    "Update a single cell in a .grid file.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      row: { value: "<row-id>", description: "Row ID to update (required)" },
      column: { value: "<column>", description: "Column name or ID (required)" },
      value: { value: "<value>", description: "New value (use value= to clear)" },
      dry: { description: "Preview the update without writing to disk" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      if (!params.row) throw gridApiError("MISSING_PARAM", "缺少 row= 参数");
      if (!params.column) throw gridApiError("MISSING_PARAM", "缺少 column= 参数");
      if (!("value" in params)) throw gridApiError("MISSING_PARAM", "缺少 value= 参数（清空请写 value=）");
      const result = await api.updateCell(gridCliFile(params), params.row, params.column, params.value, {
        sheet: params.sheet,
        dryRun: gridCliBool(params.dry),
      });
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:delete-row",
    "Delete a row from a .grid file.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      row: { value: "<row-id>", description: "Row ID to delete (required)" },
      dry: { description: "Preview the deletion without writing to disk" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      if (!params.row) throw gridApiError("MISSING_PARAM", "缺少 row= 参数");
      const result = await api.deleteRow(gridCliFile(params), params.row, {
        sheet: params.sheet,
        dryRun: gridCliBool(params.dry),
      });
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:set-parent",
    "Move a row under another row as a sub-record, or set parent= to promote it to top level.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      row: { value: "<row-id>", description: "Row ID to move (required)" },
      parent: { value: "<row-id>", description: "Parent row ID; empty value promotes the row to top level" },
      dry: { description: "Preview the move without writing to disk" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      if (!params.row) throw gridApiError("MISSING_PARAM", "缺少 row= 参数");
      if (!("parent" in params)) throw gridApiError("MISSING_PARAM", "缺少 parent= 参数（提升为顶层请写 parent=）");
      const result = await api.setParent(gridCliFile(params), params.row, params.parent, {
        sheet: params.sheet,
        dryRun: gridCliBool(params.dry),
      });
      return gridCliJson(result);
    }),
  );
  plugin.registerCliHandler(
    "grid-multitable:batch",
    "Apply multiple row operations to a .grid file in one atomic write.",
    {
      file: { value: "<file>", description: "Grid file name or vault path (required)" },
      sheet: { value: "<sheet>", description: "Sheet name or ID (default: active sheet)" },
      ops: {
        value: "<json>",
        description:
          'JSON array of operations: {"op":"add-row","cells":{...},"parent":"..."}, {"op":"update-row","rowId":"...","cells":{...}}, {"op":"update-cell","rowId":"...","column":"...","value":...}, {"op":"delete-row","rowId":"..."}, {"op":"set-parent","rowId":"...","parent":"..."}',
      },
      dry: { description: "Preview the batch without writing to disk" },
      format: { value: "json", description: "Output format: json" },
    },
    gridCliWrap(async (params) => {
      const ops = gridCliParseJson(params.ops, "ops");
      const result = await api.batch(gridCliFile(params), ops, {
        sheet: params.sheet,
        dryRun: gridCliBool(params.dry),
      });
      return gridCliJson(result);
    }),
  );
}
const zt = { newFileFolder: "", applyTemplateToBlank: !0, lastViews: {}, language: "auto" },
  $e = class extends N.Plugin {
    constructor() {
      super(...arguments);
      this.settings = { ...zt };
      this.saveTimerForSettings = null;
    }
    async onload() {
      (await this.loadSettings(),
        (this.api = createGridApi(this)),
        registerGridCliHandlers(this),
        this.registerView(Ee, (e) => new K(e, this)),
        this.registerExtensions([Pe], Ee),
        this.addRibbonIcon("table", __t("\u65B0\u5EFA\u591A\u7EF4\u8868\u683C"), () => {
          this.openTemplatePicker();
        }),
        this.registerEvent(
          this.app.workspace.on("file-menu", (menu, file) => {
            if (file && !(file instanceof N.TFolder)) return;
            const target = file && file.path && file.path !== "/" ? file.path : "";
            menu.addItem((item) =>
              item
                .setTitle(__t("导入 CSV / TSV / XLSX 为新表格", "Import CSV / TSV / XLSX as new grid"))
                .setIcon("upload")
                .onClick(() => this.openCsvImportModal(target)),
            );
          }),
        ),
        this.addCommand({
          id: "create-grid",
          name: __t("\u65B0\u5EFA\u591A\u7EF4\u8868\u683C"),
          callback: () => {
            this.openTemplatePicker();
          },
        }),
        this.addCommand({
          id: "import-csv",
          name: __t("从 CSV / TSV / XLSX 导入为新表格", "Import new grid from CSV / TSV / XLSX"),
          callback: () => {
            this.openCsvImportModal();
          },
        }),
        this.addCommand({
          id: "export-xlsx",
          name: __t("\u5BFC\u51FA\u4E3A XLSX"),
          checkCallback: (e) => {
            let t = this.getActiveGrid();
            return t ? (e || t.exportXlsx(), !0) : !1;
          },
        }),
        this.addCommand({
          id: "search-all-grids",
          name: __t("全局搜索多维表格", "Search all grids"),
          callback: () => {
            this.openGlobalSearch();
          },
        }),
        this.addCommand({
          id: "focus-search",
          name: __t("\u5728\u5F53\u524D\u591A\u7EF4\u8868\u683C\u4E2D\u641C\u7D22"),
          checkCallback: (e) => {
            let t = this.getActiveGrid();
            return t ? (e || t.focusSearch(), !0) : !1;
          },
        }),
        this.addCommand({
          id: "add-row",
          name: __t("\u5728\u5F53\u524D\u591A\u7EF4\u8868\u683C\u4E2D\u65B0\u5EFA\u4E00\u884C"),
          checkCallback: (e) => {
            let t = this.getActiveGrid();
            return t ? (e || t.onAddRow(), !0) : !1;
          },
        }),
        this.addCommand({
          id: "copy-cells",
          name: __t("\u590D\u5236\u9009\u4E2D\u5355\u5143\u683C"),
          checkCallback: (e) => {
            let t = this.getActiveGrid();
            return t ? (e || t.copySelectionToClipboard(), !0) : !1;
          },
        }),
        this.registerEvent(
          this.app.vault.on("modify", (e) => {
            if (e instanceof N.TFile && e.extension.toLowerCase() === Pe)
              for (let t of this.app.workspace.getLeavesOfType(Ee)) {
                let n = t.view;
                n instanceof K && n.file?.path === e.path && n.handleExternalModify();
              }
          }),
        ),
        this.addSettingTab(new dt(this.app, this)));
    }
    onunload() {
      this.saveTimerForSettings &&
        (window.clearTimeout(this.saveTimerForSettings),
        (this.saveTimerForSettings = null),
        this.saveData(this.settings));
    }
    refreshLanguage() {
      for (let e of this.app.workspace.getLeavesOfType(Ee)) {
        let t = e.view;
        t instanceof K &&
          (t.closeFilterPanel?.(),
          t.closeGroupPanel?.(),
          t.closeSortPanel?.(),
          t.closeRowDrawer?.(!0),
          t.renderAll && t.renderAll());
      }
    }
    getActiveGrid() {
      let e = this.app.workspace.getActiveViewOfType(K);
      return e instanceof K ? e : null;
    }
    async loadSettings() {
      let e = await this.loadData();
      ((this.settings = { ...zt, ...(e ?? {}) }), initLanguage(this.settings.language || "auto"));
    }
    async saveSettings() {
      (this.saveTimerForSettings && window.clearTimeout(this.saveTimerForSettings),
        (this.saveTimerForSettings = window.setTimeout(() => {
          ((this.saveTimerForSettings = null), this.saveData(this.settings));
        }, 200)));
    }
    openTemplatePicker() {
      new TemplatePickerModal(
        this.app,
        () => {
          this.createNewGrid();
        },
        () => this.openCsvImportModal(),
      ).open();
    }
    openGlobalSearch() {
      new GlobalSearchModal(this.app, async (path, rowId, query, sheetId) => {
        const file = this.app.vault.getAbstractFileByPath(path);
        if (!file || !(file instanceof N.TFile)) {
          new N.Notice(__t("找不到对应的多维表格文件", "Grid file not found"));
          return;
        }
        let leaf = this.app.workspace
          .getLeavesOfType(Ee)
          .find((l) => l.view && l.view.file && l.view.file.path === path);
        leaf || (leaf = this.app.workspace.getLeaf("tab"));
        if (!leaf) return;
        await leaf.openFile(file, { active: !0 });
        this.app.workspace.setActiveLeaf(leaf, { focus: !0 });
        const view = leaf.view;
        if (!view || typeof view.revealSearchRow !== "function") return;
        let attempts = 0;
        const reveal = () => {
          if (!view.workbook || view.loadError) {
            if (attempts < 40) {
              attempts += 1;
              window.setTimeout(reveal, 60);
            }
            return;
          }
          if (
            sheetId &&
            view.activeSheetId !== sheetId &&
            view.workbook.sheets?.some((sh) => sh.id === sheetId)
          ) {
            view.switchSheet(sheetId);
          }
          if (view.activeSheetId && sheetId && view.activeSheetId !== sheetId) {
            if (attempts < 40) {
              attempts += 1;
              window.setTimeout(reveal, 60);
            }
            return;
          }
          if (view.doc?.rows?.some((r) => r.id === rowId)) {
            view.revealSearchRow(rowId, query);
            return;
          }
          if (attempts < 40) {
            attempts += 1;
            window.setTimeout(reveal, 60);
          }
        };
        window.setTimeout(reveal, 50);
      }).open();
    }
    openCsvImportModal(folderOverride) {
      const folder = (typeof folderOverride === "string" ? folderOverride : this.settings.newFileFolder || "").trim();
      new CsvImportModal(this.app, folder, async (baseName, doc) => {
        const dir = (0, N.normalizePath)(folder || "/");
        folder && !this.app.vault.getAbstractFileByPath(dir) && (await this.app.vault.createFolder(dir));
        let path = nt(folder, baseName),
          n = 2;
        for (; this.app.vault.getAbstractFileByPath(path); ) {
          path = nt(folder, `${baseName} ${n}`);
          n += 1;
        }
        const wrapped = createWorkbookFromSheetDoc(doc, baseName);
        const file = await this.app.vault.create(path, Ye(serializeWorkbook(wrapped.workbook)));
        await this.openGridFile(file, !0);
      }).open();
    }
    async createNewGrid() {
      let e = this.settings.newFileFolder.trim(),
        t = (0, N.normalizePath)(e || "/");
      try {
        e && (this.app.vault.getAbstractFileByPath(t) || (await this.app.vault.createFolder(t)));
        let n = nt(e, __t("\u672A\u547D\u540D")),
          s = 1;
        for (; this.app.vault.getAbstractFileByPath(n);)
          ((n = nt(e, CURRENT_LANG === "en" ? `Untitled ${s}` : `\u672A\u547D\u540D ${s}`)),
            (s += 1));
        let r = await this.app.vault.create(n, "");
        await this.openGridFile(r, !1);
      } catch (n) {
        new N.Notice(
          CURRENT_LANG === "en"
            ? `Failed to create file: ${n instanceof Error ? n.message : String(n)}`
            : `\u65B0\u5EFA\u5931\u8D25\uFF1A${n instanceof Error ? n.message : String(n)}`,
        );
      }
    }
    async openGridFile(e, t) {
      let n = t && this.app.workspace.getActiveFile() ? this.app.workspace.getLeaf("tab") : this.app.workspace.getLeaf(!1);
      n &&
        (await n.openFile(e, { active: !0 }), this.app.workspace.setActiveLeaf(n, { focus: !0 }));
    }
  },
  dt = class extends N.PluginSettingTab {
    constructor(app, plugin) {
      super(app, plugin);
      this.plugin = plugin;
    }

    /* 声明式分组（Obsidian 1.13+）：常规块无小标题，支持块带轻量小标题。 */
    getSettingDefinitions() {
      const folders = this.app.vault
        .getAllLoadedFiles()
        .filter((f) => f instanceof N.TFolder && f.path && f.path !== "/")
        .map((f) => f.path)
        .sort((a, b) =>
          a.localeCompare(b, "zh-Hans-CN", { numeric: true, sensitivity: "base" })
        );
      const folderOptions = { "": __t("库根目录", "Vault root") };
      for (const f of folders) folderOptions[f] = f;
      const cur = String(this.plugin.settings.newFileFolder || "").trim();
      if (cur && !folderOptions[cur]) folderOptions[cur] = cur;
      const languageOptions = {
        auto: __t("自动（跟随 Obsidian）", "Auto (follow Obsidian)"),
        zh: "简体中文",
        en: "English",
      };

      return [
        {
          type: "group",
          cls: "og-settings-group",
          items: [
            {
              name: __t("界面语言", "Interface language"),
              desc: __t("默认跟随 Obsidian。", "Follow Obsidian by default."),
              render: (setting) => {
                setting.addDropdown((dropdown) => {
                  for (const [value, label] of Object.entries(languageOptions)) {
                    dropdown.addOption(value, label);
                  }
                  dropdown
                    .setValue(this.plugin.settings.language || "auto")
                    .onChange(async (v) => {
                      this.plugin.settings.language = v;
                      initLanguage(v);
                      await this.plugin.saveSettings();
                      if (typeof this.update === "function") this.update();
                      else this.display();
                      this.plugin.refreshLanguage?.();
                    });
                });
              },
            },
            {
              name: __t("新建文件的默认文件夹", "Default folder for new files"),
              desc: __t(
                "从库内已有文件夹中选择；旧文件不会自动迁移。",
                "Pick an existing vault folder; existing files are not moved."
              ),
              render: (setting) => {
                setting.addDropdown((dropdown) => {
                  for (const [value, label] of Object.entries(folderOptions)) {
                    dropdown.addOption(value, label);
                  }
                  dropdown.setValue(cur).onChange(async (v) => {
                    this.plugin.settings.newFileFolder = String(v || "").trim();
                    await this.plugin.saveSettings();
                  });
                });
              },
            },
            {
              name: __t("空文件自动套用默认模板", "Apply default template to empty files"),
              desc: __t(
                "打开空表格时直接显示「名称、状态、负责人、备注」默认列。",
                'Show default "Name, Status, Owner, Notes" columns when opening an empty table.'
              ),
              render: (setting) => {
                setting.addToggle((toggle) =>
                  toggle
                    .setValue(this.plugin.settings.applyTemplateToBlank)
                    .onChange(async (v) => {
                      this.plugin.settings.applyTemplateToBlank = v;
                      await this.plugin.saveSettings();
                    })
                );
              },
            },
          ],
        },
        {
          type: "group",
          heading: __t("支持", "Support"),
          cls: "og-settings-group",
          items: [
            {
              name: __t("问题反馈", "Feedback"),
              desc: __t(
                "遇到问题或有优化建议，请在 GitHub 提交 Issue。",
                "Found a bug or have a suggestion? Open an issue on GitHub."
              ),
              render: (setting) => {
                setting.addButton((button) =>
                  button
                    .setButtonText(__t("提交反馈", "Submit feedback"))
                    .onClick(() => {
                      try {
                        window.open(REPO_URL + "/issues", "_blank", "noopener,noreferrer");
                      } catch {
                        new N.Notice(__t("无法打开链接", "Unable to open link"));
                      }
                    })
                );
              },
            },
            {
              name: __t("关于", "About"),
              desc: `v${this.plugin.manifest.version} · rockdork`,
              render: (setting) => {
                setting.addButton((button) =>
                  button
                    .setButtonText(__t("GitHub 仓库", "GitHub repository"))
                    .onClick(() => {
                      try {
                        window.open(REPO_URL, "_blank", "noopener,noreferrer");
                      } catch {
                        new N.Notice(__t("无法打开链接", "Unable to open link"));
                      }
                    })
                );
              },
            },
          ],
        },
      ];
    }

    /* 旧版 Obsidian 不支持 getSettingDefinitions 时，用经典 Setting 渲染同一份设置。 */
    display() {
      const { containerEl } = this;
      containerEl.empty();
      const flat = [];
      for (const groupDef of this.getSettingDefinitions()) {
        if (groupDef.type === "group" || groupDef.type === "list") {
          for (const item of groupDef.items || []) flat.push(item);
        } else {
          flat.push(groupDef);
        }
      }
      for (const def of flat) {
        const setting = new N.Setting(containerEl).setName(def.name).setDesc(def.desc);
        if (def.render) def.render(setting);
      }
    }
  };
