import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

// A text link to another page of the site, with an arrow: "View all
// experience →" on Home, "Read more →" under a summary (L1 + W1, picked
// 2026-12-07: one look for every "go to a page" link). The padding makes the
// click area bigger (36px tall) and the negative side margin keeps the text
// in line with the text above; a soft tint on hover, only as wide as the
// link, so it never reads as a row. Vertical margins are set where it is
// used (pass -mb-2 to cancel the bottom padding).
export default function MoreLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
	return (
		<Link
			to={to}
			className={`-mx-2 flex w-fit items-center gap-1 rounded-md px-2 py-2 text-sm font-medium text-accent-700 transition-colors hover:bg-accent-50 dark:text-accent-400 dark:hover:bg-accent-950/50 ${className}`}
		>
			{children}
			<FiArrowRight aria-hidden='true' />
		</Link>
	);
}
