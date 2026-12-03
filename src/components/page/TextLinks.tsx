// A row of plain text links in the accent colour ("Code", "Live", ...).
export default function TextLinks({
	links,
	className = "",
}: {
	links: { label: string; href: string }[];
	className?: string;
}) {
	if (links.length === 0) return null;
	return (
		<p className={`flex flex-wrap gap-x-5 gap-y-1 text-sm ${className}`}>
			{links.map((link) => (
				<a
					key={link.href}
					href={link.href}
					className='font-medium text-emerald-700 hover:underline dark:text-emerald-400'
				>
					{link.label}
				</a>
			))}
		</p>
	);
}
