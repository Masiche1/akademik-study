/** Pure science maths behind the interactive simulations (unit tested). */

export type MirrorKind = "concave" | "convex";

export type MirrorImage =
  | { atInfinity: true }
  | {
      atInfinity: false;
      /** Image distance, real-is-positive: v > 0 real (in front), v < 0 virtual (behind). */
      v: number;
      /** Signed height ratio: negative = inverted. */
      m: number;
      real: boolean;
      upright: boolean;
      size: "magnified" | "diminished" | "same size";
    };

/** Mirror formula 1/f = 1/u + 1/v with f negative for a convex mirror. */
export function mirrorImage(kind: MirrorKind, focalLength: number, u: number): MirrorImage {
  const f = kind === "concave" ? Math.abs(focalLength) : -Math.abs(focalLength);
  const inv = 1 / f - 1 / u;
  if (Math.abs(inv) < 1e-9) return { atInfinity: true };
  const v = 1 / inv;
  const m = -v / u;
  const abs = Math.abs(m);
  return {
    atInfinity: false,
    v,
    m,
    real: v > 0,
    upright: m > 0,
    size: Math.abs(abs - 1) < 0.005 ? "same size" : abs > 1 ? "magnified" : "diminished",
  };
}

export function describeImage(img: MirrorImage): string {
  if (img.atInfinity) return "Image at infinity (rays reflect parallel)";
  return [img.real ? "Real" : "Virtual", img.upright ? "upright" : "inverted", img.size].join(", ");
}

/** Wave speed v = fλ. Wavelength in cm; returns cm/s. */
export const waveSpeed = (frequency: number, wavelengthCm: number): number => frequency * wavelengthCm;

export const ELEMENTS: readonly { symbol: string; name: string }[] = [
  { symbol: "H", name: "Hydrogen" },
  { symbol: "He", name: "Helium" },
  { symbol: "Li", name: "Lithium" },
  { symbol: "Be", name: "Beryllium" },
  { symbol: "B", name: "Boron" },
  { symbol: "C", name: "Carbon" },
  { symbol: "N", name: "Nitrogen" },
  { symbol: "O", name: "Oxygen" },
  { symbol: "F", name: "Fluorine" },
  { symbol: "Ne", name: "Neon" },
  { symbol: "Na", name: "Sodium" },
  { symbol: "Mg", name: "Magnesium" },
  { symbol: "Al", name: "Aluminium" },
  { symbol: "Si", name: "Silicon" },
  { symbol: "P", name: "Phosphorus" },
  { symbol: "S", name: "Sulfur" },
  { symbol: "Cl", name: "Chlorine" },
  { symbol: "Ar", name: "Argon" },
  { symbol: "K", name: "Potassium" },
  { symbol: "Ca", name: "Calcium" },
];

/** Electron arrangement for the first 20 elements: shells fill 2, 8, 8, then the 4th. */
export function electronShells(electrons: number): number[] {
  const caps = [2, 8, 8, 8];
  const shells: number[] = [];
  let left = Math.max(0, Math.floor(electrons));
  for (const cap of caps) {
    if (left <= 0) break;
    const n = Math.min(cap, left);
    shells.push(n);
    left -= n;
  }
  return shells;
}

export function ionCharge(protons: number, electrons: number): string {
  const q = protons - electrons;
  if (q === 0) return "0 (neutral atom)";
  const n = Math.abs(q);
  return `${n === 1 ? "" : n}${q > 0 ? "+" : "−"}`;
}

/** Pondweed bubbles per minute: a simple model, more light (closer lamp) gives more bubbles. */
export const bubbleRate = (lampDistanceCm: number): number => Math.round(480 / Math.max(5, lampDistanceCm));

export type Hardness = "soft" | "temporary" | "permanent";

/** Hardness left after an optional boil: boiling removes temporary hardness only. */
export const afterBoiling = (h: Hardness, boiled: boolean): Hardness => (boiled && h === "temporary" ? "soft" : h);

/** Drops of soap solution needed for a lasting lather (simple model). */
export const soapDrops = (h: Hardness): number => (h === "soft" ? 2 : 12);

/* ---------------- Electric circuits ---------------- */

export const CELL_VOLTS = 1.5;
export const BULB_OHMS = 3;

export type CircuitResult = {
  volts: number;
  /** Current drawn from the cells, in amperes. */
  totalCurrent: number;
  /** Current through each bulb. */
  bulbCurrent: number;
  /** Voltage across each bulb. */
  bulbVolts: number;
  /** Bulb brightness compared with one cell lighting one bulb (power ratio). */
  brightness: number;
};

/** Identical cells in series lighting identical bulbs in series or parallel. Open switch: no current. */
export function circuit(cells: number, bulbs: number, arrangement: "series" | "parallel", closed = true): CircuitResult {
  const volts = round(cells * CELL_VOLTS);
  if (!closed || bulbs < 1) return { volts, totalCurrent: 0, bulbCurrent: 0, bulbVolts: 0, brightness: 0 };
  const bulbVolts = arrangement === "series" ? volts / bulbs : volts;
  const bulbCurrent = bulbVolts / BULB_OHMS;
  const totalCurrent = arrangement === "series" ? bulbCurrent : bulbCurrent * bulbs;
  const unit = (CELL_VOLTS * CELL_VOLTS) / BULB_OHMS;
  return {
    volts,
    totalCurrent: round(totalCurrent),
    bulbCurrent: round(bulbCurrent),
    bulbVolts: round(bulbVolts),
    brightness: round((bulbVolts * bulbCurrent) / unit),
  };
}

function round(n: number): number {
  return Math.round(n * 1000) / 1000;
}

/* ---------------- Acids, bases and indicators ---------------- */

export type IndicatorKind = "litmus" | "phenolphthalein" | "methylOrange" | "universal";
export type IndicatorColour = { name: string; hex: string };

/** Classroom convention: pH below 7 acidic, 7 neutral, above 7 basic. */
export function phNature(pH: number): string {
  if (pH < 7) return pH <= 3 ? "Strong acid" : "Weak acid";
  if (pH > 7) return pH >= 11 ? "Strong base" : "Weak base";
  return "Neutral";
}

const UNIVERSAL: [number, IndicatorColour][] = [
  [2, { name: "Red", hex: "#dc2626" }],
  [4, { name: "Orange", hex: "#f97316" }],
  [6, { name: "Yellow", hex: "#eab308" }],
  [7, { name: "Green", hex: "#16a34a" }],
  [9, { name: "Blue", hex: "#2563eb" }],
  [11, { name: "Indigo", hex: "#4338ca" }],
  [14, { name: "Purple", hex: "#7e22ce" }],
];

/** Colour of an indicator at a given pH (school-level conventions). */
export function indicatorColour(kind: IndicatorKind, pH: number): IndicatorColour {
  switch (kind) {
    case "litmus":
      return pH < 7 ? { name: "Red", hex: "#dc2626" } : pH > 7 ? { name: "Blue", hex: "#2563eb" } : { name: "Purple", hex: "#9333ea" };
    case "phenolphthalein":
      return pH > 8 ? { name: "Pink", hex: "#ec4899" } : { name: "Colourless", hex: "transparent" };
    case "methylOrange":
      return pH < 7 ? { name: "Red", hex: "#dc2626" } : pH > 7 ? { name: "Yellow", hex: "#eab308" } : { name: "Orange", hex: "#f97316" };
    case "universal": {
      const hit = UNIVERSAL.find(([max]) => pH <= max);
      return (hit ?? UNIVERSAL[UNIVERSAL.length - 1])[1];
    }
  }
}

/* ---------------- Pressure ---------------- */

export const GRAVITY = 10;

/** Pressure in a solid: P = F / A (N/m², pascals). */
export const solidPressure = (force: number, area: number): number => round(force / area);

/** Pressure in a liquid: P = h × ρ × g (pascals), with g = 10 N/kg. */
export const liquidPressure = (depth: number, density: number): number => round(depth * density * GRAVITY);

/* ---------------- Moments ---------------- */

export type MomentsResult = { anticlockwise: number; clockwise: number; state: "balanced" | "tips left" | "tips right" };

/** Principle of moments on a metre rule pivoted at its centre. Moments in N cm. */
export function moments(leftForce: number, leftDistance: number, rightForce: number, rightDistance: number): MomentsResult {
  const anticlockwise = round(leftForce * leftDistance);
  const clockwise = round(rightForce * rightDistance);
  const state = Math.abs(anticlockwise - clockwise) < 1e-9 ? "balanced" : anticlockwise > clockwise ? "tips left" : "tips right";
  return { anticlockwise, clockwise, state };
}

/* ---------------- Radioactive decay ---------------- */

/** Mass left after time t: m = m0 × (1/2)^(t / T). */
export const massRemaining = (initialMass: number, halfLife: number, t: number): number =>
  round(initialMass * Math.pow(0.5, t / halfLife));

/* ---------------- Enzymes ---------------- */

/**
 * Enzyme activity as a percentage of the maximum (simple classroom model).
 * Temperature: rises to the optimum, then falls steeply as the enzyme denatures.
 * pH: falls off evenly on either side of the optimum.
 */
export function enzymeActivity(variable: "temperature" | "pH", value: number, optimum: number): number {
  const d = value - optimum;
  const width = variable === "pH" ? 2 : d <= 0 ? 22 : 10;
  return Math.round(100 * Math.exp(-((d / width) ** 2)));
}

export const isDenatured = (variable: "temperature" | "pH", value: number, optimum: number): boolean =>
  variable === "temperature" ? value >= optimum + 20 : Math.abs(value - optimum) >= 4;

/* ---------------- Floating and sinking ---------------- */

export type Liquid = "water" | "saltWater" | "oil";
/** Liquid densities in g/cm³. */
export const LIQUID_DENSITY: Record<Liquid, number> = { water: 1, saltWater: 1.2, oil: 0.9 };
export const LIQUID_NAME: Record<Liquid, string> = { water: "Water", saltWater: "Salty water", oil: "Cooking oil" };

/** An object floats when it is less dense than the liquid. */
export const floatsIn = (density: number, liquid: Liquid): boolean => density < LIQUID_DENSITY[liquid];

/* ---------------- Shadows ---------------- */

export const SHADOW_OBJECT_CM = 5;
export const SHADOW_SCREEN_CM = 60;

/** Shadow height on a screen 60 cm from a small torch, for a 5 cm object `distance` cm from the torch. */
export const shadowHeight = (distance: number): number => round((SHADOW_OBJECT_CM * SHADOW_SCREEN_CM) / distance);

/* ---------------- Heating ice ---------------- */

export type HeatingPoint = { temperature: number; state: "solid (ice)" | "melting" | "liquid (water)" | "boiling" };

/**
 * Heating curve of ice from -10 °C (classroom model, minutes of steady heating):
 * 0-2 ice warms to 0 °C, 2-6 melting at 0 °C, 6-14 water warms to 100 °C, after 14 boiling at 100 °C.
 */
export function heatingCurve(minute: number): HeatingPoint {
  if (minute < 2) return { temperature: round(-10 + 5 * minute), state: "solid (ice)" };
  if (minute <= 6) return { temperature: 0, state: "melting" };
  if (minute < 14) return { temperature: round(12.5 * (minute - 6)), state: "liquid (water)" };
  return { temperature: 100, state: "boiling" };
}

/* ---------------- Slopes ---------------- */

/** Effort needed to push a load up a smooth slope: effort × length = load × height. */
export const slopeEffort = (load: number, height: number, length: number): number => round((load * height) / length);

/* ---------------- Osmosis ---------------- */

/** Net water movement across a partially permeable membrane, towards the more concentrated solution. */
export function osmosisFlow(inside: number, outside: number): "into the tubing" | "out of the tubing" | "no net movement" {
  if (Math.abs(inside - outside) < 1e-9) return "no net movement";
  return inside > outside ? "into the tubing" : "out of the tubing";
}
