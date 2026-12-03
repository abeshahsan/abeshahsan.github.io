import type { IconType } from "react-icons";
import { FaEnvelope } from "react-icons/fa";
import { SiFacebook, SiGithub, SiInstagram, SiLeetcode, SiLinkedin } from "react-icons/si";

// Contact and profile links (Sidebar; icons only in the Footer), CV (Navbar),
// site source (Footer).
// label: site name (used as the icon label). name: the profile name or
// address shown next to the icon.
export const contactLinks: { label: string; name: string; href: string; icon: IconType }[] = [
	{ label: "GitHub", name: "abeshahsan", href: "https://github.com/abeshahsan", icon: SiGithub },
	{
		label: "LinkedIn",
		name: "Abesh Ahsan",
		href: "https://www.linkedin.com/in/abesh-ahsan-413282280/",
		icon: SiLinkedin,
	},
	{ label: "LeetCode", name: "abeshahsan", href: "https://leetcode.com/abeshahsan", icon: SiLeetcode },
	{ label: "Facebook", name: "Abesh.Ahsan", href: "https://www.facebook.com/Abesh.Ahsan", icon: SiFacebook },
	{ label: "Instagram", name: "abeshahsan", href: "https://www.instagram.com/abeshahsan/", icon: SiInstagram },
	{ label: "Email", name: "abeshahsan2002@gmail.com", href: "mailto:abeshahsan2002@gmail.com", icon: FaEnvelope },
];

export const cvHref = "/Abesh_Ahsan__CV.pdf";
export const siteSourceHref = "https://github.com/abeshahsan/abeshahsan.github.io";
