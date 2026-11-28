import {
  Atom,
  Bot,
  Calculator,
  Cpu,
  Dna,
  DraftingCompass,
  FlaskConical,
  Globe,
  type LucideIcon,
} from "lucide-react";
import {
  STEM_COURSE_DATA,
  STEM_GRADE_IDS,
  type StemCourseData,
  type StemGradeId,
} from "./stem-pathway-data.ts";

export type {
  StemCourseData,
  StemCourseSlug,
  StemGradeId,
} from "./stem-pathway-data.ts";

export type StemPhase = {
  slug: "preparatory" | "middle" | "senior";
  name: string;
  range: string;
  grades: StemGradeId[];
};

export type StemProgression = {
  slug: "discover" | "build" | "explain" | "apply" | "specialise";
  name: string;
  range: string;
  description: string;
};

export type StemUnit = {
  index: number;
  slug: string;
  title: string;
};

export type StemGrade = {
  id: StemGradeId;
  name: string;
  label: string;
  phase: StemPhase;
  progression: StemProgression;
  units: StemUnit[];
};

export type StemCourse = Omit<StemCourseData, "grades"> & {
  icon: LucideIcon;
  short: string;
  blurb: string;
  grades: StemGrade[];
};

export const STEM_PHASES: StemPhase[] = [
  {
    slug: "preparatory",
    name: "Preparatory School",
    range: "K–5",
    grades: ["K", "1", "2", "3", "4", "5"],
  },
  {
    slug: "middle",
    name: "Middle School",
    range: "6–8",
    grades: ["6", "7", "8"],
  },
  {
    slug: "senior",
    name: "Senior School",
    range: "9–12",
    grades: ["9", "10", "11", "12"],
  },
];

export const STEM_PROGRESSION: StemProgression[] = [
  {
    slug: "discover",
    name: "Discover",
    range: "K–2",
    description:
      "Concrete experience, oral explanation, drawing, sorting, observation and guided play.",
  },
  {
    slug: "build",
    name: "Build",
    range: "3–5",
    description:
      "Representations, simple models, controlled comparisons, structured problem-solving and short design cycles.",
  },
  {
    slug: "explain",
    name: "Explain",
    range: "6–8",
    description:
      "Formal vocabulary, variables, proportional reasoning, algorithms, practical investigations and evidence-based explanation.",
  },
  {
    slug: "apply",
    name: "Apply",
    range: "9–10",
    description:
      "Quantitative models, multi-step problem solving, disciplinary methods, technical communication and independent practical work.",
  },
  {
    slug: "specialise",
    name: "Specialise",
    range: "11–12",
    description:
      "Abstract theory, advanced mathematics, research design, uncertainty, independent projects and defensible evaluation.",
  },
];

const COURSE_DETAILS: Record<
  StemCourseData["slug"],
  { icon: LucideIcon; short: string; blurb: string }
> = {
  mathematics: {
    icon: Calculator,
    short: "Maths",
    blurb:
      "Number, algebra, geometry, statistics and mathematical modelling from K to 12.",
  },
  physics: {
    icon: Atom,
    short: "Physics",
    blurb: "Matter, motion, energy, fields, waves and the physical universe.",
  },
  chemistry: {
    icon: FlaskConical,
    short: "Chemistry",
    blurb: "Composition, structure, properties and transformation of matter.",
  },
  biology: {
    icon: Dna,
    short: "Biology",
    blurb: "Living systems, inheritance, evolution, ecology and biotechnology.",
  },
  computer_science: {
    icon: Cpu,
    short: "Computer Science",
    blurb:
      "Computational thinking, algorithms, software, data, networks and AI.",
  },
  robotics: {
    icon: Bot,
    short: "Robotics",
    blurb: "Mechanisms, electronics, sensing, control and autonomous machines.",
  },
  engineering: {
    icon: DraftingCompass,
    short: "Engineering",
    blurb:
      "Human-centred design, materials, structures, energy and engineered solutions.",
  },
  earth_environment: {
    icon: Globe,
    short: "Earth Science",
    blurb:
      "Earth systems, climate, geology, ecosystems, resources and space science.",
  },
};

const gradeNumber = (id: StemGradeId): number => (id === "K" ? 0 : Number(id));

const phaseForGrade = (id: StemGradeId): StemPhase => {
  const n = gradeNumber(id);
  if (n <= 5) return STEM_PHASES[0];
  if (n <= 8) return STEM_PHASES[1];
  return STEM_PHASES[2];
};

const progressionForGrade = (id: StemGradeId): StemProgression => {
  const n = gradeNumber(id);
  if (n <= 2) return STEM_PROGRESSION[0];
  if (n <= 5) return STEM_PROGRESSION[1];
  if (n <= 8) return STEM_PROGRESSION[2];
  if (n <= 10) return STEM_PROGRESSION[3];
  return STEM_PROGRESSION[4];
};

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);

const toStemGrade = (id: StemGradeId, titles: string[]): StemGrade => ({
  id,
  name: id === "K" ? "Kindergarten" : `Grade ${id}`,
  label: id === "K" ? "K" : `Grade ${id}`,
  phase: phaseForGrade(id),
  progression: progressionForGrade(id),
  units: titles.map((title, index) => ({
    index: index + 1,
    slug: slugify(title),
    title,
  })),
});

export const STEM_COURSES: StemCourse[] = STEM_COURSE_DATA.map((course) => ({
  ...course,
  ...COURSE_DETAILS[course.slug],
  grades: STEM_GRADE_IDS.map((id) => toStemGrade(id, course.grades[id])),
}));

export const getStemCourse = (
  slug: string | undefined,
): StemCourse | undefined =>
  STEM_COURSES.find((course) => course.slug === slug);

export const getStemGrade = (
  course: StemCourse,
  gradeId: StemGradeId,
): StemGrade | undefined => course.grades.find((grade) => grade.id === gradeId);

export const stemCoursePath = (slug: string): string => `/stem-pathway/${slug}`;
export const stemGradePath = (
  courseSlug: string,
  gradeId: StemGradeId,
): string => `/stem-pathway/${courseSlug}/${gradeId}`;
