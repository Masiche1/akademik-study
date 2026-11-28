/* Past-paper catalog. Each exam maps its subjects onto the curriculum
 * content that feeds the papers: `contentSubject` is the Convex subject slug
 * and `grades` the grade (or KCSE form) rows the sampler draws from. A paper
 * "year" is just a seed, so every year produces a different paper. */

export type PaperSubject = {
  slug: string;
  name: string;
  contentSubject: string;
  grades: number[];
  years: number[];
};

export type PaperExam = {
  slug: string;
  name: string;
  full: string;
  blurb: string;
  subjects: PaperSubject[];
};

const YEARS = [2022, 2023, 2024];

const cbeSubject = (
  slug: string,
  name: string,
  grades: number[],
): PaperSubject => ({
  slug,
  name,
  contentSubject: slug,
  grades,
  years: YEARS,
});

const kcseSubject = (slug: string, name: string): PaperSubject => ({
  slug,
  name,
  contentSubject: `kcse-${slug}`,
  // KCSE content covers Forms 1-3; papers draw across the whole syllabus.
  grades: [1, 2, 3],
  years: YEARS,
});

export const PAST_PAPER_EXAMS: PaperExam[] = [
  {
    slug: "kpsea",
    name: "KPSEA",
    full: "Kenya Primary School Education Assessment",
    blurb:
      "End-of-Upper-Primary national assessment. Papers are drawn from Grade 6 curriculum content.",
    subjects: [
      cbeSubject("mathematics", "Mathematics", [6]),
      cbeSubject("english", "English", [6]),
      cbeSubject("kiswahili", "Kiswahili", [6]),
      cbeSubject("science-technology", "Science & Technology", [6]),
      cbeSubject("social-studies", "Social Studies", [6]),
    ],
  },
  {
    slug: "kjsea",
    name: "KJSEA",
    full: "Kenya Junior School Education Assessment",
    blurb:
      "End-of-Junior-Secondary national assessment. Papers are drawn from Grade 9 curriculum content.",
    subjects: [
      cbeSubject("mathematics", "Mathematics", [9]),
      cbeSubject("english", "English", [9]),
      cbeSubject("kiswahili", "Kiswahili", [9]),
      cbeSubject("integrated-science", "Integrated Science", [9]),
      cbeSubject("social-studies", "Social Studies", [9]),
    ],
  },
  {
    slug: "knec-senior",
    name: "KNEC Senior School",
    full: "End-of-cycle assessment for CBE Senior Secondary",
    blurb:
      "Exit assessment for CBE Senior School. Papers draw on the Senior School core subjects across Grades 10 and 11.",
    subjects: [
      cbeSubject("mathematics", "Mathematics", [10, 11]),
      cbeSubject("english", "English", [10, 11]),
      cbeSubject("kiswahili", "Kiswahili", [10, 11]),
      cbeSubject("physics", "Physics", [10, 11]),
      cbeSubject("chemistry", "Chemistry", [10, 11]),
      cbeSubject("biology", "Biology", [10, 11]),
      cbeSubject("business-studies", "Business Studies", [10, 11]),
      cbeSubject("history-and-citizenship", "History & Citizenship", [10, 11]),
      cbeSubject("geography", "Geography", [10, 11]),
      cbeSubject(
        "christian-religious-education",
        "Christian Religious Education",
        [10, 11],
      ),
    ],
  },
  {
    slug: "kcpe",
    name: "KCPE",
    full: "Kenya Certificate of Primary Education",
    blurb:
      "The 8-4-4 primary leaving certificate. Exam-style papers drawn from our upper-primary question bank.",
    subjects: [
      cbeSubject("mathematics", "Mathematics", [6]),
      cbeSubject("english", "English", [6]),
      cbeSubject("kiswahili", "Kiswahili", [6]),
      cbeSubject("science-technology", "Science & Technology", [6]),
      cbeSubject("social-studies", "Social Studies", [6]),
    ],
  },
  {
    slug: "kcse",
    name: "KCSE",
    full: "Kenya Certificate of Secondary Education",
    blurb:
      "The 8-4-4 secondary exit examination. Papers draw on the KCSE question bank covering Forms 1 to 3.",
    subjects: [
      kcseSubject("mathematics", "Mathematics"),
      kcseSubject("english", "English"),
      kcseSubject("kiswahili", "Kiswahili"),
      kcseSubject("physics", "Physics"),
      kcseSubject("chemistry", "Chemistry"),
      kcseSubject("biology", "Biology"),
    ],
  },
];

export const getPaperExam = (slug: string | undefined) =>
  PAST_PAPER_EXAMS.find((e) => e.slug === slug);

export const getPaperSubject = (
  exam: PaperExam | undefined,
  slug: string | undefined,
) => exam?.subjects.find((s) => s.slug === slug);

export const paperSubjectPath = (examSlug: string, subjectSlug: string) =>
  `/past-papers/${examSlug}/${subjectSlug}`;

export const paperPath = (
  examSlug: string,
  subjectSlug: string,
  year: number,
) => `/past-papers/${examSlug}/${subjectSlug}/${year}`;

/** Stable numeric seed for a paper, so each year samples differently. */
export function paperSeed(examSlug: string, subjectSlug: string, year: number) {
  const key = `${examSlug}:${subjectSlug}:${year}`;
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const PAPER_QUESTION_COUNT = 15;
/** Rough exam pacing: about 90 seconds per mark-style question. */
export const paperDurationMinutes = (questionCount: number) =>
  Math.max(20, Math.round(questionCount * 1.5));
