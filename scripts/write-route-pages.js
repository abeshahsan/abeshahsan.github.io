// Runs after `vite build`. GitHub Pages has no server-side routing, so a
// direct visit to /experience/imageqc needs a real file at that path.
// For each route below, copy dist/index.html to dist/<route>/index.html.
// Also copy it to dist/404.html, so unknown paths still load the app and
// show the router's "not found" page.
//
// Each copy gets its own address in the canonical link and og:url (index.html
// has the home address), so search engines and link previews see each page
// as itself, not as a copy of home. GitHub Pages serves /experience at
// /experience/, so the addresses end with a slash. 404.html gets no address
// and asks search engines not to list it.
//
// All routes come from src/data/pages.json and src/data/projects.json, the
// same files the router uses.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const site = "https://abeshahsan.github.io";
const pages = JSON.parse(readFileSync("src/data/pages.json", "utf8"));
const projects = JSON.parse(readFileSync("src/data/projects.json", "utf8"));

const routes = [
	...pages.sections.map((p) => p.path).filter((p) => p !== "/"),
	...pages.work.map((p) => `/experience/${p.slug}`),
	...projects.filter((p) => p.page).map((p) => `/projects/${p.id}`),
];

const dist = "dist";
const html = readFileSync(join(dist, "index.html"), "utf8");

const canonical = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/;
const ogUrl = /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/;
if (!canonical.test(html) || !ogUrl.test(html)) {
	throw new Error("index.html: canonical link or og:url not found");
}

for (const route of routes) {
	const url = `${site}${route}/`;
	const page = html
		.replace(canonical, `<link rel="canonical" href="${url}" />`)
		.replace(ogUrl, `<meta property="og:url" content="${url}" />`);
	const dir = join(dist, route);
	mkdirSync(dir, { recursive: true });
	writeFileSync(join(dir, "index.html"), page);
	console.log(`route page: ${route}`);
}

const notFound = html
	.replace(canonical, `<meta name="robots" content="noindex" />`)
	.replace(ogUrl, "");
writeFileSync(join(dist, "404.html"), notFound);
console.log("route page: 404.html");
