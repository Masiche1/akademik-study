import type { SolidDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, s, vq } from "./_helpers.ts";

/* Open, closed and hollow solids: surface area (Grade 8) and volume of hollow solids (Grade 9) */

type Labels = NonNullable<SolidDiagram["labels"]>;
type Variant = SolidDiagram["variant"];

const solid = (
  shape: SolidDiagram["shape"],
  labels: Labels,
  variant?: Variant,
  caption?: string,
  dims?: number[],
): SolidDiagram => ({
  type: "solid",
  shape,
  labels,
  ...(variant ? { variant } : {}),
  ...(caption ? { caption } : {}),
  ...(dims ? { dims } : {}),
});

const box = (
  l: number,
  w: number,
  h: number,
  variant?: Variant,
  caption?: string,
  unit = "cm",
) =>
  solid(
    "cuboid",
    { length: `${l} ${unit}`, width: `${w} ${unit}`, height: `${h} ${unit}` },
    variant,
    caption,
    [l, w, h],
  );

/* ------------------------------------------------------------------ */
/* Grade 8: surface area of open, closed and hollow solids             */
/* ------------------------------------------------------------------ */

const surfaceOpenClosed = makeConcept({
  slug: "surface-area-open-closed-hollow-solids",
  title: "Surface area of open, closed and hollow solids",
  summary:
    "Decide which faces are really there before adding areas: closed boxes, open boxes, open tanks, pipes and hollow pipes.",
  lesson: {
    objectives: [
      "Tell apart closed solids, solids open at the top and solids open at both ends",
      "Find the surface area of open and closed cuboids and cylinders",
      "Find the total surface area of a hollow pipe (outside, inside and the two rings)",
    ],
    explanation: [
      "Before using a formula, picture the real object and list the faces it has. A closed box has 6 faces. A box with no lid has 5. A tin with no lid has a base and a curved surface. A pipe open at both ends has only its curved surface.",
      "In the diagrams, a grey shaded top means the solid is open there and you can see inside it.",
      "A hollow pipe has thickness. Its total surface area is the outer curved surface $2\\pi Rh$, the inner curved surface $2\\pi rh$, and two ring-shaped ends, each $\\pi(R^2-r^2)$.",
    ],
    keyFacts: [
      {
        title: "Cuboid",
        statement: "Closed: $2(lw+lh+wh)$. Open top: $lw+2(lh+wh)$.",
      },
      {
        title: "Cylinder",
        statement:
          "Closed: $2\\pi r^2+2\\pi rh$. Open top: $\\pi r^2+2\\pi rh$. Open both ends: $2\\pi rh$.",
      },
      {
        title: "Hollow pipe",
        statement: "$2\\pi Rh+2\\pi rh+2\\pi(R^2-r^2)$.",
      },
    ],
    workedExample: {
      problem:
        "A box with no lid measures 8 cm by 5 cm by 4 cm high. Find the area of card needed to make it.",
      diagram: box(
        8,
        5,
        4,
        "openTop",
        "Open box: the grey top shows there is no lid.",
      ),
      steps: [
        "Faces: base, front, back, left and right (no lid).",
        "Base $=8\\times5=40$.",
        "Front and back $=2\\times8\\times4=64$; left and right $=2\\times5\\times4=40$.",
        "Total $=40+64+40=144$.",
      ],
      answer: "$144\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the closed-solid formula for a container with no lid",
      "Adding circular ends to a pipe that is open at both ends",
      "Forgetting the inside surface and the two rings of a hollow pipe",
    ],
    realLifeLink:
      "A fundi making a water tank with no lid from metal sheet only pays for the faces that are actually there.",
    diagrams: [
      solid(
        "cylinder",
        { radius: "r", height: "h" },
        "openTop",
        "Open-top cylinder (tin with no lid): base + curved surface.",
      ),
      solid(
        "cylinder",
        { radius: "R", innerRadius: "r", height: "h" },
        "hollow",
        "Hollow pipe: outer and inner curved surfaces, plus two rings.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "List the faces",
      statement: "Name every face the object really has before adding areas.",
    },
    {
      kind: "formula",
      title: "Ring area",
      statement: "$\\pi(R^2-r^2)$, the end of a hollow pipe.",
    },
  ],
  questions: [
    vq({
      key: "oh8-sa-1",
      difficulty: "foundation",
      prompt:
        "A closed box measures 8 cm by 5 cm by 4 cm. Find its total surface area.",
      diagram: box(8, 5, 4),
      answer: { type: "numeric", value: 184, unit: "cm²" },
      finalAnswer: "$184\\ \\mathrm{cm}^2$",
      steps: [
        s("$lw=40$, $lh=32$, $wh=20$", "Three different face areas.", "M1"),
        s("$2(40+32+20)=184$", "Two of each face.", "A1"),
      ],
    }),
    vq({
      key: "oh8-sa-2",
      difficulty: "foundation",
      prompt:
        "The same box, 8 cm by 5 cm by 4 cm, is made with no lid. Find its surface area.",
      diagram: box(8, 5, 4, "openTop", "Open at the top."),
      answer: { type: "numeric", value: 144, unit: "cm²" },
      finalAnswer: "$144\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Closed area $=184$; lid $=8\\times5=40$",
          "Remove the missing face.",
          "M1",
        ),
        s("$184-40=144$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "oh8-sa-3",
      difficulty: "foundation",
      prompt:
        "A cylindrical water tank is open at the top. Which expression gives the area of metal needed?",
      diagram: solid("cylinder", { radius: "r", height: "h" }, "openTop"),
      answer: {
        type: "mcq",
        options: [
          "$\\pi r^2+2\\pi rh$",
          "$2\\pi r^2+2\\pi rh$",
          "$2\\pi rh$",
          "$\\pi r^2h$",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$\\pi r^2+2\\pi rh$",
      steps: [
        s(
          "One circular base and the curved surface",
          "No lid, so only one circle.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "oh8-sa-4",
      difficulty: "standard",
      prompt:
        "A tin with no lid has radius 7 cm and height 15 cm. Find the area of metal used. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "cylinder",
        { radius: "7 cm", height: "15 cm" },
        "openTop",
        "Open at the top.",
      ),
      answer: { type: "numeric", value: 814, unit: "cm²" },
      finalAnswer: "$814\\ \\mathrm{cm}^2$",
      steps: [
        s("Base $=\\frac{22}{7}\\times7^2=154$", "One circle only.", "M1"),
        s(
          "Curved $=2\\times\\frac{22}{7}\\times7\\times15=660$",
          "$2\\pi rh$.",
          "M1",
        ),
        s("$154+660=814$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "oh8-sa-5",
      difficulty: "standard",
      prompt:
        "A thin pipe, open at both ends, has radius 3.5 cm and length 20 cm. Find its outer surface area. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "cylinder",
        { radius: "3.5 cm", height: "20 cm" },
        "openEnds",
        "Open at both ends.",
      ),
      answer: { type: "numeric", value: 440, unit: "cm²" },
      finalAnswer: "$440\\ \\mathrm{cm}^2$",
      steps: [
        s("Only the curved surface: $2\\pi rh$", "No ends.", "M1"),
        s("$2\\times\\frac{22}{7}\\times3.5\\times20=440$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "oh8-sa-6",
      difficulty: "standard",
      prompt:
        "A closed cylinder has radius 3.5 cm and height 20 cm. How much more material does it need than a pipe of the same size open at both ends? Use $\\pi=\\frac{22}{7}$.",
      diagram: solid("cylinder", { radius: "3.5 cm", height: "20 cm" }),
      answer: { type: "numeric", value: 77, unit: "cm²" },
      finalAnswer: "$77\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "The difference is the two ends: $2\\pi r^2$",
          "The curved surface is the same.",
          "M1",
        ),
        s("$2\\times\\frac{22}{7}\\times3.5^2=77$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "oh8-sa-7",
      difficulty: "advanced",
      prompt:
        "An open-top rectangular tank is 2 m long, 1.5 m wide and 1 m high. Metal sheet costs KSh 450 per square metre. Find the cost of the metal.",
      diagram: box(2, 1.5, 1, "openTop", "Open at the top.", "m"),
      answer: { type: "numeric", value: 4500, unit: "KSh" },
      finalAnswer: "KSh 4,500",
      steps: [
        s("Base $=2\\times1.5=3$", "One base, no lid.", "M1"),
        s(
          "Sides $=2\\times1\\times(2+1.5)=7$; total $=10\\ \\mathrm{m}^2$",
          "Four side faces.",
          "M1",
        ),
        s("$10\\times450=4500$", "Cost.", "A1"),
      ],
    }),
    vq({
      key: "oh8-sa-8",
      difficulty: "advanced",
      prompt:
        "A hollow pipe is 10 cm long with outer radius 7 cm and inner radius 3.5 cm. Find its total surface area (outside, inside and both ends). Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "cylinder",
        { radius: "R = 7 cm", innerRadius: "r = 3.5 cm", height: "10 cm" },
        "hollow",
      ),
      answer: { type: "numeric", value: 891, unit: "cm²" },
      finalAnswer: "$891\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "Outer $=2\\times\\frac{22}{7}\\times7\\times10=440$",
          "$2\\pi Rh$.",
          "M1",
        ),
        s(
          "Inner $=2\\times\\frac{22}{7}\\times3.5\\times10=220$",
          "$2\\pi rh$.",
          "M1",
        ),
        s(
          "Ends $=2\\times\\frac{22}{7}\\times(49-12.25)=231$",
          "Two rings.",
          "M1",
        ),
        s("$440+220+231=891$", "Add.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 9: volume of hollow solids (with mixed surface area)          */
/* ------------------------------------------------------------------ */

const hollowVolume = makeConcept({
  slug: "volume-of-hollow-solids",
  title: "Volume of hollow solids",
  summary:
    "Find the volume of material in pipes, boxes, hollow spheres and bowls by subtracting the inside from the outside.",
  lesson: {
    objectives: [
      "Find the volume of material in a hollow solid as outer volume minus inner volume",
      "Find the inside measurements of a box from its wall thickness",
      "Tell apart the capacity (space inside) and the volume of material",
      "Use the volume of material to find mass from density",
    ],
    explanation: [
      "A hollow solid has an outer surface and an inner surface. The volume of material is the outer volume minus the inner (empty) volume. The capacity is the inner volume only.",
      "Pipe: $V=\\pi(R^2-r^2)h$. Hollow sphere: $V=\\frac{4}{3}\\pi(R^3-r^3)$. Hemispherical bowl: $V=\\frac{2}{3}\\pi(R^3-r^3)$.",
      "For a box made of wood of thickness $t$, subtract $2t$ from each outer measurement for a closed box. For an open box, subtract $2t$ from the length and width but only $t$ from the height (there is a bottom but no top).",
    ],
    keyFacts: [
      { title: "Material", statement: "Outer volume $-$ inner volume." },
      { title: "Capacity", statement: "Inner volume only (what it can hold)." },
      {
        title: "Mass",
        statement: "Mass $=$ density $\\times$ volume of material.",
      },
    ],
    workedExample: {
      problem:
        "A pipe 21 cm long has outer radius 7 cm and inner radius 5 cm. Find the volume of material. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "cylinder",
        { radius: "R = 7 cm", innerRadius: "r = 5 cm", height: "21 cm" },
        "hollow",
      ),
      steps: [
        "$V=\\pi(R^2-r^2)h$.",
        "$=\\frac{22}{7}\\times(49-25)\\times21$.",
        "$=\\frac{22}{7}\\times24\\times21=1584$.",
      ],
      answer: "$1584\\ \\mathrm{cm}^3$",
    },
    commonMistakes: [
      "Using $\\pi(R-r)^2h$ instead of $\\pi(R^2-r^2)h$",
      "Subtracting the thickness only once from each measurement of a closed box",
      "Giving the capacity when the volume of material is asked for",
    ],
    realLifeLink:
      "Plumbers and welders estimate the mass of steel pipes from the volume of metal, and potters work out how much clay a bowl needs.",
    diagrams: [
      solid(
        "sphere",
        { radius: "R", innerRadius: "r" },
        "hollow",
        "Hollow sphere: the dashed circle is the hidden inner surface.",
      ),
      solid(
        "hemisphere",
        { radius: "R", innerRadius: "r" },
        "hollow",
        "Hemispherical bowl: outer radius R, inner radius r.",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Pipe", statement: "$V=\\pi(R^2-r^2)h$." },
    {
      kind: "formula",
      title: "Hollow sphere",
      statement: "$V=\\frac{4}{3}\\pi(R^3-r^3)$.",
    },
    {
      kind: "formula",
      title: "Bowl",
      statement: "$V=\\frac{2}{3}\\pi(R^3-r^3)$.",
    },
  ],
  questions: [
    vq({
      key: "oh9-vol-1",
      difficulty: "foundation",
      prompt:
        "A pipe is 21 cm long with outer radius 7 cm and inner radius 5 cm. Find the volume of material. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "cylinder",
        { radius: "R = 7 cm", innerRadius: "r = 5 cm", height: "21 cm" },
        "hollow",
      ),
      answer: { type: "numeric", value: 1584, unit: "cm³" },
      finalAnswer: "$1584\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "$\\frac{22}{7}\\times(7^2-5^2)\\times21$",
          "$\\pi(R^2-r^2)h$.",
          "M1",
        ),
        s("$=1584$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "oh9-vol-2",
      difficulty: "foundation",
      prompt: "For a hollow solid, which is the volume of material?",
      answer: {
        type: "mcq",
        options: [
          "Outer volume minus inner volume",
          "Outer volume plus inner volume",
          "Inner volume only",
          "Outer surface area minus inner surface area",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Outer volume minus inner volume",
      steps: [s("The empty inside is not material", "Subtract it.", "B1")],
    }),
    vq({
      key: "oh9-vol-3",
      difficulty: "standard",
      prompt:
        "A closed wooden box has outer measurements 10 cm by 8 cm by 6 cm. The wood is 1 cm thick. Find the volume of wood.",
      diagram: box(10, 8, 6, undefined, "Closed box, wood 1 cm thick."),
      answer: { type: "numeric", value: 288, unit: "cm³" },
      finalAnswer: "$288\\ \\mathrm{cm}^3$",
      steps: [
        s("Outer $=10\\times8\\times6=480$", "Outside volume.", "M1"),
        s(
          "Inner $=8\\times6\\times4=192$",
          "Subtract 2 cm from each measurement.",
          "M1",
        ),
        s("$480-192=288$", "Material.", "A1"),
      ],
    }),
    vq({
      key: "oh9-vol-4",
      difficulty: "standard",
      prompt:
        "An open wooden box (no lid) has outer measurements 12 cm by 10 cm by 8 cm high. The wood is 1 cm thick. Find the volume of wood.",
      diagram: box(12, 10, 8, "openTop", "Open box, wood 1 cm thick."),
      answer: { type: "numeric", value: 400, unit: "cm³" },
      finalAnswer: "$400\\ \\mathrm{cm}^3$",
      steps: [
        s("Outer $=12\\times10\\times8=960$", "Outside volume.", "M1"),
        s(
          "Inner $=10\\times8\\times7=560$",
          "Height loses only 1 cm: there is a bottom but no lid.",
          "M1",
        ),
        s("$960-560=400$", "Material.", "A1"),
      ],
    }),
    vq({
      key: "oh9-vol-5",
      difficulty: "standard",
      prompt:
        "A hollow metal ball has outer radius 6 cm and inner radius 3 cm. Find the volume of metal, to 1 decimal place. Use $\\pi=3.142$.",
      diagram: solid(
        "sphere",
        { radius: "R = 6 cm", innerRadius: "r = 3 cm" },
        "hollow",
      ),
      answer: { type: "numeric", value: 791.8, unit: "cm³", tolerance: 0.1 },
      finalAnswer: "$791.8\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "$\\frac{4}{3}\\times3.142\\times(216-27)$",
          "$\\frac{4}{3}\\pi(R^3-r^3)$.",
          "M1",
        ),
        s("$=\\frac{4}{3}\\times3.142\\times189$", "Cubes.", "M1"),
        s("$=791.8$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "oh9-vol-6",
      difficulty: "standard",
      prompt:
        "A hemispherical bowl has outer radius 7 cm and inner radius 6 cm. Find (a) the volume of material and (b) its capacity. Give the volume of material to 1 decimal place. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "hemisphere",
        { radius: "R = 7 cm", innerRadius: "r = 6 cm" },
        "hollow",
      ),
      answer: { type: "numeric", value: 266.1, unit: "cm³", tolerance: 0.1 },
      finalAnswer: "(a) $266.1\\ \\mathrm{cm}^3$, (b) $452.6\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "$\\frac{2}{3}\\times\\frac{22}{7}\\times(343-216)=266.1$",
          "Outer minus inner hemisphere.",
          "M1 A1",
        ),
        s(
          "Capacity $=\\frac{2}{3}\\times\\frac{22}{7}\\times216=452.6$",
          "Inner volume only.",
          "B1",
        ),
      ],
      notes: ["Enter part (a) as the answer."],
    }),
    vq({
      key: "oh9-vol-7",
      difficulty: "advanced",
      prompt:
        "A steel pipe 70 cm long has outer radius 4 cm and inner radius 3 cm. Steel has density 8 g/cm³. Find the mass of the pipe in kilograms. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "cylinder",
        { radius: "R = 4 cm", innerRadius: "r = 3 cm", height: "70 cm" },
        "hollow",
      ),
      answer: { type: "numeric", value: 12.32, unit: "kg", tolerance: 0.01 },
      finalAnswer: "$12.32$ kg",
      steps: [
        s(
          "$V=\\frac{22}{7}\\times(16-9)\\times70=1540$",
          "Volume of steel.",
          "M1",
        ),
        s("Mass $=1540\\times8=12320$ g", "Density times volume.", "M1"),
        s("$=12.32$ kg", "Divide by 1000.", "A1"),
      ],
    }),
    vq({
      key: "oh9-vol-8",
      difficulty: "advanced",
      prompt:
        "Mixed: the hemispherical bowl (outer radius 7 cm, inner radius 6 cm) is to be painted all over: outside, inside and the flat rim. Find the area painted, to 1 decimal place. Use $\\pi=\\frac{22}{7}$.",
      diagram: solid(
        "hemisphere",
        { radius: "R = 7 cm", innerRadius: "r = 6 cm" },
        "hollow",
      ),
      answer: { type: "numeric", value: 575.1, unit: "cm²", tolerance: 0.1 },
      finalAnswer: "$575.1\\ \\mathrm{cm}^2$",
      steps: [
        s("Outside $=2\\pi R^2=308$", "Curved half of a sphere.", "M1"),
        s("Inside $=2\\pi r^2=226.3$", "Inner curved surface.", "M1"),
        s("Rim $=\\pi(R^2-r^2)=40.9$", "Ring.", "M1"),
        s("$308+226.3+40.9=575.1$ (to 1 d.p.)", "Add.", "A1"),
      ],
    }),
    vq({
      key: "oh9-vol-9",
      difficulty: "advanced",
      prompt:
        "Mixed: which of these needs the most material? All have radius 7 cm and height 10 cm. Use $\\pi=\\frac{22}{7}$.",
      answer: {
        type: "mcq",
        options: [
          "A closed cylinder",
          "A tin with no lid",
          "A pipe open at both ends",
          "They all need the same",
        ],
        correctIndex: 0,
      },
      finalAnswer: "The closed cylinder ($748\\ \\mathrm{cm}^2$)",
      steps: [
        s("Curved surface $=440$ for all three", "$2\\pi rh$.", "M1"),
        s(
          "Closed $=440+308=748$; no lid $=440+154=594$; pipe $=440$",
          "Add the ends that exist.",
          "A1",
        ),
      ],
    }),
  ],
});

export const openHollow8: GradeExtras = {
  measurements: { concepts: { "surface-area": [surfaceOpenClosed] } },
};
export const openHollow9: GradeExtras = {
  measurements: { concepts: { "volume-of-solids": [hollowVolume] } },
};
