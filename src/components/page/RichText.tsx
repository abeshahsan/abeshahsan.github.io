import { Fragment, type ReactNode } from "react";
import Term from "./Term";
import { terms } from "./terms";

// One line of text from the data files, with two marks allowed:
// **bold** (rare: a key number) and [shown words](term:key) for a term with
// a card (terms.tsx). Everything else is plain text. No library on purpose.
const mark = /\*\*(.+?)\*\*|\[([^\]]+)\]\(term:(\w+)\)/g;

export default function RichText({ text }: { text: string }) {
	const parts: ReactNode[] = [];
	let last = 0;
	for (const m of text.matchAll(mark)) {
		const at = m.index ?? 0;
		if (at > last) parts.push(text.slice(last, at));
		if (m[1] !== undefined) {
			parts.push(
				<strong
					key={at}
					className='font-semibold text-grey-900 dark:text-white'
				>
					{m[1]}
				</strong>,
			);
		} else {
			const card = terms[m[3]];
			parts.push(
				card ? (
					<Term
						key={at}
						card={card}
					>
						{m[2]}
					</Term>
				) : (
					<Fragment key={at}>{m[2]}</Fragment>
				),
			);
		}
		last = at + m[0].length;
	}
	if (last < text.length) parts.push(text.slice(last));
	return <>{parts}</>;
}
