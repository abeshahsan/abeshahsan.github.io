import { Component, type ReactNode } from "react";

// Catches an error while a part of the site draws, and shows `fallback` in
// its place instead of a blank screen. Used twice (picked 2026-12-03,
// draft/decisions.md step 1):
//   SiteLayout: around the page area, so the navbar, sidebar and footer stay.
//     Keyed by the address, so the next page starts fresh.
//   main.tsx: around the whole site, in case the frame itself fails.
// React still prints the error in the browser console.
// A class, because React has no hook for this.
type Props = { children: ReactNode; fallback: ReactNode };

export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}
