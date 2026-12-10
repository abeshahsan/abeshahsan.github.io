import { renderToString } from "react-dom/server";
import App from "./App";
import { builtTitle, SITE_NAME } from "./hooks/usePageTitle";

// Used at build time only (scripts/write-route-pages.js): the HTML of one page,
// so it shows before the app's code has loaded, and its tab title. The browser
// then takes it over (main.tsx).
export function render(url: string) {
	builtTitle.current = SITE_NAME;
	const html = renderToString(<App url={url} />);
	return { html, title: builtTitle.current };
}
