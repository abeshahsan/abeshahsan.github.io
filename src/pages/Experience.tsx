import { Link } from "react-router-dom";
import ExternalMark from "../components/page/ExternalMark";
import MoreLink from "../components/page/MoreLink";
import OnThisPage, { type TocItem } from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import RichText from "../components/page/RichText";
import { body, h2, meta, sectionList, subheadingGap, titleGap } from "../components/page/styles";
import experience from "../data/experience.json";
import pages from "../data/pages.json";

// Experience page: jobs, newest first. Text: src/data/experience.json.
// Company names link to the company site, with the ↗ mark (picked 2026-12-03:
// grey alone didn't look clickable).
// The current job lists its project pages (/experience/<slug>, from
// src/data/pages.json "work").
// "On this page": each job by company; the current job's projects under it.
const jobId = (company: string) => company.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const toc: TocItem[] = experience.flatMap((job) => [
	{ id: jobId(job.company), label: job.company },
	...("projects" in job ? pages.work.map((page) => ({ id: page.slug, label: page.title, sub: true })) : []),
]);

export default function Experience() {
	return (
		<>
			<OnThisPage page='Experience' items={toc} />
			<PageHeading title='Experience' />
			<ul className={`timeline ${titleGap} ${sectionList}`}>
				{experience.map((job) => (
					<li
						key={job.company}
						id={jobId(job.company)}
					>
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
								<ExternalMark />
							</a>
						</p>
						<div className={`mt-4 space-y-4 ${body}`}>
							{job.text.map((paragraph) => (
								<p key={paragraph.slice(0, 40)}>{paragraph}</p>
							))}
						</div>
						{"projects" in job && (
							<ul className='mt-6 space-y-6'>
								{pages.work.map((page) => (
									<li
										key={page.slug}
										id={page.slug}
									>
										{/* Same as Home's thesis entry (consistency check L3, L6):
										    title in text colour (accent on hover), date on the
										    right, "Read more →" (MoreLink, same as Home's "View all"). */}
										<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
											<h3 className='font-medium text-grey-900 dark:text-white'>
												<Link
													to={`/experience/${page.slug}`}
													className='hover:text-accent-700 dark:hover:text-accent-400'
												>
													{page.title}
												</Link>
											</h3>
											<span className={meta}>{page.period}</span>
										</div>
										<p className={`${subheadingGap} ${body}`}>
											<RichText text={page.summary} />
										</p>
										<MoreLink
											to={`/experience/${page.slug}`}
											className='-mb-2'
										>
											Read more<span className='sr-only'> about {page.title}</span>
										</MoreLink>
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
