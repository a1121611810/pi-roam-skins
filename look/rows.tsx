// Preset selector in Your settings under Appearance, saved immediately on pick.

import type { FacetSelf, Preference } from "@earendil-works/pi-roam/v1";
import { useMessages } from "@earendil-works/pi-roam/v1/web";
import { messages as chromeMessages } from "@earendil-works/pi-roam/v1/web/chrome";
import {
	PreferenceChoice,
	type PreferenceControlProps,
	preferenceView,
	usePreference,
} from "@earendil-works/pi-roam/v1/web/preferences";
import { messages } from "../messages.ts";
import { PRESET } from "./preferences.ts";
import { PRESET_IDS, type PresetId } from "./presets.ts";

export function presetRow(self: FacetSelf): void {
	const preference: Preference<PresetId> = PRESET;
	preferenceView(self, {
		preference,
		title: messages.message("preset"),
		description: messages.message("presetMeaning"),
		group: chromeMessages.message("appearance"),
		component: (named) => <PresetChoice {...named} />,
	});
}

function PresetChoice(named: PreferenceControlProps) {
	const [value, set] = usePreference(PRESET);
	const { t } = useMessages(messages);
	const labels: Record<PresetId, string> = {
		kimi: t("presetKimi"),
		dsh: t("presetDsh"),
		arco: t("presetArco"),
		apple: t("presetApple"),
		m3: t("presetM3"),
		fluent2: t("presetFluent2"),
		tdesign: t("presetTdesign"),
		antd: t("presetAntd"),
		"element-plus": t("presetElementPlus"),
		kingdesign: t("presetKingdesign"),
		stock: t("presetStock"),
	};
	return (
		<PreferenceChoice
			data={{ "data-preference-choice": PRESET.name }}
			onPick={set}
			options={PRESET_IDS.map((option) => ({ value: option, label: labels[option] }))}
			value={value}
			{...named}
		/>
	);
}
