import { Link } from "react-router-dom";
import { Newspaper } from "lucide-react";
import { SITE_NAME } from "@/lib/levels.ts";
import { useSeo } from "@/hooks/use-seo.ts";

export default function BlogPage() {
  useSeo({
    title: `Blog · ${SITE_NAME}`,
    description: `Study tips, exam guidance and curriculum insights from Akademik Study.`,
    path: "/blog",
  });
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <span className="text-foreground">/ Blog</span>
      </nav>
      <article className="space-y-6">
        <header>
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Blog
          </h1>
          <p className="mt-2 text-muted-foreground">
            Study tips, exam guidance and curriculum insights.
          </p>
        </header>
        <div className="space-y-4 text-[15px] leading-relaxed text-foreground/90">
          <p>
            We&apos;re putting together articles to help learners, parents and
            teachers get the most out of the CBE/CBC curriculum — revision
            strategies, subject deep-dives and exam preparation guides.
          </p>
          <div className="rounded-xl border bg-muted/40 p-5">
            <div className="flex items-start gap-3">
              <Newspaper className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <h2 className="font-semibold">Coming soon</h2>
                <p className="mt-1 text-muted-foreground">
                  New posts are on the way. In the meantime, explore our
                  curriculum-aligned{" "}
                  <Link
                    to="/past-papers"
                    className="cursor-pointer text-primary underline underline-offset-4"
                  >
                    past papers
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/cbe-pathway"
                    className="cursor-pointer text-primary underline underline-offset-4"
                  >
                    learning pathways
                  </Link>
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
