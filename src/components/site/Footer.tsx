import { contactLinks } from "./links";

// Footer: a full-width band at the very bottom of every page, under both the
// sidebar and the page, with its own background so it reads as the end of the
// site. Centred: contact links as icons only, then name and year.
// CV is in the Navbar. "Site source" link removed (2026-12-03); its address
// stays in ./links (siteSourceHref).
export default function Footer() {
	return (
		<footer className='bg-grey-100 text-sm text-grey-600 dark:bg-night-deep dark:text-grey-400'>
			<div className='mx-auto flex max-w-5xl flex-col xl:max-w-[78rem] items-center gap-y-2 px-6 py-4'>
				<ul className='flex items-center gap-x-5'>
					{contactLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								aria-label={link.label}
								title={link.label}
								className='hover:text-accent-700 dark:hover:text-accent-400'
							>
								<link.icon
									className='h-4 w-4'
									aria-hidden='true'
								/>
							</a>
						</li>
					))}
				</ul>
				<p className='text-xs'>© {new Date().getFullYear()} Abesh Ahsan</p>
			</div>
		</footer>
	);
}
