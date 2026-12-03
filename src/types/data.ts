export type ThemeMode = "light" | "dark";

export interface SkillGroup {
	title: string;
	skills: string[];
	// Kept here but not shown yet; move a name into "skills" to show it.
	hidden?: string[];
}
