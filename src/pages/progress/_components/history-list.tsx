import { Link } from "react-router-dom";
import { usePaginatedQuery } from "convex/react";
import { format, formatDistanceToNow } from "date-fns";
import { Check, X } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import { Button } from "@/components/ui/button.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Spinner } from "@/components/ui/spinner.tsx";
import { DIFFICULTY_LABEL } from "@/lib/grades.ts";
import { getSubject } from "@/lib/subjects.ts";
import { cn } from "@/lib/utils.ts";

/** Paginated list of every submitted answer, newest first. */
export default function HistoryList() {
  const { results, status, loadMore } = usePaginatedQuery(
    api.progress.history,
    {},
    { initialNumItems: 20 },
  );

  if (status === "LoadingFirstPage") {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    );
  }
  if (results.length === 0 && status === "Exhausted") {
    return (
      <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        No answers yet.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <ul className="divide-y rounded-2xl border bg-card">
        {results.map((a) => (
          <li key={a._id}>
            <Link
              to={`/concept/${a.conceptId}?q=${a.questionId}`}
              className="flex cursor-pointer items-center gap-3 px-4 py-3 transition hover:bg-muted/50"
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full",
                  a.correct
                    ? "bg-primary/15 text-primary"
                    : "bg-destructive/10 text-destructive",
                )}
                aria-label={a.correct ? "Correct" : "Incorrect"}
              >
                {a.correct ? (
                  <Check className="size-4" />
                ) : (
                  <X className="size-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {a.conceptTitle}{" "}
                  <span className="font-mono text-muted-foreground">
                    Q{a.questionNumber}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {getSubject(a.subject)?.short ?? a.subject} · Grade {a.grade}
                  {a.difficulty
                    ? ` · ${DIFFICULTY_LABEL[a.difficulty]}`
                    : ""} · {a.marks} {a.marks === 1 ? "mark" : "marks"}
                </p>
              </div>
              <time
                dateTime={a.at}
                title={format(new Date(a.at), "PPpp")}
                className="shrink-0 text-xs text-muted-foreground"
              >
                {formatDistanceToNow(new Date(a.at), { addSuffix: true })}
              </time>
            </Link>
          </li>
        ))}
      </ul>
      {(status === "CanLoadMore" || status === "LoadingMore") && (
        <Button
          variant="secondary"
          className="w-full"
          disabled={status === "LoadingMore"}
          onClick={() => loadMore(20)}
        >
          {status === "LoadingMore" && <Spinner />} Load more
        </Button>
      )}
    </div>
  );
}
