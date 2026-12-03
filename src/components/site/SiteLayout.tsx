import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import { isActive, pageList } from "./isActive";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

// Shared frame for every page, top to bottom:
//   Navbar: h-16 (4rem), stays in place. Every page, lined up with the page.
//   Sidebar (left): the overview of me; and the page (right). The sidebar
//     stays in place under the navbar while the page scrolls; it scrolls on
//     its own if taller than the screen.
//   Footer: full width, its own background, at the very bottom. On short
//     pages the middle part grows so the footer still sits at the bottom of
//     the screen.
// Below lg (1024px; phones and tablets): no sidebar column. The navbar's Menu
// button opens a panel over the page: the page list, then the overview (F1,
// H2). Following any link in it closes it.
export default function SiteLayout() {
	const [menuOpen, setMenuOpen] = useState(false);
	const { pathname } = useLocation();

	return (
		<div className='flex min-h-screen flex-col bg-paper text-grey-800 dark:bg-night dark:text-grey-200'>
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
				className={`fixed inset-x-0 top-16 bottom-0 z-10 overflow-y-auto bg-paper px-6 transition-[opacity,translate,visibility] duration-200 ease-out lg:hidden dark:bg-night ${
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
					<ul className='space-y-3 text-lg'>
						{pageList.map((section) => {
							const active = isActive(section, pathname);
							return (
								<li key={section.path}>
									<Link
										to={section.path}
										aria-current={active ? "page" : undefined}
										className={
											active
												? "font-medium text-accent-700 dark:text-accent-400"
												: "text-grey-700 hover:text-grey-900 dark:text-grey-300 dark:hover:text-white"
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
					<Sidebar inMenu />
				</div>
			</div>
			<div className='mx-auto w-full max-w-5xl flex-1 px-6 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-x-16'>
				<Sidebar />
				<main className='max-w-2xl pt-6 pb-20'>
					<Outlet />
				</main>
			</div>
			<Footer />
		</div>
	);
}
