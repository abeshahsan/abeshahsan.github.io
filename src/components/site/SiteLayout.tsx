import { Link, Outlet } from "react-router-dom";

// Shared frame for the new pages (plan step 3): header, page content, footer.
// Look and link choice are placeholders; styling comes later.

const contactLinks = [
	{ label: "GitHub", href: "https://github.com/abeshahsan" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/abesh-ahsan-413282280/" },
	{ label: "Email", href: "mailto:abeshahsan2002@gmail.com" },
];

export default function SiteLayout() {
	return (
		<div className='flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100'>
			<header className='mx-auto flex w-full max-w-2xl items-baseline justify-between px-4 py-6'>
				<Link
					to='/'
					className='font-semibold'
				>
					Abesh Ahsan
				</Link>
				<a
					href='/Abesh_Ahsan__CV.pdf'
					className='underline'
				>
					CV
				</a>
			</header>

			<main className='mx-auto w-full max-w-2xl flex-1 px-4 py-8'>
				<Outlet />
			</main>

			<footer className='mx-auto flex w-full max-w-2xl gap-6 px-4 py-6'>
				{contactLinks.map((link) => (
					<a
						key={link.href}
						href={link.href}
						className='underline'
					>
						{link.label}
					</a>
				))}
			</footer>
		</div>
	);
}
