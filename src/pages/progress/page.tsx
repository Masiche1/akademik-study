import { Link } from "react-router-dom";
import {
  Authenticated,
  AuthLoading,
  Unauthenticated,
  useQuery,
} from "convex/react";
import {
  BarChart3,
  CheckCircle2,
  Flame,
  LineChart,
  Target,
  TriangleAlert,
} from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty.tsx";
import { getAnySubject } from "@/lib/subjects.ts";
import MasteryBadge, { MasteryBar } from "@/components/mastery-badge.tsx";
import { useSeo } from "@/hooks/use-seo.ts";
import ConceptList from "./_components/concept-list.tsx";
import HistoryList from "./_components/history-list.tsx";
import MySets from "./_components/my-sets.tsx";
import MyClasses from "./_components/my-classes.tsx";

export default function ProgressPage() {
  useSeo({ title: "My progress", path: "/progress" });
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <p className="text-sm font-medium text-primary">Your revision</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          My progress
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Every answer you submit is saved here. See what you have mastered and
          where to practise next.
        </p>
      </header>
      <AuthLoading>
        <ProgressSkeleton />
      </AuthLoading>
      <Unauthenticated>
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <LineChart />
            </EmptyMedia>
            <EmptyTitle>Sign in to track your progress</EmptyTitle>
            <EmptyDescription>
              Your answers, mastery and weak areas are saved to your account.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <SignInButton />
          </EmptyContent>
        </Empty>
      </Unauthenticated>
      <Authenticated>
        <MySets />
        <MyClasses />
        <Dashboard />
      </Authenticated>
    </div>
  );
}

function ProgressSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

function Dashboard() {
  const data = useQuery(api.progress.overview, {});
  if (data === undefined) return <ProgressSkeleton />;
  if (data === null || data.totals.attempts === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Target />
          </EmptyMedia>
          <EmptyTitle>No answers yet</EmptyTitle>
          <EmptyDescription>
            Answer a few questions in any concept and your progress will appear
            here.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild size="sm">
            <Link to="/#grades">Start practising</Link>
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  const stats = [
    { icon: Flame, label: "Answers submitted", value: data.totals.attempts },
    { icon: BarChart3, label: "Accuracy", value: `${data.totals.accuracy}%` },
    {
      icon: Target,
      label: "Concepts started",
      value: data.totals.conceptsStarted,
    },
    {
      icon: CheckCircle2,
      label: "Concepts mastered",
      value: data.totals.mastered,
    },
  ];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border bg-card p-4">
            <s.icon className="size-5 text-primary" />
            <p className="mt-3 font-serif text-3xl font-semibold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold">By subject</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.subjects.map((s) => {
            const info = getAnySubject(s.subject);
            const Icon = info?.icon;
            const level =
              s.mastery >= 80
                ? "mastered"
                : s.mastery >= 50
                  ? "developing"
                  : "learning";
            return (
              <div key={s.subject} className="rounded-2xl border bg-card p-4">
                <div className="flex items-center gap-2">
                  {Icon && <Icon className="size-4 text-primary" />}
                  <p className="font-medium">{info?.name ?? s.subject}</p>
                  <MasteryBadge
                    level={level}
                    mastery={s.mastery}
                    className="ml-auto"
                  />
                </div>
                <MasteryBar
                  mastery={s.mastery}
                  level={level}
                  className="mt-3"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                  {s.mastered} of {s.concepts} practised{" "}
                  {s.concepts === 1 ? "concept" : "concepts"} mastered
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-1 flex items-center gap-2 text-xl font-semibold">
            <TriangleAlert className="size-5 text-destructive" /> Work on these
            next
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Concepts where most of your latest answers were wrong.
          </p>
          <ConceptList
            items={data.weak}
            empty="No weak areas right now. Keep practising to stay sharp."
            action="Practise again"
          />
        </section>
        <section>
          <h2 className="mb-1 text-xl font-semibold">Keep going</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Concepts you started but have not mastered yet.
          </p>
          <ConceptList
            items={data.continueWith}
            empty="Everything you started is mastered."
            action="Continue"
          />
        </section>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Answer history</h2>
        <HistoryList />
      </section>
    </div>
  );
}
