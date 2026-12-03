import { Link } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import { accentLink, body, h2, meta } from "../components/page/styles";
import home from "../data/home.json";
import thesis from "../data/thesis.json";

// Home page, at /. Holds what the old About and Education tabs held.
// Text: src/data/home.json (old site's text for now). Then a short Thesis
// section (src/data/thesis.json) linking to /thesis. The BSc entry's
// "thesis" field is kept but not shown.
export default function Home() {
	return (
		<>
			{/* Design lab D3 (hidden unless switched on in the dev lab). Facts only,
			    placeholder until your words. */}
			<div
				data-lab='intro'
				className='mb-12'
			>
				<p className='text-3xl leading-tight font-semibold tracking-tight text-grey-900 sm:text-4xl dark:text-white'>
					Software engineer on the AI team at HawarIT.
				</p>
				<p className='mt-4 text-lg leading-relaxed text-grey-600 dark:text-grey-400'>
					I build complete systems: data, annotation, model training, desktop app, installer and delivery.
				</p>
			</div>
			<PageHeading
				title='About'
				tabTitle=''
			/>
			<div className={`mt-6 space-y-4 ${body}`}>
				{home.about.map((paragraph) => (
					<p key={paragraph.slice(0, 40)}>{paragraph}</p>
				))}
			</div>

			<section className='mt-14'>
				<h2
					className={h2}
					data-section
				>
					Education
				</h2>
				<ul
					className='mt-6 space-y-6'
					data-timeline
				>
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
			<section className='mt-14'>
				<h2
					className={h2}
					data-section
				>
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
						Read more
					</Link>
				</div>
			</section>
		</>
	);
}
