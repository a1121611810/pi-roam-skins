// The person's preset. Named `preset` (rather than reusing `theme`) so older stored `theme` values such as "wu"
// never hit validation against the new `oneOf` list. Shared by server registration and web rows/hold.

import { oneOf, type Preference } from "@earendil-works/pi-roam/v1";
import { roamskinPlugin } from "../plugin.ts";
import { DEFAULT_PRESET, PRESET_IDS, type PresetId } from "./presets.ts";

export const PRESET: Preference<PresetId> = roamskinPlugin.preference<PresetId>("preset", {
	version: 1,
	schema: oneOf(...PRESET_IDS),
	default: DEFAULT_PRESET,
});
