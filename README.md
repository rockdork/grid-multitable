# Grid Multitable · Local Multitable Database / 本地多维表格

## English

Grid Multitable turns Obsidian into a small local database: one `.grid` file is one table with **Table, Board, Gallery, and Calendar** views. Fields, filters, grouping, sorting, formulas, images, and note references all live inside your vault — no account, no external service. Use it for content pipelines, project tasks, reading lists, asset libraries, or a lightweight CRM.

**Keywords:** Obsidian database · multitable · spreadsheet · table view · board view · gallery view · calendar view · XLSX import/export · Notion Database / Airtable alternative

![Grid Multitable table view with grouping, view switching, and multiple field types](assets/table-views.png)

*Table view with collapsible groups, view switching, and multiple field types.*

![Grid Multitable record detail drawer](assets/record-detail.png)

*Record detail drawer: edit every field without leaving the table and step through previous / next records.*

### Highlights

- **Four views**: Table, Board, Gallery, Calendar. Each view keeps its own filters, sort, grouping, hidden fields, row height, summaries, conditional formatting, and pinned first column.
- **Field types**: Text, Number, Progress, Link, Image, Note reference, Checkbox, Date, Single select, Multi select, Auto number, Created time, Last modified time, Formula.
- **Filter, group, sort**: nested filter conditions (match all / any, negate a single condition or a group), grouping with group sort, and multi-column sorting.
- **Table experience**: pinned first column; conditional formatting colors cells by field rules; four fixed-height presets (Regular 34px / Medium 52px / Tall 80px / Extra tall 120px) with top-left-aligned, wrapped text; column summaries (sum / average / min / max / count / empty / unique / checked); copy and paste cell ranges as TSV.
- **Formula field**: reference fields with `{Field name}`, with `+ - * / %`, comparisons, logic, `&` text concatenation, and `round / abs / floor / ceil / min / max / sum / avg / if / concat / today / days`.
- **Record detail drawer**: click an image / calendar chip, board card, gallery card, or the expand button on a table row to edit all fields in a right-side drawer; navigate previous / next, duplicate, or delete records.
- **Images and note references**: image cells open a small upload popover to upload / replace / remove the reference and preview images in tables, cards, and the drawer; note-reference cells search and open Markdown notes in the vault.
- **Import and export**: create a new `.grid` from CSV / TSV / XLSX (auto-detected delimiters and encoding, switchable XLSX sheets; import never overwrites an existing grid), and export the current table to XLSX.
- **Search and editing**: undo / redo, current-grid search, global search across every `.grid` file in the vault (space-separated keywords), and inline editing.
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
2. Add fields from **Fields** in the toolbar; use **Filter / Group / Sort / Row height** to configure the current view.
3. Open the view menu to switch to or create a Table / Board / Gallery / Calendar view.
4. Hover the left edge of a table row and click expand, or click a record in Board / Gallery / Calendar, to edit it in the right-side drawer.
5. Use **Export** to export XLSX, or right-click a folder in the file explorer to import CSV / TSV / XLSX as a new grid.

### Automation: API / CLI / Bases

Grid Multitable exposes the same `.grid` data layer to other tools without creating a second data source.

- **Plugin API** — `app.plugins.plugins["grid-multitable"].api` provides `describe`, `list`, `schema`, `query`, `addRow`, `updateRow`, `updateCell`, `deleteRow`, and `batch`. Reads use a saved view's filters and sorts; writes are validated, serialized per file, and synced with any open grid view (including undo history).
- **Obsidian CLI** — requires Obsidian 1.12.2+ with the CLI enabled. Commands are namespaced under `grid-multitable:`: `list`, `query` (`format=md` supported), `schema`, `add-row`, `update-row`, `update-cell`, `delete-row`, and `batch`. Add `dry=1` to preview writes without saving.
- **Bases custom view** — Obsidian 1.10.0+ with Bases enabled can use `type: grid-multitable` to list items in a read-only table and open files on click.

```text
obsidian vault="MyVault" grid-multitable:list
obsidian vault="MyVault" grid-multitable:query file="Project plan" view="Done" format=md
obsidian vault="MyVault" grid-multitable:add-row file="Project plan" cells='{"Name":"New task"}'
obsidian vault="MyVault" grid-multitable:update-cell file="Project plan" row="r_xxx" column="Status" value="Done"
obsidian vault="MyVault" grid-multitable:update-cell file="Project plan" row="r_xxx" column="Status" value= dry=1
```

```yaml
# example .base
views:
  - type: grid-multitable
    name: Grid
```

API responses are JSON (`{ ok: true, ... }` or `{ ok: false, error: { code, message } }`). `select` / `multiselect` cells accept option names or IDs on write; `formula`, `autoNumber`, `createdTime`, and `lastModifiedTime` are read-only.

### Platform and privacy

- Desktop only, Obsidian 1.8.7 or later (CLI handlers require 1.12.2+; Bases view requires 1.10.0+; both are skipped safely on older versions).
- Table data stays in the `.grid` file inside your vault; no accounts, telemetry, or remote sync. A browser opens only when you click feedback or repository links.
- Chosen images are copied into the vault's default attachment folder; removing an image clears the cell reference without deleting the vault file. XLSX export writes only to the location you choose.

### Known limitations

- Desktop only; no mobile layout, accounts, collaboration, or cloud sync.
- Formulas only reference fields in the same table; no cross-table lookups or rollups.
- CSV / TSV / XLSX import infers text, number, date, and checkbox fields only (not single / multi select); limits are 20 MB, 50,000 rows, and 200 columns.
- Images are references to vault files; deleting an image file marks the cell as missing.

Feedback: <https://github.com/rockdork/grid-multitable/issues> · Product spec: [docs/PRD.md](docs/PRD.md) · [MIT License](LICENSE)

---

## 简体中文

Grid Multitable 把 Obsidian 变成一个小型本地数据库：一个 `.grid` 文件就是一张表，支持**表格、看板、画册、日历**四种视图。字段、筛选、分组、排序、公式、图片和笔记引用都在库里完成，数据只存在本地，不需要账号或外部服务。适合管理内容选题、项目任务、阅读清单、素材库或轻量 CRM。

**关键词**：Obsidian 多维表格 · 数据库表格 · 表格视图 · 看板视图 · 画册视图 · 日历视图 · XLSX 导入导出 · Notion Database / Airtable 替代

![Grid Multitable 表格视图：分组、视图切换与多字段展示](assets/table-views.png)

*表格视图：分组折叠、视图切换与多种字段类型。*

![Grid Multitable 记录详情抽屉](assets/record-detail.png)

*记录详情抽屉：不离开表格即可查看和编辑整条记录字段，并切换到上一条 / 下一条。*

### 核心能力

- **四种视图**：表格、看板、画册、日历；每个视图独立保存筛选、排序、分组、隐藏字段、行高、汇总、条件格式与固定首列。
- **字段类型**：文本、数字、进度、链接、图片、笔记引用、复选框、日期、单选、多选、编号、创建时间、最后修改时间、公式。
- **筛选、分组与排序**：嵌套筛选条件（满足所有 / 任一条件，可整组或单条件取反）、分组与分组排序、多列排序。
- **表格体验**：固定首列；条件格式按字段规则给单元格上色；四档固定行高（常规 34px / 中 52px / 高 80px / 超高 120px），单元格左上对齐并自动换行；列汇总（求和 / 平均 / 最小 / 最大 / 计数 / 空值 / 唯一值 / 已勾选）；单元格区域可复制粘贴为 TSV，与 Excel 互通。
- **公式字段**：用 `{字段名}` 引用同表字段，支持 `+ - * / %`、比较与逻辑运算、`&` 文本拼接，以及 `round / abs / floor / ceil / min / max / sum / avg / if / concat / today / days`。
- **记录详情抽屉**：点击图片 / 日历条目、看板卡片、画册卡片，或表格行首的展开按钮，在右侧抽屉编辑全部字段；支持上一条 / 下一条、复制记录和删除记录。
- **图片与笔记引用**：图片字段可上传 / 替换 / 移除引用，并在表格、卡片和抽屉中预览；笔记引用字段可搜索并打开库内 Markdown 笔记。
- **导入与导出**：从 CSV / TSV / XLSX 创建新 `.grid` 文件（自动识别分隔符与编码，XLSX 可切换工作表；导入永远只新建文件，不覆盖当前表格）；当前表格可导出为 XLSX。
- **搜索与编辑**：撤销 / 重做、当前表格搜索、跨所有 `.grid` 的全局搜索（空格分隔多关键词）、行内编辑。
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
2. 用工具栏「字段管理」添加字段，用「筛选 / 分组 / 排序 / 行高」配置当前视图。
3. 展开视图菜单可切换或新建表格 / 看板 / 画册 / 日历视图。
4. 在表格行首悬浮点击展开按钮，或点击看板 / 画册 / 日历中的记录，从右侧抽屉编辑整条记录。
5. 用工具栏「导出」导出 XLSX；也可以从文件列表右键文件夹导入 CSV / TSV / XLSX 为新表格。

### 自动化：API / CLI / Bases

Grid Multitable 把同一套 `.grid` 数据层开放给其他工具，不产生第二份数据源。

- **插件 API** — `app.plugins.plugins["grid-multitable"].api` 提供 `describe`、`list`、`schema`、`query`、`addRow`、`updateRow`、`updateCell`、`deleteRow`、`batch`。查询复用已保存视图的筛选与排序；写入会做类型校验、按文件串行，并同步到已打开的视图（含撤销记录）。
- **Obsidian CLI** — 需要 Obsidian 1.12.2+ 并启用 CLI。命令统一以 `grid-multitable:` 开头：`list`、`query`（支持 `format=md`）、`schema`、`add-row`、`update-row`、`update-cell`、`delete-row`、`batch`。写命令加 `dry=1` 可预览结果而不落盘。
- **Bases 自定义视图** — Obsidian 1.10.0+ 启用 Bases 后，可在 `.base` 中使用 `type: grid-multitable`，以只读表格查看条目并点击打开文件。

```text
obsidian vault="我的库" grid-multitable:list
obsidian vault="我的库" grid-multitable:query file="项目计划" view="已完成" format=md
obsidian vault="我的库" grid-multitable:add-row file="项目计划" cells='{"名称":"新任务"}'
obsidian vault="我的库" grid-multitable:update-cell file="项目计划" row="r_xxx" column="状态" value="完成"
obsidian vault="我的库" grid-multitable:update-cell file="项目计划" row="r_xxx" column="状态" value= dry=1
```

```yaml
# .base 示例
views:
  - type: grid-multitable
    name: 多维表格
```

API 统一返回 JSON（成功为 `{ ok: true, ... }`，失败为 `{ ok: false, error: { code, message } }`）。单选 / 多选写入时接受选项名称或 ID；公式、自动编号、创建时间、最后修改时间为只读字段。

### 平台与隐私

- 仅桌面端，Obsidian 1.8.7 及以上（CLI 处理器需 1.12.2+，Bases 视图需 1.10.0+；旧版本会自动跳过对应能力）。
- 表格数据只保存在当前库内的 `.grid` 文件；无账号、无遥测、无远程同步。只有点击反馈或仓库链接时才会打开浏览器。
- 选择的图片会复制到库的默认附件文件夹；移除图片只清除单元格引用，不删除库内文件。导出 XLSX 只写入你选择的保存位置。

### 已知限制

- 仅桌面端，无移动端布局；不支持账号、协作与云同步。
- 公式只引用同一张表的字段，不支持跨表 lookup / rollup。
- CSV / TSV / XLSX 导入只推断文本、数字、日期和勾选字段，不推断单选 / 多选；文件上限 20 MB、50,000 行、200 列。
- 图片以库内文件引用保存，删除库内图片后单元格会标记为丢失。

反馈与问题：<https://github.com/rockdork/grid-multitable/issues> · 产品规格见 [docs/PRD.md](docs/PRD.md) · [MIT License](LICENSE)
