import { FiArrowUp } from "react-icons/fi";
import { Link } from "react-router-dom";
import { pageList } from "./isActive";
import { contactLinks, email } from "./links";

// Footer (picked in the footer lab, 2026-12-08): a full-width grey band at
// the very bottom of every page, lined up with the whole frame. Three
// columns: who I am and the email address; Navigate (the pages); Connect
// (profiles, icon + name). Under them: ©, the date the site was last built,
// and Back to top. Phones: the columns stack.
// Top line + slightly darker band (2026-12-10): the band alone was too close
// to the page colour; on phones the footer read as part of the page.
// Not shown: CV (in the navbar), site source (address kept in ./links).
const link = "hover:text-accent-700 dark:hover:text-accent-400";
const strong = "font-medium text-grey-900 dark:text-white";
const profiles = contactLinks.filter((l) => l.label !== "Email");
// Set when the site is built (vite.config.ts), so it is always right.
// In a fixed time zone (Dhaka), so the page built ahead and the browser show
// the same day. Same format as the date on the CV.
const built = new Date(__BUILD_DATE__);
const updated = built.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });

function backToTop() {
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

export default function Footer() {
	return (
		<footer className='border-t border-grey-200 bg-band text-sm dark:border-grey-800 text-grey-600 dark:bg-night-deep dark:text-grey-400'>
			<div className='mx-auto max-w-5xl px-6 py-12 xl:max-w-[72rem] xl:px-8'>
				<div className='grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]'>
					<div className='space-y-3'>
						<div>
							<p className={strong}>K. M. Abesh Ahsan</p>
							<p className='mt-1'>Software Engineer, AI team</p>
						</div>
						<p>{email}</p>
					</div>
					<nav aria-label='Footer'>
						<p className={`mb-3 ${strong}`}>Navigate</p>
						<ul className='space-y-2'>
							{pageList.map((s) => (
								<li key={s.path}>
									<Link
										to={s.path}
										className={link}
									>
										{s.title}
									</Link>
								</li>
							))}
						</ul>
					</nav>
					<div>
						<p className={`mb-3 ${strong}`}>Connect</p>
						<ul className='space-y-2'>
							{profiles.map((l) => (
								<li key={l.href}>
									<a
										href={l.href}
										className={`inline-flex items-center gap-2 ${link}`}
									>
										<l.icon
											className='h-4 w-4'
											aria-hidden='true'
										/>
										{l.label}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className='mt-12 flex flex-wrap items-center justify-between gap-4 text-xs'>
					<p>
						© {built.getUTCFullYear()} Abesh Ahsan
						<span className='mx-2'>·</span>Last updated {updated}
					</p>
					<button
						type='button'
						onClick={backToTop}
						className={`inline-flex items-center gap-1 ${link}`}
					>
						Back to top
						<FiArrowUp aria-hidden='true' />
					</button>
				</div>
			</div>
		</footer>
	);
}
