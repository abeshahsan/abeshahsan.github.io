import { useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

// Shared frame for every page, top to bottom:
//   Navbar: h-16 (4rem), stays in place. Its links line up with the page.
//   Sidebar (left) and the page (right). The sidebar stays in place under the
//     navbar while the page scrolls; it scrolls on its own if taller than the
//     screen.
//   Footer: full width, its own background, at the very bottom. On short
//     pages the middle part grows so the footer still sits at the bottom of
//     the screen.
// Phones (below md, 768px): no sidebar column. The navbar's Menu button opens
// the sidebar content as a panel over the page; following any link in it
// closes it.
export default function SiteLayout() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<div className='flex min-h-screen flex-col bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200'>
			<Navbar
				menuOpen={menuOpen}
				onToggleMenu={() => setMenuOpen((open) => !open)}
			/>
			{menuOpen && (
				<div
					id='site-menu'
					className='fixed inset-x-0 top-16 bottom-0 z-10 overflow-y-auto bg-white px-6 md:hidden dark:bg-slate-900'
					onClick={(event) => {
						if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
					}}
				>
					<Sidebar inMenu />
				</div>
			)}
			<div className='mx-auto w-full max-w-5xl flex-1 px-6 md:grid md:grid-cols-[13rem_1fr] md:gap-x-16'>
				<Sidebar />
				<main className='max-w-2xl pt-6 pb-20'>
					<Outlet />
				</main>
			</div>
			<Footer />
		</div>
	);
}
