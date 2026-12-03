// "Live" and "Code" links of a project in src/data/projects.json.
export function projectLinks(project: { github?: string | null; demo?: string | null }) {
	const links: { label: string; href: string }[] = [];
	if (project.demo) links.push({ label: "Live", href: project.demo });
	if (project.github) links.push({ label: "Code", href: project.github });
	return links;
}
