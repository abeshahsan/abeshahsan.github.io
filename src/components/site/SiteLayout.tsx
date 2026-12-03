import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

// Shared frame for every page: navbar (the pages) on top, then the sidebar
// (profile card) on the left and the page on the right. Navbar and page use
// the same two columns, so the page links line up with the page text.
// Wide screens: navbar and sidebar stay in place while the page scrolls.
// Narrow screens: for now the card stacks above the page (phone layout later).
// Footer at the bottom of every page.
export default function SiteLayout() {
	return (
		// flex-col + flex-1: on short pages the footer still sits at the bottom.
		<div className='flex min-h-screen flex-col bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200'>
			<Navbar />
			<div className='mx-auto w-full max-w-5xl flex-1 px-6 md:grid md:grid-cols-[13rem_1fr] md:gap-x-16'>
				<Sidebar />
				<main className='max-w-2xl pt-8 pb-24 md:pt-6'>
					<Outlet />
				</main>
			</div>
			<Footer />
		</div>
	);
}
