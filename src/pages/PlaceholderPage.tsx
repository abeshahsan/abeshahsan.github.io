// Stand-in for a section page that has no content yet
// (Research, Education, Certifications, Skills, Contact).
// Each gets its own component when its content is written.
export default function PlaceholderPage({ title }: { title: string }) {
	return (
		<>
			<h1 className='text-2xl font-semibold tracking-tight text-slate-900 dark:text-white'>{title}</h1>
			<p className='mt-4'>Content goes here.</p>
		</>
	);
}
