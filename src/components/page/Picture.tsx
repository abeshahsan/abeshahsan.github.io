import type { ComponentProps } from "react";
import { webSizes } from "./webSizes";

// An <img> that loads a web size of the picture (WebP, made at build time by
// scripts/images.ts) instead of the original. "src" is the usual path, as in
// the data files. "sizes" says how wide the picture is shown; the browser picks
// the smallest copy that is sharp at that width. "max" caps the copy width
// (lists don't need a 1600 px copy on a 3x phone). A picture without copies
// (GIF, a small SVG, just added) loads the original, as a plain <img> would.
//
// It also sets width and height (the original's shape), so the page keeps the
// picture's space before it loads. CSS still decides the size shown.
type Props = Omit<ComponentProps<"img">, "srcSet"> & {
	src: string | undefined;
	sizes: string;
	max?: number;
};

export default function Picture({ src, sizes, max, ...rest }: Props) {
	const sized = webSizes(src, max);
	if (!sized) return <img src={src} {...rest} />;
	return (
		<img
			src={sized.src}
			srcSet={sized.srcSet}
			sizes={sizes}
			width={sized.width}
			height={sized.height}
			{...rest}
		/>
	);
}
