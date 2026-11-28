import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Atom,
  Award,
  BookOpenCheck,
  GraduationCap,
  Layers,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import GradeGrid from "./_components/grade-grid.tsx";
import LevelGrid from "./_components/level-grid.tsx";
import WhoBenefitsSection from "@/components/who-benefits-section.tsx";
import CtaSection from "@/components/cta-section.tsx";
import { useSeo } from "@/hooks/use-seo.ts";

const FEATURES = [
  {
    icon: Layers,
    title: "Concept by concept",
    body: "Every strand is broken into sub-strands and granular skills, so you practise exactly what you need.",
  },
  {
    icon: ListChecks,
    title: "Examiner-style markschemes",
    body: "Each solution starts with the formulas, laws and principles behind it, then awards method and accuracy marks step by step.",
  },
  {
    icon: BookOpenCheck,
    title: "Skills lessons on demand",
    body: "Stuck? Open the concept lesson: objectives, key facts, a worked example and the mistakes examiners see most.",
  },
  {
    icon: Sparkles,
    title: "More like this",
    body: "Related questions from the same concept and sub-strand are one tap away, so you keep the momentum going.",
  },
];

const PATHWAY_CARDS = [
  {
    icon: GraduationCap,
    title: "CBE Pathway",
    body: "Current KICD curriculum from Lower Primary to CBE Senior Secondary.",
    href: "/cbe-pathway",
  },
  {
    icon: Award,
    title: "KCSE Pathway",
    body: "Old 8-4-4 syllabus for Form 1 to Form 4, kept separate from CBE.",
    href: "/kcse-pathway",
  },
  {
    icon: Atom,
    title: "STEM Pathway",
    body: "K-12 structure for eight STEM courses from discovery to specialisation.",
    href: "/stem-pathway",
  },
];

const HOME_DESCRIPTION =
  "CBE and KCSE revision for Lower Primary, Upper Primary, Junior Secondary and Senior Secondary, with practice questions and worked markschemes.";

const SYMBOLS = ["π", "√", "÷", "×", "∠", "Σ", "%", "≥", "½", "Δ", "x²", "∞"];

export default function Index() {
  useSeo({ path: "/", description: HOME_DESCRIPTION });
  return (
    <div>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute inset-0 hidden select-none md:block">
          {SYMBOLS.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.18, y: 0 }}
              transition={{ delay: 0.4 + i * 0.05, duration: 0.6 }}
              className="absolute font-serif text-4xl text-primary"
              style={{
                left: `${((i * 83) % 92) + 3}%`,
                top: `${((i * 47) % 80) + 8}%`,
              }}
            >
              {s}
            </motion.span>
          ))}
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center md:py-28">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            Built by Scholars for Curious Minds
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            Revise smarter for <em className="text-primary">CBE</em> and{" "}
            <em className="text-primary">KCSE</em>, one concept at a time
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground text-balance"
          >
            Curriculum-aligned practice questions with fully worked markschemes,
            built around the strands and sub-strands your teacher follows.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Button size="lg" asChild>
              <a href="#grades">
                Choose your grade <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/grade/9">Try Grade 9 (KJSEA)</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="border-t bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">
            What You Get!
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="space-y-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="size-5" />
                </span>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16">
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">
            CBE school levels
          </h2>
          <p className="mt-2 text-muted-foreground">
            From Lower Primary to CBE Senior Secondary, revision that follows
            the Kenyan CBE curriculum.
          </p>
        </div>
        <LevelGrid />
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12">
        <div className="mb-6">
          <p className="text-sm font-medium text-primary">Choose a pathway</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold">
            CBE, KCSE or STEM
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Each pathway has its own dedicated page and content structure.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PATHWAY_CARDS.map((p) => (
            <Link
              key={p.href}
              to={p.href}
              className="group cursor-pointer rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <p.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold group-hover:text-primary">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Open pathway <ArrowRight className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="grades"
        className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16"
      >
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">
            Subjects by grade
          </h2>
          <p className="mt-2 text-muted-foreground">
            Pick a subject and grade to explore its strands, sub-strands and
            concepts.
          </p>
        </div>
        <GradeGrid />
      </section>

      <WhoBenefitsSection />
      <CtaSection />
    </div>
  );
}
