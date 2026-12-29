# Releasing RoamSkin

This page is a human entry point. The single source of truth for executing a release is `workflows/release.md` in the GitHub repository.

`pi-roam-skins` is published to npm as TypeScript source from `.github/workflows/ci.yml` using OIDC (npm trusted publishing, workflow filename `ci.yml`, no `NPM_TOKEN` in the repository). Pushing a `vX.Y.Z` tag starts `gate` and then `publish`, which verifies version consistency across `package.json`, `plugin.json`, `package-lock.json`, and `CHANGELOG.md` before running `npm publish --access public` with automatic SLSA provenance. After that, npm takes 1–5 minutes of asynchronous processing before the new `latest` tag is visible.

- Agent runbook (commands, checkpoint brief, tarball verification, failure branches): [workflows/release.md](https://github.com/a1121611810/pi-roam-skins/blob/main/workflows/release.md)
- Environment notes and verified pitfalls (SHA-256 git repo, npm async indexing, token rules): [NOTES.md](https://github.com/a1121611810/pi-roam-skins/blob/main/NOTES.md)

Do not publish locally with `npm publish` for regular releases. The package's Publishing access is set to disallow bypass-2FA tokens; local interactive publish is only the emergency manual fallback, and OIDC from CI is the normal path.
