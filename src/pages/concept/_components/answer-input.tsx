import type { Answer } from "@/convex/schema/content.ts";
import type { Response } from "@/lib/check-answer.ts";
import MathText from "@/components/math-text.tsx";
import { Input } from "@/components/ui/input.tsx";
import { cn } from "@/lib/utils.ts";
import { Check, X } from "lucide-react";

type Props = {
  answer: Answer;
  response: Response;
  onChange: (r: Response) => void;
  locked: boolean;
  onSubmit: () => void;
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export default function AnswerInput({ answer, response, onChange, locked, onSubmit }: Props) {
  if (answer.type === "mcq" && response.type === "mcq") {
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {answer.options.map((opt, i) => {
          const selected = response.index === i;
          const isCorrect = i === answer.correctIndex;
          return (
            <button
              key={i}
              type="button"
              disabled={locked}
              onClick={() => onChange({ type: "mcq", index: i })}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border bg-background p-3 text-left transition hover:border-primary/50 disabled:cursor-default",
                selected && !locked && "border-primary ring-2 ring-primary/20",
                locked && isCorrect && "border-primary bg-primary/10",
                locked && selected && !isCorrect && "border-destructive bg-destructive/10",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold",
                  selected && "border-primary bg-primary text-primary-foreground",
                )}
              >
                {locked && isCorrect ? <Check className="size-4" /> : locked && selected ? <X className="size-4" /> : LETTERS[i]}
              </span>
              <MathText text={opt} />
            </button>
          );
        })}
      </div>
    );
  }

  if (response.type === "mcq") return null;
  const unit = answer.type === "numeric" ? answer.unit : undefined;
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Input
        value={response.raw}
        disabled={locked}
        inputMode={answer.type === "numeric" ? "decimal" : "text"}
        placeholder={answer.type === "numeric" ? "Type your answer, e.g. 12.5 or 3/4" : "Type your answer"}
        onChange={(e) => onChange({ type: response.type, raw: e.target.value })}
        className="h-11 max-w-sm bg-background text-base"
      />
      {unit && <span className="text-sm font-medium text-muted-foreground">{unit}</span>}
    </form>
  );
}
