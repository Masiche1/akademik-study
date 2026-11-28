import { useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { ELEMENTS, electronShells, ionCharge } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider } from "./sim-controls.tsx";

type Props = { protons: number; neutrons: number; electrons?: number; hideResult?: boolean; interactive: boolean };

const SIZE = 300;
const C = SIZE / 2;

function AtomDiagram({ protons, neutrons, electrons }: { protons: number; neutrons: number; electrons: number }) {
  const shells = electronShells(electrons);
  return (
    <SvgFrame width={SIZE} height={SIZE} label="Bohr model of an atom" maxWidth={320}>
      {shells.map((n, si) => {
        const r = 46 + si * 27;
        return (
          <g key={si}>
            <circle cx={C} cy={C} r={r} fill="none" strokeWidth={1.2} className="stroke-muted-foreground" />
            {Array.from({ length: n }).map((_, ei) => {
              const a = (ei / n) * 2 * Math.PI - Math.PI / 2;
              return (
                <g key={ei}>
                  <circle cx={C + r * Math.cos(a)} cy={C + r * Math.sin(a)} r={5.5} className="fill-chart-4" />
                  <text x={C + r * Math.cos(a)} y={C + r * Math.sin(a)} textAnchor="middle" dominantBaseline="central" fontSize={8} className="fill-white font-bold">−</text>
                </g>
              );
            })}
          </g>
        );
      })}
      <circle cx={C} cy={C} r={30} className="fill-chart-3/15 stroke-chart-3" strokeWidth={1.5} />
      <SvgText x={C} y={C - 7} size={12} bold>{`${protons}p`}</SvgText>
      <SvgText x={C} y={C + 9} size={12} bold>{`${neutrons}n`}</SvgText>
    </SvgFrame>
  );
}

/** Build atoms 1 to 20: protons, neutrons and electrons with the shell arrangement. */
export default function AtomSim(props: Props) {
  const [p, setP] = useState(props.protons);
  const [n, setN] = useState(props.neutrons);
  const [e, setE] = useState(props.electrons ?? props.protons);
  const el = ELEMENTS[p - 1];

  const setProtons = (v: number) => {
    // Keep a neutral atom while building, with a typical neutron count
    setP(v);
    setE(v);
    setN(v === 1 ? 0 : v);
  };

  return (
    <div className="space-y-3">
      <AtomDiagram protons={p} neutrons={n} electrons={e} />
      {!props.hideResult && el && (
        <SimReadout
          items={[
            { label: "Element", value: `${el.name} (${el.symbol})` },
            { label: "Atomic number Z", value: p },
            { label: "Mass number A", value: p + n },
            { label: "Electron arrangement", value: electronShells(e).join(", ") || "none" },
            { label: "Charge", value: ionCharge(p, e) },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimSlider label="Protons" value={p} min={1} max={20} onChange={setProtons} />
          <SimSlider label="Neutrons" value={n} min={0} max={24} onChange={setN} />
          <SimSlider label="Electrons" value={e} min={0} max={Math.min(20, p + 3)} onChange={setE} />
        </SimControls>
      )}
    </div>
  );
}
