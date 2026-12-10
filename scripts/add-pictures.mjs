// Adds pictures to the site as masters: one lossless WebP per picture, at most
// 1600 px wide. Lossless, so the repo keeps the original pixels (the copies are
// made from it once, with no loss before them); for app screenshots it is
// smaller than the PNG and than a lossy WebP q90 (VS-Leet: 42 vs 98 vs 100 KB,
// 2026-12-10). Visitors never load the master, only the copies. The
// build makes the sizes the site loads (scripts/images.ts), so this is the
// only step. Replaces the older export that wrote three files per shot
// (<name>-1600.webp, -800.webp, -thumb.webp); those of the same name are
// deleted, so a shot never has both.
//
//   node scripts/add-pictures.mjs <picture or folder> [...] <folder in public/>
//   node scripts/add-pictures.mjs captures/final public/images/projects/my-app
//
// Takes PNG, JPEG and WebP. Names stay: 1-upload.png -> 1-upload.webp.
import sharp from "sharp";
import { existsSync, statSync } from "node:fs";
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const MAX_WIDTH = 1600;
const PICTURE = /\.(png|jpe?g|webp)$/i;

const args = process.argv.slice(2);
if (args.length < 2) {
	console.error("usage: node scripts/add-pictures.mjs <picture or folder> [...] <folder in public/>");
	process.exit(1);
}
const outDir = args.pop();
if (!path.resolve(outDir).includes(`${path.sep}public${path.sep}`)) {
	console.error(`${outDir} is not inside public/`);
	process.exit(1);
}

const inputs = [];
for (const arg of args) {
	if (!existsSync(arg)) {
		console.error(`not found: ${arg}`);
		process.exit(1);
	}
	if (statSync(arg).isDirectory()) {
		for (const name of (await readdir(arg)).sort())
			if (PICTURE.test(name)) inputs.push(path.join(arg, name));
	} else inputs.push(arg);
}
if (inputs.length === 0) {
	console.error("no PNG, JPEG or WebP pictures given");
	process.exit(1);
}

await mkdir(outDir, { recursive: true });
let total = 0;
for (const file of inputs) {
	const name = path.basename(file).replace(PICTURE, "");
	const target = path.join(outDir, `${name}.webp`);
	if (path.resolve(target) === path.resolve(file)) {
		console.error(`skipped ${file}: it is already the master`);
		continue;
	}
	const info = await sharp(file)
		.rotate()
		.resize({ width: MAX_WIDTH, withoutEnlargement: true })
		.webp({ lossless: true, effort: 6 })
		.toFile(target);
	total += info.size;
	for (const old of ["-1600.webp", "-800.webp", "-thumb.webp"]) {
		const oldFile = path.join(outDir, name + old);
		if (existsSync(oldFile)) await rm(oldFile);
	}
	console.log(`${path.join(outDir, name)}.webp  ${info.width} x ${info.height}  ${Math.round(info.size / 1024)} KB`);
}
console.log(`${inputs.length} pictures, ${Math.round(total / 1024)} KB`);
