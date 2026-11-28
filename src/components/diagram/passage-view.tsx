import type { ReactNode } from "react";
import type { PassageDiagram } from "@/convex/schema/diagram.ts";
import { cn } from "@/lib/utils.ts";

/** Renders "[word]" as a highlighted word; everything else as plain text. */
function highlight(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <mark key={i} className="rounded bg-accent/40 px-1 font-semibold text-accent-foreground dark:bg-accent/25 dark:text-accent">
        {part.slice(1, -1)}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function PoemLines({ lines }: { lines: string[] }) {
  // Line numbers skip the blank lines between stanzas
  const numbers = lines.map((_, i) => lines.slice(0, i + 1).filter((l) => l.trim()).length);
  return (
    <div className="space-y-0.5">
      {lines.map((l, i) => {
        const n = numbers[i];
        if (!l.trim()) return <div key={i} className="h-3" />;
        return (
          <div key={i} className="grid grid-cols-[2rem_1fr] items-baseline">
            <span className="font-mono text-[10px] text-muted-foreground">{n % 5 === 0 ? n : ""}</span>
            <span className="italic">{highlight(l)}</span>
          </div>
        );
      })}
    </div>
  );
}

function DialogueLines({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2">
      {lines.map((l, i) => {
        const at = l.indexOf(":");
        const speaker = at > 0 && at < 30 ? l.slice(0, at) : null;
        return (
          <p key={i} className="grid grid-cols-[minmax(4.5rem,auto)_1fr] gap-3">
            <span className="font-sans text-sm font-bold text-primary uppercase">{speaker ?? ""}</span>
            <span>{highlight(speaker ? l.slice(at + 1).trim() : l)}</span>
          </p>
        );
      })}
    </div>
  );
}

/** Reading passage, poem, letter, notice or dialogue printed like a page from a class reader. */
export default function PassageView({ diagram }: { diagram: PassageDiagram }) {
  const { form, lines } = diagram;
  return (
    <article
      className={cn(
        "mx-auto w-full max-w-2xl rounded-lg px-5 py-5 font-serif text-[15px] leading-relaxed sm:px-7",
        form === "notice" ? "border-2 border-foreground/70 bg-background text-center" : "border-l-4 border-primary/60 bg-muted/40",
      )}
    >
      {diagram.title && (
        <h3 className={cn("pb-3 font-serif text-lg font-semibold", form === "notice" ? "text-xl tracking-wide uppercase" : "text-center")}>
          {diagram.title}
        </h3>
      )}
      {form === "poem" && <PoemLines lines={lines} />}
      {form === "dialogue" && <DialogueLines lines={lines} />}
      {(form === "prose" || form === "letter" || form === "notice") && (
        <div className={cn("space-y-3", form === "letter" && "[&>p:first-child]:text-right")}>
          {lines.map((l, i) => (
            <p key={i} className={cn(form === "prose" && "indent-6", "whitespace-pre-line")}>
              {highlight(l)}
            </p>
          ))}
        </div>
      )}
      {diagram.source && <p className="pt-3 text-right font-sans text-xs text-muted-foreground">{diagram.source}</p>}
    </article>
  );
}
