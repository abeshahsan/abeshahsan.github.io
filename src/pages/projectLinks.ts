import { FiGithub } from "react-icons/fi";
import type { PillLink } from "../components/page/TextLinks";

// "Live" and "Code" links of a project in src/data/projects.json.
// Code links all go to GitHub, so they get the GitHub icon.
export function projectLinks(project: { github?: string | null; demo?: string | null }) {
	const links: PillLink[] = [];
	if (project.demo) links.push({ label: "Live", href: project.demo });
	if (project.github) links.push({ label: "Code", href: project.github, icon: FiGithub });
	return links;
}
