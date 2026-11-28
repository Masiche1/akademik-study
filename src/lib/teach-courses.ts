import { getSubject } from "./subjects.ts";
import { GRADE_INFO } from "./grades.ts";

/**
 * A "course" in the teacher portal is a subject + grade pair, encoded as
 * "subject:grade" (e.g. "mathematics:10"). These helpers replace the static
 * course catalog Akademik Space used: titles come from the app's own subject
 * and grade metadata, and question lists come from Convex (teachCatalog).
 */

export type CourseRef = { subject: string; grade: number };

export function parseCourseId(courseId: string): CourseRef | null {
  const i = courseId.lastIndexOf(":");
  if (i <= 0) return null;
  const grade = Number(courseId.slice(i + 1));
  if (!Number.isInteger(grade)) return null;
  return { subject: courseId.slice(0, i), grade };
}

export function formatCourseId(ref: CourseRef): string {
  return `${ref.subject}:${ref.grade}`;
}

const gradeLabel = (grade: number) =>
  GRADE_INFO.find((g) => g.grade === grade)?.level ?? `Grade ${grade}`;

/** "Mathematics · Grade 10" — falls back to the raw subject slug when unknown. */
export function courseTitle(courseId: string): string {
  const ref = parseCourseId(courseId);
  if (!ref) return courseId;
  const subject = getSubject(ref.subject);
  const name = subject?.name ?? ref.subject.replace(/-/g, " ");
  return `${name} · ${gradeLabel(ref.grade)}`;
}

/** "Grade 10" alone, for places with no room for the subject. */
export function courseGradeLabel(courseId: string): string {
  const ref = parseCourseId(courseId);
  return ref ? gradeLabel(ref.grade) : courseId;
}

/** Strip KaTeX/markdown noise for one-line previews. */
export function plainPreview(text: string, max = 90): string {
  const plain = text
    .replace(/\$\$?([^$]+)\$\$?/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > max ? `${plain.slice(0, max - 1).trimEnd()}…` : plain;
}
