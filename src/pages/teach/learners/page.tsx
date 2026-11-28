import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { format } from "date-fns";
import { CheckCircle2, GraduationCap, XCircle } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import { Badge } from "@/components/ui/badge.tsx";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import MasteryBadge, { MasteryBar } from "@/components/mastery-badge.tsx";
import { courseTitle, formatCourseId } from "@/lib/teach-courses.ts";
import { masteryLevel } from "@/lib/mastery.ts";
import { cn } from "@/lib/utils.ts";
import TeachGate, { PortalSkeleton } from "../_components/teach-gate.tsx";
import TeachCrumbs from "../_components/teach-crumbs.tsx";
import { classPath } from "../_lib/teach.ts";
import LearnerSets from "./_components/learner-sets.tsx";

type LearnerData = NonNullable<FunctionReturnType<typeof api.teach.learner>>;
type ConceptRow = LearnerData["courses"][number];

/** One subject+grade course: average mastery plus the concepts practised in it. */
function CourseCard({ title, rows }: { title: string; rows: ConceptRow[] }) {
  const started = rows.filter((r) => r.attempted > 0);
  const avgMastery =
    started.length > 0
      ? Math.round(started.reduce((n, r) => n + r.mastery, 0) / started.length)
      : 0;
  const level = masteryLevel(avgMastery, started.length);
  return (
    <div className="space-y-3 rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-serif text-lg font-semibold">{title}</p>
        <MasteryBadge
          level={level}
          mastery={started.length > 0 ? avgMastery : undefined}
        />
      </div>
      <MasteryBar mastery={avgMastery} level={level} />
      <p className="text-xs text-muted-foreground">
        {started.length} of {rows.length} concepts started
      </p>
      <ul className="divide-y">
        {rows.map((r) => {
          const l = masteryLevel(r.mastery, r.attempted);
          return (
            <li key={r.conceptId} className="flex items-center gap-3 py-2">
              <span className="min-w-0 flex-1 truncate text-sm">
                {r.conceptTitle}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {r.attempted}q
              </span>
              <span className="w-10 text-right font-mono text-xs font-semibold">
                {r.attempted > 0 ? `${r.mastery}%` : "-"}
              </span>
              <span
                className={cn(
                  "w-20 text-right text-xs",
                  l === "mastered"
                    ? "text-chart-3"
                    : l === "notStarted"
                      ? "text-muted-foreground"
                      : "text-foreground",
                )}
              >
                {l === "notStarted"
                  ? ""
                  : l === "mastered"
                    ? "Mastered"
                    : l === "developing"
                      ? "Developing"
                      : "Learning"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function LearnerView({ orgId, userId }: { orgId: string; userId: string }) {
  const data = useQuery(api.teach.learner, { orgId, userId });

  // Group per-concept progress rows into subject+grade courses.
  const courses = useMemo(() => {
    if (!data) return [];
    const map = new Map<string, ConceptRow[]>();
    for (const c of data.courses) {
      const id = formatCourseId({ subject: c.subject, grade: c.grade });
      const list = map.get(id) ?? [];
      list.push(c);
      map.set(id, list);
    }
    return [...map.entries()].map(([id, rows]) => ({
      id,
      title: courseTitle(id),
      rows: rows.sort((a, b) => a.conceptTitle.localeCompare(b.conceptTitle)),
    }));
  }, [data]);

  if (data === undefined) return <PortalSkeleton />;
  if (data === null) {
    return (
      <Empty className="rounded-2xl border bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <GraduationCap />
          </EmptyMedia>
          <EmptyTitle>You cannot view this learner</EmptyTitle>
          <EmptyDescription>
            Teachers can see students in their own classes. Administrators can
            see every enrolled student.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const totals = data.courses.reduce(
    (t, c) => ({
      attempted: t.attempted + c.attempted,
      mastered:
        t.mastered +
        (masteryLevel(c.mastery, c.attempted) === "mastered" ? 1 : 0),
    }),
    { attempted: 0, mastered: 0 },
  );
  const stats = [
    { label: "Questions attempted", value: totals.attempted },
    {
      label: "Concepts mastered",
      value: `${totals.mastered}/${data.courses.length}`,
    },
  ];

  return (
    <>
      <TeachCrumbs
        items={[
          { label: data.orgName, to: `/teach?org=${data.orgId}` },
          { label: data.name },
        ]}
      />
      <div className="flex flex-wrap items-center gap-4 pb-8">
        <span className="flex size-14 items-center justify-center rounded-full bg-secondary font-serif text-2xl font-semibold">
          {data.name.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            {data.name}
          </h1>
          <p className="truncate text-sm text-muted-foreground">
            {data.email ?? "No email"}
            {data.joinedAt &&
              ` / joined ${format(new Date(data.joinedAt), "d MMM yyyy")}`}
          </p>
        </div>
      </div>
      {data.classes.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-8">
          {data.classes.map((c) => (
            <Badge key={c._id} variant="secondary" asChild>
              <Link to={classPath(c._id)} className="cursor-pointer">
                {c.name}
              </Link>
            </Badge>
          ))}
        </div>
      )}

      {courses.length === 0 ? (
        <Empty className="rounded-2xl border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <GraduationCap />
            </EmptyMedia>
            <EmptyTitle>No practice saved yet</EmptyTitle>
            <EmptyDescription>
              {data.name}'s marks and concept mastery appear here once they
              answer questions.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="space-y-10">
          <dl className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border bg-card p-4">
                <dd className="font-serif text-3xl font-semibold">{s.value}</dd>
                <dt className="text-xs text-muted-foreground sm:text-sm">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold">Courses</h2>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              {courses.map((c) => (
                <CourseCard key={c.id} title={c.title} rows={c.rows} />
              ))}
            </div>
          </section>
          {data.recent.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold">
                Recent answers
              </h2>
              <ol className="divide-y rounded-2xl border bg-card">
                {data.recent.map((r) => (
                  <li
                    key={r.questionId}
                    className="flex items-center gap-3 p-4"
                  >
                    {r.lastCorrect ? (
                      <CheckCircle2 className="size-4 shrink-0 text-chart-3" />
                    ) : (
                      <XCircle className="size-4 shrink-0 text-destructive" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">
                        {r.prompt || "Question"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {r.conceptTitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {r.tries} {r.tries === 1 ? "try" : "tries"}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      )}
      <div className="pt-10">
        <LearnerSets orgId={data.orgId} userId={data.userId} />
      </div>
    </>
  );
}

export default function LearnerPage() {
  const { orgId = "", userId = "" } = useParams();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <TeachGate>
        <LearnerView orgId={orgId} userId={userId} />
      </TeachGate>
    </div>
  );
}
