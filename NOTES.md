# NOTES.md — RoamSkin 工具与环境事实

写给「读规格的 agent」，不是日记。具体发版步骤不在这里复制（唯一规则源是 `workflows/release.md`）；这里只记源码/manifest 里看不出来的环境事实、踩坑实测与统一术语，每条注明出处或实测时间（本仓时区 UTC+8，日期 2026-12-29）。

## 仓库与 git 环境

- GitHub 仓库：`https://github.com/a1121611810/pi-roam-skins`（owner `a1121611810`，公开），`plugin.json.name = lilianda.kimilook`，`package.json.name = pi-roam-skins`（npm 包名）。内部插件名不动，用户主题偏好存在 `lilianda.kimilook` 名下，改名不换 ID。
- **GitHub 仓库 git 对象格式是 SHA-256**（提交/tag 哈希为 64 位十六进制），本地仓库同样 `--object-format=sha256`。GitHub API `object_format` 字段返回 `null` 不代表 sha1——以 `gh api .../commits/main --jq .sha` 长度 64 为准。`git archive vX.Y.Z` 在 sha256 本地仓库正常工作（2026-12-29 对 `v0.12.4` 实测）。
- `main` 当前**无分支保护、无 rulesets**，owner 可直接 `git push origin main`（`gh api .../branches/main/protection` 返回 404；`rulesets` 返回 `[]`）。
- 本机直连 GitHub 的 git HTTPS 智能传输和 `github.com:22` SSH 都会偶发卡握手或超时；**本仓库 `.git/config` 已配** `core.sshCommand` 走 `ssh -o HostName=ssh.github.com -p 443 ...`，直接用 `git push` / `git fetch` 稳定秒通。写脚本调用网络 git 时仍要加 `GIT_TERMINAL_PROMPT=0` 与 `timeout`。
- `.playwright-cli/`（根目录下偶现的测试快照目录）自带内容为 `*` 的 `.gitignore`，会自我忽略；不在 `package.json` `files` 白名单里，也不影响打包。

## npm 与 CI 发布事实（实测）

- npm 包 `pi-roam-skins` 已发布：首版 `0.12.1` 由用户本地交互 `npm publish --access public`（2FA OTP）引导发布；`0.12.2`、`0.12.3`、`0.12.4` 均通过 GitHub Actions tag 流程 OIDC 发布成功并带 SLSA v1 provenance。版本列表里的 `0.0.0-stage` 是 npm staging 占位项，与 `latest` 无关。
- npm 账号登录身份为 `goodali`；本机交互 shell 与 agent 非交互 shell 对 OTP 的处理不同：**`npm trust list` 这类读信任配置的命令在非交互终端也会返回 `EOTP`**（连读列表都要一次性密码）。因此验证 OIDC 配置是否正确的可行手段是看真实 tag 发布的 CI 日志与 registry 结果，不靠后台非交互跑 `npm trust list`。
- Trusted Publisher 已在 npm 配好：GitHub Actions，workflow filename `ci.yml`（发布 job 就在 `ci.yml` 里，没有单独的 `publish.yml`），允许直接 `npm publish`。Publishing access 已设为 `Require two-factor authentication and disallow bypass 2fa tokens (recommended)` 最严档——npm 页面蓝框官方注明此档与 OIDC trusted publishers 完全兼容，已在 `0.12.4` 实测发通。
- CI OIDC 的硬细节（见 `ci.yml` 与实测）：
  - `setup-node` 不能设 `registry-url`（会写占位 `_authToken` 让 OIDC 失败变成误导性 404），不开缓存（不设 `cache` 参数即可，`setup-node@v4` 不认 `package-manager-cache` 参数会报 Unexpected input 警告，`v6` 用 Node 24 运行消掉 Node 20 弃用警告）。
  - OIDC 要求 npm CLI ≥11.5.1、GitHub 托管 runner；`node-version: "26.15.1"` 自带 npm `11.21.3`，同时满足 `npm trust` 要求的 ≥11.15.0。
  - `actions/checkout@v4` 在 sha256 仓库上必败（`couldn't find remote ref <64hex>`，`run 52439426758` 实测），所以 `ci.yml` 用 `gh api "repos/$GITHUB_REPOSITORY/tarball/$REF"` 下载解压源码。
- **tag run 的基线必须在推 tag 之前取**：`gh api .../actions/runs?per_page=1` 取到的最大 run id 若在推 tag 之后取，就等于 tag run 自己，筛选条件 `id > 基线` 永不成立，会误判「tag run 没出现」而白等一轮（2026-12-29 发 `v0.13.0` 实测：tag run 早已 success，轮询 24 次全空；改用推 tag 前取的基线即一次命中）。备选口径：按 `head_branch == "vX.Y.Z"` 且 `head_sha == R` 直接筛，不依赖基线。
- **npm 发布异步入库（`PUT 202`）**：CI 日志 `npm http fetch PUT 202 https://registry.npmjs.org/pi-roam-skins` 与提示 `Your package is being processed and may take a few minutes to become available` 之后，npm `dist-tags.latest` 与版本列表要等一段时间才更新。实测耗时：`0.12.2` 与 `0.12.3` 约 50–70s，`0.12.4` 约 **2 分 55 秒**（`2026-12-29 11:34:18` PUT 202，`11:37:13` 查到 `latest=0.12.4`）。所以核验脚本上限定 10 分钟、每 15s 轮询，不能在发完 1 分钟查到旧版本就误判失败重推 tag。
- **npm 会改写 `package.json`**：CI 日志出现 `npm warn publish "repository" was changed from a string to an object` 和 `repository.url was normalized to git+https://...`。因此正式 tarball 对账时跳过 `package.json` 字节比较（只比其 `version` 字段），其他所有文件与 `git archive <tag>` 解出的源码逐字节 `cmp` 均 0 差异（2026-12-29 对 `v0.12.4` 与 npm `0.12.4` 空跑对账实测通过）。
- `package.json` 有 `files` 白名单，npm tarball 只含运行时源码（`plugin.ts`、`server.ts`、`web.tsx`、`messages.ts`、`look/`、`styles/`、`tsconfig.json`、`docs/`）加 npm 自动附带的 `README*`、`CHANGELOG.md`、`LICENSE`。`workflows/`、`NOTES.md`、`scripts/`、`test/`、`.github/` 不进 npm 包，可以正常提交到公开仓库。每改动一次 `package.json`（哪怕只加字段或升版本），本地 Pi 会把来源标成 `deps_changed` / `needs_install`，需跑一次 `pi-roam apply` 验收回 `ready`（仅改 `docs/` 或 `workflows/` 的 `.md` 不触发依赖变动）。

- **Pi 1.12.0 `npm:` 安装源的 Node 依赖实测**（2026-12-29 用隔离临时 Pi `--pi pkgsmoke` 实测，测完已清理全部目录）：Pi 的 `nodeNpm(process.execPath)` **只从运行 Pi 的 `node` 所在目录旁找 `lib/node_modules/npm/bin/npm-cli.js`**，不看 PATH 里的 npm。用 Pi 自带精简 `node/bin/node`（无 npm）启动时 `plugin install npm:pi-roam-skins` 返回 `refused: npm isn't available to this Pi`；换用带完整 npm 的 Node 26.15.1 启动后同一命令成功安装并 `loaded`。另外本机网络下 `git:github.com/...`（被转成 HTTPS git）拉取失败。给目录写 `install_cmd` 或改 README 安装说明前，先真跑一次隔离安装，不要只凭包在 npm 上就假定能装。

## 本机 Pi 运行态与更新源互斥

- 用户主 Pi 的插件来源是本地目录源 `dir:/Users/lilianda/develop/pi-roam-skins`（`pi-roam plugin sources --json` 里 `update: null`），改代码后靠 `pi-roam apply` 生效；「插件」页的「检查更新」/「自动检查」只管 `npm:` / `git:` 来源，不会更新本地目录源。
- 同一个 Pi 下 `plugin.json.name` 相同的两个来源（如 `dir:` 和 `npm:pi-roam-skins`）会冲突或被拒绝/遮蔽；要把主 Pi 切去 npm 源必须先 `pi-roam plugin remove dir:...` 再 `pi-roam plugin install npm:... --yes`。
- 包 `pi-roam-skins` 是纯源码插件、零运行时 `dependencies`、`@earendil-works/pi-roam` 在 peer + dev（Chord 安装时跑 `npm install --omit=dev --legacy-peer-deps --ignore-scripts`），所以 `scripts/release.ts` 这类 `dev` 辅助脚本不装到普通用户机器上，只跑 CI 与作者本地。`scripts/release.ts` 在 CI 用 Node 26 直接执行 `.ts`，依赖 `erasableSyntaxOnly`（不写 enum/参数属性）。

## 术语表（本仓发版统一叫法）

| 术语 | 定义 | 出处 / 备注 |
| --- | --- | --- |
| **发版 commit（R）** | 包含英文 `CHANGELOG.md` 的 `## [X.Y.Z]` 段与三方版本号同步的本地 `main` 提交，信息固定 `chore(release): X.Y.Z` | `workflows/release.md` 步骤 3；未 push 前才能 `--amend` |
| **main gate run** | 推 `R` 到 `main` 后，`ci.yml` 中 `event=push` 且 `head_branch == "main"`、由 `--commit R` 匹配出的那次 run | 不能用裸 `gh run list` 最新一条（可能抓到并发 run） |
| **tag run** | 推 `vX.Y.Z` 触发的 `ci.yml` run，识别条件为 `id > BASELINE_RUN_ID` 且 `head_branch == "vX.Y.Z"` | 含 `gate` 与 `publish` 两个 job；只在 tag push 时跑 `publish` |
| **线上核验四件套** | ① CI 日志 OIDC 换 token 201 与 `+ pi-roam-skins@X.Y.Z`；② 轮询到 `dist-tags.latest == X.Y.Z`（≤10min）；③ `dist.integrity` 非空且 SLSA provenance 在位；④ `mktemp` 下 `npm pack` 正式包（跳过 `package.json`）与 `git archive` tag 源码逐字节 `cmp` 0 差异 | `workflows/release.md` 步骤 7；简称「核验四件套」，不简写成只看 `npm view` |
| **首包引导（bootstrap）** | 因 npm 规定包必须先存在才能配 trusted publisher，首版手动 `npm publish` 一次的一次性步骤 | 本包已完成（`0.12.1`），后续禁止作为常规发版手段 |
| **theme catalog 默认语言** | `messages.ts` 中 `en` 目录全英文（默认/回退），`zh-Hans` 保留中文翻译；`plugin.json.description` 与 `package.json.description` 恒等且为英文，README H1 恒等于 `plugin.json.title` | `scripts/release.ts verify` 硬检查，发版门禁一部分 |

## 相邻循环候选（只记不做，轮到再单独按 loop-me 开规格）

1. **上游规范 token 复核**：用户说「看看 TDesign / Arco / Apple 有没有出新规范」，或每隔几个月需要时——对比 npm 包新版本（如 `@arco-design/web-react`、`tdesign-web-components`）的 token diff 与 `styles/*.css` 当前取值，出一份「变了哪些官方值」清单，不自动改色值。
2. **发版后普通用户视角安装冒烟**：版本上架后，在隔离临时 Pi（`pi-roam start --pi smoketest`，跑完 `pi-roam stop --pi smoketest`）用 `plugin install npm:pi-roam-skins` 真装一遍，检查「插件主题」下拉切换五套与 `stock` 正常——覆盖主 Pi 因用 `dir:` 源而永远测不到的「真实用户安装链路」。
