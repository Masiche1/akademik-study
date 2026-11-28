import { useState } from "react";
import { motion } from "motion/react";
import { Switch } from "@/components/ui/switch.tsx";
import { Button } from "@/components/ui/button.tsx";
import { afterBoiling, soapDrops, type Hardness } from "@/lib/science.ts";
import { cn } from "@/lib/utils.ts";
import { SimControls } from "./sim-controls.tsx";

type Props = { samples: { name: string; hardness: Hardness }[]; hideResult?: boolean; interactive: boolean };

/** Shake soap solution into water samples. Hard water gives scum; soft water gives a lasting lather. */
export default function LatherSim({ samples, hideResult, interactive }: Props) {
  const [boiled, setBoiled] = useState(false);
  const [shaken, setShaken] = useState(!interactive && !hideResult);
  const show = shaken && !hideResult;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-center gap-5">
        {samples.map((s) => {
          const h = afterBoiling(s.hardness, boiled);
          const soft = h === "soft";
          return (
            <div key={s.name} className="flex w-16 flex-col items-center gap-1.5">
              <div className="relative h-36 w-10 overflow-hidden rounded-b-full border-2 border-foreground/60 bg-card">
                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-chart-4/20" />
                {show && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: soft ? 36 : 6 }}
                    transition={{ duration: 0.6 }}
                    className={cn("absolute inset-x-0", soft ? "bg-card" : "bg-muted-foreground/40")}
                    style={{ bottom: "75%" }}
                  >
                    {soft &&
                      Array.from({ length: 6 }).map((_, i) => (
                        <span key={i} className="absolute size-3 rounded-full border border-chart-4/50" style={{ left: (i % 3) * 12, bottom: Math.floor(i / 3) * 10 }} />
                      ))}
                  </motion.div>
                )}
              </div>
              <span className="text-sm font-semibold">{s.name}</span>
              {show && (
                <span className={cn("text-center text-[11px] leading-tight", soft ? "text-primary" : "text-destructive")}>
                  {soft ? "Lather" : "Scum"}
                  <br />
                  {soapDrops(h)} drops
                </span>
              )}
            </div>
          );
        })}
      </div>
      {show && (
        <p className="text-center text-xs text-muted-foreground">
          Lasting lather with few drops means soft water; scum and many drops means hard water.
        </p>
      )}
      {interactive && (
        <SimControls>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <Switch checked={boiled} onCheckedChange={(v) => setBoiled(v)} className="cursor-pointer" />
              Boil the samples first
            </label>
            <Button size="sm" onClick={() => setShaken(true)}>
              Add soap and shake
            </Button>
          </div>
        </SimControls>
      )}
    </div>
  );
}
