import PageHeading from "../components/page/PageHeading";
import TextLinks from "../components/page/TextLinks";
import { body, h2, meta } from "../components/page/styles";
import thesis from "../data/thesis.json";

// Thesis page (was "Research", renamed 2026-12-03). Text: src/data/thesis.json.
// Not in the page list: linked from the BSc entry under Education on Home.
export default function Thesis() {
	return (
		<>
			<PageHeading
				title='Thesis'
				parent={{ title: "Home", path: "/" }}
			/>
			<article className='mt-8'>
				<h2 className={h2}>{thesis.title}</h2>
				<p className={`mt-1 ${meta}`}>
					{thesis.kind} · {thesis.period}
				</p>
				<div className={`mt-4 space-y-4 ${body}`}>
					{thesis.text.map((paragraph) => (
						<p key={paragraph.slice(0, 40)}>{paragraph}</p>
					))}
					<p>{thesis.stepsIntro}</p>
					<ul className='list-disc space-y-1 pl-5'>
						{thesis.steps.map((step) => (
							<li key={step}>{step}</li>
						))}
					</ul>
					<p>{thesis.result}</p>
				</div>
				<TextLinks
					links={thesis.links}
					className='mt-6'
				/>
			</article>
		</>
	);
}
