import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./theme-context";
import { usePrefersColorScheme } from "../hooks/usePrefersColorScheme";
import type { ThemeMode } from "../types/data";

const STORAGE_KEY = "abesh-portfolio-theme";

// The saved theme pick. Some privacy settings block storage, and then any use
// of localStorage throws: the theme is simply not remembered (fix-plan 1c).
function readSaved(): ThemeMode | null {
	try {
		return (window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null) ?? null;
	} catch {
		return null;
	}
}

function save(theme: ThemeMode | null) {
	try {
		if (theme) window.localStorage.setItem(STORAGE_KEY, theme);
		else window.localStorage.removeItem(STORAGE_KEY);
	} catch {
		// Storage blocked: nothing to do.
	}
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const preferred = usePrefersColorScheme();
	const [manualTheme, setManualTheme] = useState<ThemeMode | null>(() => {
		if (typeof window === "undefined") return null;
		return readSaved();
	});

	const theme = manualTheme ?? preferred;

	useEffect(() => {
		if (typeof document === "undefined") return undefined;
		document.documentElement.classList.toggle("dark", theme === "dark");
		document.documentElement.style.setProperty("color-scheme", theme);
		document.documentElement.setAttribute("data-theme", theme);
		save(manualTheme);
	}, [theme, manualTheme]);

	useEffect(() => {
		if (typeof window === "undefined") return undefined;
		const handleStorage = (event: StorageEvent) => {
			if (event.key !== STORAGE_KEY) return;
			setManualTheme((event.newValue as ThemeMode | null) ?? null);
		};
		window.addEventListener("storage", handleStorage);
		return () => window.removeEventListener("storage", handleStorage);
	}, []);

	const value = useMemo(
		() => ({
			theme,
			toggleTheme: () =>
				setManualTheme((current) => {
					const basis = current ?? preferred;
					return basis === "light" ? "dark" : "light";
				}),
			setTheme: (next: ThemeMode) => setManualTheme(next),
		}),
		[theme, preferred]
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

