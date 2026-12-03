import { Route, Routes } from "react-router-dom";
import NotFound from "./pages/NotFound";
import SiteLayout from "./components/site/SiteLayout";
import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";

// Work and project pages are listed in src/data/pages.json; the build script
// (scripts/write-route-pages.js) reads the same file. A new fixed route
// (not from pages.json) must also be added to that script.
export default function Routing({ children }: { children: React.ReactNode }) {
	return (
		<Routes>
			<Route
				path='/'
				element={children}
			/>
			{/* New pages share the SiteLayout frame (header, footer). */}
			<Route element={<SiteLayout />}>
				{/* Temporary URL for the new home; moves to / in step 6. */}
				<Route
					path='/new'
					element={<Home />}
				/>
				<Route
					path='/work/:slug'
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
