import { useEffect, useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

// Small copy button next to a value (the email address on the Contact page,
// picked 2026-12-03). Icon only (2026-12-03); the name shows on hover and is
// read by screen readers. A check mark for 2 s after a click.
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
			aria-label='Copy'
			title={copied ? "Copied" : "Copy"}
			className={`-m-1.5 inline-flex items-center p-1.5 ${
				copied
					? "text-accent-700 dark:text-accent-400"
					: "text-grey-500 hover:text-accent-700 dark:text-grey-400 dark:hover:text-accent-400"
			}`}
		>
			<Icon
				className='h-4 w-4'
				aria-hidden='true'
			/>
			<span
				aria-live='polite'
				className='sr-only'
			>
				{copied ? "Copied" : ""}
			</span>
		</button>
	);
}
