import { useEffect, useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

// Small "Copy" button next to a value (the email address on the Contact page,
// picked 2026-12-03). Says "Copied" with a check mark for 2 s after a click.
export default function CopyButton({ text }: { text: string }) {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(false), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
		} catch {
			// Clipboard blocked: the address is plain text, it can still be selected.
		}
	}

	const Icon = copied ? FaCheck : FaRegCopy;
	return (
		<button
			type='button'
			onClick={copy}
			className='inline-flex items-center gap-1.5 text-sm text-grey-500 hover:text-accent-700 dark:text-grey-400 dark:hover:text-accent-400'
		>
			<Icon
				className='h-3.5 w-3.5'
				aria-hidden='true'
			/>
			<span aria-live='polite'>{copied ? "Copied" : "Copy"}</span>
		</button>
	);
}
