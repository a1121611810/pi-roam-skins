// The texts people read in Your settings.

import { roamskinPlugin } from "./plugin.ts";

export const messages = roamskinPlugin.messages({
	en: {
		preset: "Plugin theme",
		presetMeaning:
			"Five themes built from each design system's source code or official spec: Kimi Code, dsh, Arco Design, Apple HIG, and TDesign. Pick stock to restore Pi's own look. All of them follow light and dark mode.",
		presetKimi: "Kimi Code（月之暗面 / 月之亮面）",
		presetDsh: "DeepSeek Harness（dsh）",
		presetArco: "Arco Design（字节跳动）",
		presetApple: "Apple HIG（苹果设计规范）",
		presetTdesign: "TDesign（腾讯设计系统）",
		presetStock: "Pi 原生外观（关闭插件主题）",
	},
	"zh-Hans": {
		preset: "插件主题",
		presetMeaning:
			"按各设计系统的源码或官方规范还原了五套主题：Kimi Code、dsh、Arco Design、Apple HIG、TDesign。选「关闭插件主题」回到 Pi 原生外观，全部自动跟随明暗模式。",
		presetKimi: "Kimi Code（月之暗面 / 月之亮面）",
		presetDsh: "DeepSeek Harness（dsh）",
		presetArco: "Arco Design（字节跳动）",
		presetApple: "Apple HIG（苹果设计规范）",
		presetTdesign: "TDesign（腾讯设计系统）",
		presetStock: "Pi 原生外观（关闭插件主题）",
	},
});
