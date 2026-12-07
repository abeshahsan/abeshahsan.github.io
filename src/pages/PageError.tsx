import { Link } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import { accentLink, body, titleGap } from "../components/page/styles";

// Shown in the page area when a page fails while drawing (SiteLayout's
// ErrorBoundary). The rest of the site still works.
export default function PageError() {
	return (
		<>
			<PageHeading title='Something went wrong' />
			<p className={`${titleGap} ${body}`}>
				This page couldn't be shown.{" "}
				<button
					type='button'
					onClick={() => window.location.reload()}
					className={`cursor-pointer ${accentLink}`}
				>
					Reload the page
				</button>{" "}
				or{" "}
				<Link
					to='/'
					className={accentLink}
				>
					go to the home page
				</Link>
				.
			</p>
		</>
	);
}
