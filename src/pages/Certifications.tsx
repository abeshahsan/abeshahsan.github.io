import PageHeading from "../components/page/PageHeading";
import { accentLink, meta } from "../components/page/styles";
import certifications from "../data/certifications.json";

// Courses & Certifications page. List: src/data/certifications.json.
export default function Certifications() {
	return (
		<>
			<PageHeading title='Courses & Certifications' />
			<ul className='mt-8 space-y-6'>
				{certifications.map((item) => (
					<li key={item.href}>
						<h2 className='font-medium text-slate-900 dark:text-white'>{item.name}</h2>
						<p className={`mt-1 ${meta}`}>
							{item.issuer} · {item.year} ·{" "}
							<a
								href={item.href}
								className={accentLink}
							>
								Verify
							</a>
						</p>
					</li>
				))}
			</ul>
		</>
	);
}
