import { Link } from "react-router-dom";
import Sidebar from "../components/site/Sidebar";
import OnThisPage from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import { accentLink, body, h2, meta } from "../components/page/styles";
import home from "../data/home.json";
import thesis from "../data/thesis.json";

// Home page, at /. Holds what the old About and Education tabs held.
// Text: src/data/home.json "about" ("aboutOld" is the old site's text,
// kept but not shown). Then a short Thesis
// section (src/data/thesis.json) linking to /thesis. The BSc entry's
// "thesis" field is kept but not shown.
const toc = [
	{ id: "about", label: "About" },
	{ id: "education", label: "Education" },
	{ id: "thesis", label: "Thesis" },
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
			<div className={`mt-8 space-y-4 ${body}`}>
				{home.about.map((paragraph) => (
					<p key={paragraph.slice(0, 40)}>{paragraph}</p>
				))}
			</div>

			<section
				id='education'
				className='mt-14'
			>
				<h2 className={h2}>
					Education
				</h2>
				<ul className='timeline mt-6 space-y-6'>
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

			{/* Thesis: its own small section after Education (picked 2026-12-03);
			    the full write-up is on /thesis. */}
			<section
				id='thesis'
				className='mt-14'
			>
				<h2 className={h2}>
					Thesis
				</h2>
				<div className='mt-6'>
					<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
						{/* A1: title in text colour (accent on hover), like project
						    titles; the one accent item is "Read more". */}
						<h3 className='font-medium text-grey-900 dark:text-white'>
							<Link
								to='/thesis'
								className='hover:text-accent-700 dark:hover:text-accent-400'
							>
								{thesis.title}
							</Link>
						</h3>
						<span className={meta}>{thesis.period}</span>
					</div>
					<p className={`mt-2 ${body}`}>{thesis.summary}</p>
					<Link
						to='/thesis'
						className={`mt-2 inline-block text-sm font-medium ${accentLink}`}
					>
						Read more<span className='sr-only'> about the thesis</span>
					</Link>
				</div>
			</section>
		</>
	);
}
