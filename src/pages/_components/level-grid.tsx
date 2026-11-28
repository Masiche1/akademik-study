import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LEVELS } from "@/lib/levels.ts";

export default function LevelGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {LEVELS.map((l) => (
        <Link
          key={l.slug}
          to={`/${l.slug}`}
          className="group cursor-pointer rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <span className="text-xs font-medium text-primary">{l.range}</span>
            <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-primary" />
          </div>
          <h3 className="mt-4 font-serif text-xl font-semibold">{l.name}</h3>
          <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{l.description}</p>
        </Link>
      ))}
    </div>
  );
}
