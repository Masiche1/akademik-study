import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  ChevronRight,
  ClipboardList,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import LevelGrid from "../_components/level-grid.tsx";
import SeniorPathways from "../level/_components/senior-pathways.tsx";
import { useSeo } from "@/hooks/use-seo.ts";

const CBE_EXAMS = [
  {
    icon: ClipboardList,
    name: "KPSEA",
    full: "Kenya Primary School Education Assessment",
    sat: "End of Grade 6",
    body: "The national assessment at the end of Upper Primary, covering the competencies learners build in Grades 4 to 6.",
    href: "/past-papers/kpsea",
    cta: "View past papers",
  },
  {
    icon: GraduationCap,
    name: "KJSEA",
    full: "Kenya Junior School Education Assessment",
    sat: "End of Grade 9",
    body: "The national assessment at the end of Junior Secondary, testing the core subjects across Grades 7 to 9.",
    href: "/past-papers/kjsea",
    cta: "View past papers",
  },
  {
    icon: Award,
    name: "KNEC Senior School Assessment",
    full: "End-of-cycle assessment for CBE Senior Secondary",
    sat: "End of Grade 12",
    body: "The exit assessment for CBE Senior School learners, combining core subjects with the chosen senior pathway.",
    href: "/past-papers/knec-senior",
    cta: "View past papers",
  },
];

export default function CbePathwayPage() {
  useSeo({
    title: "CBE Pathway",
    description:
      "Kenyan Competency Based Education revision from Lower Primary to CBE Senior Secondary, with KICD strands, lessons and markschemes.",
    path: "/cbe-pathway",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">CBE Pathway</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-medium text-primary">
          Kenyan Competency Based Education
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-balance">
          CBE Pathway
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          The current KICD curriculum pathway, from Lower Primary foundations
          through Junior Secondary to CBE Senior Secondary.
        </p>
      </header>

      <section className="mb-10 max-w-3xl space-y-3 text-foreground/85">
        <p>
          CBE is the competency-based route used in Kenyan schools today.
          Learners move through Lower Primary, Upper Primary, Junior Secondary
          and Senior Secondary, building subject mastery concept by concept.
        </p>
        <p>
          Senior Secondary sits inside this pathway and branches into STEM,
          Social Sciences and Arts &amp; Sports Science. Practice content below
          follows the KICD curriculum designs and examiner-style markschemes.
        </p>
      </section>

      <section className="mb-12">
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            CBE school levels
          </h2>
          <p className="mt-2 text-muted-foreground">
            Choose a level to open its grades, subjects and practice sets.
          </p>
        </div>
        <LevelGrid />
      </section>

      <section>
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            CBE Senior Secondary pathways
          </h2>
          <p className="mt-2 text-muted-foreground">
            Grades 10 to 12 combine core subjects with one senior pathway.
          </p>
        </div>
        <SeniorPathways />
      </section>

      <section className="mt-12">
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            Past papers &amp; national assessments
          </h2>
          <p className="mt-2 text-muted-foreground">
            The KNEC assessments learners sit along the CBE pathway, with
            practice sets built around each one.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CBE_EXAMS.map((exam) => (
            <div
              key={exam.name}
              className="flex flex-col rounded-xl border bg-card p-5"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <exam.icon className="size-5" />
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                  {exam.sat}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">
                {exam.name}
              </h3>
              <p className="text-xs text-muted-foreground">{exam.full}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {exam.body}
              </p>
              <Link
                to={exam.href}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                {exam.cta} <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-xl border bg-secondary/40 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Other pathway</p>
            <h2 className="mt-1 font-serif text-xl font-semibold">
              Looking for the old 8-4-4 syllabus?
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              The KCSE pathway covers Form 1 to Form 4 separately from CBE.
            </p>
          </div>
          <Button asChild>
            <Link to="/kcse-pathway">
              Open KCSE pathway <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
