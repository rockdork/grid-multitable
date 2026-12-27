# Grid Multitable · Local Multitable Database / 本地多维表格

## English

Grid Multitable turns Obsidian into a small local database: one `.grid` file is one table with **Table, Board, Gallery, and Calendar** views. Fields, filters, grouping, sorting, formulas, images, and note references all live inside your vault — no account, no external service. Use it for content pipelines, project tasks, reading lists, asset libraries, or a lightweight CRM.

**Keywords:** Obsidian database · multitable · spreadsheet · multi-sheet workbook · worksheet · sub-records · parent-child rows · table view · board view · gallery view · calendar view · XLSX import/export · Notion Database / Airtable alternative

![Grid Multitable table view with grouping, view switching, and multiple field types](assets/table-views.png)

*Table view with collapsible groups, view switching, and multiple field types.*

![Grid Multitable record detail drawer](assets/record-detail.png)

*Record detail drawer: edit every field without leaving the table and step through previous / next records.*

### Highlights

- **Multiple sheets per file**: one `.grid` file acts as a workbook with one or more independent sheets. Each sheet keeps its own fields, rows, views, filters, sorting, grouping, row height, and announcement. Switch sheets from the bottom tab bar, add a sheet with `+`, double-click a tab to rename it, right-click or drag a tab to duplicate, reorder, or delete it (at least one sheet remains). Existing single-table `.grid` files open automatically as one-sheet workbooks.
- **Sub-records (same-sheet parent/child rows)**: any record in a sheet can have child records using that sheet's own fields. Table rows show hierarchy numbering (`1`, `1.1`, `1.1.1`), indentation, and dashed indent guides; parent rows show `+` to add a sub-record and a clickable sub-count icon to collapse or expand children in the first field, while records without children show `+` in the row action column on hover. Add a sub-record from the row `+`, the right-click menu, or the record drawer's "Sub-records" section. The drawer shows a parent link and direct children list. Dragging and move up/down stay within siblings and move the whole subtree; "Remove from parent / Outdent" promotes a child; duplicating keeps the parent; deleting a parent (or bulk deleting) cascades to all descendants and is undoable. Board, Gallery, and Calendar still show records as a flat list.
- **Four views**: Table, Board, Gallery, Calendar. Each view keeps its own filters, sort, grouping, hidden fields, row height, summaries, conditional formatting, and pinned first column.
- **Field types**: Text, Number, Progress, Link, Image, Note reference, Checkbox, Date, Single select, Multi select, Auto number, Created time, Last modified time, Formula.
- **Filter, group, sort**: nested filter conditions (match all / any, negate a single condition or a group), grouping with group sort, and multi-column sorting.
- **Table experience**: pinned first column; conditional formatting colors cells by field rules; four fixed-height presets (Regular 34px / Medium 52px / Tall 80px / Extra tall 120px) with top-left-aligned, wrapped text; column summaries (sum / average / min / max / count / empty / unique / checked); copy and paste cell ranges as TSV.
- **Formula field**: reference fields with `{Field name}`, with `+ - * / %`, comparisons, logic, `&` text concatenation, and `round / abs / floor / ceil / min / max / sum / avg / if / concat / today / days`.
- **Record detail drawer**: click an image / calendar chip, board card, gallery card, or the expand button on a table row to edit all fields in a right-side drawer; navigate previous / next, duplicate, or delete records.
- **Images and note references**: image cells open a small upload popover to upload / replace / remove the reference and preview images in tables, cards, and the drawer; note-reference cells search and open Markdown notes in the vault.
- **Import and export**: create a new `.grid` from CSV / TSV / XLSX (auto-detected delimiters and encoding, switchable XLSX sheets; import never overwrites an existing grid), and export the current table to XLSX.
- **Search and editing**: undo / redo, current-sheet search, global search across every `.grid` file and every sheet in the vault (space-separated keywords; results show the sheet name and open the matching sheet), and inline editing.
- **Bilingual UI**: follows Obsidian by default (Simplified Chinese / English elsewhere), or force 简体中文 / English in settings.

### Installation

Manual: copy these files into `<your-vault>/.obsidian/plugins/grid-multitable/`, restart Obsidian, and enable **Grid Multitable** under Community plugins.

```text
<your-vault>/.obsidian/plugins/grid-multitable/
├── main.js
├── manifest.json
└── styles.css
```

Or use BRAT and add the repository `rockdork/grid-multitable`.

### Usage

1. Create a `.grid` file in any folder, or click the table icon in the ribbon and choose **New blank grid** or **Import** in the New grid dialog.
2. Use the sheet tabs at the bottom to switch sheets; click `+` to add one, double-click to rename, or right-click / drag to duplicate, reorder, or delete. Each sheet has independent fields and views.
3. Add fields from **Fields** in the toolbar; use **Filter / Group / Sort / Row height** to configure the current view.
4. Open the view menu to switch to or create a Table / Board / Gallery / Calendar view.
5. On a parent row, click `+` next to the first field to add a sub-record and click the sub-count icon to collapse or expand children; for a record without children, hover the row and click `+` in the right action column. Right-click a row for **Add sub-record / Remove from parent / Outdent one level**.
6. Hover the left edge of a table row and click expand, or click a record in Board / Gallery / Calendar, to edit it in the right-side drawer; the drawer shows the parent record link and a direct sub-records list.
7. Use **Export** to export the current sheet as XLSX, or right-click a folder in the file explorer to import CSV / TSV / XLSX as a new single-sheet grid.

### Automation: API / CLI

Grid Multitable exposes the same `.grid` data layer to other tools without creating a second data source.

- **Plugin API** — `app.plugins.plugins["grid-multitable"].api` provides `describe`, `list`, `schema`, `query`, `addRow`, `updateRow`, `updateCell`, `deleteRow`, `setParent`, and `batch`. A `.grid` file is a workbook of independent sheets: pass `{ sheet: "Sheet name or ID" }` to target one, or omit it to use the active/first sheet. `list` and `schema` return sheet summaries; reads use a saved view's filters and sorts; writes are validated, serialized per file, and synced with any open grid view (including undo history). Rows may have a same-sheet `parentId`: pass `{ parent: "r_xxx" }` to `addRow`, call `setParent(file, rowId, parent)` (`parent: ""` promotes to top level), and use batch ops with `add-row` `parent` or `set-parent`; query results include `parentId` and `depth`, and `deleteRow` returns `deletedRowIds` for cascaded descendants.
- **Obsidian CLI** — requires Obsidian 1.12.2+ with the CLI enabled. Commands are namespaced under `grid-multitable:`: `list`, `query` (`format=md` supported), `schema`, `add-row`, `update-row`, `update-cell`, `delete-row`, `set-parent`, and `batch`. All commands except `list` accept `sheet="Sheet name or ID"`. `add-row` accepts `parent="r_xxx"`; `set-parent` takes `row="r_xxx"` and `parent="r_yyy"` (empty `parent=` promotes to top level). Add `dry=1` to preview writes without saving.

```text
obsidian vault="MyVault" grid-multitable:list
obsidian vault="MyVault" grid-multitable:query file="Project plan" sheet="Tasks" view="Done" format=md
obsidian vault="MyVault" grid-multitable:schema file="Project plan" sheet="Clients"
obsidian vault="MyVault" grid-multitable:add-row file="Project plan" sheet="Tasks" cells='{"Name":"New task"}'
obsidian vault="MyVault" grid-multitable:add-row file="Project plan" sheet="Tasks" cells='{"Name":"Subtask"}' parent="r_xxx"
obsidian vault="MyVault" grid-multitable:set-parent file="Project plan" sheet="Tasks" row="r_yyy" parent="r_xxx"
obsidian vault="MyVault" grid-multitable:set-parent file="Project plan" sheet="Tasks" row="r_yyy" parent=
obsidian vault="MyVault" grid-multitable:update-cell file="Project plan" sheet="Tasks" row="r_xxx" column="Status" value="Done"
obsidian vault="MyVault" grid-multitable:update-cell file="Project plan" row="r_xxx" column="Status" value= dry=1
```

API responses are JSON (`{ ok: true, ... }` or `{ ok: false, error: { code, message } }`). `select` / `multiselect` cells accept option names or IDs on write; `formula`, `autoNumber`, `createdTime`, and `lastModifiedTime` are read-only.

### Platform and privacy

- Desktop only, Obsidian 1.8.7 or later (CLI handlers require 1.12.2+ and are skipped safely on older versions).
- Table data stays in the `.grid` file inside your vault; no accounts, telemetry, or remote sync. A browser opens only when you click feedback or repository links.
- Chosen images are copied into the vault's default attachment folder; removing an image clears the cell reference without deleting the vault file. XLSX export writes only to the location you choose.

### Known limitations

- Desktop only; no mobile layout, accounts, collaboration, or cloud sync.
- Formulas only reference fields in the same sheet; no cross-sheet formulas, references, lookups, or rollups.
- CSV / TSV / XLSX import infers text, number, date, and checkbox fields only (not single / multi select), creates a single-sheet workbook, and limits are 20 MB, 50,000 rows, and 200 columns.
- XLSX export exports the current sheet only.
- Images are references to vault files; deleting an image file marks the cell as missing.
- Sub-records are same-sheet parent/child rows sharing the sheet's fields and appear as a hierarchy in Table view; Board / Gallery / Calendar show records flat, and there are no cross-sheet parent links or rollups.

Feedback: <https://github.com/rockdork/grid-multitable/issues> · Product spec: [docs/PRD.md](docs/PRD.md) · [MIT License](LICENSE)

---

## 简体中文

Grid Multitable 把 Obsidian 变成一个小型本地数据库：一个 `.grid` 文件就是一张表，支持**表格、看板、画册、日历**四种视图。字段、筛选、分组、排序、公式、图片和笔记引用都在库里完成，数据只存在本地，不需要账号或外部服务。适合管理内容选题、项目任务、阅读清单、素材库或轻量 CRM。

**关键词**：Obsidian 多维表格 · 数据库表格 · 子记录 · 父子记录 · 表格视图 · 看板视图 · 画册视图 · 日历视图 · XLSX 导入导出 · Notion Database / Airtable 替代

![Grid Multitable 表格视图：分组、视图切换与多字段展示](assets/table-views.png)

*表格视图：分组折叠、视图切换与多种字段类型。*

![Grid Multitable 记录详情抽屉](assets/record-detail.png)

*记录详情抽屉：不离开表格即可查看和编辑整条记录字段，并切换到上一条 / 下一条。*

### 核心能力

- **单文件多工作表**：一个 `.grid` 文件就是一个工作簿，可包含一个或多个完全独立的工作表（Sheet）。每个工作表独立保存字段、记录、视图、筛选、排序、分组、行高与公告。在底部的工作表标签栏切换工作表，点 `+` 新建，双击标签重命名，右键或拖拽标签可复制、排序或删除（至少保留一个工作表）。旧版单表 `.grid` 文件打开后自动作为单工作表工作簿使用。
- **子记录（同表父子记录）**：同一工作表内，任意一条记录都可以挂多级子记录，并沿用当前工作表的字段结构。表格行显示层级编号（`1`、`1.1`、`1.1.1`）、首列缩进与虚线引导；父行主字段内显示 `+` 添加子记录和可点击的子项计数图标（点击折叠 / 展开子记录），无子项的行悬停时在行末操作列显示 `+` 添加第一条子记录；右键菜单与详情抽屉「子记录」区同样可添加。详情抽屉显示父记录入口和直接子记录列表。拖拽和上移 / 下移只在同级兄弟间移动整棵子树；「移出子记录 / 提升一级」可把子记录提为同级或顶层；复制记录保留父级并插到原子树之后；删除父记录（含批量删除）会级联删除全部后代且可撤销。看板、画册、日历仍按平铺记录展示。
- **四种视图**：表格、看板、画册、日历；每个视图独立保存筛选、排序、分组、隐藏字段、行高、汇总、条件格式与固定首列。
- **字段类型**：文本、数字、进度、链接、图片、笔记引用、复选框、日期、单选、多选、编号、创建时间、最后修改时间、公式。
- **筛选、分组与排序**：嵌套筛选条件（满足所有 / 任一条件，可整组或单条件取反）、分组与分组排序、多列排序。
- **表格体验**：固定首列；条件格式按字段规则给单元格上色；四档固定行高（常规 34px / 中 52px / 高 80px / 超高 120px），单元格左上对齐并自动换行；列汇总（求和 / 平均 / 最小 / 最大 / 计数 / 空值 / 唯一值 / 已勾选）；单元格区域可复制粘贴为 TSV，与 Excel 互通。
- **公式字段**：用 `{字段名}` 引用同表字段，支持 `+ - * / %`、比较与逻辑运算、`&` 文本拼接，以及 `round / abs / floor / ceil / min / max / sum / avg / if / concat / today / days`。
- **记录详情抽屉**：点击图片 / 日历条目、看板卡片、画册卡片，或表格行首的展开按钮，在右侧抽屉编辑全部字段；支持上一条 / 下一条、复制记录和删除记录。
- **图片与笔记引用**：图片字段可上传 / 替换 / 移除引用，并在表格、卡片和抽屉中预览；笔记引用字段可搜索并打开库内 Markdown 笔记。
- **导入与导出**：从 CSV / TSV / XLSX 创建新 `.grid` 文件（自动识别分隔符与编码，XLSX 可切换工作表；导入永远只新建文件，不覆盖当前表格）；当前表格可导出为 XLSX。
- **搜索与编辑**：撤销 / 重做、当前工作表搜索、跨所有 `.grid` 文件与所有工作表的全局搜索（空格分隔多关键词；结果展示所属工作表并打开命中工作表）、行内编辑。
- **界面语言**：默认跟随 Obsidian（简体中文 / 其他语言显示英文），也可在设置中固定为中文或 English。

### 安装

手动安装：将以下文件复制到 `<你的库>/.obsidian/plugins/grid-multitable/`，重启 Obsidian 并在「第三方插件」中启用 **Grid Multitable**。

```text
<your-vault>/.obsidian/plugins/grid-multitable/
├── main.js
├── manifest.json
└── styles.css
```

或使用 BRAT：添加仓库 `rockdork/grid-multitable` 安装最新 Release。

### 使用

1. 在任意文件夹新建 `.grid` 文件，或点击左侧栏表格图标，在「新建多维表格」弹窗中选择「新建空白表格」或「导入」。
2. 用底部的工作表标签切换工作表；点 `+` 新建，双击标签重命名，右键或拖拽标签可复制、排序或删除。每个工作表拥有独立的字段与视图。
3. 用工具栏「字段管理」添加字段，用「筛选 / 分组 / 排序 / 行高」配置当前视图。
4. 展开视图菜单可切换或新建表格 / 看板 / 画册 / 日历视图。
5. 在父行主字段右侧点击 `+` 添加子记录，点击子项计数图标收起或展开子记录；无子项的行悬停后在行末操作列点击 `+` 添加第一条子记录；右键行可「添加子记录 / 移出子记录 / 提升一级」。
6. 在表格行首悬浮点击展开按钮，或点击看板 / 画册 / 日历中的记录，从右侧抽屉编辑整条记录；抽屉内显示父记录入口与直接子记录列表。
7. 用工具栏「导出」将当前工作表导出为 XLSX；也可以从文件列表右键文件夹导入 CSV / TSV / XLSX 为新的单工作表表格。

### 自动化：API / CLI

Grid Multitable 把同一套 `.grid` 数据层开放给其他工具，不产生第二份数据源。

- **插件 API** — `app.plugins.plugins["grid-multitable"].api` 提供 `describe`、`list`、`schema`、`query`、`addRow`、`updateRow`、`updateCell`、`deleteRow`、`setParent`、`batch`。一个 `.grid` 文件是由多个独立工作表组成的工作簿：传入 `{ sheet: "工作表名称或 ID" }` 可指定工作表，缺省使用当前活动工作表或首个工作表。`list` 与 `schema` 会返回工作表摘要；查询复用已保存视图的筛选与排序；写入会做类型校验、按文件串行，并同步到已打开的视图（含撤销记录）。行对象可带同工作表内的 `parentId`：`addRow` 传入 `{ parent: "r_xxx" }`，或用 `setParent(file, rowId, parent)`（`parent: ""` 提升为顶层）；batch 支持 `add-row` 的 `parent` 与 `set-parent`；查询结果附带 `parentId` 与 `depth`，`deleteRow` 返回包含级联后代的 `deletedRowIds`。
- **Obsidian CLI** — 需要 Obsidian 1.12.2+ 并启用 CLI。命令统一以 `grid-multitable:` 开头：`list`、`query`（支持 `format=md`）、`schema`、`add-row`、`update-row`、`update-cell`、`delete-row`、`set-parent`、`batch`。除 `list` 外均支持 `sheet="工作表名称或 ID"` 参数。`add-row` 支持 `parent="r_xxx"`；`set-parent` 接受 `row="r_xxx"` 与 `parent="r_yyy"`（`parent=` 留空可提升为顶层）。写命令加 `dry=1` 可预览结果而不落盘。

```text
obsidian vault="我的库" grid-multitable:list
obsidian vault="我的库" grid-multitable:query file="项目计划" sheet="任务" view="已完成" format=md
obsidian vault="我的库" grid-multitable:schema file="项目计划" sheet="客户"
obsidian vault="我的库" grid-multitable:add-row file="项目计划" sheet="任务" cells='{"名称":"新任务"}'
obsidian vault="我的库" grid-multitable:add-row file="项目计划" sheet="任务" cells='{"名称":"子任务"}' parent="r_xxx"
obsidian vault="我的库" grid-multitable:set-parent file="项目计划" sheet="任务" row="r_yyy" parent="r_xxx"
obsidian vault="我的库" grid-multitable:set-parent file="项目计划" sheet="任务" row="r_yyy" parent=
obsidian vault="我的库" grid-multitable:update-cell file="项目计划" sheet="任务" row="r_xxx" column="状态" value="完成"
obsidian vault="我的库" grid-multitable:update-cell file="项目计划" row="r_xxx" column="状态" value= dry=1
```

API 统一返回 JSON（成功为 `{ ok: true, ... }`，失败为 `{ ok: false, error: { code, message } }`）。单选 / 多选写入时接受选项名称或 ID；公式、自动编号、创建时间、最后修改时间为只读字段。

### 平台与隐私

- 仅桌面端，Obsidian 1.8.7 及以上（CLI 处理器需 1.12.2+；旧版本会自动跳过对应能力）。
- 表格数据只保存在当前库内的 `.grid` 文件；无账号、无遥测、无远程同步。只有点击反馈或仓库链接时才会打开浏览器。
- 选择的图片会复制到库的默认附件文件夹；移除图片只清除单元格引用，不删除库内文件。导出 XLSX 只写入你选择的保存位置。

### 已知限制

- 仅桌面端，无移动端布局；不支持账号、协作与云同步。
- 公式只引用同一工作表的字段，不支持跨工作表公式、引用、lookup 或 rollup。
- CSV / TSV / XLSX 导入只推断文本、数字、日期和勾选字段，不推断单选 / 多选；导入生成单工作表工作簿；文件上限 20 MB、50,000 行、200 列。
- XLSX 导出只导出当前工作表。
- 图片以库内文件引用保存，删除库内图片后单元格会标记为丢失。
- 子记录为同工作表父子记录，沿用当前工作表字段，仅在表格视图按层级展示；看板 / 画册 / 日历按平铺记录展示，不支持跨工作表父子关联或汇总。

反馈与问题：<https://github.com/rockdork/grid-multitable/issues> · 产品规格见 [docs/PRD.md](docs/PRD.md) · [MIT License](LICENSE)
