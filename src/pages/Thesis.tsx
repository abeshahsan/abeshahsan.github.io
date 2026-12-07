import PageHeading from "../components/page/PageHeading";
import TextLinks from "../components/page/TextLinks";
import { body, meta, titleGap } from "../components/page/styles";
import thesis from "../data/thesis.json";

// Thesis page (was "Research", renamed 2026-12-03). Text: src/data/thesis.json.
// Not in the page list: linked from the Thesis section on Home.
// Same shape as a project page (consistency check L4, 2026-12-03): trail,
// the title as the heading, meta line, links, then the text. Trail and
// browser tab say "Thesis".
export default function Thesis() {
	return (
		<article>
			<PageHeading
				title={thesis.title}
				shortTitle='Thesis'
				parent={{ title: "Home", path: "/" }}
			/>
			<p className={`mt-2 ${meta}`}>
				{thesis.kind} · {thesis.period}
			</p>
			<TextLinks
				links={thesis.links}
				className='mt-3'
			/>
			<div className={`${titleGap} space-y-4 ${body}`}>
				{thesis.text.map((paragraph) => (
					<p key={paragraph.slice(0, 40)}>{paragraph}</p>
				))}
				<p>{thesis.stepsIntro}</p>
				<ul className='list-disc space-y-1 pl-5 marker:text-grey-400 dark:marker:text-grey-500'>
					{thesis.steps.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ul>
				<p>{thesis.result}</p>
			</div>
		</article>
	);
}
