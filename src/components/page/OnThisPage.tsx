import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";

export type TocItem = { id: string; label: string; sub?: boolean };

// Space between the top of the screen and a section after a jump: the navbar
// (4rem) plus a little room.
const OFFSET = 88;

// "On this page" (picked 2026-12-03): the sections of the current page, in the
// right column on wide screens (xl, 1280px+). SiteLayout owns the column and
// passes it down as the Outlet context; this fills it. The current section has
// an accent row. Clicking jumps there with a smooth scroll (instant with
// reduced motion); the URL doesn't change. Phones and tablets: later.
export default function OnThisPage({ items }: { items: TocItem[] }) {
	const slot = useOutletContext<HTMLElement | null>();
	const [current, setCurrent] = useState(items[0]?.id);
	// While a click's smooth scroll runs, keep the clicked item lit instead of
	// lighting each section it passes.
	const jumping = useRef(false);

	useEffect(() => {
		let timer: number | undefined;
		const update = () => {
			if (jumping.current) {
				window.clearTimeout(timer);
				timer = window.setTimeout(() => (jumping.current = false), 150);
				return;
			}
			// The current section is the last one whose top has passed a reading
			// line. Normally the line sits just under the navbar. Over the last
			// screenful of scrolling it slides down to the bottom of the screen,
			// so sections near the end (which can never reach the top) still get
			// their turn, in order, instead of jumping to the last one.
			const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
			const span = Math.min(maxScroll, window.innerHeight - OFFSET);
			const left = maxScroll - window.scrollY;
			const t = span > 0 ? Math.min(1, Math.max(0, 1 - left / span)) : 0;
			const line = OFFSET + t * (window.innerHeight - OFFSET);
			let id = items[0]?.id;
			for (const item of items) {
				const el = document.getElementById(item.id);
				if (el && el.getBoundingClientRect().top <= line + 1) id = item.id;
			}
			setCurrent(id);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			window.clearTimeout(timer);
		};
	}, [items]);

	const jump = (id: string) => {
		const el = document.getElementById(id);
		if (!el) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const top = el.getBoundingClientRect().top + window.scrollY - OFFSET;
		jumping.current = !reduce;
		setCurrent(id);
		window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
	};

	if (!slot || items.length === 0) return null;
	return createPortal(
		<nav aria-label='On this page'>
			<p className='mb-3 px-2 text-sm font-medium text-grey-900 dark:text-white'>On this page</p>
			<ul className='space-y-0.5 text-sm'>
				{items.map((item) => {
					const active = item.id === current;
					return (
						<li key={item.id}>
							<a
								href={`#${item.id}`}
								aria-current={active ? "location" : undefined}
								onClick={(event) => {
									event.preventDefault();
									jump(item.id);
								}}
								className={`block rounded-md py-1 ${item.sub ? "pr-2 pl-5" : "px-2"} ${
									active
										? "bg-accent-100 text-accent-800 dark:bg-accent-950 dark:text-accent-300"
										: "text-grey-500 hover:text-grey-900 dark:text-grey-400 dark:hover:text-white"
								}`}
							>
								{item.label}
							</a>
						</li>
					);
				})}
			</ul>
		</nav>,
		slot
	);
}
