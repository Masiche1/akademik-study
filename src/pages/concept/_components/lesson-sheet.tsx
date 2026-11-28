import type { Lesson } from "@/convex/schema/content.ts";
import MathText from "@/components/math-text.tsx";
import DiagramView from "@/components/diagram/diagram-view.tsx";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet.tsx";
import { ScrollArea } from "@/components/ui/scroll-area.tsx";
import { Compass, Globe2, Lightbulb, Target, TriangleAlert } from "lucide-react";
import ConstructionSteps from "./construction-steps.tsx";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subStrandTitle: string;
  lesson: Lesson;
};

function SectionTitle({ icon: Icon, children }: { icon: typeof Target; children: string }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
      <Icon className="size-4" /> {children}
    </h3>
  );
}

export default function LessonSheet({ open, onOpenChange, title, subStrandTitle, lesson }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 sm:max-w-xl">
        <SheetHeader className="border-b">
          <SheetDescription>Skills lesson · {subStrandTitle}</SheetDescription>
          <SheetTitle className="font-serif text-2xl">{title}</SheetTitle>
        </SheetHeader>
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-8 p-6">
            <section>
              <SectionTitle icon={Target}>By the end you can</SectionTitle>
              <ul className="space-y-2">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <MathText text={o} />
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              {lesson.explanation.map((p, i) => (
                <MathText key={i} as="p" text={p} />
              ))}
              {lesson.diagrams?.map((d, i) => (
                <DiagramView key={`d${i}`} diagram={d} />
              ))}
            </section>

            {lesson.constructions && lesson.constructions.length > 0 && (
              <section>
                <SectionTitle icon={Compass}>Step-by-step constructions</SectionTitle>
                <div className="space-y-4">
                  {lesson.constructions.map((c) => (
                    <ConstructionSteps key={c.title} construction={c} />
                  ))}
                </div>
              </section>
            )}

            <section>
              <SectionTitle icon={Lightbulb}>Key facts</SectionTitle>
              <div className="space-y-2">
                {lesson.keyFacts.map((f) => (
                  <div key={f.title} className="rounded-lg border-l-4 border-primary bg-primary/5 p-3">
                    <p className="text-sm font-semibold">{f.title}</p>
                    <MathText as="p" text={f.statement} className="text-sm" />
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border bg-card p-5">
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">Worked example</p>
              <MathText as="p" text={lesson.workedExample.problem} className="mt-2 font-medium" />
              {lesson.workedExample.diagram && (
                <DiagramView diagram={lesson.workedExample.diagram} className="mt-3" />
              )}
              <ol className="mt-4 space-y-2">
                {lesson.workedExample.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="font-mono text-xs text-muted-foreground">{i + 1}.</span>
                    <MathText text={s} className="overflow-x-auto" />
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t pt-3 text-sm">
                <span className="font-semibold">Answer: </span>
                <MathText text={lesson.workedExample.answer} />
              </p>
            </section>

            <section>
              <SectionTitle icon={TriangleAlert}>Common mistakes</SectionTitle>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                {lesson.commonMistakes.map((m, i) => (
                  <li key={i}>
                    <MathText text={m} />
                  </li>
                ))}
              </ul>
            </section>

            {lesson.realLifeLink && (
              <section className="rounded-lg bg-accent/20 p-4">
                <SectionTitle icon={Globe2}>In real life</SectionTitle>
                <MathText as="p" text={lesson.realLifeLink} className="text-sm" />
              </section>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
