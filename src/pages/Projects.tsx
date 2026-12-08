import { Fragment } from "react";
import { Link } from "react-router-dom";
import OnThisPage from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import TextLinks from "../components/page/TextLinks";
import MetaDot from "../components/page/MetaDot";
import { h2, headingGap, meta, tag, titleGap } from "../components/page/styles";
import projects from "../data/projects.json";
import { projectLinks } from "./projectLinks";

// Projects page: every personal project, one row each.
// List: src/data/projects.json. Projects with "page": true also get their own
// page at /projects/<id>.

// Fields the rows can show once the data has them (content time; data files
// are not edited before then): "year", "team" (e.g. "team of 3"), "line"
// (the one-line text). Until a project has "line", its old text shows.
type Extra = { year?: string | number; team?: string; line?: string };

// How many tools the meta line names; the project page lists them all.
const STACK_IN_LIST = 4;

// The list shows only the first paragraph of the old text (until a project
// has "line"); the whole text is on the project page.
const firstParagraph = (text: string) => text.split(/\n\s*\n/)[0];

// Stable sort: projects without a year keep their place relative to each other.
// "hidden": true keeps a project in the data but off the site.
const newestFirst = projects.filter((p) => !("hidden" in p && p.hidden)).sort(
	(a, b) => Number((b as Extra).year ?? 0) - Number((a as Extra).year ?? 0),
);

// "On this page": short names, in the same order as the rows. A project's
// "shortTitle" if it has one, else its title up to the first ":" or " — ".
const toc = newestFirst.map((project) => ({
	id: project.id,
	label: ("shortTitle" in project && project.shortTitle) || project.title.split(/:| — /)[0],
}));

export default function Projects() {
	return (
		<>
			<OnThisPage page='Projects' items={toc} />
			<PageHeading title='Projects' />
			{/* Every row has the same shape (draft/projects-list.md, A1 + B1 + C1 preview):
			    a 16:10 picture slot on the left, text on the right; phones: picture
			    above. Without a picture, a quiet tile with the project's type holds the
			    slot, so the left edge of the text never moves. The row is a short
			    index entry; the full text is on the project page. Newest first once
			    projects have a "year"; until then, the order of projects.json. */}
			{/* 3px more than sectionList (48px): the hover box reaches 16px past
			    each row, so the boxes need a little more air between them. */}
			<ul className={`${titleGap} space-y-[3.1875rem]`}>
				{newestFirst.map((project) => {
					const hasPage = "page" in project && project.page;
					const { year, team, line } = project as Extra;
					// Meta line parts (see the row below); the type is the badge.
					const metaParts = [
						year,
						team,
						project.stack.slice(0, STACK_IN_LIST).join(", "),
					].filter(Boolean);
					const picture = project.image ? (
						<img
							src={project.image}
							alt=''
							loading='lazy'
							className='aspect-[16/10] w-full rounded-md object-cover object-top'
						/>
					) : (
						// Wide screens only: on phones the row has no picture slot to keep.
						<div className='hidden aspect-[16/10] w-full items-center justify-center sm:flex rounded-md bg-grey-100 text-sm text-grey-400 dark:bg-grey-800/60 dark:text-grey-500'>
							{project.category}
						</div>
					);
					const links = projectLinks(project);
					return (
						// Compact row (2026-12-08, GitHub's repository list as the
						// example). Left: the picture, the outside links (Live, Code)
						// under it. Right: the title with the project's type as a quiet
						// badge, the text in smaller type, then a small meta line.
						// Phones: picture, text, links last.
						// The whole row opens the project page: the title link is
						// stretched over the row (after:absolute); the pills sit above
						// it. On hover the row gets a soft background (2026-12-08,
						// YouTube's video list as the example), so no "Read more".
						// Grid from sm: the text spans both rows; any extra height goes
						// to the second row, so the pills stay right under the picture.
						<li
							key={project.id}
							id={project.id}
							className='group relative isolate sm:grid sm:grid-cols-[13rem_1fr] sm:grid-rows-[auto_1fr] sm:gap-x-6'
						>
							{/* Hover background: past the row's edges (same box as the
							    link's focus ring), behind the content (-z-10 inside the
							    row's own layer, `isolate`). Only rows with a page.
							    No border: a soft glow in the accent (radial gradient) from
							    the top-left corner, by the picture, fading into the fill. */}
							{hasPage && (
								<div
									aria-hidden='true'
									className='absolute -inset-3 -z-10 rounded-xl bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklab,var(--color-accent-300)_55%,transparent),transparent_65%),linear-gradient(#efede8,#efede8)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:-inset-4 dark:bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklab,var(--color-accent-500)_30%,transparent),transparent_65%),linear-gradient(#222226,#222226)]'
								/>
							)}
							{/* Phones: the picture above, 24px over the title, so the title sits
							    closer to its own text (16px) than to the picture (spacing rule). */}
							<div className='mb-6 sm:col-start-1 sm:row-start-1 sm:mb-0'>{picture}</div>
							<div className='flex min-w-0 flex-col sm:col-start-2 sm:row-span-2 sm:row-start-1'>
								<div className='flex items-start justify-between gap-x-4'>
									<h2 className={`min-w-0 ${h2}`}>
										{hasPage ? (
											<Link
												to={`/projects/${project.id}`}
												className="focus-visible:outline-none after:absolute after:-inset-3 after:rounded-xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-accent-600 sm:after:-inset-4 dark:focus-visible:after:outline-accent-400"
											>
												{project.title}
											</Link>
										) : (
											project.title
										)}
									</h2>
									<span className={`mt-1 shrink-0 ${tag}`}>{project.category}</span>
								</div>
								{/* Smaller than page text (an index entry, not reading text);
								    four lines at most (the row is as tall as the picture and the
								    links under it); the rest is on the project page. */}
								<p className={`${headingGap} text-sm leading-relaxed line-clamp-4`}>
									{line ?? firstParagraph(project.description).replace(/\*\*/g, "")}
								</p>
								{/* Meta line: year, team and the main tools, split by a small
								    filled circle. mt-auto: at the bottom of the row when the
								    picture and links are taller than the text. */}
								<p className={`mt-auto pt-3 ${meta}`}>
									{metaParts.map((part, i) => (
										<Fragment key={String(part)}>
											{i > 0 && <MetaDot />}
											{part}
										</Fragment>
									))}
								</p>
							</div>
							{links.length > 0 && (
								<TextLinks
									links={links}
									className='relative z-10 mt-4 sm:col-start-1 sm:row-start-2 sm:mt-3 sm:self-start'
								/>
							)}
						</li>
					);
				})}
			</ul>
		</>
	);
}
