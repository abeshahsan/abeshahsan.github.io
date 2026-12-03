import { Link, useLocation } from "react-router-dom";
import pages from "../../data/pages.json";
import { isActive } from "./isActive";
import { contactLinks } from "./links";

// Sidebar: the main navigation. Profile card on top (photo, name, title),
// then every page, then the contact links (icon + profile name).
// Page list comes from src/data/pages.json ("sections"). The Navbar holds
// quick links to a few of them, and the CV.
// Wide screens: a column left of the page. Phones: hidden; the same content
// opens as a full panel from the Menu button (inMenu).

const linkClass = "hover:text-emerald-600 dark:hover:text-emerald-400";

export default function Sidebar({ inMenu = false }: { inMenu?: boolean }) {
	const { pathname } = useLocation();

	return (
		// Column: stays in place under the navbar (h-16); never taller than the
		// screen, scrolls on its own if its content is.
		<aside
			className={
				inMenu
					? "pt-2 pb-10"
					: "hidden pt-6 md:sticky md:top-16 md:block md:max-h-[calc(100vh-4rem)] md:self-start md:overflow-y-auto md:pb-6"
			}
		>
			<img
				src='/photo.webp'
				alt='Abesh Ahsan'
				className='h-24 w-24 rounded-full object-cover'
			/>
			<Link
				to='/'
				className='mt-4 block text-lg font-semibold text-slate-900 dark:text-white'
			>
				Abesh Ahsan
			</Link>
			<p className='mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400'>
				Software Engineer, AI team{" "}
				<span className='whitespace-nowrap'>
					@{" "}
					<a
						href='https://www.hawarit.com/'
						className='text-emerald-700 hover:underline dark:text-emerald-400'
					>
						HawarIT
					</a>
				</span>
			</p>

			<nav
				aria-label='Pages'
				className='mt-8'
			>
				<ul className='space-y-1.5'>
					{pages.sections.map((section) => {
						const active = isActive(section, pathname);
						return (
							<li key={section.path}>
								<Link
									to={section.path}
									aria-current={active ? "page" : undefined}
									className={
										active
											? "font-medium text-emerald-700 dark:text-emerald-400"
											: "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
									}
								>
									{section.title}
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			<ul className='mt-8 space-y-2 text-sm text-slate-600 dark:text-slate-400'>
				{contactLinks.map((link) => (
					<li key={link.href}>
						<a
							href={link.href}
							className={`flex items-center gap-2.5 ${linkClass}`}
						>
							<link.icon
								className='h-4 w-4 shrink-0'
								aria-label={link.label}
								role='img'
							/>
							<span className='truncate'>{link.name}</span>
						</a>
					</li>
				))}
			</ul>
		</aside>
	);
}
