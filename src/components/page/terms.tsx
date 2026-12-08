import type { ReactNode } from "react";
import { accentLink } from "./styles";
import { Frac } from "./Term";

// Cards for terms in running text (Term.tsx). In a data string, a term is
// written as [F1 score](term:f1). Spans only: the card sits inside a <p>.
// Standard definitions first; this site's own case only as an example line.

const title = "block font-semibold text-grey-900 dark:text-white";
const line = "mt-1.5 block";
const formula = "my-2.5 flex items-center justify-center gap-1.5 text-[0.9375rem] text-grey-900 dark:text-white";
const small = "text-[0.8125rem] text-grey-500 dark:text-grey-400";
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
			<span className={formula}>
				precision =
				<Frac
					top='TP'
					bottom='TP + FP'
				/>
				<span className='w-4' />
				recall =
				<Frac
					top='TP'
					bottom='TP + FN'
				/>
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
			<span className={`${line} mt-2.5`}>
				Here, a positive is an image with cloud or shadow. A model that marks almost nothing, or almost
				everything, as positive scores low.
			</span>
			<span className={`mt-2.5 block border-t border-grey-200 pt-2 ${small} dark:border-grey-700`}>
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
