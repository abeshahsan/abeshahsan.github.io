import { Link } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import { accentLink, body, h2, meta } from "../components/page/styles";
import experience from "../data/experience.json";
import pages from "../data/pages.json";

// Experience page: jobs, newest first. Text: src/data/experience.json.
// The current job lists its project pages (/experience/<slug>, from
// src/data/pages.json "work").
export default function Experience() {
	return (
		<>
			<PageHeading title='Experience' />
			<ul
				className='mt-8 space-y-14'
				data-timeline
			>
				{experience.map((job) => (
					<li key={job.company}>
						<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
							<h2 className={h2}>{job.role}</h2>
							<span className={meta}>{job.period}</span>
						</div>
						<p className={`mt-1 ${meta}`}>
							<a
								href={job.companyHref}
								className='hover:text-accent-700 dark:hover:text-accent-400'
							>
								{job.company}
							</a>
						</p>
						<div className={`mt-4 space-y-4 ${body}`}>
							{job.text.map((paragraph) => (
								<p key={paragraph.slice(0, 40)}>{paragraph}</p>
							))}
						</div>
						{"projects" in job && (
							<ul className='mt-6 space-y-4'>
								{pages.work.map((page) => (
									<li key={page.slug}>
										<Link
											to={`/experience/${page.slug}`}
											className={`font-medium ${accentLink}`}
										>
											{page.title}
										</Link>
										<span className={`ml-3 ${meta}`}>{page.period}</span>
										<p className={`mt-1 ${body}`}>{page.summary}</p>
									</li>
								))}
							</ul>
						)}
					</li>
				))}
			</ul>
		</>
	);
}
