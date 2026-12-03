import { cvHref, contactLinks, siteSourceHref } from "./links";

// Footer on every page: name and year on the left; contact links, CV and
// the site's source code on the right. Same columns as the page above, so it
// lines up with the page text. Space separates it from the page, no line.
export default function Footer() {
	const links = [...contactLinks, { label: "CV", href: cvHref }, { label: "Site source", href: siteSourceHref }];

	return (
		<footer className='mx-auto max-w-5xl px-6 pb-10 md:grid md:grid-cols-[13rem_1fr] md:gap-x-16'>
			<span
				className='hidden md:block'
				aria-hidden='true'
			/>
			<div className='flex max-w-2xl flex-wrap justify-between gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400'>
				<p>© {new Date().getFullYear()} Abesh Ahsan</p>
				<ul className='flex flex-wrap gap-x-5 gap-y-2'>
					{links.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className='hover:text-emerald-600 dark:hover:text-emerald-400'
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</footer>
	);
}
