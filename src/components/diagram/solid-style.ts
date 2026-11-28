/** Shared styling for the 3D solid drawings. */
export const EDGE = "stroke-foreground";
export const FACE = "fill-primary/10";
export const TOP = "fill-primary/20";
/** The inside of an open container, seen through the opening. */
export const INSIDE = "fill-muted-foreground/25";

export type P = [number, number];
export const pts = (list: P[]) => list.map((p) => p.join(",")).join(" ");
