import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { useConvexAuth } from "convex/react";
import { ConvexError } from "convex/values";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import MathText from "@/components/math-text.tsx";
import DiagramView from "@/components/diagram/diagram-view.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { DIFFICULTY_LABEL } from "@/lib/grades.ts";
import {
  checkAnswer,
  emptyResponse,
  isAnswerEmpty,
  type Response,
} from "@/lib/check-answer.ts";
import { cn } from "@/lib/utils.ts";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import AnswerInput from "./answer-input.tsx";
import MarkschemeView from "./markscheme-view.tsx";
import ReportDialog from "./report-dialog.tsx";
import SketchCanvas from "./sketch-canvas.tsx";
import SketchToolbar from "./sketch-toolbar.tsx";
import { WorkspaceArea, WorkspaceFooter } from "./workspace.tsx";
import { useSketch } from "../_hooks/use-sketch.ts";
import { INK, type SketchTool } from "../_lib/sketch.ts";

type Props = {
  questionId: Id<"questions">;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenLesson: () => void;
  onShowMore: () => void;
};

type Status = "answering" | "correct" | "incorrect";

export default function QuestionPlayer(props: Props) {
  // Keyed by question so per-question state resets on navigation
  return <PlayerInner key={props.questionId} {...props} />;
}

function PlayerInner({ questionId, index, total, onPrev, onNext, onOpenLesson, onShowMore }: Props) {
  const question = useQuery(api.questions.get, { questionId });
  const { isAuthenticated } = useConvexAuth();
  const [response, setResponse] = useState<Response | null>(null);
  const [status, setStatus] = useState<Status>("answering");
  const [revealed, setRevealed] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const sketch = useSketch(questionId);
  const [tool, setTool] = useState<SketchTool>("pointer");
  const [color, setColor] = useState<string>(INK);
  const [size, setSize] = useState(2);
  const recordAttempt = useMutation(api.progress.recordAttempt);
  if (question === undefined) {
    return (
      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }
  if (question === null) {
    return <p className="text-muted-foreground">This question is no longer available.</p>;
  }

  const current = response ?? emptyResponse(question.answer);
  const locked = status !== "answering";

  const submit = () => {
    if (isAnswerEmpty(current)) {
      toast.error("Enter an answer before submitting");
      return;
    }
    const correct = checkAnswer(question.answer, current);
    setStatus(correct ? "correct" : "incorrect");
    if (correct) setRevealed(true);
    // Feedback is instant; saving happens in the background for signed-in learners
    if (isAuthenticated) {
      recordAttempt({ questionId, response: current }).catch((error: unknown) => {
        const message =
          error instanceof ConvexError && typeof error.data?.message === "string"
            ? error.data.message
            : "Could not save this answer to your progress";
        toast.error(message);
      });
    }
  };

  const retry = () => {
    setStatus("answering");
    setResponse(null);
    setRevealed(false);
  };

  const comingSoon = () =>
    toast("Akademik AI practice generation is coming soon in a future milestone!");

  const openReport = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to report a question");
      return;
    }
    setReportOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="sticky top-[4.5rem] z-30">
        <SketchToolbar
          sketch={sketch}
          tool={tool}
          onToolChange={setTool}
          color={color}
          onColorChange={setColor}
          size={size}
          onSizeChange={setSize}
        />
      </div>
      <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <header className="flex flex-wrap items-center gap-2 border-b px-5 py-3">
          <span className="font-mono text-sm font-semibold">
            Q{index + 1}
            <span className="text-muted-foreground"> / {total}</span>
          </span>
          <Badge variant="secondary">{DIFFICULTY_LABEL[question.difficulty]}</Badge>
          <Badge variant="secondary">
            {question.marks} {question.marks === 1 ? "mark" : "marks"}
          </Badge>
          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={onOpenLesson}>
              <BookOpen /> <span className="hidden sm:inline">Skills lesson</span>
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={openReport} aria-label="Report question">
              <Flag />
            </Button>
          </div>
        </header>

        <SketchCanvas
          sketch={sketch}
          tool={tool}
          color={color}
          size={size}
          workspace={<WorkspaceArea height={sketch.workspace} />}
        >
          <div className="space-y-6 p-5 sm:p-6">
            <MathText as="p" text={question.prompt} className="text-lg" />
            {question.diagram && (
              <DiagramView diagram={question.diagram} className="max-w-xl" />
            )}
            <AnswerInput
              answer={question.answer}
              response={current}
              onChange={setResponse}
              locked={locked}
              onSubmit={submit}
            />
          </div>
        </SketchCanvas>
        <div className="px-5 pb-4 sm:px-6">
          <WorkspaceFooter
            sketch={sketch}
            drawing={tool !== "pointer"}
            onStartDrawing={() => setTool("pen")}
          />
        </div>

        <div className="space-y-6 px-5 pb-6 sm:px-6">
          {status !== "answering" && (
            <div
              className={cn(
                "rounded-lg border p-3 text-sm font-medium",
                status === "correct"
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-destructive/30 bg-destructive/10 text-destructive",
              )}
            >
              {status === "correct"
                ? "Correct. Check the markscheme to confirm your method earns every mark."
                : "Not quite. Try again, open the skills lesson, or reveal the markscheme."}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {status === "answering" ? (
              <Button onClick={submit}>
                <Send /> Submit answer
              </Button>
            ) : (
              <Button variant="secondary" onClick={retry}>
                <RotateCcw /> Try again
              </Button>
            )}
            <Button variant="secondary" onClick={() => setRevealed((r) => !r)}>
              {revealed ? <EyeOff /> : <Eye />}
              {revealed ? "Hide markscheme" : "Reveal markscheme"}
            </Button>
            <Button variant="ghost" onClick={onShowMore}>
              More like this
            </Button>
            <Button variant="ghost" onClick={comingSoon}>
              <Sparkles className="text-accent-foreground dark:text-accent" /> Generate with Akademik AI
            </Button>
          </div>
        </div>

        {revealed && (
          <div className="border-t bg-muted/40 p-5 sm:p-6">
            <MarkschemeView markscheme={question.markscheme} totalMarks={question.marks} />
          </div>
        )}

        <footer className="flex items-center justify-between border-t px-5 py-3">
          <Button variant="ghost" onClick={onPrev} disabled={index === 0}>
            <ChevronLeft /> Previous
          </Button>
          <Button onClick={onNext} disabled={index === total - 1}>
            Next <ChevronRight />
          </Button>
        </footer>
      </article>

      <ReportDialog questionId={questionId} open={reportOpen} onOpenChange={setReportOpen} />
    </div>
  );
}
