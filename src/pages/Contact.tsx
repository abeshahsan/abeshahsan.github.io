import { FaEnvelope } from "react-icons/fa";
import CopyButton from "../components/page/CopyButton";
import MessageForm from "../components/page/MessageForm";
import PageHeading from "../components/page/PageHeading";
import { h2, headingGap, sectionGap, titleGap } from "../components/page/styles";
import { contactLinks, email } from "../components/site/links";

// Contact page: email first (plain text with a copy button, no mailto;
// picked 2026-12-03), then the other profiles as links; under them, a form
// that sends me a message by email (Formspree, see MessageForm).
// Links: src/components/site/links.ts.

const icon = "h-4 w-4 shrink-0 text-grey-500 dark:text-grey-400";
const siteName = "w-20 shrink-0 text-sm text-grey-500 dark:text-grey-400";

export default function Contact() {
	return (
		<>
			<PageHeading title='Contact' />
			<ul className={`${titleGap} space-y-4`}>
				<li className='flex items-center gap-3'>
					<FaEnvelope
						className={icon}
						aria-hidden='true'
					/>
					<span className={siteName}>Email</span>
					<span className='flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1'>
						<span className='font-medium break-all text-grey-900 dark:text-white'>{email}</span>
						<CopyButton text={email} />
					</span>
				</li>
				{contactLinks
					.filter((link) => link.label !== "Email")
					.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className='group flex items-center gap-3'
							>
								<link.icon
									className={`${icon} group-hover:text-accent-700 dark:group-hover:text-accent-400`}
									aria-hidden='true'
								/>
								<span className={siteName}>{link.label}</span>
								<span className='font-medium text-accent-700 group-hover:underline dark:text-accent-400'>
									{link.name}
								</span>
							</a>
						</li>
					))}
			</ul>

			<section className={sectionGap}>
				<h2
					className={h2}
				>
					Send a message
				</h2>
				<div className={headingGap}>
					<MessageForm />
				</div>
			</section>
		</>
	);
}
