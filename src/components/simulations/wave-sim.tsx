import { useEffect, useState } from "react";
import SvgFrame from "@/components/diagram/svg-frame.tsx";
import SvgText from "@/components/diagram/svg-text.tsx";
import { fmt } from "@/components/diagram/svg-utils.ts";
import { waveSpeed } from "@/lib/science.ts";
import { SimControls, SimReadout, SimSlider, SimToggle } from "./sim-controls.tsx";

type WaveKind = "transverse" | "longitudinal";
type Props = { wave: WaveKind; amplitude: number; wavelength: number; frequency: number; hideResult?: boolean; interactive: boolean };

const W = 540;
const H = 200;
const CM = 20; // px per cm on the grid
const MID = 100;
const KINDS = [
  { value: "transverse", label: "Transverse" },
  { value: "longitudinal", label: "Longitudinal" },
] as const;

/** Time in seconds since mount, advanced by animation frames (slowed so motion is visible). */
function useClock(running: boolean): number {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      setT((x) => x + ((now - last) / 1000) * 0.25);
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  return t;
}

function Grid() {
  const cols = Math.floor(W / CM);
  const rows = Math.floor(H / CM);
  return (
    <g className="stroke-border">
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <line key={`v${i}`} x1={i * CM} y1={0} x2={i * CM} y2={H} strokeWidth={0.7} />
      ))}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={i * CM} x2={W} y2={i * CM} strokeWidth={0.7} />
      ))}
    </g>
  );
}

function WaveDiagram({ wave, amplitude, wavelength, frequency, t, hideResult }: Omit<Props, "interactive"> & { t: number }) {
  const k = (2 * Math.PI) / (wavelength * CM);
  const phase = 2 * Math.PI * frequency * t;
  const A = amplitude * CM;

  if (wave === "longitudinal") {
    // Particles oscillate along the direction of travel
    const xs = Array.from({ length: 70 }, (_, i) => i * (W / 70));
    return (
      <SvgFrame width={W} height={H} label="Longitudinal wave: compressions and rarefactions" maxWidth={620}>
        <Grid />
        {[60, 85, 110, 135].map((y) =>
          xs.map((x0, i) => {
            const x = x0 + Math.min(A, 9) * Math.sin(k * x0 - phase);
            return <line key={`${y}-${i}`} x1={x} y1={y - 10} x2={x} y2={y + 10} strokeWidth={2} className="stroke-primary" />;
          }),
        )}
        {!hideResult && (
          <>
            <SvgText x={W / 2} y={22} size={11} className="fill-muted-foreground">
              Lines close together = compression; spread out = rarefaction
            </SvgText>
            <line x1={10} y1={175} x2={10 + wavelength * CM} y2={175} strokeWidth={1.5} className="stroke-chart-3" />
            <SvgText x={10 + (wavelength * CM) / 2} y={186} size={11}>{`λ = ${wavelength} cm`}</SvgText>
          </>
        )}
      </SvgFrame>
    );
  }

  const pts = Array.from({ length: 181 }, (_, i) => {
    const x = (i / 180) * W;
    return `${x},${MID - A * Math.sin(k * x - phase)}`;
  });
  return (
    <SvgFrame width={W} height={H} label="Transverse wave on a centimetre grid" maxWidth={620}>
      <Grid />
      <line x1={0} y1={MID} x2={W} y2={MID} strokeWidth={1} strokeDasharray="4 3" className="stroke-muted-foreground" />
      <polyline points={pts.join(" ")} fill="none" strokeWidth={3} className="stroke-primary" />
      {!hideResult && (
        <>
          <line x1={CM} y1={MID} x2={CM} y2={MID - A} strokeWidth={1.5} className="stroke-chart-3" />
          <SvgText x={CM + 6} y={MID - A / 2} size={11} anchor="start">{`a = ${amplitude} cm`}</SvgText>
          <line x1={0} y1={H - 12} x2={wavelength * CM} y2={H - 12} strokeWidth={1.5} className="stroke-chart-3" />
          <SvgText x={(wavelength * CM) / 2} y={H - 24} size={11}>{`λ = ${wavelength} cm`}</SvgText>
        </>
      )}
      <SvgText x={W - 6} y={12} size={10} anchor="end" className="fill-muted-foreground">1 square = 1 cm</SvgText>
    </SvgFrame>
  );
}

/** Animated wave with sliders for amplitude, wavelength and frequency. */
export default function WaveSim(props: Props) {
  const [wave, setWave] = useState(props.wave);
  const [a, setA] = useState(props.amplitude);
  const [l, setL] = useState(props.wavelength);
  const [f, setF] = useState(props.frequency);
  const t = useClock(props.interactive);
  const v = waveSpeed(f, l);

  return (
    <div className="space-y-3">
      <WaveDiagram wave={wave} amplitude={a} wavelength={l} frequency={f} t={t} hideResult={props.hideResult} />
      {!props.hideResult && (
        <SimReadout
          items={[
            { label: "Frequency f", value: `${f} Hz` },
            { label: "Period T = 1/f", value: `${fmt(1 / f)} s` },
            { label: "Speed v = fλ", value: `${fmt(v)} cm/s (${fmt(v / 100)} m/s)` },
          ]}
        />
      )}
      {props.interactive && (
        <SimControls>
          <SimToggle options={KINDS} value={wave} onChange={setWave} />
          <SimSlider label="Amplitude" value={a} min={1} max={4} unit="cm" onChange={setA} />
          <SimSlider label="Wavelength" value={l} min={2} max={12} unit="cm" onChange={setL} />
          <SimSlider label="Frequency" value={f} min={0.5} max={10} step={0.5} unit="Hz" onChange={setF} />
        </SimControls>
      )}
    </div>
  );
}
