import { GraduationCap, School, UserRound, Building2 } from "lucide-react";

const AUDIENCES = [
  {
    icon: UserRound,
    title: "Independent learners",
    body: "Revise any subject on your own and watch your mastery grow.",
  },
  {
    icon: GraduationCap,
    title: "Students and their tutors",
    body: "Join with your tutor's enrolment code to receive set work and exams.",
  },
  {
    icon: School,
    title: "Schools",
    body: "Classes, assignments and reports managed by your teachers.",
  },
  {
    icon: Building2,
    title: "Districts and organisations",
    body: "Organisation-wide access for every learner you oversee.",
  },
];

/** Home page audience section, rendered directly below the subjects grid. */
export default function WhoBenefitsSection() {
  return (
    <section aria-labelledby="who-benefits-heading" className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="font-mono text-xs text-primary">
          One account for every way you learn
        </p>
        <h2
          id="who-benefits-heading"
          className="pt-2 font-serif text-3xl font-semibold tracking-tight"
        >
          Who benefits?
        </h2>
        <div className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a) => (
            <div key={a.title} className="rounded-xl border bg-card p-5">
              <a.icon className="mb-3 size-5 text-primary" />
              <h3 className="font-semibold">{a.title}</h3>
              <p className="pt-1 text-sm text-muted-foreground">{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
