import { renderToString } from "react-dom/server";
import App from "./App";

// Used at build time only (scripts/write-route-pages.js): the HTML of one page,
// so it shows before the app's code has loaded. The browser then takes it over
// (main.tsx).
export function render(url: string) {
	return renderToString(<App url={url} />);
}
