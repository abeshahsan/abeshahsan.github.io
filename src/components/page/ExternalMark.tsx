import { FiArrowUpRight } from "react-icons/fi";

// I2: small ↗ after an in-text link that leaves the site (Live, Code, Verify,
// company names on Experience),
// so it reads differently from links to other pages here. Not used on the
// icon links in the sidebar, footer or Contact list: the site icon says it.
export default function ExternalMark() {
	return (
		<FiArrowUpRight
			className='ml-0.5 inline h-3.5 w-3.5 align-[-0.125em]'
			aria-hidden='true'
		/>
	);
}
