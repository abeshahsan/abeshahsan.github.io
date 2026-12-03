import { Link } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";

type Props = {
	title: string;
	// Sub-pages: the page above, shown as a trail ("Experience / ImageQC").
	parent?: { title: string; path: string };
	// Short name for the trail and the browser tab, when the title is long.
	shortTitle?: string;
	// Browser tab title, if it should differ from the heading. "" = name only.
	tabTitle?: string;
};

// Heading at the top of every page. Also sets the browser tab title.
export default function PageHeading({ title, shortTitle, parent, tabTitle }: Props) {
	usePageTitle(tabTitle ?? shortTitle ?? title);

	return (
		<header>
			{parent && (
				<p className='mb-2 text-sm text-grey-500 dark:text-grey-400'>
					<Link
						to={parent.path}
						className='hover:text-accent-700 dark:hover:text-accent-400'
					>
						{parent.title}
					</Link>
					<span
						className='mx-2'
						aria-hidden='true'
					>
						/
					</span>
					<span aria-current='page'>{shortTitle ?? title}</span>
				</p>
			)}
			<h1 className='text-2xl font-semibold tracking-tight text-grey-900 dark:text-white'>{title}</h1>
		</header>
	);
}
