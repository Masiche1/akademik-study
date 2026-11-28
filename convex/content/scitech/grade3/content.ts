import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  img,
  makeConcept,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Lower Primary Grade 3 Science and Technology.
 * Strand: Simple Machines and Materials. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

const text = (accepted: string[]) => ({
  type: "text" as const,
  accepted,
});

const leverTable = table(
  ["Simple machine", "Example"],
  [
    ["Lever", "Seesaw, bottle opener, wheelbarrow"],
    ["Pulley", "Flag on a flagpole, well bucket"],
    ["Wheel and axle", "Bicycle wheel, door handle"],
    ["Inclined plane", "Ramp, slide"],
  ],
  "Simple machines",
);

const materialTable = table(
  ["Material", "Where we find it"],
  [
    ["Wood", "Tables, doors, pencils"],
    ["Metal", "Nails, spoons, bicycle frames"],
    ["Plastic", "Bottles, buckets, toys"],
    ["Cloth", "Clothes, bags, curtains"],
    ["Paper", "Books, exercise books, envelopes"],
  ],
  "Materials around us",
);

const materialUsesTable = table(
  ["Material", "Good for"],
  [
    ["Wood", "Strong and easy to shape"],
    ["Metal", "Strong and hard"],
    ["Plastic", "Light and does not break easily"],
    ["Cloth", "Soft and flexible"],
    ["Paper", "Light and cheap for writing"],
  ],
  "Choosing the right material",
);

/* ------------------------------------------------------------------ */
/* 1. Simple machines                                                  */
/* ------------------------------------------------------------------ */

const simpleMachines3 = makeConcept({
  slug: "g3-simple-machines",
  title: "Simple machines: levers and pulleys",
  summary:
    "Name levers, pulleys, wheels and inclined planes, and say how simple machines make work easier.",
  lesson: {
    objectives: [
      "Name levers, pulleys, wheels and inclined planes",
      "Give examples of each simple machine",
      "Explain how simple machines make work easier",
    ],
    explanation: [
      "A simple machine is a tool that makes work easier. A lever is a bar that turns around a point called a fulcrum. A seesaw, a bottle opener and a wheelbarrow are levers. When you push down on one end of a lever, the other end lifts a heavy load.",
      "A pulley is a wheel with a rope around it. It helps us lift heavy things, like the flag on a flagpole or water from a well. A wheel and axle is a wheel that turns on a rod, like a bicycle wheel or a door handle. An inclined plane is a sloping surface, like a ramp or a slide.",
      "Simple machines make work easier by changing the direction of a force or by letting us use less force. We use them every day without thinking. When we open a bottle with an opener, we use a lever. When we ride a bicycle, we use wheels and axles. When we push a wheelbarrow up a ramp, we use both a wheel and an inclined plane.",
    ],
    keyFacts: [
      {
        title: "Simple machines",
        statement:
          "Levers, pulleys, wheels and inclined planes are simple machines.",
      },
      {
        title: "Lever",
        statement:
          "A bar that turns around a fulcrum; examples: seesaw, bottle opener.",
      },
      {
        title: "Pulley",
        statement:
          "A wheel with a rope; used to lift heavy things like a flag or a well bucket.",
      },
    ],
    workedExample: {
      problem: "Name the simple machine in each: (a) seesaw (b) flag on a flagpole.",
      diagram: leverTable,
      steps: [
        "A seesaw is a bar that turns around a point: a lever.",
        "A flag is raised by a rope over a wheel: a pulley.",
        "So (a) lever, (b) pulley.",
      ],
      answer: "(a) lever (b) pulley",
    },
    commonMistakes: [
      "Thinking simple machines do the work for us; we still must push or pull",
      "Calling a wheel a pulley; a pulley has a rope around it",
      "Forgetting that inclined planes are simple machines too",
    ],
    realLifeLink:
      "You use a lever when you open a bottle, a pulley when water is drawn from a well, and a wheel when you ride a bicycle or push a wheelbarrow.",
    diagrams: [leverTable, img(IMG.machines, "Simple machines in use", "Levers, pulleys and wheels make work easier.")],
  },
  principles: [
    {
      kind: "definition",
      title: "Simple machine",
      statement:
        "A simple machine is a tool that makes work easier. Levers, pulleys, wheels and inclined planes are simple machines.",
    },
    {
      kind: "principle",
      title: "How they help",
      statement:
        "Simple machines change the direction of a force or let us use less force.",
    },
  ],
  questions: [
    vq({
      key: "sci3-machines-1",
      difficulty: "foundation",
      prompt: "Which of these is a simple machine?",
      answer: mcq(["A ball", "A lever", "A flower", "A book"], 1),
      finalAnswer: "A lever",
      steps: [
        s("A lever makes work easier", "It is a simple machine.", "B1"),
      ],
    }),
    vq({
      key: "sci3-machines-2",
      difficulty: "foundation",
      prompt: "A bottle opener is which type of simple machine?",
      answer: mcq(["Pulley", "Lever", "Inclined plane", "Wheel"], 1),
      finalAnswer: "Lever",
      steps: [
        s("A bottle opener is a bar that turns around a point", "That is a lever.", "B1"),
      ],
    }),
    vq({
      key: "sci3-machines-3",
      difficulty: "standard",
      prompt:
        "Look at the table. Which simple machine is used to raise the flag on a flagpole?",
      diagram: leverTable,
      answer: mcq(["Lever", "Pulley", "Wheel and axle", "Inclined plane"], 1),
      finalAnswer: "Pulley",
      steps: [
        s("The flag is raised by a rope over a wheel", "A wheel with a rope is a pulley.", "M1"),
        s("So the answer is pulley", "It is in the table.", "A1"),
      ],
    }),
    vq({
      key: "sci3-machines-4",
      difficulty: "standard",
      prompt:
        "Why do we use simple machines?",
      answer: mcq(
        [
          "They do the work for us",
          "They make work easier",
          "They are toys",
          "They are only for fun",
        ],
        1,
      ),
      finalAnswer: "They make work easier",
      steps: [
        s("Simple machines help us push or lift", "They make work easier.", "M1"),
        s("We still do the pushing or pulling", "The machine just helps.", "A1"),
      ],
    }),
    vq({
      key: "sci3-machines-5",
      difficulty: "standard",
      prompt:
        "A wheelbarrow has a wheel and a long handle. Which two simple machines does it use?",
      answer: mcq(
        [
          "Lever and pulley",
          "Wheel and axle and lever",
          "Pulley and inclined plane",
          "Only a pulley",
        ],
        1,
      ),
      finalAnswer: "Wheel and axle and lever",
      steps: [
        s("The wheel turns on a rod: wheel and axle", "The handle lifts the load: lever.", "M1"),
        s("So it uses two simple machines", "Wheel and axle plus lever.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Materials                                                        */
/* ------------------------------------------------------------------ */

const materials3 = makeConcept({
  slug: "g3-materials",
  title: "Materials around us",
  summary:
    "Name materials such as wood, metal, plastic, cloth and paper, and choose the right material for a job.",
  lesson: {
    objectives: [
      "Name common materials: wood, metal, plastic, cloth and paper",
      "Give examples of objects made from each material",
      "Choose the right material for a given job",
    ],
    explanation: [
      "Everything we use is made from materials. Wood comes from trees and is used for tables, doors and pencils. Metal, like iron and aluminium, is strong and hard; it is used for nails, spoons and bicycle frames. Plastic is light and does not break easily; it is used for bottles, buckets and toys.",
      "Cloth is soft and flexible; it is used for clothes, bags and curtains. Paper is light and cheap; it is used for books and exercise books. Other materials include glass, rubber and leather. Each material has properties that make it good for some jobs and not for others.",
      "We must choose the right material for the job. A raincoat must be made of waterproof material like plastic. A knife must be made of hard material like metal. A baby's blanket must be soft like cloth. Using the wrong material can make a thing fail or be dangerous.",
    ],
    keyFacts: [
      {
        title: "Common materials",
        statement:
          "Wood, metal, plastic, cloth and paper are common materials.",
      },
      {
        title: "Properties",
        statement:
          "Each material has properties: wood is strong, metal is hard, plastic is light, cloth is soft, paper is cheap.",
      },
      {
        title: "Choosing materials",
        statement:
          "Choose the material whose properties suit the job, like plastic for a raincoat.",
      },
    ],
    workedExample: {
      problem: "Which material would you choose for a raincoat, and why?",
      diagram: materialUsesTable,
      steps: [
        "A raincoat must keep water out.",
        "Plastic does not let water through and is light.",
        "So plastic is the right material for a raincoat.",
      ],
      answer: "Plastic, because it keeps water out and is light.",
    },
    commonMistakes: [
      "Thinking all materials are the same",
      "Choosing a material without thinking about its properties",
      "Forgetting that some objects are made of more than one material",
    ],
    realLifeLink:
      "Your pencil has wood and a rubber eraser. Your bicycle has metal, rubber and plastic. Your shirt is made of cloth. We choose materials every day for the things we make.",
    diagrams: [materialTable, materialUsesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Material",
      statement:
        "A material is what things are made from. Wood, metal, plastic, cloth and paper are common materials.",
    },
    {
      kind: "principle",
      title: "Choose by properties",
      statement:
        "Choose the material whose properties best suit the job.",
    },
  ],
  questions: [
    vq({
      key: "sci3-materials-1",
      difficulty: "foundation",
      prompt: "Which of these is made of metal?",
      answer: mcq(["A spoon", "A pencil", "A book", "A shirt"], 0),
      finalAnswer: "A spoon",
      steps: [
        s("Spoons are made of metal", "Metal is strong and hard.", "B1"),
      ],
    }),
    vq({
      key: "sci3-materials-2",
      difficulty: "foundation",
      prompt: "Name a material that is soft and flexible, used for clothes.",
      answer: text(["cloth", "fabric", "cotton"]),
      finalAnswer: "Cloth",
      steps: [
        s("Cloth is soft and flexible", "It is used for clothes.", "B1"),
      ],
    }),
    vq({
      key: "sci3-materials-3",
      difficulty: "standard",
      prompt:
        "Look at the table. Which material is used for exercise books?",
      diagram: materialTable,
      answer: mcq(["Wood", "Metal", "Paper", "Cloth"], 2),
      finalAnswer: "Paper",
      steps: [
        s("Exercise books are made of paper", "Paper is light and cheap.", "M1"),
        s("So the answer is paper", "It is in the table.", "A1"),
      ],
    }),
    vq({
      key: "sci3-materials-4",
      difficulty: "standard",
      prompt:
        "Why is plastic a good material for a raincoat?",
      answer: mcq(
        [
          "It is very heavy",
          "It keeps water out and is light",
          "It is made of wood",
          "It is soft like cloth",
        ],
        1,
      ),
      finalAnswer: "It keeps water out and is light",
      steps: [
        s("A raincoat must stop water", "Plastic does not let water through.", "M1"),
        s("Plastic is also light and does not break easily", "So it suits a raincoat.", "A1"),
      ],
    }),
    vq({
      key: "sci3-materials-5",
      difficulty: "standard",
      prompt:
        "Look at the uses table. Which material is best for a baby blanket?",
      diagram: materialUsesTable,
      answer: mcq(["Metal", "Wood", "Cloth", "Paper"], 2),
      finalAnswer: "Cloth",
      steps: [
        s("A blanket must be soft and comfortable", "Cloth is soft and flexible.", "M1"),
        s("So cloth is the best material", "It suits the job.", "A1"),
      ],
    }),
  ],
});

export const simpleMachinesAndMaterials3: StrandSeed = {
  slug: "simple-machines-and-materials",
  title: "Simple Machines and Materials",
  subStrands: [
    {
      slug: "simple-machines",
      title: "Simple machines",
      description:
        "Levers, pulleys, wheels and inclined planes, and how they make work easier.",
      concepts: [simpleMachines3],
    },
    {
      slug: "materials",
      title: "Materials",
      description:
        "Wood, metal, plastic, cloth and paper, and choosing the right material for a job.",
      concepts: [materials3],
    },
  ],
};
