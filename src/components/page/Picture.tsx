import type { ComponentProps } from "react";
import { pictureEdge } from "./styles";
import { webSizes } from "./webSizes";

// An <img> that loads a web size of the picture (AVIF, or WebP where AVIF
// isn't shown; made at build time by scripts/images.ts) instead of the
// original. "src" is the usual path, as in the data files. "sizes" says how
// wide the picture is shown; the browser picks the smallest copy that is sharp
// at that width. "max" caps the copy width (lists don't need a 1600 px copy on
// a 3x phone). A picture without copies (GIF, a small SVG, just added) loads
// the original, as a plain <img> would.
//
// It also sets width and height (the original's shape), so the page keeps the
// picture's space before it loads. CSS still decides the size shown.
//
// Every picture gets the faint edge line here (pictureEdge, styles.ts), so no
// page has to remember it.
type Props = Omit<ComponentProps<"img">, "srcSet"> & {
	src: string | undefined;
	sizes: string;
	max?: number;
};

export default function Picture({ src, sizes, max, className = "", ...rest }: Props) {
	const sized = webSizes(src, max);
	if (!sized) return <img src={src} className={`${pictureEdge} ${className}`} {...rest} />;
	return <SizedImg {...sized} sizes={sizes} className={className} {...rest} />;
}

type SizedProps = Omit<ComponentProps<"img">, "srcSet" | "src"> & {
	src: string;
	srcSet?: string;
	avifSet?: string;
	sizes: string;
};

// The copies already picked (webSizes, or the gallery's older files). With an
// AVIF set it's wrapped in <picture>; "contents" keeps the wrapper out of the
// layout, so the <img> sits in its parent as before.
export function SizedImg({ avifSet, sizes, className = "", ...rest }: SizedProps) {
	const img = { ...rest, className: `${pictureEdge} ${className}` };
	if (!avifSet) return <img sizes={sizes} {...img} />;
	return (
		<picture className='contents'>
			{/* Hidden: in a flex row it would count as an item (one more gap). */}
			<source className='hidden' type='image/avif' srcSet={avifSet} sizes={sizes} />
			<img sizes={sizes} {...img} />
		</picture>
	);
}
