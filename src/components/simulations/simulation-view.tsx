import type { SimulationDiagram } from "@/convex/schema/diagram.ts";
import AtomSim from "./atom-sim.tsx";
import CircuitSim from "./circuit-sim.tsx";
import EnzymeSim from "./enzyme-sim.tsx";
import FloatSinkSim from "./float-sink-sim.tsx";
import HalfLifeSim from "./half-life-sim.tsx";
import HeatingIceSim from "./heating-ice-sim.tsx";
import IndicatorSim from "./indicator-sim.tsx";
import LatherSim from "./lather-sim.tsx";
import MirrorSim from "./mirror-sim.tsx";
import MomentsSim from "./moments-sim.tsx";
import OsmosisSim from "./osmosis-sim.tsx";
import PhotosynthesisSim from "./photosynthesis-sim.tsx";
import PressureSim from "./pressure-sim.tsx";
import ShadowSim from "./shadow-sim.tsx";
import SlopeSim from "./slope-sim.tsx";
import TenseSim from "./tense-sim.tsx";
import NgeliSim from "./ngeli-sim.tsx";
import MnyambulikoSim from "./mnyambuliko-sim.tsx";
import SentenceBuilderSim from "./sentence-builder-sim.tsx";
import WaveSim from "./wave-sim.tsx";
import { SimBadge } from "./sim-controls.tsx";

function SimBody({ sim, interactive }: { sim: SimulationDiagram["sim"]; interactive: boolean }) {
  switch (sim.kind) {
    case "curvedMirror":
      return <MirrorSim {...sim} interactive={interactive} />;
    case "wave":
      return <WaveSim {...sim} interactive={interactive} />;
    case "atom":
      return <AtomSim {...sim} interactive={interactive} />;
    case "photosynthesis":
      return <PhotosynthesisSim {...sim} interactive={interactive} />;
    case "latherTest":
      return <LatherSim {...sim} interactive={interactive} />;
    case "circuit":
      return <CircuitSim {...sim} interactive={interactive} />;
    case "indicator":
      return <IndicatorSim {...sim} interactive={interactive} />;
    case "pressure":
      return <PressureSim {...sim} interactive={interactive} />;
    case "moments":
      return <MomentsSim {...sim} interactive={interactive} />;
    case "halfLife":
      return <HalfLifeSim {...sim} interactive={interactive} />;
    case "enzyme":
      return <EnzymeSim {...sim} interactive={interactive} />;
    case "osmosis":
      return <OsmosisSim {...sim} interactive={interactive} />;
    case "floatSink":
      return <FloatSinkSim {...sim} interactive={interactive} />;
    case "shadow":
      return <ShadowSim {...sim} interactive={interactive} />;
    case "heatingIce":
      return <HeatingIceSim {...sim} interactive={interactive} />;
    case "slope":
      return <SlopeSim {...sim} interactive={interactive} />;
    case "tense":
      return <TenseSim {...sim} interactive={interactive} />;
    case "ngeli":
      return <NgeliSim {...sim} interactive={interactive} />;
    case "mnyambuliko":
      return <MnyambulikoSim {...sim} interactive={interactive} />;
    case "sentenceBuilder":
      return <SentenceBuilderSim {...sim} interactive={interactive} />;
  }
}

/** Picks the simulation for a diagram spec. Questions freeze it with interactive: false. */
export default function SimulationView({ diagram }: { diagram: SimulationDiagram }) {
  const interactive = diagram.interactive !== false;
  return (
    <div className="space-y-2">
      {interactive && (
        <div className="flex justify-end">
          <SimBadge />
        </div>
      )}
      <SimBody sim={diagram.sim} interactive={interactive} />
    </div>
  );
}
