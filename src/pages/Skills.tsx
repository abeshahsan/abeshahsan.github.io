import { Fragment } from "react";
import PageHeading from "../components/page/PageHeading";
import { body, meta, titleGap } from "../components/page/styles";
import skills from "../data/skills.json";
import type { SkillGroup } from "../types/data";

// Skills page: one row per group, the group name on the left and the names
// beside it. List: src/data/skills.json.
const groups: SkillGroup[] = skills;

export default function Skills() {
	return (
		<>
			<PageHeading title='Skills' />
			<dl className={`${titleGap} grid gap-x-10 gap-y-1 sm:grid-cols-[10rem_1fr] sm:gap-y-6`}>
				{groups.map((group) => (
					<Fragment key={group.title}>
						<dt className={`${meta} mt-5 first:mt-0 sm:mt-0 sm:pt-0.5`}>{group.title}</dt>
						<dd className={body}>{group.skills.join(", ")}</dd>
					</Fragment>
				))}
			</dl>
		</>
	);
}
