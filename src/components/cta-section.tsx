import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Authenticated, Unauthenticated } from "convex/react";
import { Button } from "@/components/ui/button.tsx";
import { SignInButton } from "@/components/ui/signin.tsx";

const PROMISES = [
  "Free to start",
  "Examiner-style markschemes",
  "Progress saved across devices",
];

/** Final call-to-action panel above the footer. */
export default function CtaSection() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="relative overflow-hidden rounded-3xl border bg-secondary/60 px-6 py-12 sm:px-12">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Start revising the way examiners mark.
              </h2>
              <p className="max-w-xl pt-3 text-muted-foreground">
                Create your free Akademik Study account to save your progress,
                join your classes and get set work from your teachers.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-5 text-sm">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Unauthenticated>
                <SignInButton
                  size="lg"
                  className="lg:w-64"
                  signInText="Create your free account"
                />
              </Unauthenticated>
              <Authenticated>
                <Button size="lg" asChild className="lg:w-64">
                  <Link to="/progress">
                    Continue learning <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </Authenticated>
              <Button size="lg" variant="ghost" asChild className="lg:w-64">
                <a href="#grades">Browse subjects</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
