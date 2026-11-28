import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { TENSES, TENSE_NAME, tenseSentence, verbPhrase, type Tense, type VerbForms } from "@/lib/language.ts";
import { SimChips, SimControls, SimReadout, SimToggle } from "./sim-controls.tsx";

type Props = {
  verb: VerbForms;
  subject: string;
  rest?: string;
  tense: Tense;
  plural?: boolean;
  negative?: boolean;
  hideResult?: boolean;
  interactive: boolean;
};

const W = 560;
const H = 150;
const LINE_Y = 80;
const L = 40;
const R = 520;
const NOW = 300;

const TENSE_HINT: Record<Tense, string> = {
  simplePresent: "A habit or a general truth: it happens again and again.",
  presentContinuous: "Happening right now, at this moment.",
  presentPerfect: "Happened before now, and still matters now.",
  simplePast: "Finished at a time in the past.",
  pastContinuous: "Was going on for a while at a time in the past.",
  pastPerfect: "Finished before another past event.",
  simpleFuture: "Will happen at a time after now.",
};

/** Marks for one tense on the past-now-future line. */
function TenseMarks({ tense }: { tense: Tense }) {
  const dot = (x: number, key: string, faint = false) => (
    <circle key={key} cx={x} cy={LINE_Y} r={8} className={faint ? "fill-muted-foreground/50" : "fill-destructive"} />
  );
  const bar = (x1: number, x2: number) => (
    <rect x={x1} y={LINE_Y - 9} width={x2 - x1} height={18} rx={9} className="fill-destructive/80" />
  );
  switch (tense) {
    case "simplePresent":
      return <>{[100, 170, 240, 300, 360, 430].map((x) => dot(x, `d${x}`))}</>;
    case "presentContinuous":
      return bar(250, 350);
    case "presentPerfect":
      return (
        <>
          {dot(170, "p")}
          <path d={`M 182 ${LINE_Y - 14} Q 240 ${LINE_Y - 50} ${NOW - 8} ${LINE_Y - 14}`} fill="none" strokeWidth={2} className="stroke-destructive" markerEnd="url(#tense-arrow)" />
        </>
      );
    case "simplePast":
      return dot(160, "p");
    case "pastContinuous":
      return bar(110, 220);
    case "pastPerfect":
      return (
        <>
          {dot(110, "first")}
          {dot(210, "second", true)}
          <SvgText x={110} y={LINE_Y + 26} size={10}>first</SvgText>
          <SvgText x={210} y={LINE_Y + 26} size={10} className="fill-muted-foreground">then</SvgText>
        </>
      );
    case "simpleFuture":
      return dot(430, "f");
  }
}

function Timeline({ tense }: { tense: Tense }) {
  return (
    <SvgFrame width={W} height={H} label={`Timeline for the ${TENSE_NAME[tense].toLowerCase()} tense`} maxWidth={620}>
      <defs>
        <marker id="tense-arrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-destructive" />
        </marker>
        <marker id="tense-axis" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-foreground" />
        </marker>
      </defs>
      <rect x={L} y={LINE_Y - 30} width={NOW - L} height={60} rx={8} className="fill-chart-4/8" />
      <rect x={NOW} y={LINE_Y - 30} width={R - NOW} height={60} rx={8} className="fill-chart-5/8" />
      <line x1={L} y1={LINE_Y} x2={R} y2={LINE_Y} strokeWidth={2} className="stroke-foreground" markerEnd="url(#tense-axis)" />
      <line x1={NOW} y1={LINE_Y - 36} x2={NOW} y2={LINE_Y + 36} strokeWidth={2} strokeDasharray="5 4" className="stroke-primary" />
      <SvgText x={NOW} y={LINE_Y - 48} size={12} bold className="fill-primary">NOW</SvgText>
      <SvgText x={L + 40} y={LINE_Y + 50} size={12} className="fill-muted-foreground">PAST</SvgText>
      <SvgText x={R - 40} y={LINE_Y + 50} size={12} className="fill-muted-foreground">FUTURE</SvgText>
      <TenseMarks tense={tense} />
    </SvgFrame>
  );
}

const TENSE_OPTIONS = TENSES.map((t) => ({ value: t, label: TENSE_NAME[t] }));
const POLARITY = [
  { value: "pos", label: "Positive" },
  { value: "neg", label: "Negative" },
] as const;

/** English tense timeline: pick a tense, see where the action sits in time and the verb form it needs. */
export default function TenseSim(props: Props) {
  const [tense, setTense] = useState<Tense>(props.tense);
  const [neg, setNeg] = useState<"pos" | "neg">(props.negative ? "neg" : "pos");
  const opts = { plural: props.plural, negative: neg === "neg" };
  const phrase = verbPhrase(props.verb, tense, props.subject, opts);
  const sentence = tenseSentence(props.verb, tense, props.subject, props.rest, opts);
  const [before, after] = sentence.split(` ${phrase}`);
  return (
    <div className="space-y-3">
      <Timeline tense={tense} />
      <p className="rounded-lg bg-muted/60 px-4 py-3 text-center font-serif text-lg">
        {before}{" "}
        <span className="rounded bg-accent/40 px-1.5 font-semibold text-accent-foreground dark:bg-accent/25 dark:text-accent">{props.hideResult ? "?" : phrase}</span>
        {after}
      </p>
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Tense", value: TENSE_NAME[tense] },
            { label: "Verb form", value: phrase },
            { label: "Use it for", value: <span className="text-xs font-normal">{TENSE_HINT[tense]}</span> },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimChips options={TENSE_OPTIONS} value={tense} onChange={setTense} />
          <SimToggle options={POLARITY} value={neg} onChange={setNeg} />
        </SimControls>
      )}
    </div>
  );
}
