import type { ReactNode } from "react";
import { cn } from "@/lib/utils.ts";

type Props = {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  className?: string;
  bold?: boolean;
};

/** Theme-aware SVG label with a background halo so it stays readable over lines. */
export default function SvgText({ x, y, children, anchor = "middle", size = 13, className, bold }: Props) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fontWeight={bold ? 600 : 500}
      paintOrder="stroke"
      strokeWidth={4}
      strokeLinejoin="round"
      className={cn("fill-foreground stroke-card font-sans", className)}
    >
      {children}
    </text>
  );
}
