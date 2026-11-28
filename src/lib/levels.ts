import { SUBJECTS } from "./subjects.ts";

export type LevelInfo = {
  slug: string;
  name: string;
  /** All grades in the level, including ones without content yet. */
  grades: number[];
  range: string;
  title: string;
  description: string;
  /** Longer intro paragraphs shown on the level page. */
  about: string[];
};

export const SITE_NAME = "Akademik Study";
export const SITE_URL = "https://akademik.study";

export const LEVELS: LevelInfo[] = [
  {
    slug: "lower-primary",
    name: "Lower Primary",
    grades: [1, 2, 3],
    range: "Grades 1 to 3",
    title: "Lower Primary Revision, Grades 1-3",
    description:
      "CBE Lower Primary revision for Grades 1 to 3: early maths, literacy and environmental activities.",
    about: [
      "Lower Primary covers Grades 1 to 3, where learners build the foundations of numeracy, literacy and curiosity about their environment under the Competency Based Education (CBE) curriculum from KICD.",
      "Practice sets for these grades are being prepared. They will follow the same approach as the rest of Akademik Study: short concept-by-concept practice, clear worked solutions and lessons parents and teachers can use at home or in class.",
    ],
  },
  {
    slug: "upper-primary",
    name: "Upper Primary",
    grades: [4, 5, 6],
    range: "Grades 4 to 6",
    title: "Upper Primary Revision, Grades 4-6",
    description:
      "CBE Upper Primary revision for Grades 4 to 6 and KPSEA: Maths, Science and Technology, English and Kiswahili with marked practice.",
    about: [
      "Upper Primary covers Grades 4 to 6 and ends with the Kenya Primary School Education Assessment (KPSEA) in Grade 6. Each subject is organised by the strands and sub-strands in the KICD curriculum designs.",
      "Learners practise Mathematics, Science and Technology, English and Kiswahili one concept at a time. Every question has a step-by-step markscheme, and each concept opens a short skills lesson with key facts, a worked example and common mistakes. Interactive experiments cover floating and sinking, shadows, heating and slopes.",
    ],
  },
  {
    slug: "junior-secondary",
    name: "Junior Secondary",
    grades: [7, 8, 9],
    range: "Grades 7 to 9",
    title: "Junior Secondary Revision, Grades 7-9",
    description:
      "Junior Secondary (JSS) revision for Grades 7 to 9 and KJSEA: Maths, Integrated Science, English and Kiswahili with worked markschemes.",
    about: [
      "Junior Secondary (Junior School) covers Grades 7 to 9 and prepares learners for the Kenya Junior School Education Assessment (KJSEA) at the end of Grade 9.",
      "Akademik Study offers Mathematics, Integrated Science, English and Kiswahili with diagrams, graphs, flow charts and virtual experiments. Markschemes award method and accuracy marks in the style used by KNEC examiners, and signed-in learners can track their mastery and weak areas.",
    ],
  },
  {
    slug: "senior-secondary",
    name: "Senior Secondary",
    grades: [10, 11, 12],
    range: "Grades 10 to 12",
    title: "CBE Senior Secondary Revision, Grades 10-12",
    description:
      "CBE Senior Secondary revision for Grades 10 to 12 across the STEM, Social Sciences and Arts & Sports Science pathways, with examiner-style markschemes.",
    about: [
      "Under the CBE pathway, Senior Secondary (Senior School) covers Grades 10 to 12, where learners follow one of three KICD pathways: STEM, Social Sciences, or Arts and Sports Science. Every learner also takes the core subjects of English, Kiswahili, Mathematics and Community Service Learning. For the old 8-4-4 syllabus, use the separate KCSE pathway.",
      "Grade 10 is available now for Mathematics, Physics, Chemistry, Biology, English, Kiswahili, Business Studies, History and Citizenship, Geography and Christian Religious Education, with simulations for moments, half-life and circuits. Grades 11 and 12, and the remaining pathway subjects, are being prepared and will be added as the curriculum rolls out.",
    ],
  },
];

export const getLevel = (slug: string): LevelInfo | undefined =>
  LEVELS.find((l) => l.slug === slug);

/** Subjects that have content for a given grade. */
export const subjectsForGrade = (grade: number) =>
  SUBJECTS.filter((s) => s.grades.includes(grade));
