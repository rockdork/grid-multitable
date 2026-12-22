"use strict";
// 行高与单元格点击回归测试：
// 1) 关闭自动换行时，预览内容必须被限制在预设行高内，不能把表格行撑高；
// 2) 双击单元格应直接进入编辑（不依赖浏览器 dblclick 的命中与时序）。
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

assert.match(
  main,
  /focusCell\(e, t, preventScroll = false\)/,
  "focusCell should accept a preventScroll option",
);
assert.match(
  main,
  /this\.focusCell\(t, n\.id, !0\)/,
  "mouse cell click should not scroll the grid when focusing",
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
console.log("row-interaction tests passed");