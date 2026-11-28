import type { GradeExtras, GradeSeed } from "./types.ts";

/**
 * Appends extra concepts and sub-strands onto a grade. Throws on unknown slugs so
 * authoring mistakes fail the content tests instead of silently dropping content.
 */
export function mergeGrade(
  base: GradeSeed,
  ...extrasList: GradeExtras[]
): GradeSeed {
  const strands = base.strands.map((s) => ({
    ...s,
    subStrands: s.subStrands.map((sub) => ({
      ...sub,
      concepts: [...sub.concepts],
    })),
  }));
  for (const extras of extrasList) {
    for (const [strandSlug, extra] of Object.entries(extras)) {
      const strand = strands.find((s) => s.slug === strandSlug);
      if (!strand) {
        throw new Error(`Grade ${base.grade}: unknown strand "${strandSlug}"`);
      }
      for (const [subSlug, concepts] of Object.entries(extra.concepts ?? {})) {
        const sub = strand.subStrands.find((x) => x.slug === subSlug);
        if (!sub) {
          throw new Error(
            `Grade ${base.grade}: unknown sub-strand "${strandSlug}/${subSlug}"`,
          );
        }
        sub.concepts.push(...concepts);
      }
      strand.subStrands.push(...(extra.subStrands ?? []));
    }
  }
  return { ...base, strands };
}
