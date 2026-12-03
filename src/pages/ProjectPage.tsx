import { useParams } from "react-router-dom";
import pages from "../data/pages.json";
import NotFound from "./NotFound";

// Template for personal project pages, /projects/<slug> (plan step 5).
// Page list: src/data/pages.json. Body is a placeholder; content comes later.
export default function ProjectPage() {
	const { slug } = useParams();
	const page = pages.projects.find((p) => p.slug === slug);
	if (!page) return <NotFound />;

	return (
		<article>
			<h1 className='text-2xl font-semibold tracking-tight text-slate-900 dark:text-white'>{page.title}</h1>
			<p className='mt-4'>{page.summary}</p>
			<p className='mt-4 flex gap-6'>
				{page.links.map((link) => (
					<a
						key={link.href}
						href={link.href}
						className='text-emerald-700 hover:underline dark:text-emerald-400'
					>
						{link.label}
					</a>
				))}
			</p>
			<p className='mt-8'>Page content goes here.</p>
		</article>
	);
}
