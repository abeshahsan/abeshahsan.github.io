import type { MouseEvent } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";
import { backPath, samePage } from "../site/backPath";
import { accentLink } from "./styles";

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
const trailLink = accentLink;

// Heading at the top of every page. Also sets the browser tab title.
export default function PageHeading({ title, shortTitle, parent, tabTitle, id }: Props) {
	usePageTitle(tabTitle ?? shortTitle ?? title);
	const navigate = useNavigate();
	const { key } = useLocation();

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
		<header id={id}>
			{parent && (
				<div className='mb-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-grey-500 dark:text-grey-400'>
					{/* A button-like area (2026-12-08, you asked): soft accent tint,
					    32 px tall, darker tint on hover. rounded-md, not a pill:
					    pills are for outside links (Live, Code). */}
					<Link
						to={parent.path}
						onClick={goBack}
						className='inline-flex items-center gap-1.5 rounded-md bg-accent-50 px-3 py-1.5 font-medium text-accent-700 transition-colors hover:bg-accent-100 dark:bg-accent-950/50 dark:text-accent-400 dark:hover:bg-accent-950'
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
			<h1 className='text-3xl font-semibold tracking-tight text-grey-900 dark:text-white'>{title}</h1>
		</header>
	);
}
