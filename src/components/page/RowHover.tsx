// Clickable rows (Projects, the work projects on Experience; 2026-12-08,
// YouTube's video list as the example). The row is `group relative isolate`;
// its title link uses `rowLink`, stretched over the row (after:absolute), so
// the whole row opens the page with one Tab stop. Links that must stay
// separate (Live, Code) sit above it with `relative z-10`.
//
// RowHover is the row's hover background: past the row's edges (the same box
// as the link's focus ring), behind the content (-z-10 inside the row's own
// layer). No border: a soft glow in the accent (radial gradient) from the
// top-left corner, by the picture, fading into the fill.

export const rowLink =
	"focus-visible:outline-none after:absolute after:-inset-3 after:rounded-xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-accent-600 sm:after:-inset-4 dark:focus-visible:after:outline-accent-400";

// Gap between hover rows: 3px over the 48px list rule (sectionList), so the
// hover boxes (16px past each row) have air between them.
export const rowList = "space-y-[3.1875rem]";

export default function RowHover() {
	return (
		<div
			aria-hidden='true'
			className='absolute -inset-3 -z-10 rounded-xl bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklab,var(--color-accent-300)_55%,transparent),transparent_65%),linear-gradient(#efede8,#efede8)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:-inset-4 dark:bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklab,var(--color-accent-500)_30%,transparent),transparent_65%),linear-gradient(#222226,#222226)]'
		/>
	);
}
