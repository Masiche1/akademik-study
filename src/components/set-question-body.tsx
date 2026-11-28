import MathText from "@/components/math-text.tsx";
import DiagramView from "@/components/diagram/diagram-view.tsx";
import type { Diagram } from "@/convex/schema/diagram.ts";

/** The question content a set shows: prompt plus any diagram. Never includes the answer. */
export default function SetQuestionBody({
  prompt,
  diagram,
}: {
  prompt: string;
  diagram?: Diagram | null;
}) {
  return (
    <div className="space-y-4">
      <MathText as="div" text={prompt} className="text-base leading-relaxed" />
      {diagram != null && <DiagramView diagram={diagram} className="max-w-xl" />}
    </div>
  );
}
