import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button.tsx";
import { indicatorColour, phNature, type IndicatorKind } from "@/lib/science.ts";
import { cn } from "@/lib/utils.ts";
import { SimControls, SimToggle } from "./sim-controls.tsx";

type Props = {
  substances: { name: string; pH: number }[];
  indicator?: IndicatorKind;
  hideResult?: boolean;
  interactive: boolean;
};

const INDICATORS = [
  { value: "litmus", label: "Litmus" },
  { value: "phenolphthalein", label: "Phenolphthalein" },
  { value: "methylOrange", label: "Methyl orange" },
  { value: "universal", label: "Universal" },
] as const;

/** Virtual lab: add a few drops of indicator to each test tube and watch the colour change. */
export default function IndicatorSim({ substances, indicator = "universal", hideResult, interactive }: Props) {
  const [kind, setKind] = useState<IndicatorKind>(indicator);
  const [added, setAdded] = useState(!interactive && !hideResult);
  const show = added && !hideResult;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-center gap-4">
        {substances.map((s) => {
          const c = indicatorColour(kind, s.pH);
          return (
            <div key={s.name} className="flex w-20 flex-col items-center gap-1.5">
              <div className="relative h-32 w-9 overflow-hidden rounded-b-full border-2 border-foreground/60 bg-card">
                <motion.div
                  className="absolute inset-x-0 bottom-0 h-2/3"
                  animate={{ backgroundColor: show && c.hex !== "transparent" ? c.hex : "rgba(148,163,184,0.18)" }}
                  transition={{ duration: 0.7 }}
                />
              </div>
              <span className="text-center text-xs leading-tight font-semibold">{s.name}</span>
              {show ? (
                <span className="text-center text-[11px] leading-tight text-muted-foreground">
                  {c.name}
                  <br />
                  pH {s.pH}, {phNature(s.pH).toLowerCase()}
                </span>
              ) : (
                <span className="text-[11px] text-muted-foreground">{hideResult ? "?" : "no indicator"}</span>
              )}
            </div>
          );
        })}
      </div>
      {kind === "universal" && show && (
        <div className="mx-auto max-w-md space-y-1">
          <div className="h-3 rounded-full bg-[linear-gradient(90deg,#dc2626,#f97316,#eab308,#16a34a,#2563eb,#4338ca,#7e22ce)]" />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>pH 1 acid</span>
            <span>7 neutral</span>
            <span>14 base</span>
          </div>
        </div>
      )}
      {interactive && (
        <SimControls>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="overflow-x-auto">
              <SimToggle
                options={INDICATORS}
                value={kind}
                onChange={(v) => {
                  setKind(v);
                  setAdded(false);
                }}
              />
            </div>
            <Button size="sm" onClick={() => setAdded(true)} className={cn(added && "opacity-70")}>
              Add indicator
            </Button>
          </div>
        </SimControls>
      )}
    </div>
  );
}
