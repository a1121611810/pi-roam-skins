import assert from "node:assert/strict";
import { it } from "node:test";
import { DEFAULT_PRESET, knownPreset, PRESET_IDS } from "../look/presets.ts";

it("offers Kimi, dsh, Arco, Apple HIG, Material 3, Fluent 2, TDesign and Pi stock", () => {
	assert.deepEqual(PRESET_IDS, ["kimi", "dsh", "arco", "apple", "m3", "fluent2", "tdesign", "stock"]);
	assert.equal(DEFAULT_PRESET, "kimi");
});

it("only accepts known presets from stored or cached values", () => {
	for (const id of PRESET_IDS) assert.equal(knownPreset(id), id);
	assert.equal(knownPreset("unknown"), DEFAULT_PRESET);
	assert.equal(knownPreset(null), DEFAULT_PRESET);
});
