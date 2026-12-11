import { Link } from "react-router-dom";
import ExternalMark from "../components/page/ExternalMark";
import OnThisPage, { type TocItem } from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import Picture from "../components/page/Picture";
import RichText from "../components/page/RichText";
import WorkStack from "../components/page/WorkStack";
import RowHover, { RowChevron, rowItem, rowLink, rowList } from "../components/page/RowHover";
import { body, h2, meta, sectionList, subheadingGap, titleGap } from "../components/page/styles";
import experience from "../data/experience.json";
import pages from "../data/pages.json";

// Experience page: jobs, newest first. Text: src/data/experience.json.
// Company names link to the company site, with the ↗ mark (picked 2026-12-03:
// grey alone didn't look clickable).
// The current job lists its project pages (/experience/<slug>, from
// src/data/pages.json "work").
// "On this page": each job by company; the current job's projects under it.
// No timeline line (removed 2026-12-10): the HawarIT entry is long, so the
// line ran mostly empty and took 28px of width; Education on Home keeps it.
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
			<ul className={`${titleGap} ${sectionList}`}>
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
							// Rows like the Projects page (2026-12-08): picture left,
							// text right (phones: picture above); the whole row opens the
							// project page, with the same hover (RowHover). Taller than a
							// Projects row: the full summary in page-size text. The
							// pictures are logo tiles until real screenshots exist
							// ("thumb" in pages.json). The row comes forward while hovered
							// or focused (rowItem). From sm the picture floats left and the text
							// wraps under it (2026-12-10): a long summary beside a small
							// picture left an empty area under it. flow-root holds the float.
							// The whole list sits in one faded box, the same border as Home's
							// Highlights rows (2026-12-10); padding at least the glow's reach
							// (RowHover -inset-3/-4), so a hovered row stays inside it.
							<ul className={`mt-10 rounded-xl border border-grey-200/70 p-4 sm:p-6 dark:border-grey-800/70 ${rowList}`}>
								{pages.work.map((page, i) => (
									<li
										key={page.slug}
										id={page.slug}
										className={`${rowItem} flow-root`}
									>
										<RowHover />
										{/* Phones: 24px over the title, so the title sits closer to
										    its own text than to the picture (spacing rule). */}
										{"thumb" in page && (
											<Picture
												src={page.thumb}
												// Exact: sm:w-56 = 224px, 252px from 1600 px windows
												// (ROW_WIDTHS, scripts/images.ts).
												sizes='(min-width: 1600px) 252px, (min-width: 40rem) 224px, calc(100vw - 48px)'
												max={640}
												alt=''
												// The first two are on the first screen from tablets up.
												loading={i < 2 ? "eager" : "lazy"}
												className='mb-6 aspect-[16/10] w-full rounded-md object-cover sm:float-left sm:mr-6 sm:mb-3 sm:w-56'
											/>
										)}
										<div className='min-w-0'>
											<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
												<h3 className='text-lg font-semibold text-grey-900 dark:text-white'>
													<Link
														to={`/experience/${page.slug}`}
														className={rowLink}
													>
														{page.title}
														<RowChevron />
													</Link>
												</h3>
												<span className={meta}>{page.period}</span>
											</div>
											<p className={`${subheadingGap} ${body}`}>
												<RichText text={page.summary} />
											</p>
											<WorkStack
												fields={"fields" in page ? page.fields : undefined}
												stack={page.stack}
												className='mt-3'
											/>
										</div>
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
