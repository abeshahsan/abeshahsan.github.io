import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { FiX } from "react-icons/fi";

// A term in running text with a card that explains it (picked 2026-12-07,
// look B, draft/mockups/term-tooltip.html). At rest: a dotted grey underline,
// quiet when glancing. Hover only answers (the word turns accent); the card
// opens on click or tap, and closes on a second click, the close button, a
// click anywhere else, or Esc (2026-12-10: opening on hover was annoying when
// the pointer landed on it while scrolling). Built from spans only, so it can
// sit inside a <p>. Card texts: terms.tsx.
//
// Inside a clickable row (RowHover), the row doesn't answer to the term: no
// glow while the pointer is on the word or the card (`term` class, see
// RowHover), no press on touch (main.tsx), and the click that closes the
// card doesn't also open the row's page.
export default function Term({ children, card }: { children: ReactNode; card: ReactNode }) {
	const [open, setOpen] = useState(false);
	const [place, setPlace] = useState({ x: 0, below: false, maxH: 0 });
	const wrapRef = useRef<HTMLSpanElement>(null);
	const cardRef = useRef<HTMLSpanElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const id = useId();

	// CSS places the card only against the word; it doesn't know where the
	// screen ends. So measure and keep it on screen: move it sideways at the
	// edges; put it above the word, or below when there is more room there;
	// if it is still too tall, cap its height and let it scroll. Measured
	// again on scroll and resize while open. (The sticky navbar is 4rem.)
	useLayoutEffect(() => {
		if (!open) return;
		const measure = () => {
			const card = cardRef.current;
			const wrap = wrapRef.current;
			if (!card || !wrap) return;
			const margin = 12;
			const gap = 10;
			// The screen, not window.innerWidth: on phones a card that sticks
			// out widens the page, innerWidth grows with it, and the card was
			// never moved back on screen (fixed 2026-12-10).
			const screenW = document.documentElement.clientWidth;
			const screenH = document.documentElement.clientHeight;
			const r = card.getBoundingClientRect();
			const w = wrap.getBoundingClientRect();
			setPlace((p) => {
				const left = r.left - p.x;
				const right = r.right - p.x;
				let x = 0;
				if (left < margin) x = margin - left;
				else if (right > screenW - margin) x = screenW - margin - right;
				const need = card.scrollHeight + 2;
				const above = w.top - gap - 64 - margin;
				const under = screenH - w.bottom - gap - margin;
				const below = need > above && under > above;
				const room = Math.floor(below ? under : above);
				const maxH = need > room ? room : 0;
				return x === p.x && below === p.below && maxH === p.maxH ? p : { x, below, maxH };
			});
		};
		measure();
		window.addEventListener("scroll", measure, { passive: true });
		window.addEventListener("resize", measure);
		return () => {
			window.removeEventListener("scroll", measure);
			window.removeEventListener("resize", measure);
		};
	}, [open]);

	// A press anywhere outside closes the card. If that press is inside the
	// same row, its click is dropped, so closing the card doesn't also open
	// the row's page; anywhere else (navbar, other rows) the click goes on.
	useEffect(() => {
		if (!open) return;
		const onDown = (e: PointerEvent) => {
			const wrap = wrapRef.current;
			const target = e.target as Node;
			if (!wrap || wrap.contains(target)) return;
			setOpen(false);
			const row = wrap.closest(".row-item");
			if (row?.contains(target)) {
				const drop = (c: MouseEvent) => {
					c.preventDefault();
					c.stopPropagation();
				};
				document.addEventListener("click", drop, { capture: true, once: true });
				// No click follows a press that turns into a scroll.
				setTimeout(() => document.removeEventListener("click", drop, { capture: true }), 800);
			}
		};
		document.addEventListener("pointerdown", onDown, true);
		return () => document.removeEventListener("pointerdown", onDown, true);
	}, [open]);

	return (
		<span
			ref={wrapRef}
			className='term relative'
			data-open={open || undefined}
			onKeyDown={(e) => {
				if (e.key === "Escape" && open) {
					setOpen(false);
					buttonRef.current?.focus();
				}
			}}
			onBlur={(e) => {
				// Keyboard: tabbing out of the word and its card closes it. Only a
				// tab stop counts: a click on the card's text moves focus to <main>
				// (tabindex -1), and that must not close it.
				const to = e.relatedTarget;
				if (to instanceof HTMLElement && to.tabIndex >= 0 && !e.currentTarget.contains(to)) setOpen(false);
			}}
		>
			<button
				ref={buttonRef}
				type='button'
				aria-expanded={open}
				aria-controls={id}
				onClick={() => setOpen((o) => !o)}
				className={`cursor-pointer underline decoration-dotted decoration-[1.5px] underline-offset-4 transition-colors hover:text-accent-700 hover:decoration-accent-600 dark:hover:text-accent-300 dark:hover:decoration-accent-400 ${
					open
						? "text-accent-700 decoration-accent-600 dark:text-accent-300 dark:decoration-accent-400"
						: "decoration-grey-400 dark:decoration-grey-500"
				}`}
			>
				{children}
			</button>
			<span
				ref={cardRef}
				id={id}
				style={{
					// The sideways shift is in `left`, not `translate`: Chromium keeps the
					// page as wide as the unshifted card when only translate changes, so on
					// phones the page could be dragged sideways (2026-12-10).
					left: `calc(50% + ${place.x}px)`,
					translate: "-50% 0",
					...(place.maxH ? { maxHeight: place.maxH, overflowY: "auto" } : {}),
				}}
				className={`absolute z-30 w-[min(23rem,calc(100vw-24px))] cursor-auto rounded-lg border border-grey-200 bg-white px-3.5 pt-2.5 pb-2 text-left text-[0.8125rem] leading-snug font-normal text-grey-700 shadow-lg shadow-black/10 dark:border-grey-700 dark:bg-grey-900 dark:text-grey-300 dark:shadow-none ${
					place.below ? "top-full mt-2.5" : "bottom-full mb-2.5"
				} ${open ? "block" : "hidden"}`}
			>
				<button
					type='button'
					aria-label='Close'
					onClick={() => {
						setOpen(false);
						buttonRef.current?.focus();
					}}
					className='float-right -mt-1 -mr-1.5 ml-2 cursor-pointer rounded p-1 text-grey-400 transition-colors hover:text-grey-900 focus-visible:outline-2 focus-visible:outline-accent-600 dark:text-grey-500 dark:hover:text-white dark:focus-visible:outline-accent-400'
				>
					<FiX
						aria-hidden
						className='size-4'
					/>
				</button>
				{card}
			</span>
		</span>
	);
}

// A fraction for formulas inside a card: top over bottom, with a rule between.
export function Frac({ top, bottom }: { top: ReactNode; bottom: ReactNode }) {
	return (
		<span className='inline-flex flex-col items-center align-middle leading-snug'>
			<span className='border-b border-current px-1 pb-px'>{top}</span>
			<span className='px-1 pt-px'>{bottom}</span>
		</span>
	);
}
