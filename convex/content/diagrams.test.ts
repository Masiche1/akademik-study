import { describe, expect, it } from "vitest";
import type { Diagram } from "../schema/diagram.ts";
import { ALL_GRADES } from "./all.ts";

type Located = { where: string; d: Diagram };

function collect(): Located[] {
  const out: Located[] = [];
  for (const g of ALL_GRADES)
    for (const s of g.strands)
      for (const sub of s.subStrands)
        for (const c of sub.concepts) {
          const at = `G${g.grade} ${c.slug}`;
          c.lesson.diagrams?.forEach((d) =>
            out.push({ where: `${at} lesson`, d }),
          );
          c.lesson.constructions?.forEach((con) =>
            con.steps.forEach((st, i) =>
              out.push({
                where: `${at} ${con.title} step ${i + 1}`,
                d: st.diagram,
              }),
            ),
          );
          if (c.lesson.workedExample.diagram)
            out.push({
              where: `${at} worked`,
              d: c.lesson.workedExample.diagram,
            });
          for (const q of c.questions) {
            if (q.diagram) out.push({ where: q.key, d: q.diagram });
            if (q.markscheme.diagram)
              out.push({ where: `${q.key} solution`, d: q.markscheme.diagram });
          }
        }
  return out;
}

const range = (r: number[]) => r.length === 2 && r[0] < r[1];

/** Returns a problem description, or null when the diagram is valid. */
function problem(d: Diagram): string | null {
  switch (d.type) {
    case "geometry": {
      const ids = new Set(d.points.map((p) => p.id));
      if (ids.size !== d.points.length) return "duplicate point ids";
      const refs = [
        ...(d.polygons ?? []).flatMap((x) => x.points),
        ...(d.segments ?? []).flatMap((x) => [x.from, x.to]),
        ...(d.angles ?? []).flatMap((x) => [x.vertex, x.from, x.to]),
        ...(d.circles ?? []).map((x) => x.center),
        ...(d.sectors ?? []).flatMap((x) => [x.center, x.from, x.to]),
        ...(d.arcs ?? []).map((x) => x.center),
        ...(d.regions ?? []).flatMap((x) =>
          x.kind === "polygon"
            ? x.points
            : x.kind === "circle"
              ? [x.center]
              : [x.center, x.from, x.to],
        ),
      ];
      const missing = refs.filter((r) => !ids.has(r));
      if (missing.length) return `unknown points ${missing.join(",")}`;
      const nums = [
        ...d.points.flatMap((p) => [p.x, p.y]),
        ...(d.arcs ?? []).flatMap((a) => [a.radius, a.from, a.to]),
      ];
      return nums.every(Number.isFinite) ? null : "non-finite coordinate";
    }
    case "graph":
      if (!range(d.xRange) || !range(d.yRange)) return "bad range";
      if (
        [
          ...(d.lines ?? []).flatMap((l) => [l.from, l.to]),
          ...(d.polygons ?? []).flatMap((x) => x.points),
        ].some((pt) => pt.length !== 2)
      )
        return "coordinate must be [x, y]";
      return null;
    case "barChart":
    case "lineGraph":
      return d.categories.length === d.values.length &&
        d.values.every((v) => v >= 0)
        ? null
        : "categories/values mismatch";
    case "pieChart":
      return d.slices.length > 0 && d.slices.every((x) => x.value > 0)
        ? null
        : "bad slices";
    case "histogram":
      return d.classes.length > 0 &&
        d.classes.every((c) => c.from < c.to && c.frequency >= 0)
        ? null
        : "bad classes";
    case "squareGrid":
      return d.shaded.every(
        (r) =>
          r.row >= 0 &&
          r.col >= 0 &&
          r.row + r.h <= d.rows &&
          r.col + r.w <= d.cols,
      )
        ? null
        : "shaded area outside grid";
    case "blocks":
      return d.heights.flat().every((h) => Number.isInteger(h) && h >= 0)
        ? null
        : "bad heights";
    case "numberLine":
      return d.min < d.max && d.step > 0 ? null : "bad number line";
    case "clock":
      return d.hours >= 0 && d.hours < 24 && d.minutes >= 0 && d.minutes < 60
        ? null
        : "bad time";
    case "solid":
      return null;
    case "receipt":
      return d.items.length > 0 ? null : "empty receipt";
    case "priceTags":
      return d.tags.length > 0 ? null : "no tags";
    case "image":
      return d.url.startsWith("https://hercules-cdn.com/") && d.alt
        ? null
        : "image must be a Hercules CDN URL with alt text";
    case "passage":
      return d.lines.some((l) => l.trim()) && d.lines.join(" ").length <= 3000
        ? null
        : "passage needs text (up to 3000 characters)";
    case "table":
      return d.headers.length > 0 &&
        d.rows.length > 0 &&
        d.rows.every((r) => r.length === d.headers.length)
        ? null
        : "table rows must match headers";
    case "foodWeb": {
      const ids = new Set(d.organisms.map((o) => o.id));
      if (ids.size !== d.organisms.length) return "duplicate organism ids";
      const missing = d.links
        .flatMap((l) => [l.from, l.to])
        .filter((id) => !ids.has(id));
      if (missing.length) return `unknown organisms ${missing.join(",")}`;
      return d.organisms.every(
        (o) =>
          o.x >= 0 && o.x <= 1 && Number.isInteger(o.level) && o.level >= 0,
      )
        ? null
        : "bad organism position";
    }
    case "simulation": {
      const sm = d.sim;
      switch (sm.kind) {
        case "curvedMirror":
          return sm.focalLength > 0 &&
            sm.objectDistance > 0 &&
            sm.objectDistance !== sm.focalLength
            ? null
            : "bad mirror set-up";
        case "wave":
          return sm.amplitude > 0 && sm.wavelength > 0 && sm.frequency > 0
            ? null
            : "bad wave";
        case "atom":
          return Number.isInteger(sm.protons) &&
            sm.protons >= 1 &&
            sm.protons <= 20 &&
            sm.neutrons >= 0
            ? null
            : "atom must have 1 to 20 protons";
        case "photosynthesis":
          return sm.lampDistance >= 5 && sm.lampDistance <= 60
            ? null
            : "lamp distance out of range";
        case "latherTest":
          return sm.samples.length > 0 ? null : "no samples";
        case "circuit":
          return Number.isInteger(sm.cells) &&
            sm.cells >= 1 &&
            sm.cells <= 4 &&
            Number.isInteger(sm.bulbs) &&
            sm.bulbs >= 1 &&
            sm.bulbs <= 3
            ? null
            : "circuit needs 1-4 cells and 1-3 bulbs";
        case "indicator":
          return sm.substances.length > 0 &&
            sm.substances.every((x) => x.pH >= 0 && x.pH <= 14)
            ? null
            : "pH must be 0 to 14";
        case "pressure":
          return sm.mode === "solid"
            ? (sm.force ?? 1) > 0 && (sm.area ?? 1) > 0
              ? null
              : "bad force or area"
            : (sm.depth ?? 1) > 0 && (sm.density ?? 1) > 0
              ? null
              : "bad depth or density";
        case "moments":
          return [sm.leftForce, sm.rightForce].every(
            (f) => f >= 1 && f <= 20,
          ) &&
            [sm.leftDistance, sm.rightDistance].every((x) => x >= 5 && x <= 50)
            ? null
            : "moments needs forces 1-20 N and distances 5-50 cm";
        case "halfLife":
          return sm.halfLife > 0 &&
            sm.initialMass > 0 &&
            (sm.elapsed ?? 0) >= 0 &&
            (sm.elapsed ?? 0) <= sm.halfLife * 5
            ? null
            : "bad half-life set-up";
        case "enzyme":
          return sm.variable === "temperature"
            ? sm.value >= 0 && sm.value <= 70
              ? null
              : "temperature 0-70"
            : sm.value >= 1 && sm.value <= 13
              ? null
              : "pH 1-13";
        case "osmosis":
          return sm.inside >= 0 &&
            sm.inside <= 20 &&
            sm.outside >= 0 &&
            sm.outside <= 20
            ? null
            : "concentrations 0-20 %";
        case "floatSink":
          return sm.objects.length >= 1 &&
            sm.objects.length <= 5 &&
            sm.objects.every(
              (o) => o.density > 0 && o.density <= 12 && o.name.length <= 14,
            )
            ? null
            : "floatSink needs 1-5 objects with short names and densities 0-12";
        case "shadow":
          return sm.distance >= 10 && sm.distance <= 50
            ? null
            : "shadow distance 10-50 cm";
        case "heatingIce":
          return sm.minute >= 0 && sm.minute <= 18
            ? null
            : "heatingIce minute 0-18";
        case "slope":
          return sm.load > 0 &&
            sm.height >= 0.5 &&
            sm.height <= 5 &&
            sm.length >= sm.height + 0.5 &&
            sm.length <= 10
            ? null
            : "slope needs height 0.5-5 m and length up to 10 m, longer than the height";
        case "tense":
          return sm.subject.trim() &&
            sm.verb.base &&
            sm.verb.past &&
            sm.verb.participle
            ? null
            : "tense needs a subject and all three verb forms";
        case "ngeli":
          return null;
        case "mnyambuliko":
          return /^[a-z]*[aeiou][a-z]*[^aeiou]a$/.test(sm.verb)
            ? null
            : "mnyambuliko needs a regular verb ending in consonant + a";
        case "sentenceBuilder":
          return sm.words.length >= 3 &&
            sm.words.length <= 14 &&
            sm.words.every((w) => w.trim() && w.length <= 24)
            ? null
            : "sentenceBuilder needs 3-14 words";
      }
      return null;
    }
    case "flowChart": {
      if (!d.steps.every((s) => s.label.trim().length > 0))
        return "empty step label";
      if (d.image && !d.image.url.startsWith("https://hercules-cdn.com/"))
        return "flow chart image must be on the Hercules CDN";
      if (d.layout === "network") {
        const nodes = d.nodes ?? [];
        const ids = new Set(nodes.map((n) => n.id));
        if (nodes.length < 2 || ids.size !== nodes.length)
          return "network needs 2+ unique nodes";
        if (!nodes.every((n) => n.x >= 0 && n.x <= 1 && n.y >= 0 && n.y <= 1))
          return "node outside 0..1";
        const missing = (d.edges ?? [])
          .flatMap((e) => [e.from, e.to])
          .filter((id) => !ids.has(id));
        return missing.length
          ? `unknown nodes ${missing.join(",")}`
          : (d.edges ?? []).length
            ? null
            : "network has no arrows";
      }
      if (d.layout === "cycle")
        return d.steps.length >= 3 ? null : "cycle needs 3+ stages";
      return d.steps.length >= 2 ? null : "flow chart needs 2+ steps";
    }
    case "wireframe": {
      const ids = new Set(d.points.map((p) => p.id));
      if (ids.size !== d.points.length) return "duplicate point ids";
      if (!d.edges.some((e) => e.hidden)) return "no hidden (dashed) edges";
      const refs = [
        ...d.edges.flatMap((e) => [e.from, e.to]),
        ...(d.faces ?? []).flatMap((f) => f.points),
        ...(d.angles ?? []).flatMap((a) => [a.vertex, a.from, a.to]),
      ];
      const missing = refs.filter((r) => !ids.has(r));
      return missing.length ? `unknown points ${missing.join(",")}` : null;
    }
  }
}

describe("curated diagrams", () => {
  const diagrams = collect();

  it("exist", () => {
    expect(diagrams.length).toBeGreaterThan(0);
  });

  it("are well-formed", () => {
    const bad = diagrams
      .map((x) => ({ where: x.where, problem: problem(x.d) }))
      .filter((x) => x.problem);
    expect(bad).toEqual([]);
  });

  it("question keys are unique across all subjects", () => {
    const keys = ALL_GRADES.flatMap((g) =>
      g.strands.flatMap((s) =>
        s.subStrands.flatMap((sub) =>
          sub.concepts.flatMap((c) => c.questions.map((q) => q.key)),
        ),
      ),
    );
    const seen = new Set<string>();
    const dupes: string[] = [];
    for (const k of keys) {
      if (seen.has(k)) dupes.push(k);
      seen.add(k);
    }
    expect(dupes).toEqual([]);
  });

  it("natural cycles use a structured (network or ring) chart, not a plain list", () => {
    const bad = diagrams
      .filter(
        (x) =>
          x.d.type === "flowChart" &&
          /cycle/i.test(x.d.title ?? "") &&
          (x.d.layout ?? "linear") === "linear",
      )
      .map((x) => x.where);
    expect(bad).toEqual([]);
  });

  it("key science processes keep their flow charts", () => {
    const required = [
      "relationships-energy-and-conservation",
      "photosynthesis",
      "human-digestive-system",
      "separating-mixtures",
      "states-of-matter-and-kinetic-theory",
    ];
    const present = new Set(
      ALL_GRADES.flatMap((g) =>
        g.strands.flatMap((s) => s.subStrands.flatMap((sub) => sub.concepts)),
      )
        .filter((c) =>
          (c.lesson.diagrams ?? []).some((d) => d.type === "flowChart"),
        )
        .map((c) => c.slug),
    );
    expect(required.filter((r) => !present.has(r))).toEqual([]);
  });

  it("use plain-text labels (no KaTeX dollars)", () => {
    const bad = diagrams
      .filter((x) => JSON.stringify(x.d).includes("$"))
      .map((x) => x.where);
    expect(bad).toEqual([]);
  });

  it("receipts multiply correctly (amount = quantity × unit price)", () => {
    const num = (v?: string) =>
      v && v !== "?" ? Number(v.replace(/,/g, "")) : null;
    const bad: string[] = [];
    for (const x of diagrams) {
      if (x.d.type !== "receipt") continue;
      for (const it of x.d.items) {
        const [q, u, a] = [num(it.qty), num(it.unitPrice), num(it.amount)];
        if (
          q !== null &&
          u !== null &&
          a !== null &&
          Math.abs(q * u - a) > 1e-9
        )
          bad.push(`${x.where}: ${it.name}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("step-by-step constructions highlight something new in every step", () => {
    const bad: string[] = [];
    for (const g of ALL_GRADES)
      for (const st of g.strands)
        for (const sub of st.subStrands)
          for (const c of sub.concepts)
            for (const con of c.lesson.constructions ?? []) {
              if (con.steps.length < 2)
                bad.push(`${c.slug}: ${con.title} has too few steps`);
              con.steps.forEach((step, i) => {
                const d = step.diagram;
                const marked =
                  d.type === "geometry" &&
                  [
                    ...d.points,
                    ...(d.segments ?? []),
                    ...(d.arcs ?? []),
                    ...(d.circles ?? []),
                  ].some((m) => "emphasis" in m && m.emphasis);
                if (!marked) bad.push(`${con.title} step ${i + 1}`);
              });
            }
    expect(bad).toEqual([]);
  });
});
