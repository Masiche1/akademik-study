import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";

export type StemQuizQuestion = {
  q: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
};

/**
 * Interactive check-for-understanding questions for the authored K-2 lessons.
 * Outer array index matches the lesson order in STEM_LESSONS.
 */
export const STEM_QUIZ: Record<
  StemCourseSlug,
  Partial<Record<StemGradeId, StemQuizQuestion[][]>>
> = {
  mathematics: {
    K: [
      [
        {
          q: "Count the apples: 🍎🍎🍎🍎🍎 — how many are there?",
          options: ["4", "5", "6"],
          answer: 1,
        },
        {
          q: "You count 7 buttons into a cup, then spread them out. How many buttons are there now?",
          options: ["Fewer than 7", "Still 7", "More than 7"],
          answer: 1,
        },
        {
          q: "Which set has MORE: ⭐⭐⭐ or ⭐⭐⭐⭐⭐⭐?",
          options: ["3 stars", "6 stars", "They are the same"],
          answer: 1,
        },
      ],
      [
        {
          q: "What comes next? 🔴🔵🔴🔵___",
          options: ["🔴", "🔵", "🟢"],
          answer: 0,
        },
        {
          q: "In the pattern circle-square-circle-square, what is the repeating unit?",
          options: ["Just circle", "circle-square", "square-circle-square"],
          answer: 1,
        },
        {
          q: "⭐🌙⭐🌙⭐___ — what comes next?",
          options: ["⭐", "🌙", "☀️"],
          answer: 1,
        },
      ],
    ],
    "1": [
      [
        {
          q: "In the number 34, what does the digit 3 stand for?",
          options: ["3 ones", "30 (three tens)", "3 hundreds"],
          answer: 1,
        },
        {
          q: "How many tens and ones are in 52?",
          options: [
            "5 tens and 2 ones",
            "2 tens and 5 ones",
            "50 tens and 2 ones",
          ],
          answer: 0,
        },
        {
          q: "Which number is greater: 42 or 24?",
          options: ["24", "42", "They are equal"],
          answer: 1,
        },
      ],
      [
        {
          q: "What is 7 + 6?",
          options: ["12", "13", "14"],
          answer: 1,
        },
        {
          q: "What is 15 − 8?",
          options: ["6", "7", "8"],
          answer: 1,
        },
        {
          q: "9 birds are in a tree. 4 more arrive. How many birds now?",
          options: ["12", "13", "14"],
          answer: 1,
        },
      ],
    ],
    "2": [
      [
        {
          q: "Write 305 in expanded form.",
          options: ["300 + 5", "30 + 5", "3 + 0 + 5"],
          answer: 0,
        },
        {
          q: "What is a good estimate for 248 + 137?",
          options: ["About 200", "About 390", "About 500"],
          answer: 1,
        },
        {
          q: "In 462, what is the value of the digit 4?",
          options: ["4", "40", "400"],
          answer: 2,
        },
      ],
      [
        {
          q: "4 groups of 3 counters is the same as:",
          options: ["4 + 3", "4 × 3 = 12", "4 − 3"],
          answer: 1,
        },
        {
          q: "What is 5 × 2?",
          options: ["7", "10", "25"],
          answer: 1,
        },
        {
          q: "An array shows 3 rows of 4 counters. Which multiplication does it show?",
          options: ["3 + 4", "3 × 4 = 12", "4 − 3"],
          answer: 1,
        },
      ],
    ],
  },
  physics: {
    K: [
      [
        {
          q: "A push or a pull is called a…",
          options: ["Force", "Shadow", "Sound"],
          answer: 0,
        },
        {
          q: "Which one can a force do?",
          options: [
            "Start or stop motion",
            "Change colour only",
            "Make light appear",
          ],
          answer: 0,
        },
        {
          q: "Which surface slows a toy car MORE: carpet or smooth floor?",
          options: ["Smooth floor", "Carpet", "Both the same"],
          answer: 1,
        },
      ],
      [
        {
          q: "A shadow forms when an object…",
          options: ["Blocks light", "Makes sound", "Gets very hot"],
          answer: 0,
        },
        {
          q: "Is a shadow a real substance you could touch?",
          options: [
            "Yes, it is solid",
            "No — it is a region receiving less light",
            "Yes, it is made of darkness",
          ],
          answer: 1,
        },
        {
          q: "Which TWO are natural light sources?",
          options: [
            "The Sun and stars",
            "A torch and a candle",
            "A phone screen and a bulb",
          ],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "Sound is produced by…",
          options: ["Vibrating objects", "Very hot objects", "Bright objects"],
          answer: 0,
        },
        {
          q: "When a vibration is FASTER, the pitch sounds…",
          options: ["Lower", "Higher", "The same"],
          answer: 1,
        },
        {
          q: "When you hit a drum, what is vibrating?",
          options: ["The drum skin", "The air only", "Your hands only"],
          answer: 0,
        },
      ],
      [
        {
          q: "What happens to ice left in a warm room?",
          options: [
            "It melts into water",
            "It becomes steam instantly",
            "Nothing changes",
          ],
          answer: 0,
        },
        {
          q: "Melted ice is still…",
          options: ["Water", "A new substance", "Air"],
          answer: 0,
        },
        {
          q: "Heating or cooling can change…",
          options: [
            "Temperature and state",
            "The object's name",
            "Nothing at all",
          ],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "Which material is attracted by a magnet?",
          options: ["A steel paper clip", "A plastic ruler", "A wooden block"],
          answer: 0,
        },
        {
          q: "When two like poles of magnets meet, they…",
          options: ["Attract", "Repel", "Disappear"],
          answer: 1,
        },
        {
          q: "Is aluminium foil magnetic?",
          options: [
            "Yes, all metals are",
            "No — not all metals are magnetic",
            "Only when heated",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "A simple circuit needs a complete…",
          options: [
            "Conducting path (loop)",
            "Open gap",
            "Very long wire only",
          ],
          answer: 0,
        },
        {
          q: "What happens to the lamp when you OPEN the switch?",
          options: ["It gets brighter", "It goes out", "Nothing changes"],
          answer: 1,
        },
        {
          q: "Which is a SAFE circuit rule?",
          options: [
            "Use only low-voltage classroom kits",
            "Use mains electricity for fun",
            "Mix water and circuits",
          ],
          answer: 0,
        },
      ],
    ],
  },
  chemistry: {
    K: [
      [
        {
          q: "Which material is HARD?",
          options: ["Paper", "Stone", "Cloth"],
          answer: 1,
        },
        {
          q: "Rubber is…",
          options: ["Hard", "Flexible", "Transparent"],
          answer: 1,
        },
        {
          q: "When handling unknown substances, we should NEVER…",
          options: [
            "Taste or smell them directly",
            "Look at them",
            "Ask a teacher",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Sand mixed with water can be separated by…",
          options: ["Filtering", "Freezing", "Burning"],
          answer: 0,
        },
        {
          q: "Salt dissolved in water is still…",
          options: ["A mixture", "A new substance", "Gone forever"],
          answer: 0,
        },
        {
          q: "A sieve separates things by their…",
          options: ["Size", "Colour only", "Weight only"],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "Which one is a LIQUID?",
          options: ["Water", "A stone", "A wooden spoon"],
          answer: 0,
        },
        {
          q: "A solid keeps its own…",
          options: ["Shape", "Temperature", "Colour always"],
          answer: 0,
        },
        {
          q: "When you pour a liquid into a cup, it…",
          options: [
            "Takes the shape of the cup",
            "Keeps its old shape",
            "Disappears",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Ice melting into water is a ___ change.",
          options: ["Physical (reversible)", "Chemical", "Impossible"],
          answer: 0,
        },
        {
          q: "Burning paper is a ___ change.",
          options: ["Physical", "Chemical", "Neither"],
          answer: 1,
        },
        {
          q: "Recording observations BEFORE and AFTER helps us…",
          options: [
            "See exactly what changed",
            "Make the change bigger",
            "Forget the experiment",
          ],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "In the particle model, solid particles are…",
          options: [
            "Close together, vibrating in place",
            "Far apart, moving freely",
            "Nowhere at all",
          ],
          answer: 0,
        },
        {
          q: "Gas particles are…",
          options: [
            "Far apart and moving freely",
            "Locked in one spot",
            "Liquid particles",
          ],
          answer: 0,
        },
        {
          q: "In which state do particles move past one another?",
          options: ["Solid", "Liquid", "Neither"],
          answer: 1,
        },
      ],
    ],
  },
  biology: {
    K: [
      [
        {
          q: "Which one is LIVING?",
          options: ["A dog", "A rock", "A toy car"],
          answer: 0,
        },
        {
          q: "What do living things need to grow?",
          options: ["Water, light and air", "Only toys", "Nothing at all"],
          answer: 0,
        },
        {
          q: "A rock is…",
          options: ["Living", "Non-living", "Half living"],
          answer: 1,
        },
      ],
      [
        {
          q: "Plants make their food using…",
          options: ["Sunlight", "Soil only", "Toy cars"],
          answer: 0,
        },
        {
          q: "Plant roots take in…",
          options: ["Water", "Sunlight directly", "Birds"],
          answer: 0,
        },
        {
          q: "What helps a plant stand up tall?",
          options: ["Its stem", "Its flower colour", "Its smell"],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "What do fish gills help them do?",
          options: ["Breathe underwater", "Fly", "Dig holes"],
          answer: 0,
        },
        {
          q: "Bird wings help birds…",
          options: ["Fly", "Swim only", "Dig"],
          answer: 0,
        },
        {
          q: "Match the body part: legs help animals…",
          options: ["Walk and run", "Breathe", "See colours"],
          answer: 0,
        },
      ],
      [
        {
          q: "A butterfly's life cycle goes: egg → ___ → adult.",
          options: ["Caterpillar", "Fish", "Seed"],
          answer: 0,
        },
        {
          q: "A new plant grows from a…",
          options: ["Seed", "Rock", "Toy"],
          answer: 0,
        },
        {
          q: "The LAST stage of a life cycle is usually the…",
          options: ["Adult", "Egg only", "Nothing"],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "In a food chain, plants are called…",
          options: ["Producers", "Consumers", "Decomposers"],
          answer: 0,
        },
        {
          q: "A lion that eats a zebra is a…",
          options: ["Producer", "Consumer", "Decomposer"],
          answer: 1,
        },
        {
          q: "Which organisms break down dead matter?",
          options: [
            "Fungi and bacteria",
            "Lions and zebras",
            "Grass and trees",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Bones help us…",
          options: ["Move and support the body", "Digest food", "See colours"],
          answer: 0,
        },
        {
          q: "What are joints for?",
          options: [
            "Letting bones bend and move",
            "Making blood",
            "Digesting food",
          ],
          answer: 0,
        },
        {
          q: "Muscles move the body by pulling on…",
          options: ["Bones", "Shadows", "Clouds"],
          answer: 0,
        },
      ],
    ],
  },
  computer_science: {
    K: [
      [
        {
          q: "An algorithm is…",
          options: [
            "Step-by-step instructions",
            "A computer screen",
            "A kind of robot",
          ],
          answer: 0,
        },
        {
          q: "Brushing your teeth needs steps IN ORDER. This is called…",
          options: ["Sequencing", "Debugging", "Looping"],
          answer: 0,
        },
        {
          q: "To make tea, which comes FIRST?",
          options: ["Boil the water", "Pour the tea", "Add sugar"],
          answer: 0,
        },
      ],
      [
        {
          q: "Debugging means…",
          options: [
            "Finding and fixing mistakes",
            "Breaking the computer",
            "Drawing pictures",
          ],
          answer: 0,
        },
        {
          q: "When instructions repeat again and again, we call it a…",
          options: ["Loop", "Bug", "File"],
          answer: 0,
        },
        {
          q: "If your pattern goes wrong, the best thing to do is…",
          options: [
            "Check each step carefully",
            "Give up",
            "Blame the computer",
          ],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "An 'event' in computing happens when…",
          options: [
            "Something triggers it (like a click)",
            "The computer sleeps",
            "You turn it off",
          ],
          answer: 0,
        },
        {
          q: "'Sequence' means…",
          options: [
            "Steps in the right order",
            "Any order is fine",
            "Only one step",
          ],
          answer: 0,
        },
        {
          q: "A sprite moves when it receives…",
          options: ["An event/block", "A sandwich", "A nap"],
          answer: 0,
        },
      ],
      [
        {
          q: "Online, we should NEVER share our…",
          options: [
            "Password or personal details",
            "Favourite colour",
            "A drawing",
          ],
          answer: 0,
        },
        {
          q: "If something scary or confusing happens online, you should…",
          options: [
            "Tell a trusted adult",
            "Keep it secret",
            "Meet the person",
          ],
          answer: 0,
        },
        {
          q: "Kind digital communication means…",
          options: [
            "Being respectful online",
            "Sending mean messages",
            "Sharing everything",
          ],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "A loop makes the computer…",
          options: ["Repeat instructions", "Stop working", "Forget everything"],
          answer: 0,
        },
        {
          q: "Why use a loop instead of writing steps many times?",
          options: [
            "It saves time and avoids mistakes",
            "It is more confusing",
            "Loops do not work",
          ],
          answer: 0,
        },
        {
          q: "'Repeat 4 times' is an example of a…",
          options: ["Loop", "Bug", "Password"],
          answer: 0,
        },
      ],
      [
        {
          q: "A tally chart counts things using…",
          options: ["Marks grouped in fives", "Pictures only", "Words"],
          answer: 0,
        },
        {
          q: "A bar graph helps us see…",
          options: [
            "Quantities visually",
            "Secret messages",
            "The weather only",
          ],
          answer: 0,
        },
        {
          q: "The FIRST step in collecting data is to…",
          options: [
            "Ask questions or gather information",
            "Draw the graph",
            "Delete everything",
          ],
          answer: 0,
        },
      ],
    ],
  },
  robotics: {
    K: [
      [
        {
          q: "A robot is a machine that…",
          options: [
            "Follows instructions to do tasks",
            "Only sits still",
            "Is always alive",
          ],
          answer: 0,
        },
        {
          q: "Robots can…",
          options: [
            "Move, sense and do tasks",
            "Eat food",
            "Sleep like humans",
          ],
          answer: 0,
        },
        {
          q: "A toy robot you control with a remote is still…",
          options: ["A simple robot", "Not a robot", "A plant"],
          answer: 0,
        },
      ],
      [
        {
          q: "Wheels help things…",
          options: ["Roll and move easily", "Float", "Glow"],
          answer: 0,
        },
        {
          q: "A stable structure is one that…",
          options: [
            "Doesn't fall over easily",
            "Falls instantly",
            "Is invisible",
          ],
          answer: 0,
        },
        {
          q: "A WIDE base makes a structure…",
          options: ["More stable", "Less stable", "Heavier only"],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "A lever pivots (turns) on a point called the…",
          options: ["Fulcrum", "Motor", "Sensor"],
          answer: 0,
        },
        {
          q: "A seesaw is an example of a…",
          options: ["Lever", "Circuit", "Robot"],
          answer: 0,
        },
        {
          q: "Push down one side of a seesaw and the other side…",
          options: ["Goes up", "Goes down", "Disappears"],
          answer: 0,
        },
      ],
      [
        {
          q: "An INPUT gives information INTO a machine. Which is an input?",
          options: [
            "A button press or sensor",
            "The robot's movement",
            "A printed picture",
          ],
          answer: 0,
        },
        {
          q: "An OUTPUT is…",
          options: [
            "What the machine does or produces",
            "A secret code",
            "The instructions only",
          ],
          answer: 0,
        },
        {
          q: "A light sensor that detects brightness is an example of an…",
          options: ["Input", "Output", "Battery"],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "A sensor can detect things like…",
          options: [
            "Light, sound, touch or distance",
            "Only colour",
            "Only numbers",
          ],
          answer: 0,
        },
        {
          q: "Sensor → process → motor is an example of…",
          options: ["Input-process-output", "A broken robot", "A battery"],
          answer: 0,
        },
        {
          q: "An ultrasonic sensor is used to measure…",
          options: ["Distance", "Colour", "Taste"],
          answer: 0,
        },
      ],
      [
        {
          q: "In the design process, the FIRST step is usually to…",
          options: [
            "Plan or imagine the solution",
            "Throw it away",
            "Test randomly",
          ],
          answer: 0,
        },
        {
          q: "Testing a prototype shows you…",
          options: [
            "What works and what doesn't",
            "Nothing useful",
            "How to break it",
          ],
          answer: 0,
        },
        {
          q: "'Improving' a design means…",
          options: [
            "Making it better after testing",
            "Making it worse",
            "Stopping forever",
          ],
          answer: 0,
        },
      ],
    ],
  },
  engineering: {
    K: [
      [
        {
          q: "Every design starts with a…",
          options: ["Need or problem", "Random idea", "Shop"],
          answer: 0,
        },
        {
          q: "Who is the 'user' in design?",
          options: [
            "The person who will use it",
            "The designer only",
            "The shopkeeper",
          ],
          answer: 0,
        },
        {
          q: "After drawing a design, what do we do next?",
          options: ["Make and test it", "Forget it", "Eat it"],
          answer: 0,
        },
      ],
      [
        {
          q: "A WIDE base makes a tower…",
          options: ["More stable", "Less stable", "Taller only"],
          answer: 0,
        },
        {
          q: "Triangles make strong…",
          options: ["Structures", "Clouds", "Stories"],
          answer: 0,
        },
        {
          q: "You can test a tower's strength by…",
          options: [
            "Gently pushing or observing",
            "Dropping it from high",
            "Painting it",
          ],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "Which material is FLEXIBLE?",
          options: ["Rubber band", "Stone", "Glass"],
          answer: 0,
        },
        {
          q: "Which material is HARD?",
          options: ["Metal", "Fabric", "Paper"],
          answer: 0,
        },
        {
          q: "We choose materials based on their…",
          options: ["Properties", "Names only", "Colours only"],
          answer: 0,
        },
      ],
      [
        {
          q: "A sketch shows…",
          options: ["Your design idea", "The finished size", "A secret"],
          answer: 0,
        },
        {
          q: "Measuring gives you…",
          options: ["The exact size", "A guess", "A colour"],
          answer: 0,
        },
        {
          q: "When making something, we follow…",
          options: ["The plan or sketch", "Random steps", "Nothing"],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "'Criteria' in design means…",
          options: [
            "What the design must do or achieve",
            "Random wishes",
            "The colour only",
          ],
          answer: 0,
        },
        {
          q: "'Constraints' are limits like…",
          options: ["Materials, time and cost", "Nothing", "Only ideas"],
          answer: 0,
        },
        {
          q: "A good design meets the criteria while respecting…",
          options: ["The constraints", "Nothing", "Only speed"],
          answer: 0,
        },
      ],
      [
        {
          q: "A lever helps change…",
          options: ["Force or its direction", "The weather", "Colours"],
          answer: 0,
        },
        {
          q: "A pulley helps you lift…",
          options: ["Heavy things more easily", "Nothing", "Clouds"],
          answer: 0,
        },
        {
          q: "A wheel and axle helps things…",
          options: ["Move easily", "Float", "Disappear"],
          answer: 0,
        },
      ],
    ],
  },
  earth_environment: {
    K: [
      [
        {
          q: "'Weather' means…",
          options: [
            "What the sky and air are like now",
            "The whole year",
            "A type of rock",
          ],
          answer: 0,
        },
        {
          q: "A rainy day has ___ weather.",
          options: ["Wet", "Sunny", "Snowy always"],
          answer: 0,
        },
        {
          q: "How do we observe weather?",
          options: [
            "By looking and feeling outside",
            "By tasting the air",
            "By closing our eyes",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Daytime happens when we face…",
          options: ["The Sun", "The Moon only", "Nothing"],
          answer: 0,
        },
        {
          q: "Night happens when Earth faces…",
          options: [
            "Away from the Sun",
            "Towards the Sun",
            "Towards the Moon only",
          ],
          answer: 0,
        },
        {
          q: "The Sun appears to…",
          options: ["Rise and set", "Stay still", "Disappear forever"],
          answer: 0,
        },
      ],
    ],
    "1": [
      [
        {
          q: "Soil is found…",
          options: ["On the land/ground", "In the sky", "Inside rocks only"],
          answer: 0,
        },
        {
          q: "Water collects in places like…",
          options: ["Rivers, lakes and the sea", "The sky only", "Inside soil"],
          answer: 0,
        },
        {
          q: "'Land' includes things like…",
          options: ["Hills, plains and valleys", "Clouds", "Stars"],
          answer: 0,
        },
      ],
      [
        {
          q: "Shadows are LONGEST at…",
          options: ["Morning or evening", "Midday", "Midnight"],
          answer: 0,
        },
        {
          q: "The Sun gives us…",
          options: ["Light and warmth", "Rain only", "Nothing"],
          answer: 0,
        },
        {
          q: "A shadow points…",
          options: ["Away from the light source", "Towards the Sun", "Nowhere"],
          answer: 0,
        },
      ],
    ],
    "2": [
      [
        {
          q: "When water is heated by the Sun, it…",
          options: ["Evaporates into the air", "Disappears", "Freezes"],
          answer: 0,
        },
        {
          q: "Rain falls from…",
          options: ["Clouds", "The Sun", "The ground"],
          answer: 0,
        },
        {
          q: "The water cycle…",
          options: [
            "Repeats again and again",
            "Happens once",
            "Never ends badly",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A habitat is…",
          options: [
            "A place where animals and plants live",
            "A type of food",
            "A building",
          ],
          answer: 0,
        },
        {
          q: "Cutting down too many trees can destroy…",
          options: ["Animal habitats", "The Sun", "Rivers only"],
          answer: 0,
        },
        {
          q: "'Conservation' means…",
          options: [
            "Protecting nature and resources",
            "Wasting water",
            "Cutting all trees",
          ],
          answer: 0,
        },
      ],
    ],
  },
};

export const getStemQuiz = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
  lessonIndex: number,
): StemQuizQuestion[] | undefined =>
  STEM_QUIZ[courseSlug as StemCourseSlug]?.[gradeId]?.[lessonIndex];
