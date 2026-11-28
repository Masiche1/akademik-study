import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { SITE_NAME } from "@/lib/levels.ts";
import { useSeo } from "@/hooks/use-seo.ts";

export function LegalPage({
  title,
  path,
  children,
}: {
  title: string;
  path: string;
  children: ReactNode;
}) {
  useSeo({
    title: `${title} · ${SITE_NAME}`,
    description: `${title} for ${SITE_NAME}.`,
    path,
  });
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="cursor-pointer hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{title}</span>
      </nav>
      <article className="space-y-8">{children}</article>
    </div>
  );
}

export function LegalHeader({
  title,
  effective,
  updated,
}: {
  title: string;
  effective: string;
  updated: string;
}) {
  return (
    <header className="border-b pb-6">
      <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">Akademik Study</p>
      <p className="mt-3 text-sm text-muted-foreground">
        <strong className="font-medium text-foreground">Effective date:</strong>{" "}
        {effective}
        <br />
        <strong className="font-medium text-foreground">
          Last updated:
        </strong>{" "}
        {updated}
        <br />
        <strong className="font-medium text-foreground">Website:</strong>{" "}
        akademik.study
      </p>
    </header>
  );
}

export function Section({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-serif text-xl font-semibold tracking-tight">
        {n}. {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/90">
        {children}
      </div>
    </section>
  );
}

export function SubSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="pt-1">
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-2 space-y-2">{children}</div>
    </div>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <ol className="list-decimal space-y-1.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ol>
  );
}
