import { useState } from "react";
import { KAULI, KAULI_MEANING, extendVerb, type Kauli } from "@/lib/language.ts";
import { SimChips, SimControls, SimReadout } from "./sim-controls.tsx";

type Props = { verb: string; kauli: Kauli; hideResult?: boolean; interactive: boolean };

const KAULI_OPTIONS = KAULI.map((k) => ({ value: k, label: `kau. ${k}` }));

/** Mnyambuliko wa vitenzi: root + extension + final vowel, built as coloured blocks. */
export default function MnyambulikoSim(props: Props) {
  const [kauli, setKauli] = useState<Kauli>(props.kauli);
  const x = extendVerb(props.verb, kauli);
  const hide = props.hideResult;
  const blocks = [
    { label: "Mzizi", text: x.root, className: "border-primary bg-primary/10" },
    ...(x.extension ? [{ label: "Kiambishi", text: hide ? "?" : x.extension, className: "border-destructive/70 bg-destructive/10" }] : []),
    { label: "Kiishio", text: x.ending, className: "border-chart-4 bg-chart-4/10" },
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-center gap-1">
        {blocks.map((b, i) => (
          <div key={i} className="text-center">
            <p className="pb-1 text-[11px] text-muted-foreground">{b.label}</p>
            <div className={`min-w-14 rounded-lg border-2 px-3 py-2 font-mono text-xl font-bold ${b.className}`}>{b.text}</div>
          </div>
        ))}
        <span className="px-2 pb-2 text-2xl text-muted-foreground">=</span>
        <div className="text-center">
          <p className="pb-1 text-[11px] text-muted-foreground">Kitenzi</p>
          <div className="rounded-lg bg-accent/40 px-4 py-2 font-serif text-xl font-semibold text-accent-foreground dark:bg-accent/25 dark:text-accent">{hide ? "?" : x.word}</div>
        </div>
      </div>
      {!hide && (
        <SimReadout
          items={[
            { label: "Kitenzi cha msingi", value: props.verb },
            { label: "Kauli", value: `Kutenda → ku${kauli}` },
            { label: "Maana", value: KAULI_MEANING[kauli] },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimChips options={KAULI_OPTIONS} value={kauli} onChange={setKauli} />
        </SimControls>
      )}
    </div>
  );
}
