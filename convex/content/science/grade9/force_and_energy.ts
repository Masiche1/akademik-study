import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { IMG, flow, img, makeConcept, s, sim, table, vq } from "../_helpers.ts";

/* Grade 9 Integrated Science, Strand 3: Force and Energy.
 * Sub-strands: curved mirrors, waves. Mirror sign convention: real is positive. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/** Frozen mirror diagram for questions that ask the learner to find the image. */
const mirrorQ = (
  mirror: "concave" | "convex",
  focalLength: number,
  objectDistance: number,
) =>
  sim(
    {
      kind: "curvedMirror",
      mirror,
      focalLength,
      objectDistance,
      hideResult: true,
    },
    { interactive: false },
  );

/** Frozen wave diagram for questions that ask the learner to read values. */
const waveQ = (
  wave: "transverse" | "longitudinal",
  amplitude: number,
  wavelength: number,
  frequency: number,
) =>
  sim(
    { kind: "wave", wave, amplitude, wavelength, frequency, hideResult: true },
    { interactive: false },
  );

/* ------------------------------------------------------------------ */
/* Curved mirrors                                                      */
/* ------------------------------------------------------------------ */

const mirrorsPhoto = img(
  IMG.mirrors,
  "A convex car mirror and a concave makeup mirror",
  "A convex mirror on a vehicle and a concave makeup mirror.",
);

const mirrorTerms = makeConcept({
  slug: "concave-and-convex-mirrors",
  title: "Concave and convex mirrors",
  summary:
    "Name the parts of a curved mirror (pole, centre of curvature, principal focus, focal length, aperture) and tell real from virtual focus.",
  lesson: {
    objectives: [
      "Distinguish concave (converging) from convex (diverging) mirrors",
      "Define pole, centre of curvature, principal focus, focal length, principal axis and aperture",
      "Use the relationship $r=2f$ and tell real focus from virtual focus",
    ],
    explanation: [
      "A curved mirror is part of a hollow sphere. A concave mirror reflects from the inside of the curve and brings parallel rays together, so it is called a converging mirror. A convex mirror reflects from the outside of the curve and spreads parallel rays apart, so it is a diverging mirror.",
      "The pole $P$ is the middle point of the mirror surface. The centre of curvature $C$ is the centre of the sphere the mirror was cut from, and the distance $PC$ is the radius of curvature $r$. The principal axis is the straight line through $P$ and $C$. The aperture is the width of the mirror surface.",
      "Rays parallel to the principal axis meet at one point after reflection in a concave mirror. This point is the principal focus $F$, and $PF$ is the focal length $f$. For a small aperture, $F$ lies halfway between $P$ and $C$, so $r=2f$.",
      "In a concave mirror the reflected rays really pass through $F$, so $F$ is a real focus (in front of the mirror). In a convex mirror the reflected rays only appear to come from a point behind the mirror, so $F$ is a virtual focus. Using the convention that real is positive, $f$ is positive for concave and negative for convex mirrors.",
    ],
    keyFacts: [
      {
        title: "Radius and focal length",
        statement: "$r=2f$, so $F$ is halfway between $P$ and $C$.",
      },
      {
        title: "Concave mirror",
        statement: "Converging mirror with a real principal focus, $f>0$.",
      },
      {
        title: "Convex mirror",
        statement:
          "Diverging mirror with a virtual principal focus behind the mirror, $f<0$.",
      },
    ],
    workedExample: {
      problem:
        "A concave mirror has a radius of curvature of 20 cm. Find its focal length and say where F lies.",
      diagram: mirrorQ("concave", 10, 30),
      steps: [
        "Use $r=2f$, so $f=\\frac{r}{2}$.",
        "$f=\\frac{20}{2}=10$ cm.",
        "$F$ is 10 cm in front of $P$, halfway to $C$.",
      ],
      answer: "f = 10 cm; F is halfway between P and C",
    },
    commonMistakes: [
      "Saying the focal length equals the radius of curvature instead of half of it",
      "Mixing up the pole (middle of the mirror) with the centre of curvature (centre of the sphere)",
      "Thinking a convex mirror has a real focus in front of it",
    ],
    realLifeLink:
      "A matatu side mirror is convex and a makeup mirror in a salon is concave. Both are parts of spheres, but they behave very differently.",
    diagrams: [
      sim(
        {
          kind: "curvedMirror",
          mirror: "concave",
          focalLength: 10,
          objectDistance: 30,
        },
        { caption: "Move the object and watch the rays meet near F." },
      ),
      mirrorsPhoto,
      flow(
        "Finding the focal length of a concave mirror",
        [
          [
            "Choose a distant object",
            "Stand near a window and pick something far away, such as a tree or building outside. Light from it arrives almost parallel, so it acts like an object at infinity.",
          ],
          [
            "Point the mirror at it",
            "Hold the concave mirror so that it faces the distant object, with its principal axis pointing roughly at the object.",
          ],
          [
            "Hold a screen in front",
            "Place a white card (the screen) in front of the mirror, without blocking too much of the incoming light.",
          ],
          [
            "Move the screen to focus",
            "Slide the screen towards or away from the mirror until a small, sharp, upside-down image of the object appears on it.",
          ],
          [
            "Measure mirror to screen",
            "Use a metre rule to measure the distance from the pole of the mirror to the screen. The sharp image is formed at the principal focus F.",
          ],
          [
            "State f and find r",
            "This distance is the focal length f. The radius of curvature is twice this value, r = 2f.",
          ],
        ],
        {
          caption:
            "A real image of a very distant object forms at the principal focus.",
        },
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Radius of curvature", statement: "$r=2f$." },
    {
      kind: "convention",
      title: "Real is positive",
      statement: "Concave mirror: $f>0$. Convex mirror: $f<0$ (virtual focus).",
    },
  ],
  questions: [
    vq({
      key: "sci9-mirror-1",
      difficulty: "foundation",
      prompt:
        "The distance from the pole P to the principal focus F of the mirror shown is called the:",
      diagram: mirrorQ("concave", 10, 30),
      answer: mcq(
        ["Radius of curvature", "Focal length", "Aperture", "Object distance"],
        1,
      ),
      finalAnswer: "Focal length",
      steps: [
        s(
          "$PF=f$",
          "The distance from the pole to the principal focus is the focal length.",
          "B1",
        ),
      ],
      notes: ["Radius of curvature is the distance PC, which is twice PF."],
    }),
    vq({
      key: "sci9-mirror-2",
      difficulty: "foundation",
      prompt:
        "The concave mirror shown has a focal length of 12 cm. Find its radius of curvature.",
      diagram: mirrorQ("concave", 12, 36),
      answer: num(24, "cm"),
      finalAnswer: "24 cm",
      steps: [
        s("$r=2f$", "Radius is twice the focal length.", "M1"),
        s("$r=2\\times12=24$ cm", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirror-7",
      difficulty: "standard",
      prompt:
        "A class finds the focal length of a concave mirror using a distant window. One step in the flow chart is missing (marked ?). Which step completes the method?",
      diagram: flow("Finding the focal length of a concave mirror", [
        [
          "Point mirror at window",
          "The mirror faces a distant object so the light arriving is almost parallel.",
        ],
        [
          "Hold a screen in front",
          "A white card is placed in front of the mirror.",
        ],
        [
          "Move screen until sharp",
          "The screen is moved until a small, sharp image appears.",
        ],
        ["?"],
        ["Read off f", "This distance is the focal length of the mirror."],
      ]),
      answer: mcq(
        [
          "Measure the width of the mirror",
          "Measure the height of the window",
          "Measure the distance from the mirror to the screen",
          "Move the screen right up to the mirror",
        ],
        2,
      ),
      finalAnswer: "Measure the distance from the mirror to the screen",
      steps: [
        s(
          "The sharp image forms at the principal focus F",
          "Parallel rays from a distant object meet at F.",
          "B1",
        ),
        s(
          "Distance from pole to screen is the focal length",
          "So this distance must be measured next.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-mirror-3",
      difficulty: "standard",
      prompt:
        "A convex mirror on a matatu has a radius of curvature of 30 cm. Find the size of its focal length.",
      diagram: mirrorsPhoto,
      answer: num(15, "cm"),
      finalAnswer: "15 cm (f = -15 cm for a convex mirror)",
      steps: [
        s("$f=\\frac{r}{2}$", "From $r=2f$.", "M1"),
        s("$f=\\frac{30}{2}=15$ cm", "Substitute with the unit.", "A1"),
      ],
      notes: ["Accept 15 or -15 if the learner states the virtual focus."],
    }),
    vq({
      key: "sci9-mirror-4",
      difficulty: "standard",
      prompt:
        "Study the table. Which type of focus does a convex mirror have (the cell marked ?)?",
      diagram: table(
        ["Mirror", "Effect on parallel rays", "Principal focus"],
        [
          ["Concave", "Converge", "Real"],
          ["Convex", "Diverge", "?"],
        ],
      ),
      answer: mcq(
        [
          "Real, in front of the mirror",
          "Virtual, behind the mirror",
          "Real, behind the mirror",
          "No focus",
        ],
        1,
      ),
      finalAnswer: "Virtual, behind the mirror",
      steps: [
        s(
          "Reflected rays only appear to come from a point behind the mirror",
          "Diverging rays never actually meet.",
          "B1",
        ),
        s("Focus is virtual", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirror-5",
      difficulty: "standard",
      prompt:
        "Name the straight line that passes through the pole P and the centre of curvature C of a curved mirror.",
      diagram: mirrorQ("convex", 8, 24),
      answer: text("principal axis", "the principal axis", "axis"),
      finalAnswer: "Principal axis",
      steps: [
        s(
          "Line through P and C",
          "This is the definition of the principal axis.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci9-mirror-6",
      difficulty: "advanced",
      prompt:
        "A concave shaving mirror has a radius of curvature of 0.5 m. Find its focal length in centimetres.",
      answer: num(25, "cm"),
      finalAnswer: "25 cm",
      steps: [
        s("$r=0.5$ m $=50$ cm", "Change to centimetres first.", "B1"),
        s("$f=\\frac{r}{2}$", "From $r=2f$.", "M1"),
        s("$f=\\frac{50}{2}=25$ cm", "Substitute with the unit.", "A1"),
      ],
    }),
  ],
});

const rayDiagrams = makeConcept({
  slug: "ray-diagrams-and-image-characteristics",
  title: "Ray diagrams and image characteristics",
  summary:
    "Draw the three standard rays, describe images formed by concave and convex mirrors, and use the mirror formula and magnification.",
  lesson: {
    objectives: [
      "Draw the three standard rays and locate the image",
      "Describe the image for each object position in front of a concave mirror, and for a convex mirror",
      "Use $\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}$ and $m=\\frac{v}{u}=\\frac{h_i}{h_o}$",
    ],
    explanation: [
      "Three rays are easy to draw. (1) A ray parallel to the principal axis reflects through $F$ (or appears to come from $F$ for a convex mirror). (2) A ray through $F$ reflects parallel to the axis. (3) A ray through $C$ hits the mirror along the normal and reflects back along itself. The image forms where the reflected rays meet.",
      "Concave mirror: object beyond $C$ gives a real, inverted, diminished image between $F$ and $C$. Object at $C$ gives a real, inverted image of the same size at $C$. Object between $C$ and $F$ gives a real, inverted, magnified image beyond $C$. Object at $F$ sends out parallel rays, so the image is at infinity. Object between $F$ and $P$ gives a virtual, upright, magnified image behind the mirror.",
      "A convex mirror always gives a virtual, upright, diminished image behind the mirror, whatever the object distance.",
      "The mirror formula is $\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}$ with the convention that real is positive: $f$ is positive for a concave mirror and negative for a convex mirror, and a negative $v$ means a virtual image. Magnification $m=\\frac{v}{u}=\\frac{h_i}{h_o}$, using the sizes of $v$ and $u$. If $m>1$ the image is magnified; if $m<1$ it is diminished.",
    ],
    keyFacts: [
      {
        title: "Mirror formula",
        statement:
          "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}$ (real is positive).",
      },
      {
        title: "Magnification",
        statement: "$m=\\frac{v}{u}=\\frac{h_i}{h_o}$.",
      },
      {
        title: "Convex mirror",
        statement:
          "Image is always virtual, upright, diminished and behind the mirror.",
      },
    ],
    workedExample: {
      problem:
        "An object is 30 cm from a concave mirror of focal length 10 cm. Find the image distance, the magnification and describe the image.",
      diagram: mirrorQ("concave", 10, 30),
      steps: [
        "$\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}=\\frac{1}{10}-\\frac{1}{30}=\\frac{2}{30}$, so $v=15$ cm.",
        "$m=\\frac{v}{u}=\\frac{15}{30}=0.5$.",
        "$v$ is positive, so the image is real; it is inverted and half the size of the object (diminished).",
      ],
      answer: "v = 15 cm, m = 0.5; real, inverted, diminished",
    },
    commonMistakes: [
      "Using $\\frac{1}{v}=\\frac{1}{u}-\\frac{1}{f}$ by mistake; always rearrange to $\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}$",
      "Forgetting that $f$ is negative for a convex mirror",
      "Taking the reciprocal too early: add the fractions first, then flip to get $v$",
    ],
    realLifeLink:
      "A matatu driver looking in a convex mirror sees a small, upright picture of the road behind; a hairdresser's concave mirror shows a larger upright face when you stand close.",
    diagrams: [
      sim(
        {
          kind: "curvedMirror",
          mirror: "concave",
          focalLength: 10,
          objectDistance: 30,
        },
        { caption: "Slide the object from far away towards the mirror." },
      ),
      sim(
        {
          kind: "curvedMirror",
          mirror: "convex",
          focalLength: 10,
          objectDistance: 15,
        },
        {
          caption:
            "A convex mirror always gives a small, upright, virtual image.",
        },
      ),
      flow(
        "Drawing a ray diagram for a concave mirror",
        [
          [
            "Draw axis and mirror",
            "Draw a horizontal principal axis and a curved concave mirror on one side, with its pole P where the mirror crosses the axis.",
          ],
          [
            "Mark F and C",
            "Mark the principal focus F at distance f from P, and the centre of curvature C at distance 2f from P (so F is halfway between P and C).",
          ],
          [
            "Draw the object",
            "Draw the object as an upright arrow standing on the principal axis in front of the mirror, at the chosen distance.",
          ],
          [
            "Ray parallel to axis",
            "From the tip of the object draw a ray parallel to the axis to the mirror. Reflect it so that it passes through F.",
          ],
          [
            "Ray through C",
            "From the same tip draw a second ray through C to the mirror. It hits along the normal, so it reflects straight back along itself.",
          ],
          [
            "Find the image tip",
            "Mark the point where the two reflected rays cross. This is the tip of the image. If they only cross when extended backwards, the image is virtual.",
          ],
          [
            "Describe the image",
            "Drop a line from the tip to the axis. State its position, whether it is real or virtual, upright or inverted, and larger or smaller than the object.",
          ],
        ],
        {
          caption:
            "A ray through F could be used instead as a check: it reflects parallel to the axis.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Mirror formula",
      statement: "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}$.",
    },
    {
      kind: "formula",
      title: "Magnification",
      statement: "$m=\\frac{v}{u}=\\frac{h_i}{h_o}$.",
    },
    {
      kind: "convention",
      title: "Real is positive",
      statement: "Concave $f>0$; convex $f<0$; virtual image $v<0$.",
    },
  ],
  questions: [
    vq({
      key: "sci9-ray-1",
      difficulty: "foundation",
      prompt:
        "Study the table of images formed by a concave mirror. What is the image when the object is at C (the cell marked ?)?",
      diagram: table(
        ["Object position", "Image position", "Image nature"],
        [
          ["Beyond C", "Between F and C", "Real, inverted, diminished"],
          ["At C", "At C", "?"],
          ["Between C and F", "Beyond C", "Real, inverted, magnified"],
        ],
      ),
      answer: mcq(
        [
          "Virtual, upright, same size",
          "Real, inverted, same size",
          "Real, inverted, magnified",
          "Real, upright, diminished",
        ],
        1,
      ),
      finalAnswer: "Real, inverted, same size",
      steps: [
        s(
          "Object at $C$ gives image at $C$",
          "Rays through $C$ return along themselves.",
          "M1",
        ),
        s("Real, inverted, same size", "Image nature.", "A1"),
      ],
    }),
    vq({
      key: "sci9-ray-2",
      difficulty: "foundation",
      prompt:
        "An object is 30 cm from a concave mirror of focal length 10 cm. Find the image distance.",
      diagram: mirrorQ("concave", 10, 30),
      answer: num(15, "cm"),
      finalAnswer: "15 cm",
      steps: [
        s(
          "$\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}$",
          "Rearrange the mirror formula.",
          "M1",
        ),
        s(
          "$\\frac{1}{v}=\\frac{1}{10}-\\frac{1}{30}=\\frac{2}{30}$",
          "Substitute.",
          "M1",
        ),
        s("$v=15$ cm", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-ray-3",
      difficulty: "standard",
      prompt:
        "An object is 15 cm from a concave mirror of focal length 10 cm. Find the magnification.",
      diagram: mirrorQ("concave", 10, 15),
      answer: num(2),
      finalAnswer: "2 (image at 30 cm, real, inverted, magnified)",
      steps: [
        s(
          "$\\frac{1}{v}=\\frac{1}{10}-\\frac{1}{15}=\\frac{1}{30}$, so $v=30$ cm",
          "Find the image distance first.",
          "M1 A1",
        ),
        s("$m=\\frac{v}{u}=\\frac{30}{15}=2$", "Magnification.", "A1"),
      ],
    }),
    vq({
      key: "sci9-ray-4",
      difficulty: "standard",
      prompt:
        "An object is 15 cm from a convex mirror of focal length 10 cm (so $f=-10$ cm). Find the image distance. Use the convention that real is positive.",
      diagram: mirrorQ("convex", 10, 15),
      answer: num(-6, "cm"),
      finalAnswer: "v = -6 cm (virtual, behind the mirror); m = 0.4",
      steps: [
        s(
          "$\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}=-\\frac{1}{10}-\\frac{1}{15}$",
          "Substitute $f=-10$.",
          "M1",
        ),
        s(
          "$\\frac{1}{v}=-\\frac{5}{30}=-\\frac{1}{6}$",
          "Add the fractions.",
          "M1",
        ),
        s("$v=-6$ cm", "Negative means virtual.", "A1"),
      ],
    }),
    vq({
      key: "sci9-ray-5",
      difficulty: "standard",
      prompt:
        "An object is 5 cm from a concave mirror of focal length 10 cm. Which describes the image?",
      diagram: mirrorQ("concave", 10, 5),
      answer: mcq(
        [
          "Real, inverted, magnified",
          "Real, inverted, diminished",
          "Virtual, upright, magnified",
          "Virtual, upright, diminished",
        ],
        2,
      ),
      finalAnswer: "Virtual, upright, magnified",
      steps: [
        s(
          "$\\frac{1}{v}=\\frac{1}{10}-\\frac{1}{5}=-\\frac{1}{10}$, so $v=-10$ cm",
          "Negative $v$ means virtual.",
          "M1 A1",
        ),
        s(
          "$m=\\frac{10}{5}=2$, so magnified and upright",
          "Object is between F and P.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-ray-6",
      difficulty: "advanced",
      prompt:
        "A 4 cm tall candle is placed 20 cm from a concave mirror of focal length 15 cm. Find the height of the image in cm.",
      diagram: mirrorQ("concave", 15, 20),
      answer: num(12, "cm"),
      finalAnswer: "12 cm (real, inverted, magnified)",
      steps: [
        s(
          "$\\frac{1}{v}=\\frac{1}{15}-\\frac{1}{20}=\\frac{1}{60}$, so $v=60$ cm",
          "Image distance.",
          "M1 A1",
        ),
        s("$m=\\frac{v}{u}=\\frac{60}{20}=3$", "Magnification.", "M1"),
        s("$h_i=m\\times h_o=3\\times4=12$ cm", "Image height.", "A1"),
      ],
    }),
    vq({
      key: "sci9-ray-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to draw a ray diagram for a concave mirror. Which step is missing (marked ?)?",
      diagram: flow("Drawing a ray diagram for a concave mirror", [
        [
          "Draw axis, mirror, F and C",
          "The principal axis, the mirror with pole P, and the points F and C are marked.",
        ],
        [
          "Draw the object",
          "An upright arrow is drawn on the axis in front of the mirror.",
        ],
        [
          "Ray parallel to axis",
          "A ray from the object tip is drawn parallel to the axis and reflected through F.",
        ],
        ["?"],
        [
          "Mark the image tip",
          "The point where the reflected rays cross is the tip of the image.",
        ],
      ]),
      answer: mcq(
        [
          "Draw a ray from the tip through C, reflecting back along itself",
          "Draw a ray that misses the mirror",
          "Erase the principal axis",
          "Draw the image first, then the object",
        ],
        0,
      ),
      finalAnswer:
        "Draw a ray from the tip through C, reflecting back along itself",
      steps: [
        s(
          "Two reflected rays are needed to locate the image tip",
          "One ray is already drawn, so a second is needed.",
          "B1",
        ),
        s(
          "A ray through C hits the mirror along the normal and returns along itself",
          "This is the second standard ray.",
          "B1",
        ),
      ],
    }),
  ],
});

const mirrorUses = makeConcept({
  slug: "uses-of-curved-mirrors",
  title: "Uses of curved mirrors",
  summary:
    "Explain why concave mirrors are used in shaving mirrors, dentist mirrors, torches and solar cookers, and why convex mirrors are used on vehicles and in shops.",
  lesson: {
    objectives: [
      "Link the uses of concave mirrors to their ability to magnify or focus light",
      "Link the uses of convex mirrors to their wide field of view",
      "Choose the right mirror for a given situation",
    ],
    explanation: [
      "A concave mirror gives a magnified, upright, virtual image when the object is between $F$ and $P$. This is why shaving mirrors, makeup mirrors and dentist mirrors are concave: your face or a tooth looks larger and clearer when held close.",
      "A concave mirror also focuses light. A solar cooker uses a large concave reflector to gather sunlight onto the pot placed at $F$. In a torch or vehicle headlamp, the bulb is placed at $F$, so the diverging rays reflect as a strong parallel beam.",
      "A convex mirror spreads rays out, so it shows a wide area, although the image is small, upright and virtual. This is why convex mirrors are used as vehicle side and rear-view mirrors, in dukas and supermarkets to watch for theft, and at sharp road bends and blind corners.",
      "The trade-off for the wide field of view is that objects look smaller and therefore further away than they really are, so drivers must judge distances carefully.",
    ],
    keyFacts: [
      {
        title: "Concave uses",
        statement:
          "Shaving and makeup mirrors, dentist mirrors, torch and headlamp reflectors (bulb at $F$), solar cookers.",
      },
      {
        title: "Convex uses",
        statement:
          "Vehicle side and rear-view mirrors, shop security mirrors, mirrors at road bends.",
      },
      {
        title: "Reason",
        statement: "Concave: magnifies or focuses. Convex: wide field of view.",
      },
    ],
    workedExample: {
      problem:
        "A shopkeeper in a duka places a convex mirror of focal length 20 cm in a corner. A customer stands 60 cm away. Find where the image forms and say why this mirror suits the shop.",
      diagram: mirrorQ("convex", 20, 60),
      steps: [
        "$f=-20$ cm. $\\frac{1}{v}=-\\frac{1}{20}-\\frac{1}{60}=-\\frac{4}{60}$, so $v=-15$ cm.",
        "$v$ is negative: the image is virtual, 15 cm behind the mirror.",
        "$m=\\frac{15}{60}=0.25$: the image is small, which lets the mirror show a wide part of the shop.",
      ],
      answer: "v = -15 cm; virtual, upright, diminished; wide view of the shop",
    },
    commonMistakes: [
      "Saying convex mirrors are used because they magnify; they diminish the image",
      "Placing the torch bulb at the pole instead of at the focus",
      "Forgetting that a concave shaving mirror only magnifies if the face is closer than $F$",
    ],
    realLifeLink:
      "Matatu drivers use convex side mirrors to see passengers and traffic behind. Salon owners use concave mirrors for close-up work.",
    diagrams: [
      sim(
        {
          kind: "curvedMirror",
          mirror: "convex",
          focalLength: 10,
          objectDistance: 30,
        },
        { caption: "A convex mirror always shows a small upright image." },
      ),
      mirrorsPhoto,
      flow(
        "How a solar cooker heats food",
        [
          [
            "Sunlight arrives",
            "The Sun is so far away that its rays reach the large concave reflector as almost parallel rays.",
          ],
          [
            "Reflector gathers light",
            "The shiny concave surface reflects every ray. Because the rays are parallel to the principal axis, each one is reflected towards the focus F.",
          ],
          [
            "Rays meet at F",
            "All the reflected rays cross at the principal focus, so a large amount of light energy is concentrated on a very small area.",
          ],
          [
            "Pot absorbs energy",
            "A dark pot is placed at F. Dark surfaces absorb light well, and the light energy changes to heat energy.",
          ],
          [
            "Food cooks",
            "The pot and food heat up and cook, using only the Sun. The cooker may need turning to keep facing the Sun.",
          ],
        ],
        { caption: "The pot must sit at the focus, not at the pole." },
      ),
      flow(
        "How a convex side mirror gives a wide view",
        [
          [
            "Rays arrive from behind",
            "Light from cars and people behind the vehicle travels towards the mirror from many different directions.",
          ],
          [
            "Convex surface bulges out",
            "Because the surface curves outwards, rays from a wide area can all strike the mirror.",
          ],
          [
            "Rays spread out",
            "The mirror diverges the rays. They reflect outwards, but appear to come from a virtual focus behind the mirror.",
          ],
          [
            "Driver's eye receives rays",
            "Some of these reflected rays enter the driver's eye. The brain traces them backwards to behind the mirror.",
          ],
          [
            "Small upright image seen",
            "The driver sees a small, upright, virtual image of a wide area. Objects look smaller and further away than they really are.",
          ],
        ],
        { caption: "Wide field of view, but distances are harder to judge." },
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Concave mirror",
      statement:
        "Object between F and P gives a magnified, upright, virtual image; the mirror also focuses light.",
    },
    {
      kind: "property",
      title: "Convex mirror",
      statement:
        "Gives a wide field of view with a small, upright, virtual image.",
    },
  ],
  questions: [
    vq({
      key: "sci9-mirroruse-1",
      difficulty: "foundation",
      prompt: "The side mirror on a matatu, like the one in the photo, is a:",
      diagram: mirrorsPhoto,
      answer: mcq(
        [
          "Plane mirror",
          "Concave mirror",
          "Convex mirror",
          "Mirror with a real focus",
        ],
        2,
      ),
      finalAnswer: "Convex mirror",
      steps: [
        s(
          "Wide field of view is needed",
          "Only a convex mirror gives a wide view.",
          "B1",
        ),
        s("Convex mirror", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirroruse-2",
      difficulty: "foundation",
      prompt:
        "In a torch, the bulb is placed at the principal focus of a concave reflector. Why?",
      answer: mcq(
        [
          "To produce a parallel beam of light",
          "To make the beam spread out",
          "To make the image virtual",
          "To reduce the brightness",
        ],
        0,
      ),
      finalAnswer: "To produce a parallel beam of light",
      steps: [
        s(
          "Light from $F$ reflects parallel to the principal axis",
          "Rays through $F$ become parallel.",
          "B1",
        ),
        s("Strong parallel beam", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirroruse-3",
      difficulty: "standard",
      prompt:
        "A dentist holds a small mirror 5 cm from a tooth. The mirror has a focal length of 10 cm. Which type of mirror is it?",
      diagram: mirrorQ("concave", 10, 5),
      answer: text("concave", "concave mirror"),
      finalAnswer: "Concave",
      steps: [
        s(
          "Image is magnified and upright",
          "Only a concave mirror does this with the object closer than $F$.",
          "M1",
        ),
        s("Concave mirror", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirroruse-4",
      difficulty: "standard",
      prompt:
        "A person stands 10 cm from a concave shaving mirror of focal length 20 cm. Find the magnification of the image.",
      diagram: mirrorQ("concave", 20, 10),
      answer: num(2),
      finalAnswer: "2 (virtual, upright, magnified)",
      steps: [
        s(
          "$\\frac{1}{v}=\\frac{1}{20}-\\frac{1}{10}=-\\frac{1}{20}$, so $v=-20$ cm",
          "Find $v$; negative means virtual.",
          "M1 A1",
        ),
        s("$m=\\frac{20}{10}=2$", "Magnification.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirroruse-5",
      difficulty: "standard",
      prompt:
        "A duka has a convex security mirror of focal length 20 cm. A customer is 60 cm from it. Find the image distance. Use $f=-20$ cm.",
      diagram: mirrorQ("convex", 20, 60),
      answer: num(-15, "cm"),
      finalAnswer: "-15 cm (virtual image 15 cm behind the mirror)",
      steps: [
        s(
          "$\\frac{1}{v}=-\\frac{1}{20}-\\frac{1}{60}$",
          "Substitute into $\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}$.",
          "M1",
        ),
        s("$=-\\frac{4}{60}$, so $v=-15$ cm", "Negative means virtual.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirroruse-6",
      difficulty: "advanced",
      prompt:
        "Convex mirrors are placed at sharp bends on mountain roads. Which statement explains why?",
      diagram: sim(
        {
          kind: "curvedMirror",
          mirror: "convex",
          focalLength: 10,
          objectDistance: 30,
        },
        {
          caption:
            "Drag the object: the image is always small, upright and virtual.",
        },
      ),
      answer: mcq(
        [
          "They magnify oncoming cars so they look larger",
          "They give a wide field of view, showing vehicles round the bend",
          "They focus sunlight onto the road",
          "They produce real, inverted images",
        ],
        1,
      ),
      finalAnswer:
        "They give a wide field of view, showing vehicles round the bend",
      steps: [
        s(
          "Convex mirrors diverge rays",
          "The image is upright and diminished.",
          "M1",
        ),
        s("Wide field of view", "Drivers see traffic round the bend.", "A1"),
      ],
    }),
    vq({
      key: "sci9-mirroruse-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a solar cooker works. Which step is missing (marked ?)?",
      diagram: flow("How a solar cooker heats food", [
        [
          "Parallel sunlight arrives",
          "Rays from the Sun reach the concave reflector as parallel rays.",
        ],
        [
          "Reflector reflects the rays",
          "Each ray is reflected towards the principal focus.",
        ],
        ["?"],
        [
          "Pot absorbs energy",
          "Light energy is changed to heat energy in the dark pot.",
        ],
        ["Food cooks", "The food heats up."],
      ]),
      answer: mcq(
        [
          "The pot is placed at the pole of the mirror",
          "The pot is placed behind the mirror",
          "The pot is kept far beyond the centre of curvature",
          "The pot is placed at the principal focus where the rays meet",
        ],
        3,
      ),
      finalAnswer:
        "The pot is placed at the principal focus where the rays meet",
      steps: [
        s(
          "Reflected parallel rays meet at F",
          "A concave mirror converges parallel rays to the principal focus.",
          "B1",
        ),
        s(
          "The pot must be at F to receive all the energy",
          "Placing it elsewhere would waste the concentrated light.",
          "B1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Waves                                                               */
/* ------------------------------------------------------------------ */

const waveTypes = makeConcept({
  slug: "types-and-properties-of-waves",
  title: "Types and properties of waves",
  summary:
    "Classify waves as mechanical or electromagnetic and as transverse or longitudinal, and describe amplitude, wavelength, frequency and period.",
  lesson: {
    objectives: [
      "Classify waves as mechanical or electromagnetic, and as transverse or longitudinal",
      "Identify amplitude, wavelength, crest, trough, compression and rarefaction",
      "Use $T=\\frac{1}{f}$ to relate period and frequency",
    ],
    explanation: [
      "A wave carries energy from one place to another without carrying matter. Mechanical waves need a material medium: water waves and sound waves are mechanical. Electromagnetic waves, such as light and radio waves, can travel through a vacuum.",
      "In a transverse wave, the particles vibrate at right angles to the direction the wave travels. Water waves, light and a rope shaken up and down are transverse. In a longitudinal wave, the particles vibrate along the direction of travel. Sound and a pushed-and-pulled slinky are longitudinal.",
      "A transverse wave has crests (highest points) and troughs (lowest points). A longitudinal wave has compressions (particles close together) and rarefactions (particles spread apart). Amplitude is the maximum displacement from the rest position. Wavelength $\\lambda$ is the distance between two successive crests (or compressions).",
      "Frequency $f$ is the number of complete waves per second, measured in hertz (Hz). The period $T$ is the time for one complete wave, in seconds. They are related by $T=\\frac{1}{f}$ and $f=\\frac{1}{T}$.",
    ],
    keyFacts: [
      {
        title: "Transverse vs longitudinal",
        statement:
          "Transverse: vibration is perpendicular to travel. Longitudinal: vibration is parallel to travel.",
      },
      {
        title: "Mechanical vs electromagnetic",
        statement:
          "Mechanical waves need a medium; electromagnetic waves can travel in a vacuum.",
      },
      {
        title: "Period",
        statement: "$T=\\frac{1}{f}$, with $T$ in seconds and $f$ in hertz.",
      },
    ],
    workedExample: {
      problem:
        "Waves on Lake Victoria pass a fishing boat at a rate of 30 waves in 60 seconds. Find the frequency and the period.",
      steps: [
        "$f=\\frac{30}{60}=0.5$ Hz.",
        "$T=\\frac{1}{f}=\\frac{1}{0.5}=2$ s.",
      ],
      answer: "f = 0.5 Hz; T = 2 s",
    },
    commonMistakes: [
      "Measuring wavelength from a crest to a trough instead of crest to crest",
      "Thinking sound is a transverse wave",
      "Reading amplitude as the full height from trough to crest instead of from the rest line to a crest",
    ],
    realLifeLink:
      "Waves on Lake Victoria are transverse, sound from a matatu hooter is longitudinal, and radio waves from a transmitter are electromagnetic.",
    diagrams: [
      sim(
        {
          kind: "wave",
          wave: "transverse",
          amplitude: 2,
          wavelength: 6,
          frequency: 2,
        },
        { caption: "Change the settings and watch the wave." },
      ),
      sim(
        {
          kind: "wave",
          wave: "longitudinal",
          amplitude: 1,
          wavelength: 4,
          frequency: 2,
        },
        { caption: "A longitudinal wave like sound or a slinky." },
      ),
      flow(
        "How a wave is produced and carries energy",
        [
          [
            "Source vibrates",
            "A wave starts with a vibrating source, such as a hand shaking a rope or a stone dropped in water. The source gives energy to the medium.",
          ],
          [
            "Nearby particles disturbed",
            "The particles of the medium right next to the source are pushed away from their rest positions.",
          ],
          [
            "Energy passed to neighbours",
            "Each disturbed particle pushes or pulls on the next one, passing the energy along. Particles do not travel along with the wave.",
          ],
          [
            "Disturbance travels outwards",
            "The pattern of crests and troughs (or compressions and rarefactions) moves away from the source, carrying energy.",
          ],
          [
            "Particles return to rest",
            "After the wave passes, each particle goes back to its original rest position. Only energy has moved, not matter.",
          ],
        ],
        { caption: "A cork on a lake only bobs up and down as waves pass." },
      ),
      flow(
        "How sound travels from a drum to the ear",
        [
          [
            "Drum skin vibrates",
            "When the drum is struck, its skin moves rapidly backwards and forwards. This is the source of the sound.",
          ],
          [
            "Air particles compressed",
            "As the skin moves out, it pushes the air particles next to it together, forming a compression.",
          ],
          [
            "Air particles spread apart",
            "As the skin moves back, the particles spread out, forming a rarefaction. This repeats many times each second.",
          ],
          [
            "Compressions travel through air",
            "Compressions and rarefactions pass from particle to particle along the direction of travel. This is a longitudinal wave.",
          ],
          [
            "Eardrum vibrates",
            "The wave reaches the ear and makes the eardrum vibrate with the same frequency as the drum.",
          ],
          [
            "Brain senses sound",
            "The vibrations are passed on through the middle ear to nerves, and the brain recognises them as sound.",
          ],
        ],
        { caption: "Sound cannot travel without a medium such as air." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Transverse wave",
      statement:
        "Particles vibrate at right angles to the direction of travel.",
    },
    {
      kind: "definition",
      title: "Longitudinal wave",
      statement: "Particles vibrate parallel to the direction of travel.",
    },
    { kind: "formula", title: "Period", statement: "$T=\\frac{1}{f}$." },
  ],
  questions: [
    vq({
      key: "sci9-wave-1",
      difficulty: "foundation",
      prompt:
        "The wave shown has particles that vibrate at right angles to the direction the wave travels. The wave is:",
      diagram: waveQ("transverse", 2, 6, 2),
      answer: mcq(["Longitudinal", "Transverse", "Sound", "Stationary"], 1),
      finalAnswer: "Transverse",
      steps: [
        s(
          "Vibration is perpendicular to travel",
          "Definition of a transverse wave.",
          "B1",
        ),
        s("Transverse", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wave-2",
      difficulty: "foundation",
      prompt: "Use the grid to find the wavelength of the wave shown, in cm.",
      diagram: waveQ("transverse", 3, 8, 2),
      answer: num(8, "cm"),
      finalAnswer: "8 cm",
      steps: [
        s(
          "Distance between two successive crests",
          "Wavelength is crest to crest.",
          "M1",
        ),
        s("$\\lambda=8$ cm", "Read from the grid.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wave-3",
      difficulty: "foundation",
      prompt: "Find the amplitude of the wave shown, in cm.",
      diagram: waveQ("transverse", 2, 6, 2),
      answer: num(2, "cm"),
      finalAnswer: "2 cm",
      steps: [
        s(
          "Amplitude is the greatest displacement from the rest line",
          "Measure from the middle line to a crest.",
          "M1",
        ),
        s("$A=2$ cm", "Read from the grid.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wave-4",
      difficulty: "standard",
      prompt:
        "A slinky wave like the one shown has a frequency of 5 Hz. Find its period.",
      diagram: waveQ("longitudinal", 1, 4, 5),
      answer: num(0.2, "s"),
      finalAnswer: "0.2 s",
      steps: [
        s("$T=\\frac{1}{f}$", "Period and frequency formula.", "M1"),
        s("$T=\\frac{1}{5}=0.2$ s", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wave-5",
      difficulty: "standard",
      prompt:
        "Study the table. Sound travels through the air as which type of wave (the cell marked ?)?",
      diagram: table(
        ["Wave", "Needs a medium?", "Type"],
        [
          ["Light", "No", "Electromagnetic, transverse"],
          ["Water wave", "Yes", "Mechanical, transverse"],
          ["Sound", "Yes", "?"],
        ],
      ),
      answer: mcq(
        [
          "Electromagnetic, transverse",
          "Mechanical, transverse",
          "Mechanical, longitudinal",
          "Electromagnetic, longitudinal",
        ],
        2,
      ),
      finalAnswer: "Mechanical, longitudinal",
      steps: [
        s("Sound needs a medium", "So it is mechanical.", "B1"),
        s(
          "Particles vibrate along the direction of travel",
          "So it is longitudinal.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-wave-6",
      difficulty: "advanced",
      prompt:
        "A fisherman counts 30 waves passing his boat on Lake Victoria in 60 seconds. Find the period of the waves.",
      answer: num(2, "s"),
      finalAnswer: "2 s",
      steps: [
        s("$f=\\frac{30}{60}=0.5$ Hz", "Waves per second.", "M1"),
        s("$T=\\frac{1}{f}=\\frac{1}{0.5}$", "Period formula.", "M1"),
        s("$T=2$ s", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wave-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a wave is produced and carries energy. Which step is missing (marked ?)?",
      diagram: flow("How a wave is produced", [
        ["Source vibrates", "A vibrating source gives energy to the medium."],
        [
          "Nearby particles disturbed",
          "Particles next to the source move from their rest positions.",
        ],
        ["?"],
        [
          "Disturbance travels outwards",
          "The wave moves away from the source carrying energy.",
        ],
        [
          "Particles return to rest",
          "Each particle ends up back where it started.",
        ],
      ]),
      answer: mcq(
        [
          "Particles travel with the wave to the far end",
          "Particles pass energy on to their neighbours",
          "The medium is removed",
          "The source stops existing",
        ],
        1,
      ),
      finalAnswer: "Particles pass energy on to their neighbours",
      steps: [
        s(
          "A wave moves because disturbed particles disturb the next ones",
          "Energy is handed from particle to particle.",
          "B1",
        ),
        s(
          "Particles themselves do not travel along",
          "They return to rest, as the next step shows.",
          "B1",
        ),
      ],
    }),
  ],
});

const waveEquation = makeConcept({
  slug: "the-wave-equation",
  title: "The wave equation",
  summary:
    "Use v = f lambda to find wave speed, frequency and wavelength, including radio waves, sound and echoes.",
  lesson: {
    objectives: [
      "Use $v=f\\lambda$ with correct units",
      "Convert between MHz, kHz and Hz, and between cm and m",
      "Use $v=\\frac{2d}{t}$ for echoes",
    ],
    explanation: [
      "The speed of a wave is the distance one crest travels each second. In one period $T$ the wave moves one wavelength $\\lambda$, so $v=\\frac{\\lambda}{T}$. Since $\\frac{1}{T}=f$, the wave equation is $v=f\\lambda$, where $v$ is in m/s, $f$ in Hz and $\\lambda$ in metres.",
      "Check the units before you substitute. $1$ kHz $=1\\,000$ Hz and $1$ MHz $=1\\,000\\,000$ Hz. A radio station at $98.4$ MHz has $f=98.4\\times10^{6}$ Hz. Electromagnetic waves in air travel at about $c=3\\times10^{8}$ m/s, so its wavelength is $\\lambda=\\frac{3\\times10^{8}}{98.4\\times10^{6}}\\approx3.05$ m.",
      "Sound in air travels at about $330$ m/s. A sound with $f=440$ Hz has $\\lambda=\\frac{330}{440}=0.75$ m.",
      "An echo is a reflected sound. The sound travels to the obstacle and back, a total distance of $2d$, so $v=\\frac{2d}{t}$ and $d=\\frac{vt}{2}$. Always halve the distance for a round trip.",
    ],
    keyFacts: [
      { title: "Wave equation", statement: "$v=f\\lambda$." },
      {
        title: "Speeds",
        statement:
          "Sound in air $\\approx330$ m/s; electromagnetic waves $c=3\\times10^{8}$ m/s.",
      },
      {
        title: "Echo",
        statement:
          "$v=\\frac{2d}{t}$, where $d$ is the distance to the obstacle.",
      },
    ],
    workedExample: {
      problem:
        "A radio station broadcasts at 98.4 MHz. Taking $c=3\\times10^{8}$ m/s, find the wavelength of its waves.",
      diagram: table(
        ["Station", "Frequency", "Wavelength"],
        [["FM station", "98.4 MHz", "?"]],
      ),
      steps: [
        "$f=98.4\\text{ MHz}=98.4\\times10^{6}$ Hz.",
        "$\\lambda=\\frac{v}{f}=\\frac{3\\times10^{8}}{98.4\\times10^{6}}$.",
        "$\\lambda\\approx3.05$ m.",
      ],
      answer: "About 3.05 m",
    },
    commonMistakes: [
      "Substituting MHz or cm without converting to Hz or m",
      "Forgetting to halve the total distance in echo problems",
      "Using $v=\\frac{f}{\\lambda}$ instead of $v=f\\lambda$",
    ],
    realLifeLink:
      "Radio stations in Kenya are identified by their frequency in MHz; knowing $v=f\\lambda$ shows how long their waves are.",
    diagrams: [
      sim(
        {
          kind: "wave",
          wave: "transverse",
          amplitude: 2,
          wavelength: 8,
          frequency: 5,
        },
        {
          caption:
            "Speed = frequency times wavelength. Change f and the wavelength to see the speed change.",
        },
      ),
      flow(
        "Using v = f x wavelength to find wave speed",
        [
          [
            "Identify the frequency",
            "Find how many waves pass a point each second. If given in kHz or MHz, change it to hertz (Hz) first: 1 kHz = 1000 Hz.",
          ],
          [
            "Measure the wavelength",
            "Measure the distance between two successive crests. Change centimetres to metres if you want the speed in m/s.",
          ],
          [
            "Write the equation",
            "Write v = f x wavelength, so that the working shows which quantities are known.",
          ],
          [
            "Multiply f by wavelength",
            "Substitute the values and multiply them together to get the speed.",
          ],
          [
            "Give the unit",
            "With f in Hz and wavelength in m, the speed is in m/s. Check that the answer is sensible.",
          ],
        ],
        {
          caption:
            "To find frequency or wavelength, rearrange: f = v / wavelength, wavelength = v / f.",
        },
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Wave equation", statement: "$v=f\\lambda$." },
    { kind: "formula", title: "Echo", statement: "$v=\\frac{2d}{t}$." },
  ],
  questions: [
    vq({
      key: "sci9-waveeq-1",
      difficulty: "foundation",
      prompt:
        "A wave has a wavelength of 8 cm and a frequency of 5 Hz, as shown. Find its speed in cm/s.",
      diagram: waveQ("transverse", 2, 8, 5),
      answer: num(40, "cm/s"),
      finalAnswer: "40 cm/s",
      steps: [
        s("$v=f\\lambda$", "Wave equation.", "M1"),
        s("$v=5\\times8=40$ cm/s", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-waveeq-2",
      difficulty: "standard",
      prompt:
        "An FM station broadcasts at 98.4 MHz. Taking $c=3\\times10^{8}$ m/s, find the wavelength in metres, correct to 2 decimal places.",
      diagram: table(
        ["Station", "Frequency", "Wavelength"],
        [["FM station", "98.4 MHz", "?"]],
      ),
      answer: num(3.05, "m", 0.01),
      finalAnswer: "3.05 m",
      steps: [
        s(
          "$\\lambda=\\frac{v}{f}$ with $f=98.4\\times10^{6}$ Hz",
          "Convert MHz to Hz.",
          "M1 B1",
        ),
        s(
          "$\\lambda=\\frac{3\\times10^{8}}{98.4\\times10^{6}}=3.05$ m",
          "Substitute with the unit.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "sci9-waveeq-3",
      difficulty: "standard",
      prompt:
        "Sound travels at 330 m/s in air. Find the wavelength of a note of frequency 440 Hz.",
      answer: num(0.75, "m"),
      finalAnswer: "0.75 m",
      steps: [
        s("$\\lambda=\\frac{v}{f}$", "Rearrange $v=f\\lambda$.", "M1"),
        s("$\\lambda=\\frac{330}{440}$", "Substitute.", "M1"),
        s("$=0.75$ m", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-waveeq-4",
      difficulty: "standard",
      prompt:
        "A boy standing in front of a cliff claps and hears the echo 0.6 s later. The speed of sound is 330 m/s. Find the distance to the cliff.",
      answer: num(99, "m"),
      finalAnswer: "99 m",
      steps: [
        s(
          "Total distance $=vt=330\\times0.6=198$ m",
          "The sound goes to the cliff and back.",
          "M1 A1",
        ),
        s("$d=\\frac{198}{2}=99$ m", "Halve for one way.", "A1"),
      ],
    }),
    vq({
      key: "sci9-waveeq-5",
      difficulty: "standard",
      prompt:
        "A wave has a wavelength of 6 cm and a frequency of 4 Hz, as shown. Find its speed in m/s.",
      diagram: waveQ("transverse", 2, 6, 4),
      answer: num(0.24, "m/s"),
      finalAnswer: "0.24 m/s",
      steps: [
        s("$v=f\\lambda=4\\times6=24$ cm/s", "Wave equation.", "M1 A1"),
        s("$24$ cm/s $=0.24$ m/s", "Convert to m/s.", "A1"),
      ],
    }),
    vq({
      key: "sci9-waveeq-6",
      difficulty: "advanced",
      prompt:
        "Green light has a wavelength of 500 nm ($5\\times10^{-7}$ m). Taking $c=3\\times10^{8}$ m/s, find its frequency in Hz.",
      diagram: table(
        ["Colour", "Wavelength"],
        [
          ["Red", "700 nm"],
          ["Green", "500 nm"],
          ["Violet", "400 nm"],
        ],
      ),
      answer: num(6e14, "Hz", 1e12),
      finalAnswer: "$6\\times10^{14}$ Hz",
      steps: [
        s("$f=\\frac{v}{\\lambda}$", "Rearrange $v=f\\lambda$.", "M1"),
        s("$f=\\frac{3\\times10^{8}}{5\\times10^{-7}}$", "Substitute.", "M1"),
        s("$f=6\\times10^{14}$ Hz", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-waveeq-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows the steps to find the speed of a water wave. Complete the missing step (marked ?) and give the wave speed in m/s.",
      diagram: flow("Finding wave speed", [
        ["Identify frequency", "The frequency of the wave is f = 50 Hz."],
        ["Measure wavelength", "The wavelength is 0.2 m."],
        ["?"],
        [
          "Give the unit",
          "Frequency is in Hz and wavelength in m, so the speed is in m/s.",
        ],
      ]),
      answer: num(10, "m/s"),
      finalAnswer: "10 m/s (the missing step is: multiply f by the wavelength)",
      steps: [
        s(
          "Missing step: multiply frequency by wavelength, $v=f\\lambda$",
          "Wave equation.",
          "M1",
        ),
        s("$v=50\\times0.2=10$ m/s", "Substitute with the unit.", "A1"),
      ],
    }),
  ],
});

const waveBehaviour = makeConcept({
  slug: "wave-behaviour-and-applications",
  title: "Wave behaviour and applications",
  summary:
    "Describe reflection, refraction and diffraction, the electromagnetic spectrum with uses and safety, and use ultrasound and sonar to find depth.",
  lesson: {
    objectives: [
      "Describe reflection, refraction and diffraction of waves",
      "List the electromagnetic spectrum in order with uses and safety measures",
      "Use $d=\\frac{vt}{2}$ for sonar and ultrasound",
    ],
    explanation: [
      "Reflection is the bouncing of a wave off a surface, as in an echo or a mirror. Refraction is the bending of a wave when it changes speed on entering a different medium, such as water waves moving from deep to shallow water. Diffraction is the spreading of a wave as it passes through a gap or round an edge; it is most noticeable when the gap is about the same size as the wavelength.",
      "The electromagnetic spectrum, from longest wavelength (lowest frequency) to shortest wavelength (highest frequency), is: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at $3\\times10^{8}$ m/s in a vacuum.",
      "Uses: radio waves for radio and TV broadcasting; microwaves for cooking and mobile phones; infrared for remote controls and heating; visible light for sight; ultraviolet for detecting fake notes and sterilising; X-rays for seeing broken bones; gamma rays for sterilising equipment and treating cancer. High-frequency waves (UV, X-rays, gamma) can damage cells and cause cancer, so exposure must be limited: wear sunscreen and sunglasses, and use lead shielding for X-rays.",
      "Ultrasound has frequencies above $20\\,000$ Hz, too high for humans to hear. Sonar sends ultrasound down from a boat and times the echo from the lake bed. The depth is $d=\\frac{vt}{2}$, where $t$ is the time for the round trip. Ultrasound scans are also used in hospitals to view unborn babies safely.",
    ],
    keyFacts: [
      {
        title: "Spectrum order",
        statement:
          "Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma (increasing frequency).",
      },
      {
        title: "Danger",
        statement: "Ultraviolet, X-rays and gamma rays can damage body cells.",
      },
      {
        title: "Sonar depth",
        statement: "$d=\\frac{vt}{2}$ with $t$ the round-trip time.",
      },
    ],
    workedExample: {
      problem:
        "A sonar pulse sent from a boat on Lake Victoria returns after 0.05 s. The speed of sound in water is 1500 m/s. Find the depth of the lake.",
      steps: [
        "Round-trip distance $=vt=1500\\times0.05=75$ m.",
        "Depth $=\\frac{75}{2}=37.5$ m.",
      ],
      answer: "37.5 m",
    },
    commonMistakes: [
      "Not halving the distance in sonar calculations",
      "Getting the order of ultraviolet and infrared the wrong way round",
      "Confusing refraction (change of direction due to speed change) with reflection",
    ],
    realLifeLink:
      "Fishermen use sonar fish finders to find the depth and fish shoals, and Kenyan hospitals use ultrasound scans and X-rays.",
    diagrams: [
      table(
        ["Order", "Wave", "Use"],
        [
          ["1", "Radio waves", "Radio and TV broadcasting"],
          ["2", "Microwaves", "Cooking, mobile phones"],
          ["3", "Infrared", "Remote controls"],
          ["4", "Visible light", "Seeing"],
          ["5", "Ultraviolet", "Checking bank notes"],
          ["6", "X-rays", "Seeing bones"],
          ["7", "Gamma rays", "Treating cancer"],
        ],
        "The electromagnetic spectrum",
        "Frequency increases down the table.",
      ),
      sim(
        {
          kind: "wave",
          wave: "transverse",
          amplitude: 2,
          wavelength: 6,
          frequency: 3,
        },
        {
          caption:
            "A wave of shorter wavelength has a higher frequency at the same speed.",
        },
      ),
      flow(
        "How echo sounding (sonar) measures the depth of a lake",
        [
          [
            "Send an ultrasound pulse",
            "A device on the boat sends a short pulse of ultrasound straight down into the water. Ultrasound has a frequency above 20 000 Hz.",
          ],
          [
            "Pulse travels to the bed",
            "The pulse moves downwards through the water at about 1500 m/s.",
          ],
          [
            "Pulse reflects off the bed",
            "When the pulse hits the lake bed it is reflected, and the echo travels back up to the boat.",
          ],
          [
            "Receiver detects the echo",
            "A receiver on the boat picks up the echo, and a timer measures the time t between sending and receiving.",
          ],
          [
            "Calculate the distance",
            "The sound travelled down and back, so the total distance is v x t.",
          ],
          [
            "Halve for the depth",
            "Depth d = (v x t) / 2, because the pulse covered the depth twice.",
          ],
        ],
        { caption: "Always halve the round-trip distance." },
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Electromagnetic spectrum",
      statement:
        "Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays (increasing frequency).",
    },
    { kind: "formula", title: "Sonar depth", statement: "$d=\\frac{vt}{2}$." },
  ],
  questions: [
    vq({
      key: "sci9-wavebeh-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What name is given to the bending of a wave when it changes speed as it enters a different medium (the cell marked ?)?",
      diagram: table(
        ["Behaviour", "Description"],
        [
          ["Reflection", "Wave bounces off a surface"],
          ["?", "Wave bends when its speed changes"],
          ["Diffraction", "Wave spreads through a gap"],
        ],
      ),
      answer: mcq(["Reflection", "Refraction", "Diffraction", "Absorption"], 1),
      finalAnswer: "Refraction",
      steps: [
        s(
          "Bending due to change of speed",
          "This is the definition of refraction.",
          "B1",
        ),
        s("Refraction", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wavebeh-2",
      difficulty: "foundation",
      prompt:
        "Study the electromagnetic spectrum. Name the missing wave (the cell marked ?) between visible light and X-rays.",
      diagram: table(
        ["Order", "Wave"],
        [
          ["1", "Radio waves"],
          ["2", "Microwaves"],
          ["3", "Infrared"],
          ["4", "Visible light"],
          ["5", "?"],
          ["6", "X-rays"],
          ["7", "Gamma rays"],
        ],
      ),
      answer: text(
        "ultraviolet",
        "ultra violet",
        "uv",
        "ultraviolet rays",
        "ultraviolet waves",
      ),
      finalAnswer: "Ultraviolet",
      steps: [
        s(
          "Order: radio, micro, infrared, visible, ultraviolet, X-rays, gamma",
          "Recall the order of the spectrum.",
          "M1",
        ),
        s("Ultraviolet", "Missing wave.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wavebeh-3",
      difficulty: "standard",
      prompt:
        "A clinic in Kisumu uses electromagnetic waves to take pictures of a broken arm bone. Which waves are used?",
      answer: mcq(["Radio waves", "Microwaves", "X-rays", "Infrared"], 2),
      finalAnswer: "X-rays",
      steps: [
        s(
          "X-rays pass through flesh but are absorbed by bone",
          "Property used in imaging.",
          "B1",
        ),
        s("X-rays", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wavebeh-4",
      difficulty: "standard",
      prompt:
        "A sonar pulse from a boat on Lake Victoria returns after 0.05 s. The speed of sound in water is 1500 m/s. Find the depth of the lake.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Speed of sound in water", "1500 m/s"],
          ["Time for the echo", "0.05 s"],
          ["Depth", "?"],
        ],
      ),
      answer: num(37.5, "m"),
      finalAnswer: "37.5 m",
      steps: [
        s("$d=\\frac{vt}{2}$", "The pulse travels down and back.", "M1"),
        s("$d=\\frac{1500\\times0.05}{2}$", "Substitute.", "M1"),
        s("$d=37.5$ m", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wavebeh-5",
      difficulty: "standard",
      prompt: "Use the table. Which wave has the highest frequency?",
      diagram: table(
        ["Wave", "Wavelength"],
        [
          ["Radio waves", "3 m"],
          ["Microwaves", "3 cm"],
          ["Infrared", "10 micrometres"],
          ["Visible light", "500 nm"],
          ["Ultraviolet", "100 nm"],
        ],
      ),
      answer: mcq(
        ["Radio waves", "Microwaves", "Visible light", "Ultraviolet"],
        3,
      ),
      finalAnswer: "Ultraviolet",
      steps: [
        s(
          "All travel at the same speed, so $f=\\frac{v}{\\lambda}$",
          "Shortest wavelength means highest frequency.",
          "M1",
        ),
        s(
          "Ultraviolet has the shortest wavelength (100 nm)",
          "Conclusion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci9-wavebeh-6",
      difficulty: "advanced",
      prompt:
        "A fishing boat's sonar (speed of sound in water 1500 m/s) receives an echo from a shoal of fish after 0.08 s and an echo from the lake bed after 0.10 s. Find the distance between the fish and the lake bed.",
      answer: num(15, "m"),
      finalAnswer: "15 m",
      steps: [
        s(
          "Depth of fish $=\\frac{1500\\times0.08}{2}=60$ m",
          "Halve the round trip.",
          "M1 A1",
        ),
        s(
          "Depth of lake bed $=\\frac{1500\\times0.10}{2}=75$ m",
          "Halve the round trip.",
          "M1",
        ),
        s("$75-60=15$ m", "Difference in depth.", "A1"),
      ],
    }),
    vq({
      key: "sci9-wavebeh-7",
      difficulty: "standard",
      prompt:
        "The flow chart shows how sonar finds the depth of water. What is the missing last step (marked ?)?",
      diagram: flow("Sonar depth", [
        ["Send ultrasound pulse", "A pulse is sent down from the boat."],
        ["Pulse reflects off the bed", "The echo travels back up."],
        ["Measure time t", "The timer records the round-trip time."],
        [
          "Calculate v x t",
          "This is the total distance travelled, down and back.",
        ],
        ["?"],
      ]),
      answer: mcq(
        [
          "Double the answer to get the depth",
          "Halve the answer to get the depth",
          "Add the speed to the answer",
          "Divide the answer by the time",
        ],
        1,
      ),
      finalAnswer: "Halve the answer to get the depth",
      steps: [
        s(
          "The pulse travels down and back, so v x t is twice the depth",
          "Round trip.",
          "B1",
        ),
        s("$d=\\frac{vt}{2}$", "Halve to get the depth.", "B1"),
      ],
    }),
  ],
});

export const forceAndEnergy: StrandSeed = {
  slug: "force-and-energy",
  title: "Force and Energy",
  subStrands: [
    {
      slug: "curved-mirrors",
      title: "Curved mirrors",
      description:
        "Concave and convex mirrors, ray diagrams, the mirror formula and everyday uses of curved mirrors.",
      concepts: [mirrorTerms, rayDiagrams, mirrorUses],
    },
    {
      slug: "waves",
      title: "Waves",
      description:
        "Types and properties of waves, the wave equation, wave behaviour, the electromagnetic spectrum and ultrasound.",
      concepts: [waveTypes, waveEquation, waveBehaviour],
    },
  ],
};
