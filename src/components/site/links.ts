import type { IconType } from "react-icons";
import { FaEnvelope } from "react-icons/fa";
import { SiFacebook, SiGithub, SiInstagram, SiLeetcode, SiLinkedin } from "react-icons/si";

// Icons: brand logos from Simple Icons, the envelope from Font Awesome (solid,
// like the logos). Interface icons elsewhere (menu, theme, copy, CV, globe,
// ↗) are Feather.
// Contact and profile links (Contact page; icons only in the Footer; the
// Email entry's mailto is used only by the Footer), CV
// (Navbar), site source (kept, not shown).
// label: site name (used as the icon label). name: the profile name or
// address shown next to the icon. inSidebar: also shown in the Sidebar, next
// to the email address (work links only; picked 2026-12-03).
export const email = "abeshahsan2002@gmail.com";

export const contactLinks: { label: string; name: string; href: string; icon: IconType; inSidebar?: true }[] = [
	{ label: "GitHub", name: "abeshahsan", href: "https://github.com/abeshahsan", icon: SiGithub, inSidebar: true },
	{
		label: "LinkedIn",
		name: "Abesh Ahsan",
		href: "https://www.linkedin.com/in/abesh-ahsan-413282280/",
		icon: SiLinkedin,
		inSidebar: true,
	},
	{ label: "LeetCode", name: "abeshahsan", href: "https://leetcode.com/abeshahsan", icon: SiLeetcode },
	{ label: "Facebook", name: "Abesh.Ahsan", href: "https://www.facebook.com/Abesh.Ahsan", icon: SiFacebook },
	{ label: "Instagram", name: "abeshahsan", href: "https://www.instagram.com/abeshahsan/", icon: SiInstagram },
	{ label: "Email", name: email, href: `mailto:${email}`, icon: FaEnvelope },
];

export const cvHref = "/Abesh_Ahsan__CV.pdf";
export const siteSourceHref = "https://github.com/abeshahsan/abeshahsan.github.io";
// Contact page form posts here; Formspree emails the message to me. Same
// form as the old site's.
export const messageFormHref = "https://formspree.io/f/mblnajno";
