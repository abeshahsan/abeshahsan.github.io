import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "./index.css";
import Portfolio from "./Portfolio";
import { ThemeProvider } from "./context/ThemeProvider";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "./components/site/ErrorBoundary";

// Last resort if the site frame itself fails: plain text and plain links (the
// router may be what broke). Pages that fail are caught in SiteLayout.
const siteError = (
	<main className='mx-auto max-w-xl px-6 py-24 text-grey-800 dark:text-grey-200'>
		<h1 className='text-2xl font-semibold text-grey-900 dark:text-white'>Something went wrong</h1>
		<p className='mt-6 leading-relaxed'>
			The site couldn't be shown.{" "}
			<a
				href=''
				className='text-accent-700 underline dark:text-accent-400'
			>
				Reload the page
			</a>{" "}
			or{" "}
			<a
				href='/'
				className='text-accent-700 underline dark:text-accent-400'
			>
				go to the home page
			</a>
			.
		</p>
	</main>
);

// iOS Safari applies :active (the tap state of clickable rows, RowHover) only
// when the page has a touch listener. This one does nothing else.
document.addEventListener("touchstart", () => {}, { passive: true });

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<ErrorBoundary fallback={siteError}>
			<BrowserRouter>
				<ThemeProvider>
					<Portfolio />
				</ThemeProvider>
			</BrowserRouter>
		</ErrorBoundary>
	</StrictMode>
);
