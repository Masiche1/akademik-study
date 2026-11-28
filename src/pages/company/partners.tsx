import { Link } from "react-router-dom";
import { Handshake } from "lucide-react";
import { SITE_NAME } from "@/lib/levels.ts";
import { useSeo } from "@/hooks/use-seo.ts";

export default function PartnersPage() {
  useSeo({
    title: `Partners · ${SITE_NAME}`,
    description: `Partner with Akademik Study — schools, publishers and education organisations.`,
    path: "/partners",
  });
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <span className="text-foreground">/ Partners</span>
      </nav>
      <article className="space-y-6">
        <header>
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Partners
          </h1>
          <p className="mt-2 text-muted-foreground">
            Building better learning outcomes, together.
          </p>
        </header>
        <div className="space-y-4 text-[15px] leading-relaxed text-foreground/90">
          <p>
            Akademik Study works with schools, teachers, publishers and
            education-focused organisations to bring curriculum-aligned digital
            learning to more Kenyan learners.
          </p>
          <p>
            Whether you&apos;re a school looking to give learners structured
            revision support, a publisher interested in content collaboration,
            or an organisation working on education access, we&apos;d love to
            hear from you.
          </p>
          <div className="rounded-xl border bg-muted/40 p-5">
            <div className="flex items-start gap-3">
              <Handshake className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <h2 className="font-semibold">Become a partner</h2>
                <p className="mt-1 text-muted-foreground">
                  Tell us about your organisation and what you&apos;d like to
                  achieve by emailing{" "}
                  <a
                    href="mailto:revisionhub@gmail.com?subject=Partnership%20enquiry"
                    className="cursor-pointer text-primary underline underline-offset-4"
                  >
                    revisionhub@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
