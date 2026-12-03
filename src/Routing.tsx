import { Route, Routes } from "react-router-dom";
import pages from "./data/pages.json";
import NotFound from "./pages/NotFound";
import SiteLayout from "./components/site/SiteLayout";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import PlaceholderPage from "./pages/PlaceholderPage";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";

// All pages are listed in src/data/pages.json: "sections" (the sidebar
// pages), "work" and "projects". The build script
// (scripts/write-route-pages.js) reads the same file.

// Section pages that have their own component; the rest use PlaceholderPage.
const sectionPages: Record<string, React.ReactNode> = {
	"/": <Home />,
	"/experience": <Experience />,
	"/projects": <Projects />,
};

export default function Routing() {
	return (
		<Routes>
			{/* All pages share the SiteLayout frame. */}
			<Route element={<SiteLayout />}>
				{pages.sections.map((section) => (
					<Route
						key={section.path}
						path={section.path}
						element={sectionPages[section.path] ?? <PlaceholderPage title={section.title} />}
					/>
				))}
				<Route
					path='/experience/:slug'
					element={<WorkPage />}
				/>
				<Route
					path='/projects/:slug'
					element={<ProjectPage />}
				/>
			</Route>
			<Route
				path='*'
				element={<NotFound />}
			/>
		</Routes>
	);
}
