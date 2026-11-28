import { Link, useParams } from "react-router-dom";
import { useQuery, useConvexAuth } from "convex/react";
import { ChevronRight, LibraryBig } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import MasteryBadge from "@/components/mastery-badge.tsx";
import MathText from "@/components/math-text.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";
import {
  getKcseForm,
  getKcseSubject,
  kcseContentSubject,
  kcseFormPath,
} from "@/lib/kcse-pathway.ts";
import { useSeo } from "@/hooks/use-seo.ts";
import NotFound from "../NotFound.tsx";

export default function KcseSubjectPage() {
  const { formSlug, subjectSlug } = useParams();
  const form = getKcseForm(formSlug);
  const subject = getKcseSubject(subjectSlug);
  const contentSubject = subject ? kcseContentSubject(subject.slug) : "";
  const known = Boolean(form && subject);
  const overview = useQuery(
    api.curriculum.getGradeOverview,
    known ? { subject: contentSubject, grade: form!.form } : "skip",
  );
  const { isAuthenticated } = useConvexAuth();
  const mastery = useQuery(
    api.progress.gradeMastery,
    known && isAuthenticated
      ? { subject: contentSubject, grade: form!.form }
      : "skip",
  );

  useSeo({
    title:
      form && subject ? `${form.name} ${subject.name} Revision` : undefined,
    description:
      form && subject
        ? `${form.name} ${subject.name} practice for the old 8-4-4 KCSE syllabus, with worked markschemes.`
        : undefined,
    path:
      form && subject
        ? `/kcse-pathway/${form.slug}/${subject.slug}`
        : undefined,
  });

  if (!form || !subject) return <NotFound />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to="/kcse-pathway"
          className="cursor-pointer hover:text-foreground"
        >
          KCSE Pathway
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to={kcseFormPath(form)}
          className="cursor-pointer hover:text-foreground"
        >
          {form.name}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{subject.name}</span>
      </nav>

      <header className="mb-8">
        <p className="text-sm font-medium text-primary">
          8-4-4 syllabus · {form.name} · {form.exam}
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          {form.name} {subject.name}
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Choose a concept to open its practice set. Each concept has a skills
          lesson and questions with full markschemes.
        </p>
      </header>

      {overview === undefined ? (
        <div className="space-y-4">
          <Skeleton className="h-10 w-full max-w-lg" />
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      ) : overview.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <LibraryBig />
            </EmptyMedia>
            <EmptyTitle>Content is on its way</EmptyTitle>
            <EmptyDescription>
              {form.name} {subject.name} practice sets are being prepared. Check
              back soon.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <Tabs defaultValue={overview[0]._id}>
          <div className="-mx-4 overflow-x-auto px-4 pb-1">
            <TabsList className="w-max min-w-full justify-start">
              {overview.map((s) => (
                <TabsTrigger
                  key={s._id}
                  value={s._id}
                  className="flex-none cursor-pointer px-3 sm:flex-1"
                >
                  {s.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {overview.map((strand) => (
            <TabsContent
              key={strand._id}
              value={strand._id}
              className="mt-6 space-y-6"
            >
              {strand.subStrands.map((sub, i) => (
                <section key={sub._id} className="rounded-xl border bg-card">
                  <div className="flex gap-4 border-b p-5">
                    <span className="font-serif text-2xl font-semibold text-primary/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="text-lg font-semibold">{sub.title}</h2>
                      <p className="text-sm text-muted-foreground">
                        {sub.description}
                      </p>
                    </div>
                  </div>
                  <ul className="divide-y">
                    {sub.concepts.map((c) => (
                      <li key={c._id}>
                        <Link
                          to={`/concept/${c._id}`}
                          className="group flex cursor-pointer items-center gap-4 px-5 py-4 transition hover:bg-muted/50"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-medium group-hover:text-primary">
                              {c.title}
                            </p>
                            <p className="line-clamp-1 text-sm text-muted-foreground">
                              <MathText text={c.summary} />
                            </p>
                          </div>
                          {mastery?.[c._id] && (
                            <MasteryBadge
                              level={mastery[c._id].level}
                              mastery={mastery[c._id].mastery}
                              className="hidden sm:inline-flex"
                            />
                          )}
                          <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                            {c.questionCount} Qs
                          </span>
                          <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}
