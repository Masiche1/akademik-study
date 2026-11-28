import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronRight,
  ClipboardList,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import {
  KCSE_FORMS,
  KCSE_SUBJECT_GROUPS,
  KCSE_SUBJECTS,
  kcseFormPath,
  type KcseFormInfo,
} from "@/lib/kcse-pathway.ts";
import { useSeo } from "@/hooks/use-seo.ts";

const KCSE_EXAMS = [
  {
    icon: ClipboardList,
    name: "KCPE",
    full: "Kenya Certificate of Primary Education",
    sat: "End of Class 8",
    body: "The primary leaving certificate under the old system. It qualified learners into Form 1, where the KCSE journey began.",
    href: "/past-papers/kcpe",
    cta: "View past papers",
  },
  {
    icon: Award,
    name: "KCSE",
    full: "Kenya Certificate of Secondary Education",
    sat: "End of Form 4",
    body: "The national exit examination of the 8-4-4 system, sat after four years of secondary school and used for university and college placement.",
    href: "/past-papers/kcse",
    cta: "View past papers",
  },
];

function FormCard({ form }: { form: KcseFormInfo }) {
  return (
    <Link
      to={kcseFormPath(form)}
      className="group cursor-pointer rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-primary">{form.exam}</p>
          <h3 className="mt-2 font-serif text-2xl font-semibold">
            {form.name}
          </h3>
        </div>
        <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-primary" />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{form.focus}</p>
    </Link>
  );
}

export default function KcsePathwayPage() {
  useSeo({
    title: "KCSE Pathway",
    description:
      "Old 8-4-4 KCSE revision for Form 1 to Form 4, with separate subject content and worked markschemes.",
    path: "/kcse-pathway",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">KCSE Pathway</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-medium text-primary">Old 8-4-4 syllabus</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-balance">
          KCSE Pathway
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          The former Kenya Certificate of Secondary Education route, covering
          Form 1 through Form 4 as a separate pathway from CBE.
        </p>
      </header>

      <section className="mb-10 max-w-3xl space-y-3 text-foreground/85">
        <p>
          Under the 8-4-4 system, secondary school ran for four years. Forms 1
          to 3 built the syllabus while Form 4 ended with the KCSE examination.
          Akademik Study keeps this content separate from the current CBE
          curriculum so learners can revise the syllabus they actually sit.
        </p>
        <p>
          Content is being authored form by form. Where a subject page is still
          empty, the structure is ready and practice sets will appear as the
          KCSE library grows.
        </p>
      </section>

      <section className="mb-12">
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            Forms 1 to 4
          </h2>
          <p className="mt-2 text-muted-foreground">
            Open a form to choose a subject and start practising.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KCSE_FORMS.map((form) => (
            <FormCard key={form.slug} form={form} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            Subject catalogue
          </h2>
          <p className="mt-2 text-muted-foreground">
            Common 8-4-4 KCSE subjects, grouped for browsing. School offerings
            can vary by institution.
          </p>
        </div>
        <div className="space-y-6">
          {KCSE_SUBJECT_GROUPS.map((group) => (
            <div key={group.slug} className="rounded-xl border bg-card p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.subjectSlugs.map((slug) => {
                  const s = KCSE_SUBJECTS.find((x) => x.slug === slug);
                  if (!s) return null;
                  return (
                    <li
                      key={s.slug}
                      className="flex min-w-0 items-center gap-3 rounded-lg border p-3"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <s.icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          {s.name}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {s.blurb}
                        </span>
                      </span>
                      <Clock className="size-4 shrink-0 text-muted-foreground" />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            Past papers &amp; national examinations
          </h2>
          <p className="mt-2 text-muted-foreground">
            The KNEC examinations that framed the 8-4-4 route, with practice
            sets built around each one.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KCSE_EXAMS.map((exam) => (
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
            <p className="text-sm font-medium text-primary">CBE instead</p>
            <h2 className="mt-1 font-serif text-xl font-semibold">
              Using the current Kenyan curriculum?
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              CBE covers Lower Primary through CBE Senior Secondary.
            </p>
          </div>
          <Button asChild>
            <Link to="/cbe-pathway">
              Open CBE pathway <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
