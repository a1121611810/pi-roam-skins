// Server facet: registers the preset preference and injects the pre-paint head script.

import { defineFacet } from "@earendil-works/pi-roam/v1";
import { PageHeadScripts } from "@earendil-works/pi-roam/v1/server";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { LOOK_HEAD_SCRIPT } from "./look/head-script.ts";
import { PRESET } from "./look/preferences.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [PRESET]);
	self.contribute(PageHeadScripts, { source: LOOK_HEAD_SCRIPT, when: "always" });
});
