import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  XCircle,
} from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import {
  getPaperExam,
  getPaperSubject,
  PAPER_QUESTION_COUNT,
  paperDurationMinutes,
  paperSeed,
} from "@/lib/past-papers.ts";
import {
  checkAnswer,
  emptyResponse,
  isAnswerEmpty,
  type Response,
} from "@/lib/check-answer.ts";
import SetQuestionBody from "@/components/set-question-body.tsx";
import AnswerInput from "@/pages/concept/_components/answer-input.tsx";
import MarkschemeView from "@/pages/concept/_components/markscheme-view.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Spinner } from "@/components/ui/spinner.tsx";
import { useSeo } from "@/hooks/use-seo.ts";
import { cn } from "@/lib/utils.ts";
import NotFound from "../NotFound.tsx";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function describeResponse(
  response: Response | undefined,
  options?: string[],
): string {
  if (!response || isAnswerEmpty(response)) return "Not answered";
  if (response.type === "mcq") {
    const label =
      response.index !== null ? options?.[response.index] : undefined;
    return label
      ? `${LETTERS[response.index ?? 0]}. ${label}`
      : `Option ${response.index}`;
  }
  return response.raw;
}

type PaperData = NonNullable<FunctionReturnType<typeof api.pastPapers.paper>>;
type PaperQuestion = PaperData[number];

type PaperSittingProps = {
  examName: string;
  subjectName: string;
  year?: string;
  paper: PaperData;
  responses: Record<number, Response>;
  onResponse: (index: number, response: Response) => void;
  onFinish: () => void;
};

function PaperSitting({
  examName,
  subjectName,
  year,
  paper,
  responses,
  onResponse,
  onFinish,
}: PaperSittingProps) {
  const [current, setCurrent] = useState(0);
  const durationSeconds = paperDurationMinutes(paper.length) * 60;
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const secondsRef = useRef(durationSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      secondsRef.current = Math.max(0, secondsRef.current - 1);
      setSecondsLeft(secondsRef.current);
      if (secondsRef.current <= 0) onFinish();
    }, 1000);
    return () => window.clearInterval(id);
  }, [onFinish]);

  const totalQuestions = paper.length;
  const answeredCount = Object.values(responses).filter(
    (r) => !isAnswerEmpty(r),
  ).length;

  const q = paper[current];
  if (!q) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Sticky exam bar */}
      <div className="sticky top-16 z-20 -mx-4 mb-6 border-b bg-background/95 px-4 py-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {examName} · {subjectName} · {year}
            </p>
            <p className="text-xs text-muted-foreground">
              Question {current + 1} of {totalQuestions} · {answeredCount}{" "}
              answered
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-semibold",
                secondsLeft <= 300
                  ? "bg-destructive/10 text-destructive"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              <Clock className="size-4" />
              {formatTime(secondsLeft)}
            </span>
            <Button size="sm" variant="outline" onClick={onFinish}>
              Finish exam
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Palette */}
        <nav aria-label="Questions" className="order-2 lg:order-1">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Question palette
          </p>
          <div className="grid grid-cols-6 gap-2 lg:grid-cols-5">
            {paper.map((item: PaperQuestion) => {
              const response = responses[item.index];
              const answered =
                response !== undefined && !isAnswerEmpty(response);
              const isCurrent = item.index === current;
              return (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => setCurrent(item.index)}
                  className={cn(
                    "flex h-9 cursor-pointer items-center justify-center rounded-md border text-sm font-medium transition",
                    isCurrent &&
                      "border-primary bg-primary text-primary-foreground",
                    !isCurrent &&
                      answered &&
                      "border-primary/40 bg-primary/10 text-primary",
                    !isCurrent &&
                      !answered &&
                      "bg-card text-muted-foreground hover:border-primary/40",
                  )}
                >
                  {item.index + 1}
                </button>
              );
            })}
          </div>
          <p className="mt-3 hidden text-xs text-muted-foreground lg:block">
            <span className="mr-1 inline-block size-2.5 rounded-sm bg-primary/20 align-middle" />
            Answered
          </p>
        </nav>

        {/* Question card */}
        <article className="order-1 space-y-5 rounded-2xl border bg-card p-5 sm:p-7 lg:order-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-xl font-semibold">
              Question {current + 1}
            </span>
            <span className="ml-auto rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-accent-foreground">
              [{q.marks} marks]
            </span>
          </div>
          <SetQuestionBody prompt={q.prompt} diagram={q.diagram} />
          <AnswerInput
            answer={q.answer}
            response={responses[q.index] ?? emptyResponse(q.answer)}
            onChange={(r) => onResponse(q.index, r)}
            locked={false}
            onSubmit={() => {}}
          />
          <div className="flex items-center justify-between border-t pt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={current === 0}
              onClick={() => setCurrent((c) => c - 1)}
            >
              <ChevronLeft className="size-4" /> Previous
            </Button>
            {current < totalQuestions - 1 ? (
              <Button size="sm" onClick={() => setCurrent((c) => c + 1)}>
                Next <ChevronRight className="size-4" />
              </Button>
            ) : (
              <Button size="sm" onClick={onFinish}>
                Finish exam <FileText className="size-4" />
              </Button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export default function PaperPlayerPage() {
  const { examSlug, subjectSlug, year } = useParams();
  const yearNum = Number(year);
  const exam = getPaperExam(examSlug);
  const subject = getPaperSubject(exam, subjectSlug);
  const valid =
    exam &&
    subject &&
    Number.isInteger(yearNum) &&
    subject.years.includes(yearNum);

  useSeo({
    title: valid ? `${exam.name} ${subject.name} ${year} Paper` : undefined,
    description: valid ? `Timed ${exam.name} practice paper.` : undefined,
    path: valid
      ? `/past-papers/${exam.slug}/${subject.slug}/${year}`
      : undefined,
  });

  const args = useMemo(
    () =>
      valid
        ? {
            subject: subject.contentSubject,
            grades: subject.grades,
            seed: paperSeed(exam.slug, subject.slug, yearNum),
            count: PAPER_QUESTION_COUNT,
          }
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [examSlug, subjectSlug, year],
  );

  const paper = useQuery(api.pastPapers.paper, args ? args : "skip");

  const [responses, setResponses] = useState<Record<number, Response>>({});
  const [finished, setFinished] = useState(false);

  const reviewArgs = useMemo(
    () => (finished && args ? args : null),
    [finished, args],
  );
  const review = useQuery(api.pastPapers.review, reviewArgs ?? "skip");
  const finish = useCallback(() => setFinished(true), []);

  if (!valid) return <NotFound />;

  // ---------- Results ----------
  if (finished) {
    const questions = review ?? [];
    const results = questions.map((q) => {
      const response = responses[q.index] ?? emptyResponse(q.answer);
      const correct = checkAnswer(q.answer, response);
      return { q, response, correct };
    });
    const earned = results.reduce(
      (sum, r) => sum + (r.correct ? r.q.marks : 0),
      0,
    );
    const total = results.reduce((sum, r) => sum + r.q.marks, 0);
    const pct = total > 0 ? Math.round((earned / total) * 100) : 0;

    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="rounded-2xl border bg-card p-6 text-center sm:p-10">
          <p className="text-sm font-medium text-primary">
            {exam.name} · {subject.name} · {year} paper
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight">
            {earned}/{total} marks
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {pct >= 80
              ? "Excellent — exam-ready performance."
              : pct >= 60
                ? "Good effort — review the topics you missed below."
                : pct >= 40
                  ? "Keep practising — work through the markschemes carefully."
                  : "Worth another attempt — revisit the concepts behind each miss."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to={`/past-papers/${exam.slug}/${subject.slug}`}>
                More {subject.name} papers
              </Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link to={`/past-papers/${exam.slug}`}>
                All {exam.name} subjects
              </Link>
            </Button>
          </div>
        </div>

        {!review ? (
          <div className="flex justify-center py-16">
            <Spinner />
          </div>
        ) : (
          <ol className="mt-8 space-y-5">
            {results.map(({ q, response, correct }) => (
              <li
                key={q.questionId}
                className="scroll-mt-28 space-y-4 rounded-2xl border bg-card p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-lg font-semibold">
                    Question {q.index + 1}
                  </span>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "gap-1",
                      correct
                        ? "bg-chart-3/15 text-chart-3"
                        : "bg-destructive/10 text-destructive",
                    )}
                  >
                    {correct ? (
                      <CheckCircle2 className="size-3" />
                    ) : (
                      <XCircle className="size-3" />
                    )}
                    {correct ? "Correct" : "Incorrect"} · {q.marks} mark
                    {q.marks === 1 ? "" : "s"}
                  </Badge>
                </div>
                <SetQuestionBody prompt={q.prompt} diagram={q.diagram} />
                <div className="rounded-xl bg-muted/60 p-3 text-sm">
                  <span className="font-semibold">Your answer: </span>
                  {describeResponse(
                    response,
                    q.answer.type === "mcq" ? q.answer.options : undefined,
                  )}
                </div>
                {!correct && (
                  <div className="border-t pt-4">
                    <h3 className="pb-3 font-serif text-base font-semibold">
                      Solution and markscheme
                    </h3>
                    <MarkschemeView
                      markscheme={q.markscheme}
                      totalMarks={q.marks}
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    );
  }

  // ---------- Sitting ----------
  if (!paper) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }
  if (paper.length === 0) return <NotFound />;

  return (
    <PaperSitting
      key={`${exam.slug}-${subject.slug}-${yearNum}`}
      examName={exam.name}
      subjectName={subject.name}
      year={year}
      paper={paper}
      responses={responses}
      onResponse={(index, response) =>
        setResponses((prev) => ({ ...prev, [index]: response }))
      }
      onFinish={finish}
    />
  );
}
