import { EDGE, type P } from "./solid-style.ts";

export function Line({ a, b, hidden }: { a: P; b: P; hidden?: boolean }) {
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      className={EDGE}
      strokeWidth={hidden ? 1.2 : 2}
      strokeDasharray={hidden ? "5 4" : undefined}
      strokeLinecap="round"
    />
  );
}

/** Ellipse drawn as a solid front half and a dashed (hidden) back half. */
export function Rim({ cx, cy, rx, ry, backHidden = true }: { cx: number; cy: number; rx: number; ry: number; backHidden?: boolean }) {
  return (
    <>
      <path
        d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`}
        fill="none"
        className={EDGE}
        strokeWidth={backHidden ? 1.2 : 2}
        strokeDasharray={backHidden ? "5 4" : undefined}
      />
      <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`} fill="none" className={EDGE} strokeWidth={2} />
    </>
  );
}
