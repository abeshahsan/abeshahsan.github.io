import { Link } from "react-router-dom";
import pages from "../data/pages.json";

// New home page skeleton (plan step 4). Lives at /new until step 6.
// Every block is a placeholder; the text comes later.
export default function Home() {
	return (
		<>
			<section id='intro'>
				<h1 className='text-3xl font-semibold'>Abesh Ahsan</h1>
				<p className='mt-2'>Software Engineer, AI team</p>
				<p className='mt-4'>Intro goes here.</p>
			</section>

			<section
				id='work'
				className='mt-16'
			>
				<h2 className='text-xl font-semibold'>Work</h2>
				<p className='mt-4'>Current job goes here.</p>
				<ul className='mt-4 list-disc pl-5'>
					{pages.work.map((page) => (
						<li key={page.slug}>
							<Link
								to={`/work/${page.slug}`}
								className='underline'
							>
								{page.title}
							</Link>
						</li>
					))}
				</ul>
			</section>

			<section
				id='projects'
				className='mt-16'
			>
				<h2 className='text-xl font-semibold'>Projects</h2>
				<p className='mt-4'>Selected projects go here.</p>
				<ul className='mt-4 list-disc pl-5'>
					{pages.projects.map((page) => (
						<li key={page.slug}>
							<Link
								to={`/projects/${page.slug}`}
								className='underline'
							>
								{page.title}
							</Link>
						</li>
					))}
				</ul>
			</section>

			<section
				id='contact'
				className='mt-16'
			>
				<h2 className='text-xl font-semibold'>Contact</h2>
				<p className='mt-4'>Contact goes here.</p>
			</section>
		</>
	);
}
