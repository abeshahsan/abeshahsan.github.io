import { Fragment } from "react";
import MetaDot from "./MetaDot";
import { meta } from "./styles";

// Work projects' meta line (2026-12-10), like the Projects rows' line: the
// fields first, then the tools, the two groups split by a small dot.
// Data: "fields" and "stack" in pages.json ("work").
export default function WorkStack({
	fields,
	stack,
	className = "",
}: {
	fields?: string[];
	stack?: string[];
	className?: string;
}) {
	const parts = [fields?.join(", "), stack?.join(", ")].filter(Boolean);
	if (parts.length === 0) return null;
	return (
		<p className={`${className} ${meta}`}>
			{parts.map((part, i) => (
				<Fragment key={part}>
					{i > 0 && <MetaDot />}
					{part}
				</Fragment>
			))}
		</p>
	);
}
