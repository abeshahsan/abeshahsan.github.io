import { useEffect, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { FiFileText, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { isActive, pageList } from "./isActive";
import { pill, tapArea } from "../page/styles";
import { cvHref } from "./links";

// Top bar on every page: the main navigation. Every page (src/data/pages.json)
// in a row, lined up with the page column; CV and light/dark on the right.
// The Sidebar holds the overview of me, not pages (picked 2026-12-03, E2).
// Tablets (md, 768px, to lg): same row with tighter spacing, no sidebar
// column under it (option c, 2026-12-03). Phones (below md): the row doesn't
// fit: Menu button, monogram and name on the left instead; the Menu opens the page list
// and the overview (see SiteLayout).

// Monogram with the name beside it, one link home (D4, picked 2026-12-03;
// the name added 2026-12-11, you: "it will my name beside the monogram").
// The mark itself is a placeholder until the logo is redesigned.
// tapArea: 44 px to tap (2026-12-11).
const monogram =
	"inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-700 text-xs font-semibold tracking-wide text-white dark:bg-accent-400 dark:text-night";

function HomeMark() {
	return (
		<Link
			to='/'
			// Hidden while the skip link (SiteLayout) shows over it.
			className={`${tapArea} inline-flex items-center gap-2.5 text-sm font-semibold whitespace-nowrap text-grey-900 group-has-[[data-skip]:focus]/site:invisible dark:text-white`}
		>
			<span
				aria-hidden='true'
				className={monogram}
			>
				AA
			</span>
			{/* Below 360px (iPhone SE 1st gen) the row doesn't fit: mark only;
			    the name stays for screen readers (it names the link). */}
			<span className='sr-only min-[360px]:not-sr-only'>Abesh Ahsan</span>
		</Link>
	);
}

// Theme switch with a circle reveal: the new theme spreads from the button
// over the page (View Transitions API, ~450 ms). Without the API, or with
// reduced motion, it switches at once.
function switchTheme(button: HTMLElement, current: string, toggle: () => void) {
	const root = document.documentElement;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (!document.startViewTransition || reduce) {
		toggle();
		return;
	}
	const next = current === "light" ? "dark" : "light";
	const box = button.getBoundingClientRect();
	const x = box.left + box.width / 2;
	const y = box.top + box.height / 2;
	const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
	root.classList.add("theme-switching");
	const transition = document.startViewTransition(() => {
		// Set the class right away (ThemeProvider does it again after render).
		root.classList.toggle("dark", next === "dark");
		root.style.colorScheme = next;
		flushSync(toggle);
	});
	transition.ready.then(() => {
		root.animate(
			{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
			{ duration: 450, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
		);
	});
	transition.finished.finally(() => root.classList.remove("theme-switching"));
}

type Props = { menuOpen: boolean; onToggleMenu: () => void };

const noChange = () => () => {};

export default function Navbar({ menuOpen, onToggleMenu }: Props) {
	const { pathname } = useLocation();
	const { theme, toggleTheme } = useTheme();
	// The pages are built as HTML ahead (scripts/write-route-pages.js), without
	// knowing the visitor's theme. Until the app takes over that HTML, the label
	// says what the built page says; the icon is picked by CSS (html.dark, set
	// by index.html before anything shows), so it is right from the start.
	const started = useSyncExternalStore(noChange, () => true, () => false);
	const nextLabel = started && theme === "dark" ? "Light theme" : "Dark theme";

	// T4: a thin line under the bar once the page is scrolled, so the bar
	// separates from the text sliding under it. None at the top of the page.
	const [scrolled, setScrolled] = useState(false);
	// T5: true after the first click, so the icon turns only when swapped,
	// not on page load.
	const [swapped, setSwapped] = useState(false);
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 0);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 z-10 border-b bg-paper transition-colors duration-200 dark:bg-night ${
				scrolled ? "border-grey-200 dark:border-grey-800" : "border-transparent"
			}`}
		>
			{/* Same columns as the page below: empty cell over the sidebar. */}
			<div className='mx-auto flex h-16 max-w-5xl items-center gap-x-6 px-6 lg:grid lg:grid-cols-[13rem_1fr_auto] lg:gap-x-16 xl:max-w-[72rem] xl:grid-cols-[15rem_minmax(0,1fr)_auto] xl:gap-x-20 xl:px-8'>
				<span className='hidden md:block'>
					{/* Monogram and name over the sidebar column, link home. */}
					<HomeMark />
				</span>
				<div className='flex items-center gap-x-5 text-sm md:hidden'>
					<button
						type='button'
						onClick={onToggleMenu}
						aria-expanded={menuOpen}
						aria-controls='site-menu'
						// Icon only (your pick, 2026-12-03); the name is for screen readers.
						aria-label='Menu'
						title={menuOpen ? "Close menu" : "Menu"}
						className={`${tapArea} -m-1 flex items-center p-1 text-grey-900 dark:text-white`}
					>
						{menuOpen ? (
							<FiX
								className='h-5 w-5'
								aria-hidden='true'
							/>
						) : (
							<FiMenu
								className='h-5 w-5'
								aria-hidden='true'
							/>
						)}
					</button>
					<HomeMark />
				</div>
				<nav
					aria-label='Pages'
					// From lg: starts at the page's left edge (same columns as
					// SiteLayout's frame), so the links line up with the page.
					className='hidden md:block'
				>
					<ul className='flex gap-x-4 text-sm lg:gap-x-6'>
						{pageList.map((section) => {
							const active = isActive(section, pathname);
							return (
								<li key={section.path}>
									<Link
										to={section.path}
										aria-current={active ? "page" : undefined}
										className={
											active
												? "text-grey-900 underline decoration-accent-600 decoration-2 underline-offset-8 dark:text-white dark:decoration-accent-400"
												: // T2: a faint grey underline fades in on hover, same place as the current page's.
													"text-grey-500 underline decoration-transparent decoration-2 underline-offset-8 hover:text-grey-900 hover:decoration-grey-300 dark:text-grey-400 dark:hover:text-white dark:hover:decoration-grey-600"
										}
									>
										{section.title}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
				<div className='ml-auto flex items-center gap-x-4 text-sm lg:gap-x-6 xl:justify-end'>
					{/* CV as a pill with a document icon, like the project links. */}
					<a
						href={cvHref}
						className={`${pill} ${tapArea} gap-1.5`}
					>
						<FiFileText
							className='h-3.5 w-3.5'
							aria-hidden='true'
						/>
						CV
					</a>
					{/* Theme switch: shows the theme it switches to (moon in light,
					    sun in dark). Name on hover and for screen readers. */}
					<button
						type='button'
						onClick={(event) => {
							setSwapped(true);
							switchTheme(event.currentTarget, theme, toggleTheme);
						}}
						aria-label={nextLabel}
						title={nextLabel}
						className={`${tapArea} -m-2 p-2 text-grey-500 hover:text-grey-900 dark:text-grey-400 dark:hover:text-white`}
					>
						{/* key: a new icon on each swap, so the turn-in plays again (T5). */}
						<span
							key={theme}
							className={swapped ? "block animate-icon-in" : "block"}
						>
							<FiMoon
								className='block h-5 w-5 dark:hidden'
								aria-hidden='true'
							/>
							<FiSun
								className='hidden h-5 w-5 dark:block'
								aria-hidden='true'
							/>
						</span>
					</button>
				</div>
			</div>
		</header>
	);
}
