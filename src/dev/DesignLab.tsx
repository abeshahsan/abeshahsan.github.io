import { useEffect, useState } from "react";
import "./design-lab.css";

// Design lab: dev only (mounted from main.tsx under import.meta.env.DEV, so
// it is not in the built site). Each switch sets a data attribute on <html>;
// design-lab.css styles the page from those. Ideas: draft/design-ideas.md.
// Delete this folder (and the lab hooks: data-lab, data-section,
// data-timeline, data-row, data-photo, "lnk", "lab-meta", "ext-mark") once
// the picks are built for real.

type Option = { value: string; label: string };
type Control = { key: string; label: string; options: Option[] };

const onOff: Option[] = [
	{ value: "off", label: "Off" },
	{ value: "on", label: "On" },
];

const controls: Control[] = [
	{
		key: "font",
		label: "D1 Typeface",
		options: [
			{ value: "system", label: "System (now)" },
			{ value: "inter", label: "Inter" },
			{ value: "geist", label: "Geist" },
			{ value: "serif", label: "Serif headings + Inter" },
		],
	},
	{
		key: "titlesize",
		label: "D2 Page title size",
		options: [
			{ value: "now", label: "24 px (now)" },
			{ value: "28", label: "28 px" },
			{ value: "32", label: "32 px" },
		],
	},
	{
		// Section labels exist on Home (Education, Thesis) and Contact only.
		key: "labels",
		label: "D2 Section labels (Home, Contact)",
		options: [
			{ value: "now", label: "As now" },
			{ value: "accent", label: "Small caps, accent" },
			{ value: "grey", label: "Small caps, grey" },
		],
	},
	{ key: "intro", label: "D3 Home intro", options: onOff },
	{ key: "monogram", label: "D4 Monogram", options: onOff },
	{ key: "timeline", label: "D5 Timeline", options: onOff },
	{
		key: "current",
		label: "D6 Current page",
		options: [
			{ value: "underline", label: "Underline (now)" },
			{ value: "pill", label: "Accent pill" },
			{ value: "dot", label: "Dot under" },
		],
	},
	{ key: "topbar", label: "D6 Accent line on top", options: onOff },
	{ key: "rowhover", label: "D7 Row hover", options: onOff },
	{ key: "thumbs", label: "D8 Project thumbnails", options: onOff },
	{
		key: "links",
		label: "D9 Links",
		options: [
			{ value: "hover", label: "Underline on hover (now)" },
			{ value: "always", label: "Thin underline, always" },
			{ value: "grow", label: "Underline grows on hover" },
			{ value: "highlight", label: "Tint on hover" },
		],
	},
	{ key: "nudge", label: "D9 Arrows move on hover", options: onOff },
	{ key: "details", label: "D10 Details", options: onOff },
];

const STORAGE_KEY = "design-lab";
const defaults = Object.fromEntries(controls.map((c) => [c.key, c.options[0].value]));

function load(): Record<string, string> {
	try {
		return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
	} catch {
		return { ...defaults };
	}
}

export default function DesignLab() {
	const [picks, setPicks] = useState(load);
	const [open, setOpen] = useState(true);

	useEffect(() => {
		const root = document.documentElement;
		for (const [key, value] of Object.entries(picks)) root.setAttribute(`data-${key}`, value);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(picks));
	}, [picks]);

	const changed = controls.filter((c) => picks[c.key] !== defaults[c.key]).length;

	return (
		<div className='fixed right-4 bottom-4 z-50 w-72 rounded-xl border border-grey-300 bg-white text-xs text-grey-800 shadow-xl dark:border-grey-700 dark:bg-grey-900 dark:text-grey-200'>
			<button
				type='button'
				onClick={() => setOpen((o) => !o)}
				className='flex w-full items-center justify-between px-3 py-2 font-semibold'
			>
				<span>Design lab {changed > 0 && `(${changed} changed)`}</span>
				<span>{open ? "Hide" : "Show"}</span>
			</button>
			{open && (
				<div className='max-h-[70vh] space-y-2 overflow-y-auto px-3 pb-3'>
					{controls.map((c) => (
						<label
							key={c.key}
							className='flex items-center justify-between gap-2'
						>
							<span>{c.label}</span>
							<select
								value={picks[c.key]}
								onChange={(e) => setPicks((p) => ({ ...p, [c.key]: e.target.value }))}
								className='w-36 rounded border border-grey-300 bg-transparent px-1 py-0.5 dark:border-grey-700 dark:bg-grey-900'
							>
								{c.options.map((o) => (
									<option
										key={o.value}
										value={o.value}
									>
										{o.label}
									</option>
								))}
							</select>
						</label>
					))}
					<button
						type='button'
						onClick={() => setPicks({ ...defaults })}
						className='mt-1 underline'
					>
						Reset all
					</button>
				</div>
			)}
		</div>
	);
}
