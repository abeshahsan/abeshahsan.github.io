import { Link } from "react-router-dom";
import pages from "../data/pages.json";

// Projects page. Placeholder; the text comes later.
// Projects with their own page link to /projects/<slug>.
export default function Projects() {
	return (
		<>
			<h1 className='text-2xl font-semibold tracking-tight text-slate-900 dark:text-white'>Projects</h1>
			<p className='mt-4'>Projects go here.</p>
			<ul className='mt-4 space-y-2'>
				{pages.projects.map((page) => (
					<li key={page.slug}>
						<Link
							to={`/projects/${page.slug}`}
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
