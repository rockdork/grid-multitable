> 🔴 **本仓只是工作区的一部分——公共内容在上一层 `~/Projects/`，不在这里。**
>
> **每次对话开始，先读 `~/Projects/AGENTS.md`（工作区红线）。** 其余按场景往上找：
>
> | 我正在做 | 去上层 `~/Projects/` 找 |
> |---|---|
> | commit / push / 发版 / 双推 | `infra/remotes.md` + `scripts/publish.sh` |
> | 部署 / nginx / systemd / 换服务器 | `infra/server.md`（另见 `AGENTS.md` 部署红线） |
> | 建仓 / token / SSH key / 远端地址 | `infra/remotes.md` |
> | 新建项目 / 接入新仓 / 换机器 | `AGENTS.md` §九 |
> | 拿不准某个做法是否被禁止 | `AGENTS.md` |
> | 跨产品规划 / 动到别处 | `docs/` |
> | 做插件 / 插件命名·版本·发版 / 插件通用规范 | `docs/plugin-standard.md` |

# AGENTS.md · grid-multitable（Grid Multitable）

> Obsidian 多维表格插件。产品规格见 [docs/PRD.md](docs/PRD.md)，使用说明见 [README.zh.md](README.zh.md)。
> 通用插件规则见 `~/Projects/docs/plugin-standard.md`，本文件只写本仓专属约束。

## 约束

- **单文件 `.grid` 是数据真源**：整张表存在同一份本地 JSON 里；🚫 不得引入私有数据库、云端账号或遥测。`data.json` 只存插件设置，不提交。
- **源码形态**：单文件直改——`main.js`（可读 CommonJS）+ `styles.css`，无构建步骤。
- **设置中心**：顺序固定为界面语言 → 默认文件夹 → 空文件模板 → 问题反馈 → 关于；文件夹只能从库内下拉选择，不手输；说明每条压到一行，顶部不放介绍段落；语言切换后即时刷新设置页与已打开视图。
- **双语文案**：统一通过 `__t(zh, en)` 或 `EN_UI`；反馈入口 GitHub Issues。
- **视觉约束**：类名统一 `.og-` 前缀；只用 Obsidian 主题变量，不写死颜色（图标/第三方许可除外）。
- **仅桌面端**：`isDesktopOnly: true`，不引入移动端不支持的 API。
