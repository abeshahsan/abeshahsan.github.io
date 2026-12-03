import { Link } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import PlainText from "../components/page/PlainText";
import TextLinks from "../components/page/TextLinks";
import { accentLink, h2, meta } from "../components/page/styles";
import projects from "../data/projects.json";
import { projectLinks } from "./projectLinks";

// Projects page: every personal project, as a plain list.
// List: src/data/projects.json. Projects with "page": true also get their own
// page at /projects/<id>.
export default function Projects() {
	return (
		<>
			<PageHeading title='Projects' />
			<ul className='mt-8 space-y-12'>
				{projects.map((project) => {
					const hasPage = "page" in project && project.page;
					return (
						<li key={project.id}>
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
							<PlainText
								text={project.description}
								className='mt-3'
							/>
							<div className='mt-3 flex flex-wrap items-baseline gap-x-5'>
								{hasPage && (
									<Link
										to={`/projects/${project.id}`}
										className={`text-sm font-medium ${accentLink}`}
									>
										Read more
									</Link>
								)}
								<TextLinks links={projectLinks(project)} />
							</div>
						</li>
					);
				})}
			</ul>
		</>
	);
}
