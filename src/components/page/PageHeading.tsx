import { type MouseEvent, useEffect, useRef, useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";
import { backPath, samePage } from "../site/backPath";
import { accentLink, tapArea } from "./styles";

type Props = {
	title: string;
	// Sub-pages: the page above, shown as a trail ("Experience / ImageQC").
	parent?: { title: string; path: string };
	// Short name for the trail and the browser tab, when the title is long.
	shortTitle?: string;
	// Browser tab title, if it should differ from the heading. "" = name only.
	tabTitle?: string;
	// Anchor for "On this page", when the heading is one of its sections.
	id?: string;
};

// A plain left click; Ctrl/Cmd/Shift/middle click keep their usual meaning
// (open the link in a new tab or window).
const plainClick = (event: MouseEvent) =>
	event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

// Clickable parts of the trail in the link colour (2026-12-08, you asked);
// the current page stays grey.
// tapArea: 44 px tall to tap (2026-12-11); the bar is 48 px, so it fits.
const trailLink = `${accentLink} ${tapArea}`;

// Heading at the top of every page. Also sets the browser tab title.
export default function PageHeading({ title, shortTitle, parent, tabTitle, id }: Props) {
	usePageTitle(tabTitle ?? shortTitle ?? title);
	const navigate = useNavigate();
	const { key } = useLocation();
	const [stuck, setStuck] = useState(false);

	// Sub-pages (2026-12-08, you asked): "Back" does what the browser's back
	// button does, so the page before opens where you left it. With no page of
	// this site before (direct load, new tab), it opens the parent page.
	// The trail's parent link goes back the same way when the parent is the
	// page you came from; otherwise it opens the parent fresh, at the top.
	// Decided at click time: SiteLayout writes down the page before only after
	// this page has drawn.
	const goBack = (event: MouseEvent) => {
		if (!plainClick(event) || backPath(key) === undefined) return;
		event.preventDefault();
		navigate(-1);
	};
	const goUp = (event: MouseEvent) => {
		const back = backPath(key);
		if (!parent || !plainClick(event) || back === undefined || !samePage(back, parent.path)) return;
		event.preventDefault();
		navigate(-1);
	};

	return (
		<>
			{/* Sticky under the navbar (2026-12-10, you asked), so Back and the
			    trail stay in reach on long pages. Outside <header>: a sticky box
			    only sticks inside its parent, and the header ends after the h1.
			    The paper background hides the page scrolling under it, and runs
			    16px past the column on each side so a row's hover glow doesn't
			    show beside it. The line under it shows once it sticks (sentinel
			    above it). z-[5]: under the navbar and the phone menu (z-10),
			    over rows (z-[1]). -mt-[9px] (8px plus the sentinel's 1px) and the 8px padding keep the page top
			    and the 8px gap to the h1 as before (-mb-px: its line). */}
			{parent && <StuckSentinel onChange={setStuck} />}
			{parent && (
				<div
					data-crumb-bar
					className={`sticky top-16 z-[5] -mx-4 -mt-[9px] -mb-px flex flex-wrap items-center gap-x-4 gap-y-2 border-b bg-paper px-4 py-2 text-sm text-grey-500 transition-colors duration-200 dark:bg-night dark:text-grey-400 ${
						stuck ? "border-grey-200 dark:border-grey-800" : "border-transparent"
					}`}
				>
					{/* A button-like area (2026-12-08, you asked): soft accent tint,
					    32 px tall, darker tint on hover. rounded-md, not a pill:
					    pills are for outside links (Live, Code). */}
					<Link
						to={parent.path}
						onClick={goBack}
						// z-[1]: on narrow phones the trail wraps under Back and
						// their tap areas meet; Back's own box stays Back's.
						className={`${tapArea} z-[1] inline-flex items-center gap-1.5 rounded-md bg-accent-50 px-3 py-1.5 font-medium text-accent-700 transition-colors hover:bg-accent-100 dark:bg-accent-950/50 dark:text-accent-400 dark:hover:bg-accent-950`}
					>
						<FiArrowLeft aria-hidden='true' />
						Back
					</Link>
					{/* A breadcrumb list (nav + ol): each part is its own item, so the
					    link is not a coloured word inside a line of text (axe A1). */}
					<nav aria-label='Breadcrumb'>
						<ol className='flex flex-wrap items-center'>
							<li>
								<Link
									to={parent.path}
									onClick={goUp}
									className={trailLink}
								>
									{parent.title}
								</Link>
							</li>
							<li
								className='mx-2'
								aria-hidden='true'
							>
								/
							</li>
							<li aria-current='page'>{shortTitle ?? title}</li>
						</ol>
					</nav>
				</div>
			)}
			<header id={id}>
				<h1 className='text-3xl font-semibold tracking-tight text-grey-900 dark:text-white'>{title}</h1>
			</header>
		</>
	);
}

// A 1px mark at the bar's normal place (8px under its top): once it
// passes 72px (navbar 64 + 8), the bar has stuck.
function StuckSentinel({ onChange }: { onChange: (stuck: boolean) => void }) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const el = ref.current;
		if (!el) return undefined;
		const observer = new IntersectionObserver(([entry]) => onChange(!entry.isIntersecting), {
			rootMargin: "-72px 0px 0px 0px",
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, [onChange]);
	return (
		<div
			ref={ref}
			aria-hidden='true'
			className='h-px'
		/>
	);
}
