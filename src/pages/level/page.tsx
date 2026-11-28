import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight, Clock } from "lucide-react";
import { useSeo } from "@/hooks/use-seo.ts";
import { getLevel, LEVELS, subjectsForGrade } from "@/lib/levels.ts";
import { gradePath } from "@/lib/subjects.ts";
import { cn } from "@/lib/utils.ts";
import NotFound from "../NotFound.tsx";
import SeniorPathways from "./_components/senior-pathways.tsx";

export default function LevelPage({ slug }: { slug: string }) {
  const level = getLevel(slug);
  useSeo({
    title: level?.title,
    description: level?.description,
    path: `/${slug}`,
  });
  if (!level) return <NotFound />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{level.name}</span>
      </nav>
      <header className="mb-8">
        <p className="text-sm font-medium text-primary">{level.range}</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-balance">
          {level.name} revision
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          {level.description}
        </p>
      </header>

      <section
        aria-label={`About ${level.name}`}
        className="mb-8 max-w-3xl space-y-3 text-foreground/85"
      >
        {level.about.map((para) => (
          <p key={para.slice(0, 32)}>{para}</p>
        ))}
      </section>

      {slug === "senior-secondary" ? (
        <SeniorPathways />
      ) : (
        <div className="space-y-6">
          {level.grades.map((grade) => {
            const subjects = subjectsForGrade(grade);
            return (
              <section key={grade} className="rounded-xl border bg-card p-5">
                <h2 className="font-serif text-2xl font-semibold">
                  Grade {grade}
                </h2>
                {subjects.length === 0 ? (
                  <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="size-4" /> Grade {grade} practice sets are
                    being prepared. Check back soon.
                  </p>
                ) : (
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {subjects.map((s) => (
                      <li key={s.slug} className="min-w-0">
                        <Link
                          to={gradePath(s.slug, grade)}
                          className="group flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition hover:border-primary/40 hover:bg-muted/50"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <s.icon className="size-4" />
                          </span>
                          <span className="min-w-0 flex-1 font-medium group-hover:text-primary">
                            Grade {grade} {s.name}
                          </span>
                          <ArrowUpRight className="size-4 text-muted-foreground" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}

      <nav aria-label="Other levels" className="mt-10 flex flex-wrap gap-2">
        {LEVELS.filter((l) => l.slug !== level.slug).map((l) => (
          <Link
            key={l.slug}
            to={`/${l.slug}`}
            className={cn(
              "cursor-pointer rounded-full border bg-card px-4 py-2 text-sm font-medium hover:border-primary/40",
            )}
          >
            {l.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
