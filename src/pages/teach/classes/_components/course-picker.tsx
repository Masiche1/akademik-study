import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { BookPlus, Check } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/convex/_generated/api.js";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Button } from "@/components/ui/button.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog.tsx";
import { ScrollArea } from "@/components/ui/scroll-area.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { getSubject } from "@/lib/subjects.ts";
import { GRADE_INFO } from "@/lib/grades.ts";
import { errorMessage } from "@/lib/errors.ts";
import { cn } from "@/lib/utils.ts";

const gradeLabel = (grade: number) =>
  GRADE_INFO.find((g) => g.grade === grade)?.level ?? `Grade ${grade}`;

/** Toggle subject+grade courses on and off for a class, grouped by subject. Each toggle saves straight away. */
export default function CoursePicker({
  classId,
  assigned,
}: {
  classId: Id<"classes">;
  assigned: string[];
}) {
  const setCourse = useMutation(api.teach.setCourse);
  const catalog = useQuery(api.teachCatalog.courses, {});
  const [pending, setPending] = useState<string | null>(null);
  const on = new Set(assigned);

  const bySubject = new Map<
    string,
    { courseId: string; grade: number; questionCount: number }[]
  >();
  for (const c of catalog ?? []) {
    const list = bySubject.get(c.subject) ?? [];
    list.push(c);
    bySubject.set(c.subject, list);
  }
  const subjects = [...bySubject.entries()].sort(([a], [b]) => {
    const na = getSubject(a)?.name ?? a;
    const nb = getSubject(b)?.name ?? b;
    return na.localeCompare(nb);
  });

  const toggle = async (courseId: string) => {
    setPending(courseId);
    try {
      await setCourse({ classId, courseId, assigned: !on.has(courseId) });
    } catch (e) {
      toast.error(errorMessage(e, "Could not update the courses"));
    } finally {
      setPending(null);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">
          <BookPlus className="size-4" /> Set courses
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif">
            Courses for this class
          </DialogTitle>
          <DialogDescription>
            A course is a subject at one grade, e.g. Mathematics Grade 10.
            Changes save as you tap.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-3">
          {catalog === undefined ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10" />
              ))}
            </div>
          ) : subjects.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No course content is available yet.
            </p>
          ) : (
            <div className="space-y-6">
              {subjects.map(([subject, courses]) => (
                <section key={subject} className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {getSubject(subject)?.name ?? subject}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {courses
                      .slice()
                      .sort((a, b) => a.grade - b.grade)
                      .map((c) => {
                        const active = on.has(c.courseId);
                        return (
                          <button
                            key={c.courseId}
                            type="button"
                            disabled={pending !== null}
                            onClick={() => void toggle(c.courseId)}
                            aria-pressed={active}
                            className={cn(
                              "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-chart-1/60 disabled:opacity-60",
                              active &&
                                "border-chart-1 bg-accent/50 text-accent-foreground",
                            )}
                          >
                            {active && <Check className="size-3.5" />}{" "}
                            {gradeLabel(c.grade)}
                            <span className="text-xs text-muted-foreground">
                              ({c.questionCount}q)
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
