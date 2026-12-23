// Shared text styles for page content, so every page looks the same.
// Rules kept across the site (consistency check, 2026-12-03):
//   Hover: page navigation (navbar, phone menu, On this page) and icon
//     buttons (theme, copy) turn darker; links turn the accent.
//   Current page: dark text with an accent underline (navbar, phone menu);
//     current section in On this page: accent tint.
// Headings: clearly bigger than the 16-18 px body text, slightly tight letter
// spacing (reads sharper so; 2026-12-08, against the flat look).
export const h2 = "text-xl font-semibold tracking-tight text-grey-900 dark:text-white";
// The leading part of a meta line (project type on Projects): stronger than
// the grey meta text, not the accent (that is only for what you can click).
export const metaStrong = "font-medium text-grey-700 dark:text-grey-300";
// Small grey text (meta lines, labels, sidebar): grey-500 / dark grey-400.
// The footer uses grey-600: grey-500 is too light on its grey band.
export const meta = "text-sm text-grey-500 dark:text-grey-400";
export const body = "leading-relaxed";
// SPACING RULE, every page (your rule, 2026-12-07): a heading sits closer to
// its own content than to whatever ends before it. Each step is clearly
// bigger than the one before:
//   subheading -> its content 12px; heading -> its content 16px (also
//   paragraph -> paragraph); group -> group 24px; page title -> page
//   content 32px; section -> section 48px (also entry -> entry in a list of
//   jobs or projects).
// A heading's own meta line (date, company) sits right under it and belongs
// to it. Use these tokens, not raw margins, for these gaps. Checked on every
// page by site-check/spacing.mjs (part of the test run).
export const subheadingGap = "mt-3";
export const headingGap = "mt-4";
export const groupGap = "space-y-6";
export const titleGap = "mt-8";
export const sectionGap = "mt-12";
export const sectionList = "space-y-12";
// Between sections of a different kind, one step more (64px): the thesis
// above the personal projects on Projects (2026-12-15, "a space from the others").
export const partGap = "mt-16";
// The soft panel behind the three thesis pictures (Projects and the thesis
// page): the grey of the empty picture tiles, so the black mask doesn't merge
// into the dark page (2026-12-15).
export const thesisPanel = "rounded-lg bg-grey-100 p-2 sm:p-3 dark:bg-grey-800/60";
// Picture edge (2026-12-23): a faint line just inside a picture's edge, so a
// dark screenshot doesn't merge into the dark page, or a white one into the
// light page. See-through, so it hardly shows on other pictures. An outline,
// not a border: it takes no room, so the picture keeps its exact width (a
// resized one gets blurry, see Gallery.tsx). Picture.tsx puts it on every
// picture; pages don't add it themselves.
export const pictureEdge =
	"outline-1 -outline-offset-1 outline-black/12 dark:outline-white/18";
export const accentLink = "text-accent-700 hover:underline dark:text-accent-400";
// Badge (project type on Projects, 2026-12-08): a label, not a link, so no
// accent and no hover; page background with a soft border.
export const tag =
	"inline-flex items-center rounded-full border border-grey-200 px-2.5 py-0.5 text-xs font-medium text-grey-600 dark:border-grey-700 dark:text-grey-400";
// Link pill (Live, Code, CV): accent tint, always visible (picked 2026-12-03).
export const pill =
	"inline-flex items-center rounded-full bg-accent-100 px-3 py-1 text-sm font-medium text-accent-800 hover:bg-accent-200 dark:bg-accent-950 dark:text-accent-300 dark:hover:bg-accent-900";
// Tap area (2026-12-11, navigation notes item 13): an invisible box at least
// 44 x 44 px, centred on a small control, so a finger hits it easily. The
// control looks the same. Needs room around it (no neighbour within the
// extra); not for links inside running text.
export const tapArea =
	"relative after:absolute after:top-1/2 after:left-1/2 after:h-[max(100%,44px)] after:w-[max(100%,44px)] after:-translate-x-1/2 after:-translate-y-1/2 after:content-['']";
