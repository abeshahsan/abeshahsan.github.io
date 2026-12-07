import { Link } from "react-router-dom";
import PageHeading from "../components/page/PageHeading";
import { accentLink, body, titleGap } from "../components/page/styles";

// Shown inside the site frame for any unknown address.
// On GitHub Pages the same page is served as 404.html (status 404).
export default function NotFound() {
	return (
		<>
			<PageHeading title='Page not found' />
			<p className={`${titleGap} ${body}`}>
				There is no page at this address.{" "}
				<Link
					to='/'
					className={accentLink}
				>
					Go to the home page
				</Link>
				.
			</p>
		</>
	);
}
