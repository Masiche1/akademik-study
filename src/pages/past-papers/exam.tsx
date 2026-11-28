import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, FileText } from "lucide-react";
import {
  getPaperExam,
  getPaperSubject,
  paperSubjectPath,
} from "@/lib/past-papers.ts";
import { getSubject } from "@/lib/subjects.ts";
import { getKcseSubject } from "@/lib/kcse-pathway.ts";
import { useSeo } from "@/hooks/use-seo.ts";
import NotFound from "../NotFound.tsx";

export default function PaperExamPage() {
  const { examSlug } = useParams();
  const exam = getPaperExam(examSlug);

  useSeo({
    title: exam ? `${exam.name} Past Papers` : undefined,
    description: exam?.blurb,
    path: exam ? `/past-papers/${exam.slug}` : undefined,
  });

  if (!exam) return <NotFound />;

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
        <span className="text-foreground">{exam.name}</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-medium text-primary">{exam.full}</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          {exam.name} past papers
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">{exam.blurb}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {exam.subjects.map((s) => {
          const info = s.contentSubject.startsWith("kcse-")
            ? getKcseSubject(s.contentSubject.slice(5))
            : getSubject(s.contentSubject);
          const Icon = info?.icon ?? FileText;
          return (
            <Link
              key={s.slug}
              to={paperSubjectPath(exam.slug, s.slug)}
              className="group flex cursor-pointer items-center gap-4 rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-serif text-lg font-semibold group-hover:text-primary">
                  {s.name}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {s.years.length} papers
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
