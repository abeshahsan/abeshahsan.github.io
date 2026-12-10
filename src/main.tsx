import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "./index.css";
import Portfolio from "./Portfolio";
import { ThemeProvider } from "./context/ThemeProvider";
import { BrowserRouter } from "react-router-dom";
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

// Clickable rows (RowHover) on touch screens: the row lights up while a finger
// is on it, also while that finger scrolls the page, and goes off when it
// lifts (2026-12-10). It marks the row with data-pressed; CSS :active can't do
// this, because the browser cancels it as soon as a scroll starts. Pressing a
// separate link or button inside the row (Live, Code) doesn't light the row.
// The phone's own long-press menu still opens on a hold.
//
// A fast flick (finger down, scroll, up in under ~100 ms) used to show
// nothing: the glow waits 100 ms before fading in (RowHover.tsx), and the
// finger was gone by then. So when the finger scrolled, the row stays lit
// until at least HOLD_MS after it landed, then fades out (2026-12-10). A tap
// without a scroll still goes off at once, so it doesn't flash.
const HOLD_MS = 450;
let pressedRow: HTMLElement | null = null;
let pressStart = 0;
let moved = false;
let holdTimer: number | undefined;
function clearRow() {
	window.clearTimeout(holdTimer);
	pressedRow?.removeAttribute("data-pressed");
	pressedRow = null;
}
function releaseRow() {
	if (!pressedRow) return;
	const left = pressStart + HOLD_MS - performance.now();
	if (!moved || left <= 0) return clearRow();
	holdTimer = window.setTimeout(clearRow, left);
}
document.addEventListener(
	"touchmove",
	() => {
		moved = true;
	},
	{ passive: true },
);
document.addEventListener(
	"touchstart",
	(e) => {
		clearRow();
		moved = false;
		pressStart = performance.now();
		if (e.touches.length > 1) return; // a second finger: pinch, not a press
		const target = e.target as Element;
		const row = target.closest<HTMLElement>(".row-item");
		const control = target.closest("a, button");
		if (!row?.querySelector(".row-link") || (control && !control.classList.contains("row-link"))) return;
		if (target.closest(".term")) return; // a term and its card (Term.tsx)
		pressedRow = row;
		row.dataset.pressed = "";
	},
	{ passive: true },
);
document.addEventListener("touchend", (e) => e.touches.length === 0 && releaseRow(), { passive: true });
// The browser cancels the touch when it takes it over (a scroll, its own menu).
document.addEventListener(
	"touchcancel",
	() => {
		moved = true;
		releaseRow();
	},
	{ passive: true },
);

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<ErrorBoundary fallback={siteError}>
			<BrowserRouter>
				<ThemeProvider>
					<Portfolio />
				</ThemeProvider>
			</BrowserRouter>
		</ErrorBoundary>
	</StrictMode>
);
