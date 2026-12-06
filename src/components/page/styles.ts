// Shared text styles for page content, so every page looks the same.
// Rules kept across the site (consistency check, 2026-12-03):
//   Hover: page navigation (navbar, phone menu, On this page) and icon
//     buttons (theme, copy) turn darker; links turn the accent.
//   Current page: dark text with an accent underline (navbar, phone menu);
//     current section in On this page: accent tint.
export const h2 = "text-lg font-semibold text-grey-900 dark:text-white";
// Small grey text (meta lines, labels, sidebar): grey-500 / dark grey-400.
// The footer uses grey-600: grey-500 is too light on its grey band.
export const meta = "text-sm text-grey-500 dark:text-grey-400";
export const body = "leading-relaxed";
// Spacing scale (Home first, 2026-12-07; other pages later). Each step is
// clearly bigger than the one before, so a heading sits closer to its
// content than to the section above it:
//   subheading -> its content 12px; heading -> its content 16px (also
//   paragraph -> paragraph); group -> group 24px; section -> section 48px.
export const subheadingGap = "mt-3";
export const headingGap = "mt-4";
export const groupGap = "space-y-6";
export const sectionGap = "mt-12";
export const accentLink = "text-accent-700 hover:underline dark:text-accent-400";
// Link pill (Live, Code, CV): accent tint, always visible (picked 2026-12-03).
export const pill =
	"inline-flex items-center rounded-full bg-accent-100 px-3 py-1 text-sm font-medium text-accent-800 hover:bg-accent-200 dark:bg-accent-950 dark:text-accent-300 dark:hover:bg-accent-900";
