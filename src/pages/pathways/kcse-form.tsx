import { Link, useParams } from "react-router-dom";
import { useQuery } from "convex/react";
import { ArrowUpRight, CheckCircle2, ChevronRight, Clock } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import {
  KCSE_SUBJECT_GROUPS,
  KCSE_SUBJECTS,
  getKcseForm,
  kcseContentSubject,
  kcseSubjectPath,
} from "@/lib/kcse-pathway.ts";
import { useSeo } from "@/hooks/use-seo.ts";
import { cn } from "@/lib/utils.ts";
import NotFound from "../NotFound.tsx";

export default function KcseFormPage() {
  const { formSlug } = useParams();
  const form = getKcseForm(formSlug);
  const stats = useQuery(api.curriculum.getGradeStats, {});

  useSeo({
    title: form ? `${form.name} KCSE Revision` : undefined,
    description: form
      ? `${form.name} practice for the old 8-4-4 KCSE syllabus, with separate subject content and worked markschemes.`
      : undefined,
    path: form ? `/kcse-pathway/${form.slug}` : undefined,
  });

  if (!form) return <NotFound />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          to="/kcse-pathway"
          className="cursor-pointer hover:text-foreground"
        >
          KCSE Pathway
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{form.name}</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-medium text-primary">
          8-4-4 syllabus · {form.exam}
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight">
          {form.name} revision
        </h1>
        <p className="mt-2 text-muted-foreground">{form.focus}</p>
      </header>

      <div className="space-y-6">
        {KCSE_SUBJECT_GROUPS.map((group) => (
          <section key={group.slug} className="rounded-xl border bg-card p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {group.title}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.subjectSlugs.map((slug) => {
                const s = KCSE_SUBJECTS.find((x) => x.slug === slug);
                if (!s) return null;
                const strands =
                  stats?.[`${kcseContentSubject(s.slug)}:${form.form}`]
                    ?.strands;
                const available = (strands ?? 0) > 0;
                return (
                  <li key={s.slug} className="min-w-0">
                    <Link
                      to={kcseSubjectPath(form.slug, s.slug)}
                      className="group flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition hover:border-primary/40 hover:bg-muted/50"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <s.icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium group-hover:text-primary">
                          {s.name}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {s.short} · {s.blurb}
                        </span>
                      </span>
                      {available ? (
                        <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-primary">
                          <CheckCircle2 className="size-3.5" /> {strands}
                        </span>
                      ) : (
                        <span
                          className={cn(
                            "flex shrink-0 items-center gap-1 text-xs text-muted-foreground",
                          )}
                        >
                          <Clock className="size-3.5" /> Soon
                        </span>
                      )}
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
