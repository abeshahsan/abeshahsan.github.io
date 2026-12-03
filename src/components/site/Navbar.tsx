import { Link, useLocation } from "react-router-dom";
import pages from "../../data/pages.json";
import { useTheme } from "../../hooks/useTheme";
import { isActive } from "./isActive";
import { cvHref } from "./links";

// Top bar on every page: quick links to the main pages (those with
// "navbar": true in src/data/pages.json), and CV and
// light/dark on the right. The Sidebar is the main navigation.
// Phones: Menu button and name on the left instead of the quick links; the
// Menu opens the sidebar content as a panel (see SiteLayout).

type Props = { menuOpen: boolean; onToggleMenu: () => void };

export default function Navbar({ menuOpen, onToggleMenu }: Props) {
	const { pathname } = useLocation();
	const { theme, toggleTheme } = useTheme();

	return (
		<header className='sticky top-0 z-10 bg-white dark:bg-slate-900'>
			{/* Same columns as the page below: empty cell over the card. */}
			<div className='mx-auto flex h-16 max-w-5xl items-center gap-x-6 px-6 md:grid md:grid-cols-[13rem_1fr_auto] md:gap-x-16'>
				<span
					className='hidden md:block'
					aria-hidden='true'
				/>
				<div className='flex items-center gap-x-5 text-sm md:hidden'>
					<button
						type='button'
						onClick={onToggleMenu}
						aria-expanded={menuOpen}
						aria-controls='site-menu'
						className='font-medium text-slate-900 dark:text-white'
					>
						{menuOpen ? "Close" : "Menu"}
					</button>
					<Link
						to='/'
						className='font-semibold text-slate-900 dark:text-white'
					>
						Abesh Ahsan
					</Link>
				</div>
				<nav
					aria-label='Main pages'
					className='hidden md:block'
				>
					<ul className='flex flex-wrap gap-x-6 gap-y-2 text-sm'>
						{pages.sections
							.filter((section) => "navbar" in section)
							.map((section) => {
								const active = isActive(section, pathname);
								return (
									<li key={section.path}>
										<Link
											to={section.path}
											aria-current={active ? "page" : undefined}
											className={
												active
													? "text-slate-900 underline decoration-emerald-600 decoration-2 underline-offset-8 dark:text-white dark:decoration-emerald-400"
													: "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
											}
										>
											{section.title}
										</Link>
									</li>
								);
							})}
					</ul>
				</nav>
				<div className='ml-auto flex items-center gap-x-6 text-sm'>
					<a
						href={cvHref}
						className='font-medium text-emerald-700 hover:underline dark:text-emerald-400'
					>
						CV
					</a>
					<button
						type='button'
						onClick={toggleTheme}
						className='text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
					>
						{theme === "light" ? "Dark" : "Light"}
					</button>
				</div>
			</div>
		</header>
	);
}
