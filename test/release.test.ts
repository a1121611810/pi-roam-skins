import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, it } from "node:test";
import { prepareVersion, RUNTIME_FILES, verifyRelease } from "../scripts/release.ts";

const dirs: string[] = [];

afterEach(() => {
	for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function fixture(version = "0.12.1"): string {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "roamskin-release-"));
	dirs.push(dir);
	fs.writeFileSync(
		path.join(dir, "package.json"),
		JSON.stringify({ version, description: "d", files: [...RUNTIME_FILES] }),
	);
	fs.writeFileSync(
		path.join(dir, "plugin.json"),
		JSON.stringify({ name: "lilianda.kimilook", version, title: "RoamSkin", description: "d" }),
	);
	fs.writeFileSync(path.join(dir, "package-lock.json"), JSON.stringify({ version, packages: { "": { version } } }));
	fs.writeFileSync(path.join(dir, "README.md"), "# RoamSkin\n\ntext\n");
	fs.writeFileSync(
		path.join(dir, "CHANGELOG.md"),
		"# Changelog\n\n## [0.12.1]\n\n- initial\n\n## [0.12.0]\n\n- prev\n",
	);
	for (const rel of RUNTIME_FILES) {
		const p = path.join(dir, rel);
		if (rel.endsWith(".ts") || rel.endsWith(".json")) {
			if (!fs.existsSync(p)) fs.writeFileSync(p, rel.endsWith(".json") ? "{}" : "");
		} else {
			fs.mkdirSync(p, { recursive: true });
		}
	}
	return dir;
}

it("verifies synced versions, metadata and matching tag", () => {
	const dir = fixture();
	assert.deepEqual(verifyRelease(dir), []);
	assert.deepEqual(verifyRelease(dir, "v0.12.1"), []);
	assert.ok(verifyRelease(dir, "v0.12.2").some((p) => p.includes("tag")));
});

it("flags version drift across manifests and lockfile", () => {
	const dir = fixture();
	const pjPath = path.join(dir, "plugin.json");
	fs.writeFileSync(pjPath, JSON.stringify({ name: "x", version: "0.12.0", title: "RoamSkin", description: "d" }));
	assert.ok(verifyRelease(dir).some((p) => p.includes("plugin.json version")));
});

it("prepare updates all three manifests atomically and requires CHANGELOG entry first", () => {
	const dir = fixture();
	const pkgPath = path.join(dir, "package.json");
	const before = fs.readFileSync(pkgPath, "utf8");

	assert.throws(() => prepareVersion(dir, "0.13.0"), /CHANGELOG/);
	assert.equal(fs.readFileSync(pkgPath, "utf8"), before, "缺少 CHANGELOG 段时不能改任何文件");

	fs.appendFileSync(path.join(dir, "CHANGELOG.md"), "\n## [0.13.0]\n\n- next\n");
	prepareVersion(dir, "0.13.0");
	assert.deepEqual(verifyRelease(dir, "v0.13.0"), []);
	assert.throws(() => prepareVersion(dir, "1.0.0-beta.1"), /x.y.z/);
});
