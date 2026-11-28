import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";

export type StemLesson = {
  num: number;
  title: string;
  /** Volume 2 fields (Grades 3-5). */
  intentions?: string;
  concept: string;
  vocabulary: string[];
  workedExample?: string;
  activity?: string;
  practice?: string;
  answers?: string;
  misconception?: string;
  extension?: string;
};

export type StemGradeLessons = {
  lessons: StemLesson[];
  project: string;
};

export type StemLessonMap = Partial<Record<StemGradeId, StemGradeLessons>>;

/** Authored K-2 detailed lessons transcribed from the Akademik STEM content volumes. */
export const STEM_LESSONS: Record<StemCourseSlug, StemLessonMap> = {
  mathematics: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Counting and cardinality",
          concept:
            "Count objects once each, matching one number word to one object. The final number word gives the total. Rearranging a set does not change its quantity.",
          vocabulary: [
            "quantity",
            "total",
            "pattern",
            "rule",
            "place value",
            "regroup",
            "array",
            "factor",
            "product",
          ],
          activity:
            "Touch and move 7 counters into a cup while counting. Spread them out and recount to show the total remains seven.",
          practice:
            "Count 5 objects; count 8 objects; identify which set has more and how many more.",
          answers:
            "Answer: 8 is greater than 5 by 3. Look for one-to-one counting and understanding that the last number is the total.",
          misconception:
            "Learners may skip or double-count objects. Move each counted object to a separate space.",
        },
        {
          num: 2,
          title: "Repeating patterns",
          concept:
            "A pattern follows a rule. In an AB pattern, two elements repeat, such as red-blue-red-blue. Find the repeating unit to predict what comes next.",
          vocabulary: [
            "quantity",
            "total",
            "pattern",
            "rule",
            "place value",
            "regroup",
            "array",
            "factor",
            "product",
          ],
          activity:
            "Make a red-blue-red-blue cube train. Ask learners to predict the next cube and state the rule.",
          practice:
            "Continue circle-square-circle-square-__. Create an AB pattern with classroom objects.",
          answers:
            "Answer: circle. Assess whether learners can identify and explain the repeating unit.",
          misconception:
            "Learners may guess from the final item. Ask them to identify the whole repeating unit.",
        },
      ],
      project:
        "Create a maths gallery showing a number in different representations, a repeating pattern and a labelled shape or data display. Explain the rule or comparison.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Tens and ones",
          concept:
            "Ten ones make one ten. In 34, the 3 represents 30 and the 4 represents 4. Place value depends on digit position.",
          vocabulary: [
            "quantity",
            "total",
            "pattern",
            "rule",
            "place value",
            "regroup",
            "array",
            "factor",
            "product",
          ],
          activity:
            "Bundle 10 sticks. Build 34 using three bundles and four single sticks. Record 34 = 30 + 4.",
          practice:
            "Represent 26. Compare 42 and 24 and explain which is greater.",
          answers:
            "26 = 2 tens + 6 ones; 42 is greater because 4 tens exceed 2 tens.",
          misconception:
            "Confusing digit and value: the 3 in 34 represents thirty, not three.",
        },
        {
          num: 2,
          title: "Addition and subtraction",
          concept:
            "Addition joins quantities; subtraction finds what remains or the difference. Counters, drawings and number lines connect actions to number sentences.",
          vocabulary: [
            "quantity",
            "total",
            "pattern",
            "rule",
            "place value",
            "regroup",
            "array",
            "factor",
            "product",
          ],
          activity:
            "Show 8 counters and add 5. Then remove 4 from 13. Draw number-line jumps.",
          practice: "Calculate 7 + 6 and 15 - 8. Write a story for 9 + 4.",
          answers: "13 and 7. Example: 9 birds plus 4 arriving birds make 13.",
          misconception:
            "Subtraction is not only taking away; it can compare quantities or find a missing part.",
        },
      ],
      project:
        "Create a maths gallery showing a number in different representations, a repeating pattern and a labelled shape or data display. Explain the rule or comparison.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Place value to 1,000",
          concept:
            "A three-digit number contains hundreds, tens and ones. Ten ones regroup as one ten; ten tens regroup as one hundred. Regrouping preserves value.",
          vocabulary: [
            "quantity",
            "total",
            "pattern",
            "rule",
            "place value",
            "regroup",
            "array",
            "factor",
            "product",
          ],
          activity:
            "Build 462 with base-ten blocks. Exchange ten ones for one ten and ten tens for one hundred.",
          practice:
            "Write 305 in expanded form. Calculate 248 + 137 and estimate first.",
          answers: "305 = 300 + 0 + 5; 248 + 137 = 385; estimate about 390.",
          misconception:
            "Do not teach carrying as a trick alone. Explain each exchange using place value.",
        },
        {
          num: 2,
          title: "Multiplication as arrays",
          concept:
            "Multiplication describes equal groups. Four groups of three are 4 - 3. An array makes the groups visible and shows why 4 - 3 and 3 - 4 have the same product.",
          vocabulary: [
            "quantity",
            "total",
            "pattern",
            "rule",
            "place value",
            "regroup",
            "array",
            "factor",
            "product",
          ],
          activity:
            "Arrange 12 counters as 3 rows of 4, then 4 rows of 3. Compare.",
          practice:
            "Draw 5 - 2. Four bags hold 3 apples each; find the total using repeated addition.",
          answers: "5 - 2 = 10; 3 + 3 + 3 + 3 = 12.",
          misconception:
            "Learners may add the factors instead of finding the total in equal groups.",
        },
      ],
      project:
        "Create a maths gallery showing a number in different representations, a repeating pattern and a labelled shape or data display. Explain the rule or comparison.",
    },
  },
  physics: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Pushes, pulls and motion",
          concept:
            "A force is a push or pull. It can start or stop motion, change speed or change direction. Friction between surfaces can slow a moving object.",
          vocabulary: [
            "force",
            "motion",
            "friction",
            "light",
            "shadow",
            "vibration",
            "magnet",
            "circuit",
          ],
          activity:
            "Roll the same toy car down the same ramp onto carpet and smooth floor. Compare travel distance.",
          practice:
            "Name one push and one pull. Predict which surface lets the car travel farther and explain why.",
          answers:
            "Carpet usually creates more friction, so the car travels a shorter distance. A fair test keeps ramp height and release point fixed.",
          misconception:
            "Objects do not need a continuous push to keep moving; friction often slows them.",
        },
        {
          num: 2,
          title: "Light and shadows",
          concept:
            "Light travels from a source. An opaque object blocks light and creates a shadow. Shadow size and position change when the source, object or screen moves.",
          vocabulary: [
            "force",
            "motion",
            "friction",
            "light",
            "shadow",
            "vibration",
            "magnet",
            "circuit",
          ],
          activity:
            "Use a torch, card and wall. Move the card closer to the torch and observe the shadow.",
          practice:
            "Draw a source, object and screen. Explain why a shadow forms; name two natural light sources.",
          answers:
            "The card blocks light. Examples of natural sources include the Sun and stars.",
          misconception:
            "A shadow is not a substance; it is a region receiving less direct light.",
        },
      ],
      project:
        "Create an observation poster about motion, light, sound or circuits. Include a labelled model, prediction, observation and evidence-based conclusion.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Vibrations make sound",
          concept:
            "Sound is produced by vibrating objects. The vibration causes nearby air particles to vibrate and the disturbance travels to the ear. Faster vibration is associated with higher pitch.",
          vocabulary: [
            "force",
            "motion",
            "friction",
            "light",
            "shadow",
            "vibration",
            "magnet",
            "circuit",
          ],
          activity:
            "Stretch a rubber band over a box and pluck it. Observe the band while it sounds; compare gentle and firm plucks.",
          practice:
            "Name two vibrating sound sources. What do you observe when the rubber band makes sound?",
          answers:
            "The band vibrates. Other examples: drum skin, vocal cords, guitar string.",
          misconception:
            "Learners may think sound is only the movement they can see; feel a drum gently while it sounds.",
        },
        {
          num: 2,
          title: "Heating and cooling",
          concept:
            "Heating and cooling change temperature and may change state. Ice melts into liquid water; liquid water can freeze again. The substance remains water.",
          vocabulary: [
            "force",
            "motion",
            "friction",
            "light",
            "shadow",
            "vibration",
            "magnet",
            "circuit",
          ],
          activity:
            "Observe ice in a clear container at room temperature and record changes. Teacher handles warm water demonstrations.",
          practice:
            "What happens to ice in a warm room? Is melted ice still water?",
          answers:
            "Ice melts into liquid water; it remains water. Assess accurate before/after observations.",
          misconception:
            "A change of state does not necessarily create a new substance.",
        },
      ],
      project:
        "Create an observation poster about motion, light, sound or circuits. Include a labelled model, prediction, observation and evidence-based conclusion.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Magnets and materials",
          concept:
            "Magnets attract some materials, especially iron and many steels. Not all metals are magnetic. Magnets have two poles; like poles repel and unlike poles attract.",
          vocabulary: [
            "force",
            "motion",
            "friction",
            "light",
            "shadow",
            "vibration",
            "magnet",
            "circuit",
          ],
          activity:
            "Test a magnet with a paper clip, wood, plastic, aluminium foil and steel. Record results.",
          practice:
            "Which objects were attracted? Are all metals magnetic? How can the test be fair?",
          answers:
            "Paper clip/steel likely attracted; wood/plastic/aluminium foil not. Keep magnet and distance constant.",
          misconception:
            "Do not generalise from one metal; include aluminium as a counterexample.",
        },
        {
          num: 2,
          title: "Simple circuits",
          concept:
            "A circuit is a complete conducting path. A basic low-voltage circuit uses a cell, wires and lamp. A switch opens or closes the path; an incomplete path will not light the lamp.",
          vocabulary: [
            "force",
            "motion",
            "friction",
            "light",
            "shadow",
            "vibration",
            "magnet",
            "circuit",
          ],
          activity:
            "Build a circuit with an approved classroom cell, wires, lamp and switch. Draw it open and closed.",
          practice:
            "Draw a complete circuit. What happens when the switch opens? State one safety rule.",
          answers:
            "Lamp goes out when switch opens. Use only low-voltage kits; keep liquids away; never use mains electricity.",
          misconception:
            "Electricity is not 'used up' by the lamp; current flows in a complete loop.",
        },
      ],
      project:
        "Create an observation poster about motion, light, sound or circuits. Include a labelled model, prediction, observation and evidence-based conclusion.",
    },
  },
  chemistry: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Describing materials",
          concept:
            "Objects are made from materials. Materials can be described by observable properties: hard/soft, rough/smooth, flexible/rigid, transparent/opaque and absorbent/water-resistant.",
          vocabulary: [
            "material",
            "property",
            "mixture",
            "separate",
            "solid",
            "liquid",
            "particle",
          ],
          activity:
            "Sort clean samples of fabric, plastic, paper, wood and metal by one property at a time.",
          practice:
            "Which material might suit a raincoat? Sort three samples by flexibility.",
          answers:
            "A water-resistant material is suitable; credit a reason linked to the property.",
          misconception:
            "Sort by evidence of a property, not merely by the object's use.",
        },
        {
          num: 2,
          title: "Mixing and separating",
          concept:
            "A mixture contains materials together. Some mixtures can be separated physically: sieving separates different-sized solids; filtration separates an insoluble solid from a liquid.",
          vocabulary: [
            "material",
            "property",
            "mixture",
            "separate",
            "solid",
            "liquid",
            "particle",
          ],
          activity:
            "Sieve a mixture of clean sand and pebbles. Teacher demonstrates filtering sand from water.",
          practice:
            "How separate pebbles from sand? Why does filter paper retain sand but allow water through?",
          answers: "Use a sieve for pebbles and filtration for sand in water.",
          misconception:
            "Ordinary filter paper does not remove dissolved salt or sugar.",
        },
      ],
      project:
        "Create a materials investigation board: question, safe method, observations and recommendation for a stated purpose.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Solids and liquids",
          concept:
            "A solid keeps its shape unless a force changes it. A liquid flows and takes the shape of its container while keeping approximately the same volume.",
          vocabulary: [
            "material",
            "property",
            "mixture",
            "separate",
            "solid",
            "liquid",
            "particle",
          ],
          activity:
            "Place a solid block and water in clear containers. Tilt each and observe.",
          practice:
            "Is water solid or liquid at room temperature? What changes when poured into another container?",
          answers:
            "Water is liquid and takes the container's shape; its amount remains the same.",
          misconception: "Changing shape does not mean a liquid has no volume.",
        },
        {
          num: 2,
          title: "Observing changes",
          concept:
            "Changes may affect shape, size or state. Tearing paper changes its shape; melting ice changes state. Observe before and after before deciding what changed.",
          vocabulary: [
            "material",
            "property",
            "mixture",
            "separate",
            "solid",
            "liquid",
            "particle",
          ],
          activity:
            "Fold, tear and crumple paper; observe ice melting in a teacher-led demonstration.",
          practice:
            "Give one reversible and one difficult-to-reverse change. What evidence did you observe?",
          answers:
            "Melting/freezing water is reversible; torn paper is difficult to restore exactly.",
          misconception: "Not every visible change produces a new substance.",
        },
      ],
      project:
        "Create a materials investigation board: question, safe method, observations and recommendation for a stated purpose.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Particle model of matter",
          concept:
            "Matter is made of tiny particles. In solids particles are close and vibrate in place; in liquids they remain close but move past one another; in gases they are far apart and move freely.",
          vocabulary: [
            "material",
            "property",
            "mixture",
            "separate",
            "solid",
            "liquid",
            "particle",
          ],
          activity:
            "Learners model solids standing close in fixed places, liquids close but moving, gases spread out and moving.",
          practice:
            "Which state has particles that move past one another? Why can a gas fill a container?",
          answers:
            "Liquid particles move past one another; gas particles move freely and spread out.",
          misconception:
            "Particles are not tiny versions of the visible material; the model explains behaviour.",
        },
      ],
      project:
        "Create a materials investigation board: question, safe method, observations and recommendation for a stated purpose.",
    },
  },
  biology: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Living and non-living",
          concept:
            "Living things carry out life processes: they need resources, grow, respond and eventually reproduce. A seed is living even when it appears inactive. Movement alone is not a reliable test.",
          vocabulary: [
            "living",
            "growth",
            "habitat",
            "structure",
            "function",
            "producer",
            "consumer",
            "skeleton",
          ],
          activity:
            "Sort pictures of a plant, seed, rock, toy car and animal. Discuss evidence for each classification.",
          practice:
            "Is a seed living? Is a moving toy car living? Explain each answer.",
          answers:
            "A seed can germinate and grow; a toy car does not carry out life processes.",
          misconception: "Do not classify everything that moves as living.",
        },
        {
          num: 2,
          title: "What plants need",
          concept:
            "Plants need light, water, air and suitable conditions. Roots absorb water and anchor the plant; stems support and transport; leaves capture light for photosynthesis.",
          vocabulary: [
            "living",
            "growth",
            "habitat",
            "structure",
            "function",
            "producer",
            "consumer",
            "skeleton",
          ],
          activity:
            "Observe a plant and label roots, stem and leaves. Compare teacher-prepared plant growth records.",
          practice:
            "Name two plant needs. Which part usually absorbs water from soil?",
          answers:
            "Light and water; roots absorb water. A fair test changes one condition while keeping others constant.",
          misconception:
            "Plants make their own food using light, water and carbon dioxide; they do not simply eat soil.",
        },
      ],
      project:
        "Make a field journal for a garden or pictured habitat. Record organisms, structures, needs and one ecological relationship.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Animal structures and functions",
          concept:
            "Animal structures help organisms survive. Fins support movement in water; beaks help birds obtain food; fur or feathers can provide insulation. Classify using biological features, not habitat alone.",
          vocabulary: [
            "living",
            "growth",
            "habitat",
            "structure",
            "function",
            "producer",
            "consumer",
            "skeleton",
          ],
          activity:
            "Compare labelled images of a bird, fish and mammal; match structures to functions.",
          practice: "Which group has feathers? How do fins help fish?",
          answers:
            "Birds have feathers; fins help movement and steering in water.",
          misconception:
            "A whale lives in water but is a mammal; habitat alone does not define the group.",
        },
        {
          num: 2,
          title: "Life cycles",
          concept:
            "A life cycle describes stages in an organism's life. A butterfly develops egg larva pupa adult. A flowering plant may develop seed seedling mature plant flowers/seeds.",
          vocabulary: [
            "living",
            "growth",
            "habitat",
            "structure",
            "function",
            "producer",
            "consumer",
            "skeleton",
          ],
          activity:
            "Arrange picture cards for a butterfly and plant life cycle. Compare stages.",
          practice:
            "Put butterfly stages in order. Give one similarity between plant and animal life cycles.",
          answers:
            "Egg, larva, pupa, adult. Both include growth and reproduction.",
          misconception:
            "Young organisms do not always look like small adults; metamorphosis changes body form.",
        },
      ],
      project:
        "Make a field journal for a garden or pictured habitat. Record organisms, structures, needs and one ecological relationship.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Food chains",
          concept:
            "A food chain shows energy transfer. Plants are producers; animals are consumers. Arrows point from the organism eaten to the organism receiving energy.",
          vocabulary: [
            "living",
            "growth",
            "habitat",
            "structure",
            "function",
            "producer",
            "consumer",
            "skeleton",
          ],
          activity:
            "Build grass grasshopper frog snake with picture cards. Explain each arrow.",
          practice:
            "Make a chain using grass, rabbit and fox. Predict one effect if grass becomes scarce.",
          answers:
            "Grass rabbit fox. Fewer plants may reduce rabbit numbers and later affect foxes.",
          misconception:
            "Arrows show energy transfer, not simply who chases whom.",
        },
        {
          num: 2,
          title: "Bones and movement",
          concept:
            "The skeleton supports the body, protects organs and works with muscles to produce movement. Joints are places where bones meet. Muscles pull on bones; they do not push them.",
          vocabulary: [
            "living",
            "growth",
            "habitat",
            "structure",
            "function",
            "producer",
            "consumer",
            "skeleton",
          ],
          activity:
            "Locate skull, ribs and spine on a body diagram. Bend and straighten an elbow to observe a joint.",
          practice:
            "Name one skeleton function. What is a joint? How do muscles help movement?",
          answers:
            "Support/protection; elbow is a joint; muscles pull on bones.",
          misconception:
            "Bones do not move themselves; muscles generate pulling forces.",
        },
      ],
      project:
        "Make a field journal for a garden or pictured habitat. Record organisms, structures, needs and one ecological relationship.",
    },
  },
  computer_science: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Algorithms as instructions",
          concept:
            "An algorithm is a clear sequence of steps for a task. Instructions need to be precise and ordered. A missing or unclear step can cause a different result.",
          vocabulary: [
            "algorithm",
            "sequence",
            "event",
            "loop",
            "data",
            "privacy",
            "debug",
          ],
          activity:
            "Give a partner directions across a floor grid to reach a picture. Compare precise commands with vague ones.",
          practice:
            "Write or draw three steps for washing hands. What may happen if steps are out of order?",
          answers:
            "Any safe, sensible ordered sequence. Debugging means finding and correcting an error.",
          misconception:
            "Computers do not understand intention; programs must provide explicit instructions.",
        },
        {
          num: 2,
          title: "Patterns and debugging",
          concept:
            "A pattern repeats or follows a rule. Debugging means locating and correcting an error. Test an instruction sequence and change one step at a time.",
          vocabulary: [
            "algorithm",
            "sequence",
            "event",
            "loop",
            "data",
            "privacy",
            "debug",
          ],
          activity:
            "Follow a sequence of arrows with one deliberate error; identify where the route fails.",
          practice:
            "Continue left, right, left, right, __. Correct a robot sequence intended to move forward twice.",
          answers: "Next: left. Correct sequence: forward, forward.",
          misconception:
            "Changing many steps at once makes it difficult to identify the source of an error.",
        },
      ],
      project:
        "Create an unplugged or block-coded story with a sequence and a repeated pattern. Explain one bug and how it was corrected.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Events and sequences",
          concept:
            "A block-based program joins visual commands. An event starts an action, such as clicking a start flag. A sequence is the order commands run; a sprite is a programmable screen object.",
          vocabulary: [
            "algorithm",
            "sequence",
            "event",
            "loop",
            "data",
            "privacy",
            "debug",
          ],
          activity:
            "Use cards or a block tool to make a sprite move when the start event occurs.",
          practice: "What is an event? Order: start, move, say hello.",
          answers:
            "The start flag/click is an event; then move, then say hello.",
          misconception:
            "The event triggers commands; it is not itself the action.",
        },
        {
          num: 2,
          title: "Privacy and safe use",
          concept:
            "Digital citizenship means using technology safely and respectfully. Personal information includes address, password and private contact details. Ask a trusted adult before sharing information or opening unfamiliar links.",
          vocabulary: [
            "algorithm",
            "sequence",
            "event",
            "loop",
            "data",
            "privacy",
            "debug",
          ],
          activity:
            "Sort example information into public and private. Discuss respectful messages and reporting uncomfortable contact.",
          practice:
            "Should you share your home address in a public game chat? Who can help?",
          answers:
            "No; tell a trusted adult. Protect passwords and private details.",
          misconception:
            "Online interactions can affect real people; privacy and kindness matter.",
        },
      ],
      project:
        "Create an unplugged or block-coded story with a sequence and a repeated pattern. Explain one bug and how it was corrected.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Loops and repetition",
          concept:
            "A loop repeats instructions. A repeat block can replace writing the same command many times. The repeat count tells how many times the instructions run.",
          vocabulary: [
            "algorithm",
            "sequence",
            "event",
            "loop",
            "data",
            "privacy",
            "debug",
          ],
          activity:
            "Use floor arrows: repeat clap-step three times. Represent the action with a repeat block.",
          practice:
            "Write an instruction to move forward four times. Why is a loop useful?",
          answers:
            "Repeat 4 times: move forward. It reduces duplicated instructions and makes edits easier.",
          misconception:
            "Ensure the repeat block contains the intended commands, not unrelated actions.",
        },
        {
          num: 2,
          title: "Collecting and displaying data",
          concept:
            "Data are recorded observations. Tally charts count categories; picture and bar charts make comparisons visible. A chart needs a title, labels and a clear scale/key.",
          vocabulary: [
            "algorithm",
            "sequence",
            "event",
            "loop",
            "data",
            "privacy",
            "debug",
          ],
          activity:
            "Survey preferred fruit, record tallies and draw a bar chart with one square per vote.",
          practice:
            "Which fruit received most votes? How many more than the least popular?",
          answers:
            "Use the class results; assess correct scale, labels and comparison.",
          misconception:
            "Read the chart key consistently; do not compare bars without checking the scale.",
        },
      ],
      project:
        "Create an unplugged or block-coded story with a sequence and a repeated pattern. Explain one bug and how it was corrected.",
    },
  },
  robotics: {
    K: {
      lessons: [
        {
          num: 1,
          title: "What is a robot?",
          concept:
            "A robot is a machine that performs actions using instructions or control. Some robots sense their surroundings and respond. A robot may include a body, moving parts and a controller.",
          vocabulary: [
            "robot",
            "mechanism",
            "wheel",
            "axle",
            "sensor",
            "controller",
            "input",
            "output",
          ],
          activity:
            "Compare pictures of a robot vacuum, wind-up toy and bicycle. Ask which senses or follows programmed behaviour.",
          practice:
            "Name a task a robot can do. What might a robot need to detect an obstacle?",
          answers:
            "A robot vacuum may use sensors to detect obstacles; accept other relevant examples.",
          misconception:
            "Not every electronic device is a robot; look for controlled or programmed behaviour.",
        },
        {
          num: 2,
          title: "Wheels and stable structures",
          concept:
            "Wheels and axles help objects roll. Stability is improved by a balanced load, secure connections and often a wider base. Engineers test models and improve them using evidence.",
          vocabulary: [
            "robot",
            "mechanism",
            "wheel",
            "axle",
            "sensor",
            "controller",
            "input",
            "output",
          ],
          activity:
            "Build a simple wheeled vehicle from safe construction pieces. Compare freely rotating wheels with fixed wheels.",
          practice:
            "Why do wheels help a vehicle? Draw a stable tower with a wide base.",
          answers:
            "Free-turning wheels reduce sliding; a wide base often improves stability.",
          misconception:
            "A tall structure is not automatically stable; consider its base and balance.",
        },
      ],
      project:
        "Build a simple model that moves or responds to an input. Label parts, test performance and suggest one improvement.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Levers and pivots",
          concept:
            "A lever is a rigid bar that turns around a pivot or fulcrum. A seesaw is a familiar example. The location of the fulcrum changes the balance and effort needed.",
          vocabulary: [
            "robot",
            "mechanism",
            "wheel",
            "axle",
            "sensor",
            "controller",
            "input",
            "output",
          ],
          activity:
            "Balance a ruler on a pencil and place small counters on both sides. Move the fulcrum and observe.",
          practice:
            "Identify the fulcrum. What changes when it moves closer to the load?",
          answers:
            "The pencil is the fulcrum; moving it changes distances and balance.",
          misconception:
            "Do not confuse the load with the pivot; label parts physically.",
        },
        {
          num: 2,
          title: "Inputs and outputs",
          concept:
            "An input is information or an action a system receives. A controller processes it; an output is the resulting action. Pressing a button can turn on a light or start a motor.",
          vocabulary: [
            "robot",
            "mechanism",
            "wheel",
            "axle",
            "sensor",
            "controller",
            "input",
            "output",
          ],
          activity:
            "Use a low-voltage battery toy with a switch. Identify input, process and output.",
          practice: "For an automatic door, name an input and output.",
          answers: "Input: sensor detects a person. Output: door opens.",
          misconception:
            "A sensor detects; the controller decides; an actuator produces the action.",
        },
      ],
      project:
        "Build a simple model that moves or responds to an input. Label parts, test performance and suggest one improvement.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Sensor-response systems",
          concept:
            "A sensor detects a condition such as light, distance or touch. A controller applies a rule; an output device such as an LED or motor acts. This is a sense-decide-act cycle.",
          vocabulary: [
            "robot",
            "mechanism",
            "wheel",
            "axle",
            "sensor",
            "controller",
            "input",
            "output",
          ],
          activity:
            "Model: if a hand is near, turn on an LED. Identify sensor, rule and output.",
          practice:
            "Design a night-light. What does it sense and what does it do?",
          answers:
            "Sensor detects low light; controller applies rule; LED turns on.",
          misconception:
            "A sensor does not perform the entire task; separate detection, decision and action.",
        },
        {
          num: 2,
          title: "Prototype, test and improve",
          concept:
            "Engineering iterates: plan, build, test against a criterion and improve. Useful measures include distance travelled, successful turns or obstacle detections.",
          vocabulary: [
            "robot",
            "mechanism",
            "wheel",
            "axle",
            "sensor",
            "controller",
            "input",
            "output",
          ],
          activity:
            "Build a simple moving model and test whether it travels a marked distance without tipping. Record one improvement.",
          practice:
            "What is a prototype? Why test instead of assuming it works?",
          answers:
            "A prototype is an early model used to test an idea; testing provides evidence.",
          misconception:
            "Change one design feature at a time so the effect can be understood.",
        },
      ],
      project:
        "Build a simple model that moves or responds to an input. Label parts, test performance and suggest one improvement.",
    },
  },
  engineering: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Designing for a need",
          concept:
            "Engineering begins by identifying a need. A design is a plan for a solution. Engineers consider users, purpose and available materials, then model, test and improve.",
          vocabulary: [
            "need",
            "design",
            "prototype",
            "criterion",
            "constraint",
            "structure",
            "material",
          ],
          activity:
            "Design a stand to keep a storybook off the floor. Sketch, build with blocks and test stability.",
          practice:
            "What need does your design meet? What could you change if it falls?",
          answers:
            "Accept a design that meets the need and a reasoned improvement.",
          misconception:
            "The first idea need not be perfect; testing and revision are normal.",
        },
        {
          num: 2,
          title: "Stable towers",
          concept:
            "A structure has connected parts. A wide base, balanced load and strong connections help stability. Triangles can help structures resist changing shape.",
          vocabulary: [
            "need",
            "design",
            "prototype",
            "criterion",
            "constraint",
            "structure",
            "material",
          ],
          activity:
            "Build a tower from blocks or paper cups. Test with a small safe load; change only the base width.",
          practice:
            "Which tower is more stable? What evidence supports your answer?",
          answers: "Use observed load test and base/balance explanation.",
          misconception:
            "Height alone does not determine strength or stability.",
        },
      ],
      project:
        "Design a useful classroom object, label a sketch, build a safe prototype and test it against one criterion.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Material properties",
          concept:
            "Engineers select materials by properties such as strength, flexibility, weight and water resistance. The best material depends on the purpose. Fair comparisons change one test condition at a time.",
          vocabulary: [
            "need",
            "design",
            "prototype",
            "criterion",
            "constraint",
            "structure",
            "material",
          ],
          activity:
            "Compare equal drops of water on paper, fabric and plastic samples; record absorption.",
          practice:
            "Which material suits a rain cover? Which property makes it suitable?",
          answers: "A water-resistant sample; justify with observations.",
          misconception:
            "No material is best for every purpose; explain trade-offs.",
        },
        {
          num: 2,
          title: "Sketch, measure and make",
          concept:
            "A design sketch communicates an idea. Labels identify parts; measurements help another person reproduce it. A prototype tests whether requirements are met.",
          vocabulary: [
            "need",
            "design",
            "prototype",
            "criterion",
            "constraint",
            "structure",
            "material",
          ],
          activity:
            "Sketch a pencil holder, label three parts and measure height and width.",
          practice: "What does a label communicate? Why include measurements?",
          answers: "Labels identify components; measurements communicate size.",
          misconception:
            "A decorative drawing without labels may not be buildable.",
        },
      ],
      project:
        "Design a useful classroom object, label a sketch, build a safe prototype and test it against one criterion.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "Criteria and constraints",
          concept:
            "Criteria describe what success looks like; constraints are limits such as cost, time, size or materials. The design cycle defines the problem, plans, builds, tests and improves a solution.",
          vocabulary: [
            "need",
            "design",
            "prototype",
            "criterion",
            "constraint",
            "structure",
            "material",
          ],
          activity:
            "Design a paper bridge spanning 20 cm and supporting a small load, using no more than two sheets.",
          practice:
            "State one criterion and one constraint. What should be measured?",
          answers:
            "Criterion: span/hold load. Constraint: paper limit. Measure load and deflection or failure.",
          misconception:
            "Do not confuse desired performance with a restriction.",
        },
        {
          num: 2,
          title: "Simple machines",
          concept:
            "Levers, pulleys and wheels/axles make tasks easier or change force direction. They do not create energy; force and distance are traded.",
          vocabulary: [
            "need",
            "design",
            "prototype",
            "criterion",
            "constraint",
            "structure",
            "material",
          ],
          activity:
            "Identify simple machines around school. Demonstrate a pulley with a light load under teacher supervision.",
          practice:
            "Which machine is used on a flagpole? How can a lever help lift a load?",
          answers:
            "A pulley; a lever can change effort distance or turning effect.",
          misconception:
            "A machine does not remove all effort; there are trade-offs.",
        },
      ],
      project:
        "Design a useful classroom object, label a sketch, build a safe prototype and test it against one criterion.",
    },
  },
  earth_environment: {
    K: {
      lessons: [
        {
          num: 1,
          title: "Weather observations",
          concept:
            "Weather describes air conditions at a particular time and place. Observe sunny, cloudy, rainy or windy conditions. Repeated records reveal patterns. Climate describes longer-term patterns.",
          vocabulary: [
            "weather",
            "climate",
            "rotate",
            "soil",
            "water cycle",
            "habitat",
            "conserve",
          ],
          activity:
            "Record daily weather symbols for one week from a safe place. Stay indoors during storms.",
          practice: "What is today's weather? Why observe over several days?",
          answers:
            "Answers depend on observations; repeated records reveal patterns.",
          misconception: "One day's weather is not climate.",
        },
        {
          num: 2,
          title: "Day and night",
          concept:
            "Earth rotates around an axis. The side facing the Sun experiences day; the side turned away experiences night. A lamp and globe model this process.",
          vocabulary: [
            "weather",
            "climate",
            "rotate",
            "soil",
            "water cycle",
            "habitat",
            "conserve",
          ],
          activity:
            "Use a lamp as the Sun and rotate a globe. Identify the day and night sides.",
          practice: "What causes day and night? Does the Sun go out at night?",
          answers:
            "Earth's rotation causes day and night; the Sun does not switch off.",
          misconception:
            "The Sun's apparent movement is explained by Earth's rotation.",
        },
      ],
      project:
        "Keep a weather or habitat record and propose one measurable action to care for a local environment.",
    },
    1: {
      lessons: [
        {
          num: 1,
          title: "Land, water and soil",
          concept:
            "Earth includes landforms, rivers, lakes and oceans. Soil contains mineral particles, organic matter, air and water. Soil supports plants and many organisms.",
          vocabulary: [
            "weather",
            "climate",
            "rotate",
            "soil",
            "water cycle",
            "habitat",
            "conserve",
          ],
          activity:
            "Compare clean sandy soil and garden soil. Observe texture and water drainage using small measured amounts.",
          practice: "Name two places water is found. Why is soil important?",
          answers:
            "Rivers, lakes, oceans and groundwater; soil supports plant growth.",
          misconception:
            "Soil is not simply dirt; it is a mixture with living and non-living components.",
        },
        {
          num: 2,
          title: "The Sun and shadows",
          concept:
            "The Sun is a star and Earth's main natural light source. An object blocks light to form a shadow. Shadow length and direction change as the Sun's apparent position changes.",
          vocabulary: [
            "weather",
            "climate",
            "rotate",
            "soil",
            "water cycle",
            "habitat",
            "conserve",
          ],
          activity:
            "Mark the shadow of a stick at different times in a safe sunny place. Never look directly at the Sun.",
          practice:
            "Why does a shadow form? How might its length change during the day?",
          answers:
            "An object blocks light; shadow length changes with apparent solar position.",
          misconception:
            "Never view the Sun directly; use safe indirect observation.",
        },
      ],
      project:
        "Keep a weather or habitat record and propose one measurable action to care for a local environment.",
    },
    2: {
      lessons: [
        {
          num: 1,
          title: "The water cycle",
          concept:
            "Water moves between Earth's surface and atmosphere. Evaporation changes liquid water to vapour; condensation forms droplets; precipitation falls as rain, snow or hail; water collects or infiltrates.",
          vocabulary: [
            "weather",
            "climate",
            "rotate",
            "soil",
            "water cycle",
            "habitat",
            "conserve",
          ],
          activity:
            "Observe droplets forming in a sealed clear bag containing a little water taped to a sunny window. Explain limits of the model.",
          practice:
            "Order evaporation, condensation and precipitation. What supplies energy for evaporation?",
          answers:
            "Evaporation condensation precipitation; the Sun supplies much of the energy.",
          misconception:
            "Visible clouds contain tiny droplets or ice crystals, not just invisible vapour.",
        },
        {
          num: 2,
          title: "Habitats and conservation",
          concept:
            "A habitat provides food, water, shelter and suitable conditions. People depend on natural resources such as water, soil and forests. Conservation reduces waste and protects ecosystems.",
          vocabulary: [
            "weather",
            "climate",
            "rotate",
            "soil",
            "water cycle",
            "habitat",
            "conserve",
          ],
          activity:
            "Study a garden or pond habitat using pictures or safe observation. List organisms and needs; suggest a protective action.",
          practice:
            "What does a habitat provide? Give two ways to reduce water waste at school.",
          answers:
            "Food, water, shelter and conditions; close taps, fix leaks, reuse water appropriately.",
          misconception:
            "Food alone is not enough; organisms also need suitable shelter and conditions.",
        },
      ],
      project:
        "Keep a weather or habitat record and propose one measurable action to care for a local environment.",
    },
  },
};

export const getStemLessons = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
): StemGradeLessons | undefined => {
  const map = STEM_LESSONS[courseSlug as StemCourseSlug];
  return map?.[gradeId];
};
