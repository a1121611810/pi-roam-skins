// Version sync and release gate for source-published Pi Roam plugins.
// Subcommands:
//   node scripts/release.ts verify                 (local/CI consistency check)
//   node scripts/release.ts verify-tag vX.Y.Z      (publish gate: tag must equal v + version)
//   node scripts/release.ts prepare X.Y.Z          (bump package.json, plugin.json, lock together)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type PkgJson = {
	version: string;
	description?: string;
	files?: string[];
	[key: string]: unknown;
};

type LockJson = {
	version?: string;
	packages?: Record<string, { version?: string }>;
	[key: string]: unknown;
};

type PluginJson = {
	name: string;
	version: string;
	title: string;
	description: string;
};

export const RUNTIME_FILES = [
	"plugin.json",
	"plugin.ts",
	"server.ts",
	"web.tsx",
	"messages.ts",
	"look",
	"styles",
	"tsconfig.json",
] as const;

function readJson<T>(p: string): T {
	return JSON.parse(fs.readFileSync(p, "utf8")) as T;
}

function writeJson(p: string, val: unknown): void {
	fs.writeFileSync(p, `${JSON.stringify(val, null, "\t")}\n`, "utf8");
}

function isCoreVersion(v: string): boolean {
	return /^\d+\.\d+\.\d+$/.test(v);
}

function escapeRegExp(s: string): string {
	return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function verifyRelease(root: string, tag?: string): string[] {
	const problems: string[] = [];
	const pkg = readJson<PkgJson>(path.join(root, "package.json"));
	const plugin = readJson<PluginJson>(path.join(root, "plugin.json"));
	const lock = readJson<LockJson>(path.join(root, "package-lock.json"));
	const version = pkg.version;

	if (!isCoreVersion(version)) problems.push(`package.json version "${version}" 不是 x.y.z 形式`);
	if (plugin.version !== version)
		problems.push(`plugin.json version "${plugin.version}" != package.json "${version}"`);
	if (lock.version !== version || lock.packages?.[""]?.version !== version) {
		problems.push(
			`package-lock.json 版本未同步（root=${lock.version}, packages[""]=${lock.packages?.[""]?.version}）`,
		);
	}
	if (pkg.description !== plugin.description)
		problems.push("package.json description 与 plugin.json description 不相等");

	const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
	const h1 = readme.split(/\r?\n/)[0] ?? "";
	if (h1 !== `# ${plugin.title}`) problems.push(`README H1 "${h1}" != plugin.json.title "# ${plugin.title}"`);

	const changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
	const sectionRe = new RegExp(`^## \\[${escapeRegExp(version)}\\]\\s*$`, "m");
	if (!sectionRe.test(changelog)) problems.push(`CHANGELOG.md 缺少版本段标题 "## [${version}]"`);

	if (tag !== undefined && tag !== `v${version}`) {
		problems.push(`tag "${tag}" 与版本 "${version}" 不匹配（应为 v${version}）`);
	}

	const files = Array.isArray(pkg.files) ? pkg.files : [];
	for (const required of RUNTIME_FILES) {
		if (!fs.existsSync(path.join(root, required))) problems.push(`运行时必需文件缺失：${required}`);
		if (!files.includes(required)) problems.push(`package.json files 白名单缺少运行时项：${required}`);
	}
	return problems;
}

export function prepareVersion(root: string, nextVersion: string): void {
	if (!isCoreVersion(nextVersion)) {
		throw new Error(`目标版本 "${nextVersion}" 必须是 x.y.z（仅数字三段，不含预发布后缀）`);
	}
	const pkgPath = path.join(root, "package.json");
	const pluginPath = path.join(root, "plugin.json");
	const lockPath = path.join(root, "package-lock.json");
	const changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
	const sectionRe = new RegExp(`^## \\[${escapeRegExp(nextVersion)}\\]\\s*$`, "m");
	if (!sectionRe.test(changelog)) {
		throw new Error(`CHANGELOG.md 还没有 "## [${nextVersion}]" 段落；先写好该版条目再跑 prepare，本次未修改任何文件`);
	}

	const pkg = readJson<PkgJson>(pkgPath);
	const plugin = readJson<PluginJson>(pluginPath);
	const lock = readJson<LockJson>(lockPath);
	pkg.version = nextVersion;
	plugin.version = nextVersion;
	lock.version = nextVersion;
	if (lock.packages?.[""]) lock.packages[""].version = nextVersion;

	writeJson(pkgPath, pkg);
	writeJson(pluginPath, plugin);
	writeJson(lockPath, lock);
}

export function main(argv: string[]): number {
	const cmd = argv[0];
	const root = process.cwd();
	try {
		if (cmd === "verify") {
			const problems = verifyRelease(root);
			if (problems.length > 0) {
				for (const p of problems) console.error(`release check failed: ${p}`);
				return 1;
			}
			const v = readJson<PkgJson>(path.join(root, "package.json")).version;
			console.log(`release check OK (${v})`);
			return 0;
		}
		if (cmd === "verify-tag") {
			const tag = argv[1];
			if (!tag) {
				console.error("verify-tag 需要传入 tag（如 v0.12.1）");
				return 2;
			}
			const problems = verifyRelease(root, tag);
			if (problems.length > 0) {
				for (const p of problems) console.error(`release tag check failed: ${p}`);
				return 1;
			}
			console.log(`tag ${tag} 与版本、CHANGELOG、README、描述一致性检查通过`);
			return 0;
		}
		if (cmd === "prepare") {
			const next = argv[1];
			if (!next) {
				console.error("prepare 需要传入目标版本（如 0.12.2）");
				return 2;
			}
			prepareVersion(root, next);
			console.log(`版本已同步为 ${next}（package.json / plugin.json / package-lock.json）。`);
			console.log(
				`下一步：git add package.json plugin.json package-lock.json CHANGELOG.md && git commit -m "chore(release): ${next}" && git tag v${next}`,
			);
			return 0;
		}
		console.error("用法：node scripts/release.ts verify | verify-tag <vX.Y.Z> | prepare <X.Y.Z>");
		return 2;
	} catch (e) {
		console.error(e instanceof Error ? e.message : String(e));
		return 1;
	}
}

const invoked = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (invoked && fileURLToPath(import.meta.url) === invoked) {
	process.exit(main(process.argv.slice(2)));
}
