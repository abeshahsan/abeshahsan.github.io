import pages from "../../data/pages.json";

export type Section = (typeof pages.sections)[number];

// Pages shown in the navbar and the phone menu. Pages with a "parent"
// are reached from their parent page instead (none now: /thesis under Home
// was the only one; the thesis is at /projects/thesis since 2026-12-15).
export const pageList = pages.sections.filter((section) => !("parent" in section));

// Current page, or its parent: /projects/playclassix marks Projects,
// /experience/imageqc marks Experience; a page with a "parent" in pages.json
// marks its parent. Used by the Navbar and the Sidebar.
export function isActive(section: Section, pathname: string) {
	const path = pathname.replace(/\/+$/, "") || "/";
	if (pages.sections.some((s) => s.path === path && "parent" in s && s.parent === section.path)) return true;
	if (section.path === "/") return path === "/";
	return pathname === section.path || pathname.startsWith(section.path + "/");
}
