import { useParams } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import { body, meta } from "../components/page/styles";
import pages from "../data/pages.json";
import NotFound from "./NotFound";

// Work project pages, /experience/<slug>. Page list: src/data/pages.json
// ("work"). The full write-up is yours to write; until then: dates and summary.
export default function WorkPage() {
	const { slug } = useParams();
	const page = pages.work.find((p) => p.slug === slug);
	if (!page) return <NotFound />;

	return (
		<article>
			<PageHeading
				title={page.title}
				parent={{ title: "Experience", path: "/experience" }}
			/>
			<p className={`mt-2 ${meta}`}>{page.period} · HawarIT</p>
			<p className={`mt-8 ${body}`}>{page.summary}</p>
		</article>
	);
}
