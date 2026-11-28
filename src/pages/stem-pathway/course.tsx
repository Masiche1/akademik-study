import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, Target } from "lucide-react";
import { useSeo } from "@/hooks/use-seo.ts";
import {
  getStemCourse,
  STEM_PHASES,
  stemGradePath,
  stemCoursePath,
} from "@/lib/stem-pathway.ts";
import NotFound from "../NotFound.tsx";

export default function StemCoursePage() {
  const { courseSlug } = useParams();
  const course = getStemCourse(courseSlug);

  useSeo({
    title: course ? `${course.name} · STEM` : undefined,
    description: course
      ? `${course.subtitle}. K–12 curriculum structure with strands, progression bands and annual units.`
      : undefined,
    path: course ? stemCoursePath(course.slug) : undefined,
  });

  if (!course) return <NotFound />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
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
        <span className="text-foreground">{course.name}</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <course.icon className="size-6" />
        </span>
        <p className="mt-4 text-sm font-medium text-primary">
          Akademik STEM · K–12
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          {course.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{course.subtitle}</p>
        <p className="mt-4 text-muted-foreground">{course.purpose}</p>
      </header>

      <section className="mb-10 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="rounded-xl border bg-card p-5">
          <h2 className="font-serif text-xl font-semibold">
            Disciplinary strands
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The course-level strands that organise concepts, lessons and
            assessments across the pathway.
          </p>
          <ol className="mt-4 space-y-2">
            {course.strands.map((strand, index) => (
              <li
                key={strand}
                className="flex gap-3 rounded-lg border px-4 py-3"
              >
                <span className="font-serif text-lg font-semibold text-primary/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-medium">{strand}</span>
              </li>
            ))}
          </ol>
        </div>

        <aside className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-2 text-primary">
            <Target className="size-4" />
            <h2 className="font-semibold">Interdisciplinary project spine</h2>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {course.projectSpine}
          </p>
          <div className="mt-5 rounded-lg bg-secondary/60 p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Authoring sequence</p>
            <p className="mt-1">
              Unit → subtopic → lesson → concept/worked example → practice set →
              question → markscheme.
            </p>
          </div>
        </aside>
      </section>

      <div className="space-y-8">
        {STEM_PHASES.map((phase) => {
          const grades = course.grades.filter(
            (grade) => grade.phase.slug === phase.slug,
          );
          return (
            <section key={phase.slug}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-primary">
                    {phase.range}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold">
                    {phase.name}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  {grades.length} grades
                </p>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {grades.map((grade) => (
                  <Link
                    key={grade.id}
                    to={stemGradePath(course.slug, grade.id)}
                    className="group rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {grade.progression.name} · {grade.progression.range}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold group-hover:text-primary">
                          {grade.name}
                        </h3>
                      </div>
                      <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {grade.units.map((unit) => (
                        <li key={unit.slug} className="flex gap-2">
                          <span className="font-medium text-primary/70">
                            {unit.index}.
                          </span>
                          <span>{unit.title}</span>
                        </li>
                      ))}
                    </ul>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
