import { contactLinks, siteSourceHref } from "./links";

// Footer on every page, one line: name and year on the left; contact links
// as icons only, then the site's source code, on the right. CV is in the
// Navbar. Same columns as the page above, so it lines up with the page text.
// Space separates it from the page, no line.
export default function Footer() {
	const linkClass = "hover:text-emerald-600 dark:hover:text-emerald-400";

	return (
		<footer className='mx-auto w-full max-w-5xl px-6 pb-10 md:grid md:grid-cols-[13rem_1fr] md:gap-x-16'>
			<span
				className='hidden md:block'
				aria-hidden='true'
			/>
			<div className='flex max-w-2xl flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400'>
				<p>© {new Date().getFullYear()} Abesh Ahsan</p>
				<div className='flex items-center gap-x-6'>
					<ul className='flex items-center gap-x-4'>
						{contactLinks.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									aria-label={link.label}
									title={link.label}
									className={linkClass}
								>
									<link.icon
										className='h-4 w-4'
										aria-hidden='true'
									/>
								</a>
							</li>
						))}
					</ul>
					<a
						href={siteSourceHref}
						className={linkClass}
					>
						Site source
					</a>
				</div>
			</div>
		</footer>
	);
}
