// The texts people read in Your settings.

import { roamskinPlugin } from "./plugin.ts";

export const messages = roamskinPlugin.messages({
	en: {
		preset: "Plugin theme",
		presetMeaning:
			"Ten themes built from each design system's source code or official spec: Kimi Code, dsh, Arco Design, Apple HIG, Material 3, Fluent 2, TDesign, Ant Design, Element Plus, and King Design. Pick stock to restore Pi's own look. All of them follow light and dark mode.",
		presetKimi: "Kimi Code (Moonshot AI)",
		presetDsh: "DeepSeek Harness (dsh)",
		presetArco: "Arco Design (ByteDance)",
		presetApple: "Apple HIG",
		presetM3: "Material 3 (Google)",
		presetFluent2: "Fluent 2 (Microsoft)",
		presetTdesign: "TDesign",
		presetAntd: "Ant Design",
		presetElementPlus: "Element Plus",
		presetKingdesign: "King Design (Kingsoft Cloud)",
		presetStock: "Stock (turn off plugin theme)",
	},
	"zh-Hans": {
		preset: "插件主题",
		presetMeaning:
			"按各设计系统的源码或官方规范还原了十套主题：Kimi Code、dsh、Arco Design、Apple HIG、Material 3、Fluent 2、TDesign、Ant Design、Element Plus、King Design。选「关闭插件主题」回到 Pi 原生外观，全部自动跟随明暗模式。",
		presetKimi: "Kimi Code（月之暗面 / 月之亮面）",
		presetDsh: "DeepSeek Harness（dsh）",
		presetArco: "Arco Design（字节跳动）",
		presetApple: "Apple HIG（苹果设计规范）",
		presetM3: "Material 3（Google）",
		presetFluent2: "Fluent 2（微软设计系统）",
		presetTdesign: "TDesign（腾讯设计系统）",
		presetAntd: "Ant Design（蚂蚁设计系统）",
		presetElementPlus: "Element Plus（经典组件库）",
		presetKingdesign: "King Design（金山云设计系统）",
		presetStock: "Pi 原生外观（关闭插件主题）",
	},
});
