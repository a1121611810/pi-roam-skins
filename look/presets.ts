// Theme presets selectable in Your settings. `stock` removes `data-lilianda-theme` from `<html>` so Pi's own
// appearance is completely untouched.

export const PRESET_IDS = [
	"kimi",
	"dsh",
	"arco",
	"apple",
	"m3",
	"fluent2",
	"tdesign",
	"antd",
	"element-plus",
	"kingdesign",
	"stock",
] as const;

export type PresetId = (typeof PRESET_IDS)[number];

export const DEFAULT_PRESET: PresetId = "kimi";

export function knownPreset(value: string | null): PresetId {
	return PRESET_IDS.find((id) => id === value) ?? DEFAULT_PRESET;
}
