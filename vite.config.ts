import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
	base: '/',
	// Footer "Last updated": the build time (src/build-info.d.ts).
	define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
	plugins: [react(), tailwindcss()],
	build: {
		minify: "esbuild",
		outDir: 'dist',
		rollupOptions: {
			output: {
				manualChunks: {
					'react-vendor': ['react', 'react-dom'],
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
});

