import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, Clock, FileText } from "lucide-react";
import {
  getPaperExam,
  getPaperSubject,
  PAPER_QUESTION_COUNT,
  paperDurationMinutes,
  paperPath,
} from "@/lib/past-papers.ts";
import { getSubject } from "@/lib/subjects.ts";
import { getKcseSubject } from "@/lib/kcse-pathway.ts";
import { useSeo } from "@/hooks/use-seo.ts";
import NotFound from "../NotFound.tsx";

export default function PaperSubjectPage() {
  const { examSlug, subjectSlug } = useParams();
  const exam = getPaperExam(examSlug);
  const subject = getPaperSubject(exam, subjectSlug);

  useSeo({
    title:
      exam && subject ? `${exam.name} ${subject.name} Past Papers` : undefined,
    description: exam?.blurb,
    path:
      exam && subject ? `/past-papers/${exam.slug}/${subject.slug}` : undefined,
  });

  if (!exam || !subject) return <NotFound />;

  const info = subject.contentSubject.startsWith("kcse-")
    ? getKcseSubject(subject.contentSubject.slice(5))
    : getSubject(subject.contentSubject);
  const Icon = info?.icon ?? FileText;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to="/past-papers"
          className="cursor-pointer hover:text-foreground"
        >
          Past papers
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to={`/past-papers/${exam.slug}`}
          className="cursor-pointer hover:text-foreground"
        >
          {exam.name}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{subject.name}</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-medium text-primary">
          {exam.full} · {subject.name}
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          {subject.name} past papers
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Each paper has {PAPER_QUESTION_COUNT} questions worth the marks shown,
          sat under a timer with a full markscheme review at the end.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subject.years.map((year) => (
          <Link
            key={year}
            to={paperPath(exam.slug, subject.slug, year)}
            className="group flex cursor-pointer flex-col rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                <Clock className="size-3" />
                {paperDurationMinutes(PAPER_QUESTION_COUNT)} min
              </span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold group-hover:text-primary">
              {year} paper
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {PAPER_QUESTION_COUNT} questions · auto-marked · markscheme
              included
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Start paper <ArrowRight className="size-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
