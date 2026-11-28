import { Link } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import MathText from "@/components/math-text.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { DIFFICULTY_LABEL } from "@/lib/grades.ts";
import { ChevronRight } from "lucide-react";

type Props = {
  questionId: Id<"questions">;
  onPick: (conceptId: Id<"concepts">, questionId: Id<"questions">) => void;
};

export default function MoreLikeThis({ questionId, onPick }: Props) {
  const related = useQuery(api.questions.moreLikeThis, { questionId });

  if (related === undefined) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    );
  }
  if (related.length === 0) {
    return <p className="text-sm text-muted-foreground">No related questions yet.</p>;
  }
  return (
    <ul className="space-y-2">
      {related.map((q) => (
        <li key={q._id}>
          <button
            type="button"
            onClick={() => onPick(q.conceptId, q._id)}
            className="group w-full cursor-pointer rounded-lg border bg-background p-3 text-left transition hover:border-primary/40"
          >
            <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="truncate">{q.sameConcept ? "Same concept" : q.conceptTitle}</span>
              <span>·</span>
              <span className="shrink-0">{DIFFICULTY_LABEL[q.difficulty]}</span>
              <ChevronRight className="ml-auto size-3.5 shrink-0 group-hover:text-primary" />
            </div>
            <MathText as="p" text={q.prompt} className="line-clamp-2 text-sm" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export function MoreLikeThisLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="cursor-pointer text-sm text-primary hover:underline">
      {children}
    </Link>
  );
}
