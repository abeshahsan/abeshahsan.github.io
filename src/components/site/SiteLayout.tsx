import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router-dom";
import PageError from "../../pages/PageError";
import { backPath, rememberBackPath } from "./backPath";
import ErrorBoundary from "./ErrorBoundary";
import Footer from "./Footer";
import { isActive, pageList } from "./isActive";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";


// Shared frame for every page, top to bottom:
//   Navbar: h-16 (4rem), stays in place. Every page, lined up with the page.
//   Sidebar (left): the overview of me; and the page (right). The sidebar
//     stays in place under the navbar while the page scrolls; it scrolls on
//     its own if taller than the screen.
// Wide screens (xl, 1280px+): a wider frame, still two columns.
//   Footer: full width, its own background, at the very bottom. On short
//     pages the middle part grows so the footer still sits at the bottom of
//     the screen.
// Below lg (1024px; phones and tablets): no sidebar column; Home shows the
// overview as a card. Tablets (md, 768px+) have the page links in the navbar.
// Phones (below md): the navbar's Menu button opens a panel over the page:
// the page list, then the overview (F1, H2). Following any link closes it.
export default function SiteLayout() {
	const [menuOpen, setMenuOpen] = useState(false);
	const { pathname, hash, key } = useLocation();
	const navigationType = useNavigationType();
	const lastEntry = useRef<{ key: string; path: string } | null>(null);
	// Wide screens: the Projects list may use the page's full width; text pages
	// keep 44rem lines. With or without the end slash: a direct visit or a
	// refresh comes in as /projects/ (GitHub Pages), a click as /projects.
	const widePage = pathname.replace(/\/+$/, "") === "/projects";
	// The fade-in plays on a page change, not on the first page: that one
	// comes built as HTML and should show at once, not fade in again.
	const [firstPath, setFirstPath] = useState<string | null>(pathname);
	if (firstPath !== null && pathname !== firstPath) setFirstPath(null);

	// A new page starts at the top (or at its #section, if the link has one).
	// Back/forward ("POP", also the first load) is left to the browser, which
	// puts the visitor back where they were. Found by test B3 (2026-12-03).
	useLayoutEffect(() => {
		if (navigationType === "POP") return;
		const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
		if (target) target.scrollIntoView();
		else window.scrollTo(0, 0);
	}, [pathname, hash, navigationType]);

	// Write down the page one step back from each history entry (backPath.ts),
	// for the Back link and the trail on sub-pages (2026-12-08). A new entry
	// (link click) comes after the page we were on; a replaced entry keeps the
	// one before the entry it replaced. Back/forward and refresh add nothing.
	useEffect(() => {
		const previous = lastEntry.current;
		if (previous && previous.key !== key) {
			if (navigationType === "PUSH") rememberBackPath(key, previous.path);
			else if (navigationType === "REPLACE") rememberBackPath(key, backPath(previous.key));
		}
		lastEntry.current = { key, path: pathname };
	}, [key, pathname, navigationType]);

	// Escape closes the phone menu; focus goes back to the Menu button
	// (fix-plan step 4).
	useEffect(() => {
		if (!menuOpen) return undefined;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			setMenuOpen(false);
			document.querySelector<HTMLElement>("button[aria-controls='site-menu']")?.focus();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [menuOpen]);

	// The page behind the open phone menu doesn't scroll (2026-12-11, navigation
	// notes): scrolling in the menu used to move the page under it. If the
	// window grows past the phone size (768px) with the menu open, the menu is
	// gone (md:hidden), so it closes and the page scrolls again.
	useEffect(() => {
		if (!menuOpen) return undefined;
		const root = document.documentElement;
		root.style.overflow = "hidden";
		const wide = window.matchMedia("(min-width: 48rem)");
		const onWide = () => {
			if (wide.matches) setMenuOpen(false);
		};
		onWide();
		wide.addEventListener("change", onWide);
		return () => {
			root.style.overflow = "";
			wide.removeEventListener("change", onWide);
		};
	}, [menuOpen]);

	return (
		<div className='group/site flex min-h-screen flex-col bg-paper text-grey-800 dark:bg-night dark:text-grey-200'>
			{/* Skip link (fix-plan step 5, label picked 2026-12-03): the first Tab
			    stop on every page, hidden until focused; jumps past the navbar and
			    sidebar to the page itself. Shows in the navbar row, over the
			    monogram (same columns as the navbar); the monogram and name hide
			    while it has focus (Navbar HomeMark), so nothing peeks out. */}
			<div className='pointer-events-none fixed inset-x-0 top-0 z-20'>
				<div className='mx-auto flex h-16 max-w-5xl items-center px-6 xl:max-w-[72rem] xl:px-8'>
					<a
						href='#content'
						data-skip
						// Move focus without adding #content to the address.
						onClick={(event) => {
							event.preventDefault();
							document.getElementById("content")?.focus();
						}}
						className='pointer-events-auto -translate-y-20 rounded-md bg-accent-700 px-3 py-2 text-sm font-medium text-white focus:translate-y-0 dark:bg-accent-400 dark:text-night'
					>
						Skip to content
					</a>
				</div>
			</div>
			<Navbar
				menuOpen={menuOpen}
				onToggleMenu={() => setMenuOpen((open) => !open)}
			/>
			{/* T3: always in the page, so it can fade and slide (200 ms) both when
			    opening and closing. Closed: invisible and inert (no focus, no
			    clicks, hidden from screen readers). */}
			<div
				id='site-menu'
				inert={!menuOpen}
				className={`fixed inset-x-0 top-16 bottom-0 z-10 overflow-y-auto overscroll-contain bg-paper px-6 transition-[opacity,translate,visibility] duration-200 ease-out md:hidden dark:bg-night ${
					menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
				}`}
				onClick={(event) => {
					if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
				}}
			>
				<nav
					aria-label='Pages'
					className='pt-2'
				>
					<ul className='text-lg'>
						{pageList.map((section) => {
							const active = isActive(section, pathname);
							return (
								<li key={section.path}>
									<Link
										to={section.path}
										aria-current={active ? "page" : undefined}
										className={
											active
												? "block py-2 text-grey-900 underline decoration-accent-600 decoration-2 underline-offset-4 dark:text-white dark:decoration-accent-400"
												: "block py-2 text-grey-500 hover:text-grey-900 dark:text-grey-400 dark:hover:text-white"
										}
									>
										{section.title}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
				<div className='mt-10'>
					<Sidebar variant='menu' />
				</div>
			</div>
			{/* Two columns, the frame centred on the screen (2026-12-08, preview;
			    GitHub's profile page as the example): no "On this page" column,
			    the pages are short lists. Wide screens (xl): 72rem frame, sidebar
			    15rem, page 48rem; text pages keep 44rem lines, the Projects list
			    uses the full 48rem. */}
			<div className='mx-auto w-full max-w-5xl flex-1 px-6 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-x-16 xl:max-w-[72rem] xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-x-20 xl:px-8'>
				<Sidebar />
				{/* id + tabIndex: the skip link's target; focus lands here, so the
				    next Tab is the first link in the page. scroll-mt: clear of the
				    navbar. No focus ring on the page area itself. */}
				<main
					id='content'
					tabIndex={-1}
					className={`w-full max-w-[44rem] scroll-mt-16 pt-6 pb-20 outline-none ${
						widePage ? "xl:max-w-none" : ""
					}`}
				>
					{/* key: a new wrapper on each page, so the fade-in plays again
					    and a page that failed (ErrorBoundary) doesn't stay failed. */}
					<div
						key={pathname}
						className={firstPath === null ? "animate-page-in" : undefined}
					>
						<ErrorBoundary fallback={<PageError />}>
							{/* No "On this page" column any more (2026-12-08); the
							    component stays (OnThisPage.tsx, switched off). */}
							<Outlet context={null} />
						</ErrorBoundary>
					</div>
				</main>
			</div>
			<Footer />
		</div>
	);
}
