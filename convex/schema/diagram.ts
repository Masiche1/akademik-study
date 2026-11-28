import { v, type Infer } from "convex/values";

/**
 * Declarative diagram specs rendered as SVG on the frontend.
 * Labels are plain text (no KaTeX): use "8 cm", "x°", "θ", "²".
 * Coordinates are abstract units; the renderer fits them to the view.
 */

const caption = v.optional(v.string());

const compass = v.union(
  v.literal("n"),
  v.literal("s"),
  v.literal("e"),
  v.literal("w"),
  v.literal("ne"),
  v.literal("nw"),
  v.literal("se"),
  v.literal("sw"),
);

const angleMark = v.object({
  vertex: v.string(),
  from: v.string(),
  to: v.string(),
  label: v.optional(v.string()),
  right: v.optional(v.boolean()),
});

const labelSide = v.optional(v.union(v.literal("left"), v.literal("right")));

/**
 * Filled regions, drawn in order before everything else, so later regions sit on top.
 * shaded = hatched (the "shaded part"); blank = cut out (card colour); plain = light tint.
 * outline "arc" draws only the curved edge of a sector or segment; "none" draws no edge.
 */
const regionFill = v.union(v.literal("shaded"), v.literal("blank"), v.literal("plain"));
const regionOutline = v.optional(v.union(v.literal("arc"), v.literal("none")));
const regionValidator = v.union(
  v.object({ kind: v.literal("polygon"), points: v.array(v.string()), fill: regionFill, outline: regionOutline }),
  v.object({ kind: v.literal("circle"), center: v.string(), radius: v.number(), fill: regionFill, outline: regionOutline }),
  // Sector and segment run anticlockwise from point `from` to point `to` around `center`
  v.object({ kind: v.literal("sector"), center: v.string(), from: v.string(), to: v.string(), fill: regionFill, outline: regionOutline }),
  v.object({ kind: v.literal("segment"), center: v.string(), from: v.string(), to: v.string(), fill: regionFill, outline: regionOutline }),
);

/** Free geometry scene: named points joined by segments, polygons, angles and circles. */
export const geometryDiagramValidator = v.object({
  type: v.literal("geometry"),
  caption,
  regions: v.optional(v.array(regionValidator)),
  // Free text placed exactly at (x, y), e.g. "14 cm" inside a shape
  texts: v.optional(v.array(v.object({ x: v.number(), y: v.number(), text: v.string() }))),
  points: v.array(
    v.object({
      id: v.string(),
      x: v.number(),
      y: v.number(),
      label: v.optional(v.string()),
      labelPos: v.optional(compass),
      // Hidden points are construction helpers (no dot drawn)
      hidden: v.optional(v.boolean()),
      // Highlighted as "new in this step" in step-by-step constructions
      emphasis: v.optional(v.boolean()),
    }),
  ),
  polygons: v.optional(
    v.array(v.object({ points: v.array(v.string()), shaded: v.optional(v.boolean()) })),
  ),
  segments: v.optional(
    v.array(
      v.object({
        from: v.string(),
        to: v.string(),
        label: v.optional(v.string()),
        // Which side of the direction from→to the label sits; default is away from the centre
        labelSide,
        dashed: v.optional(v.boolean()),
        arrow: v.optional(v.boolean()),
        // Equal-length tick marks and parallel arrow marks
        ticks: v.optional(v.number()),
        parallel: v.optional(v.number()),
        emphasis: v.optional(v.boolean()),
      }),
    ),
  ),
  angles: v.optional(v.array(angleMark)),
  circles: v.optional(
    v.array(
      v.object({
        center: v.string(),
        radius: v.number(),
        shaded: v.optional(v.boolean()),
        emphasis: v.optional(v.boolean()),
      }),
    ),
  ),
  // Compass arcs: drawn anticlockwise from angle `from` to `to` (degrees, 0 = east)
  arcs: v.optional(
    v.array(
      v.object({
        center: v.string(),
        radius: v.number(),
        from: v.number(),
        to: v.number(),
        emphasis: v.optional(v.boolean()),
      }),
    ),
  ),
  // Sector or arc drawn anticlockwise from `from` to `to` around `center`
  sectors: v.optional(
    v.array(
      v.object({
        center: v.string(),
        from: v.string(),
        to: v.string(),
        shaded: v.optional(v.boolean()),
      }),
    ),
  ),
});

const xy = v.array(v.number());

/** Cartesian plane with grid, function curves, points, lines and shapes. */
export const graphDiagramValidator = v.object({
  type: v.literal("graph"),
  caption,
  xRange: xy,
  yRange: xy,
  step: v.optional(v.number()),
  xLabel: v.optional(v.string()),
  yLabel: v.optional(v.string()),
  // Polynomial coefficients from highest power down: [a, b, c] is ax² + bx + c
  functions: v.optional(
    v.array(
      v.object({
        coeffs: v.array(v.number()),
        label: v.optional(v.string()),
        domain: v.optional(xy),
        dashed: v.optional(v.boolean()),
      }),
    ),
  ),
  points: v.optional(
    v.array(v.object({ x: v.number(), y: v.number(), label: v.optional(v.string()) })),
  ),
  lines: v.optional(
    v.array(
      v.object({
        from: xy,
        to: xy,
        dashed: v.optional(v.boolean()),
        label: v.optional(v.string()),
      }),
    ),
  ),
  polygons: v.optional(
    v.array(
      v.object({
        points: v.array(xy),
        label: v.optional(v.string()),
        dashed: v.optional(v.boolean()),
        shaded: v.optional(v.boolean()),
      }),
    ),
  ),
});

export const solidDiagramValidator = v.object({
  type: v.literal("solid"),
  caption,
  shape: v.union(
    v.literal("cuboid"),
    v.literal("cube"),
    v.literal("cylinder"),
    v.literal("cone"),
    v.literal("pyramid"),
    v.literal("triangularPrism"),
    v.literal("sphere"),
    v.literal("hemisphere"),
    // Composite solids: grain store (hemisphere on a cylinder), toy (cone on a hemisphere),
    // hut (cone on a cylinder)
    v.literal("cylinderHemisphere"),
    v.literal("coneHemisphere"),
    v.literal("cylinderCone"),
  ),
  labels: v.optional(
    v.object({
      length: v.optional(v.string()),
      width: v.optional(v.string()),
      height: v.optional(v.string()),
      radius: v.optional(v.string()),
      slant: v.optional(v.string()),
      innerRadius: v.optional(v.string()),
      // Height of the cone part of a composite solid
      topHeight: v.optional(v.string()),
    }),
  ),
  // Optional relative proportions for cuboids (length, width, height)
  dims: v.optional(v.array(v.number())),
  // openTop: no lid; openEnds: tube with no ends; hollow: thick-walled pipe or shell
  variant: v.optional(v.union(v.literal("openTop"), v.literal("openEnds"), v.literal("hollow"))),
});

/**
 * 3D wireframe solid drawn in oblique projection: x right, y up, z going back.
 * Hidden edges and lines inside the solid are drawn dashed.
 */
export const wireframeDiagramValidator = v.object({
  type: v.literal("wireframe"),
  caption,
  points: v.array(
    v.object({
      id: v.string(),
      x: v.number(),
      y: v.number(),
      z: v.number(),
      label: v.optional(v.string()),
      labelPos: v.optional(compass),
    }),
  ),
  edges: v.array(
    v.object({
      from: v.string(),
      to: v.string(),
      hidden: v.optional(v.boolean()),
      label: v.optional(v.string()),
      labelSide,
    }),
  ),
  // Shaded planes, e.g. a right-angled triangle inside the solid
  faces: v.optional(v.array(v.object({ points: v.array(v.string()) }))),
  angles: v.optional(v.array(angleMark)),
});

/** Isometric stacks of unit cubes. heights[row][col] = cubes in that column. */
export const blocksDiagramValidator = v.object({
  type: v.literal("blocks"),
  caption,
  heights: v.array(v.array(v.number())),
});

/** Square grid with shaded rectangles, for counting area and perimeter. */
export const squareGridDiagramValidator = v.object({
  type: v.literal("squareGrid"),
  caption,
  rows: v.number(),
  cols: v.number(),
  shaded: v.array(
    v.object({ row: v.number(), col: v.number(), w: v.number(), h: v.number() }),
  ),
  unitLabel: v.optional(v.string()),
});

export const barChartDiagramValidator = v.object({
  type: v.literal("barChart"),
  caption,
  categories: v.array(v.string()),
  values: v.array(v.number()),
  xLabel: v.optional(v.string()),
  yLabel: v.optional(v.string()),
  yStep: v.optional(v.number()),
});

export const lineGraphDiagramValidator = v.object({
  type: v.literal("lineGraph"),
  caption,
  categories: v.array(v.string()),
  values: v.array(v.number()),
  xLabel: v.optional(v.string()),
  yLabel: v.optional(v.string()),
  yStep: v.optional(v.number()),
});

export const pieChartDiagramValidator = v.object({
  type: v.literal("pieChart"),
  caption,
  slices: v.array(v.object({ label: v.string(), value: v.number() })),
  showAngles: v.optional(v.boolean()),
});

export const histogramDiagramValidator = v.object({
  type: v.literal("histogram"),
  caption,
  classes: v.array(v.object({ from: v.number(), to: v.number(), frequency: v.number() })),
  xLabel: v.optional(v.string()),
  yLabel: v.optional(v.string()),
  yStep: v.optional(v.number()),
  // Bar height = frequency ÷ class width (for unequal class widths)
  density: v.optional(v.boolean()),
  frequencyPolygon: v.optional(v.boolean()),
});

export const numberLineDiagramValidator = v.object({
  type: v.literal("numberLine"),
  caption,
  min: v.number(),
  max: v.number(),
  step: v.number(),
  points: v.optional(
    v.array(
      v.object({ value: v.number(), label: v.optional(v.string()), open: v.optional(v.boolean()) }),
    ),
  ),
  ranges: v.optional(
    v.array(
      v.object({
        from: v.number(),
        to: v.number(),
        fromOpen: v.optional(v.boolean()),
        toOpen: v.optional(v.boolean()),
      }),
    ),
  ),
  jumps: v.optional(
    v.array(v.object({ from: v.number(), to: v.number(), label: v.optional(v.string()) })),
  ),
});

export const clockDiagramValidator = v.object({
  type: v.literal("clock"),
  caption,
  hours: v.number(),
  minutes: v.number(),
});

/** Shop receipt or bill. Values are text so a cell can be "?" for the learner to find. */
export const receiptDiagramValidator = v.object({
  type: v.literal("receipt"),
  caption,
  shop: v.string(),
  subtitle: v.optional(v.string()),
  items: v.array(
    v.object({
      name: v.string(),
      qty: v.optional(v.string()),
      unitPrice: v.optional(v.string()),
      amount: v.optional(v.string()),
    }),
  ),
  totals: v.optional(v.array(v.object({ label: v.string(), value: v.string(), bold: v.optional(v.boolean()) }))),
});

/** Shelf price tags, for best buys and discounts. oldPrice is drawn crossed out. */
export const priceTagsDiagramValidator = v.object({
  type: v.literal("priceTags"),
  caption,
  tags: v.array(
    v.object({
      name: v.string(),
      price: v.string(),
      detail: v.optional(v.string()),
      oldPrice: v.optional(v.string()),
      badge: v.optional(v.string()),
    }),
  ),
});

/** A photo or illustration from the Hercules CDN. */
export const imageDiagramValidator = v.object({
  type: v.literal("image"),
  caption,
  url: v.string(),
  alt: v.string(),
});

/**
 * Reading text for comprehension, poems, letters, notices and dialogues. Each entry in `lines`
 * is a paragraph (prose, letter, notice), a line of verse (poem, numbered) or "Speaker: words"
 * (dialogue). Wrap a word in [square brackets] to highlight it.
 */
export const passageDiagramValidator = v.object({
  type: v.literal("passage"),
  caption,
  title: v.optional(v.string()),
  form: v.union(v.literal("prose"), v.literal("poem"), v.literal("letter"), v.literal("dialogue"), v.literal("notice")),
  lines: v.array(v.string()),
  source: v.optional(v.string()),
});

/**
 * Interactive science simulations. `interactive: false` freezes the controls so a
 * question can show a fixed set-up without giving the answer away.
 */
const hardness = v.union(v.literal("soft"), v.literal("temporary"), v.literal("permanent"));
// Keep these lists in step with TENSES, NGELI and KAULI in src/lib/language.ts
const tenseKind = v.union(
  v.literal("simplePresent"),
  v.literal("presentContinuous"),
  v.literal("presentPerfect"),
  v.literal("simplePast"),
  v.literal("pastContinuous"),
  v.literal("pastPerfect"),
  v.literal("simpleFuture"),
);
const ngeliKind = v.union(
  v.literal("A-WA"),
  v.literal("KI-VI"),
  v.literal("LI-YA"),
  v.literal("U-I"),
  v.literal("I-ZI"),
  v.literal("U-ZI"),
  v.literal("YA-YA"),
);
const kauliKind = v.union(
  v.literal("tenda"),
  v.literal("tendwa"),
  v.literal("tendea"),
  v.literal("tendeka"),
  v.literal("tendana"),
  v.literal("tendesha"),
  v.literal("tendewa"),
  v.literal("tendeana"),
  v.literal("tendatenda"),
);
export const simulationValidator = v.union(
  // Ray diagram for a curved mirror. Distances in cm from the pole.
  v.object({
    kind: v.literal("curvedMirror"),
    mirror: v.union(v.literal("concave"), v.literal("convex")),
    focalLength: v.number(),
    objectDistance: v.number(),
    // Hide the image description (for questions asking the learner to describe it)
    hideResult: v.optional(v.boolean()),
  }),
  // Wave on a cm grid. Frequency in Hz.
  v.object({
    kind: v.literal("wave"),
    wave: v.union(v.literal("transverse"), v.literal("longitudinal")),
    amplitude: v.number(),
    wavelength: v.number(),
    frequency: v.number(),
    hideResult: v.optional(v.boolean()),
  }),
  // Bohr model of an atom (Z up to 20).
  v.object({
    kind: v.literal("atom"),
    protons: v.number(),
    neutrons: v.number(),
    electrons: v.optional(v.number()),
    hideResult: v.optional(v.boolean()),
  }),
  // Pondweed under a lamp: bubble rate rises as the lamp moves closer. Distance in cm.
  v.object({ kind: v.literal("photosynthesis"), lampDistance: v.number(), hideResult: v.optional(v.boolean()) }),
  // Shake soap solution into water samples; optional boiling removes temporary hardness.
  v.object({
    kind: v.literal("latherTest"),
    samples: v.array(v.object({ name: v.string(), hardness })),
    hideResult: v.optional(v.boolean()),
  }),
  // Simple circuit: 1.5 V cells and identical 3 ohm bulbs in series or parallel.
  v.object({
    kind: v.literal("circuit"),
    cells: v.number(),
    bulbs: v.number(),
    arrangement: v.union(v.literal("series"), v.literal("parallel")),
    switchClosed: v.optional(v.boolean()),
    hideResult: v.optional(v.boolean()),
  }),
  // Add an indicator to substances of known pH and see the colour.
  v.object({
    kind: v.literal("indicator"),
    substances: v.array(v.object({ name: v.string(), pH: v.number() })),
    indicator: v.optional(
      v.union(v.literal("litmus"), v.literal("phenolphthalein"), v.literal("methylOrange"), v.literal("universal")),
    ),
    hideResult: v.optional(v.boolean()),
  }),
  // Pressure. solid: P = F / A (force in N, area in m²). liquid: P = h × density × 10 (depth in m).
  v.object({
    kind: v.literal("pressure"),
    mode: v.union(v.literal("solid"), v.literal("liquid")),
    force: v.optional(v.number()),
    area: v.optional(v.number()),
    depth: v.optional(v.number()),
    density: v.optional(v.number()),
    hideResult: v.optional(v.boolean()),
  }),
  // Metre rule balanced at its centre: a force on each side. Forces in N, distances in cm from the pivot.
  v.object({
    kind: v.literal("moments"),
    leftForce: v.number(),
    leftDistance: v.number(),
    rightForce: v.number(),
    rightDistance: v.number(),
    hideResult: v.optional(v.boolean()),
  }),
  // Radioactive decay curve. halfLife and elapsed share a time unit; initialMass in g.
  v.object({
    kind: v.literal("halfLife"),
    halfLife: v.number(),
    initialMass: v.number(),
    elapsed: v.optional(v.number()),
    unit: v.optional(v.string()),
    hideResult: v.optional(v.boolean()),
  }),
  // Enzyme activity against temperature (°C) or pH; optimum defaults to 37 °C or pH 7.
  v.object({
    kind: v.literal("enzyme"),
    variable: v.union(v.literal("temperature"), v.literal("pH")),
    value: v.number(),
    optimum: v.optional(v.number()),
    enzymeName: v.optional(v.string()),
    hideResult: v.optional(v.boolean()),
  }),
  // Visking tubing of sugar solution in a beaker. Concentrations in % sugar.
  v.object({
    kind: v.literal("osmosis"),
    inside: v.number(),
    outside: v.number(),
    hideResult: v.optional(v.boolean()),
  }),
  // Objects dropped into a liquid. Density in g/cm³ (water 1, salty water 1.2, oil 0.9).
  v.object({
    kind: v.literal("floatSink"),
    liquid: v.union(v.literal("water"), v.literal("saltWater"), v.literal("oil")),
    objects: v.array(v.object({ name: v.string(), density: v.number() })),
    hideResult: v.optional(v.boolean()),
  }),
  // Torch, 5 cm object and screen 60 cm away. distance = torch to object in cm (10 to 50).
  v.object({ kind: v.literal("shadow"), distance: v.number(), hideResult: v.optional(v.boolean()) }),
  // Heating ice from -10 °C. minute = time of steady heating (0 to 18).
  v.object({ kind: v.literal("heatingIce"), minute: v.number(), hideResult: v.optional(v.boolean()) }),
  // Pushing a load up a smooth slope. load in N, height and length in m.
  v.object({
    kind: v.literal("slope"),
    load: v.number(),
    height: v.number(),
    length: v.number(),
    hideResult: v.optional(v.boolean()),
  }),
  // English tense timeline. Verb forms are given in full so irregular verbs work; rest = words after the verb.
  v.object({
    kind: v.literal("tense"),
    verb: v.object({ base: v.string(), past: v.string(), participle: v.string(), ing: v.optional(v.string()) }),
    subject: v.string(),
    rest: v.optional(v.string()),
    tense: tenseKind,
    plural: v.optional(v.boolean()),
    negative: v.optional(v.boolean()),
    hideResult: v.optional(v.boolean()),
  }),
  // Kiswahili noun class agreement. nouns overrides the example noun (umoja and wingi forms).
  v.object({
    kind: v.literal("ngeli"),
    ngeli: ngeliKind,
    idadi: v.union(v.literal("umoja"), v.literal("wingi")),
    nouns: v.optional(v.object({ umoja: v.string(), wingi: v.string() })),
    hideResult: v.optional(v.boolean()),
  }),
  // Kiswahili verb extensions: a regular verb (root ending in a consonant, e.g. "pika") in one kauli.
  v.object({ kind: v.literal("mnyambuliko"), verb: v.string(), kauli: kauliKind, hideResult: v.optional(v.boolean()) }),
  // Word tiles the learner puts in order. words are in the correct order; the tool scrambles them.
  v.object({
    kind: v.literal("sentenceBuilder"),
    words: v.array(v.string()),
    hint: v.optional(v.string()),
    hideResult: v.optional(v.boolean()),
  }),
);

export const simulationDiagramValidator = v.object({
  type: v.literal("simulation"),
  caption,
  interactive: v.optional(v.boolean()),
  sim: simulationValidator,
});

/** Icons that flow charts and food webs can show next to a label. */
export const FLOW_ICONS = [
  "sun", "cloud", "rain", "snow", "wind", "vapour", "droplet", "droplets", "lightning",
  "leaf", "sprout", "tree", "trees", "flower", "wheat", "bean", "mountain", "layers", "globe",
  "factory", "car", "flame", "fuel", "house", "tractor", "shovel", "recycle", "bacteria",
  "rabbit", "bird", "fish", "bug", "rat", "cat", "dog", "snail", "worm", "paw", "turtle",
  "human", "people", "baby", "egg", "heart", "bone", "skull",
  "microscope", "testTube", "beaker", "thermometer", "zap", "bulb", "battery", "plug", "dam", "magnet", "atom",
  "eye", "ear", "hand", "search", "check", "cross", "warning", "shield", "timer", "scale", "ruler", "cog", "box", "bubbles",
] as const;
export type FlowIcon = (typeof FLOW_ICONS)[number];
const flowIcon = v.optional(v.union(...FLOW_ICONS.map((i) => v.literal(i))));

/** Food chain or web. Arrows point from the food to the feeder (direction of energy flow). */
export const foodWebDiagramValidator = v.object({
  type: v.literal("foodWeb"),
  caption,
  // level 0 = producers at the bottom; x is the position across (0 to 1)
  organisms: v.array(v.object({ id: v.string(), name: v.string(), level: v.number(), x: v.number(), icon: flowIcon })),
  links: v.array(v.object({ from: v.string(), to: v.string() })),
});

/** Results table. A "?" cell is highlighted as the value to find. */
export const tableDiagramValidator = v.object({
  type: v.literal("table"),
  caption,
  title: v.optional(v.string()),
  headers: v.array(v.string()),
  rows: v.array(v.array(v.string())),
});

/**
 * Process flow chart. Layouts:
 * - "linear" (default): numbered timeline of steps, each with a detailed explanation.
 * - "cycle": steps placed around a ring with arrows; the last step leads back to the first.
 * - "network": free diagram of `nodes` at (x, y) in 0..1 joined by labelled `edges`. Use it for
 *   cycles with stores and processes (carbon, nitrogen, water cycles), energy flow and decision
 *   trees. `steps` then hold the numbered explanations shown under the diagram.
 * A step, node or edge labelled "?" is highlighted as the missing part to find.
 */
export const flowChartDiagramValidator = v.object({
  type: v.literal("flowChart"),
  caption,
  title: v.optional(v.string()),
  layout: v.optional(v.union(v.literal("linear"), v.literal("cycle"), v.literal("network"))),
  steps: v.array(v.object({ label: v.string(), detail: v.optional(v.string()), icon: flowIcon })),
  // Optional photo or illustration shown with the chart (Hercules CDN URL)
  image: v.optional(v.object({ url: v.string(), alt: v.string() })),
  // Text in the middle of a cycle ring
  centre: v.optional(v.string()),
  // Network layout only
  nodes: v.optional(
    v.array(
      v.object({
        id: v.string(),
        label: v.string(),
        x: v.number(),
        y: v.number(),
        icon: flowIcon,
        // store = reservoir or stage (tinted box); process = small pill; decision = question; result = outcome
        shape: v.optional(v.union(v.literal("store"), v.literal("process"), v.literal("decision"), v.literal("result"))),
      }),
    ),
  ),
  edges: v.optional(
    v.array(
      v.object({
        from: v.string(),
        to: v.string(),
        label: v.optional(v.string()),
        // Bend the arrow sideways (fraction of its length, + or -) so two-way arrows do not overlap
        bend: v.optional(v.number()),
        dashed: v.optional(v.boolean()),
      }),
    ),
  ),
  // Height of the network canvas relative to its width (default 0.62)
  aspect: v.optional(v.number()),
});

export const diagramValidator = v.union(
  flowChartDiagramValidator,
  simulationDiagramValidator,
  foodWebDiagramValidator,
  tableDiagramValidator,
  geometryDiagramValidator,
  graphDiagramValidator,
  solidDiagramValidator,
  wireframeDiagramValidator,
  blocksDiagramValidator,
  squareGridDiagramValidator,
  barChartDiagramValidator,
  lineGraphDiagramValidator,
  pieChartDiagramValidator,
  histogramDiagramValidator,
  numberLineDiagramValidator,
  clockDiagramValidator,
  receiptDiagramValidator,
  priceTagsDiagramValidator,
  imageDiagramValidator,
  passageDiagramValidator,
);

export type Diagram = Infer<typeof diagramValidator>;
export type GeometryDiagram = Infer<typeof geometryDiagramValidator>;
export type GraphDiagram = Infer<typeof graphDiagramValidator>;
export type SolidDiagram = Infer<typeof solidDiagramValidator>;
export type WireframeDiagram = Infer<typeof wireframeDiagramValidator>;
export type BlocksDiagram = Infer<typeof blocksDiagramValidator>;
export type SquareGridDiagram = Infer<typeof squareGridDiagramValidator>;
export type BarChartDiagram = Infer<typeof barChartDiagramValidator>;
export type LineGraphDiagram = Infer<typeof lineGraphDiagramValidator>;
export type PieChartDiagram = Infer<typeof pieChartDiagramValidator>;
export type HistogramDiagram = Infer<typeof histogramDiagramValidator>;
export type NumberLineDiagram = Infer<typeof numberLineDiagramValidator>;
export type ClockDiagram = Infer<typeof clockDiagramValidator>;
export type ReceiptDiagram = Infer<typeof receiptDiagramValidator>;
export type PriceTagsDiagram = Infer<typeof priceTagsDiagramValidator>;
export type ImageDiagram = Infer<typeof imageDiagramValidator>;
export type PassageDiagram = Infer<typeof passageDiagramValidator>;
export type GeometryRegion = Infer<typeof regionValidator>;
export type SimulationDiagram = Infer<typeof simulationDiagramValidator>;
export type Simulation = Infer<typeof simulationValidator>;
export type FoodWebDiagram = Infer<typeof foodWebDiagramValidator>;
export type TableDiagram = Infer<typeof tableDiagramValidator>;
export type FlowChartDiagram = Infer<typeof flowChartDiagramValidator>;
