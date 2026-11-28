import { describe, expect, it } from "vitest";
import { STEM_COURSES, STEM_PHASES, STEM_PROGRESSION } from "./stem-pathway.ts";
import { STEM_GRADE_IDS } from "./stem-pathway-data.ts";

describe("STEM pathway structure", () => {
  it("covers eight courses from K to Grade 12", () => {
    expect(STEM_COURSES).toHaveLength(8);
    for (const course of STEM_COURSES) {
      expect(course.grades.map((grade) => grade.id)).toEqual(STEM_GRADE_IDS);
      for (const grade of course.grades) {
        expect(grade.units).toHaveLength(3);
      }
    }
  });

  it("keeps unit slugs unique within each grade", () => {
    for (const course of STEM_COURSES) {
      for (const grade of course.grades) {
        const slugs = grade.units.map((unit) => unit.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
      }
    }
  });

  it("maps grades to school phases and progression bands", () => {
    const byId = new Map(
      STEM_COURSES[0].grades.map((grade) => [grade.id, grade]),
    );
    expect(byId.get("K")?.phase.slug).toBe(STEM_PHASES[0].slug);
    expect(byId.get("K")?.progression.slug).toBe(STEM_PROGRESSION[0].slug);
    expect(byId.get("8")?.phase.slug).toBe(STEM_PHASES[1].slug);
    expect(byId.get("8")?.progression.slug).toBe(STEM_PROGRESSION[2].slug);
    expect(byId.get("12")?.phase.slug).toBe(STEM_PHASES[2].slug);
    expect(byId.get("12")?.progression.slug).toBe(STEM_PROGRESSION[4].slug);
  });
});
