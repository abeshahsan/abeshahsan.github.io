import { useEffect } from "react";

export const SITE_NAME = "Abesh Ahsan";

// The title of the page being built as HTML (entry-server.tsx reads it after
// the page renders; effects don't run there).
export const builtTitle = { current: SITE_NAME };
const noteBuiltTitle = (full: string) => {
	if (typeof document === "undefined") builtTitle.current = full;
};

// Sets the browser tab title: "<page> · Abesh Ahsan", or just the name when
// no page title is given (home page).
export function usePageTitle(title?: string) {
	const full = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
	noteBuiltTitle(full);
	useEffect(() => {
		document.title = full;
	}, [full]);
}
