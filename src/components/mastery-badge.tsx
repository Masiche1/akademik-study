import type { MasteryLevel } from "@/convex/lib/mastery.ts";
import { cn } from "@/lib/utils.ts";

const LEVEL_LABEL: Record<MasteryLevel, string> = {
  notStarted: "Not started",
  learning: "Learning",
  developing: "Developing",
  mastered: "Mastered",
};

const LEVEL_STYLE: Record<MasteryLevel, string> = {
  notStarted: "bg-muted text-muted-foreground",
  learning: "bg-destructive/10 text-destructive",
  developing: "bg-accent/30 text-accent-foreground dark:bg-accent/20 dark:text-accent",
  mastered: "bg-primary/15 text-primary",
};

type Props = { level: MasteryLevel; mastery?: number; className?: string };

/** Small pill with the mastery level and, when known, the percentage. */
export default function MasteryBadge({ level, mastery, className }: Props) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", LEVEL_STYLE[level], className)}>
      {LEVEL_LABEL[level]}
      {mastery !== undefined && level !== "notStarted" && <span className="font-mono">{mastery}%</span>}
    </span>
  );
}

/** Thin progress bar coloured by level. */
export function MasteryBar({ mastery, level, className }: { mastery: number; level: MasteryLevel; className?: string }) {
  const fill = level === "mastered" ? "bg-primary" : level === "developing" ? "bg-accent" : "bg-destructive/70";
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div className={cn("h-full rounded-full transition-all", fill)} style={{ width: `${mastery}%` }} />
    </div>
  );
}
