// Which page of this site comes before each history entry (2026-12-08, for
// the Back link and the trail on sub-pages). The browser doesn't tell a page
// what the previous entry is, so SiteLayout writes it down on every in-site
// navigation, by the entry's key (react-router keeps the key in the browser's
// history, so it survives refresh and back/forward). Kept in sessionStorage:
// one tab, gone when the tab closes. If storage is blocked, Back simply opens
// the parent page.
const storeKey = "back-paths";

function read(): Record<string, string> {
	try {
		return JSON.parse(sessionStorage.getItem(storeKey) ?? "{}") as Record<string, string>;
	} catch {
		return {};
	}
}

export function rememberBackPath(entryKey: string, path: string | undefined) {
	if (path === undefined) return;
	try {
		const paths = read();
		if (paths[entryKey] === path) return;
		paths[entryKey] = path;
		sessionStorage.setItem(storeKey, JSON.stringify(paths));
	} catch {
		// Storage blocked or full: Back falls back to the parent page.
	}
}

// The site page one step back from this entry, or undefined if the previous
// entry is not on this site (direct load, new tab, came from another site).
export function backPath(entryKey: string): string | undefined {
	return read()[entryKey];
}

// "/projects/" and "/projects" are the same page.
export const samePage = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");
