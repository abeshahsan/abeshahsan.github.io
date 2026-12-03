import { Link } from "react-router-dom";
import pages from "../data/pages.json";

// Experience page. Placeholder; the text comes later.
// The current job links to the work project pages (/experience/<slug>).
export default function Experience() {
	return (
		<>
			<h1 className='text-2xl font-semibold tracking-tight text-slate-900 dark:text-white'>Experience</h1>
			<p className='mt-4'>Current job goes here.</p>
			<ul className='mt-4 space-y-2'>
				{pages.work.map((page) => (
					<li key={page.slug}>
						<Link
							to={`/experience/${page.slug}`}
							className='text-emerald-700 hover:underline dark:text-emerald-400'
						>
							{page.title}
						</Link>
					</li>
				))}
			</ul>
		</>
	);
}
