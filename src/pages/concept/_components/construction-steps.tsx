import { useState } from "react";
import type { Lesson } from "@/convex/schema/content.ts";
import DiagramView from "@/components/diagram/diagram-view.tsx";
import MathText from "@/components/math-text.tsx";
import { Button } from "@/components/ui/button.tsx";
import { cn } from "@/lib/utils.ts";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

type Construction = NonNullable<Lesson["constructions"]>[number];

/** One construction shown a step at a time; marks added in the current step are highlighted. */
export default function ConstructionSteps({ construction }: { construction: Construction }) {
  const [index, setIndex] = useState(0);
  const total = construction.steps.length;
  const step = construction.steps[index];
  const isLast = index === total - 1;

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-serif text-lg font-semibold">{construction.title}</p>
        <span className="shrink-0 font-mono text-xs text-muted-foreground">
          Step {index + 1} of {total}
        </span>
      </div>

      <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Construction steps">
        {construction.steps.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Step ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 flex-1 cursor-pointer rounded-full transition-colors",
              i <= index ? "bg-primary" : "bg-muted",
            )}
          />
        ))}
      </div>

      <DiagramView diagram={step.diagram} className="mt-3 border-0 bg-muted/40" />

      <div className="mt-3 flex gap-3 text-sm">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {index + 1}
        </span>
        <MathText as="p" text={step.text} className="pt-0.5" />
      </div>
      <p className="mt-2 pl-9 text-xs text-muted-foreground">New marks in this step are highlighted in green.</p>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={() => setIndex(index - 1)} disabled={index === 0}>
          <ChevronLeft /> Back
        </Button>
        {isLast ? (
          <Button variant="secondary" size="sm" onClick={() => setIndex(0)}>
            <RotateCcw /> Start again
          </Button>
        ) : (
          <Button size="sm" onClick={() => setIndex(index + 1)}>
            Next step <ChevronRight />
          </Button>
        )}
      </div>
    </div>
  );
}
