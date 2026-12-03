import { useParams } from "react-router-dom";
import pages from "../data/pages.json";
import NotFound from "./NotFound";

// Template for work project pages, /work/<slug> (plan step 5).
// Page list: src/data/pages.json. Body is a placeholder; content comes later.
export default function WorkPage() {
	const { slug } = useParams();
	const page = pages.work.find((p) => p.slug === slug);
	if (!page) return <NotFound />;

	return (
		<article>
			<h1 className='text-3xl font-semibold'>{page.title}</h1>
			<p className='mt-2'>{page.period}</p>
			<p className='mt-4'>{page.summary}</p>
			<p className='mt-8'>Page content goes here.</p>
		</article>
	);
}
