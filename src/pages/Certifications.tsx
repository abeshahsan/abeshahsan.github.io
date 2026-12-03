import ExternalMark from "../components/page/ExternalMark";
import PageHeading from "../components/page/PageHeading";
import { accentLink, meta } from "../components/page/styles";
import certifications from "../data/certifications.json";

// Certifications page (was "Courses & Certifications", renamed 2026-12-03). List: src/data/certifications.json.
export default function Certifications() {
	return (
		<>
			<PageHeading title='Certifications' />
			<ul className='mt-8 space-y-6'>
				{certifications.map((item) => (
					<li
						key={item.href}
						data-row
					>
						<h2 className='font-medium text-grey-900 dark:text-white'>{item.name}</h2>
						<p className={`mt-1 ${meta}`}>
							{item.issuer} · {item.year} ·{" "}
							<a
								href={item.href}
								className={accentLink}
							>
								Verify
								<ExternalMark />
							</a>
						</p>
					</li>
				))}
			</ul>
		</>
	);
}
