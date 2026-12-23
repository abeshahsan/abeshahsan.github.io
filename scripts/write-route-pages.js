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
// The routes come from src/data/pages.json and src/data/projects.json, the
// same files the router uses, plus the thesis page.
//
// Each file also gets its page as HTML inside #root, and its tab title, made
// by the app itself (src/entry-server.tsx, built to dist-ssr/ just before
// this runs). The page shows, and its pictures start loading, before the
// app's code has arrived; the app then takes the HTML over (src/main.tsx).
// If a page can't be made this way, its file keeps an empty #root (the app
// draws it in the browser, as before) and the build says so.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const site = "https://abeshahsan.github.io";
const pages = JSON.parse(readFileSync("src/data/pages.json", "utf8"));
const projects = JSON.parse(readFileSync("src/data/projects.json", "utf8"));

const routes = [
	...pages.sections.map((p) => p.path).filter((p) => p !== "/"),
	...pages.work.map((p) => `/experience/${p.slug}`),
	...projects.filter((p) => p.page && !p.hidden).map((p) => `/projects/${p.id}`),
	// The thesis page (src/pages/ThesisPage.tsx, route in src/Routing.tsx).
	"/projects/thesis",
];

const dist = "dist";
const html = readFileSync(join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(join("dist-ssr", "entry-server.js")).href);

const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error(`index.html: ${root} not found`);
// The short card in index.html for visitors without JavaScript. A page built
// as HTML shows itself without JavaScript, so the card is left out there
// (else it would show above the page).
const noscript = /<noscript>[\s\S]*?<\/noscript>\s*/;
// The page's own tab title ("Projects · Abesh Ahsan"), as the app sets it.
const title = /<title>[^<]*<\/title>/;
if (!title.test(html)) throw new Error("index.html: <title> not found");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function withPage(page, url) {
	try {
		// Functions, so a "$" in the page text is taken as it is.
		const built = render(url);
		return page
			.replace(noscript, "")
			.replace(title, () => `<title>${escape(built.title)}</title>`)
			.replace(root, () => `<div id="root">${built.html}</div>`);
	} catch (error) {
		console.warn(`route page: ${url} not built as HTML (${error.message}); the browser draws it`);
		return page;
	}
}

const canonical = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/;
const ogUrl = /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/;
if (!canonical.test(html) || !ogUrl.test(html)) {
	throw new Error("index.html: canonical link or og:url not found");
}

for (const route of ["/", ...routes]) {
	const url = `${site}${route === "/" ? "" : route}/`;
	const page = withPage(html, route === "/" ? "/" : `${route}/`)
		.replace(canonical, `<link rel="canonical" href="${url}" />`)
		.replace(ogUrl, `<meta property="og:url" content="${url}" />`);
	const dir = join(dist, route);
	mkdirSync(dir, { recursive: true });
	writeFileSync(join(dir, "index.html"), page);
	console.log(`route page: ${route}`);
}

// Pages that moved: the old address sends the visitor on to the new one.
const moved = { "/projects/end-to-end-semantic-segmentation": "/projects/paint-the-scene" };
for (const [from, to] of Object.entries(moved)) {
	const url = `${site}${to}/`;
	const dir = join(dist, from);
	mkdirSync(dir, { recursive: true });
	writeFileSync(
		join(dir, "index.html"),
		`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Page moved</title>
<link rel="canonical" href="${url}" />
<meta http-equiv="refresh" content="0; url=${to}/" />
</head>
<body><p>This page has moved to <a href="${to}/">${url}</a>.</p></body>
</html>
`,
	);
	console.log(`moved page: ${from} to ${to}`);
}

// Any address without a page; the router shows "Page not found" for it.
const notFound = withPage(html, "/__no-such-page__/")
	.replace(canonical, `<meta name="robots" content="noindex" />`)
	.replace(ogUrl, "");
writeFileSync(join(dist, "404.html"), notFound);
console.log("route page: 404.html");
