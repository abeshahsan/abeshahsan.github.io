import pages from "../../data/pages.json";

export type Section = (typeof pages.sections)[number];

// Current page, or its parent: /projects/playclassix marks Projects,
// /experience/imageqc marks Experience. Used by the Navbar and the Sidebar.
export function isActive(section: Section, pathname: string) {
	if (section.path === "/") return pathname === "/";
	return pathname === section.path || pathname.startsWith(section.path + "/");
}
