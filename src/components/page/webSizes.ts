import images from "virtual:images";

// Helpers for Picture.tsx and Gallery.tsx; the copies come from scripts/images.ts.

// The web copies of a picture, or null if it has none.
export function webSizes(src: string | undefined, max = Infinity) {
	const entry = src ? images[src] : undefined;
	if (!entry) return null;
	const fit = entry.files.filter(([, w]) => w <= max);
	const files = fit.length > 0 ? fit : entry.files.slice(0, 1);
	return {
		src: files[files.length - 1][0],
		// One file (an SVG copy, a small picture): nothing to pick from.
		srcSet: files.length > 1 ? files.map(([url, w]) => `${url} ${w}w`).join(", ") : undefined,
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
