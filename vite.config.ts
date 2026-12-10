import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { images } from "./scripts/images";

// The page text's font (Geist, Latin letters) is otherwise found only after
// the CSS has loaded; this asks for it with the page, so the text doesn't
// change font late on slow connections. Build only: in dev the file has no
// fixed name.
function preloadFont(): Plugin {
	return {
		name: "preload-font",
		apply: "build",
		transformIndexHtml: {
			order: "post",
			handler(_html, ctx) {
				const file = Object.keys(ctx.bundle ?? {}).find((name) =>
					/geist-latin-wght-normal-[^/]*.woff2$/.test(name),
				);
				if (!file) {
					console.warn("[preload-font] Geist latin file not found; no preload");
					return [];
				}
				return [
					{
						tag: "link",
						attrs: { rel: "preload", href: `/${file}`, as: "font", type: "font/woff2", crossorigin: "" },
						injectTo: "head",
					},
				];
			},
		},
	};
}

// https://vite.dev/config/
// isSsrBuild: the second build, of src/entry-server.tsx, which writes the pages
// as HTML ahead (package.json "build", scripts/write-route-pages.js).
export default defineConfig(({ isSsrBuild }) => ({
	base: '/',
	// Footer "Last updated": the build time (src/build-info.d.ts).
	define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
	// images(): web sizes of the pictures in public/ (scripts/images.ts).
	plugins: [react(), tailwindcss(), images(), preloadFont()],
	build: {
		minify: "esbuild",
		outDir: isSsrBuild ? "dist-ssr" : "dist",
		copyPublicDir: !isSsrBuild,
		rollupOptions: isSsrBuild
			? {}
			: {
					output: {
						manualChunks: {
							"react-vendor": ["react", "react-dom"],
						},
					},
				},
		chunkSizeWarningLimit: 600,
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
}));
