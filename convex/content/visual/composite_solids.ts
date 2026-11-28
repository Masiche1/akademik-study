import type { SolidDiagram, WireframeDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, s, vq } from "./_helpers.ts";
import { prism } from "./_solids3d.ts";

/* Volume and surface area of composite solids and troughs (Grade 9). */

const PI = "Use $\\pi=\\frac{22}{7}$.";
const TROUGH_PHOTO = "https://hercules-cdn.com/file_phfVgfQo4I6453PIYCq3gzPk";

type Labels = NonNullable<SolidDiagram["labels"]>;
const composite = (
  shape: SolidDiagram["shape"],
  labels: Labels,
  caption?: string,
): SolidDiagram => ({
  type: "solid",
  shape,
  labels,
  ...(caption ? { caption } : {}),
});

const grainStore = (caption?: string) =>
  composite("cylinderHemisphere", { radius: "7 m", height: "10 m" }, caption);
const toy = (caption?: string) =>
  composite(
    "coneHemisphere",
    { radius: "7 cm", topHeight: "24 cm", slant: "25 cm" },
    caption,
  );
const hut = (caption?: string) =>
  composite(
    "cylinderCone",
    { radius: "3.5 m", height: "3 m", topHeight: "1.2 m", slant: "3.7 m" },
    caption,
  );

/** Trough with a trapezium cross-section: top 1.2 m, bottom 0.6 m, depth 0.4 m, length 2 m. */
const trapTrough = (caption?: string): WireframeDiagram =>
  prism(
    [
      [0.3, 0],
      [0.9, 0],
      [1.2, 0.4],
      [0, 0.4],
    ],
    2,
    {
      edgeLabels: { F0F1: "0.6 m", F2F3: "1.2 m", F1B1: "2 m" },
      edgeSides: { F2F3: "right" },
      extraPoints: [{ id: "H", x: 0.3, y: 0.4, z: 0 }],
      extraEdges: [
        {
          from: "F0",
          to: "H",
          hidden: true,
          label: "0.4 m",
          labelSide: "right",
        },
      ],
      ...(caption ? { caption } : {}),
    },
  );

/** Trough with a triangular (V) cross-section: top 60 cm, depth 40 cm, length 2 m. */
const vTrough: WireframeDiagram = prism(
  [
    [0.3, 0],
    [0.6, 0.4],
    [0, 0.4],
  ],
  2,
  {
    edgeLabels: { F1F2: "60 cm", F0B0: "2 m" },
    edgeSides: { F1F2: "right" },
    extraPoints: [{ id: "H", x: 0.3, y: 0.4, z: 0 }],
    extraEdges: [
      { from: "F0", to: "H", hidden: true, label: "40 cm", labelSide: "right" },
    ],
  },
);

/** L-shaped block: cross-section 10 × 8 with a 4 × 3 corner removed, 5 cm long. */
const lBlock: WireframeDiagram = prism(
  [
    [0, 0],
    [10, 0],
    [10, 5],
    [6, 5],
    [6, 8],
    [0, 8],
  ],
  5,
  {
    edgeLabels: {
      F0F1: "10 cm",
      F1F2: "5 cm",
      F2F3: "4 cm",
      F3F4: "3 cm",
      F5F0: "8 cm",
      F1B1: "5 cm",
    },
  },
);

/* ------------------------------------------------------------------ */
/* Volume of composite solids and troughs                             */
/* ------------------------------------------------------------------ */

const compositeVolume = makeConcept({
  slug: "volume-of-composite-solids-and-troughs",
  title: "Volume of composite solids and troughs",
  summary:
    "Add the volumes of the parts of grain stores, toys and huts, and use cross-sections to find the capacity of troughs.",
  lesson: {
    objectives: [
      "Split a composite solid into cylinders, cones, hemispheres and prisms",
      "Find the volume of a composite solid by adding the volumes of its parts",
      "Find the capacity of a trough from its cross-section and convert it to litres",
    ],
    explanation: [
      "A composite solid is made of two or more simple solids joined together. Find the volume of each part and add them. Make sure each part uses its own height: for a hut, the wall height for the cylinder and the roof height for the cone.",
      "A trough is a prism: its cross-section is the same all along its length. Volume $=$ area of cross-section $\\times$ length. Most troughs have a trapezium cross-section, $A=\\frac12(a+b)h$, or a triangular (V) one.",
      "Capacity is often wanted in litres: $1\\ \\mathrm{m}^3=1000$ litres and $1000\\ \\mathrm{cm}^3=1$ litre.",
    ],
    keyFacts: [
      {
        title: "Composite solid",
        statement: "Volume $=$ sum of the volumes of the parts.",
      },
      {
        title: "Hemisphere and cone",
        statement: "$\\frac23\\pi r^3$ and $\\frac13\\pi r^2h$.",
      },
      {
        title: "Trough",
        statement:
          "Volume $=$ cross-section area $\\times$ length; $1\\ \\mathrm{m}^3=1000$ L.",
      },
    ],
    workedExample: {
      problem: `A trough has a trapezium cross-section: 1.2 m across the top, 0.6 m across the bottom and 0.4 m deep. It is 2 m long. Find its capacity in litres.`,
      diagram: trapTrough(),
      steps: [
        "Cross-section $=\\frac12(1.2+0.6)\\times0.4=0.36\\ \\mathrm{m}^2$.",
        "Volume $=0.36\\times2=0.72\\ \\mathrm{m}^3$.",
        "Capacity $=0.72\\times1000=720$ litres.",
      ],
      answer: "720 litres",
    },
    commonMistakes: [
      "Using the total height of a composite solid for each part",
      "Using the slant height instead of the perpendicular height for a cone",
      "Multiplying the three trough measurements instead of using the trapezium area",
    ],
    realLifeLink:
      "Farmers size water troughs for their cattle, and the capacity of a grain store tells a cooperative how many bags of maize it holds.",
    diagrams: [
      {
        type: "image",
        url: TROUGH_PHOTO,
        alt: "A metal water trough with a trapezium-shaped cross-section on a farm",
        caption: "A cattle trough: its cross-section is a trapezium.",
      },
      grainStore("Grain store: a cylinder with a hemisphere on top."),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Composite volume",
      statement: "Add the volumes of the simple solids.",
    },
    {
      kind: "formula",
      title: "Prism and trough",
      statement: "$V=A\\times l$.",
    },
  ],
  questions: [
    vq({
      key: "cs9-vol-1",
      difficulty: "foundation",
      prompt: `A grain store is a cylinder of radius 7 m and height 10 m with a hemispherical top. Find the volume of the cylinder part. ${PI}`,
      diagram: grainStore(),
      answer: { type: "numeric", value: 1540, unit: "m³" },
      finalAnswer: "$1540\\ \\mathrm{m}^3$",
      steps: [
        s("$\\frac{22}{7}\\times7^2\\times10$", "$\\pi r^2h$.", "M1"),
        s("$=1540$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-2",
      difficulty: "standard",
      prompt: `Find the total volume of the grain store, to 1 decimal place. ${PI}`,
      diagram: grainStore(),
      answer: { type: "numeric", value: 2258.7, unit: "m³", tolerance: 0.1 },
      finalAnswer: "$2258.7\\ \\mathrm{m}^3$",
      steps: [
        s("Cylinder $=1540$", "$\\pi r^2h$.", "M1"),
        s(
          "Hemisphere $=\\frac23\\times\\frac{22}{7}\\times343=718.7$",
          "$\\frac23\\pi r^3$.",
          "M1",
        ),
        s("$1540+718.7=2258.7$", "Add the parts.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-3",
      difficulty: "standard",
      prompt: `A toy is a cone of height 24 cm on a hemisphere of radius 7 cm. Find its volume, to 1 decimal place. ${PI}`,
      diagram: toy(),
      answer: { type: "numeric", value: 1950.7, unit: "cm³", tolerance: 0.1 },
      finalAnswer: "$1950.7\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "Cone $=\\frac13\\times\\frac{22}{7}\\times49\\times24=1232$",
          "Use the perpendicular height 24, not the slant.",
          "M1",
        ),
        s("Hemisphere $=718.7$", "$\\frac23\\pi r^3$.", "M1"),
        s("$1232+718.7=1950.7$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-4",
      difficulty: "standard",
      prompt: `A hut has a cylindrical wall of radius 3.5 m and height 3 m, and a conical roof 1.2 m high. Find the volume of space inside the hut. ${PI}`,
      diagram: hut(),
      answer: { type: "numeric", value: 130.9, unit: "m³", tolerance: 0.05 },
      finalAnswer: "$130.9\\ \\mathrm{m}^3$",
      steps: [
        s(
          "Cylinder $=\\frac{22}{7}\\times12.25\\times3=115.5$",
          "Wall part, height 3 m.",
          "M1",
        ),
        s(
          "Cone $=\\frac13\\times\\frac{22}{7}\\times12.25\\times1.2=15.4$",
          "Roof part, height 1.2 m.",
          "M1",
        ),
        s("$115.5+15.4=130.9$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-5",
      difficulty: "foundation",
      prompt: "Find the volume of the L-shaped block.",
      diagram: lBlock,
      answer: { type: "numeric", value: 340, unit: "cm³" },
      finalAnswer: "$340\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "Cross-section $=10\\times8-4\\times3=68$",
          "Area of the L-shaped face.",
          "M1",
        ),
        s("$68\\times5=340$", "Prism: area times length.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-6",
      difficulty: "standard",
      prompt: "Find the capacity of the trough in litres.",
      diagram: trapTrough(),
      answer: { type: "numeric", value: 720, unit: "L" },
      finalAnswer: "720 litres",
      steps: [
        s(
          "$\\frac12(1.2+0.6)\\times0.4=0.36$",
          "Trapezium cross-section.",
          "M1",
        ),
        s("$0.36\\times2=0.72\\ \\mathrm{m}^3$", "Times the length.", "M1"),
        s("$0.72\\times1000=720$", "Convert to litres.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-7",
      difficulty: "standard",
      prompt:
        "A feeding trough has a triangular (V) cross-section, 60 cm across the top and 40 cm deep. It is 2 m long. Find its capacity in litres.",
      diagram: vTrough,
      answer: { type: "numeric", value: 240, unit: "L" },
      finalAnswer: "240 litres",
      steps: [
        s(
          "$\\frac12\\times0.6\\times0.4=0.12\\ \\mathrm{m}^2$",
          "Triangle, in metres.",
          "M1",
        ),
        s("$0.12\\times2=0.24\\ \\mathrm{m}^3$", "Times the length.", "M1"),
        s("$0.24\\times1000=240$", "Litres.", "A1"),
      ],
    }),
    vq({
      key: "cs9-vol-8",
      difficulty: "advanced",
      prompt:
        "The trapezium trough (capacity 720 litres) is filled by a pipe that delivers 24 litres per minute. A farmer's cattle drink 1,200 litres a day. How many times must the trough be filled each day, and how long does one filling take?",
      diagram: trapTrough(),
      answer: { type: "numeric", value: 30, unit: "minutes" },
      finalAnswer: "2 fillings a day (1.67 rounded up); 30 minutes each",
      steps: [
        s(
          "$1200\\div720=1.67$, so 2 fillings",
          "A part filling still needs a second fill.",
          "B1",
        ),
        s("$720\\div24=30$ minutes", "Capacity divided by rate.", "M1 A1"),
      ],
      notes: ["Enter the time for one filling."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Surface area of composite solids and solid troughs                 */
/* ------------------------------------------------------------------ */

const compositeSurface = makeConcept({
  slug: "surface-area-of-composite-solids-and-troughs",
  title: "Surface area of composite solids and troughs",
  summary:
    "Add only the outside surfaces of grain stores, toys, huts, L-shaped blocks and troughs.",
  lesson: {
    objectives: [
      "Identify the surfaces of a composite solid that are on the outside",
      "Leave out the circles where two parts are joined",
      "Find the surface area of solid and open troughs, including a cost",
    ],
    explanation: [
      "When two solids are joined, the circle where they meet is inside the new solid, so it is not part of the surface area. Add only the outside surfaces: for a grain store, the curved cylinder, the hemisphere dome and the floor.",
      "Curved surfaces: cylinder $2\\pi rh$, cone $\\pi rl$ (slant height $l$), hemisphere $2\\pi r^2$.",
      "A solid trough (or any prism) has two equal end faces plus a rectangle for each side of the cross-section: total $=2\\times$ end area $+$ perimeter of end $\\times$ length. An open trough has no top rectangle. Find a sloping side with Pythagoras if it is not given.",
    ],
    keyFacts: [
      {
        title: "Joined faces",
        statement: "Faces where parts touch are hidden inside: leave them out.",
      },
      {
        title: "Prism",
        statement: "$2\\times$ cross-section $+$ perimeter $\\times$ length.",
      },
      { title: "Open trough", statement: "Leave out the top rectangle." },
    ],
    workedExample: {
      problem: `Find the outside surface area of the toy: a cone with slant height 25 cm on a hemisphere of radius 7 cm. ${PI}`,
      diagram: toy(),
      steps: [
        "Cone curved surface $=\\pi rl=\\frac{22}{7}\\times7\\times25=550$.",
        "Hemisphere $=2\\pi r^2=2\\times\\frac{22}{7}\\times49=308$.",
        "The joining circle is inside, so total $=550+308=858$.",
      ],
      answer: "$858\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Adding the circle where the two parts are joined",
      "Using the vertical height instead of the slant height for a cone's curved surface",
      "Including the top of a trough that is open",
    ],
    realLifeLink:
      "Fundis estimate thatch for a hut roof and metal sheet for troughs from these surface areas.",
    diagrams: [
      hut(
        "Hut: walls (cylinder) and roof (cone). The floor and the joining circle are not thatched.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Outside only",
      statement: "Add only the surfaces you could touch from outside.",
    },
    { kind: "formula", title: "Cone", statement: "Curved surface $\\pi rl$." },
  ],
  questions: [
    vq({
      key: "cs9-sa-1",
      difficulty: "foundation",
      prompt:
        "A grain store is a cylinder with a hemisphere on top. Which surfaces make up its outside surface area?",
      diagram: grainStore(),
      answer: {
        type: "mcq",
        options: [
          "Floor, curved cylinder and dome",
          "Floor, curved cylinder, joining circle and dome",
          "Curved cylinder and dome only",
          "Two circles and the curved cylinder",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Floor, curved cylinder and dome",
      steps: [
        s("The joining circle is inside the solid", "Leave it out.", "B1"),
      ],
    }),
    vq({
      key: "cs9-sa-2",
      difficulty: "standard",
      prompt: `Find the total outside surface area of the grain store, including the floor. ${PI}`,
      diagram: grainStore(),
      answer: { type: "numeric", value: 902, unit: "m²" },
      finalAnswer: "$902\\ \\mathrm{m}^2$",
      steps: [
        s(
          "Curved cylinder $=2\\times\\frac{22}{7}\\times7\\times10=440$",
          "$2\\pi rh$.",
          "M1",
        ),
        s(
          "Dome $=2\\times\\frac{22}{7}\\times49=308$; floor $=154$",
          "$2\\pi r^2$ and $\\pi r^2$.",
          "M1",
        ),
        s("$440+308+154=902$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "cs9-sa-3",
      difficulty: "standard",
      prompt: `Find the outside surface area of the toy. ${PI}`,
      diagram: toy(),
      answer: { type: "numeric", value: 858, unit: "cm²" },
      finalAnswer: "$858\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Cone $=\\frac{22}{7}\\times7\\times25=550$",
          "$\\pi rl$ with slant 25.",
          "M1",
        ),
        s("Hemisphere $=308$", "$2\\pi r^2$.", "M1"),
        s("$550+308=858$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "cs9-sa-4",
      difficulty: "advanced",
      prompt: `The roof of the hut is thatched at KSh 250 per square metre. Find the cost of thatching the roof. ${PI}`,
      diagram: hut(),
      answer: { type: "numeric", value: 10175, unit: "KSh" },
      finalAnswer: "KSh 10,175",
      steps: [
        s(
          "Slant $=\\sqrt{3.5^2+1.2^2}=3.7$",
          "Pythagoras (or read from the diagram).",
          "B1",
        ),
        s(
          "Roof $=\\frac{22}{7}\\times3.5\\times3.7=40.7\\ \\mathrm{m}^2$",
          "$\\pi rl$.",
          "M1",
        ),
        s("$40.7\\times250=10\\,175$", "Cost.", "A1"),
      ],
    }),
    vq({
      key: "cs9-sa-5",
      difficulty: "standard",
      prompt: "Find the total surface area of the L-shaped block.",
      diagram: lBlock,
      answer: { type: "numeric", value: 316, unit: "cm²" },
      finalAnswer: "$316\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Two L-shaped ends $=2\\times68=136$",
          "Cross-section $10\\times8-4\\times3$.",
          "M1",
        ),
        s(
          "Perimeter of L $=10+5+4+3+6+8=36$; sides $=36\\times5=180$",
          "The rectangles all round.",
          "M1",
        ),
        s("$136+180=316$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "cs9-sa-6",
      difficulty: "standard",
      prompt:
        "The trapezium trough is a closed, solid block. Find its total surface area. Its sloping sides are 0.5 m wide.",
      diagram: trapTrough(),
      answer: { type: "numeric", value: 6.32, unit: "m²", tolerance: 0.01 },
      finalAnswer: "$6.32\\ \\mathrm{m}^2$",
      steps: [
        s("Ends $=2\\times0.36=0.72$", "Two trapezium ends.", "M1"),
        s(
          "Perimeter $=1.2+0.6+0.5+0.5=2.8$; $2.8\\times2=5.6$",
          "Four rectangles along the length.",
          "M1",
        ),
        s("$0.72+5.6=6.32$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "cs9-sa-7",
      difficulty: "advanced",
      prompt:
        "The same trough is made open at the top from metal sheet costing KSh 600 per square metre. Find the cost of the metal. (Sloping sides 0.5 m.)",
      diagram: trapTrough("Open at the top."),
      answer: { type: "numeric", value: 2352, unit: "KSh" },
      finalAnswer: "KSh 2,352",
      steps: [
        s(
          "Closed area $=6.32$; top $=1.2\\times2=2.4$",
          "Remove the missing top.",
          "M1",
        ),
        s("$6.32-2.4=3.92\\ \\mathrm{m}^2$", "Metal needed.", "A1"),
        s("$3.92\\times600=2\\,352$", "Cost.", "B1"),
      ],
    }),
  ],
});

export const compositeSolids9: GradeExtras = {
  measurements: {
    concepts: {
      "volume-of-solids": [compositeVolume],
      area: [compositeSurface],
    },
  },
};
