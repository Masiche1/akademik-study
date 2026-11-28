import { useState } from "react";
import { useMutation } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import {
  CheckCircle2,
  Clock,
  CloudCheck,
  MessageSquare,
  Save,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Spinner } from "@/components/ui/spinner.tsx";
import SetQuestionBody from "@/components/set-question-body.tsx";
import SetAnswerInput from "@/components/set-answer-input.tsx";
import MarkschemeView from "@/pages/concept/_components/markscheme-view.tsx";
import { errorMessage } from "@/lib/errors.ts";
import { isSetAnswerComplete, type SetAnswer } from "@/lib/set-answer.ts";
import { cn } from "@/lib/utils.ts";

type SittingQuestion = NonNullable<
  FunctionReturnType<typeof api.assignments.sittingQuestions>
>[number];

type Saved =
  | { answer: SetAnswer; marks: number | null; feedback: string | null }
  | undefined;

type Props = {
  index: number;
  question: SittingQuestion;
  submissionId: Id<"assignmentSubmissions">;
  saved: Saved;
  closed: boolean;
  showSolutions: boolean;
};

const sameAnswer = (a: SetAnswer | null, b: SetAnswer | undefined) =>
  JSON.stringify(a) === JSON.stringify(b ?? null);

/** One question in a set: answer and save while open, then the mark and feedback once closed. Never reveals solutions while open. */
export default function SetQuestion({
  index,
  question,
  submissionId,
  saved,
  closed,
  showSolutions,
}: Props) {
  const saveAnswer = useMutation(api.assignments.saveAnswer);
  const [draft, setDraft] = useState<SetAnswer | null>(saved?.answer ?? null);
  const [saving, setSaving] = useState(false);
  const unsaved = !sameAnswer(draft, saved?.answer);

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      await saveAnswer({
        submissionId,
        questionId: question.questionId,
        answer: draft,
      });
    } catch (e) {
      toast.error(errorMessage(e, "Your answer was not saved. Try again."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <article
      id={`q-${index + 1}`}
      className="scroll-mt-28 space-y-5 rounded-2xl border bg-card p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-serif text-xl font-semibold">
          Question {index + 1}
        </span>
        <span className="ml-auto rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-accent-foreground">
          [{question.totalMarks} marks]
        </span>
      </div>
      <SetQuestionBody prompt={question.prompt} diagram={question.diagram} />
      <SetAnswerInput
        spec={question.answerType}
        options={question.options ?? undefined}
        unit={question.unit}
        answer={closed ? (saved?.answer ?? null) : draft}
        onChange={setDraft}
        readOnly={closed}
        openHint={
          closed
            ? "Your written answer."
            : "Written answer: your teacher marks this after you hand in."
        }
      />

      {closed ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {!saved ? (
              <Badge variant="secondary">
                Not answered: 0/{question.totalMarks}
              </Badge>
            ) : saved.marks === null ? (
              <Badge className="gap-1 bg-chart-1/15 text-chart-1">
                <Clock className="size-3" /> Waiting for your teacher to mark
              </Badge>
            ) : (
              <Badge
                className={cn(
                  "gap-1",
                  saved.marks === question.totalMarks
                    ? "bg-chart-3/15 text-chart-3"
                    : "bg-secondary text-secondary-foreground",
                )}
              >
                <CheckCircle2 className="size-3" /> {saved.marks}/
                {question.totalMarks} marks
              </Badge>
            )}
          </div>
          {saved?.feedback && (
            <p className="flex gap-2 rounded-xl bg-muted/60 p-3 text-sm">
              <MessageSquare className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold">Teacher feedback:</span>{" "}
                {saved.feedback}
              </span>
            </p>
          )}
          {showSolutions && "markscheme" in question && question.markscheme && (
            <div className="border-t pt-5">
              <h3 className="pb-4 font-serif text-lg font-semibold">
                Solution and markscheme
              </h3>
              <MarkschemeView
                markscheme={question.markscheme}
                totalMarks={question.totalMarks}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3 border-t pt-4">
          <Button
            size="sm"
            onClick={save}
            disabled={saving || !unsaved || !isSetAnswerComplete(draft)}
          >
            {saving ? <Spinner /> : <Save className="size-4" />} Save answer
          </Button>
          {saved && !unsaved && (
            <span className="flex items-center gap-1 text-sm text-chart-3">
              <CloudCheck className="size-4" /> Saved
            </span>
          )}
          {saved && unsaved && (
            <span className="text-sm text-muted-foreground">
              Unsaved changes
            </span>
          )}
        </div>
      )}
    </article>
  );
}
