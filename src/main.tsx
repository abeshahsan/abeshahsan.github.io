import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "./index.css";
import Portfolio from "./Portfolio";
import { ThemeProvider } from "./context/ThemeProvider";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<ThemeProvider>
				<Portfolio />
			</ThemeProvider>
		</BrowserRouter>
	</StrictMode>
);

// Design lab: only on `npm run dev`; Vite drops this from the built site.
if (import.meta.env.DEV) {
	import("./dev/mount").then((lab) => lab.mountDesignLab());
}

