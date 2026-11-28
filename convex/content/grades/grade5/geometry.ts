import type { StrandSeed } from "../../types.ts";
import { concept } from "./_shared.ts";

const lines = concept({
  slug: "lines-parallel-perpendicular-intersecting",
  title: "Lines: parallel, perpendicular and intersecting",
  summary:
    "Identify and describe parallel, perpendicular and intersecting lines in shapes and familiar settings.",
  principles: [
    {
      kind: "definition",
      title: "Parallel lines",
      statement:
        "Parallel lines remain the same distance apart and do not meet.",
    },
    {
      kind: "definition",
      title: "Perpendicular lines",
      statement:
        "Perpendicular lines meet to form a right angle of $90^\\circ$.",
    },
    {
      kind: "definition",
      title: "Intersecting lines",
      statement: "Intersecting lines cross or meet at a point.",
    },
  ],
  lesson: {
    objectives: [
      "Recognise parallel and intersecting lines",
      "Identify perpendicular lines by their right angle",
      "Describe line relationships in shapes and the environment",
    ],
    explanation: [
      "A line is straight and extends in both directions. A line segment is a part of a line with two endpoints. In geometry, we describe how two lines relate when they are drawn on the same flat surface.",
      "Parallel lines stay the same distance apart and never meet, even when extended. Opposite sides of a rectangle are parallel.",
      "Intersecting lines meet at a point. When they meet to make a square corner, they are perpendicular; the angle between them is a right angle of $90^\\circ$.",
    ],
    keyFacts: [
      {
        title: "Parallel",
        statement: "Parallel lines do not meet and remain equally far apart.",
      },
      {
        title: "Perpendicular",
        statement: "Perpendicular lines meet at $90^\\circ$.",
      },
      { title: "Intersection", statement: "Intersecting lines share a point." },
    ],
    workedExample: {
      problem:
        "A rectangular classroom window has two pairs of opposite sides. Describe the relationship between one pair of opposite sides and one pair of adjacent sides.",
      steps: [
        "Opposite sides do not meet and remain the same distance apart.",
        "Adjacent sides meet at a square corner of $90^\\circ$.",
        "Therefore, opposite sides are parallel and adjacent sides are perpendicular.",
      ],
      answer: "Opposite sides are parallel; adjacent sides are perpendicular.",
    },
    commonMistakes: [
      "Calling any two lines that do not meet in a short drawing parallel without checking whether they stay the same distance apart",
      "Calling lines perpendicular merely because they intersect",
      "Confusing a line with a line segment",
    ],
    realLifeLink:
      "The opposite edges of a classroom wall and the crossing bars of a window help learners spot parallel and perpendicular lines.",
  },
  questions: [
    {
      key: "g5-geo-lines-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "Which pair of lines will never meet and stays the same distance apart?",
      answer: {
        type: "mcq",
        options: [
          "Intersecting lines",
          "Perpendicular lines",
          "Parallel lines",
          "Curved lines",
        ],
        correctIndex: 2,
      },
      steps: [
        {
          working:
            "Identify the lines that stay equally far apart and do not meet.",
          reasoning: "That is the definition of parallel lines.",
          marks: "A1",
        },
      ],
      finalAnswer: "Parallel lines",
      examinerNotes: [
        "Perpendicular lines meet at a right angle; they do not remain apart.",
      ],
    },
    {
      key: "g5-geo-lines-2",
      difficulty: "standard",
      marks: 2,
      prompt: "How many pairs of parallel sides does a rectangle have?",
      answer: { type: "numeric", value: 2, unit: "pairs" },
      steps: [
        {
          working: "Check each pair of opposite sides.",
          reasoning:
            "Each opposite pair runs in the same direction and does not meet.",
          marks: "M1",
        },
        {
          working: "There are 2 pairs of opposite sides.",
          reasoning: "A rectangle therefore has two pairs of parallel sides.",
          marks: "A1",
        },
      ],
      finalAnswer: "2 pairs",
    },
    {
      key: "g5-geo-lines-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A road map shows two straight roads meeting at a right angle. What is the relationship between the roads, and what is the size of the angle where they meet?",
      answer: {
        type: "text",
        accepted: [
          "perpendicular; 90 degrees",
          "perpendicular lines; 90 degrees",
          "they are perpendicular and meet at 90 degrees",
        ],
      },
      steps: [
        {
          working: "The roads meet, so they are intersecting.",
          reasoning: "Lines that share a point are intersecting.",
          marks: "M1",
        },
        {
          working:
            "Their angle is a right angle, so they are perpendicular and the angle is $90^\\circ$.",
          reasoning: "Perpendicular lines intersect at a right angle.",
          marks: "A1",
        },
      ],
      finalAnswer: "Perpendicular lines; $90^\\circ$",
    },
    {
      key: "g5-geo-lines-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A square garden has sides 8 m long. State how many pairs of parallel sides and how many pairs of perpendicular sides it has. Explain how you know.",
      answer: {
        type: "text",
        accepted: [
          "2 pairs parallel and 4 pairs perpendicular",
          "2 parallel pairs; 4 perpendicular pairs",
          "two pairs parallel and four pairs perpendicular",
        ],
      },
      steps: [
        {
          working: "The two pairs of opposite sides are parallel.",
          reasoning:
            "Opposite sides of a square do not meet and remain the same distance apart.",
          marks: "M1",
        },
        {
          working: "Each of the four corners joins two perpendicular sides.",
          reasoning:
            "Every corner of a square is a right angle, so each adjacent pair is perpendicular.",
          marks: "M1",
        },
        {
          working: "There are 2 parallel pairs and 4 perpendicular pairs.",
          reasoning:
            "Count each opposite pair once and each of the four corner pairs once.",
          marks: "A1",
        },
      ],
      finalAnswer:
        "2 pairs of parallel sides and 4 pairs of perpendicular sides",
    },
  ],
});

const angles = concept({
  slug: "angles-types-and-turns",
  title: "Angles: types, turns and measuring",
  summary:
    "Recognise, compare and measure right, acute and obtuse angles using a right angle and a protractor.",
  principles: [
    {
      kind: "definition",
      title: "Right angle",
      statement: "A right angle measures exactly $90^\\circ$.",
    },
    {
      kind: "definition",
      title: "Acute and obtuse angles",
      statement:
        "An acute angle is less than $90^\\circ$; an obtuse angle is greater than $90^\\circ$ and less than $180^\\circ$.",
    },
    {
      kind: "convention",
      title: "Protractor reading",
      statement:
        "Place the protractor centre on the vertex and align its baseline with one arm; read where the other arm crosses the scale.",
    },
  ],
  lesson: {
    objectives: [
      "Recognise acute, right and obtuse angles",
      "Compare angles by size",
      "Measure an angle using a protractor",
    ],
    explanation: [
      "An angle is formed when two straight arms meet at a common endpoint called the vertex. The amount of turn between the arms tells the angle's size.",
      "A square corner is a right angle of $90^\\circ$. An acute angle is smaller than a right angle, while an obtuse angle is larger than a right angle but smaller than a straight angle of $180^\\circ$.",
      "To measure with a protractor, put its centre on the vertex and line up its baseline with one arm. Read the scale starting from zero on that arm, not the opposite scale.",
    ],
    keyFacts: [
      {
        title: "Angle types",
        statement:
          "Acute: less than $90^\\circ$; right: $90^\\circ$; obtuse: between $90^\\circ$ and $180^\\circ$.",
      },
      {
        title: "Straight angle",
        statement: "A straight angle measures $180^\\circ$.",
      },
    ],
    workedExample: {
      problem: "Classify an angle measuring $125^\\circ$.",
      steps: [
        "Compare 125 with 90 and 180.",
        "$125^\\circ$ is greater than $90^\\circ$ and less than $180^\\circ$.",
        "An angle in this range is obtuse.",
      ],
      answer: "Obtuse angle",
    },
    commonMistakes: [
      "Calling an angle acute because its arms are short",
      "Reading the wrong protractor scale",
      "Assuming every angle that is not acute is obtuse; a right angle is a separate type",
    ],
    realLifeLink:
      "Learners can identify right angles in desks and door frames, and compare the opening of a door with a right angle.",
  },
  questions: [
    {
      key: "g5-geo-ang-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "An angle measures $45^\\circ$. What type of angle is it?",
      answer: {
        type: "mcq",
        options: ["Acute", "Right", "Obtuse", "Straight"],
        correctIndex: 0,
      },
      steps: [
        {
          working: "$45^\\circ < 90^\\circ$.",
          reasoning: "An angle smaller than a right angle is acute.",
          marks: "A1",
        },
      ],
      finalAnswer: "Acute angle",
    },
    {
      key: "g5-geo-ang-2",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A learner measures an angle of $90^\\circ$. Name the angle and state how it compares with a straight angle.",
      answer: {
        type: "text",
        accepted: [
          "right angle; half a straight angle",
          "right; half of 180 degrees",
          "90 degrees is half of a straight angle",
        ],
      },
      steps: [
        {
          working: "$90^\\circ$ is a right angle.",
          reasoning: "A right angle is exactly $90^\\circ$.",
          marks: "M1",
        },
        {
          working: "$90^\\circ$ is half of $180^\\circ$.",
          reasoning:
            "A straight angle is $180^\\circ$, and $180 \\div 2 = 90$.",
          marks: "A1",
        },
      ],
      finalAnswer: "A right angle; it is half a straight angle",
    },
    {
      key: "g5-geo-ang-3",
      difficulty: "standard",
      marks: 2,
      prompt: "Classify an angle of $132^\\circ$ and explain your choice.",
      answer: { type: "text", accepted: ["obtuse", "obtuse angle"] },
      steps: [
        {
          working: "$90^\\circ < 132^\\circ < 180^\\circ$.",
          reasoning:
            "The angle is larger than a right angle and smaller than a straight angle.",
          marks: "M1",
        },
        {
          working: "It is an obtuse angle.",
          reasoning: "An angle between $90^\\circ$ and $180^\\circ$ is obtuse.",
          marks: "A1",
        },
      ],
      finalAnswer: "Obtuse angle",
    },
    {
      key: "g5-geo-ang-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A learner measures an angle as $118^\\circ$. Another angle is $37^\\circ$ smaller. Find the second angle and classify it.",
      answer: {
        type: "text",
        accepted: [
          "81 degrees; acute",
          "81°; acute",
          "81, acute angle",
          "81° acute angle",
        ],
      },
      steps: [
        {
          working: "$118^\\circ - 37^\\circ$.",
          reasoning:
            "The second angle is smaller, so subtract the difference from the first angle.",
          marks: "M1",
        },
        {
          working: "$118^\\circ - 37^\\circ = 81^\\circ$.",
          reasoning: "The subtraction gives the second angle's measure.",
          marks: "A1",
        },
        {
          working: "$81^\\circ < 90^\\circ$, so it is acute.",
          reasoning: "An angle smaller than a right angle is acute.",
          marks: "B1",
        },
      ],
      finalAnswer: "$81^\\circ$, an acute angle",
    },
  ],
});

const objects = concept({
  slug: "three-dimensional-objects-properties",
  title: "Three-dimensional objects and their properties",
  summary:
    "Identify common 3D objects and count or describe their faces, edges and vertices.",
  principles: [
    {
      kind: "definition",
      title: "Face",
      statement:
        "A face is a flat surface of a three-dimensional object; a curved part, such as the side of a cylinder, is called a curved surface.",
    },
    {
      kind: "definition",
      title: "Edge and vertex",
      statement:
        "An edge is where two faces meet; a vertex is a corner where edges meet.",
    },
    {
      kind: "property",
      title: "Cuboid properties",
      statement: "A cuboid has 6 rectangular faces, 12 edges and 8 vertices.",
    },
  ],
  lesson: {
    objectives: [
      "Recognise cubes, cuboids, cylinders, cones and spheres",
      "Identify faces, edges and vertices",
      "Compare 3D objects using their properties",
    ],
    explanation: [
      "Three-dimensional objects have length, width and height and occupy space. Common examples include a cube, cuboid, cylinder, cone and sphere.",
      "A face is a surface, an edge is where faces meet, and a vertex is a corner where edges meet. A cube and cuboid have flat polygon faces; a cylinder has two flat circular faces and one curved surface.",
      "Count carefully by tracing around an object or using a model. A cube and a cuboid have the same number of faces, edges and vertices, but their face shapes or side lengths can differ.",
    ],
    keyFacts: [
      {
        title: "Cube",
        statement: "A cube has 6 square faces, 12 edges and 8 vertices.",
      },
      {
        title: "Cuboid",
        statement: "A cuboid has 6 rectangular faces, 12 edges and 8 vertices.",
      },
      {
        title: "Cylinder",
        statement:
          "A cylinder has 2 flat circular faces and 1 curved surface; it has no vertices.",
      },
    ],
    workedExample: {
      problem: "How many faces, edges and vertices does a cube have?",
      steps: [
        "A cube has a top, bottom, front, back and two side faces: 6 faces.",
        "The square boundaries give 12 edges.",
        "The corners give 8 vertices.",
      ],
      answer: "6 faces, 12 edges and 8 vertices",
    },
    commonMistakes: [
      "Counting a curved surface as a flat face without stating the convention",
      "Calling an edge a vertex",
      "Assuming a cuboid and a cube have different counts of faces, edges and vertices",
    ],
    realLifeLink:
      "A tea box is a cuboid, a die is a cube and a tin can is a cylinder; learners can inspect these safely at home or school.",
  },
  questions: [
    {
      key: "g5-geo-3d-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "Which 3D object has 6 square faces?",
      answer: {
        type: "mcq",
        options: ["Cylinder", "Cube", "Cone", "Sphere"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "A cube has 6 square faces.",
          reasoning: "A square is the face shape on every side of a cube.",
          marks: "A1",
        },
      ],
      finalAnswer: "Cube",
    },
    {
      key: "g5-geo-3d-2",
      difficulty: "standard",
      marks: 2,
      prompt: "How many edges does a cuboid have?",
      answer: { type: "numeric", value: 12, unit: "edges" },
      steps: [
        {
          working:
            "Count 4 edges on the top, 4 on the bottom and 4 joining them.",
          reasoning:
            "These three groups account for every cuboid edge exactly once.",
          marks: "M1",
        },
        {
          working: "4 + 4 + 4 = 12 edges.",
          reasoning: "A cuboid has twelve edges in total.",
          marks: "A1",
        },
      ],
      finalAnswer: "12 edges",
    },
    {
      key: "g5-geo-3d-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A learner examines a tin can. State the number of flat circular faces and the number of vertices it has.",
      answer: {
        type: "text",
        accepted: [
          "2 circular faces and 0 vertices",
          "2 faces, 0 vertices",
          "two circular faces and no vertices",
        ],
      },
      steps: [
        {
          working: "A cylinder has a circular top and circular base.",
          reasoning: "The two ends are its flat circular faces.",
          marks: "M1",
        },
        {
          working:
            "The curved side has no corners, so the cylinder has 0 vertices.",
          reasoning:
            "A vertex is a corner where edges meet; the cylinder has no corners.",
          marks: "A1",
        },
      ],
      finalAnswer: "2 flat circular faces and 0 vertices",
    },
    {
      key: "g5-geo-3d-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A cube and a cuboid each have 6 faces, 12 edges and 8 vertices. State one property they share and one difference between them.",
      answer: {
        type: "text",
        accepted: [
          "both have 6 faces, 12 edges and 8 vertices; cube faces are squares while cuboid faces are rectangles",
          "same counts; cube has square faces, cuboid has rectangular faces",
          "they both have 6 faces, 12 edges, 8 vertices; cube has squares and cuboid has rectangles",
        ],
      },
      steps: [
        {
          working: "Both objects have 6 faces, 12 edges and 8 vertices.",
          reasoning:
            "These are shared counts of their flat surfaces, meeting lines and corners.",
          marks: "M1",
        },
        {
          working: "A cube has square faces.",
          reasoning: "All six faces of a cube are congruent squares.",
          marks: "M1",
        },
        {
          working:
            "A cuboid has rectangular faces; its dimensions need not all be equal.",
          reasoning:
            "That distinguishes a cuboid from a cube while recognising their shared counts.",
          marks: "A1",
        },
      ],
      finalAnswer:
        "Both share 6 faces, 12 edges and 8 vertices; a cube has square faces while a cuboid has rectangular faces.",
    },
  ],
});

export const geometry: StrandSeed = {
  slug: "geometry",
  title: "Geometry",
  subStrands: [
    {
      slug: "lines",
      title: "Lines",
      description: "Identify parallel, intersecting and perpendicular lines.",
      concepts: [lines],
    },
    {
      slug: "angles",
      title: "Angles",
      description: "Recognise, compare and measure common angle types.",
      concepts: [angles],
    },
    {
      slug: "three-dimensional-objects",
      title: "3D objects",
      description:
        "Recognise common three-dimensional objects and describe their properties.",
      concepts: [objects],
    },
  ],
};
