import { FiGithub, FiGlobe } from "react-icons/fi";
import type { PillLink } from "../components/page/TextLinks";

// "Live" and "Code" links of a project in src/data/projects.json.
// Code links all go to GitHub, so they get the GitHub icon; Live links (a
// running website) get a globe.
export function projectLinks(project: { github?: string | null; demo?: string | null }) {
	const links: PillLink[] = [];
	if (project.demo) links.push({ label: "Live", href: project.demo, icon: FiGlobe });
	if (project.github) links.push({ label: "Code", href: project.github, icon: FiGithub });
	return links;
}
