import { FiGlobe } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import type { PillLink } from "../components/page/TextLinks";

// "Live" and "Code" links of a project in src/data/projects.json.
// Code links all go to GitHub, so they get the GitHub logo (Simple Icons,
// the same logo as in the sidebar, footer and Contact); Live links (a
// running website) get a globe.
export function projectLinks(project: { github?: string | null; demo?: string | null }) {
	const links: PillLink[] = [];
	if (project.demo) links.push({ label: "Live", href: project.demo, icon: FiGlobe });
	if (project.github) links.push({ label: "Code", href: project.github, icon: SiGithub });
	return links;
}
