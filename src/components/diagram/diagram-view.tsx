import type { Diagram } from "@/convex/schema/diagram.ts";
import { cn } from "@/lib/utils.ts";
import GeometryView from "./geometry-view.tsx";
import GraphView from "./graph-view.tsx";
import { BarChartView, HistogramView, LineGraphView, PieChartView } from "./chart-views.tsx";
import WireframeView from "./wireframe-view.tsx";
import { BlocksView, SolidView } from "./solid-views.tsx";
import { ClockView, NumberLineView, SquareGridView } from "./misc-views.tsx";
import { ImageView, PriceTagsView, ReceiptView } from "./money-views.tsx";
import { FoodWebView, TableView } from "./science-views.tsx";
import SimulationView from "@/components/simulations/simulation-view.tsx";
import FlowChartView from "./flow-chart-view.tsx";
import PassageView from "./passage-view.tsx";

function DiagramBody({ diagram }: { diagram: Diagram }) {
  switch (diagram.type) {
    case "flowChart":
      return <FlowChartView diagram={diagram} />;
    case "simulation":
      return <SimulationView diagram={diagram} />;
    case "foodWeb":
      return <FoodWebView diagram={diagram} />;
    case "table":
      return <TableView diagram={diagram} />;
    case "geometry":
      return <GeometryView diagram={diagram} />;
    case "graph":
      return <GraphView diagram={diagram} />;
    case "solid":
      return <SolidView diagram={diagram} />;
    case "wireframe":
      return <WireframeView diagram={diagram} />;
    case "blocks":
      return <BlocksView diagram={diagram} />;
    case "squareGrid":
      return <SquareGridView diagram={diagram} />;
    case "barChart":
      return <BarChartView diagram={diagram} />;
    case "lineGraph":
      return <LineGraphView diagram={diagram} />;
    case "pieChart":
      return <PieChartView diagram={diagram} />;
    case "histogram":
      return <HistogramView diagram={diagram} />;
    case "numberLine":
      return <NumberLineView diagram={diagram} />;
    case "clock":
      return <ClockView diagram={diagram} />;
    case "receipt":
      return <ReceiptView diagram={diagram} />;
    case "priceTags":
      return <PriceTagsView diagram={diagram} />;
    case "image":
      return <ImageView diagram={diagram} />;
    case "passage":
      return <PassageView diagram={diagram} />;
  }
}

type Props = { diagram: Diagram; className?: string };

/** Renders any curated diagram spec as a theme-aware SVG figure. */
export default function DiagramView({ diagram, className }: Props) {
  return (
    <figure className={cn("rounded-xl border bg-card p-3 sm:p-4", className)}>
      <DiagramBody diagram={diagram} />
      {diagram.caption && (
        <figcaption className="pt-2 text-center text-xs text-muted-foreground">{diagram.caption}</figcaption>
      )}
    </figure>
  );
}
