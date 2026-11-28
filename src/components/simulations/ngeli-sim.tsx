import { useState } from "react";
import { NGELI, ngeliAgreement, type Idadi, type Ngeli } from "@/lib/language.ts";
import { cn } from "@/lib/utils.ts";
import { SimChips, SimControls, SimToggle } from "./sim-controls.tsx";

type Props = {
  ngeli: Ngeli;
  idadi: Idadi;
  nouns?: { umoja: string; wingi: string };
  hideResult?: boolean;
  interactive: boolean;
};

const IDADI = [
  { value: "umoja", label: "Umoja" },
  { value: "wingi", label: "Wingi" },
] as const;
const NGELI_OPTIONS = NGELI.map((n) => ({ value: n, label: n }));

type Part = { label: string; word: string; key: boolean };

/** Kiswahili noun class agreement: the class prefix flows from the noun to every word that agrees with it. */
export default function NgeliSim(props: Props) {
  const [ngeli, setNgeli] = useState<Ngeli>(props.ngeli);
  const [idadi, setIdadi] = useState<Idadi>(props.idadi);
  // Custom nouns belong to the starting class only
  const noun = ngeli === props.ngeli && props.nouns ? props.nouns[idadi] : undefined;
  const a = ngeliAgreement(ngeli, idadi, noun);
  const hide = props.hideResult;
  const parts: Part[] = [
    { label: "Nomino", word: a.noun, key: false },
    { label: "Kimilikishi (-angu)", word: a.possessive, key: true },
    { label: "Kivumishi (-zuri)", word: a.adjective, key: true },
    { label: "Kitenzi", word: a.verbForm, key: true },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-center gap-2">
        <span className="rounded-full bg-primary px-3 py-1 font-mono text-sm font-bold text-primary-foreground">{ngeli}</span>
        <span className="text-xs text-muted-foreground uppercase">{idadi}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {parts.map((p, i) => (
          <div key={p.label} className={cn("relative rounded-xl border-2 p-3 text-center", i === 0 ? "border-primary bg-primary/10" : "border-accent/60 bg-accent/10")}>
            <p className="text-[11px] text-muted-foreground">{p.label}</p>
            <p className="pt-1 font-serif text-lg font-semibold">{hide && p.key ? "?" : p.word}</p>
          </div>
        ))}
      </div>
      <p className="rounded-lg bg-muted/60 px-4 py-3 text-center font-serif text-lg">
        {hide ? `${a.noun.charAt(0).toUpperCase() + a.noun.slice(1)} ? ? ?` : a.sentence}
      </p>
      {!hide && (
        <p className="text-center text-sm text-muted-foreground">
          Kionyeshi: <span className="font-semibold text-foreground">{a.demoSentence}</span>
        </p>
      )}
      {props.interactive && (
        <SimControls>
          <SimChips options={NGELI_OPTIONS} value={ngeli} onChange={setNgeli} />
          <SimToggle options={IDADI} value={idadi} onChange={setIdadi} />
        </SimControls>
      )}
    </div>
  );
}
