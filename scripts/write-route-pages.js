// Runs after `vite build`. GitHub Pages has no server-side routing, so a
// direct visit to /work/imageqc needs a real file at that path.
// For each route below, copy dist/index.html to dist/<route>/index.html.
// Also copy it to dist/404.html, so unknown paths still load the app and
// show the router's "not found" page.
//
// Work and project pages come from src/data/pages.json (same file the router
// uses). Fixed routes are listed here and must match src/Routing.tsx.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const pages = JSON.parse(readFileSync("src/data/pages.json", "utf8"));

const routes = [
	"/new",
	...pages.work.map((p) => `/work/${p.slug}`),
	...pages.projects.map((p) => `/projects/${p.slug}`),
];

const dist = "dist";
const index = join(dist, "index.html");

for (const route of routes) {
	const dir = join(dist, route);
	mkdirSync(dir, { recursive: true });
	copyFileSync(index, join(dir, "index.html"));
	console.log(`route page: ${route}`);
}

copyFileSync(index, join(dist, "404.html"));
console.log("route page: 404.html");
