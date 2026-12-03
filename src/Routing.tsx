import { Route, Routes } from "react-router-dom";
import pages from "./data/pages.json";
import SiteLayout from "./components/site/SiteLayout";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Thesis from "./pages/Thesis";
import Certifications from "./pages/Certifications";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./pages/NotFound";

// Pages are listed in src/data/pages.json ("sections": navbar and phone menu;
// "work": job project pages). Personal project pages come from
// src/data/projects.json ("page": true). The build script
// (scripts/write-route-pages.js) reads the same files.

const sectionPages: Record<string, React.ReactNode> = {
	"/": <Home />,
	"/experience": <Experience />,
	"/projects": <Projects />,
	"/thesis": <Thesis />,
	"/certifications": <Certifications />,
	"/skills": <Skills />,
	"/contact": <Contact />,
};

export default function Routing() {
	return (
		<Routes>
			{/* Every page, including "not found", shares the SiteLayout frame.
			    caseSensitive (fix-plan step 8): /EXPERIENCE shows "Page not found",
			    matching the 404 that GitHub Pages sends for it. */}
			<Route element={<SiteLayout />}>
				{pages.sections.map((section) => (
					<Route
						key={section.path}
						caseSensitive
						path={section.path}
						element={sectionPages[section.path] ?? <NotFound />}
					/>
				))}
				<Route
					caseSensitive
					path='/experience/:slug'
					element={<WorkPage />}
				/>
				<Route
					caseSensitive
					path='/projects/:slug'
					element={<ProjectPage />}
				/>
				<Route
					path='*'
					element={<NotFound />}
				/>
			</Route>
		</Routes>
	);
}
