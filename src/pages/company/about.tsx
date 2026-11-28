import { Link } from "react-router-dom";
import { SITE_NAME } from "@/lib/levels.ts";
import { useSeo } from "@/hooks/use-seo.ts";

export default function AboutPage() {
  useSeo({
    title: `About Us · ${SITE_NAME}`,
    description: `Learn about ${SITE_NAME} and the mission behind our Kenyan CBE/CBC learning platform.`,
    path: "/about",
  });
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <span className="text-foreground">/ About Us</span>
      </nav>
      <article className="space-y-6">
        <header>
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            About Us
          </h1>
          <p className="mt-2 text-muted-foreground">Akademik Study</p>
        </header>
        <div className="space-y-4 text-[15px] leading-relaxed text-foreground/90">
          <p>
            Akademik Study is a digital learning, revision and educational
            practice platform built for Kenya&apos;s Competency-Based Education
            (CBE) and Competency-Based Curriculum (CBC) environment.
          </p>
          <p>
            We provide curriculum-aligned lessons, practice questions, quizzes
            and assessments designed to help learners at every grade — from
            early childhood through senior secondary and the KCSE pathway —
            build genuine understanding and exam readiness.
          </p>
          <p>
            The platform is operated by <strong>Akademik Scholars</strong>, a
            private limited company (PLC) registered in Kenya.
          </p>
          <p>
            Our mission is simple: make high-quality, curriculum-aligned
            learning resources accessible to every Kenyan learner, teacher and
            parent — wherever they are and whenever they can study.
          </p>
          <p>
            Have questions or feedback? Reach us at{" "}
            <a
              href="mailto:revisionhub@gmail.com"
              className="cursor-pointer text-primary underline underline-offset-4"
            >
              revisionhub@gmail.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+254143328640"
              className="cursor-pointer text-primary underline underline-offset-4"
            >
              +254143328640
            </a>
            .
          </p>
        </div>
      </article>
    </div>
  );
}
