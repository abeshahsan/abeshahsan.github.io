import { Fragment } from "react";
import { Link } from "react-router-dom";
import OnThisPage from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import PlainText from "../components/page/PlainText";
import TextLinks from "../components/page/TextLinks";
import MetaDot from "../components/page/MetaDot";
import { h2, headingGap, meta, metaStrong, sectionList, titleGap } from "../components/page/styles";
import projects from "../data/projects.json";
import { projectLinks } from "./projectLinks";

// Projects page: every personal project, one row each.
// List: src/data/projects.json. Projects with "page": true also get their own
// page at /projects/<id>.

// Fields the rows can show once the data has them (content time; data files
// are not edited before then): "year", "team" (e.g. "team of 3"), "line"
// (the one-line text). Until a project has "line", its old text shows.
type Extra = { year?: string | number; team?: string; line?: string };

// Stable sort: projects without a year keep their place relative to each other.
const newestFirst = [...projects].sort(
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
			{/* Rows with a picture on the left (picked 2026-12-08, draft/projects-list.md):
			    fixed 16:10 picture, text on the right; no picture: the text takes the
			    full width; phones: picture above. Newest first once projects have a
			    "year"; until then, the order of projects.json. */}
			<ul className={`${titleGap} ${sectionList}`}>
				{newestFirst.map((project) => {
					const hasPage = "page" in project && project.page;
					const { year, team, line } = project as Extra;
					// Meta line under the title: the type ("ML", "Web") first, in stronger
					// text, then year, team and stack; parts split by a small filled circle.
					const metaRest = [year, team, project.stack.join(", ")].filter(Boolean);
					const picture = project.image && (
						<img
							src={project.image}
							alt=''
							className='aspect-[16/10] w-full rounded-md object-cover'
						/>
					);
					return (
						<li
							key={project.id}
							id={project.id}
							className={project.image ? "sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6" : undefined}
						>
							{/* The picture links to the project page too; the title link is
							    the one keyboard and screen reader users get. */}
							{picture &&
								(hasPage ? (
									<Link
										to={`/projects/${project.id}`}
										tabIndex={-1}
										aria-hidden='true'
										className='mb-4 block sm:mb-0'
									>
										{picture}
									</Link>
								) : (
									<div className='mb-4 sm:mb-0'>{picture}</div>
								))}
							<div className='min-w-0'>
								{/* The title is the link to the project page (no "Read more"). */}
								<h2 className={h2}>
									{hasPage ? (
										<Link
											to={`/projects/${project.id}`}
											className='hover:text-accent-700 dark:hover:text-accent-400'
										>
											{project.title}
										</Link>
									) : (
										project.title
									)}
								</h2>
								<p className={`mt-1 ${meta}`}>
									<span className={metaStrong}>{project.category}</span>
									{metaRest.map((part) => (
										<Fragment key={String(part)}>
											<MetaDot />
											{part}
										</Fragment>
									))}
								</p>
								{line ? (
									<p className={headingGap}>{line}</p>
								) : (
									<PlainText
										text={project.description}
										className={headingGap}
									/>
								)}
								{/* Outside links (Live, Code) as pills, under the text. */}
								<TextLinks
									links={projectLinks(project)}
									className='mt-3'
								/>
							</div>
						</li>
					);
				})}
			</ul>
		</>
	);
}
