import { useState, type FormEvent } from "react";
import { email, messageFormHref } from "../site/links";

// "Send a message" form on the Contact page (picked 2026-12-03, K1). Posts to
// Formspree, which emails the message to me; replies go to the address the
// sender types. With JavaScript it sends in place; without it the browser
// posts the form and Formspree shows its own thank-you page.
// _gotcha: hidden spam trap (bots fill it, Formspree drops those).

type Status = "idle" | "sending" | "sent" | "failed";

const label = "block text-sm text-grey-600 dark:text-grey-400";
const field =
	"mt-1.5 block w-full rounded-md border border-grey-500 bg-transparent px-3 py-2 text-grey-900 focus:border-accent-700 focus:outline-1 focus:outline-accent-700 dark:text-white dark:focus:border-accent-400 dark:focus:outline-accent-400";

export default function MessageForm() {
	const [status, setStatus] = useState<Status>("idle");

	async function send(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setStatus("sending");
		try {
			const response = await fetch(messageFormHref, {
				method: "POST",
				body: new FormData(event.currentTarget),
				headers: { Accept: "application/json" },
			});
			setStatus(response.ok ? "sent" : "failed");
		} catch {
			setStatus("failed");
		}
	}

	if (status === "sent") {
		return <p role='status'>Thank you, your message is sent. I will reply by email.</p>;
	}

	return (
		<form
			action={messageFormHref}
			method='POST'
			onSubmit={send}
			className='max-w-md space-y-5'
		>
			<input
				type='hidden'
				name='_subject'
				value='Message from abeshahsan.github.io'
			/>
			<input
				type='text'
				name='_gotcha'
				tabIndex={-1}
				autoComplete='off'
				className='hidden'
			/>
			<label className={label}>
				Name
				<input
					type='text'
					name='name'
					required
					autoComplete='name'
					className={field}
				/>
			</label>
			<label className={label}>
				Email
				<input
					type='email'
					name='email'
					required
					autoComplete='email'
					className={field}
				/>
			</label>
			<label className={label}>
				Message
				<textarea
					name='message'
					required
					rows={5}
					className={field}
				/>
			</label>
			<div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
				<button
					type='submit'
					disabled={status === "sending"}
					className='rounded-md bg-accent-700 px-4 py-2 text-sm font-medium text-white hover:bg-accent-800 disabled:opacity-60 dark:bg-accent-400 dark:text-grey-950 dark:hover:bg-accent-300'
				>
					{status === "sending" ? "Sending…" : "Send"}
				</button>
				{status === "failed" && (
					<p
						role='alert'
						className='text-sm'
					>
						Could not send it. Please email me at {email}.
					</p>
				)}
			</div>
		</form>
	);
}
