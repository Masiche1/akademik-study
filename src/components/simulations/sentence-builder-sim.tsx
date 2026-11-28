import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { scramble } from "@/lib/language.ts";
import { cn } from "@/lib/utils.ts";

type Props = { words: string[]; hint?: string; hideResult?: boolean; interactive: boolean };

type Tile = { id: number; word: string };

/** Word tiles: tap them in order to build the sentence. A frozen copy just shows the jumbled words. */
export default function SentenceBuilderSim(props: Props) {
  const tiles: Tile[] = scramble(props.words.map((word, id) => ({ id, word })));
  const [picked, setPicked] = useState<number[]>([]);
  const built = picked.map((id) => props.words[id]);
  const done = picked.length === props.words.length;
  const correct = done && built.every((w, i) => w === props.words[i]);
  const reset = () => setPicked([]);
  return (
    <div className="space-y-3">
      {props.hint && <p className="text-center text-sm text-muted-foreground">{props.hint}</p>}
      <div className="flex flex-wrap justify-center gap-2">
        {tiles.map((t) => {
          const used = picked.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              disabled={!props.interactive || used}
              onClick={() => setPicked((p) => [...p, t.id])}
              className={cn(
                "rounded-lg border-2 border-primary/40 bg-card px-3 py-1.5 font-serif text-base font-medium shadow-sm transition",
                props.interactive && !used && "cursor-pointer hover:-translate-y-0.5 hover:border-primary",
                used && "opacity-30",
              )}
            >
              {t.word}
            </button>
          );
        })}
      </div>
      {props.interactive && (
        <>
          <div
            className={cn(
              "flex min-h-12 flex-wrap items-center justify-center gap-1.5 rounded-lg border-2 border-dashed px-3 py-2 font-serif text-lg",
              correct && "border-primary bg-primary/10",
              done && !correct && "border-destructive bg-destructive/10",
            )}
          >
            {built.length ? built.join(" ") : <span className="text-sm text-muted-foreground">Tap the words in order</span>}
          </div>
          <div className="flex items-center justify-center gap-3">
            {done && (
              <span className={cn("inline-flex items-center gap-1 text-sm font-medium", correct ? "text-primary" : "text-destructive")}>
                {correct ? <><Check className="size-4" /> Well done</> : "Not quite. Try again."}
              </span>
            )}
            <Button type="button" size="sm" variant="ghost" onClick={reset} disabled={!picked.length}>
              <RotateCcw className="size-4" /> Reset
            </Button>
          </div>
          {!props.hideResult && done && !correct && (
            <p className="text-center text-xs text-muted-foreground">Answer: {props.words.join(" ")}</p>
          )}
        </>
      )}
    </div>
  );
}
