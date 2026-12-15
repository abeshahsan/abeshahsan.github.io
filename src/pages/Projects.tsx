import { Fragment } from "react";
import { Link } from "react-router-dom";
import OnThisPage from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import Picture from "../components/page/Picture";
import TextLinks from "../components/page/TextLinks";
import MetaDot from "../components/page/MetaDot";
import RowHover, { RowChevron, rowItem, rowLink, rowList } from "../components/page/RowHover";
import MoreLink from "../components/page/MoreLink";
import { body, h2, headingGap, meta, partGap, subheadingGap, tag, thesisPanel, titleGap } from "../components/page/styles";
import projects from "../data/projects.json";
import thesis from "../data/thesis.json";
import { projectLinks } from "./projectLinks";

// Projects page: the thesis on top, in its own section (2026-12-11), with a
// short paragraph and a link to its page /projects/thesis (2026-12-15; the
// old /thesis is gone), then every personal project, one row each.
// Thesis text: src/data/thesis.json ("summary" here, "text" on its page; "old"
// keeps the earlier text, not shown).
// List: src/data/projects.json. Projects with "page": true also get their own
// page at /projects/<id>.

// Fields the rows can show once the data has them (content time; data files
// are not edited before then): "year", "team" (e.g. "team of 3"), "line"
// (the one-line text). Until a project has "line", its old text shows.
// "thumb": a picture for the list only, when "image" doesn't fit 16:10 (a
// wide figure, padded so the whole of it shows); the project page keeps
// "image".
type Extra = { year?: string | number; team?: string; line?: string; thumb?: string };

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
const toc = [
	{ id: "thesis", label: "Thesis" },
	{ id: "personal-projects", label: "Personal projects" },
	...newestFirst.map((project) => ({
		id: project.id,
		label: ("shortTitle" in project && project.shortTitle) || project.title.split(/:| — /)[0],
		sub: true,
	})),
];

// Titles under a section heading: one step smaller (as work projects on Experience).
const h3 = "text-lg font-semibold tracking-tight text-grey-900 dark:text-white";

export default function Projects() {
	return (
		<>
			<OnThisPage page='Projects' items={toc} />
			<PageHeading title='Projects' />
			{/* The thesis: its own section, not a row, so it doesn't blend in with
			    the projects. A short paragraph and the three pictures (photo,
			    heatmap, mask) side by side, smaller than on its page (CSS only,
			    the same files); the whole text is on /projects/thesis. */}
			<section
				id='thesis'
				className={titleGap}
			>
				<h2 className={h2}>Thesis</h2>
				<h3 className={`${headingGap} ${h3}`}>
					<Link
						to='/projects/thesis'
						className='hover:text-accent-700 dark:hover:text-accent-400'
					>
						{thesis.title}
					</Link>
				</h3>
				<p className={`mt-1 ${meta}`}>
					{thesis.kind}
					<MetaDot />
					{thesis.school}
					<MetaDot />
					{thesis.period}
				</p>
				<p className={`${subheadingGap} ${body}`}>{thesis.summary}</p>
				{/* 28rem wide at most: about 140px a picture; on phones the full width.
				    On a soft panel (thesisPanel), so the black mask stands off the dark page. */}
				<figure className='mt-6 max-w-md'>
					<div className={`grid grid-cols-3 gap-2 sm:gap-3 ${thesisPanel}`}>
						{thesis.pictures.map((picture) => (
							<Picture
								key={picture.src}
								src={picture.src}
								alt={picture.alt}
								sizes='(min-width: 40rem) 200px, 33vw'
								className='aspect-[355/500] w-full rounded-md object-cover'
							/>
						))}
					</div>
					<figcaption className={`mt-3 ${meta}`}>{thesis.caption}</figcaption>
				</figure>
				<MoreLink
					to='/projects/thesis'
					className='mt-3'
				>
					Read more
				</MoreLink>
			</section>
			{/* More space than between projects: a part of a different kind. */}
			<section
				id='personal-projects'
				className={partGap}
			>
				<h2 className={h2}>Personal projects</h2>
				{/* Every row has the same shape (draft/projects-list.md, A1 + B1 + C1 preview):
				    a 16:10 picture slot on the left, text on the right; phones: picture
				    above. Without a picture, a quiet tile with the project's type holds the
				    slot, so the left edge of the text never moves. The row is a short
				    index entry; the full text is on the project page. Newest first once
				    projects have a "year"; until then, the order of projects.json. */}
				<ul className={`${headingGap} ${rowList}`}>
					{newestFirst.map((project, i) => {
						const hasPage = "page" in project && project.page;
						const { year, team, line, thumb } = project as Extra;
						// Meta line parts (see the row below); the type is the badge.
						const metaParts = [
							year,
							team,
							project.stack.slice(0, STACK_IN_LIST).join(", "),
						].filter(Boolean);
						const picture = project.image ? (
							// Shown 208px wide (234px on big screens), full width on phones.
							// The first rows load at once; the rest when scrolled near.
							<Picture
								src={thumb ?? project.image}
								// Exact (ROW_WIDTHS, scripts/images.ts), so it isn't resized again.
								sizes='(min-width: 1600px) 234px, (min-width: 40rem) 208px, calc(100vw - 48px)'
								max={640}
								alt=''
								loading={i < 3 ? "eager" : "lazy"}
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
								className={`${rowItem} sm:grid sm:grid-cols-[13rem_1fr] sm:grid-rows-[auto_1fr] sm:gap-x-6`}
							>
								{/* Hover background (RowHover); only rows with a page. */}
								{hasPage && <RowHover />}
								{/* Phones: the picture above, 24px over the title, so the title sits
								    closer to its own text (12px) than to the picture (spacing rule). */}
								<div className='mb-6 sm:col-start-1 sm:row-start-1 sm:mb-0'>{picture}</div>
								<div className='flex min-w-0 flex-col sm:col-start-2 sm:row-span-2 sm:row-start-1'>
									<div className='flex items-start justify-between gap-x-4'>
										<h3 className={`min-w-0 ${h3}`}>
											{hasPage ? (
												<Link
													to={`/projects/${project.id}`}
													className={rowLink}
												>
													{project.title}
													<RowChevron />
												</Link>
											) : (
												project.title
											)}
										</h3>
										<span className={`mt-1 shrink-0 ${tag}`}>{project.category}</span>
									</div>
									{/* Smaller than page text (an index entry, not reading text).
									    From md: four lines at most (the row is as tall as the picture
									    and the links under it). Below md: the whole text. Phones have
									    the picture above, so no height to keep; at 640-767 px the text
									    column is too narrow for four lines. */}
									<p className={`${subheadingGap} text-sm leading-relaxed md:line-clamp-4`}>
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
			</section>
		</>
	);
}
