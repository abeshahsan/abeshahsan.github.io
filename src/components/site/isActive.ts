import pages from "../../data/pages.json";

export type Section = (typeof pages.sections)[number];

// Pages shown in the navbar and the phone menu. Pages with a "parent"
// (like /thesis under Home) are reached from their parent page instead.
export const pageList = pages.sections.filter((section) => !section.parent);

// Current page, or its parent: /projects/playclassix marks Projects,
// /experience/imageqc marks Experience, /thesis marks Home (its "parent" in
// pages.json). Used by the Navbar and the Sidebar.
export function isActive(section: Section, pathname: string) {
	const path = pathname.replace(/\/+$/, "") || "/";
	if (pages.sections.some((s) => s.path === path && s.parent === section.path)) return true;
	if (section.path === "/") return path === "/";
	return pathname === section.path || pathname.startsWith(section.path + "/");
}
