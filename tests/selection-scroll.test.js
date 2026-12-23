"use strict";
// 多选单元格滚动回归测试：
// 1) 拖选到表格上下左右边缘时，按指针位置自动滚动并继续扩展选区；
// 2) 指针移出表格或窗口失焦时停止拖选与动画帧，不留残留循环；
// 3) 已有选区时滚轮/触控板滚动不被拦截，选区保留；Shift 连选保持可用。
// 运行：node tests/selection-scroll.test.js
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const main = fs.readFileSync(path.join(__dirname, "..", "main.js"), "utf8");

// 1) 指针坐标解析为单元格：优先 elementFromPoint，超出表格时回退到最近的数据行
assert.match(main, /cellAtPoint\(e, t\) \{/, "drag selection should resolve the cell under the pointer");
assert.match(
  main,
  /cellAtPoint\(e, t\) \{[\s\S]*?activeDocument\.elementFromPoint\(x, y\)/,
  "cellAtPoint should hit-test the visible cell at clamped coordinates",
);
assert.match(
  main,
  /cellAtPoint\(e, t\) \{[\s\S]*?querySelectorAll\("tr\.og-row"\)/,
  "cellAtPoint should fall back to the nearest data row outside the table body",
);

// 2) 拖选使用最新指针坐标解析目标单元格（不再依赖 mousemove 的 event.target）
assert.match(
  main,
  /onCellMouseDown\(e, t, n\) \{[\s\S]*?lastX = s\.clientX\), \(lastY = s\.clientY/,
  "drag selection should track the latest pointer coordinates",
);
assert.match(
  main,
  /onCellMouseDown\(e, t, n\) \{[\s\S]*?const u = this\.cellAtPoint\(lastX, lastY\);/,
  "drag selection should resolve the target cell from the tracked pointer coordinates",
);

// 3) 边缘自动滚动：requestAnimationFrame 循环按指针进入边缘区的深度调整速度，并同步扩展选区
assert.match(
  main,
  /const zone = Math\.min\(32, rect\.width \/ 4, rect\.height \/ 4\)/,
  "edge auto-scroll should use a bounded edge zone",
);
assert.match(
  main,
  /if \(lastY < rect\.top \+ zone\) dy = speed\(lastY - \(rect\.top \+ zone\)\);\s*else if \(lastY > rect\.bottom - zone\) dy = speed\(lastY - \(rect\.bottom - zone\)\);/,
  "pointer near the top/bottom edge should produce vertical auto-scroll velocity",
);
assert.match(
  main,
  /if \(lastX < rect\.left \+ zone\) dx = speed\(lastX - \(rect\.left \+ zone\)\);\s*else if \(lastX > rect\.right - zone\) dx = speed\(lastX - \(rect\.right - zone\)\);/,
  "pointer near the left/right edge should produce horizontal auto-scroll velocity",
);
assert.match(
  main,
  /if \(dy\) wrap\.scrollTop = Math\.max\(0, Math\.min\(maxY, oy \+ dy\)\);\s*if \(dx\) wrap\.scrollLeft = Math\.max\(0, Math\.min\(maxX, ox \+ dx\)\);/,
  "auto-scroll should clamp to the scrollable range of the grid",
);
assert.match(
  main,
  /if \(wrap\.scrollTop === oy && wrap\.scrollLeft === ox\) return;\s*\(apply\(\), \(raf = win\.requestAnimationFrame\(step\)\)\);/,
  "auto-scroll loop should stop at the scroll limit and extend the selection while scrolling",
);

// 4) 拖选清理：取消动画帧、移除 mousemove/mouseup 与 blur 监听
assert.match(
  main,
  /this\.cellDragCleanup = \(\) => \{\s*\(raf && win\.cancelAnimationFrame\(raf\),\s*\(raf = 0\),\s*activeDocument\.removeEventListener\("mousemove", c\),\s*activeDocument\.removeEventListener\("mouseup", d\),\s*win\.removeEventListener\("blur", d\)\);/,
  "drag cleanup should cancel the auto-scroll frame and remove all drag listeners",
);

// 5) 滚轮/触控板滚动不被选区逻辑拦截（插件不注册 wheel 监听，滚动时不清空选区）
assert.doesNotMatch(main, /addEventListener\(\s*["'](?:wheel|mousewheel|DOMMouseScroll)["']/, "selection logic must not intercept wheel scrolling");
assert.match(
  main,
  /activeDocument\.addEventListener\("mousemove", c\),\s*activeDocument\.addEventListener\("mouseup", d\),\s*win\.addEventListener\("blur", d\),/,
  "drag selection should only bind mousemove/mouseup/blur",
);

// 6) Shift 连选与单击编辑既有分支保留
assert.match(
  main,
  /if \(e\.shiftKey\) \{\s*if \(this\.cellAnchor\) \{\s*\(e\.preventDefault\(\),\s*this\.selectCellRange\(this\.cellAnchor, \{ rowId: t, colId: n \}\),/,
  "shift-click range selection should be preserved",
);
assert.match(
  main,
  /a &&\s*\(\(this\.suppressCellClickUntil = Date\.now\(\) \+ 250\), this\.applyCellSelectionToDom\(\)\)\);/,
  "drag selection end should still suppress the trailing click so it does not enter editing",
);

console.log("selection-scroll tests passed: 6 groups");