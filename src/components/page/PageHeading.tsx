import { Link } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";

type Props = {
	title: string;
	// Sub-pages: the page above, shown as a trail ("Experience / ImageQC").
	parent?: { title: string; path: string };
	// Browser tab title, if it should differ from the heading. "" = name only.
	tabTitle?: string;
};

// Heading at the top of every page. Also sets the browser tab title.
export default function PageHeading({ title, parent, tabTitle }: Props) {
	usePageTitle(tabTitle ?? title);

	return (
		<header>
			{parent && (
				<p className='mb-2 text-sm text-slate-500 dark:text-slate-400'>
					<Link
						to={parent.path}
						className='hover:text-emerald-600 dark:hover:text-emerald-400'
					>
						{parent.title}
					</Link>
					<span
						className='mx-2'
						aria-hidden='true'
					>
						/
					</span>
					<span aria-current='page'>{title}</span>
				</p>
			)}
			<h1 className='text-2xl font-semibold tracking-tight text-slate-900 dark:text-white'>{title}</h1>
		</header>
	);
}
