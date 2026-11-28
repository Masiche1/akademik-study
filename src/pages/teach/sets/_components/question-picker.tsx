import { useState } from "react";
import { useQuery } from "convex/react";
import { Check, Plus } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { courseTitle, plainPreview } from "@/lib/teach-courses.ts";
import { cn } from "@/lib/utils.ts";

export type PickedQuestion = {
  questionId: string;
  prompt: string;
  marks: number;
  answerType: string;
  conceptTitle: string;
};

type Props = {
  /** Courses set for the class, listed first. */
  classCourseIds: string[];
  selected: string[];
  onToggle: (q: PickedQuestion) => void;
  onAddMany: (questions: PickedQuestion[]) => void;
};

/** Browse a course's questions grouped by concept and tick them to add to the set. */
export default function QuestionPicker({
  classCourseIds,
  selected,
  onToggle,
  onAddMany,
}: Props) {
  const catalog = useQuery(api.teachCatalog.courses, {});
  const [courseId, setCourseId] = useState(classCourseIds[0] ?? "");
  const questions = useQuery(
    api.teachCatalog.courseQuestions,
    courseId ? { courseId } : "skip",
  );
  const chosen = new Set(selected);
  const byConcept = new Map<string, PickedQuestion[]>();
  for (const q of questions ?? []) {
    const list = byConcept.get(q.conceptTitle) ?? [];
    list.push({
      questionId: q.questionId,
      prompt: q.prompt,
      marks: q.marks,
      answerType: q.answerType,
      conceptTitle: q.conceptTitle,
    });
    byConcept.set(q.conceptTitle, list);
  }
  const concepts = [...byConcept.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  );

  return (
    <div className="space-y-4">
      <Select value={courseId} onValueChange={setCourseId}>
        <SelectTrigger className="w-full sm:w-96">
          <SelectValue placeholder="Choose a course" />
        </SelectTrigger>
        <SelectContent>
          {classCourseIds.length > 0 && (
            <SelectGroup>
              <SelectLabel>Set for this class</SelectLabel>
              {classCourseIds.map((id) => (
                <SelectItem key={id} value={id}>
                  {courseTitle(id)}
                </SelectItem>
              ))}
            </SelectGroup>
          )}
          {(catalog ?? []).filter((c) => !classCourseIds.includes(c.courseId))
            .length > 0 && (
            <SelectGroup>
              <SelectLabel>All courses</SelectLabel>
              {(catalog ?? [])
                .filter((c) => !classCourseIds.includes(c.courseId))
                .map((c) => (
                  <SelectItem key={c.courseId} value={c.courseId}>
                    {courseTitle(c.courseId)} ({c.questionCount} questions)
                  </SelectItem>
                ))}
            </SelectGroup>
          )}
        </SelectContent>
      </Select>

      {questions === undefined ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-14" />
          ))}
        </div>
      ) : concepts.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
          No questions in this course yet.
        </p>
      ) : (
        <Accordion type="multiple" className="rounded-2xl border bg-card px-4">
          {concepts.map(([conceptTitle, qs]) => {
            const allIn = qs.every((q) => chosen.has(q.questionId));
            return (
              <AccordionItem key={conceptTitle} value={conceptTitle}>
                <AccordionTrigger className="cursor-pointer text-left">
                  <span className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="font-semibold">{conceptTitle}</span>
                    <Badge variant="secondary">{qs.length}</Badge>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="space-y-1.5">
                  <div className="flex justify-end pb-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={allIn}
                      onClick={() => onAddMany(qs)}
                    >
                      <Plus className="size-4" />{" "}
                      {allIn ? "All added" : "Add all"}
                    </Button>
                  </div>
                  <ul className="space-y-1.5">
                    {qs.map((q) => {
                      const on = chosen.has(q.questionId);
                      return (
                        <li key={q.questionId}>
                          <button
                            type="button"
                            onClick={() => onToggle(q)}
                            aria-pressed={on}
                            className={cn(
                              "flex w-full items-start gap-3 rounded-lg border bg-background p-2.5 text-left transition-colors cursor-pointer",
                              on
                                ? "border-primary bg-primary/5"
                                : "hover:border-primary/40",
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border",
                                on &&
                                  "border-primary bg-primary text-primary-foreground",
                              )}
                            >
                              {on && <Check className="size-3.5" />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm">
                                {plainPreview(q.prompt)}
                              </span>
                            </span>
                            <span className="flex shrink-0 flex-col items-end gap-1">
                              <span className="font-mono text-xs">
                                [{q.marks}]
                              </span>
                              {q.answerType === "text" && (
                                <Badge
                                  variant="secondary"
                                  className="text-[10px]"
                                >
                                  Written
                                </Badge>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      )}
    </div>
  );
}
