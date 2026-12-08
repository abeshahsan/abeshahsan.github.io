import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronDown } from "react-icons/fi";
import { useOutletContext } from "react-router-dom";

export type TocItem = { id: string; label: string; sub?: boolean };

const SHOWN = false;
const NAVBAR = 64;
const wide = () => window.matchMedia("(min-width: 1280px)").matches;
// Space between the top of the screen and a section after a jump: the navbar
// (4rem) plus a little room; below xl also the bar (2.75rem).
const offset = () => (wide() ? 88 : 132);

// "On this page" (picked 2026-12-03): the sections of the current page.
// Wide screens (xl, 1280px+): in the right column. SiteLayout owns the column
// and passes it down as the Outlet context; this fills it. The current section
// has an accent row; the row slides from item to item (200 ms).
// Below xl, "heading becomes the bar" (picked 2026-12-03): once the page
// heading scrolls away, a slim bar under the navbar shows "Page › Section".
// Tapping it drops the section list down over the dimmed page; picking one,
// tapping outside or Escape closes it. Gone again at the top of the page.
// Clicking a section jumps there with a smooth scroll (instant with reduced
// motion); the URL doesn't change.
export default function OnThisPage({ page, items }: { page: string; items: TocItem[] }) {
	const slot = useOutletContext<HTMLElement | null>();
	const [current, setCurrent] = useState(items[0]?.id);
	// Below xl: the bar is shown (heading scrolled away), and its list is open.
	const [barShown, setBarShown] = useState(false);
	const [listOpen, setListOpen] = useState(false);
	const open = barShown && listOpen;
	const barButton = useRef<HTMLButtonElement>(null);
	// While a click's smooth scroll runs, keep the clicked item lit instead of
	// lighting each section it passes.
	const jumping = useRef(false);
	// The sliding accent row: one element behind the list, moved to the current
	// item. No slide the first time it is placed.
	const list = useRef<HTMLUListElement>(null);
	const marker = useRef<HTMLSpanElement>(null);
	const placed = useRef(false);

	useLayoutEffect(() => {
		const ul = list.current;
		const mark = marker.current;
		if (!ul || !mark) return;
		const place = () => {
			const li = ul.querySelector<HTMLElement>("[aria-current]")?.parentElement;
			if (!li) return;
			mark.style.transform = `translateY(${li.offsetTop}px)`;
			mark.style.height = `${li.offsetHeight}px`;
			mark.style.opacity = "1";
			if (!placed.current) {
				placed.current = true;
				requestAnimationFrame(() => mark.classList.add("transition-[transform,height]"));
			}
		};
		place();
		// Labels can rewrap (font load, resize): place it again.
		const observer = new ResizeObserver(place);
		observer.observe(ul);
		return () => observer.disconnect();
	}, [current, slot]);

	useEffect(() => {
		let timer: number | undefined;
		const update = () => {
			const heading = document.querySelector("main h1");
			setBarShown(!wide() && !!heading && heading.getBoundingClientRect().bottom < NAVBAR);
			if (jumping.current) {
				window.clearTimeout(timer);
				timer = window.setTimeout(() => (jumping.current = false), 150);
				return;
			}
			// Each section becomes current at the scroll position where its top
			// reaches the spot under the navbar (where a jump puts it). Sections
			// near the end can't scroll that far: they share the scrolling that is
			// left, evenly and in order, the last one at the very bottom. (Before
			// 2026-12-03 a sliding line lit them as soon as they came into view at
			// the bottom of the screen: too early.)
			const y = window.scrollY;
			const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
			const points = items.map((item) => {
				const el = document.getElementById(item.id);
				return el ? el.getBoundingClientRect().top + y - offset() : Infinity;
			});
			const first = points.findIndex((point) => point > maxScroll);
			if (first !== -1 && maxScroll > 0) {
				const start = first > 0 ? Math.min(maxScroll, Math.max(0, points[first - 1])) : 0;
				const count = points.length - first;
				for (let i = first; i < points.length; i++) {
					points[i] = start + ((maxScroll - start) * (i - first + 1)) / count;
				}
			}
			let id = items[0]?.id;
			items.forEach((item, i) => {
				if (points[i] <= y + 1) id = item.id;
			});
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

	// Escape closes the bar's list; focus goes back to the bar.
	useEffect(() => {
		if (!open) return undefined;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			setListOpen(false);
			barButton.current?.focus();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const jump = (id: string) => {
		const el = document.getElementById(id);
		if (!el) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const top = el.getBoundingClientRect().top + window.scrollY - offset();
		jumping.current = !reduce;
		setCurrent(id);
		window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
	};

	// Switched off (2026-12-08): the pages are short lists, so they need no
	// section list; the frame has two columns now (SiteLayout). Kept here in
	// case a long page needs it again: set SHOWN to true and give SiteLayout
	// its third column back.
	if (!SHOWN || items.length === 0) return null;
	const currentLabel = items.find((item) => item.id === current)?.label;

	// Below xl: the bar. Fixed under the navbar; from lg it covers only the
	// page column, so the sidebar stays in view. Under the phone menu (z-10).
	const bar = (
		<>
			{open && (
				<div
					aria-hidden='true'
					onClick={() => setListOpen(false)}
					className='fixed inset-x-0 top-16 bottom-0 z-[5] bg-black/25 xl:hidden'
				/>
			)}
			<div
				inert={!barShown}
				className={`pointer-events-none fixed inset-x-0 top-16 z-[5] transition-[opacity,translate,visibility] duration-200 ease-out xl:hidden ${
					barShown ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
				}`}
			>
				<div className='mx-auto max-w-5xl px-6 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-x-16'>
					<div className='pointer-events-auto relative -mx-6 border-b border-grey-200 bg-paper px-6 lg:col-start-2 lg:-mx-2 lg:max-w-[45rem] lg:px-2 dark:border-grey-800 dark:bg-night'>
						<button
							ref={barButton}
							type='button'
							onClick={() => setListOpen((was) => !was)}
							aria-expanded={open}
							aria-controls='on-this-page-list'
							className='flex h-11 w-full items-center gap-1.5 text-left text-sm'
						>
							<span className='sr-only'>On this page: </span>
							<span className='shrink-0 text-grey-500 dark:text-grey-400'>{page}</span>
							<span
								aria-hidden='true'
								className='text-grey-400 dark:text-grey-500'
							>
								›
							</span>
							<span className='truncate font-medium text-grey-900 dark:text-white'>{currentLabel}</span>
							<FiChevronDown
								aria-hidden='true'
								className={`ml-auto h-4 w-4 shrink-0 text-grey-500 transition-transform duration-200 dark:text-grey-400 ${
									open ? "rotate-180" : ""
								}`}
							/>
						</button>
						<nav
							id='on-this-page-list'
							aria-label='On this page'
							inert={!open}
							className={`absolute inset-x-0 top-full max-h-[calc(100vh-6.75rem)] overflow-y-auto border-b border-grey-200 bg-paper px-4 pt-1.5 pb-3 shadow-lg shadow-black/5 transition-[opacity,visibility] duration-150 ease-out lg:px-0 dark:border-grey-800 dark:bg-night ${
								open ? "visible opacity-100" : "invisible opacity-0"
							}`}
						>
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
													setListOpen(false);
													barButton.current?.focus({ preventScroll: true });
													jump(item.id);
												}}
												className={`block rounded-md py-1.5 ${item.sub ? "pr-2 pl-6" : "px-2"} ${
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
						</nav>
					</div>
				</div>
			</div>
		</>
	);

	if (!slot) return bar;
	const column = createPortal(
		<nav aria-label='On this page'>
			<p className='mb-3 px-2 text-sm font-medium text-grey-900 dark:text-white'>On this page</p>
			<ul
				ref={list}
				className='relative space-y-0.5 text-sm'
			>
				<span
					ref={marker}
					aria-hidden='true'
					className='absolute inset-x-0 top-0 rounded-md bg-accent-100 opacity-0 duration-200 ease-out dark:bg-accent-950'
				/>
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
								className={`relative block rounded-md py-1 ${item.sub ? "pr-2 pl-5" : "px-2"} ${
									active
										? "text-accent-800 dark:text-accent-300"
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
	return (
		<>
			{bar}
			{column}
		</>
	);
}
