import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  ChevronRight,
  ClipboardList,
  FileText,
  GraduationCap,
} from "lucide-react";
import { PAST_PAPER_EXAMS } from "@/lib/past-papers.ts";
import { useSeo } from "@/hooks/use-seo.ts";

const EXAM_ICONS: Record<string, typeof Award> = {
  kpsea: ClipboardList,
  kjsea: GraduationCap,
  "knec-senior": Award,
  kcpe: FileText,
  kcse: Award,
};

export default function PastPapersPage() {
  useSeo({
    title: "Past Papers",
    description:
      "Exam-style past papers for KPSEA, KJSEA, KNEC Senior School, KCPE and KCSE, organised by subject.",
    path: "/past-papers",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">Past papers</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-medium text-primary">
          National examinations
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          Past papers
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Choose an examination, then a subject, to sit an exam-style paper with
          a timed player and worked markschemes at the end.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PAST_PAPER_EXAMS.map((exam) => {
          const Icon = EXAM_ICONS[exam.slug] ?? FileText;
          return (
            <Link
              key={exam.slug}
              to={`/past-papers/${exam.slug}`}
              className="group flex cursor-pointer flex-col rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h2 className="mt-4 font-serif text-xl font-semibold group-hover:text-primary">
                {exam.name}
              </h2>
              <p className="text-xs text-muted-foreground">{exam.full}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {exam.blurb}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                {exam.subjects.length} subjects{" "}
                <ArrowRight className="size-4" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
