import ExternalMark from "../components/page/ExternalMark";
import PageHeading from "../components/page/PageHeading";
import { accentLink, groupGap, meta, titleGap } from "../components/page/styles";
import certifications from "../data/certifications.json";

// Certifications page (was "Courses & Certifications", renamed 2026-12-03). List: src/data/certifications.json.
export default function Certifications() {
	return (
		<>
			<PageHeading title='Certifications' />
			<ul className={`${titleGap} ${groupGap}`}>
				{certifications.map((item) => (
					<li
						key={item.href}
					>
						{/* Course name links to the course page (2026-12-03): text colour,
						    accent on hover, like other title links; ↗ since it leaves
						    the site. "Verify" opens the certificate. */}
						<h2 className='font-medium text-grey-900 dark:text-white'>
							<a
								href={item.courseHref}
								className='hover:text-accent-700 dark:hover:text-accent-400'
							>
								{item.name}
								<ExternalMark />
							</a>
						</h2>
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
