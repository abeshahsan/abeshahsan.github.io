import ExternalMark from "./ExternalMark";
import { pill } from "./styles";

// A row of link pills ("Live", "Code", ...), all leaving the site, so each
// gets the ↗ mark. Extra pills (e.g. "Read more", inside the site) go first
// as children.
export default function TextLinks({
	links,
	className = "",
	children,
}: {
	links: { label: string; href: string }[];
	className?: string;
	children?: React.ReactNode;
}) {
	if (links.length === 0 && !children) return null;
	return (
		<p className={`flex flex-wrap gap-2 ${className}`}>
			{children}
			{links.map((link) => (
				<a
					key={link.href}
					href={link.href}
					className={pill}
				>
					{link.label}
					<ExternalMark />
				</a>
			))}
		</p>
	);
}
