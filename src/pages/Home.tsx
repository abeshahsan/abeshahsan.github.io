import Sidebar from "../components/site/Sidebar";
import OnThisPage from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import { h2, headingGap, meta, sectionGap } from "../components/page/styles";
import home from "../data/home.json";
import { GroupedAbout, Highlights } from "./HomeHighlights";

// Home page, at /. Holds what the old About and Education tabs held.
// Text: src/data/home.json "about" ("aboutOld" is the old site's text,
// kept but not shown). The Thesis section was taken off Home on 2026-12-07
// and moved to the top of Projects on 2026-12-11 (/thesis is gone). The BSc
// entry's "thesis" field is kept but not shown.
const toc = [
	{ id: "about", label: "About" },
	{ id: "highlights", label: "Highlights" },
	{ id: "education", label: "Education" },
];

export default function Home() {
	return (
		<>
			<OnThisPage page='Home' items={toc} />
			{/* Phones and tablets: the profile as a card, first thing on Home. */}
			<Sidebar variant='card' />
			<PageHeading
				id='about'
				title='About'
				tabTitle=''
			/>
			<GroupedAbout paragraphs={home.about} />

			<Highlights />

			<section
				id='education'
				className={sectionGap}
			>
				<h2 className={h2}>
					Education
				</h2>
				<ul className={`timeline ${headingGap} space-y-6`}>
					{home.education.map((item) => (
						<li key={item.degree}>
							<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
								<h3 className='font-medium text-grey-900 dark:text-white'>{item.degree}</h3>
								<span className={meta}>{item.period}</span>
							</div>
							<p className={`mt-1 ${meta}`}>
								{item.institution}, {item.location} · {item.result}
							</p>
						</li>
					))}
				</ul>
			</section>
		</>
	);
}
