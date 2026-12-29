# 发版（release pi-roam-skins）

一个 loop 的规格。运行实例 = 一次发版：从准备英文 CHANGELOG 与版本号、本地门禁与冒烟，到唯一 checkpoint 确认后推 `main`、推 tag、由 CI 用 OIDC 发布并核验 npm 正式包。实现者按本文件执行，不应需要再问任何问题；遇到本文件没覆盖的新情况，先把情况问清再改本文件，不临时发挥。

本文件是 `pi-roam-skins` 发版的唯一规则源。`docs/releasing.md` 只是面向人的入口简介；`NOTES.md` 只记录环境事实与术语，不复制本文件的步骤。

## 触发

事件：用户说「发版」「release」「发个补丁版」「发个小版本」，或直接点名 `workflows/release.md`。没有 schedule，也不挂 git hook。

触发消息里可带：

- 目标版本号 `X.Y.Z`（可选；不带时按「版本号规则」提议，写进 Brief 一并确认）。
- 「直接发」/「免确认发版」：跳过第 4 步的唯一 checkpoint，其余本地门禁、冒烟和线上核验一步不少。
- 「顺便建 GitHub Release」：只有这句话出现时才会建 GitHub Release（默认不建，理由见「不做的事」）。

## 输入与版本号规则

输入是本地仓库工作区 `/Users/lilianda/develop/pi-roam-skins`（若在别处调起，按含 `plugin.json` 且 `name` 为 `lilianda.kimilook` 的仓库根目录定位，下文记为 `$REPO`）。本机 Node 与 npm 路径若 PATH 里没有，把本机 Node 26 bin 目录（如 `/Users/lilianda/Library/Application Support/Pi/runtime/<id>/node/bin`）前置到 `PATH` 再执行命令。

版本号规则（仅当用户没给 `X.Y.Z` 时用来提议；判断依据是本次未发版 diff，不是记忆）：

- 新增主题预设或新增主题机制：minor bump（例如 `0.12.4` → `0.13.0`）。
- 修样式、修 bug、改文档、改 CI 且不改运行时行为：patch bump（例如 `0.12.4` → `0.12.5`）。
- 发 `1.0.0` 或任何 major：只有用户明确说要发 1.0 / major 才用。

## 前置事实与硬边界（实现前读一遍）

- npm 包名固定 `pi-roam-skins`，GitHub 仓库固定 `a1121611810/pi-roam-skins`；`plugin.json.name`（`lilianda.kimilook`）是插件身份，发版不改它。
- 这个仓库在 GitHub 上是 **SHA-256 git 对象格式**（提交哈希 64 位）：CI 里不能用 `actions/checkout`，本地也绝不要把本地 git 仓库重建成 sha1。所有本地 git 命令照常对本仓库 sha256 工作。
- npm 已开启最严 Publishing access（禁 bypass-2FA token）。**本地手动 `npm publish` 禁止作为发版路径**：发版只走 CI OIDC。token 换证和手动本地发版连预演都不需要。
- 默认版本号三段纯数字 `x.y.z`（与 `scripts/release.ts` 一致，不带预发布后缀）。
- 以下命令中的 `gh` 用已登录的 `gh`（owner `a1121611810`）；git 推拉走本仓库已配好的 `core.sshCommand`（`ssh.github.com:443`），所有网络 git 命令带 `GIT_TERMINAL_PROMPT=0` 防卡交互。

## 步骤

### 0. 盘点工作区与确定发版基点

先跑只读检查：

```bash
cd "$REPO"
git status --short --untracked-files=all
git branch --show-current
git fetch origin main
git rev-parse HEAD origin/main
npm view pi-roam-skins dist-tags.latest
```

处理规则：

- 不在 `main` 分支：不自动切分支、不 merge、不 rebase。把当前分支名与未合并提交写进 Brief（或直接作为开工阻塞项在 Brief 说明），建议切回 `main` 后的方案等用户确认。
- 本地 `HEAD` 落后 `origin/main`：先 `git pull --ff-only origin main`（fast-forward 拉平；失败停下报告，不擅自 rebase 或 merge）。
- 工作区有未提交文件：逐个判断是否属于本次发版改动。属于的发进版 commit；**无关的未提交文件不进 commit**，保留在原工作区不动（不做 `git checkout -- .`，不 `git stash` 别人东西），在 Brief 的「未纳入文件」里列全。后续全程不用 `git checkout` 切换 tag，避免碰脏工作区。

### 1. 写英文 CHANGELOG 新段

在 `CHANGELOG.md` 顶部 `# Changelog` 之后紧挨着插入新段，标题严格为 `## [X.Y.Z]`：

- 全英文（与仓库现有 `0.12.x` 条目和默认英文文档一致），风格照 `humanizer`：短句直陈用户能感知的变化，不写 `crisp`、`seamless` 这类宣传词，不堆粗体。
- 只写对使用者有意义的变化；纯内部 CI / 发版脚本变更如果单独发版，也如实写一句 `CI/release pipeline` 类说明，不编功能。
- 代码命令、包名、版本号、色值、文件名用行内代码 `` `...` `` 包好，字面值逐字核对。

### 2. 同步版本号、本地门禁与本地冒烟

按顺序执行，任何一步非 0 就停下按「失败分支」处理：

```bash
export PATH="<本机 Node 26 bin 目录>:$PATH"
export GIT_TERMINAL_PROMPT=0
cd "$REPO"
npm run release:prepare -- X.Y.Z
npm run format
npm run check
npm test
PACK_JSON="$(npm pack --dry-run --json)"
```

`release:prepare` 会把 `package.json`、`plugin.json`、`package-lock.json` 同步到 `X.Y.Z`，缺 CHANGELOG 段会直接拒改。`npm run check` 内含 `release.ts verify`（核对三方版本一致、`package.json.description` 与 `plugin.json.description` 相等、README H1 与 `plugin.json.title` 相等、CHANGELOG 段存在、运行时白名单齐全）。记下 `PACK_JSON` 里的 `files` 数量与 `size`（字节）写进 Brief。

本地冒烟（确认本机正在跑的 Pi 验收这个版本）：

```bash
node "$PI_ROAM_CLI" apply
node "$PI_ROAM_CLI" plugin sources --json
node "$PI_ROAM_CLI" plugin list --json
```

`$PI_ROAM_CLI` 用当前运行 Pi 自带的 CLI 路径（例如当前运行时目录下的 `pi-roam/node_modules/@earendil-works/pi-roam/dist/pi-roam.js`，拿不准时用 `ps` 看运行中的 pi-roam server 命令行里的 `pi-roam.js` 路径）。通过标准：`plugin sources` 中 `dir:$REPO` 条目的 `state.kind == "ready"`；`plugin list` 里 `lilianda.kimilook` 的 `state == "loaded"` 且 `switch.on == true`。

### 3. 建本地发版 commit（只 commit，不 push）

把发版相关文件与本次发版改动 `git add` 进同一个 commit（**用显式文件列表 `git add ...`，不用 `git add -A`**，避免误加未纳入文件），提交信息固定：

```bash
git commit -m "chore(release): X.Y.Z"
R="$(git rev-parse HEAD)"
```

记 `R` 为这次的发版 commit。确认 `git show --stat --oneline "$R"` 里没有无关文件混入。此时 `main` 和 tag 都还没推。

### 4. 唯一 Checkpoint：发 Brief 并停下等确认

除「直接发 / 免确认发版」外，给用户发下面格式的 Brief（总长控制在 8 行左右，不贴 CHANGELOG 全文或完整 diff），然后**停下等回复**：

```text
版本 X.Y.Z 待发（当前 npm latest: <旧版本号>；发版 commit R: <短 sha>）。
本次内容：<一句话概括本次发版改了什么；共 <k> 个 commit、<m> 个文件改动>。
CHANGELOG：## [X.Y.Z] — <新段第一条的一句话摘要>
本地验证：format / check / test <全绿或结果>；apply 冒烟 <插件 loaded、source ready>；dry-run 包 <文件数> 个文件、<KB> kB。
未纳入的无关改动：<文件列表，无则写「无」>。
确认后动作：推 main → 等本次 R 的 main gate 绿 → 打推 tag vX.Y.Z → 等 CI publish（OIDC + provenance）→ 等 npm 上架并核验四件套。
确认推送 main 并推 tag 发布 X.Y.Z 吗？（回「确认」或「y」继续；要改内容直接说）
```

用户明确确认（`y` / `确认` / `可以`）才进入第 5 步；用户提修改意见就只改对应处、重过本地门禁（必要时 `--amend` 更新未推送的 R）再重发 Brief。

### 5. 推 main 并等本次 R 的 main gate 绿

推之前用 `timeout` 包住网络命令防挂死（单次 git 推送限时 60s）：

```bash
GIT_TERMINAL_PROMPT=0 timeout 60 git push origin main
```

按 commit sha `R` 精确找本次 push 触发的 run（`--commit R` 在之后推了 tag 同 commit 时也会带出 tag run，所以在推 tag 前选、并过滤 `event == "push"` 且 `headBranch == "main"`，最后兜底再验 `headBranch`）。推送后轮询最多 120s（每 5s 查一次）直到拿到 run id：

```bash
MAIN_RUN_ID="$(gh run list --repo a1121611810/pi-roam-skins --commit "$R" --workflow ci.yml --event push --branch main --limit 5 --json databaseId,headBranch --jq '[.[] | select(.headBranch == "main")][0].databaseId')"
timeout 600 gh run watch "$MAIN_RUN_ID" --repo a1121611810/pi-roam-skins --exit-status
```

确认 run `conclusion == "success"` 且 job `gate` 为 `success` 才进下一步；`publish` 在非 tag push 上应为 `skipped`。main 的 `gate` 红了：不推 tag，把失败步骤与 `--log-failed` 摘要报给用户。

### 6. 打 tag、精确找 tag run、等 CI OIDC 发布

推 tag 前先记录当前 Actions 最大 run id 作为基线（选新 run 时不靠猜时间）。**基线必须在推 tag 之前取**：推完 tag 再取基线会把 tag run 自己当成基线，`id > 基线` 永远不成立，会误判成「tag run 没出现」（2026-12-29 发 v0.13.0 实测踩到：tag run 已 success，轮询却找不到）。

```bash
BASELINE_RUN_ID="$(gh api "repos/a1121611810/pi-roam-skins/actions/runs?per_page=1" --jq '.workflow_runs[0].id // 0')"
git tag "vX.Y.Z" "$R"
GIT_TERMINAL_PROMPT=0 timeout 60 git push origin "vX.Y.Z"
```

确认 tag 指向的 commit 就是 `R`（`git rev-parse "vX.Y.Z"` == `R`；本仓库本地是 sha256 仓库，哈希 64 位属正常）。推 tag 后轮询最多 120s（每 5s 查一次）找本次新建的 tag run：

```bash
TAG_RUN_ID=""
for i in $(seq 1 24); do
  TAG_RUN_ID="$(gh api "repos/a1121611810/pi-roam-skins/actions/runs?event=push&per_page=20" \
    --jq --arg tag "vX.Y.Z" --argjson base "$BASELINE_RUN_ID" \
    '[.workflow_runs[] | select(.id > $base and .head_branch == $tag)][0].id // empty')"
  [ -n "$TAG_RUN_ID" ] && break
  sleep 5
done
timeout 600 gh run watch "$TAG_RUN_ID" --repo a1121611810/pi-roam-skins --exit-status
```

核验该 run 的 `conclusion == "success"`，jobs 里 `gate` 和 `publish` 都是 `success`。随后从日志确认 OIDC 与包发布行（只看日志文字，不要求数字格式死板）：

```bash
gh run view "$TAG_RUN_ID" --repo a1121611810/pi-roam-skins --log > "$TMPDIR/tag-publish.log"  # 或 mktemp 临时目录
```

日志里应包含：`/oidc/token/exchange/package/pi-roam-skins` 且返回 `201`、`Provenance statement published to transparency log`（或 `Enabling provenance` 且后续签名成功）、`+ pi-roam-skins@X.Y.Z`。

### 7. 线上核验四件套（只读 / 临时目录，不在全局或本仓装包）

npm 的 `PUT 202` 异步入库实测要 1–5 分钟，轮询必须给足时间：

1. **版本已上架**：每 15s 查一次 `npm view pi-roam-skins dist-tags.latest`，直到等于 `X.Y.Z`，**总上限 10 分钟**。超过 10 分钟仍不是 `X.Y.Z`：报告「CI 已返回 202 但 registry 超过 10 分钟未上架」并附上 CI run 链接，**不做 unpublish、不删 tag**，留给用户决定后续排查。
2. **包与证明在位**：
   - `npm view "pi-roam-skins@$X.Y.Z" version` 输出 `X.Y.Z`；
   - `npm view "pi-roam-skins@$X.Y.Z" dist.integrity` 非空（`sha512-...`）；
   - `npm view "pi-roam-skins@$X.Y.Z" dist.attestations.provenance.predicateType` 输出 `https://slsa.dev/provenance/v1`。
3. **正式包 tarball 与 tag 源码逐字节对账**（直接跑下面脚本，逻辑固定不简化）：

```bash
set -euo pipefail
V="X.Y.Z"
TMP_CHECK="$(mktemp -d /tmp/roamskin-verify.XXXXXX)"
trap 'rm -rf "$TMP_CHECK"' EXIT
mkdir -p "$TMP_CHECK/tarball" "$TMP_CHECK/tag"
npm pack "pi-roam-skins@$V" --pack-destination "$TMP_CHECK/tarball" >/dev/null
tar -xzf "$TMP_CHECK/tarball/pi-roam-skins-$V.tgz" -C "$TMP_CHECK/tarball"

# 用 git archive 从 tag 解出干净源码（绝不在脏工作区 checkout tag）
git archive "v$V" | tar -x -C "$TMP_CHECK/tag"

# 遍历正式包里除 package.json 外的每个文件：必须在 tag 里存在且字节完全相同
MISMATCH=0
while IFS= read -r -d '' f; do
  rel="${f#"$TMP_CHECK/tarball/package/"}"
  if [ "$rel" = "package.json" ]; then continue; fi
  if [ ! -f "$TMP_CHECK/tag/$rel" ] || ! cmp -s "$f" "$TMP_CHECK/tag/$rel"; then
    echo "MISMATCH file: $rel"
    MISMATCH=$((MISMATCH + 1))
  fi
done < <(find "$TMP_CHECK/tarball/package" -type f -print0)

# package.json 会被 npm 规范化（repository 字符串改对象并加 git+ 前缀），只比 version 字段
PV="$(node -p "JSON.parse(require('fs').readFileSync('$TMP_CHECK/tarball/package/package.json','utf8')).version")"
JV="$(node -p "JSON.parse(require('fs').readFileSync('$TMP_CHECK/tag/plugin.json','utf8')).version")"
echo "tarball cmp mismatches=$MISMATCH; package.json version=$PV; plugin.json version=$JV"
test "$MISMATCH" -eq 0 && [ "$PV" = "$V" ] && [ "$JV" = "$V" ]
```

核验脚本退出码 0 才算对账通过。为什么排除 `package.json` 字节比对：npm 发布时会自动规范化 `package.json`（例如把 `"repository"` 字符串改成对象并把 URL 改写成 `git+https://...`），这是 npm 固有行为，字节比对会假红；其余文件不会被 npm 改动，必须字节完全一致。

### 8. 收尾报告与本地状态确认

向用户给一份 ≤5 行的结果报告：

```text
发版完成：pi-roam-skins@X.Y.Z 已上架，npm latest = <实测值>，SLSA provenance = <在/不在>。
CI：tag run <链接>（gate / publish 均 success；OIDC token exchange 201）。
对账：正式 tarball 与 tag vX.Y.Z 运行时文件逐字节 cmp 0 差异；npm 入库耗时约 <秒>s。
本机 Pi：仍走本地目录源 dir:...（ready，版本已是 X.Y.Z）；其他 npm 用户可用「检查更新」或 pi-roam plugin update 升级。
<若有未纳入的未提交文件或遗留事项，最后一句列出；无则不写>
```

确认本机 `plugin sources` 仍为 `dir:$REPO` 且 `state.kind == "ready"`（第 2 步已跑过 `apply`），本机 git 工作区没有残留本次临时文件。默认**不创建 GitHub Release**（用户触发时明说才执行 `gh release create "vX.Y.Z" --generate-notes`）。

## 失败分支

统一铁律：**绝不 `npm unpublish`**；不删远端已发版本；不伪造核验通过；不让 CI 为过而改测试断言。

| 阶段与症状 | 处理规则 |
| --- | --- |
| 步骤 2 `release:prepare` 报缺 CHANGELOG 段或版本格式错 | 未改任何文件；补好 `## [X.Y.Z]` 或改合法版本号后重跑步骤 2 |
| 步骤 2 `format` / `check` / `test` / 本地 `apply` 冒烟红 | 停在本地，不 commit、不 push、不打 tag。修好后重跑步骤 2–4，重新发 Brief 等确认 |
| 步骤 4 用户提修改意见（commit R 尚未 push） | 按意见改内容，重跑步骤 2 门禁，用 `git add <显式文件>` 加 `git commit --amend --no-edit` 更新本地 R（**只允许 amend 还没 push 的 commit**），重发 Brief 确认新 R |
| 步骤 5 `git push origin main` 网络失败 | 用同样命令最多重试 3 次（每次 `timeout 60`）；仍失败停下报 git stderr，本地 R 保留不动 |
| 步骤 5 main 的 `gate` 红 | **不推 tag**。取 `gh run view <id> --log-failed` 摘要报给用户；在本地修复形成新 commit 推到 `main` 后，若用户要继续本次发版，回到步骤 3–4 重新走 Brief（让用户确认新的发版范围） |
| 步骤 6 `verify-tag` / `check` / `test` 红（`publish` 还没跑 `npm publish`），且 `npm view pi-roam-skins@X.Y.Z version` 确认 registry **无此版本** | 允许重打同 tag，但必须走「`main` 先更新再 tag」流程：修复 commit 先推 `main`、把 tag 移到 `main` 上新 commit（`git tag -d vX.Y.Z && git tag vX.Y.Z <新R2>`）、删远端旧 tag（`git push origin :refs/tags/vX.Y.Z`）再推新 tag；因为发版 commit 变了，重推前需向用户简短确认新 commit 内容（若只是删了远端已传错的 tag 名笔误而 commit `R` 完全没变，可直接重推 tag 不用重新确认内容） |
| 进入了 `npm publish` 步骤后报错（出现 PUT 请求错误或超时），或无法确认 registry 是否已收该版本 | **禁止复用同版本号重发，禁止删版本**。把 `--log-failed` 里的 npm 错误码与原因贴给用户，提议 bump 下一个 patch（或经用户定的版本号）回步骤 1 重走 Brief |
| 步骤 7 tarball 对账出现 `MISMATCH` 或数字不一致 | 立即停下报告差异文件清单与 CI run / tag commit；不做 unpublish。用 `npm pack` 包里的 `package.json` 核对发布来源，排查是否 CI 拉错 ref 或本地比对脚本路径写错 |
| 步骤 7 轮询 10 分钟 registry `latest` 仍未到 `X.Y.Z` | 报「处理超时未上架」与 tag run 链接，再查一次 `npm view pi-roam-skins versions --json` 看是否版本已在列表但未指 `latest`；原样报告事实交用户决定，不自行重发同版本 |

## 不做的事

- 不本地手动 `npm publish` 来发版或「补发失败包」（本包 Publishing access 已禁 token 发版，且本地发会绕过 GitHub 环境签名来源）。
- 不 `npm unpublish` 已发版本，不默认创建 GitHub Release（本插件用户更新检测走 npm `dist-tags`，不依赖 GitHub Releases；用户明说才建）。
- 不用 `git add -A` 把无关未提交文件裹进发版 commit，不在脏工作区 `git checkout` tag 做比对（统一用 `git archive`），不擅自 merge/rebase 未合并功能分支。
- 不改动 `plugin.json.name`（`lilianda.kimilook`），不把用户主 Pi 的 `dir:` 本地开发源换成 `npm:` 源（用户明确要求换才按先移除 `dir:` 源再装 `npm:` 源的顺序操作）。
- 不跳过本地门禁或线上四件套核验（包括 dry-run 后跳过正式 tarball 比对，或因为 CI 绿就不等 npm 上架确认）。
