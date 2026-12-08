// Separator in a meta line: a small filled circle (2026-12-08). Screen readers
// hear a comma instead.
export default function MetaDot() {
	return (
		<>
			<span
				aria-hidden='true'
				className='mx-2 inline-block size-1 rounded-full bg-grey-400 align-middle dark:bg-grey-500'
			/>
			<span className='sr-only'>, </span>
		</>
	);
}
