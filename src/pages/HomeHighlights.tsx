import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import MoreLink from "../components/page/MoreLink";
import { body, groupGap, h2, headingGap, meta, sectionGap, subheadingGap } from "../components/page/styles";

// Home sections (picked 2026-12-07, draft/decisions.md): "Highlights" (H3) and
// the About in groups (G2). The one-line texts and the "Web + ML" tags are
// placeholders; real lines come at content time.
// Two groups (Work, Personal projects). Each row is one link: thin border,
// rounded, tinted on hover, like the "Remote devices" rows you showed.
type Row = { title: string; to: string; line: string; side: string };

const highlightGroups: { label: string; more: { label: string; to: string }; rows: Row[] }[] = [
	{
		label: "Work",
		more: { label: "View all experience", to: "/experience" },
		rows: [
			{
				title: "AEROCheck",
				to: "/experience/imageqc",
				line: "Desktop app that finds clouds and shadows in aerial survey images.",
				side: "July 2026 – now",
			},
			{
				title: "RadiometryQC",
				to: "/experience/radiometryqc",
				line: "Desktop app that checks aerial images against the client's brightness and colour requirements.",
				side: "April – August 2026",
			},
		],
	},
	{
		label: "Personal projects",
		more: { label: "View project archive", to: "/projects" },
		rows: [
			{
				title: "End-to-End Semantic Segmentation",
				to: "/projects#end-to-end-semantic-segmentation",
				line: "A web app around three segmentation models: upload an image, get the masks back.",
				side: "Web + ML",
			},
			{
				title: "Sign Tutor AI",
				to: "/projects#sign-tutor-ai",
				line: "Desktop app for practising sign language, with a hand-sign detector our team trained.",
				side: "Desktop + ML",
			},
			{
				title: "PlayClassix",
				to: "/projects/playclassix",
				line: "Classic games in the browser, with real-time multiplayer. Live online.",
				side: "Web",
			},
			{
				title: "Inner Voices",
				to: "/projects#inner-voices",
				line: "A private journal app: offline first, with encrypted backups to Google Drive.",
				side: "Mobile",
			},
		],
	},
];

export function Highlights() {
	return (
		<section
			id='highlights'
			className={sectionGap}
		>
			<h2 className={h2}>Highlights</h2>
			<div className={`${headingGap} ${groupGap}`}>
				{highlightGroups.map((group) => (
					<div key={group.label}>
						<h3 className='text-sm font-semibold text-grey-900 dark:text-white'>{group.label}</h3>
						<ul className={`${subheadingGap} space-y-3`}>
							{group.rows.map((row) => (
								<li key={row.title}>
									<Link
										to={row.to}
										className='group flex items-center gap-4 rounded-lg border border-grey-200 px-4 py-3 transition-colors hover:border-accent-200 hover:bg-accent-50 dark:border-grey-800 dark:hover:border-accent-900 dark:hover:bg-accent-950/50'
									>
										<div className='min-w-0 flex-1'>
											<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
												<span className='font-medium text-grey-900 dark:text-white'>{row.title}</span>
												<span className={meta}>{row.side}</span>
											</div>
											<p className={`mt-1 text-sm ${body} text-grey-600 dark:text-grey-300`}>{row.line}</p>
										</div>
										<FiChevronRight
											aria-hidden='true'
											className='shrink-0 text-grey-400 group-hover:text-accent-600 dark:group-hover:text-accent-400'
										/>
									</Link>
								</li>
							))}
						</ul>
						{/* B1: plain text link under the rows, left-aligned (MoreLink). */}
						<MoreLink
							to={group.more.to}
							className='mt-1 -mb-2'
						>
							{group.more.label}
						</MoreLink>
					</div>
				))}
			</div>
		</section>
	);
}

// The About in groups, your format: groups inside About, each opened by a bold label
// ("Label: text"), no separate headings. The first group is the opening and
// has no label.
const groups: { label: string | null; from: number; to: number }[] = [
	{ label: null, from: 0, to: 2 },
	{ label: "My field", from: 2, to: 4 },
	{ label: "Outside work", from: 4, to: 6 },
];

export function GroupedAbout({ paragraphs }: { paragraphs: string[] }) {
	return (
		<div className={`${headingGap} ${groupGap} ${body}`}>
			{groups.map((group) => (
				<div
					key={group.from}
					className='space-y-4'
				>
					{paragraphs.slice(group.from, group.to).map((paragraph, i) => (
						<p key={paragraph.slice(0, 40)}>
							{i === 0 && group.label && (
								<strong className='font-semibold text-grey-900 dark:text-white'>{group.label}: </strong>
							)}
							{paragraph}
						</p>
					))}
				</div>
			))}
		</div>
	);
}
