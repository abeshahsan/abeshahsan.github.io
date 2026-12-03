import type { IconType } from "react-icons";
import ExternalMark from "./ExternalMark";
import { pill } from "./styles";

export type PillLink = { label: string; href: string; icon?: IconType };

// A row of link pills ("Live", "Code", ...), all leaving the site, so each
// gets the ↗ mark. An optional icon goes before the label.
export default function TextLinks({ links, className = "" }: { links: PillLink[]; className?: string }) {
	if (links.length === 0) return null;
	return (
		<p className={`flex flex-wrap gap-2 ${className}`}>
			{links.map(({ label, href, icon: Icon }) => (
				<a
					key={href}
					href={href}
					className={pill}
				>
					{Icon && (
						<Icon
							className='mr-1.5 h-3.5 w-3.5'
							aria-hidden='true'
						/>
					)}
					{label}
					<ExternalMark />
				</a>
			))}
		</p>
	);
}
