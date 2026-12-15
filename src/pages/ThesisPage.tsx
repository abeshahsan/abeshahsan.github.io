import MetaDot from "../components/page/MetaDot";
import PageHeading from "../components/page/PageHeading";
import Picture from "../components/page/Picture";
import { body, meta, thesisPanel, titleGap } from "../components/page/styles";
import thesis from "../data/thesis.json";

// The thesis page, /projects/thesis (2026-12-15, 1a + 2a in draft/thesis.md):
// the title, the meta line, the whole text, then the three pictures (photo,
// heatmap, mask) side by side with their caption. Projects shows a short
// paragraph and links here. Text: src/data/thesis.json ("old" not shown).
export default function ThesisPage() {
	return (
		<article>
			<PageHeading
				title={thesis.title}
				// Trail and browser tab: the full title is too long there.
				shortTitle='Thesis'
				parent={{ title: "Projects", path: "/projects" }}
			/>
			<p className={`mt-2 ${meta}`}>
				{thesis.kind}
				<MetaDot />
				{thesis.school}
				<MetaDot />
				{thesis.period}
			</p>
			<div className={`${titleGap} space-y-4 ${body}`}>
				{thesis.text.map((paragraph) => (
					<p key={paragraph.slice(0, 40)}>{paragraph}</p>
				))}
			</div>
			{/* Side by side on phones too; full text width (44rem: about 220px each).
			    On a soft panel, so the black mask stands off the dark page. */}
			<figure className={titleGap}>
				<div className={`grid grid-cols-3 gap-2 sm:gap-3 ${thesisPanel}`}>
					{thesis.pictures.map((picture) => (
						<Picture
							key={picture.src}
							src={picture.src}
							alt={picture.alt}
							sizes='(min-width: 40rem) 240px, 33vw'
							className='aspect-[355/500] w-full rounded-md object-cover'
						/>
					))}
				</div>
				<figcaption className={`mt-3 ${meta}`}>{thesis.caption}</figcaption>
			</figure>
		</article>
	);
}
