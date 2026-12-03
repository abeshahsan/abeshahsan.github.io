import PageHeading from "../components/page/PageHeading";
import { body, h2 } from "../components/page/styles";
import skills from "../data/skills.json";

// Skills page: a few groups, each a plain line of names. No levels, no tags.
// List: src/data/skills.json (its "level" field is not shown).
const groups = [
	{ id: "languages", title: "Languages" },
	{ id: "frameworks", title: "Frameworks" },
	{ id: "tools", title: "Tools" },
];

export default function Skills() {
	return (
		<>
			<PageHeading title='Skills' />
			<div className='mt-8 space-y-8'>
				{groups.map((group) => (
					<section key={group.id}>
						<h2 className={h2}>{group.title}</h2>
						<p className={`mt-2 ${body}`}>
							{skills
								.filter((skill) => skill.category === group.id)
								.map((skill) => skill.name)
								.join(", ")}
						</p>
					</section>
				))}
			</div>
		</>
	);
}
