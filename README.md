# Grid Multitable / Grid 多维表格

A local multidimensional table database inside Obsidian, stored in a single `.grid` JSON file. No notes are split off and no external service is required.

[English](#english) · [简体中文](#简体中文)

---

## English

### Features

- **Field types**: Text, Number, Progress, Link, Image, Note reference, Checkbox, Date, Single select, Multi select, Auto number, Created time, Last modified time
- **Bilingual UI**: Follows Obsidian's language by default — Simplified Chinese shows Chinese; all other languages show English. You can also force 简体中文 or English in the plugin settings.
- **Four view types**: Table, Board, Gallery, Calendar
- **View capabilities**:
  - Filters (match all conditions / match any condition)
  - Grouping with group sort (A → Z / Z → A)
  - Sorting (ascending / descending)
  - Filters, sort, grouping, hidden fields, row height, and view settings are saved per view
- **Record detail drawer**: Click an image/calendar chip, board card, gallery card, or the expand button on a table row to edit all fields in a right-side drawer; navigate to the previous or next record without closing it, and duplicate or delete records
- **Image field**: Click an image cell to open a small upload popover; preview the current image, upload or drop a replacement, or remove the reference from that cell (the vault file is kept). Imported images are saved in your Obsidian attachment folder and previewed in table cells, cards, and the drawer; if an image file is deleted from the vault, cells show it as missing and the popover lets you re-upload or remove the reference
- **Note reference field**: Search and reference Markdown notes in the current vault; click to open the referenced note
- **XLSX export**: Export the current table via the system save dialog
- **Undo / redo, search, announcement, inline editing**

### Installation

#### Manual installation

Copy the following files into your vault:

```text
<your-vault>/.obsidian/plugins/grid-multitable/
├── main.js
├── manifest.json
└── styles.css
```

Restart Obsidian, then enable **Grid 多维表格** under Community plugins.

### Usage

1. Create a `.grid` file in any folder, or click the table icon in the ribbon to create one.
2. Add fields from **Fields** in the toolbar.
3. Use **Filter**, **Group**, and **Sort** in the toolbar to configure the current view; open them again to edit or clear conditions.
4. Hover the left edge of a table row and click the expand button, or click a record in Board / Gallery / Calendar, to open the record detail drawer on the right.
5. Click an Image cell to open its upload popover (upload / replace / remove); click a Note reference cell to pick or open a vault note.
6. Click **Export** in the toolbar to export XLSX.

### Platform

Desktop Obsidian only (`isDesktopOnly: true`), Obsidian 1.8.7 or later. XLSX export uses the system save dialog when available, otherwise it saves next to the `.grid` file in the vault.

### Privacy and data access

- Table data is stored only in the local `.grid` file in your vault. The plugin has no telemetry, accounts, uploads, or remote sync.
- **External link**: Clicking **Submit feedback** in the plugin settings opens a Tencent Docs form in your browser to submit suggestions. No network request is made unless you click it.
- **Files outside the vault**: When you choose an image for an Image field, the plugin reads the local image you selected through the system file picker and copies it into your vault's default attachment folder; it does not read other unselected files. Removing an image only clears the cell reference; the vault file itself is not deleted.
- **Note references**: Only opens Markdown notes inside the current Obsidian vault.
- **Export**: Uses the system save dialog to write XLSX to the location you choose.

### Development

This repository is an Obsidian plugin with no third-party runtime dependencies:

- `main.js`: readable source code and the plugin entry file, no build step
- `styles.css`: plugin styles
- `manifest.json`: plugin manifest
- `versions.json`: version to minimum Obsidian version mapping

Local check:

```bash
node --check main.js
```

### Feedback

Found a bug or have a suggestion? Open plugin settings and click **Submit feedback**, or visit:

<https://docs.qq.com/smartsheet/form/AdcPaBcltOKC%2Ft00i2h%2FvJ4raj?tab=t00i2h>

### License

[MIT License](LICENSE).

Some icon path styles are inspired by [Lucide](https://lucide.dev/) and [Feather Icons](https://feathericons.com/). See [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md) for their license notices.

---

## 简体中文

### 功能

- **字段类型**：文本、数字、进度、链接、图片、笔记引用、复选框、日期、单选、多选、编号、创建时间、最后修改时间
- **中英双语界面**：默认跟随 Obsidian 语言——简体中文显示中文，其他语言一律显示英文；也可在插件设置中手动指定简体中文或 English
- **四种视图**：表格、看板、画册、日历
- **视图能力**：
  - 筛选条件（支持「满足所有条件 / 满足任一条件」）
  - 分组与分组排序（A → Z / Z → A）
  - 排序（升序 / 降序）
  - 按视图独立保存筛选、排序、分组、隐藏字段、行高与视图配置
- **记录详情抽屉**：点击图片/日历条目、看板卡片、画册卡片，或表格行首展开按钮，从右侧抽屉编辑全部字段；可直接切换到上一条/下一条记录，并支持复制记录、删除记录
- **图片字段**：点击图片单元格会打开一个小上传浮窗，可预览当前图片、上传或拖入新图片、或移除这一格的引用（不删除库内文件）。图片自动保存到 Obsidian 默认附件文件夹，并在表格、卡片和抽屉中直接预览；若图片文件已从库中删除，会显示为已丢失，可在浮窗里重新上传或移除引用
- **笔记引用字段**：搜索并引用库内 Markdown 笔记，点击即可打开对应笔记
- **导出 XLSX**：导出当前表格，支持系统保存位置选择
- **撤销 / 重做、搜索、公告、行内编辑**

### 安装

#### 手动安装

将以下文件放入你的库目录：

```text
<你的库>/.obsidian/plugins/grid-multitable/
├── main.js
├── manifest.json
└── styles.css
```

重启 Obsidian，或在「第三方插件」中启用 **Grid 多维表格**。

### 使用

1. 在任意文件夹新建 `.grid` 文件，或在左侧功能区点击表格图标新建文件。
2. 通过工具栏「字段管理」添加字段。
3. 点击工具栏「筛选」「分组」「排序」配置当前视图；再次打开可修改或清空条件。
4. 在表格行首悬浮点击展开按钮，或点击看板/画册/日历中的记录，打开右侧详情抽屉。
5. 在图片字段单元格中点击打开上传浮窗（上传 / 更换 / 移除）；在笔记引用字段中点击选择或打开库内笔记。
6. 点击工具栏「导出」导出 XLSX。

### 平台支持

仅支持桌面端 Obsidian（`isDesktopOnly: true`），需要 Obsidian 1.8.7 或更高版本。XLSX 导出优先使用系统保存对话框；不可用时保存到库内 `.grid` 文件所在目录。

### 隐私与数据访问说明

- 表格数据只保存在你的本地 Obsidian 库 `.grid` 文件中，插件没有遥测、账号、上传或远程同步。
- **外部链接**：在插件设置页点击「提交反馈」时，会在浏览器打开腾讯文档收集表单（用于提交优化建议）；不点击不会发起任何网络访问。
- **库外文件访问**：使用图片字段选择图片时，会通过系统文件选择框读取你选中的本地图片，并复制到当前库的默认附件文件夹；不会读取其他未选择的文件。移除图片只清除单元格引用，不会删除库内文件。
- **笔记引用**：只打开当前 Obsidian 库内的 Markdown 笔记。
- **导出**：桌面端导出时使用系统保存对话框将 XLSX 写入你指定的位置。

### 开发

本仓库是一个无第三方运行时依赖的 Obsidian 插件：

- `main.js`：可读源码，同时也是插件入口文件，无构建步骤
- `styles.css`：插件样式
- `manifest.json`：插件清单
- `versions.json`：版本与最低 Obsidian 版本映射

本地检查：

```bash
node --check main.js
```

### 反馈

发现 bug 或有优化建议，可在插件设置页点击「提交反馈」，或访问：

<https://docs.qq.com/smartsheet/form/AdcPaBcltOKC%2Ft00i2h%2FvJ4raj?tab=t00i2h>

### 许可

本项目使用 [MIT License](LICENSE)。

部分图标路径样式参考自 [Lucide](https://lucide.dev/) 与 [Feather Icons](https://feathericons.com/)，许可声明见 [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md)。
