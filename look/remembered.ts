// Last-seen preset in `localStorage` so the first paint wears it before preferences answer.

import { roamskinPlugin } from "../plugin.ts";
import { DEFAULT_PRESET, knownPreset, type PresetId } from "./presets.ts";

export const REMEMBERED_PRESET = roamskinPlugin.id("remembered-preset");

export function rememberedPreset(): PresetId {
	try {
		return knownPreset(localStorage.getItem(REMEMBERED_PRESET));
	} catch {
		return DEFAULT_PRESET;
	}
}

export function rememberPreset(preset: PresetId): void {
	try {
		localStorage.setItem(REMEMBERED_PRESET, preset);
	} catch {
		// Storage refused: preferences still apply once they answer.
	}
}
