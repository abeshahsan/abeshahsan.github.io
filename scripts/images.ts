// Web sizes of the site's pictures, made from the originals in public/.
//
// Every PNG, JPEG or WebP in public/ gets AVIF and WebP copies at a few widths
// in public/_img/ (not in git). Browsers that show AVIF take it (about a
// quarter smaller at the same look); the others take the WebP. An SVG with a large photo inside gets a copy with
// that photo as WebP (same look; the text in it is untouched). The file names
// carry a hash of the original, so a changed picture gets new names (no stale
// copies in browser caches) and a removed one has its copies deleted on the
// next run. Runs on `vite` (dev, and again when a picture is added, changed or
// removed) and on `vite build`, before public/ is copied to dist/.
//
// The list of copies reaches the site as the module "virtual:images"
// (src/images.d.ts), used by src/components/page/Picture.tsx. A picture with
// no copies (a GIF, a small SVG, one that failed) is shown as it is.
//
// It also warns when a data file (src/data/*.json) names a picture that isn't
// in public/. Only a warning: the build goes on.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, rmdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

type Sharp = ReturnType<typeof sharp>;
const OUT = "_img";
// 200: gallery thumbnails (88px wide, 2x screens).
const WIDTHS = [200, 320, 480, 640, 800, 1200, 1600];
// Gallery shots (a folder per project, Gallery.tsx) get copies at the exact
// widths the main picture is shown at, so the browser draws them as they are
// (2026-12-10: a second resize in the browser, 800 -> 760 on a 125% laptop,
// was what blurred the text, not the format). The picture is 38rem wide: 608
// CSS px, 684 from 1600 px windows (18 px text); times 1, 1.25, 1.5 and 2
// (common screen scalings). 200 and 320 for the thumbnails, 480 for narrow
// windows. Phones (342 CSS px on a 390 px phone) take 684 or 1026 and shrink
// it a little; at their density that doesn't show.
const GALLERY_WIDTHS = [200, 320, 480, 608, 684, 760, 855, 912, 1026, 1216, 1368, 1600];
const GALLERY = /^\/images\/projects\/[^/]+\/[^/]+$/;
// The profile photo (Sidebar.tsx), the same way: 152 CSS px in the column
// (171 from 1600 px windows), 64 in the phone Menu and Home card; times 1,
// 1.25, 1.5 and 2 (and 3 for phones).
const PHOTO_WIDTHS = [64, 80, 96, 128, 152, 171, 190, 192, 214, 228, 257, 304, 342];
const EXACT_WIDTHS: Record<string, number[]> = { "/photo.webp": PHOTO_WIDTHS };
// Every other picture also gets the exact widths of the list slots (2026-12-11),
// times 1, 1.25, 1.5 and 2: Projects list 13rem (208px, 234px from 1600 px
// windows), Experience rows 14rem (224px, 252px). Kept apart from WIDTHS so
// the copies already made keep their names.
const ROW_WIDTHS = [208, 260, 312, 416, 234, 293, 351, 468, 224, 280, 336, 448, 252, 315, 378, 504];
const OTHER_WIDTHS = [...new Set([...WIDTHS, ...ROW_WIDTHS])].sort((a, b) => a - b);
const QUALITY = 75;
// 2026-12-11: q50 (picked 2026-12-10 as "same as WebP q75") flattened the
// texture in photos (profile photo, Photo Wizard, End-to-End). q75 is close
// to the original; a gallery shot is 17-51 KB instead of 10-24.
const AVIF_QUALITY = 75;
// Pictures made at once (AVIF is slow to make: up to 1 s per copy).
const AT_ONCE = 6;
// Part of every hash: change it, or the settings above, to remake all copies.
const SETTINGS = JSON.stringify({ v: 3, WIDTHS, QUALITY });
// AVIF copies are named apart; their own settings don't touch the WebP names.
const AVIF_SETTINGS = JSON.stringify({ AVIF_QUALITY });
const SOURCE = /\.(png|jpe?g|webp)$/i;
const VECTOR = /\.svg$/i;
// Gallery pictures made in their sizes by hand (the older way, Gallery.tsx).
const HAS_SIZES = /-(800|1600|thumb)\.webp$/i;
// Used as they are: the link preview picture is fetched by other sites.
const AS_IS = new Set(["/og-image.jpg"]);
// A photo inside an SVG smaller than this stays as it is.
const SVG_PHOTO_MIN = 20_000;

export type ImageEntry = {
	width: number;
	height: number;
	// [url, width], smallest first.
	files: [string, number][];
	// The same widths as AVIF; missing for an SVG copy.
	avif?: [string, number][];
};

const slash = (p: string) => p.split(path.sep).join("/");
// Encoded, so spaces or commas in a name can't break a srcset.
const toUrl = (name: string) => encodeURI(`/${name}`).replace(/,/g, "%2C");
const hashOf = (input: Buffer | string) =>
	createHash("sha1").update(input).update(SETTINGS).digest("hex").slice(0, 8);

async function walk(dir: string, skip: string): Promise<string[]> {
	if (!existsSync(dir)) return [];
	const found: string[] = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			if (full !== skip) found.push(...(await walk(full, skip)));
		} else found.push(full);
	}
	return found;
}

async function removeEmptyDirs(dir: string): Promise<void> {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		const full = path.join(dir, entry.name);
		await removeEmptyDirs(full);
		if ((await readdir(full)).length === 0) await rmdir(full);
	}
}

async function makeRaster(
	publicDir: string,
	file: string,
	keep: Set<string>,
	sizes: number[],
): Promise<ImageEntry | null> {
	const input = await readFile(file);
	const meta = await sharp(input).metadata();
	// Animated pictures would lose their frames.
	if (!meta.width || !meta.height || (meta.pages ?? 1) > 1) return null;
	// Phone photos can be stored sideways with an "orientation" tag.
	const turned = (meta.orientation ?? 1) >= 5;
	const width = turned ? meta.height : meta.width;
	const height = turned ? meta.width : meta.height;

	const hash = hashOf(input);
	const rel = slash(path.relative(publicDir, file)).replace(SOURCE, "");
	const widths = sizes.filter((w) => w < width);
	if (width <= sizes[sizes.length - 1]) widths.push(width);

	const avifHash = createHash("sha1").update(hash).update(AVIF_SETTINGS).digest("hex").slice(0, 8);
	const files: [string, number][] = [];
	const avif: [string, number][] = [];
	for (const w of widths) {
		for (const [list, name, encode] of [
			[files, `${OUT}/${rel}.${hash}-${w}.webp`, (s: Sharp) => s.webp({ quality: QUALITY, effort: 5 })],
			[avif, `${OUT}/${rel}.${avifHash}-${w}.avif`, (s: Sharp) => s.avif({ quality: AVIF_QUALITY, effort: 4 })],
		] as const) {
			const target = path.join(publicDir, name);
			keep.add(target);
			if (!existsSync(target)) {
				await mkdir(path.dirname(target), { recursive: true });
				await encode(sharp(input).rotate().resize({ width: w })).toFile(target);
			}
			list.push([toUrl(name), w]);
		}
	}
	return { width, height, files, avif };
}

// An SVG with a photo inside (base64 PNG/JPEG): a copy with the photo as WebP,
// no larger than drawn. Text and shapes stay as they are.
async function makeVector(
	publicDir: string,
	file: string,
	keep: Set<string>,
): Promise<ImageEntry | null> {
	const svg = await readFile(file, "utf8");
	const photo = /data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/=\s]+)/g;
	const found = [...svg.matchAll(photo)];
	if (!found.some((m) => m[1].length > SVG_PHOTO_MIN)) return null;
	const box = svg.match(/viewBox=["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
	if (!box) return null;
	const width = Math.round(Number(box[1]));
	const height = Math.round(Number(box[2]));

	const name = `${OUT}/${slash(path.relative(publicDir, file)).replace(VECTOR, "")}.${hashOf(svg)}.svg`;
	const target = path.join(publicDir, name);
	keep.add(target);
	if (!existsSync(target)) {
		let out = svg;
		for (const m of found) {
			if (m[1].length <= SVG_PHOTO_MIN) continue;
			// Not more pixels than the width it's drawn at (in the SVG's units;
			// the SVG is at most about that wide on the page).
			const tag = svg.slice(svg.lastIndexOf("<image", m.index), m.index);
			const drawn = Number(tag.match(/\swidth=["']([\d.]+)/)?.[1]) || undefined;
			const webp = await sharp(Buffer.from(m[1], "base64"))
				.resize({ width: drawn && Math.round(drawn), withoutEnlargement: true })
				.webp({ quality: QUALITY, effort: 5 })
				.toBuffer();
			out = out.replace(m[0], `data:image/webp;base64,${webp.toString("base64")}`);
		}
		await mkdir(path.dirname(target), { recursive: true });
		await writeFile(target, out);
	}
	return { width, height, files: [[toUrl(name), width]] };
}

export async function makeImages(publicDir: string): Promise<Record<string, ImageEntry>> {
	const outDir = path.join(publicDir, OUT);
	const keep = new Set<string>();
	const made: Record<string, ImageEntry> = {};
	const queue = await walk(publicDir, outDir);
	const one = async (file: string) => {
		// Same form as the paths in the data files: "/images/x.png".
		const url = `/${slash(path.relative(publicDir, file))}`;
		const inGallery = GALLERY.test(url);
		// Only the old gallery files are skipped; a list picture may be named
		// "-thumb.webp" too (2026-12-11: four were sent at full size).
		if (AS_IS.has(url) || (inGallery && HAS_SIZES.test(file))) return;
		const sizes = EXACT_WIDTHS[url] ?? (inGallery ? GALLERY_WIDTHS : OTHER_WIDTHS);
		const make = SOURCE.test(file)
			? () => makeRaster(publicDir, file, keep, sizes)
			: VECTOR.test(file)
				? () => makeVector(publicDir, file, keep)
				: null;
		if (!make) return;
		try {
			const entry = await make();
			if (entry) made[url] = entry;
		} catch (error) {
			console.warn(`[images] ${url} is shown as it is: ${(error as Error).message}`);
		}
	};
	await Promise.all(
		Array.from({ length: AT_ONCE }, async () => {
			for (let file = queue.shift(); file; file = queue.shift()) await one(file);
		}),
	);
	// Same order on every run (the module's content shouldn't depend on timing).
	const sorted: Record<string, ImageEntry> = {};
	for (const url of Object.keys(made).sort()) sorted[url] = made[url];
	// Copies of pictures that were removed or changed.
	for (const file of await walk(outDir, "")) {
		if (!keep.has(file)) await rm(file);
	}
	if (existsSync(outDir)) await removeEmptyDirs(outDir);
	return sorted;
}

// Paths in the data files that point at a missing file. A path without an
// extension is a gallery shot: <path>.png/.jpg/.webp, or <path>-1600.webp.
export async function missingPictures(root: string, publicDir: string): Promise<string[]> {
	const dataDir = path.join(root, "src", "data");
	if (!existsSync(dataDir)) return [];
	const missing: string[] = [];
	const has = (p: string) => existsSync(path.join(publicDir, decodeURI(p)));
	for (const name of await readdir(dataDir)) {
		if (!name.endsWith(".json")) continue;
		const strings: string[] = [];
		const collect = (v: unknown): void => {
			if (typeof v === "string") strings.push(v);
			else if (v && typeof v === "object") Object.values(v).forEach(collect);
		};
		try {
			collect(JSON.parse(await readFile(path.join(dataDir, name), "utf8")));
		} catch {
			continue; // a data file being edited; the build itself reports bad JSON
		}
		for (const s of strings) {
			const isFile = /^\/[^\s]*\.(png|jpe?g|webp|gif|svg|avif|pdf)$/i.test(s);
			const isShot = /^\/images\/[^\s.]+$/.test(s);
			if (isFile && !has(s)) missing.push(`src/data/${name}: ${s}`);
			else if (isShot && ![".png", ".jpg", ".jpeg", ".webp", "-1600.webp"].some((e) => has(s + e)))
				missing.push(`src/data/${name}: ${s}`);
		}
	}
	return missing;
}

export function images(): Plugin {
	const id = "virtual:images";
	const resolved = "\0" + id;
	let root = "";
	let publicDir = "";
	let made: Record<string, ImageEntry> = {};
	// One run at a time; a change during a run starts one more after it.
	let running: Promise<void> = Promise.resolve();
	const run = () =>
		(running = running.then(async () => {
			if (!publicDir) return;
			made = await makeImages(publicDir);
			for (const line of await missingPictures(root, publicDir))
				console.warn(`[images] missing picture, ${line}`);
		}));

	return {
		name: "site-images",
		configResolved(config) {
			root = config.root;
			// Native separators, to match the paths from readdir and the watcher.
			publicDir = config.publicDir ? path.resolve(config.publicDir) : "";
		},
		async buildStart() {
			await run();
		},
		resolveId(source) {
			return source === id ? resolved : undefined;
		},
		load(module) {
			return module === resolved ? `export default ${JSON.stringify(made)};` : undefined;
		},
		configureServer(server) {
			const outDir = path.join(publicDir, OUT);
			let timer: ReturnType<typeof setTimeout> | undefined;
			const onChange = (file: string) => {
				const full = path.resolve(file);
				if (!full.startsWith(publicDir + path.sep) || full.startsWith(outDir + path.sep)) return;
				if (!SOURCE.test(full) && !VECTOR.test(full)) return;
				clearTimeout(timer);
				timer = setTimeout(async () => {
					await run();
					const module = server.moduleGraph.getModuleById(resolved);
					if (module) server.moduleGraph.invalidateModule(module);
					server.ws.send({ type: "full-reload" });
				}, 300);
			};
			server.watcher.on("add", onChange);
			server.watcher.on("change", onChange);
			server.watcher.on("unlink", onChange);
		},
	};
}
