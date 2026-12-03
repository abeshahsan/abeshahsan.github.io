import PageHeading from "../components/page/PageHeading";
import TextLinks from "../components/page/TextLinks";
import { body, h2, meta } from "../components/page/styles";
import research from "../data/research.json";

// Research page: the thesis. Text: src/data/research.json.
export default function Research() {
	return (
		<>
			<PageHeading title='Research' />
			<article className='mt-8'>
				<h2 className={h2}>{research.title}</h2>
				<p className={`mt-1 ${meta}`}>
					{research.kind} · {research.period}
				</p>
				<div className={`mt-4 space-y-4 ${body}`}>
					{research.text.map((paragraph) => (
						<p key={paragraph.slice(0, 40)}>{paragraph}</p>
					))}
					<p>{research.stepsIntro}</p>
					<ul className='list-disc space-y-1 pl-5'>
						{research.steps.map((step) => (
							<li key={step}>{step}</li>
						))}
					</ul>
					<p>{research.result}</p>
				</div>
				<TextLinks
					links={research.links}
					className='mt-6'
				/>
			</article>
		</>
	);
}
