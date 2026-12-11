import { Link } from "react-router-dom";
import Picture from "../page/Picture";
import { contactLinks, email } from "./links";

// Sidebar: an overview of me that stays on every page (picked 2026-12-03, G):
// profile card (photo, name, title), then the contact block (email, GitHub,
// LinkedIn). Still to come, in my words: one line on what I do, location.
// Pages are in the Navbar, not here.
// Wide screens (lg, 1024px): a column left of the page. Narrower: hidden; the
// same content shows in the Menu panel under the page list ("menu", H2),
// and as a card at the top of Home ("card", 2026-12-03: thin border, no
// fill; draft/decisions.md).

const linkClass = "hover:text-accent-700 dark:hover:text-accent-400";

type Variant = "column" | "menu" | "card";

const frame: Record<Variant, string> = {
	column: "hidden pt-6 lg:sticky lg:top-16 lg:block lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto lg:pb-6",
	menu: "pb-10",
	card: "mb-10 rounded-xl border border-grey-200 p-5 lg:hidden dark:border-grey-800",
};

export default function Sidebar({ variant = "column" }: { variant?: Variant }) {
	// Menu and card: small photo with name and title beside it.
	const compact = variant !== "column";
	return (
		// Column: stays in place under the navbar (h-16); never taller than the
		// screen, scrolls on its own if its content is.
		// Named "Profile" for screen readers (fix-plan step 6).
		<aside
			aria-label='Profile'
			className={frame[variant]}
		>
			{/* Profile card. In the phone Menu: small photo with name and title
			    beside it, so the contact block still fits on the screen. */}
			<div className={compact ? "flex items-center gap-4" : undefined}>
				<Picture
					src='/photo.webp'
					// Every copy (column, phone Menu, Home card) gets the same rule, so a
					// screen loads one photo file for all of them: the column's size from
					// lg (where it shows), the small one below. The small copies are lazy:
					// hidden on wide screens, so a laptop doesn't fetch them. Exact widths
					// (w-38 = 152px, 171px from 1600px windows; w-16 = 64px), so the
					// browser draws the copy made for it (PHOTO_WIDTHS, scripts/images.ts)
					// without resizing it again (2026-12-11).
					sizes='(min-width: 1600px) 171px, (min-width: 64rem) 152px, 64px'
					loading={compact ? "lazy" : undefined}
					alt='Abesh Ahsan'
					className={`aspect-[4/5] object-cover ${compact ? "w-16 shrink-0 rounded-lg" : "w-38 rounded-xl"}`}
				/>
				<div>
					<Link
						to='/'
						className={`block text-lg font-semibold text-grey-900 dark:text-white ${compact ? "" : "mt-4"}`}
					>
						K. M. Abesh Ahsan
					</Link>
					{/* Role, company, university, department and batch, one per line
					    (no "@", 2026-12-07). Job and study are two groups with a small gap. E1
					    (2026-12-07, like GitHub): page text colour, not grey; on this site grey
					    is for metadata (dates, labels). Links turn accent on hover. */}
					<p className='mt-1 text-sm leading-relaxed'>
						Software Engineer, AI team
						<br />
						<a
							href='https://www.hawarit.com/'
							className={linkClass}
						>
							HawarIT
						</a>
					</p>
					<p className='mt-1.5 text-sm leading-relaxed'>
						<a
							href='https://www.iutoic-dhaka.edu/'
							className={linkClass}
						>
							Islamic University of Technology
						</a>
						<br />
						CSE, batch 20
					</p>
				</div>
			</div>

			{/* Contact block, right under the profile card: the email address as
			    plain text (no mailto, no copy button), then work profiles by site
			    name (picked 2026-12-03). Personal links (LeetCode, Facebook,
			    Instagram) are on the Contact page and in the Footer. */}
			<div className='mt-4 space-y-1.5 text-sm'>
				<p>{email}</p>
				<ul className='flex items-center gap-x-5'>
					{contactLinks
						.filter((link) => link.inSidebar)
						.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className={`group flex items-center gap-1.5 ${linkClass}`}
								>
									<link.icon
										className='h-4 w-4 shrink-0 text-grey-500 group-hover:text-accent-700 dark:text-grey-400 dark:group-hover:text-accent-400'
										aria-hidden='true'
									/>
									{link.label}
								</a>
							</li>
						))}
				</ul>
			</div>
		</aside>
	);
}
