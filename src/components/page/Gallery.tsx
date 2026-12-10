import { useEffect, useRef, useState } from "react";
import { meta } from "./styles";
import { SizedImg } from "./Picture";
import { originalOf, webSizes } from "./webSizes";

// Screenshots on a project page, like a product page in a shop (2026-12-10):
// one large picture with previous/next on its sides, a strip of thumbnails
// under it, the caption under the strip. Left/right arrow keys and a swipe on
// phones also step through it; it wraps at both ends.
//
// Each "src" is a base path, without an extension. Either one original,
// <src>.png (or .jpg, .webp), and the build makes its sizes (scripts/images.ts);
// or the older hand-made files <src>-1600.webp, <src>-800.webp and
// <src>-thumb.webp, in the app window's shape (1600 x 934). The build's sizes
// come as AVIF too (in a <picture>, see SizedImg); the older files are WebP only.
export type Shot = { src: string; caption: string };

// The main picture's width, exact, so the browser picks the copy made for it
// (scripts/images.ts, GALLERY_WIDTHS) and doesn't resize it again (that blurred
// the text, 2026-12-10). Text column 44rem, minus the arrows (2.5rem + 0.5rem
// gap each side) = 38rem: 608px, 684px from 1600px windows (18px text, see
// index.css). Narrower windows: the screen minus the page margins (24px each
// side), minus the arrows from 640px. Media queries are in px (rem there is
// always 16px).
const MAIN_SIZES =
	"(min-width: 1600px) 684px, (min-width: 752px) 608px, (min-width: 640px) calc(100vw - 144px), calc(100vw - 48px)";
// Phone screenshots (taller than wide; Inner Voices, 2026-12-10): at full
// width a 1080 x 2400 shot would be about 1560px tall. They keep their shape
// at a set height instead, centred: 70% of the window, at most 40rem (640px).
// Their thumbnails are set by height too (96px), not width.
const TALL_HEIGHT = "h-[min(70vh,40rem)]";
// The full width behind a tall shot is filled a shade off the page (2026-12-10,
// you asked; softened the same day): warm ash in light mode, a little lighter
// than the page in dark mode. The previous/next arrows then sit at the edges
// of a visible frame, not far out in empty page.
const TALL_BACKDROP = "rounded-md bg-[#f4f3ef] py-5 dark:bg-[#141416]";
type Size = { width: number; height: number };
const isTall = (size: Size) => size.height > size.width;
// "sizes" for a tall picture shown at a set height: its width at that height.
const widthAt = (size: Size, height: number) => `${Math.round((height * size.width) / size.height)}px`;
const mainSizes = (size: Size) => (isTall(size) ? widthAt(size, 640) : MAIN_SIZES);
const SWIPE_MIN = 40; // px of sideways finger travel that counts as a swipe
const DRAG_MIN = 5; // px of mouse travel before a press on the strip becomes a drag

// Previous/next sit outside the picture, one on each side (2026-12-10: over
// the picture they covered the app's sliders). Phones hide them: no room
// beside the picture, and swipe and the strip do the job there.
// A tall chevron with a 3.75px line, no disc (your sketch, 2026-12-10). Grey;
// on hover it turns dark (white in dark mode) and slides 4px outward. The
// area you can point at and click is much bigger than the chevron: the full
// height of the picture, the gap to the picture, and 24px further out (48px
// from 1120px wide, where the page margin has room; more would make the page
// scroll sideways). That area is the after: box; only the chevron shows.
const sideButton =
	"group/arrow relative hidden w-10 shrink-0 cursor-pointer transition-colors duration-200 self-stretch items-center justify-center text-grey-400 hover:text-grey-900 sm:flex dark:text-grey-500 dark:hover:text-white after:absolute after:inset-y-0 after:content-['']";
// Strip and caption line up with the picture, not the buttons (button 40px +
// gap 8px).
const besidePicture = "sm:px-12";

export default function Gallery({
	shots,
	title,
	className = "",
}: {
	shots: Shot[];
	title: string;
	className?: string;
}) {
	const [index, setIndex] = useState(0);
	const touchX = useRef<number | null>(null);
	const strip = useRef<HTMLDivElement>(null);
	const count = shots.length;
	const go = (step: number) => setIndex((i) => (i + step + count) % count);

	// Arrow keys anywhere on the page, except while typing or with a modifier
	// (Alt+Left is the browser's Back).
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
			const t = e.target as HTMLElement;
			if (t.closest("input, textarea, select, [contenteditable='true']")) return;
			if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
			else if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [count]);

	// The strip scrolls sideways when the thumbnails don't fit (about 6 on a
	// desktop, 4 on a phone). Keep the current one in view, and past it (on
	// the side you're heading) the next one in full and half of the one after,
	// so the strip moves one picture before you reach its edge (2026-12-10) and
	// it's clear there are more. Only the strip scrolls, never the page
	// (scrollIntoView would move the page too).
	useEffect(() => {
		const box = strip.current;
		const thumb = box?.children[index] as HTMLElement | undefined;
		if (!box || !thumb) return;
		const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
		const peek = thumb.offsetWidth * 1.5 + gap;
		const left = thumb.offsetLeft; // the strip is relative: measured from it
		if (left - peek < box.scrollLeft) box.scrollTo({ left: left - peek, behavior: "smooth" });
		else if (left + thumb.offsetWidth + peek > box.scrollLeft + box.clientWidth)
			box.scrollTo({ left: left + thumb.offsetWidth + peek - box.clientWidth, behavior: "smooth" });
	}, [index]);

	// Fetch the neighbours ahead, so stepping doesn't wait on the network. The
	// same <picture> as on the page, off the page: the browser picks the same
	// file (AVIF or WebP, same width) it will show.
	useEffect(() => {
		for (const step of [1, -1]) {
			const main = shotFiles(shots[(index + step + count) % count].src).main;
			const { src, srcSet, avifSet } = main;
			const sizes = mainSizes(main);
			const picture = document.createElement("picture");
			if (avifSet) {
				const source = document.createElement("source");
				source.type = "image/avif";
				source.sizes = sizes;
				source.srcset = avifSet;
				picture.append(source);
			}
			const img = document.createElement("img");
			picture.append(img);
			img.sizes = sizes;
			if (srcSet) img.srcset = srcSet;
			img.src = src;
		}
	}, [index, shots, count]);

	// Grab and drag the strip with the mouse, like swiping it on a phone
	// (2026-12-10; touch already scrolls it natively). A press that moves less
	// than DRAG_MIN is still a click on the thumbnail. While dragging, the
	// pointer is captured, so it keeps working outside the strip, and the
	// cursor is a closed hand.
	const drag = useRef<{ x: number; left: number } | null>(null);
	const dragged = useRef(false);
	function startDrag(e: React.PointerEvent<HTMLDivElement>) {
		const box = e.currentTarget;
		const onBar = e.clientY > box.getBoundingClientRect().top + box.clientTop + box.clientHeight;
		if (e.pointerType !== "mouse" || e.button !== 0 || onBar || box.scrollWidth <= box.clientWidth) return;
		drag.current = { x: e.clientX, left: box.scrollLeft };
		dragged.current = false;
	}
	function moveDrag(e: React.PointerEvent<HTMLDivElement>) {
		if (!drag.current) return;
		// Pressed here, released outside before it became a drag: the release
		// never reached the strip, so end it now.
		if (!(e.buttons & 1)) return endDrag(e);
		const box = e.currentTarget;
		const dx = e.clientX - drag.current.x;
		if (!dragged.current) {
			if (Math.abs(dx) < DRAG_MIN) return;
			dragged.current = true;
			box.setPointerCapture(e.pointerId);
			box.dataset.dragging = "";
		}
		box.scrollLeft = drag.current.left - dx;
	}
	function endDrag(e: React.PointerEvent<HTMLDivElement>) {
		if (!drag.current) return;
		drag.current = null;
		delete e.currentTarget.dataset.dragging;
		// The click that follows this release is skipped (onClickCapture), then
		// clicks work again.
		setTimeout(() => (dragged.current = false));
	}

	if (count === 0) return null;
	const shot = shots[index];
	const main = shotFiles(shot.src).main;

	return (
		<figure
			className={className}
			aria-roledescription='gallery'
			aria-label={`${title}, screenshots`}>
			<div className='flex items-center gap-2'>
				{count > 1 && (
					<button
						type='button'
						aria-label='Previous screenshot'
						onClick={() => go(-1)}
						className={`${sideButton} after:-left-6 after:-right-2 min-[1120px]:after:-left-12`}>
						<TallChevron side='left' />
					</button>
				)}
				<div
					className={`min-w-0 flex-1 ${isTall(main) ? TALL_BACKDROP : ""}`}
					onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
					onTouchEnd={(e) => {
						if (touchX.current === null) return;
						const dx = e.changedTouches[0].clientX - touchX.current;
						touchX.current = null;
						if (Math.abs(dx) >= SWIPE_MIN) go(dx < 0 ? 1 : -1);
					}}>
					<SizedImg
						{...main}
						sizes={mainSizes(main)}
						alt={shot.caption}
						className={`block rounded-md bg-grey-100 dark:bg-grey-900 ${
							isTall(main) ? `mx-auto ${TALL_HEIGHT} w-auto` : "h-auto w-full"
						}`}
					/>
				</div>
				{count > 1 && (
					<button
						type='button'
						aria-label='Next screenshot'
						onClick={() => go(1)}
						className={`${sideButton} after:-left-2 after:-right-6 min-[1120px]:after:-right-12`}>
						<TallChevron side='right' />
					</button>
				)}
			</div>
			{count > 1 && (
				// Thumbnails: the current one outlined in the accent, the others
				// dimmed. Scrolls sideways on narrow screens.
				<div className={`${besidePicture} mt-3`}>
					<div
						ref={strip}
						onPointerEnter={(e) => {
							// See .thin-scroll in index.css: a flag, because Chromium won't redraw on :hover.
							if (e.pointerType === "mouse") e.currentTarget.dataset.hover = "";
						}}
						onPointerLeave={(e) => delete e.currentTarget.dataset.hover}
						onPointerDown={startDrag}
						onPointerMove={moveDrag}
						onPointerUp={endDrag}
						onLostPointerCapture={endDrag}
						onClickCapture={(e) => {
							// A drag is not a click on the thumbnail it ended on.
							if (dragged.current) e.stopPropagation();
						}}
						className='thin-scroll relative -mx-1 flex gap-2 overflow-x-auto px-1 py-1'>
						{shots.map((s, i) => {
							const thumb = shotFiles(s.src).thumb;
							return (
								<button
									key={s.src}
									type='button'
									aria-label={`Screenshot ${i + 1}: ${s.caption}`}
									aria-current={i === index ? "true" : undefined}
									onClick={() => setIndex(i)}
									className={`shrink-0 cursor-pointer rounded-md outline-offset-2 ${
										i === index
											? "ring-2 ring-accent-600 ring-offset-2 ring-offset-paper dark:ring-accent-400 dark:ring-offset-night"
											: "opacity-60 hover:opacity-100"
									}`}>
									<SizedImg
										{...thumb}
										sizes={isTall(thumb) ? widthAt(thumb, 96) : "88px"}
										alt=''
										loading='lazy'
										draggable={false}
										className={`block rounded-md ${isTall(thumb) ? "h-24 w-auto" : "h-auto w-20 sm:w-[5.5rem]"}`}
									/>
								</button>
							);
						})}
					</div>
				</div>
			)}
			<figcaption
				className={`${besidePicture} mt-3 ${meta}`}
				aria-live='polite'>
				{count > 1 && (
					<span className='tabular-nums'>
						{index + 1} / {count}
						{" · "}
					</span>
				)}
				{shot.caption}
			</figcaption>
		</figure>
	);
}

// A shot's main picture and thumbnail: the web sizes of its original, or
// the older hand-made files.
function shotFiles(base: string) {
	const original = originalOf(base);
	const main = webSizes(original);
	const thumb = webSizes(original, 320);
	if (main && thumb) return { main, thumb };
	return {
		main: {
			src: `${base}-1600.webp`,
			srcSet: `${base}-800.webp 800w, ${base}-1600.webp 1600w`,
			avifSet: undefined,
			width: 1600,
			height: 934,
		},
		thumb: { src: `${base}-thumb.webp`, srcSet: undefined, avifSet: undefined, width: 320, height: 187 },
	};
}

// 16 x 48 px chevron, 3.75px line (you, 2026-12-10). On hover it slides 4px
// outward, the way it would move you (off for people who ask for less motion).
function TallChevron({ side }: { side: "left" | "right" }) {
	return (
		<svg
			aria-hidden='true'
			viewBox='0 0 16 48'
			className={`h-12 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${
				side === "left" ? "group-hover/arrow:-translate-x-1" : "group-hover/arrow:translate-x-1"
			}`}
			fill='none'
			stroke='currentColor'
			strokeWidth={3.75}
			strokeLinecap='round'
			strokeLinejoin='round'>
			<polyline points={side === "left" ? "14,2 2,24 14,46" : "2,2 14,24 2,46"} />
		</svg>
	);
}
