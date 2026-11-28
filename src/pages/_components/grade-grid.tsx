import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { ArrowUpRight } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import { GRADE_INFO } from "@/lib/grades.ts";
import { gradePath, SUBJECTS } from "@/lib/subjects.ts";
import { cn } from "@/lib/utils.ts";

const STAGE_STYLE = {
  "Lower Primary": "bg-chart-5/20 text-chart-5",
  "Upper Primary": "bg-accent/25 text-accent-foreground dark:text-accent",
  "Junior School": "bg-primary/10 text-primary",
  "Senior School": "bg-chart-4/15 text-chart-4",
} as const;

export default function GradeGrid() {
  const stats = useQuery(api.curriculum.getGradeStats, {});
  const [subjectSlug, setSubjectSlug] = useState(SUBJECTS[0].slug);
  const subject = SUBJECTS.find((s) => s.slug === subjectSlug) ?? SUBJECTS[0];
  const grades = GRADE_INFO.filter((g) => subject.grades.includes(g.grade));

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Subjects"
      >
        {SUBJECTS.map((s) => (
          <button
            key={s.slug}
            type="button"
            role="tab"
            aria-selected={s.slug === subject.slug}
            onClick={() => setSubjectSlug(s.slug)}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
              s.slug === subject.slug
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card hover:border-primary/40",
            )}
          >
            <s.icon className="size-4" /> {s.name}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{subject.blurb}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {grades.map((g) => {
          const strands = stats?.[`${subject.slug}:${g.grade}`]?.strands;
          return (
            <Link
              key={g.grade}
              to={gradePath(subject.slug, g.grade)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="pointer-events-none absolute right-1 -bottom-3 font-serif text-8xl font-bold text-primary/[0.07]">
                {g.grade}
              </span>
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-medium",
                    STAGE_STYLE[g.stage],
                  )}
                >
                  {g.stage}
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-primary" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold">
                {g.level}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {subject.short}
                {strands !== undefined && ` · ${strands} strands`}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
