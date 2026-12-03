export type ThemeMode = "light" | "dark";

export interface SkillGroup {
	title: string;
	skills: string[];
	// Kept here but not shown yet; move a name into "skills" to show it.
	hidden?: string[];
}

export interface Project {
	id: string;
	title: string;
	description: string;
	stack: string[];
	github?: string;
	demo?: string | null;
	image?: string | null;
	category?: string;
	categoryId?: string;
}

export interface ContactFormValues {
	name: string;
	email: string;
	message: string;
}

