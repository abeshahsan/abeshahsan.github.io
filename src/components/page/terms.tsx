import type { ReactNode } from "react";
import { accentLink } from "./styles";
import { Frac } from "./Term";

// Cards for terms in running text (Term.tsx). In a data string, a term is
// written as [F1 score](term:f1). Spans only: the card sits inside a <p>.
// Standard definitions first; this site's own case only as an example line.

const title = "block font-semibold text-grey-900 dark:text-white";
// Sizes against the card's 13px text (Term.tsx; smaller since 2026-12-10).
const line = "mt-1 block";
const formula =
	"my-1.5 flex items-center justify-center gap-1.5 text-sm whitespace-nowrap text-grey-900 dark:text-white";
// One formula inside a row of them: kept whole, never broken over lines.
const formulaPart = "inline-flex items-center gap-1.5";
const small = "text-xs text-grey-500 dark:text-grey-400";
const strong = "font-semibold text-grey-900 dark:text-white";

export const terms: Record<string, ReactNode> = {
	f1: (
		<>
			<span className={title}>F1 score</span>
			<span className={line}>
				One number for how well a model finds what it should, from 0 (worst) to 1 (perfect). It is the
				harmonic mean of precision and recall:
			</span>
			<span className={formula}>
				F1 = 2 ·
				<Frac
					top='precision · recall'
					bottom='precision + recall'
				/>
			</span>
			{/* Two formulas side by side; on narrow phones one under the other. */}
			<span className={`${formula} flex-wrap gap-x-5 gap-y-1.5`}>
				<span className={formulaPart}>
					precision =
					<Frac
						top='TP'
						bottom='TP + FP'
					/>
				</span>
				<span className={formulaPart}>
					recall =
					<Frac
						top='TP'
						bottom='TP + FN'
					/>
				</span>
			</span>
			<span className={line}>
				<span className={strong}>Precision</span>: of all cases the model marked positive, the fraction that are
				truly positive.
			</span>
			<span className={line}>
				<span className={strong}>Recall</span>: of all truly positive cases, the fraction the model marked
				positive.
			</span>
			<span className={`${line} ${small}`}>
				TP: true positives (correct detections) · FP: false positives (false alarms) · FN: false negatives
				(misses)
			</span>
			<span className={`${line} mt-2`}>
				Here, a positive is an image with cloud or shadow. A model that marks almost nothing, or almost
				everything, as positive scores low.
			</span>
			<span className={`mt-2 block border-t border-grey-200 pt-1.5 ${small} dark:border-grey-700`}>
				Read more:{" "}
				<a
					href='https://en.wikipedia.org/wiki/F-score'
					className={`mr-3 ${accentLink}`}
				>
					F-score (Wikipedia)
				</a>
				<a
					href='https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall'
					className={accentLink}
				>
					Precision and recall (Google)
				</a>
			</span>
		</>
	),
};
