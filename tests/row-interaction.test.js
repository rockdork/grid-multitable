"use strict";
// 行高与单元格点击回归测试：
// 1) 关闭自动换行时，预览内容必须被限制在预设行高内，不能把表格行撑高；
// 2) 单击可编辑单元格直接进入编辑，双击同样直接进入；
// 3) 编辑提交后单元格仍可继续单击编辑。
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const main = fs.readFileSync(path.join(__dirname, "..", "main.js"), "utf8");

assert.match(
  css,
  /\.og-cell-text \.og-text,\s*\.og-cell-link \.og-link\s*\{\s*white-space:\s*pre;/,
  "preview should keep manual line breaks",
);
assert.match(
  css,
  /\.og-grid-wrap:not\(\.is-wrap-text\) \.og-text,\s*\.og-grid-wrap:not\(\.is-wrap-text\) \.og-link\s*\{[^}]*max-height:\s*calc\(var\(--og-row-h,\s*34px\)\s*-\s*2px\);[^}]*overflow:\s*hidden;/,
  "non-wrapping preview text should be clipped to the configured row height",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-wrap-text \.og-cell-text \.og-text\s*\{[^}]*overflow:\s*visible;[^}]*white-space:\s*pre-wrap;/,
  "wrap mode should still allow rows to grow with wrapped text",
);

// 中 / 高 / 超高为固定行高：标记 is-row-fixed，按可见行数截断并显示省略号，编辑态不被裁剪
assert.match(
  main,
  /classList\.toggle\("is-row-fixed",\s*t\)/,
  "non-default row height presets should toggle the fixed-row class",
);
assert.match(
  main,
  /--og-row-lines/,
  "fixed row presets should compute visible line count for clamping",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed tr\.og-row,\s*\.og-grid-wrap\.is-row-fixed tr\.og-row > \.og-td\s*\{[^}]*height:\s*var\(--og-row-h\)/,
  "fixed row presets should keep row and cell height locked to the preset",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed \.og-cell-text \.og-text,\s*\.og-grid-wrap\.is-row-fixed \.og-cell-link \.og-link\s*\{[^}]*-webkit-line-clamp:\s*var\(--og-row-lines,\s*2\);[^}]*text-overflow:\s*ellipsis;/,
  "fixed row presets should clamp text/link lines with ellipsis",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed tr\.og-row > \.og-td:not\(\.is-editing\)\s*\{[^}]*overflow:\s*hidden/,
  "fixed row cells should clip overflow except while editing",
);
assert.match(
  css,
  /\.og-grid-wrap\.is-row-fixed \.og-cell-note \.og-note-text\s*\{[^}]*white-space:\s*nowrap/,
  "note chip should stay single-line in fixed row presets",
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

// 详情抽屉里的文本多行框保持足够高度，避免长内容时只剩很矮的一条
assert.match(
  main,
  /cls: "og-modal-textarea og-rowedit-textarea",\s*attr: \{ rows: "5"/,
  "record drawer text field should default to about five rows",
);
const drawerHeightMatch = css.match(
  /\.og-rd-value textarea\.og-modal-textarea\s*\{[^}]*min-height:\s*(\d+)px/,
);
assert.ok(
  drawerHeightMatch && Number(drawerHeightMatch[1]) >= 120,
  "record drawer textarea should keep a comfortable minimum height",
);
// 常规行高 + 关闭自动换行：只显示一行并省略号收尾，不在半行处裁断
assert.match(
  css,
  /\.og-grid-wrap:not\(\.is-row-fixed\):not\(\.is-wrap-text\) \.og-cell-text \.og-text,\s*\.og-grid-wrap:not\(\.is-row-fixed\):not\(\.is-wrap-text\) \.og-cell-link \.og-link\s*\{[^}]*-webkit-line-clamp:\s*1;[^}]*text-overflow:\s*ellipsis;/,
  "regular row height with wrap off should clamp to a single ellipsized line",
);

// 自动换行模式下显示内容同样垂直居中
assert.match(
  css,
  /\.og-grid-wrap\.is-wrap-text \.og-cell-text,\s*\.og-grid-wrap\.is-wrap-text \.og-cell-link,\s*\.og-grid-wrap\.is-wrap-text \.og-cell-note\s*\{[^}]*vertical-align:\s*middle/,
  "wrap mode cells should stay vertically centered",
);

// 行内编辑框的高度与垂直位置跟显示对齐：短内容垂直居中，长内容从顶部展开
assert.match(
  main,
  /let raw = p\.scrollHeight,\s*contentH = Math\.max\(0, raw - 12\),\s*f = Math\.max\(m, Math\.min\(g, raw\)\);/,
  "cell textarea autosize should measure content height separately from the row height",
);
assert.match(
  main,
  /let padY = Math\.max\(6, \(f - contentH\) \/ 2\);/,
  "cell textarea should center its text vertically within the row",
);

console.log("row-interaction tests passed");