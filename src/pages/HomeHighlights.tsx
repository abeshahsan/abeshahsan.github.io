import { Link } from "react-router-dom";
import MoreLink from "../components/page/MoreLink";
import Picture from "../components/page/Picture";
import { FiChevronRight } from "react-icons/fi";
import RowHover, { rowFrame, rowItem, rowLinkBoxed } from "../components/page/RowHover";
import { body, groupGap, h2, headingGap, meta, sectionGap, subheadingGap } from "../components/page/styles";
import pages from "../data/pages.json";
import projects from "../data/projects.json";

// Home sections (picked 2026-12-07, draft/decisions.md): "Highlights" (H3) and
// the About in groups (G2). The one-line texts and the "Web + ML" tags are
// placeholders; real lines come at content time.
// Two groups (Work, Personal projects). Each row opens a page (2026-12-10):
// a faded border with a chevron on the right, as before; the hover and press
// glow of the Experience and Projects rows, and the border fades out on hover
// (RowHover's boxed variant).
type Row = { title: string; to: string; line: string; side: string };

// Each row's picture, from the data the other pages use (no copy here): a
// work project's tile (pages.json "thumb"; a centred logo, so centred), a
// personal project's list picture (projects.json "thumb", else "image"; a
// screenshot, so its top shows, as on Projects). Found by the row's link.
const pictureOf = (to: string) => {
	const id = to.split(/[/#]/).pop();
	const work = pages.work.find((page) => page.slug === id);
	if (work && "thumb" in work) return { src: work.thumb, fit: "object-center" };
	const project = projects.find((p) => p.id === id) as { thumb?: string; image?: string | null } | undefined;
	return { src: project?.thumb ?? project?.image ?? undefined, fit: "object-top" };
};

// Small picture (2026-12-10): flush with the box's left edge, as tall as the
// row (absolute, so the text sets the row's height). 1px less rounding than
// the box, which sits inside its border.
// eager: rows on the first screen start loading with the page, not after
// the CSS (lazy pictures wait for the layout).
function RowPicture({ to, eager }: { to: string; eager: boolean }) {
	const { src, fit } = pictureOf(to);
	return (
		// 96px wide, 112px from 375px (2026-12-10): on phones the chevron sits
		// after the title, and its column went to the picture.
		<div className='relative w-24 shrink-0 min-[375px]:w-28'>
			{/* Covers a box about 112 x 90 px, so a 16:10 picture is shown up
			    to about 200px wide. */}
			<Picture
				src={src}
				sizes='200px'
				max={640}
				alt=''
				loading={eager ? "eager" : "lazy"}
				className={`absolute inset-0 h-full w-full rounded-l-[11px] object-cover ${fit}`}
			/>
		</div>
	);
}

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
				title: "VS-Leet",
				to: "/projects/vs-leet",
				line: "A VS Code extension for LeetCode: browse problems, run the test cases and submit from the editor.",
				side: "Desktop",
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
				{highlightGroups.map((group, g) => (
					<div key={group.label}>
						<h3 className='text-sm font-semibold text-grey-900 dark:text-white'>{group.label}</h3>
						<ul className={`${subheadingGap} space-y-3`}>
							{group.rows.map((row, i) => (
								<li
									key={row.title}
									className={`${rowItem} ${rowFrame} flex items-stretch`}
								>
									<RowHover boxed />
									<RowPicture
										to={row.to}
										eager={g === 0 && i < 2}
									/>
									<div className='min-w-0 flex-1 py-3 pr-4 pl-4 sm:pr-0'>
										<div className='flex flex-wrap items-baseline justify-between gap-x-4'>
											<h4 className='font-medium text-grey-900 dark:text-white'>
												<Link
													to={row.to}
													className={rowLinkBoxed}
												>
													{row.title}
													{/* Phones: the chevron after the title (as on
													    Experience and Projects); from 640px it sits
													    at the right edge. */}
													<span
														aria-hidden='true'
														className='sm:hidden'
													>
														{" "}
														<FiChevronRight className='inline h-[0.9em] w-[0.9em] align-[-0.1em] text-grey-400 group-data-pressed:text-accent-600 dark:text-grey-500 dark:group-data-pressed:text-accent-400' />
													</span>
												</Link>
											</h4>
											<span className={meta}>{row.side}</span>
										</div>
										<p className={`mt-1 text-sm ${body} text-grey-600 dark:text-grey-300`}>{row.line}</p>
									</div>
									<FiChevronRight
										aria-hidden='true'
										className='mx-4 hidden shrink-0 self-center text-grey-400 sm:block group-hover:text-accent-600 group-data-pressed:text-accent-600 dark:group-hover:text-accent-400 dark:group-data-pressed:text-accent-400'
									/>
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
