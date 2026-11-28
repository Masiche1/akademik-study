import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { cn } from "@/lib/utils.ts";

type Segment = { kind: "text" | "math"; value: string };

/** Splits "text $math$ text" into segments. "\$" is not supported by design (use KSh). */
function splitMath(input: string): Segment[] {
  const parts = input.split("$");
  return parts
    .map((value, i) => ({
      kind: i % 2 === 1 ? ("math" as const) : ("text" as const),
      value,
    }))
    .filter((s) => s.value.length > 0);
}

function renderMath(tex: string): string {
  try {
    return katex.renderToString(tex, { throwOnError: false, output: "html" });
  } catch {
    return tex;
  }
}

type MathTextProps = {
  text: string;
  className?: string;
  as?: "p" | "span" | "div";
};

/** Renders text with inline KaTeX math between single dollar signs. */
export default function MathText({ text, className, as = "span" }: MathTextProps) {
  const segments = useMemo(() => splitMath(text), [text]);
  const Tag = as;
  return (
    <Tag className={cn("leading-relaxed", className)}>
      {segments.map((s, i) =>
        s.kind === "math" ? (
          <span
            key={i}
            className="inline-block px-0.5 align-middle"
            // KaTeX output is generated locally from curated content
            dangerouslySetInnerHTML={{ __html: renderMath(s.value) }}
          />
        ) : (
          <span key={i}>{s.value}</span>
        ),
      )}
    </Tag>
  );
}
