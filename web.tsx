// Page facet: holds `data-lilianda-theme` on `<html>` and adds the preset selector in Your settings.

import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { pageHold } from "@earendil-works/pi-roam/v1/web";
import { LookHold } from "./look/hold.tsx";
import { presetRow } from "./look/rows.tsx";
import { messages } from "./messages.ts";
import "./styles/apple.css";
import "./styles/arco.css";
import "./styles/kimi.css";
import "./styles/m3.css";
import "./styles/modal.css";
import "./styles/tdesign.css";
import "./styles/dsh.css";
import "./styles/fluent2.css";
import "./styles/antd.css";
import "./styles/element-plus.css";
import "./styles/kingdesign.css";

export default defineFacet((_host, self) => {
	pageHold(self, LookHold);
	presetRow(self);
	self.contribute(Translations, messages.translations);
});
