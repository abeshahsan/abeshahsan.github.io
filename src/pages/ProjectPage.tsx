import { useParams } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import PlainText from "../components/page/PlainText";
import TextLinks from "../components/page/TextLinks";
import { meta, titleGap } from "../components/page/styles";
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
				// Trail and browser tab use the short name, if the project has one.
				shortTitle={"shortTitle" in project ? project.shortTitle : undefined}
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
					className={`${titleGap} w-full rounded-md`}
				/>
			)}
			<PlainText
				text={project.description}
				className={titleGap}
			/>
		</article>
	);
}
