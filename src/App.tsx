import { StrictMode } from "react";
import { BrowserRouter, StaticRouter } from "react-router-dom";
import Portfolio from "./Portfolio";
import { ThemeProvider } from "./context/ThemeProvider";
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

// The whole site. In the browser (main.tsx) it reads the address bar; when the
// pages are built as HTML ahead (entry-server.tsx), it is given the address.
export default function App({ url }: { url?: string }) {
	const site = (
		<ThemeProvider>
			<Portfolio />
		</ThemeProvider>
	);
	return (
		<StrictMode>
			<ErrorBoundary fallback={siteError}>
				{url === undefined ? <BrowserRouter>{site}</BrowserRouter> : <StaticRouter location={url}>{site}</StaticRouter>}
			</ErrorBoundary>
		</StrictMode>
	);
}
