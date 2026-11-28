import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  BookOpen,
  ChevronRight,
  Layers3,
  Lightbulb,
  PencilLine,
  Rocket,
} from "lucide-react";
import { useSeo } from "@/hooks/use-seo.ts";
import {
  getStemCourse,
  getStemGrade,
  stemCoursePath,
  type StemGradeId,
} from "@/lib/stem-pathway.ts";
import { getStemLessons } from "@/lib/stem-lessons-data.ts";
import { getStemLessonsV2 } from "@/lib/stem-lessons-data-v2.ts";
import { getStemLessonsV3 } from "@/lib/stem-lessons-data-v3.ts";
import { getStemLessonsV4 } from "@/lib/stem-lessons-data-v4.ts";
import { getStemQuiz } from "@/lib/stem-quiz-data.ts";
import { getStemQuizV2 } from "@/lib/stem-quiz-data-v2.ts";
import { getStemQuizV3 } from "@/lib/stem-quiz-data-v3.ts";
import { getStemQuizV4 } from "@/lib/stem-quiz-data-v4.ts";
import { STEM_GRADE_IDS } from "@/lib/stem-pathway-data.ts";
import { StemQuiz } from "./_components/stem-quiz.tsx";
import NotFound from "../NotFound.tsx";

export default function StemGradePage() {
  const { courseSlug, gradeId } = useParams();
  const course = getStemCourse(courseSlug);
  const validGrade = STEM_GRADE_IDS.includes(gradeId as StemGradeId)
    ? (gradeId as StemGradeId)
    : undefined;
  const grade =
    course && validGrade ? getStemGrade(course, validGrade) : undefined;
  const lessons =
    course && grade
      ? (getStemLessons(course.slug, grade.id) ??
        getStemLessonsV2(course.slug, grade.id) ??
        getStemLessonsV3(course.slug, grade.id) ??
        getStemLessonsV4(course.slug, grade.id))
      : undefined;

  useSeo({
    title: course && grade ? `${course.name} ${grade.name} · STEM` : undefined,
    description:
      course && grade
        ? `${course.name} ${grade.name} annual units in the Akademik STEM pathway.`
        : undefined,
    path:
      course && grade ? `/stem-pathway/${course.slug}/${grade.id}` : undefined,
  });

  if (!course || !grade) return <NotFound />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to="/stem-pathway"
          className="cursor-pointer hover:text-foreground"
        >
          STEM Pathway
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to={stemCoursePath(course.slug)}
          className="cursor-pointer hover:text-foreground"
        >
          {course.name}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{grade.name}</span>
      </nav>

      <header className="mb-8">
        <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <course.icon className="size-6" />
        </span>
        <p className="mt-4 text-sm font-medium text-primary">
          {grade.phase.name} · {grade.progression.name} progression
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          {course.name} · {grade.name}
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {lessons
            ? "Detailed lessons with teaching guidance, vocabulary, activities, practice and misconception notes, following the concrete-to-abstract progression."
            : "Three annual units structure the year. Each unit will expand into subtopics, lessons, worked examples, practice sets and markschemes as content is authored."}
        </p>
      </header>

      {lessons && (
        <div className="mb-10 space-y-6">
          {lessons.lessons.map((lesson, lessonIndex) => {
            const quiz =
              getStemQuiz(course.slug, grade.id, lessonIndex) ??
              getStemQuizV2(course.slug, grade.id, lessonIndex) ??
              getStemQuizV3(course.slug, grade.id, lessonIndex) ??
              getStemQuizV4(course.slug, grade.id, lessonIndex);
            return (
              <section
                key={lesson.num}
                className="rounded-xl border bg-card p-5 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-serif text-lg font-semibold text-primary">
                    {lesson.num}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl font-semibold">
                      {lesson.num}. {lesson.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {lesson.concept}
                    </p>
                    {lesson.intentions && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        <span className="font-medium">
                          Learning intentions:
                        </span>{" "}
                        {lesson.intentions}
                      </p>
                    )}
                  </div>
                </div>

                {lesson.vocabulary.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Key vocabulary
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {lesson.vocabulary.map((word) => (
                        <span
                          key={word}
                          className="rounded-full border bg-secondary/60 px-2.5 py-0.5 text-xs"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(lesson.activity || lesson.practice) && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {lesson.activity && (
                      <div className="rounded-lg border bg-secondary/30 p-4">
                        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          <Lightbulb className="size-3.5" /> Teacher-guided
                          activity
                        </p>
                        <p className="mt-2 text-sm leading-relaxed">
                          {lesson.activity}
                        </p>
                      </div>
                    )}
                    {lesson.practice && (
                      <div className="rounded-lg border bg-secondary/30 p-4">
                        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          <PencilLine className="size-3.5" /> Practice and
                          application
                        </p>
                        <p className="mt-2 text-sm leading-relaxed">
                          {lesson.practice}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {lesson.answers && (
                  <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-primary">
                      <BookOpen className="size-3.5" /> Answer guidance and
                      assessment
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">
                      {lesson.answers}
                    </p>
                  </div>
                )}

                {lesson.workedExample && (
                  <div className="mt-4 rounded-lg border border-sky-500/25 bg-sky-500/5 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-sky-700">
                      <BookOpen className="size-3.5" /> Worked example
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">
                      {lesson.workedExample}
                    </p>
                  </div>
                )}

                {lesson.extension && (
                  <div className="mt-4 rounded-lg border border-violet-500/25 bg-violet-500/5 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-violet-700">
                      Extension challenge
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">
                      {lesson.extension}
                    </p>
                  </div>
                )}

                {lesson.misconception && (
                  <div className="mt-4 flex gap-3 rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
                        Likely misconception
                      </p>
                      <p className="mt-1 text-sm leading-relaxed">
                        {lesson.misconception}
                      </p>
                    </div>
                  </div>
                )}

                {quiz && quiz.length > 0 && <StemQuiz questions={quiz} />}
              </section>
            );
          })}

          <section className="rounded-xl border bg-secondary/40 p-5">
            <p className="flex items-center gap-2 font-semibold">
              <Rocket className="size-4 text-primary" /> Grade mini-project
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {lessons.project}
            </p>
          </section>
        </div>
      )}

      <div className="grid gap-4">
        {grade.units.map((unit) => (
          <section key={unit.slug} className="rounded-xl border bg-card p-5">
            <div className="flex gap-4">
              <span className="font-serif text-3xl font-semibold text-primary/60">
                {String(unit.index).padStart(2, "0")}
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Unit {unit.index}
                </p>
                <h2 className="mt-1 text-xl font-semibold">{unit.title}</h2>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1">
                    <Layers3 className="size-3.5" />{" "}
                    {lessons ? "Annual overview" : "Subtopics pending"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1">
                    {lessons ? "Lessons above" : "Lessons pending"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1">
                    Practice set pending
                  </span>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-8 rounded-xl border bg-secondary/40 p-5">
        <h2 className="font-semibold">Course strands this grade draws from</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {course.strands.map((strand, index) => (
            <span
              key={strand}
              className="rounded-full border bg-card px-3 py-1 text-sm"
            >
              {index + 1}. {strand}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
