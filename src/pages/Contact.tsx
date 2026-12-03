import PageHeading from "../components/page/PageHeading";
import { contactLinks } from "../components/site/links";

// Contact page: email first, then the other profiles. No form (GitHub Pages
// has no server). Links: src/components/site/links.ts.
export default function Contact() {
	const ordered = [
		...contactLinks.filter((link) => link.label === "Email"),
		...contactLinks.filter((link) => link.label !== "Email"),
	];

	return (
		<>
			<PageHeading title='Contact' />
			<ul className='mt-8 space-y-4'>
				{ordered.map((link) => (
					<li key={link.href}>
						<a
							href={link.href}
							className='group flex items-center gap-3'
						>
							<link.icon
								className='h-4 w-4 shrink-0 text-slate-500 group-hover:text-emerald-600 dark:text-slate-400 dark:group-hover:text-emerald-400'
								aria-hidden='true'
							/>
							<span className='w-24 shrink-0 text-slate-500 dark:text-slate-400'>{link.label}</span>
							<span className='font-medium text-emerald-700 group-hover:underline dark:text-emerald-400'>
								{link.name}
							</span>
						</a>
					</li>
				))}
			</ul>
		</>
	);
}
