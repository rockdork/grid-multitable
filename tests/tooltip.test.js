"use strict";
// 提示气泡回归测试：Obsidian 会给带 aria-label 的元素弹原生提示气泡（悬停约 1 秒后）。
// 浮层容器、记录详情抽屉容器与行展开按钮需通过 --no-tooltip: true 抑制；
// 容器内带 aria-label 的控件保持可提示。运行：node tests/tooltip.test.js
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const main = fs.readFileSync(path.join(__dirname, "..", "main.js"), "utf8");

// 1) 浮层容器与记录详情抽屉容器：抑制容器自身的气泡
assert.match(
  css,
  /\.og-popover,\s*\.og-record-drawer\s*\{\s*--no-tooltip:\s*true;/,
  "popover / record drawer containers should disable the native aria-label tooltip",
);

// 2) 容器内带 aria-label 的控件：覆盖继承，照常提示
assert.match(
  css,
  /\.og-popover \[aria-label\],\s*\.og-record-drawer \[aria-label\]\s*\{\s*--no-tooltip:\s*false;/,
  "aria-label controls inside popover / drawer should keep their tooltip",
);

// 3) 行展开按钮自带 data-tip 气泡，不再叠加原生 aria-label 气泡
assert.match(
  css,
  /button\.og-row-expand\s*\{[^}]*--no-tooltip:\s*true;/,
  "row expand button should rely on its own data-tip bubble only",
);

// 4) 共享下拉菜单 oe 的 aria-label 可由调用方指定；视图菜单不再误用「字段操作」
assert.match(
  main,
  /this\.el\.setAttribute\("aria-label",\s*i\.label\s*\?\?/,
  "oe menu should accept a caller-provided aria-label",
);
assert.match(
  main,
  /new oe\(\{\s*x: e\.clientX,\s*y: e\.clientY,\s*anchor: t,\s*entries: r,\s*label:/,
  "view menu should pass its own label",
);

// 5) 所有浮层容器都带 og-popover 类（否则上面的 CSS 覆盖不到）
const popoverClasses = [
  "og-datepop",
  "og-imagepop",
  "og-rowheight-menu",
  "og-field-manager",
  "og-colmenu",
  "og-cm-submenu",
  "og-filterpop",
  "og-grouppop",
  "og-sortpop",
];
for (const cls of popoverClasses) {
  const re = new RegExp(`className\\s*=\\s*"og-popover[^"]*\\b${cls}\\b`);
  assert.match(main, re, `popover container .${cls} should carry .og-popover`);
}

console.log("tooltip tests passed: 5 groups");