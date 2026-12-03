import PageHeading from "../components/page/PageHeading";
import { body, h2, meta } from "../components/page/styles";
import home from "../data/home.json";

// Home page, at /. Holds what the old About and Education tabs held.
// Text: src/data/home.json (old site's text for now).
export default function Home() {
	return (
		<>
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
				<h2 className={h2}>Education</h2>
				<ul className='mt-6 space-y-6'>
					{home.education.map((item) => (
						<li key={item.degree}>
							<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
								<h3 className='font-medium text-slate-900 dark:text-white'>{item.degree}</h3>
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
