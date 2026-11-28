import type {
  Diagram,
  FlowChartDiagram,
  FlowIcon,
  FoodWebDiagram,
  Simulation,
  TableDiagram,
} from "../../schema/diagram.ts";

export { makeConcept, s } from "../visual/_helpers.ts";
export { vq } from "../visual/_helpers.ts";

/** CDN photos and illustrations used by the science lessons. */
export const IMG = {
  flower: "https://hercules-cdn.com/file_AD1veppmGytbf0oxCf4S5yXb",
  digestive: "https://hercules-cdn.com/file_DwnotfivVTl3wUPCxatskWA7",
  kettleScale: "https://hercules-cdn.com/file_ek2bZETk64sYfEyw8nO80k1l",
  metals: "https://hercules-cdn.com/file_mEqLbwfHyVP3VPlUKiR1kvDk",
  savanna: "https://hercules-cdn.com/file_v3a1FI5ba7NFuQwN96fqDJny",
  mirrors: "https://hercules-cdn.com/file_aM2Ub4BVXtvLg706Czdk0OAm",
  labApparatus: "https://hercules-cdn.com/file_Jgv8Ec6lAV9cYM2xsn8UuYyQ",
  labSafety: "https://hercules-cdn.com/file_awbWWMub646OMuuhblW0oiL4",
  magnets: "https://hercules-cdn.com/file_0yhhWq9eieTHNjDblaguJW5R",
  indicators: "https://hercules-cdn.com/file_2whVYevEpqpnASiJ45At2Fd0",
  excretory: "https://hercules-cdn.com/file_RsQlzwLOtR61VVku894uI8S1",
  cells: "https://hercules-cdn.com/file_NT5utZ0lkn13NRdxm320k77c",
  fireSafety: "https://hercules-cdn.com/file_TsfGXO1Qw5DD4xmj6cYJc3cW",
  energySources: "https://hercules-cdn.com/file_auojjiZZM9mn28axsX2PFzb0",
  waterCycle: "https://hercules-cdn.com/file_EF0wJdkLLiPkDRHxztqgUZhU",
  carbonCycle: "https://hercules-cdn.com/file_OZeeTF7BvLx2IpmavIXP3qoW",
  nitrogenCycle: "https://hercules-cdn.com/file_CzlBPwqvx7nqECJMiHBQzuMo",
  heart: "https://hercules-cdn.com/file_50ErAKtSUX1uJ0WgzIDdmfeH",
  leafSection: "https://hercules-cdn.com/file_OBhLTxAeM6LH5y0qlhc8LLRW",
  greenhouse: "https://hercules-cdn.com/file_z6XdpUNP1caNAuxwMN4lSK0v",
  solarSystem: "https://hercules-cdn.com/file_oBTRZYXXcz2MCIWBTBhulB4a",
  machines: "https://hercules-cdn.com/file_MtcxMdVFTJ70O5KSZQB8DRqH",
  lungs: "https://hercules-cdn.com/file_q7OCA3MAarNrjz0jXySA7DKV",
  plantParts: "https://hercules-cdn.com/file_PGkeoPKpUl2DXdCTLykp8v9U",
  invertebrates: "https://hercules-cdn.com/file_LS03PtkWYNb8auUSTi0PhYqf",
  fungi: "https://hercules-cdn.com/file_F93WSw2H9j9QEmR6XqeYe1Fh",
  solidWaste: "https://hercules-cdn.com/file_wqnlOB6p1bV41yDo94FWCo0p",
  waterConservation: "https://hercules-cdn.com/file_W8nn110pBIDAszxv8QFzWNRN",
  levers: "https://hercules-cdn.com/file_QddlPO98nFQt6lBYmP7yE3EF",
  breathingSystem: "https://hercules-cdn.com/file_5FT0oaheDZ9PzWGVdrrAd146",
  heatTransfer: "https://hercules-cdn.com/file_zGaOAn1O27FBwiZwkdDpXI00",
  digestiveSimple: "https://hercules-cdn.com/file_VJ1dOUjdBlp1pR6nYh3O2r40",
  sound: "https://hercules-cdn.com/file_uGvF7nKdYGa5ckj01zYWNSHv",
} as const;

export const img = (url: string, alt: string, caption?: string): Diagram => ({
  type: "image",
  url,
  alt,
  ...(caption ? { caption } : {}),
});

/** Interactive simulation. Pass interactive=false to freeze it for a question. */
export const sim = (
  s: Simulation,
  opts: { caption?: string; interactive?: boolean } = {},
): Diagram => ({
  type: "simulation",
  sim: s,
  ...(opts.caption ? { caption: opts.caption } : {}),
  ...(opts.interactive === false ? { interactive: false } : {}),
});

export const table = (
  headers: string[],
  rows: string[][],
  title?: string,
  caption?: string,
): TableDiagram => ({
  type: "table",
  headers,
  rows,
  ...(title ? { title } : {}),
  ...(caption ? { caption } : {}),
});

/**
 * Process flow chart (numbered timeline). Steps are [label, detailed explanation, icon?]. Use "?" as a
 * label for a missing step in a question. Prefer `ring` for simple cycles and `net` for cycles with
 * stores and named processes (carbon, nitrogen, water cycles), input-output processes and decision trees.
 */
export const flow = (
  title: string,
  steps: FlowStep[],
  opts: { caption?: string; cycle?: boolean; image?: FlowImage } = {},
): FlowChartDiagram => ({
  type: "flowChart",
  title,
  steps: toSteps(steps),
  ...(opts.cycle ? { layout: "cycle" as const } : {}),
  ...(opts.caption ? { caption: opts.caption } : {}),
  ...(opts.image ? { image: opts.image } : {}),
});

type FlowStep = [string, string?, FlowIcon?];
type FlowImage = { url: string; alt: string };
const toSteps = (steps: FlowStep[]) =>
  steps.map(([label, detail, icon]) => ({
    label,
    ...(detail ? { detail } : {}),
    ...(icon ? { icon } : {}),
  }));

/** Simple cycle drawn as a ring of stages with arrows; `centre` is written in the middle. */
export const ring = (
  title: string,
  steps: FlowStep[],
  opts: { caption?: string; centre?: string; image?: FlowImage } = {},
): FlowChartDiagram => ({
  type: "flowChart",
  layout: "cycle",
  title,
  steps: toSteps(steps),
  ...(opts.caption ? { caption: opts.caption } : {}),
  ...(opts.centre ? { centre: opts.centre } : {}),
  ...(opts.image ? { image: opts.image } : {}),
});

type NetNode = [
  id: string,
  label: string,
  x: number,
  y: number,
  icon?: FlowIcon,
  shape?: "store" | "process" | "decision" | "result",
];
type NetEdge = [
  from: string,
  to: string,
  label?: string,
  opts?: { bend?: number; dashed?: boolean },
];

/**
 * Network flow chart. Nodes are [id, label, x, y, icon?, shape?] with x, y from 0 (left/top) to 1;
 * edges are [from, to, label?, { bend?, dashed? }]. `steps` are the numbered explanations below.
 */
export const net = (
  title: string,
  nodes: NetNode[],
  edges: NetEdge[],
  steps: FlowStep[],
  opts: { caption?: string; image?: FlowImage; aspect?: number } = {},
): FlowChartDiagram => ({
  type: "flowChart",
  layout: "network",
  title,
  nodes: nodes.map(([id, label, x, y, icon, shape]) => ({
    id,
    label,
    x,
    y,
    ...(icon ? { icon } : {}),
    ...(shape ? { shape } : {}),
  })),
  edges: edges.map(([from, to, label, o]) => ({
    from,
    to,
    ...(label ? { label } : {}),
    ...(o?.bend ? { bend: o.bend } : {}),
    ...(o?.dashed ? { dashed: true } : {}),
  })),
  steps: toSteps(steps),
  ...(opts.caption ? { caption: opts.caption } : {}),
  ...(opts.image ? { image: opts.image } : {}),
  ...(opts.aspect ? { aspect: opts.aspect } : {}),
});

/** Food web: organisms as [id, name, level, x, icon?]; links as "from>to" (food > feeder). */
export const foodWeb = (
  organisms: [string, string, number, number, FlowIcon?][],
  links: string[],
  caption?: string,
): FoodWebDiagram => ({
  type: "foodWeb",
  organisms: organisms.map(([id, name, level, x, icon]) => ({
    id,
    name,
    level,
    x,
    ...(icon ? { icon } : {}),
  })),
  links: links.map((l) => {
    const [from, to] = l.split(">");
    return { from, to };
  }),
  ...(caption ? { caption } : {}),
});
