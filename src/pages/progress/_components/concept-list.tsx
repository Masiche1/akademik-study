import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import type { MasteryLevel } from "@/convex/lib/mastery.ts";
import { getSubject } from "@/lib/subjects.ts";
import MasteryBadge, { MasteryBar } from "@/components/mastery-badge.tsx";

type Item = {
  conceptId: Id<"concepts">;
  title: string;
  subject: string;
  grade: number;
  attempted: number;
  latestCorrect: number;
  questionCount: number;
  mastery: number;
  level: MasteryLevel;
};

type Props = { items: Item[]; empty: string; action: string };

/** Concept cards linking back to practice. */
export default function ConceptList({ items, empty, action }: Props) {
  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        {empty}
      </p>
    );
  }
  return (
    <ul className="divide-y rounded-2xl border bg-card">
      {items.map((c) => (
        <li key={c.conceptId}>
          <Link
            to={`/concept/${c.conceptId}`}
            className="group flex cursor-pointer items-center gap-4 p-4 transition hover:bg-muted/50"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="truncate font-medium group-hover:text-primary">
                {c.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {getSubject(c.subject)?.short ?? c.subject} · Grade {c.grade} ·{" "}
                {c.latestCorrect} of {c.attempted} tried correct ·{" "}
                {c.questionCount} questions
              </p>
              <MasteryBar mastery={c.mastery} level={c.level} />
            </div>
            <MasteryBadge
              level={c.level}
              mastery={c.mastery}
              className="hidden sm:inline-flex"
            />
            <span className="hidden text-sm text-primary md:inline">
              {action}
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
