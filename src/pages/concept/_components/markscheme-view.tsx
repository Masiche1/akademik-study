import type { Markscheme } from "@/convex/schema/content.ts";
import MathText from "@/components/math-text.tsx";
import DiagramView from "@/components/diagram/diagram-view.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { AlertTriangle, CheckCircle2, Scale } from "lucide-react";

const KIND_LABEL = {
  formula: "Formula",
  law: "Law",
  principle: "Principle",
  definition: "Definition",
  property: "Property",
  convention: "Convention",
} as const;

export default function MarkschemeView({
  markscheme,
  totalMarks,
}: {
  markscheme: Markscheme;
  totalMarks: number;
}) {
  // Language lessons have rules and definitions, not formulas or laws
  const heading = markscheme.principles.some((p) => p.kind === "formula" || p.kind === "law")
    ? "Formulas, laws and principles"
    : "Key rules and definitions";
  return (
    <div className="space-y-6">
      <section>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          <Scale className="size-4" /> {heading}
        </h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {markscheme.principles.map((p) => (
            <div key={p.title} className="rounded-lg border bg-background p-4">
              <Badge variant="secondary" className="mb-2">
                {KIND_LABEL[p.kind]}
              </Badge>
              <p className="font-medium">{p.title}</p>
              <MathText as="p" text={p.statement} className="mt-1 text-sm text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Worked solution
          </h4>
          <span className="text-xs text-muted-foreground">{totalMarks} marks</span>
        </div>
        <ol className="space-y-0 overflow-hidden rounded-lg border">
          {markscheme.steps.map((s, i) => (
            <li key={i} className="flex gap-4 border-b bg-background p-4 last:border-b-0">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <MathText as="div" text={s.working} className="overflow-x-auto font-medium" />
                <MathText as="p" text={s.reasoning} className="text-sm text-muted-foreground" />
              </div>
              <span className="h-fit shrink-0 rounded-md bg-accent/30 px-2 py-0.5 font-mono text-xs font-semibold text-accent-foreground dark:text-accent">
                {s.marks}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {markscheme.diagram && <DiagramView diagram={markscheme.diagram} className="bg-background" />}

      <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 p-4">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
        <div>
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Final answer</p>
          <MathText as="p" text={markscheme.finalAnswer} className="font-semibold" />
        </div>
      </div>

      {markscheme.examinerNotes && markscheme.examinerNotes.length > 0 && (
        <section className="rounded-lg border border-dashed p-4">
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <AlertTriangle className="size-4 text-accent-foreground dark:text-accent" />
            Examiner notes
          </h4>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {markscheme.examinerNotes.map((n, i) => (
              <li key={i}>
                <MathText text={n} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
