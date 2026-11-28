import type { ReactNode } from "react";

type Props = {
  width: number;
  height: number;
  label: string;
  children: ReactNode;
  maxWidth?: number;
};

/** Responsive SVG canvas: scales to its container, capped at `maxWidth` px. */
export default function SvgFrame({ width, height, label, children, maxWidth = 420 }: Props) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="mx-auto block h-auto w-full"
      style={{ maxWidth: Math.min(maxWidth, width * 1.4) }}
    >
      {children}
    </svg>
  );
}
