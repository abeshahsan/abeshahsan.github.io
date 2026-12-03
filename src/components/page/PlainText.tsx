import { body } from "./styles";

// Shows a text field from the data files: paragraphs split by a blank line,
// lines starting with "- " as a list. Markdown stars (**bold**) are dropped,
// since the site uses no bold in running text. No library on purpose.

type Block = { kind: "p"; text: string } | { kind: "ul"; items: string[] };

function toBlocks(text: string): Block[] {
	const blocks: Block[] = [];
	for (const chunk of text.replace(/\*\*/g, "").split(/\n\s*\n/)) {
		const lines = chunk.split("\n").map((line) => line.trim()).filter(Boolean);
		let para: string[] = [];
		let items: string[] = [];
		const flushPara = () => {
			if (para.length) blocks.push({ kind: "p", text: para.join(" ") });
			para = [];
		};
		const flushList = () => {
			if (items.length) blocks.push({ kind: "ul", items });
			items = [];
		};
		for (const line of lines) {
			if (line.startsWith("- ")) {
				flushPara();
				items.push(line.slice(2));
			} else {
				flushList();
				para.push(line);
			}
		}
		flushPara();
		flushList();
	}
	return blocks;
}

export default function PlainText({ text, className = "" }: { text: string; className?: string }) {
	return (
		<div className={`space-y-3 ${body} ${className}`}>
			{toBlocks(text).map((block, i) =>
				block.kind === "p" ? (
					<p key={i}>{block.text}</p>
				) : (
					<ul
						key={i}
						className='list-disc space-y-1 pl-5 marker:text-grey-400 dark:marker:text-grey-500'
					>
						{block.items.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				),
			)}
		</div>
	);
}
