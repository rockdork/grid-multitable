# Grid Multitable · Local Multitable Database in a Single .grid File

[简体中文](README.zh.md) | **English**

A local multidimensional table database inside Obsidian, stored in a single `.grid` JSON file. No notes are split off and no external service is required.

Keywords: Obsidian multitable, database, grid, table, board, gallery, calendar, filters, grouping, XLSX import and export.

## Features

- **Field types**: Text, Number, Progress, Link, Image, Note reference, Checkbox, Date, Single select, Multi select, Auto number, Created time, Last modified time, Formula
- **Bilingual UI**: Follows Obsidian's language by default — Simplified Chinese shows Chinese; all other languages show English. You can also force 简体中文 or English in the plugin settings.
- **Four view types**: Table, Board, Gallery, Calendar
- **View capabilities**:
  - Filters (match all conditions / match any condition)
  - Grouping with group sort (A → Z / Z → A)
  - Multi-column sorting (reorder priority, ascending / descending)
  - Pin first column (from the table view menu; stays visible while scrolling horizontally)
  - Conditional formatting (table view menu → Conditional formatting…; color cells by field conditions for text / number / date / single select / multi select / checkbox, with multiple rules)
  - Fixed-height row presets: Regular 34px (1 line), Medium 52px (2 lines), Tall 80px (4 lines), Extra tall 120px (6 lines); cell content is top-left aligned, text and links always wrap within the column and truncate with ellipsis beyond the preset line count, and inline editing starts at the same position
  - Column summaries (sum / average / min / max / count / empty / unique / checked)
  - Copy and paste cell ranges as TSV
  - Filters, sort, grouping, hidden fields, row height, summaries, conditional rules, pinned first column, and view settings are saved per view
- **Formula field**: reference fields with `{Field name}`, supports `+ - * / %`, comparisons, logic, `&` text concatenation, and `round / abs / floor / ceil / min / max / sum / avg / if / concat / today / days`; read-only, usable in filters, sorting, summaries, copy/paste and XLSX export
- **Calendar view**: drag a chip to another day to reschedule
- **New grid dialog**: click **New grid** in the ribbon or run it from the command palette to choose **New blank grid** or **Import** (create a new grid from CSV / TSV / XLSX); every option creates a new `.grid` file
- **CSV / TSV / XLSX import**: use the new-grid dialog, run **Import new grid from CSV / TSV / XLSX** from the command palette, or right-click a folder in the file explorer; delimiters and UTF-8 / GBK / UTF-16 encoding are detected automatically for CSV / TSV, XLSX sheets can be switched; the first-row header can be toggled with a preview, and numbers, dates and checkboxes are inferred into a new `.grid` file that opens in a new tab (existing grids are never overwritten or changed)
- **Global search**: run **Search all grids** from the command palette to search records across every `.grid` file in the vault; space-separated keywords must all match, and clicking a result opens the file and focuses the record
- **Record detail drawer**: Click an image/calendar chip, board card, gallery card, or the expand button on a table row to edit all fields in a right-side drawer; navigate to the previous or next record without closing it, and duplicate or delete records
- **Image field**: Click an image cell to open a small upload popover; preview the current image, upload or drop a replacement, or remove the reference from that cell (the vault file is kept). Imported images are saved in your Obsidian attachment folder and previewed in table cells, cards, and the drawer; if an image file is deleted from the vault, cells show it as missing and the popover lets you re-upload or remove the reference
- **Note reference field**: Search and reference Markdown notes in the current vault; click to open the referenced note
- **XLSX export**: Export the current table via the system save dialog
- **Undo / redo, current-grid search (space-separated keywords), global search, announcement, inline editing**

## Installation

### Manual installation

Copy the following files into your vault:

```text
<your-vault>/.obsidian/plugins/grid-multitable/
├── main.js
├── manifest.json
└── styles.css
```

Restart Obsidian, then enable **Grid Multitable** under Community plugins.

### BRAT (optional)

Add the repository `rockdork/grid-multitable` in BRAT to install the latest GitHub release.

## Usage

1. Create a `.grid` file in any folder, or click the table icon in the ribbon to open the **New grid** dialog and choose **New blank grid** or **Import**.
2. Add fields from **Fields** in the toolbar.
3. Use **Filter**, **Group**, and **Sort** in the toolbar to configure the current view; open them again to edit or clear conditions.
4. Hover the left edge of a table row and click the expand button, or click a record in Board / Gallery / Calendar, to open the record detail drawer on the right.
5. Click an Image cell to open its upload popover (upload / replace / remove); click a Note reference cell to pick or open a vault note.
6. Click **Export** in the toolbar to export XLSX.
7. Use the **New grid** dialog, run **Import new grid from CSV / TSV / XLSX** from the command palette, or right-click a folder in the file explorer. Importing always creates a new `.grid` file and opens it in a new tab without overwriting or changing existing grids.

## Platform

Desktop Obsidian only (`isDesktopOnly: true`), Obsidian 1.8.7 or later. XLSX export uses the system save dialog when available, otherwise it saves next to the `.grid` file in the vault.

## Settings

| Setting | Description |
|---|---|
| Interface language | `Auto` (follows Obsidian), `简体中文`, `English`; applies immediately |
| Default folder for new files | Pick an existing vault folder (including Vault root); existing files are not moved |
| Apply default template to empty files | Generate the default fields when opening an empty `.grid` file |
| Feedback | Opens GitHub Issues |
| About | Shows the current version and opens the GitHub repository |

## Privacy and data access

- Table data is stored only in the local `.grid` file in your vault. The plugin has no telemetry, accounts, uploads, or remote sync.
- **External links**: Clicking **Submit feedback** or the GitHub repository button opens GitHub in your browser. No network request is made unless you click.
- **Files outside the vault**: When you choose an image for an Image field, the plugin reads the local image you selected through the system file picker and copies it into your vault's default attachment folder; it does not read other unselected files. Removing an image only clears the cell reference; the vault file itself is not deleted.
- **Note references**: Only opens Markdown notes inside the current Obsidian vault.
- **Export**: Uses the system save dialog to write XLSX to the location you choose.

## Known limitations

- Desktop only; no mobile layout.
- No account, collaboration, or cloud sync.
- Formulas only reference fields in the same table and use built-in functions; no cross-table lookups or rollups.
- CSV / TSV / XLSX import infers text, number, date and checkbox fields only; it does not infer single/multi select columns. Dates support `YYYY-MM-DD` and `YYYY/MM/DD`. File limits: 20 MB, 50,000 rows, 200 columns. XLSX selects the first visible sheet by default and lets you switch sheets; it reads cell values only (formulas use the result saved by Excel and are not recalculated; percentages, currency and other number formats are read as raw values), keeps date-times as text, caps decompressed content at 256 MB, and does not split merged cells or read legacy `.xls`, encrypted workbooks, or images.
- Images are referenced from vault files; deleting a vault image marks the cell as missing.

## Development

This repository is an Obsidian plugin with no third-party runtime dependencies:

- `main.js`: readable source code and the plugin entry file, no build step
- `styles.css`: plugin styles
- `manifest.json`: plugin manifest
- `versions.json`: version to minimum Obsidian version mapping

Local check:

```bash
npm run check
npm test
```

`npm test` runs `tests/xlsx-import.test.js` (XLSX / CSV import regression tests) and `tests/tooltip.test.js` (tooltip behavior regression tests), zero dependencies, Node 18+.

See [docs/PRD.md](docs/PRD.md) for the product spec and technical constraints.

## Feedback

Found a bug or have a suggestion? Open an issue:

<https://github.com/rockdork/grid-multitable/issues>

## License

[MIT License](LICENSE).

Some icon path styles are inspired by [Lucide](https://lucide.dev/) and [Feather Icons](https://feathericons.com/). See [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md) for their license notices.
