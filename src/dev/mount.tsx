import { createRoot } from "react-dom/client";
import DesignLab from "./DesignLab";

// Mounts the design lab beside the site (dev only, called from main.tsx).
export function mountDesignLab() {
	// Fonts for D1, from Google Fonts in the lab only. The picked one gets
	// self-hosted later.
	const fonts = document.createElement("link");
	fonts.rel = "stylesheet";
	fonts.href =
		"https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Inter:wght@400..700&family=Source+Serif+4:opsz,wght@8..60,400..700&display=swap";
	document.head.appendChild(fonts);

	const host = document.createElement("div");
	document.body.appendChild(host);
	createRoot(host).render(<DesignLab />);
}
