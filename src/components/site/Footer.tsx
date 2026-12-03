import { contactLinks } from "./links";

// Footer: a full-width band at the very bottom of every page, under both the
// sidebar and the page, with its own background so it reads as the end of the
// site. Centred: contact links as icons only, then name and year.
// CV is in the Navbar. "Site source" link removed (2026-12-03); its address
// stays in ./links (siteSourceHref).
export default function Footer() {
	return (
		<footer className='bg-slate-100 text-sm text-slate-600 dark:bg-slate-950 dark:text-slate-400'>
			<div className='mx-auto flex max-w-5xl flex-col items-center gap-y-3 px-6 py-8'>
				<ul className='flex items-center gap-x-5'>
					{contactLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								aria-label={link.label}
								title={link.label}
								className='hover:text-emerald-700 dark:hover:text-emerald-400'
							>
								<link.icon
									className='h-4 w-4'
									aria-hidden='true'
								/>
							</a>
						</li>
					))}
				</ul>
				<p>© {new Date().getFullYear()} Abesh Ahsan</p>
			</div>
		</footer>
	);
}
