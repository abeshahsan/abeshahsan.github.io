// Design lab (dev only, src/dev/DesignLab.tsx) hooks: "lnk" marks in-text
// accent links, "lab-meta" marks meta text. Remove once the lab is done.
// Shared text styles for page content, so every page looks the same.
export const h2 = "text-lg font-semibold text-grey-900 dark:text-white";
export const meta = "lab-meta text-sm text-grey-500 dark:text-grey-400";
export const body = "leading-relaxed";
export const accentLink = "lnk text-accent-700 hover:underline dark:text-accent-400";
// Link pill (Live, Code, Read more): accent tint, always visible (picked 2026-12-03).
export const pill =
	"inline-flex items-center rounded-full bg-accent-100 px-3 py-1 text-sm font-medium text-accent-800 hover:bg-accent-200 dark:bg-accent-950 dark:text-accent-300 dark:hover:bg-accent-900";
