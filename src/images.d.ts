// Web sizes of the pictures in public/, made by scripts/images.ts.
declare module "virtual:images" {
	const images: Record<
		string,
		{ width: number; height: number; files: [string, number][]; avif?: [string, number][] }
	>;
	export default images;
}
