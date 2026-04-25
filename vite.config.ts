import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { rmSync } from "node:fs";
import path from "node:path";
import electron from "vite-plugin-electron";
import { defineConfig, type Plugin } from "vite-plus";
import pkg from "./package.json" with { type: "json" };

const isProduction = process.env.NODE_ENV === "production";
const sourcemap = !isProduction || !!process.env.VSCODE_DEBUG;

function cleanElectronDist(): Plugin {
	return {
		name: "clean-electron-dist",
		configResolved(config) {
			const isDevOrBuild = process.argv.some((arg) => ["dev", "build"].includes(arg));
			if (isDevOrBuild && config.mode !== "test") {
				rmSync("dist-electron", { recursive: true, force: true });
			}
		},
	};
}

// https://vitejs.dev/config/
export default defineConfig({
	lint: {
		plugins: ["typescript", "unicorn", "import", "node", "promise"],
		env: {
			browser: true,
			node: true,
		},
		rules: {},
		options: {},
	},
	fmt: {
		useTabs: true,
	},
	staged: {
		"*": "vp check --fix",
	},
	test: {
		root: import.meta.dirname,
		include: ["test/**/*.{test,spec}.?(c|m)[jt]s?(x)"],
		testTimeout: 1000 * 29,
		hookTimeout: 1000 * 29,
	},
	resolve: {
		alias: {
			"@": path.join(import.meta.dirname, "src"),
		},
	},
	plugins: [
		cleanElectronDist(),
		react(),
		tailwindcss(),
		electron([
			{
				entry: "electron/main/index.ts",
				onstart(args) {
					if (process.env.VSCODE_DEBUG) {
						console.log(/* For `.vscode/.debug.script.mjs` */ "[startup] Electron App");
					} else {
						args.startup();
					}
				},
				vite: {
					build: {
						sourcemap,
						minify: isProduction,
						outDir: "dist-electron/main",
						rolldownOptions: {
							external: Object.keys(
								"dependencies" in pkg ? (pkg.dependencies as Record<string, string>) : {},
							),
							platform: "node",
						},
					},
				},
			},
			{
				onstart(args) {
					if (process.env.VSCODE_DEBUG) {
						console.log(/* For `.vscode/.debug.script.mjs` */ "[startup] Electron App");
					} else {
						args.startup();
					}
				},
				vite: {
					build: {
						sourcemap: sourcemap ? "inline" : undefined, // #332
						minify: isProduction,
						outDir: "dist-electron/preload",
						rolldownOptions: {
							external: Object.keys(
								"dependencies" in pkg ? (pkg.dependencies as Record<string, string>) : {},
							),
							input: "electron/preload/index.ts",
							output: {
								format: "cjs",
								codeSplitting: false,
								entryFileNames: `[name].mjs`,
								chunkFileNames: `[name].mjs`,
								assetFileNames: "[name].[ext]",
							},
						},
					},
				},
			},
		]),
	],
	server: process.env.VSCODE_DEBUG
		? (() => {
				const url = new URL(pkg.debug.env.VITE_DEV_SERVER_URL);
				return {
					host: url.hostname,
					port: +url.port,
				};
			})()
		: undefined,
	clearScreen: false,
});
