import { FiChevronRight } from "react-icons/fi";

// Clickable rows (Projects, the work projects on Experience, Home's
// Highlights; 2026-12-08,
// YouTube's video list as the example). The row uses `rowItem` (below);
// its title link uses `rowLink`, stretched over the row (after:absolute), so
// the whole row opens the page with one Tab stop. Links that must stay
// separate (Live, Code) sit above it with `relative z-10`.
//
// RowHover is the row's hover background: past the row's edges (the same box
// as the link's focus ring), behind the content (-z-10 inside the row's own
// layer). No border: a soft glow in the accent (radial gradient) from the
// top-left corner, by the picture, fading into the fill.
//
// Touch screens have no hover, so the same background shows while a finger
// is on the row, also while that finger scrolls the page, until it lifts
// (2026-12-10; your call: landing on a row while scrolling should show it).
// main.tsx sets `data-pressed` on the row (`row-item`) for that; pressing
// Live/Code doesn't. It fades in 100 ms after the finger lands, so a quick tap
// that opens the page doesn't flash first. After a scroll it stays at least
// 450 ms from when the finger landed, so a fast flick still shows it (main.tsx).
// The phone's long-press menu stays.
//
// A term in the row's text (Term.tsx, class `term`) is its own control: no
// glow while the pointer is on the word or its card, nor while the card is
// open (a click in the row then only closes the card). An open card also
// brings its row forward, as hover and focus do (2026-12-10).

// The row itself (the `li`), on both pages; each page adds its own layout.
// A hovered or focused row comes forward, so a term card opening downwards
// isn't covered by the next row. z-[1] is enough for that, and it stays under
// the site's layers: the navbar and the phone menu (z-10), the phone
// "On this page" panel (z-[5]). With z-10 the row was drawn over the navbar
// while scrolling (same z, later in the page; fixed 2026-12-10).
export const rowItem = "row-item group relative isolate hover:z-[1] focus-within:z-[1] has-[.term[data-open]]:z-[1]";

// `row-link` marks the row's own link, so main.tsx can tell it from Live/Code.
const rowLinkBase =
	"row-link focus-visible:outline-none after:absolute after:rounded-xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-accent-600 dark:focus-visible:after:outline-accent-400";
export const rowLink = `${rowLinkBase} after:-inset-3 sm:after:-inset-4`;

// Gap between hover rows: 3px over the 48px list rule (sectionList), so the
// hover boxes (16px past each row) have air between them.
export const rowList = "space-y-[3.1875rem]";

// Boxed rows (2026-12-10): each row in a faded border. Only Home's
// Highlights (a few picked items, chevron on the right); full lists
// (Experience, Projects) stay open, without boxes (your call, 2026-12-10).
// The border is the row's own (each page gives the row its padding), so it
// stays inside the text column. On hover or press the border fades out and
// the same glow as the other rows fills the box, over the border's 1px
// (RowHover boxed: -inset-px).
export const rowLinkBoxed = `${rowLinkBase} after:-inset-px`;
export const rowFrame =
	"rounded-xl border border-grey-200/70 transition-colors duration-200 hover:border-transparent data-pressed:border-transparent data-pressed:duration-75 data-pressed:delay-100 dark:border-grey-800/70 dark:hover:border-transparent";

const glow =
	"rounded-xl bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklab,var(--color-accent-300)_55%,transparent),transparent_65%),linear-gradient(#efede8,#efede8)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-data-pressed:opacity-100 group-data-pressed:duration-75 group-data-pressed:delay-100 group-has-[.term:hover]:opacity-0! group-has-[.term[data-open]]:opacity-0! dark:bg-[radial-gradient(ellipse_at_top_left,color-mix(in_oklab,var(--color-accent-500)_30%,transparent),transparent_65%),linear-gradient(#222226,#222226)]";

export default function RowHover({ boxed = false }: { boxed?: boolean }) {
	return (
		<div
			aria-hidden='true'
			className={`absolute -z-10 ${boxed ? "-inset-px" : "-inset-3 sm:-inset-4"} ${glow}`}
		/>
	);
}

// Touch screens only (can't hover): a chevron after the title, the phone sign
// for "opens a page" (2026-12-10, option A). Inside the title link, hidden from
// screen readers. The no-break space keeps it on the line of the last word.
export function RowChevron() {
	return (
		<span
			aria-hidden='true'
			className='hidden [@media(hover:none)]:inline'
		>
			{"\u00A0"}
			<FiChevronRight className='inline h-[0.9em] w-[0.9em] align-[-0.1em] text-grey-400 dark:text-grey-500' />
		</span>
	);
}
