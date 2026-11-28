import { useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery, useConvexAuth } from "convex/react";
import { BookOpen, Check, ChevronRight, FileQuestion, X } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Button } from "@/components/ui/button.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty.tsx";
import { DIFFICULTY_LABEL } from "@/lib/grades.ts";
import { getAnySubject, gradePath } from "@/lib/subjects.ts";
import { cn } from "@/lib/utils.ts";
import { useSeo } from "@/hooks/use-seo.ts";
import QuestionPlayer from "./_components/question-player.tsx";
import LessonSheet from "./_components/lesson-sheet.tsx";
import MoreLikeThis from "./_components/more-like-this.tsx";
import MasteryBadge, { MasteryBar } from "@/components/mastery-badge.tsx";

export default function ConceptPage() {
  const { conceptId } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  // `?lesson=open` opens the skills lesson straight away (shareable lesson links)
  const [lessonOpen, setLessonOpen] = useState(() => params.get("lesson") === "open");
  const moreRef = useRef<HTMLDivElement>(null);
  const concept = useQuery(api.curriculum.getConcept, {
    conceptId: conceptId ?? "",
  });
  const { isAuthenticated } = useConvexAuth();
  const status = useQuery(
    api.progress.conceptStatus,
    isAuthenticated && concept ? { conceptId: concept._id } : "skip",
  );
  const subjectInfo = concept ? getAnySubject(concept.subject) : undefined;
  const levelLabel = concept?.subject.startsWith("kcse-")
    ? `Form ${concept.grade}`
    : `Grade ${concept?.grade ?? ""}`;

  useSeo({
    title: concept ? `${concept.title} - ${levelLabel} ${subjectInfo?.name ?? ""}` : undefined,
    description: concept?.summary,
    path: concept ? `/concept/${concept._id}` : undefined,
  });

  if (concept === undefined) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-10">
        <Skeleton className="h-6 w-64" />
        <Skeleton className="h-10 w-96 max-w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }
  if (concept === null) {
    return (
      <Empty className="mx-auto my-16 max-w-md border">
        <EmptyHeader>
          <EmptyMedia variant="icon"><FileQuestion /></EmptyMedia>
          <EmptyTitle>Concept not found</EmptyTitle>
          <EmptyDescription>It may have been moved or removed.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild size="sm"><Link to="/">Back to grades</Link></Button>
        </EmptyContent>
      </Empty>
    );
  }

  const qParam = params.get("q");
  const found = concept.questions.findIndex((q) => q._id === qParam);
  const index = found === -1 ? 0 : found;
  const currentQ = concept.questions[index];

  const goTo = (i: number) => {
    const q = concept.questions[i];
    if (q) setParams({ q: q._id }, { replace: true });
  };

  const pickRelated = (cId: Id<"concepts">, qId: Id<"questions">) => {
    if (cId === concept._id) setParams({ q: qId }, { replace: true });
    else navigate(`/concept/${cId}?q=${qId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">Home</Link>
        <ChevronRight className="size-3.5" />
        <Link to={gradePath(concept.subject, concept.grade)} className="cursor-pointer hover:text-foreground">
          {subjectInfo?.short ?? ""} {levelLabel}
        </Link>
        <ChevronRight className="size-3.5" />
        <span>{concept.strandTitle}</span>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{concept.subStrandTitle}</span>
      </nav>

      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight">{concept.title}</h1>
          <p className="mt-1 max-w-2xl text-muted-foreground">{concept.summary}</p>
        </div>
        <Button variant="secondary" onClick={() => setLessonOpen(true)}>
          <BookOpen /> Open skills lesson
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {concept.questions.map((q, i) => {
              const result = status?.results[q._id];
              return (
                <button
                  key={q._id}
                  type="button"
                  onClick={() => goTo(i)}
                  title={`${DIFFICULTY_LABEL[q.difficulty]}${result === undefined ? "" : result ? " · answered correctly" : " · last answer wrong"}`}
                  className={cn(
                    "relative size-9 cursor-pointer rounded-md border bg-card font-mono text-sm transition hover:border-primary/50",
                    i === index && "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {i + 1}
                  {result !== undefined && (
                    <span
                      className={cn(
                        "absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full text-white",
                        result ? "bg-primary" : "bg-destructive",
                      )}
                    >
                      {result ? <Check className="size-2.5" strokeWidth={3} /> : <X className="size-2.5" strokeWidth={3} />}
                    </span>
                  )}
                </button>
              );
            })}
            {status?.concept && (
              <div className="ml-auto flex min-w-40 items-center gap-2">
                <MasteryBar mastery={status.concept.mastery} level={status.concept.level} className="w-20" />
                <MasteryBadge level={status.concept.level} mastery={status.concept.mastery} />
              </div>
            )}
          </div>
          {currentQ ? (
            <QuestionPlayer
              questionId={currentQ._id}
              index={index}
              total={concept.questions.length}
              onPrev={() => goTo(index - 1)}
              onNext={() => goTo(index + 1)}
              onOpenLesson={() => setLessonOpen(true)}
              onShowMore={() => moreRef.current?.scrollIntoView({ behavior: "smooth" })}
            />
          ) : (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon"><FileQuestion /></EmptyMedia>
                <EmptyTitle>No questions yet</EmptyTitle>
                <EmptyDescription>Read the skills lesson while we add questions.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </div>

        <aside className="min-w-0 space-y-6">
          <div ref={moreRef} className="scroll-mt-20 rounded-2xl border bg-card p-4">
            <h2 className="mb-3 font-semibold">More like this</h2>
            {currentQ && <MoreLikeThis questionId={currentQ._id} onPick={pickRelated} />}
          </div>
          <div className="rounded-2xl border bg-card p-4">
            <h2 className="mb-3 font-semibold">In this sub-strand</h2>
            <ul className="space-y-1">
              {concept.siblings.map((s) => (
                <li key={s._id}>
                  <Link
                    to={`/concept/${s._id}`}
                    className={cn(
                      "block cursor-pointer rounded-md px-2 py-1.5 text-sm hover:bg-muted",
                      s._id === concept._id && "bg-primary/10 font-medium text-primary",
                    )}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <LessonSheet
        open={lessonOpen}
        onOpenChange={setLessonOpen}
        title={concept.title}
        subStrandTitle={concept.subStrandTitle}
        lesson={concept.lesson}
      />
    </div>
  );
}
