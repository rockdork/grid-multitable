"use strict";
// 行高与单元格点击回归测试：
// 1) 行高预设（常规/中/高/超高）均为固定行高，预设行数 1 / 2 / 4 / 6，文本始终自动换行并按行数截断；
// 2) 不再提供「自动换行」开关（视图设置、命令、持久化字段均已移除）；
// 3) 单击可编辑单元格直接进入编辑，双击同样直接进入；单元格统一左上对齐，编辑框与显示同一位置且正常换行。
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const main = fs.readFileSync(path.join(__dirname, "..", "main.js"), "utf8");

// 行高预设与可见行数：常规 1 行、中 2 行、高 4 行、超高 6 行
assert.match(main, /height: H,\s*lines: 1/, "regular preset should show 1 line");
assert.match(main, /height: 52,\s*lines: 2/, "medium preset should show 2 lines");
assert.match(main, /height: 80,\s*lines: 4/, "tall preset should show 4 lines");
assert.match(main, /height: 120,\s*lines: 6/, "extra tall preset should show 6 lines");

// 自动换行开关已移除
assert.doesNotMatch(main, /wrapText/, "auto-wrap toggle state should be removed from main.js");
assert.doesNotMatch(main, /toggle-wrap-text/, "auto-wrap command should be removed");
assert.doesNotMatch(main, /\u81EA\u52A8\u6362\u884C/, "auto-wrap menu label should be removed");
assert.doesNotMatch(css, /is-wrap-text|has-wrap|og-rh-sep/, "auto-wrap CSS should be removed");

// 所有行高预设都是固定行高：始终标记 is-row-fixed，按预设行数截断并显示省略号
assert.match(
  main,
  /classList\.add\("is-row-fixed"\)/,
  "every row height preset should use fixed row height",
);
assert.match(
  main,
  /--og-row-lines/,
  "row presets should set visible line count for clamping",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed tr\.og-row,\s*\.og-grid-wrap\.is-row-fixed tr\.og-row > \.og-td\s*\{[^}]*height:\s*var\(--og-row-h\)/,
  "row height presets should keep row and cell height locked to the preset",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed \.og-cell-text \.og-text,\s*\.og-grid-wrap\.is-row-fixed \.og-cell-link \.og-link\s*\{[^}]*-webkit-line-clamp:\s*var\(--og-row-lines,\s*1\);[^}]*text-overflow:\s*ellipsis;[^}]*white-space:\s*pre-wrap;/,
  "cell text and links should always wrap and clamp with ellipsis",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed tr\.og-row > \.og-td:not\(\.is-editing\)\s*\{[^}]*overflow:\s*hidden/,
  "row cells should clip overflow except while editing",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed \.og-cell-note \.og-note-text\s*\{[^}]*white-space:\s*nowrap/,
  "note chip should stay single-line",
);
// 显示态与编辑态统一左上对齐：共用同一顶部内边距与行高，不再上下居中
assert.match(
  css,
  /\.og-td\.og-cell\s*\{[^}]*vertical-align:\s*top/,
  "table cell content should be top aligned",
);
assert.match(
  css,
  /\.og-cell\s*\{[^}]*padding:\s*6px 10px 0 !important/,
  "cells should share the same top padding",
);
assert.match(
  css,
  /\.og-cell\.is-number \.og-text\s*\{[^}]*vertical-align:\s*top/,
  "number cells should keep inline text top aligned",
);
assert.match(
  css,
  /\.og-cell-number\.is-number input\.og-cell-input,\s*\.og-cell-progress input\.og-cell-input\s*\{[^}]*height:\s*var\(--og-row-h\);[^}]*padding:\s*6px 10px 0 10px !important;[^}]*line-height:\s*var\(--og-cell-lh,\s*1\.33\) !important;[^}]*text-align:\s*right;/,
  "number and progress editors should fill the cell height while keeping display top padding and right alignment",
);
assert.doesNotMatch(
  css,
  /\.is-(?:phone|tablet) \.og-cell\s*\{[^}]*padding:\s*0/,
  "touch layouts should not reset cell top padding away from the top-aligned display",
);
assert.match(
  css,
  /textarea\.og-cell-input\s*\{[^}]*padding:\s*6px 10px !important;[\s\S]*?line-height:\s*var\(--og-cell-lh,\s*1\.33\) !important;[\s\S]*?white-space:\s*pre-wrap;[\s\S]*?overflow-wrap:\s*anywhere;[\s\S]*?word-break:\s*break-word/,
  "inline editor textarea should share display top padding and wrap always",
);
// 固定行高下首行上下留白对称：单元格上下 6px，行高按预设行数均分剩余高度
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed\s*\{\s*--og-cell-lh:\s*calc\(\(var\(--og-row-h,\s*34px\)\s*-\s*12px\)\s*\/\s*var\(--og-row-lines,\s*1\)\)/,
  "fixed row presets should compute a line height that leaves symmetric 6px top and bottom padding",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed tr\.og-row > \.og-td\.og-cell:not\(\.is-editing\):not\(\.og-cell-image\):not\(\.og-cell-note\)\s*\{[^}]*padding-top:\s*6px !important;[^}]*padding-bottom:\s*6px !important/,
  "cells in fixed-height rows should keep symmetric vertical padding",
);

assert.match(
  main,
  /focusCell\(e, t, preventScroll = false\)/,
  "focusCell should accept a preventScroll option",
);
// 可编辑单元格（文本/数字/进度/链接）单击即进入编辑，不能只聚焦等待双击
const clickBody = main.slice(
  main.indexOf("onCellClick(e, t, n) {"),
  main.indexOf("onCellKeydown(e, t, n) {"),
);
assert.match(
  clickBody,
  /if \(de\(n\.type\)\) \{[\s\S]*this\.startEdit\(t, n\.id\);/,
  "single click on an editable cell should start editing directly",
);
assert.doesNotMatch(
  clickBody,
  /this\.focusCell\(t, n\.id, !0\)/,
  "single click should not stop at focusing only",
);
assert.match(
  main,
  /e\.detail >= 2\s*&&\s*col\s*&&\s*de\(col\.type\)/,
  "cell mousedown should detect double click directly",
);
assert.match(
  main,
  /this\.setFocused\(t, n\);\s*this\.startEdit\(t, n\);/,
  "double click mousedown should enter editing without waiting for dblclick",
);

// 编辑态单元格也必须绑定交互监听，失焦后原地更新显示才不会丢掉点击/双击
const bindCalls = main.match(/this\.bindCellEvents\(s, e, n\)/g) || [];
assert.ok(bindCalls.length >= 2, "both editing and display cells should bind cell events");
assert.match(
  main,
  /a\.dataset\.selectOnFocus === "1" && a\.select\(\)[\s\S]{0,120}this\.bindCellEvents\(s, e, n\)/,
  "editing cells should also bind click/double-click listeners before blur",
);

// 详情抽屉里的文本多行框按内容自适应高度：短内容约一行，长内容随内容增高并设上限
assert.match(
  main,
  /cls: "og-modal-textarea og-rowedit-textarea og-rd-textarea",\s*attr: \{ rows: "1"/,
  "record drawer text field should start from a single row and grow with content",
);
assert.match(
  main,
  /function autosizeRecordTextarea\(ta\) \{\s*if \(!ta \|\| !ta\.isConnected\) return;\s*ta\.style\.height = "auto";[\s\S]{0,260}scrollHeight/,
  "record drawer textarea should resize to its scroll height",
);
assert.match(
  main,
  /ta\.addEventListener\("input", \(\) => \{[\s\S]{0,160}autosizeRecordTextarea\(ta\);/,
  "record drawer textarea should re-fit height while typing",
);
assert.match(
  main,
  /this\.rowDrawerResizeObserver = new ResizeObserver\(fitTextareas\)/,
  "record drawer textarea should re-fit when the drawer width changes",
);
const drawerHeightMatch = css.match(
  /\.og-rd-value textarea\.og-modal-textarea\s*\{[^}]*min-height:\s*(\d+)px/,
);
assert.ok(
  drawerHeightMatch && Number(drawerHeightMatch[1]) <= 44,
  "record drawer textarea minimum height should fit a single short line",
);
const drawerTextareaCss = css.match(/\.og-rd-value textarea\.og-modal-textarea\s*\{([^}]*)\}/);
assert.ok(
  drawerTextareaCss && /max-height:\s*min\(\d+px,\s*\d+vh\)/.test(drawerTextareaCss[1]),
  "record drawer textarea should cap growth and scroll internally",
);
// 详情抽屉加宽，并在窄容器里保留左侧可见区域
const drawerBlocks = [...css.matchAll(/\.og-record-drawer\s*\{([^}]*)\}/g)].map((m) => m[1]);
const drawerWidthMatch = drawerBlocks
  .map((block) => block.match(/width:\s*min\((\d+)px,\s*calc\(100% - 12px\)\)/))
  .find(Boolean);
assert.ok(
  drawerWidthMatch && Number(drawerWidthMatch[1]) >= 480 && Number(drawerWidthMatch[1]) <= 560,
  "record drawer should be slightly wider while still fitting narrow containers",
);
// 行内编辑框的高度与位置跟显示对齐：顶部对齐，短内容保持同一顶边距，长内容向下展开
assert.match(
  main,
  /let raw = p\.scrollHeight,\s*f = Math\.max\(m, Math\.min\(g, raw\)\);/,
  "cell textarea autosize should fit content height without vertical centering math",
);
assert.doesNotMatch(main, /padY/, "cell textarea should no longer compute vertical centering padding");

console.log("row-interaction tests passed");