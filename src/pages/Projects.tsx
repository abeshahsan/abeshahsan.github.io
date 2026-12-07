import { Link } from "react-router-dom";
import MoreLink from "../components/page/MoreLink";
import OnThisPage from "../components/page/OnThisPage";
import PageHeading from "../components/page/PageHeading";
import PlainText from "../components/page/PlainText";
import TextLinks from "../components/page/TextLinks";
import { h2, meta, sectionList, titleGap } from "../components/page/styles";
import projects from "../data/projects.json";
import { projectLinks } from "./projectLinks";

// Projects page: every personal project, as a plain list.
// List: src/data/projects.json. Projects with "page": true also get their own
// page at /projects/<id>.

// "On this page": short names. A project's "shortTitle" if it has one, else
// its title up to the first ":" or " — ".
const toc = projects.map((project) => ({
	id: project.id,
	label: ("shortTitle" in project && project.shortTitle) || project.title.split(/:| — /)[0],
}));

export default function Projects() {
	return (
		<>
			<OnThisPage page='Projects' items={toc} />
			<PageHeading title='Projects' />
			<ul className={`${titleGap} ${sectionList}`}>
				{projects.map((project) => {
					const hasPage = "page" in project && project.page;
					return (
						<li
							key={project.id}
							id={project.id}
						>
							{/* Thumbnail when the project has an image (D8, picked 2026-12-03). */}
							{project.image && (
								<img
									src={project.image}
									alt=''
									className='float-right mb-2 ml-6 w-36 rounded-md object-cover'
								/>
							)}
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
								{project.category} · {project.stack.join(", ")}
							</p>
							{/* Outside links (Live, Code) right under the title, as pills
							    (picked 2026-12-03). */}
							<TextLinks
								links={projectLinks(project)}
								className='mt-3'
							/>
							<PlainText
								text={project.description}
								className='mt-4'
							/>
							{/* "Read more →" after the text (MoreLink, same as Home's "View all"). */}
							{hasPage && (
								<MoreLink
									to={`/projects/${project.id}`}
									className='-mb-2'
								>
									Read more<span className='sr-only'> about {project.title}</span>
								</MoreLink>
							)}
						</li>
					);
				})}
			</ul>
		</>
	);
}
