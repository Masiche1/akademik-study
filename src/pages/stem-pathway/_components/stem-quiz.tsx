import { useState } from "react";
import { CheckCircle2, CircleHelp, RotateCcw, XCircle } from "lucide-react";
import type { StemQuizQuestion } from "@/lib/stem-quiz-data.ts";

type Status = "idle" | "wrong" | "correct";

/** Interactive multiple-choice check for K-2 STEM lessons. */
export function StemQuiz({ questions }: { questions: StemQuizQuestion[] }) {
  const [status, setStatus] = useState<Status[]>(() =>
    questions.map(() => "idle"),
  );

  const solved = status.filter((s) => s === "correct").length;
  const allDone = solved === questions.length;

  const pick = (qi: number, oi: number) => {
    setStatus((prev) => {
      const next = [...prev];
      if (next[qi] === "correct") return prev;
      next[qi] = oi === questions[qi].answer ? "correct" : "wrong";
      return next;
    });
  };

  const reset = () => setStatus(questions.map(() => "idle"));

  return (
    <div className="mt-5 rounded-lg border border-primary/20 bg-primary/5 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-primary">
          <CircleHelp className="size-3.5" /> Check your understanding
        </p>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {solved}/{questions.length}
          </span>
          {allDone && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground transition hover:text-foreground"
            >
              <RotateCcw className="size-3" /> Try again
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-4">
        {questions.map((question, qi) => (
          <div key={qi}>
            <p className="text-sm font-medium">{question.q}</p>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {question.options.map((option, oi) => {
                const s = status[qi];
                const isAnswer = oi === question.answer;
                const isPicked = s !== "idle" && isAnswer;
                const wasWrong = s === "wrong" && !isAnswer;
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={s === "correct"}
                    onClick={() => pick(qi, oi)}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${
                      isPicked
                        ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-800"
                        : wasWrong
                          ? "border-amber-500/50 bg-amber-500/10 text-amber-800"
                          : "bg-card hover:border-primary/40 hover:bg-secondary/60"
                    } ${s === "correct" ? "cursor-default" : ""}`}
                  >
                    {isPicked ? (
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                    ) : wasWrong ? (
                      <XCircle className="size-4 shrink-0 text-amber-600" />
                    ) : null}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            {status[qi] === "wrong" && (
              <p className="mt-1.5 text-xs text-amber-700">
                Not quite — try another answer.
              </p>
            )}
            {status[qi] === "correct" && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-emerald-700">
                <CheckCircle2 className="size-3.5" /> Correct!
              </p>
            )}
          </div>
        ))}
      </div>

      {allDone && (
        <p className="mt-4 rounded-lg bg-emerald-500/10 px-3 py-2 text-center text-sm font-medium text-emerald-800">
          Brilliant! You got them all right.
        </p>
      )}
    </div>
  );
}
