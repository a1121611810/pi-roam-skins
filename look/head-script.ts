// Pre-paint attribute only (no inline styles: Pi Roam's CSP forbids inline style mutations).

import { DEFAULT_PRESET, PRESET_IDS } from "./presets.ts";
import { REMEMBERED_PRESET } from "./remembered.ts";

export const LOOK_HEAD_SCRIPT = `(() => {
	let kept;
	try {
		kept = localStorage.getItem(${JSON.stringify(REMEMBERED_PRESET)});
	} catch {
		kept = null;
	}
	const ids = ${JSON.stringify(PRESET_IDS)};
	const preset = ids.includes(kept) ? kept : ${JSON.stringify(DEFAULT_PRESET)};
	if (preset === "stock") delete document.documentElement.dataset.liliandaTheme;
	else document.documentElement.dataset.liliandaTheme = preset;
})();`;
