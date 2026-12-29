# Releasing RoamSkin

This topic explains how `pi-roam-skins` is published to npm from GitHub Actions using OIDC (npm trusted publishing), and what has to happen once before CI can publish.

## How publishing works

Releases use `.github/workflows/ci.yml` (single workflow file, matching the filename registered on npm):

- `gate` runs on every push to `main`, every pull request, and every `v*` tag push. It runs `npm ci`, format check, `npm run check` (which includes `scripts/release.ts verify`), `npm test`, and `npm pack --dry-run`.
- `publish` runs only when `github.ref` starts with `refs/tags/v` and `needs: gate` is green. It checks out the tag, runs `npm ci`, verifies with `node scripts/release.ts verify-tag "$TAG"` that the tag, `package.json`, `plugin.json`, `package-lock.json`, and `CHANGELOG.md` all agree, reruns `check` and `test`, and runs `npm publish --access public --loglevel verbose`.
- Authentication uses GitHub's OIDC token (`permissions: id-token: write` on the `publish` job, `contents: read` everywhere). There is no `NPM_TOKEN` secret in the repository. npm generates provenance attestations automatically because the repository is public.
- Like `pi-dispatch`, the `setup-node` step does **not** set `registry-url` and omits `cache` (setup-node defaults to caching off when `cache` is unset). Setting `registry-url` writes a placeholder `_authToken` into `.npmrc` which breaks OIDC exchange and turns auth failures into misleading HTTP 404s on PUT.
- **Why CI downloads a tarball instead of `actions/checkout`**: this repository on GitHub uses **SHA-256 git object format** (64-character commit SHAs). `actions/checkout@v4` runs a SHA-1 git fetch on the runner and fails with `couldn't find remote ref <64-hex-sha>`. Both jobs therefore download the source tarball via GitHub's REST API (`gh api repos/${GITHUB_REPOSITORY}/tarball/${REF}`) and extract it with `tar`. npm provenance does not read `.git`: it is built from GitHub Actions environment variables (`GITHUB_SHA`, `GITHUB_REF`, `GITHUB_REPOSITORY`) plus OIDC, so attestations work unchanged without a checkout. Formatting is checked non-mutatingly inside `npm run check` (`biome check --error-on-warnings`), so CI does not need `git diff` either. Do not replace these steps with `actions/checkout` unless the repository itself is migrated to SHA-1.
- The package is published as TypeScript source (`files` whitelist in `package.json`), so CI never builds a `dist` directory. Runtime dependencies are none; `@earendil-works/pi-roam` is a `peerDependencies` entry provided by the host Pi.

## One-time bootstrap (reference; already completed for pi-roam-skins)

Bootstrap status for `pi-roam-skins`: manual first publish `0.12.1` completed, GitHub Actions trusted publisher attached, and CI OIDC publish with SLSA provenance verified on `0.12.2` and `0.12.3`. You do not need to repeat this for this package; the steps below are kept for forks.

npm's trusted publisher rules require that **the package already exists on the npm registry** before any trusted publisher can be attached to it (`npm trust` docs: "Package must exist"). Therefore the first version must be published once from a maintainer terminal, and CI takes over from the second release onward.

1. Prereqs on your machine and npm account:
   - npm account with **two-factor authentication enabled** (required both for manual publish and for `npm trust`).
   - A recent npm CLI (`npm trust` needs `>= 11.15.0`; Node `26.15.1` bundles npm `11.21.3`, which satisfies both).
2. Log in locally and publish the first version once:
   ```bash
   npm login
   npm run check && npm test
   npm publish --access public
   ```
   Local publish runs `prepublishOnly` and will prompt for a 2FA OTP. This local publish is only for bootstrapping the package entry on npm.
3. Attach GitHub Actions as the trusted publisher (pick one method):
   - CLI (recommended; non-interactive flag set below, will prompt for 2FA OTP unless within the 5-minute OTP skip window):
     ```bash
     npm trust github pi-roam-skins \
       --file ci.yml \
       --repository a1121611810/pi-roam-skins \
       --allow-publish
     ```
     Notes: `--allow-publish` is mandatory for direct `npm publish` workflows. Without it, newer npm trusted publisher configs default to allowing only `npm stage publish`. Do not pass a Granular Access Token with "bypass 2FA" for `npm trust` (npm refuses it).
   - Web UI: open `https://www.npmjs.com/package/pi-roam-skins/access` (Package settings -> Trusted Publisher) -> GitHub Actions:
     - Organization or user: `a1121611810`
     - Repository: `pi-roam-skins`
     - Workflow filename: `ci.yml` (filename only, not `.github/workflows/ci.yml`)
     - Environment name: leave empty (our `publish` job uses no GitHub environment)
     - Allowed actions: check **Allow `npm publish`** (`--allow-publish`)
4. Optional hardening after verifying the first CI OIDC publish succeeds: on npm package settings -> Publishing access, set the strictest tier (disallow tokens that bypass 2FA). OIDC publishes keep working, while any local manual publish would require an interactive OTP. Do this after CI publish is verified so you don't lock yourself out before OIDC is proven.

## Cutting a normal release (from second release on)

1. Make sure `main` is green and your local checkout is clean and synced.
2. Add a new section in `CHANGELOG.md` with heading `## [X.Y.Z]` (exact version string, e.g. `## [0.12.2]`). Describe user-visible changes in plain language.
3. Bump all three version fields atomically (`package.json`, `plugin.json`, `package-lock.json`) and check CHANGELOG presence:
   ```bash
   npm run release:prepare -- X.Y.Z
   npm run check && npm test
   ```
   If `CHANGELOG.md` has no `## [X.Y.Z]` section, `prepare` exits with an error without touching any file.
4. Commit, push to `main`, wait for `gate` green on that commit, then push the matching tag `vX.Y.Z`:
   ```bash
   git add package.json plugin.json package-lock.json CHANGELOG.md
   git commit -m "chore(release): X.Y.Z"
   git push origin main
   gh run watch   # wait for gate on main to finish green (or check gh run list)
   git tag vX.Y.Z
   git push origin vX.Y.Z
   ```
5. Watch the tag's `publish` job and verify the registry result:
   ```bash
   gh run list --workflow ci.yml
   gh run watch
   npm view pi-roam-skins version dist-tags dist.integrity
   ```
   Expected: `dist-tags.latest` is `X.Y.Z`, and the package page on npm shows provenance linked to the tag's commit.

## Failure reference

| Symptom | Cause | Fix |
| --- | --- | --- |
| `tag "v..." 与版本 "..." 不匹配` or manifest mismatch | Tag, `package.json`, `plugin.json`, or lockfile versions disagree | Delete the tag locally and remotely (`git tag -d vX.Y.Z && git push origin :refs/tags/vX.Y.Z`), fix versions with `prepare`, commit on `main`, re-tag |
| `ENEEDAUTH` / `404 Not Found` on PUT during `npm publish` in CI | Trusted publisher missing/misconfigured (wrong workflow filename, wrong repo, missing `--allow-publish`), or `registry-url` accidentally set in `setup-node` | Check npm Trusted Publisher settings (`ci.yml`, `a1121611810/pi-roam-skins`, `npm publish` allowed); confirm workflow uses no `registry-url`; fix and push a fresh tag on a new version |
| `403 cannot publish over ...` / `E403` version exists | Version was already published (or bootstrap version pushed again) | Bump `X.Y.Z` to a new version via `prepare` and publish the new tag |
| First-time `npm trust` fails with 401/403/OTP error | Not logged in, account 2FA off, or using a non-2FA session token | Run `npm login` interactively, enable 2FA in npm account settings, retry `npm trust github ...` and enter the OTP |
| `gate` fails in Biome format check during `npm run check` | Committed files are not formatted with Biome | Run `npm run format` locally, commit, push |
| Checkout error `couldn't find remote ref <64-hex>` after editing `ci.yml` | Someone re-added `actions/checkout` to a SHA-256 git repo | Restore the GitHub API tarball download step described above |
