import images from "virtual:images";

// Helpers for Picture.tsx and Gallery.tsx; the copies come from scripts/images.ts.

// The web copies of a picture, or null if it has none.
export function webSizes(src: string | undefined, max = Infinity) {
	const entry = src ? images[src] : undefined;
	if (!entry) return null;
	const pick = (list: [string, number][]) => {
		const fit = list.filter(([, w]) => w <= max);
		return fit.length > 0 ? fit : list.slice(0, 1);
	};
	const files = pick(entry.files);
	const set = (list: [string, number][]) => list.map(([url, w]) => `${url} ${w}w`).join(", ");
	return {
		src: files[files.length - 1][0],
		// One file (an SVG copy, a small picture): nothing to pick from.
		srcSet: files.length > 1 ? set(files) : undefined,
		// The same widths as AVIF, for a <source> (Picture.tsx).
		avifSet: entry.avif ? set(pick(entry.avif)) : undefined,
		width: entry.width,
		height: entry.height,
	};
}

// A gallery shot is named without an extension ("/images/x/1-upload"); this
// finds its original, if there is one (else the shot uses the older,
// hand-made -1600/-800/-thumb files).
export function originalOf(base: string) {
	return [".png", ".jpg", ".jpeg", ".webp"].map((ext) => base + ext).find((p) => p in images);
}
