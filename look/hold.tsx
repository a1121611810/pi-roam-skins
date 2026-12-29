// Keeps `data-lilianda-theme` on `<html>` matching the person's preset on every page. Pure DOM attribute — CSP safe.

import type { Preference } from "@earendil-works/pi-roam/v1";
import { MyPreferences, readPreferenceValue } from "@earendil-works/pi-roam/v1/preferences";
import { useHeld } from "@earendil-works/pi-roam/v1/web";
import { useLayoutEffect, useState } from "react";
import { PRESET } from "./preferences.ts";
import type { PresetId } from "./presets.ts";
import { rememberedPreset, rememberPreset } from "./remembered.ts";

const CURRENT = ["current"] as const;

export function LookHold(): null {
	const live = useSaved(PRESET);
	const preset = useLastSeenPreset(live);
	usePresetOnRoot(preset);
	return null;
}

function useSaved(preference: Preference<PresetId>): PresetId | undefined {
	const hold = useHeld(MyPreferences, { key: preference.name }, CURRENT);
	const current = hold.kind === "ready" ? hold.held.data.current : undefined;
	return current === undefined ? undefined : readPreferenceValue(preference, current);
}

function useLastSeenPreset(live: PresetId | undefined): PresetId {
	const [known, setKnown] = useState(rememberedPreset);
	if (live !== undefined && live !== known) setKnown(live);
	useLayoutEffect(() => {
		if (live !== undefined) rememberPreset(live);
	}, [live]);
	return live ?? known;
}

/** Root attributes and localStorage keys written by earlier versions of this plugin (0.1–0.3). */
const LEGACY_ROOT_ATTRS = ["kimiLook", "liliandaLook"] as const;

function clearLegacyArtifacts(root: HTMLElement): void {
	for (const name of LEGACY_ROOT_ATTRS) delete root.dataset[name];
	try {
		localStorage.removeItem("lilianda.kimilook.remembered");
		localStorage.removeItem("lilianda.kimilook.remembered-theme");
	} catch {
		// Storage unavailable: nothing else to clear.
	}
}

function usePresetOnRoot(preset: PresetId): void {
	useLayoutEffect(() => {
		const root = document.documentElement;
		clearLegacyArtifacts(root);
		if (preset === "stock") delete root.dataset.liliandaTheme;
		else root.dataset.liliandaTheme = preset;
		return () => {
			delete root.dataset.liliandaTheme;
			clearLegacyArtifacts(root);
		};
	}, [preset]);
}
