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

# AGENTS.md · grid-multitable（Grid Multitable）

> Obsidian 多维表格插件。产品规格见 [docs/PRD.md](docs/PRD.md)，使用说明见 [README.zh.md](README.zh.md)。

## 约束

- **单文件 `.grid` 是数据真源**：整张表存在同一份本地 JSON 里；🚫 不得引入私有数据库、云端账号或遥测。`data.json` 只存插件设置，不提交。
- **本仓是源码真源**：插件实现直接维护在 `main.js`（可读 CommonJS 单文件，无构建步骤）+ `styles.css`；🚫 不得只改已安装副本而不回写本仓。
- **发布元数据一致**：`manifest.json` 的 `id` 为 `grid-multitable`，版本与 `package.json` 一致；Obsidian 社区插件 Release tag 必须与 `manifest.json` 的 `version` 逐字一致（无 `v` 前缀），同时保留同提交的 `vX.Y.Z` 工作区 tag。🚫 日常不 bump 版本、不打 tag、不打包发版。
- **设置中心**：顺序固定为界面语言 → 默认文件夹 → 空文件模板 → 问题反馈 → 关于；文件夹只能从库内下拉选择，不手输；说明每条压到一行，顶部不放介绍段落；语言切换后即时刷新设置页与已打开视图。
- **双语文案**：所有用户可见文字通过 `__t(zh, en)` 或 `EN_UI` 提供中英两份；简体中文判断统一 `/^zh/i`；反馈入口统一 GitHub Issues。
- **视觉约束**：只用 Obsidian 主题变量，不写死颜色（图标/第三方许可除外）；样式类名统一 `.og-` 前缀，不覆盖全局类；仅桌面端（`isDesktopOnly: true`），不引入移动端不支持的 API。
- **验证**：改完先 `node --check main.js`，校验 manifest/package/versions JSON 可解析；在 Obsidian 实机重载插件并检查 `dev:errors`；测试只用临时数据并清理，不触碰用户真实 `.grid` 文件。临时文件放仓根 `.tmp/`，用完即删。
- **运行时零第三方依赖**：只使用 Obsidian API 与标准 Web API；无需构建工具链。
