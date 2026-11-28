import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, FlaskConical } from "lucide-react";
import { useSeo } from "@/hooks/use-seo.ts";
import {
  STEM_COURSES,
  STEM_PHASES,
  STEM_PROGRESSION,
  stemCoursePath,
} from "@/lib/stem-pathway.ts";

export default function StemPathwayPage() {
  useSeo({
    title: "STEM Pathway",
    description:
      "Akademik STEM curriculum structure for Kindergarten to Grade 12 across mathematics, sciences, computing, robotics and engineering.",
    path: "/stem-pathway",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">STEM Pathway</span>
      </nav>

      <header className="mb-10 max-w-3xl">
        <p className="text-sm font-medium text-primary">
          Akademik STEM · K–12
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-balance">
          A connected STEM pathway from Kindergarten to Grade 12
        </h1>
        <p className="mt-3 text-muted-foreground">
          Eight course guides share one progression model: concrete discovery in
          the early years, structured building through primary, formal
          explanation in middle school, applied disciplinary work in senior
          school and specialised projects by Grade 12.
        </p>
        <p className="mt-3 rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground">
          This page shows the curriculum architecture — courses, phases,
          progression bands, strands and annual units. Lessons, practice sets
          and question banks are authored progressively under each unit.
        </p>
      </header>

      <section className="mb-12 grid gap-4 md:grid-cols-3">
        {STEM_PHASES.map((phase) => (
          <div key={phase.slug} className="rounded-xl border bg-card p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              {phase.range}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold">
              {phase.name}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Grades {phase.grades.map((g) => (g === "K" ? "K" : g)).join(", ")}{" "}
              follow the same STEM courses with age-appropriate depth.
            </p>
          </div>
        ))}
      </section>

      <section className="mb-12">
        <div className="mb-4">
          <h2 className="font-serif text-2xl font-semibold">
            Progression model
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The five-band progression is common across all eight courses.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STEM_PROGRESSION.map((band) => (
            <div key={band.slug} className="rounded-xl border bg-card p-4">
              <p className="text-xs font-medium text-primary">{band.range}</p>
              <h3 className="mt-1 font-semibold">{band.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {band.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="font-serif text-2xl font-semibold">
            Eight STEM courses
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each course lists its disciplinary strands and the three annual
            units planned for every grade.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEM_COURSES.map((course) => (
            <Link
              key={course.slug}
              to={stemCoursePath(course.slug)}
              className="group rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <course.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold group-hover:text-primary">
                {course.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {course.subtitle}
              </p>
              <p className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{course.strands.length} strands · K–12</span>
                <ArrowRight className="size-4 transition group-hover:text-primary" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-xl border bg-secondary/40 p-5">
        <div className="flex items-start gap-3">
          <FlaskConical className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <h2 className="font-semibold">Implementation note</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The package is an original Akademik-designed international pathway
              informed by public frameworks. It is not an official IB,
              Cambridge, Pearson Edexcel, CSTA or NGSS syllabus and does not
              confer accreditation. Schools should map local requirements before
              adoption.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
