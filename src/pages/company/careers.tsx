import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { SITE_NAME } from "@/lib/levels.ts";
import { useSeo } from "@/hooks/use-seo.ts";

export default function CareersPage() {
  useSeo({
    title: `Careers · ${SITE_NAME}`,
    description: `Join the team building Kenya's CBE/CBC learning platform.`,
    path: "/careers",
  });
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <span className="text-foreground">/ Careers</span>
      </nav>
      <article className="space-y-6">
        <header>
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Careers
          </h1>
          <p className="mt-2 text-muted-foreground">
            Help us build the future of Kenyan education.
          </p>
        </header>
        <div className="space-y-4 text-[15px] leading-relaxed text-foreground/90">
          <p>
            Akademik Study is growing, and we are always looking for talented,
            passionate people to join our team — educators, curriculum experts,
            engineers and designers who care about learner outcomes.
          </p>
          <p>
            We don&apos;t have any open roles listed right now, but we encourage
            speculative applications from candidates who share our mission.
          </p>
          <div className="rounded-xl border bg-muted/40 p-5">
            <div className="flex items-start gap-3">
              <Briefcase className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <h2 className="font-semibold">How to apply</h2>
                <p className="mt-1 text-muted-foreground">
                  Send your CV and a short note about why you&apos;d like to
                  join us to{" "}
                  <a
                    href="mailto:revisionhub@gmail.com?subject=Careers%20application"
                    className="cursor-pointer text-primary underline underline-offset-4"
                  >
                    revisionhub@gmail.com
                  </a>
                  . Include the role you&apos;re interested in, if any.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
