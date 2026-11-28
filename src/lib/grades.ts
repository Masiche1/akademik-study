export type GradeInfo = {
  grade: number;
  level: string;
  stage: "Lower Primary" | "Upper Primary" | "Junior School" | "Senior School";
  exam: string;
};

export const GRADE_INFO: GradeInfo[] = [
  {
    grade: 1,
    level: "Grade 1",
    stage: "Lower Primary",
    exam: "School-based assessment",
  },
  {
    grade: 2,
    level: "Grade 2",
    stage: "Lower Primary",
    exam: "School-based assessment",
  },
  {
    grade: 3,
    level: "Grade 3",
    stage: "Lower Primary",
    exam: "School-based assessment",
  },
  {
    grade: 4,
    level: "Grade 4",
    stage: "Upper Primary",
    exam: "School-based assessment",
  },
  {
    grade: 5,
    level: "Grade 5",
    stage: "Upper Primary",
    exam: "School-based assessment",
  },
  { grade: 6, level: "Grade 6", stage: "Upper Primary", exam: "KPSEA" },
  {
    grade: 7,
    level: "Grade 7",
    stage: "Junior School",
    exam: "School-based assessment",
  },
  {
    grade: 8,
    level: "Grade 8",
    stage: "Junior School",
    exam: "School-based assessment",
  },
  { grade: 9, level: "Grade 9", stage: "Junior School", exam: "KJSEA" },
  {
    grade: 10,
    level: "Grade 10",
    stage: "Senior School",
    exam: "Core Mathematics",
  },
  { grade: 11, level: "Grade 11", stage: "Senior School", exam: "KCSE" },
  { grade: 12, level: "Grade 12", stage: "Senior School", exam: "KCSE" },
];

export const DIFFICULTY_LABEL = {
  foundation: "Foundation",
  standard: "Standard",
  advanced: "Advanced",
} as const;
