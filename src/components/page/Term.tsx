import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

// A term in running text with a card that explains it (picked 2026-12-07,
// look B, draft/mockups/term-tooltip.html). At rest: a dotted grey underline,
// quiet when glancing. The card opens on hover, keyboard focus or tap, stays
// open while the pointer or focus is inside it (so its links can be used),
// and closes on Esc. Built from spans only, so it can sit inside a <p>.
// Card texts: terms.tsx.
export default function Term({ children, card }: { children: ReactNode; card: ReactNode }) {
	const [hover, setHover] = useState(false);
	const [focus, setFocus] = useState(false);
	const [place, setPlace] = useState({ x: 0, below: false, maxH: 0 });
	const wrapRef = useRef<HTMLSpanElement>(null);
	const cardRef = useRef<HTMLSpanElement>(null);
	const id = useId();
	const open = hover || focus;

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
			const r = card.getBoundingClientRect();
			const w = wrap.getBoundingClientRect();
			setPlace((p) => {
				const left = r.left - p.x;
				const right = r.right - p.x;
				let x = 0;
				if (left < margin) x = margin - left;
				else if (right > window.innerWidth - margin) x = window.innerWidth - margin - right;
				const need = card.scrollHeight + 2;
				const above = w.top - gap - 64 - margin;
				const under = window.innerHeight - w.bottom - gap - margin;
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

	const leaveTimer = useRef<number | undefined>(undefined);
	useEffect(() => () => clearTimeout(leaveTimer.current), []);

	const close = () => {
		clearTimeout(leaveTimer.current);
		setHover(false);
		setFocus(false);
	};

	return (
		<span
			ref={wrapRef}
			className='relative'
			onMouseEnter={() => {
				clearTimeout(leaveTimer.current);
				setHover(true);
			}}
			onMouseLeave={() => {
				// A short delay, so the pointer can cross the gap into the card.
				leaveTimer.current = window.setTimeout(() => setHover(false), 200);
			}}
			onFocus={() => setFocus(true)}
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
			}}
			onKeyDown={(e) => {
				if (e.key === "Escape") close();
			}}
		>
			<button
				type='button'
				aria-expanded={open}
				aria-controls={id}
				className='cursor-help underline decoration-grey-400 decoration-dotted decoration-[1.5px] underline-offset-4 dark:decoration-grey-500'
			>
				{children}
			</button>
			<span
				ref={cardRef}
				id={id}
				style={{
					translate: `calc(-50% + ${place.x}px) 0`,
					...(place.maxH ? { maxHeight: place.maxH, overflowY: "auto" } : {}),
				}}
				className={`absolute left-1/2 z-30 w-[min(23.75rem,calc(100vw-24px))] cursor-auto rounded-lg border border-grey-200 bg-white px-4 pt-3.5 pb-3 text-left text-sm leading-normal font-normal text-grey-700 shadow-lg shadow-black/10 dark:border-grey-700 dark:bg-grey-900 dark:text-grey-300 dark:shadow-none ${
					place.below ? "top-full mt-2.5" : "bottom-full mb-2.5"
				} ${open ? "block" : "hidden"}`}
			>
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
