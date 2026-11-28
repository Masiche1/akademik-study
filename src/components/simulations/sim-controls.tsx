import type { ReactNode } from "react";
import { Slider } from "@/components/ui/slider.tsx";
import { cn } from "@/lib/utils.ts";

/** Labelled slider row used by every simulation. */
export function SimSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="grid grid-cols-[7.5rem_1fr_3.5rem] items-center gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <Slider value={[value]} min={min} max={max} step={step} onValueChange={(v) => onChange(v[0] ?? value)} className="cursor-pointer" />
      <span className="text-right font-mono text-xs">
        {value}
        {unit ? ` ${unit}` : ""}
      </span>
    </label>
  );
}

/** Two-way toggle (e.g. concave / convex). */
export function SimToggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-lg border bg-muted p-0.5 text-sm">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "cursor-pointer rounded-md px-3 py-1 transition",
            o.value === value ? "bg-card font-medium text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Readout panel of results, e.g. image distance and nature. */
export function SimReadout({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-lg bg-primary/5 p-3 text-sm sm:grid-cols-3">
      {items.map((it) => (
        <div key={it.label} className="min-w-0">
          <dt className="text-xs text-muted-foreground">{it.label}</dt>
          <dd className="font-medium">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SimControls({ children }: { children: ReactNode }) {
  return <div className="space-y-3 border-t pt-3">{children}</div>;
}

/** Wrapping row of choice chips, for option lists too long for a toggle. */
export function SimChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition",
            o.value === value ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SimBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/25 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-accent-foreground uppercase dark:text-accent">
      <span className="size-1.5 rounded-full bg-accent" /> Interactive
    </span>
  );
}
