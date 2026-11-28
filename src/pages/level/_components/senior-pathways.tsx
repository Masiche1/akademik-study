import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import {
  CORE_SUBJECTS,
  PATHWAYS,
  type PathwaySubject,
} from "@/lib/pathways.ts";
import { getSubject, gradePath } from "@/lib/subjects.ts";
import { cn } from "@/lib/utils.ts";

function subjectLink(s: PathwaySubject): string | undefined {
  const info = s.subject ? getSubject(s.subject) : undefined;
  // Senior School content currently lives at Grade 10.
  return info?.grades.includes(10) ? gradePath(info.slug, 10) : undefined;
}

function SubjectChip({
  s,
  compact = false,
}: {
  s: PathwaySubject;
  compact?: boolean;
}) {
  const href = subjectLink(s);
  const Icon = s.subject ? getSubject(s.subject)?.icon : undefined;
  const inner = (
    <>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary",
          compact ? "size-7" : "size-8",
        )}
      >
        {Icon ? <Icon className="size-4" /> : <BookOpen className="size-4" />}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block truncate font-medium",
            href && "group-hover:text-primary",
          )}
        >
          {s.name}
        </span>
        {s.note && (
          <span className="block truncate text-xs text-muted-foreground">
            {s.note}
          </span>
        )}
      </span>
      {href ? (
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
      ) : (
        <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3.5" /> Soon
        </span>
      )}
    </>
  );
  const cls = cn(
    "group flex items-center gap-3 rounded-lg border p-3",
    href &&
      "cursor-pointer transition hover:border-primary/40 hover:bg-muted/50",
  );
  return href ? (
    <li className="min-w-0">
      <Link to={href} className={cls}>
        {inner}
      </Link>
    </li>
  ) : (
    <li className={cn(cls, "min-w-0")}>{inner}</li>
  );
}

export default function SeniorPathways() {
  return (
    <div className="space-y-8">
      <section
        aria-label="Core subjects"
        className="overflow-hidden rounded-xl border bg-card p-5"
      >
        <h2 className="font-serif text-xl font-semibold">
          Core subjects (all pathways)
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every Senior School learner takes these, whatever pathway they choose.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SUBJECTS.map((s) => (
            <SubjectChip key={s.name} s={s} />
          ))}
        </ul>
      </section>

      {PATHWAYS.map((p) => (
        <section
          key={p.slug}
          className="overflow-hidden rounded-xl border bg-card p-5"
          aria-label={p.name}
        >
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <p.icon className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-2xl font-semibold">
                {p.name}{" "}
                <span className="text-base font-normal text-muted-foreground">
                  · {p.short}
                </span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <p className="mt-2 max-w-3xl text-sm text-foreground/85">
                {p.description}
              </p>
            </div>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {p.groups.map((g) => (
              <div key={g.title} className="min-w-0">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  {g.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {g.subjects.map((s) => (
                    <SubjectChip key={s.name} s={s} compact />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
