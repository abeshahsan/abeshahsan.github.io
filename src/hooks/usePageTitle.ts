import { useEffect } from "react";

const SITE_NAME = "Abesh Ahsan";

// Sets the browser tab title: "<page> · Abesh Ahsan", or just the name when
// no page title is given (home page).
export function usePageTitle(title?: string) {
	useEffect(() => {
		document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
	}, [title]);
}
