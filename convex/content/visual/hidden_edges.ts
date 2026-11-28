import type { GradeExtras } from "../types.ts";
import { makeConcept, s, vq } from "./_helpers.ts";
import { cuboid, inner, pyramid, triPrism } from "./_solids3d.ts";

/* ------------------------------------------------------------------ */
/* Grade 6: faces, edges and vertices with hidden edges                */
/* ------------------------------------------------------------------ */

const countingParts = makeConcept({
  slug: "faces-edges-vertices-hidden-edges",
  title: "Faces, edges and vertices (hidden edges)",
  summary:
    "Count the faces, edges and corners of solids, including the hidden ones shown by dashed lines.",
  lesson: {
    objectives: [
      "Know that dashed lines show edges hidden at the back",
      "Count faces, edges and vertices of cuboids, pyramids and prisms",
      "Check counts using the rule F + V − E = 2",
    ],
    explanation: [
      "A drawing of a solid on flat paper cannot show its back. Mathematicians draw the edges you cannot see as dashed lines, so the whole shape can still be counted.",
      "A face is a flat surface, an edge is where two faces meet and a vertex is a corner where edges meet. Count the dashed edges too: they are real edges at the back.",
      "For these solids, faces $+$ vertices $-$ edges $=2$. Use it to check your counting.",
    ],
    keyFacts: [
      { title: "Dashed line", statement: "An edge hidden behind the solid." },
      { title: "Cuboid", statement: "6 faces, 12 edges, 8 vertices." },
      { title: "Check", statement: "$F+V-E=2$." },
    ],
    workedExample: {
      problem: "Count the edges of the cuboid, including hidden ones.",
      diagram: cuboid(6, 3, 3, {
        caption: "Dashed lines are edges at the back.",
      }),
      steps: [
        "Top face: 4 edges. Bottom face: 4 edges (2 of them dashed).",
        "Upright edges: 4 (1 dashed).",
        "Total $4+4+4=12$ edges.",
      ],
      answer: "$12$ edges",
    },
    commonMistakes: [
      "Ignoring the dashed edges",
      "Counting the same edge twice",
      "Calling a corner an edge",
    ],
    realLifeLink:
      "Carpenters read drawings with dashed lines to know where hidden joints of a box or cupboard are.",
    diagrams: [
      pyramid(6, 5, 6, {
        caption: "Square-based pyramid: the dashed edges are at the back.",
      }),
      triPrism(6, 4, 7, 3, {
        caption: "Triangular prism: one corner (D) is hidden at the back.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Hidden edges",
      statement: "Edges that cannot be seen are drawn as dashed lines.",
    },
    {
      kind: "law",
      title: "Euler's rule",
      statement: "Faces $+$ vertices $-$ edges $=2$.",
    },
  ],
  questions: [
    vq({
      key: "w6-parts-1",
      difficulty: "foundation",
      prompt:
        "How many edges of this cuboid are hidden (drawn as dashed lines)?",
      diagram: cuboid(6, 3, 3),
      answer: { type: "numeric", value: 3 },
      finalAnswer: "$3$ hidden edges",
      steps: [
        s(
          "Dashed edges: $CD$, $DA$ and $DH$",
          "They all meet at the hidden corner D.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "w6-parts-2",
      difficulty: "foundation",
      prompt:
        "How many edges does this square-based pyramid have altogether? Include the dashed ones.",
      diagram: pyramid(6, 5, 6),
      answer: { type: "numeric", value: 8 },
      finalAnswer: "$8$ edges",
      steps: [
        s("Base: 4 edges", "Edges round the square base.", "M1"),
        s(
          "Sloping edges to V: 4, so $4+4=8$",
          "One edge to each base corner.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "w6-parts-3",
      difficulty: "standard",
      prompt:
        "For the triangular prism, how many faces (F), vertices (V) and edges (E) are there?",
      diagram: triPrism(6, 4, 7, 3),
      answer: {
        type: "mcq",
        options: [
          "F = 5, V = 6, E = 9",
          "F = 6, V = 6, E = 9",
          "F = 5, V = 6, E = 8",
          "F = 4, V = 5, E = 9",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$F=5$, $V=6$, $E=9$",
      steps: [
        s(
          "Faces: 2 triangles $+$ 3 rectangles $=5$",
          "Count the flat surfaces.",
          "B1",
        ),
        s("Vertices: 3 at the front $+$ 3 at the back $=6$", "Corners.", "B1"),
        s("Edges: $3+3+3=9$", "Two triangles plus 3 joining edges.", "B1"),
      ],
    }),
    vq({
      key: "w6-parts-4",
      difficulty: "advanced",
      prompt:
        "A solid has 7 faces and 10 vertices. Use $F+V-E=2$ to find its number of edges.",
      diagram: {
        ...triPrism(6, 4, 7, 3),
        caption: "Hint: check the rule first on this prism: 5 + 6 − 9 = 2.",
      },
      answer: { type: "numeric", value: 15 },
      finalAnswer: "$15$ edges",
      steps: [
        s("$7+10-E=2$", "Substitute into the rule.", "M1"),
        s("$E=15$", "Solve.", "A1"),
      ],
      notes: ["A pentagonal prism has 7 faces, 10 vertices and 15 edges."],
    }),
    vq({
      key: "w6-vert-1",
      difficulty: "foundation",
      prompt:
        "How many vertices (corners) does this cuboid have? Remember the hidden corner where the dashed edges meet.",
      diagram: cuboid(6, 3, 3),
      answer: { type: "numeric", value: 8 },
      finalAnswer: "$8$ vertices",
      steps: [
        s(
          "Top face: E, F, G, H (4). Bottom face: A, B, C, D (4)",
          "D is the hidden corner.",
          "M1",
        ),
        s("$4+4=8$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "w6-vert-2",
      difficulty: "foundation",
      prompt:
        "How many vertices of this square-based pyramid are hidden from view?",
      diagram: pyramid(6, 5, 6),
      answer: { type: "numeric", value: 1 },
      finalAnswer: "$1$ hidden vertex ($D$)",
      steps: [
        s(
          "Only $D$ is where dashed edges meet",
          "Hidden corners are where only dashed edges meet.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "w6-vert-3",
      difficulty: "foundation",
      prompt:
        "How many vertices does the square-based pyramid have altogether?",
      diagram: pyramid(6, 5, 6),
      answer: { type: "numeric", value: 5 },
      finalAnswer: "$5$ vertices",
      steps: [
        s("Base corners A, B, C, D: 4", "Square base.", "M1"),
        s("Apex V: 1, so $4+1=5$", "Top point.", "A1"),
      ],
    }),
    vq({
      key: "w6-vert-4",
      difficulty: "standard",
      prompt:
        "Which vertex of the triangular prism is hidden, and how many vertices does the prism have in total?",
      diagram: triPrism(6, 4, 7, 3),
      answer: {
        type: "mcq",
        options: [
          "$D$ is hidden; 6 vertices",
          "$E$ is hidden; 6 vertices",
          "$D$ is hidden; 5 vertices",
          "None is hidden; 9 vertices",
        ],
        correctIndex: 0,
      },
      finalAnswer: "$D$ is hidden; 6 vertices",
      steps: [
        s(
          "The dashed edges $DE$, $DF$ and $AD$ all meet at $D$",
          "Hidden corner.",
          "B1",
        ),
        s(
          "A, B, C at the front and D, E, F at the back: 6",
          "Two triangles.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "w6-vert-5",
      difficulty: "standard",
      prompt:
        "Two of these cuboids are placed side by side to make one longer cuboid. How many vertices does the new cuboid have?",
      diagram: cuboid(6, 3, 3, { caption: "One of the two cuboids." }),
      answer: { type: "numeric", value: 8 },
      finalAnswer: "$8$ vertices",
      steps: [
        s(
          "The joined shape is still a cuboid",
          "The touching faces disappear inside.",
          "M1",
        ),
        s("Every cuboid has 8 vertices", "Same shape, longer.", "A1"),
      ],
      notes: ["A common wrong answer is 16 (adding the two cuboids)."],
    }),
    vq({
      key: "w6-vert-6",
      difficulty: "advanced",
      prompt:
        "A pyramid has a base with 6 sides (a hexagonal pyramid). How many vertices does it have? Check with $F+V-E=2$, given it has 7 faces and 12 edges.",
      diagram: pyramid(6, 5, 6, {
        caption: "A square-based pyramid has 4 + 1 = 5 vertices.",
      }),
      answer: { type: "numeric", value: 7 },
      finalAnswer: "$7$ vertices",
      steps: [
        s(
          "Base corners $6$ $+$ apex $1=7$",
          "Same pattern as the square pyramid.",
          "M1",
        ),
        s("Check: $7+7-12=2$", "Euler's rule holds.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 9: Pythagoras and volume in 3D                                */
/* ------------------------------------------------------------------ */

const spaceDiagonal = cuboid(12, 3, 4, {
  edgeLabels: { AB: "12 cm", BC: "4 cm", CG: "3 cm" },
  extraEdges: [inner("A", "C"), inner("A", "G")],
  faces: [{ points: ["A", "C", "G"] }],
  angles: [{ vertex: "C", from: "A", to: "G", right: true }],
});

const solids3d = makeConcept({
  slug: "pythagoras-and-volume-in-3d",
  title: "Lengths and volumes in 3D solids",
  summary:
    "Use dashed hidden lines to find diagonals, slant edges and volumes of cuboids, pyramids and prisms.",
  lesson: {
    objectives: [
      "Find a hidden diagonal inside a cuboid using Pythagoras twice",
      "Find the slant edge of a pyramid from its height",
      "Find volumes of pyramids and prisms from labelled diagrams",
    ],
    explanation: [
      "Lines inside a solid, such as the space diagonal $AG$ of a cuboid or the height $VO$ of a pyramid, are drawn dashed because they cannot be seen.",
      "To find a space diagonal, first find the diagonal of the base with Pythagoras, then use it with the height in a second right-angled triangle: $AG^2=AB^2+BC^2+CG^2$.",
      "Volume of a pyramid $=\\frac{1}{3}\\times$ base area $\\times$ height. Volume of a prism $=$ cross-section area $\\times$ length.",
    ],
    keyFacts: [
      { title: "Space diagonal", statement: "$d=\\sqrt{l^2+w^2+h^2}$." },
      {
        title: "Pyramid volume",
        statement: "$\\frac{1}{3}\\times$ base area $\\times$ height.",
      },
      {
        title: "Prism volume",
        statement: "Cross-section area $\\times$ length.",
      },
    ],
    workedExample: {
      problem: "Find the length of the space diagonal $AG$ of the cuboid.",
      diagram: spaceDiagonal,
      steps: [
        "Base diagonal: $AC^2=12^2+4^2=160$.",
        "Triangle $ACG$ is right-angled at C: $AG^2=160+3^2=169$.",
        "$AG=\\sqrt{169}=13$ cm.",
      ],
      answer: "$AG=13$ cm",
    },
    commonMistakes: [
      "Using a visible face diagonal instead of the hidden space diagonal",
      "Using the slant height instead of the vertical height in the pyramid formula",
      "Forgetting the $\\frac{1}{3}$ for a pyramid",
    ],
    realLifeLink:
      "A builder checks the longest rod that fits in a store room using the space diagonal.",
  },
  principles: [
    {
      kind: "formula",
      title: "Space diagonal",
      statement: "$d^2=l^2+w^2+h^2$.",
    },
    {
      kind: "formula",
      title: "Pyramid",
      statement: "$V=\\frac{1}{3}Ah$, where $h$ is the vertical height.",
    },
    { kind: "formula", title: "Prism", statement: "$V=A\\times l$." },
  ],
  questions: [
    vq({
      key: "w9-3d-1",
      difficulty: "foundation",
      prompt:
        "Find the length of the hidden diagonal $AC$ of the base of the cuboid.",
      diagram: cuboid(8, 5, 6, {
        edgeLabels: { AB: "8 cm", BC: "6 cm", BF: "5 cm" },
        extraEdges: [inner("A", "C")],
      }),
      answer: { type: "numeric", value: 10, unit: "cm" },
      finalAnswer: "$AC=10$ cm",
      steps: [
        s("$AC^2=8^2+6^2=100$", "Pythagoras on the base ABCD.", "M1"),
        s("$AC=10$", "Square root.", "A1"),
      ],
    }),
    vq({
      key: "w9-3d-2",
      difficulty: "standard",
      prompt: "Find the length of the space diagonal $AG$.",
      diagram: spaceDiagonal,
      answer: { type: "numeric", value: 13, unit: "cm" },
      finalAnswer: "$AG=13$ cm",
      steps: [
        s("$AC^2=12^2+4^2=160$", "Diagonal of the base.", "M1"),
        s("$AG^2=160+3^2=169$", "Right angle at C in triangle ACG.", "M1"),
        s("$AG=13$", "Square root.", "A1"),
      ],
    }),
    vq({
      key: "w9-3d-3",
      difficulty: "standard",
      prompt:
        "VABCD is a right pyramid on a rectangular base. Its vertical height $VO$ is 12 cm. Find its volume.",
      diagram: pyramid(8, 12, 6, {
        showHeight: true,
        edgeLabels: { AB: "8 cm", BC: "6 cm", VO: "12 cm" },
      }),
      answer: { type: "numeric", value: 192, unit: "cm³" },
      finalAnswer: "$192\\ \\mathrm{cm}^3$",
      steps: [
        s("Base area $=8\\times6=48$", "Rectangle base.", "M1"),
        s(
          "$\\frac{1}{3}\\times48\\times12$",
          "Pyramid formula with the vertical height.",
          "M1",
        ),
        s("$=192$", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "w9-3d-4",
      difficulty: "advanced",
      prompt:
        "For the same pyramid (base 8 cm by 6 cm, height $VO=12$ cm), find the length of the slant edge $VA$.",
      diagram: pyramid(8, 12, 6, {
        showHeight: true,
        edgeLabels: { AB: "8 cm", BC: "6 cm", VO: "12 cm" },
        extraEdges: [inner("A", "C")],
        faces: [{ points: ["A", "O", "V"] }],
        angles: [{ vertex: "O", from: "A", to: "V", right: true }],
      }),
      answer: { type: "numeric", value: 13, unit: "cm" },
      finalAnswer: "$VA=13$ cm",
      steps: [
        s(
          "$AC=\\sqrt{8^2+6^2}=10$, so $AO=5$",
          "O is the midpoint of the base diagonal.",
          "M1",
        ),
        s("$VA^2=5^2+12^2=169$", "Right angle at O in triangle AOV.", "M1"),
        s("$VA=13$", "Square root.", "A1"),
      ],
    }),
    vq({
      key: "w9-3d-5",
      difficulty: "standard",
      prompt: "The triangular prism has a right angle at A. Find its volume.",
      diagram: triPrism(6, 8, 10, 0, {
        edgeLabels: { AB: "6 cm", CA: "8 cm", BE: "10 cm" },
        angles: [{ vertex: "A", from: "B", to: "C", right: true }],
      }),
      answer: { type: "numeric", value: 240, unit: "cm³" },
      finalAnswer: "$240\\ \\mathrm{cm}^3$",
      steps: [
        s(
          "Cross-section $=\\frac{1}{2}\\times6\\times8=24$",
          "Area of the right-angled triangle.",
          "M1",
        ),
        s("$24\\times10=240$", "Area times length.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 10: angle between a line and a plane                          */
/* ------------------------------------------------------------------ */

const lineAndPlane = cuboid(8, 5, 6, {
  edgeLabels: { AB: "8 cm", BC: "6 cm", CG: "5 cm" },
  extraEdges: [inner("A", "C"), inner("A", "G")],
  faces: [{ points: ["A", "C", "G"] }],
  angles: [
    { vertex: "A", from: "C", to: "G", label: "θ" },
    { vertex: "C", from: "A", to: "G", right: true },
  ],
});

const squarePyramid = pyramid(8, 6, 8, {
  showHeight: true,
  edgeLabels: { AB: "8 cm", BC: "8 cm", VO: "6 cm" },
  extraEdges: [inner("A", "C")],
  faces: [{ points: ["A", "O", "V"] }],
  angles: [
    { vertex: "A", from: "O", to: "V", label: "θ" },
    { vertex: "O", from: "A", to: "V", right: true },
  ],
});

const trig3d = makeConcept({
  slug: "angles-in-3d-solids",
  title: "Angles in 3D: lines and planes",
  summary:
    "Find the angle between a line and a plane in cuboids and pyramids using hidden right-angled triangles.",
  lesson: {
    objectives: [
      "Identify the projection of a line on a plane",
      "Pick out the right-angled triangle inside a solid",
      "Use trigonometry to find the angle between a line and a plane",
    ],
    explanation: [
      "The angle between a line and a plane is the angle between the line and its projection (its 'shadow') on the plane. For the space diagonal $AG$ and the base $ABCD$, the projection is the base diagonal $AC$.",
      "The lines $AC$ and $AG$ are inside the solid, so they are dashed. Triangle $ACG$ is right-angled at C because $CG$ is vertical.",
      "Find the sides of this triangle with Pythagoras, then use $\\tan\\theta=\\dfrac{\\text{opposite}}{\\text{adjacent}}$ (or sine or cosine).",
    ],
    keyFacts: [
      {
        title: "Projection",
        statement:
          "Drop a perpendicular from the line to the plane; join the foot to where the line meets the plane.",
      },
      {
        title: "Right angle",
        statement: "The vertical edge or height meets the base at $90^\\circ$.",
      },
      {
        title: "Angle",
        statement: "Use SOH CAH TOA in the right-angled triangle.",
      },
    ],
    workedExample: {
      problem:
        "Find the angle $\\theta$ between the diagonal $AG$ and the base $ABCD$.",
      diagram: lineAndPlane,
      steps: [
        "$AC=\\sqrt{8^2+6^2}=10$ cm.",
        "In triangle ACG, $\\tan\\theta=\\dfrac{CG}{AC}=\\dfrac{5}{10}$.",
        "$\\theta=\\tan^{-1}0.5=26.6^\\circ$.",
      ],
      answer: "$\\theta\\approx26.6^\\circ$",
    },
    commonMistakes: [
      "Using a visible edge such as $AB$ instead of the projection $AC$",
      "Putting the right angle at the wrong corner",
      "Using the slant edge as the height of a pyramid",
    ],
    realLifeLink:
      "Engineers find the angle of a support cable to the ground, a 3D line meeting a plane.",
  },
  principles: [
    {
      kind: "definition",
      title: "Line and plane",
      statement:
        "The angle between a line and a plane is the angle between the line and its projection on the plane.",
    },
    {
      kind: "formula",
      title: "Tangent",
      statement: "$\\tan\\theta=\\dfrac{\\text{opposite}}{\\text{adjacent}}$.",
    },
  ],
  questions: [
    vq({
      key: "w10-3d-1",
      difficulty: "foundation",
      prompt: "Which line is the projection of $AG$ on the base $ABCD$?",
      diagram: cuboid(8, 5, 6, { extraEdges: [inner("A", "G")] }),
      answer: {
        type: "mcq",
        options: ["$AC$", "$AB$", "$AD$", "$CG$"],
        correctIndex: 0,
      },
      finalAnswer: "$AC$",
      steps: [
        s(
          "G is directly above C, so the shadow of $AG$ on the base runs from A to C",
          "Drop a perpendicular from G to the base.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "w10-3d-2",
      difficulty: "standard",
      prompt:
        "Find the angle $\\theta$ between the diagonal $AG$ and the base $ABCD$, to 1 decimal place.",
      diagram: lineAndPlane,
      answer: { type: "numeric", value: 26.6, unit: "°", tolerance: 0.1 },
      finalAnswer: "$\\theta=26.6^\\circ$",
      steps: [
        s("$AC=\\sqrt{8^2+6^2}=10$", "Projection on the base.", "M1"),
        s(
          "$\\tan\\theta=\\dfrac{5}{10}$",
          "Opposite over adjacent in triangle ACG.",
          "M1",
        ),
        s("$\\theta=26.6^\\circ$", "Inverse tangent.", "A1"),
      ],
    }),
    vq({
      key: "w10-3d-3",
      difficulty: "standard",
      prompt:
        "VABCD is a right pyramid on a square base of side 8 cm, with height $VO=6$ cm. Find the angle $\\theta$ between the edge $VA$ and the base, to 1 decimal place.",
      diagram: squarePyramid,
      answer: { type: "numeric", value: 46.7, unit: "°", tolerance: 0.1 },
      finalAnswer: "$\\theta=46.7^\\circ$",
      steps: [
        s(
          "$AC=\\sqrt{8^2+8^2}=11.31$, so $AO=5.657$",
          "O is the middle of the base diagonal.",
          "M1",
        ),
        s(
          "$\\tan\\theta=\\dfrac{6}{5.657}$",
          "Right angle at O in triangle AOV.",
          "M1",
        ),
        s("$\\theta=46.7^\\circ$", "Inverse tangent.", "A1"),
      ],
    }),
    vq({
      key: "w10-3d-4",
      difficulty: "advanced",
      prompt:
        "A right pyramid has a rectangular base 8 cm by 6 cm and height $VO=12$ cm. Find the angle between $VA$ and the base, to 1 decimal place.",
      diagram: pyramid(8, 12, 6, {
        showHeight: true,
        edgeLabels: { AB: "8 cm", BC: "6 cm", VO: "12 cm" },
        extraEdges: [inner("A", "C")],
        angles: [{ vertex: "A", from: "O", to: "V", label: "θ" }],
      }),
      answer: { type: "numeric", value: 67.4, unit: "°", tolerance: 0.1 },
      finalAnswer: "$\\theta=67.4^\\circ$",
      steps: [
        s("$AC=10$, so $AO=5$", "Half the base diagonal.", "M1"),
        s(
          "$\\tan\\theta=\\dfrac{12}{5}$",
          "Triangle AOV is right-angled at O.",
          "M1",
        ),
        s("$\\theta=67.4^\\circ$", "Inverse tangent.", "A1"),
      ],
      solution: pyramid(8, 12, 6, {
        showHeight: true,
        edgeLabels: { VO: "12 cm" },
        extraEdges: [{ ...inner("A", "O"), label: "5 cm" }],
        faces: [{ points: ["A", "O", "V"] }],
        angles: [
          { vertex: "A", from: "O", to: "V", label: "67.4°" },
          { vertex: "O", from: "A", to: "V", right: true },
        ],
      }),
    }),
  ],
});

export const hidden6: GradeExtras = {
  geometry: { concepts: { "three-dimensional-objects": [countingParts] } },
};
export const hidden9: GradeExtras = {
  measurements: { concepts: { "volume-of-solids": [solids3d] } },
};
export const hidden10: GradeExtras = {
  "measurements-and-geometry": { concepts: { trigonometry: [trig3d] } },
};
