import MathText from "@/components/math-text.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Input } from "@/components/ui/input.tsx";
import type { SetAnswer, SetAnswerSpec } from "@/lib/set-answer.ts";
import { cn } from "@/lib/utils.ts";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

type Props = {
  /** The question's answer spec: mcq, numeric or text (written, teacher-marked). */
  spec: SetAnswerSpec;
  /** MCQ options, when spec is "mcq". */
  options?: string[];
  /** Unit hint for numeric answers. */
  unit?: string | null;
  answer: SetAnswer | null;
  onChange: (a: SetAnswer) => void;
  readOnly?: boolean;
  /** Shown instead of the input when readOnly and no answer exists. */
  emptyHint?: string;
  openHint?: string;
};

/** Answer field for a set question, producing the SET_ANSWER wire shape. */
export default function SetAnswerInput({
  spec,
  options,
  unit,
  answer,
  onChange,
  readOnly = false,
  emptyHint,
  openHint,
}: Props) {
  if (spec === "mcq" && options) {
    const selected = answer?.type === "mcq" ? Number.parseInt(answer.choiceId, 10) : -1;
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((opt, i) => {
          const on = selected === i;
          return (
            <button
              key={i}
              type="button"
              disabled={readOnly}
              onClick={() => onChange({ type: "mcq", choiceId: String(i) })}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border bg-background p-3 text-left transition",
                !readOnly && "hover:border-primary/50",
                on && "border-primary ring-2 ring-primary/20",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold",
                  on && "border-primary bg-primary text-primary-foreground",
                )}
              >
                {LETTERS[i] ?? i + 1}
              </span>
              <MathText text={opt} />
            </button>
          );
        })}
      </div>
    );
  }

  if (spec === "numeric") {
    const raw = answer?.type === "numeric" ? (answer.values[0] ?? "") : "";
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Input
          value={raw}
          disabled={readOnly}
          inputMode="decimal"
          placeholder="Type your answer, e.g. 12.5 or 3/4"
          onChange={(e) => onChange({ type: "numeric", values: [e.target.value] })}
          className="h-11 max-w-sm bg-background text-base"
        />
        {unit && <span className="text-sm font-medium text-muted-foreground">{unit}</span>}
      </div>
    );
  }

  // Written answer: teacher-marked, so a plain textarea.
  const text = answer?.type === "open" ? answer.text : "";
  if (readOnly && !text) {
    return <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">{emptyHint ?? "No answer given."}</p>;
  }
  return (
    <div className="space-y-2">
      {openHint && <p className="text-xs text-muted-foreground">{openHint}</p>}
      <Textarea
        value={text}
        disabled={readOnly}
        rows={readOnly ? Math.min(10, Math.max(3, text.split("\n").length + 1)) : 6}
        placeholder="Write your answer here"
        onChange={(e) => onChange({ type: "open", text: e.target.value })}
        className="bg-background text-base"
      />
    </div>
  );
}
