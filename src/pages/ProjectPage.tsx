import { useParams } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import TextLinks from "../components/page/TextLinks";
import { body, meta } from "../components/page/styles";
import projects from "../data/projects.json";
import NotFound from "./NotFound";
import { projectLinks } from "./projectLinks";

// Personal project pages, /projects/<id>. Only projects with "page": true in
// src/data/projects.json get one.
export default function ProjectPage() {
	const { slug } = useParams();
	const project = projects.find((p) => p.id === slug && "page" in p && p.page);
	if (!project) return <NotFound />;

	return (
		<article>
			<PageHeading
				title={project.title}
				parent={{ title: "Projects", path: "/projects" }}
			/>
			<p className={`mt-2 ${meta}`}>
				{project.category} · {project.stack.join(", ")}
			</p>
			<TextLinks
				links={projectLinks(project)}
				className='mt-3'
			/>
			{project.image && (
				<img
					src={project.image}
					alt={`${project.title}, screenshot`}
					className='mt-8 w-full rounded'
				/>
			)}
			<p className={`mt-8 whitespace-pre-line ${body}`}>{project.description}</p>
		</article>
	);
}
