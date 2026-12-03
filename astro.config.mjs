import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { fileURLToPath } from "node:url";

// Local plugin: color picker for theme color fields (see plugins/color-picker)
const local_plugin = (file) => fileURLToPath(new URL(`./plugins/color-picker/${file}`, import.meta.url));
const phcColors = {
	id: "phc-colors",
	version: "1.0.0",
	format: "native",
	displayName: "PHC Color Picker",
	entrypoint: local_plugin("index.ts"),
	adminEntry: local_plugin("admin.tsx"),
	fieldWidgets: [{ name: "color", label: "Color picker", fieldTypes: ["string"] }],
};

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB" }),
			storage: r2({ binding: "MEDIA" }),
			plugins: [phcColors],
		}),
	],
	devToolbar: { enabled: false },
});