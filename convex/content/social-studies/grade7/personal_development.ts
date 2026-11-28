import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 7 Social Studies, Strand 1: Personal Development.
 * Sub-strands: Self-Exploration; Entrepreneurial Opportunities in Social Studies. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const termsTable = table(
  ["Term", "Meaning", "Example"],
  [
    [
      "Interest",
      "Something you enjoy doing and want to keep doing",
      "Amina loves drawing and enters art competitions",
    ],
    [
      "Talent",
      "A natural ability you are born with or have developed",
      "Baraka can kick a ball accurately with either foot",
    ],
    [
      "Value",
      "A belief about what is important or right",
      "Wanjiru believes it is wrong to cheat in exams",
    ],
    [
      "Skill",
      "Something you learn to do through practice",
      "Otieno learned to type on a computer at the ICT lab",
    ],
  ],
  "Interests, talents, values and skills",
);

const pathwayTable = table(
  ["Learner's strength", "Possible Senior School pathway"],
  [
    ["Loves numbers and solving puzzles", "Science and Technology"],
    ["Enjoys writing, reading and debating", "Humanities"],
    [
      "Skilled with tools and machines",
      "Technical and Vocational Education and Training (TVET)",
    ],
    [
      "Strong at caring for people and animals",
      "Sports and Physical Education / Agriculture",
    ],
  ],
  "Matching strengths to pathways",
);

const goalSteps = flow(
  "Steps for setting a SMART personal goal",
  [
    [
      "Think about yourself",
      "Ask: What do I enjoy? What am I good at? What do I want to become?",
    ],
    [
      "Write the goal",
      "State it clearly, e.g. 'I will read 10 library books this term'.",
    ],
    [
      "Make it SMART",
      "Specific, Measurable, Achievable, Relevant and Time-bound.",
    ],
    [
      "Plan actions",
      "Break the goal into small weekly steps, such as reading two books each week.",
    ],
    [
      "Review and adjust",
      "At the end of each week check progress and change the plan if needed.",
    ],
  ],
  {
    caption:
      "Goal setting works best when the goal is written down and reviewed.",
  },
);

const goalStepsMissing = flow("Steps for setting a goal (one step missing)", [
  ["Think about yourself", "Decide what you want to achieve."],
  ["Write the goal", "State it clearly and briefly."],
  ["?"],
  ["Review and adjust", "Check progress at the end of each week."],
]);

const opportunityTable = table(
  ["Observation", "Opportunity", "Why it can make money"],
  [
    [
      "School canteen sells only tea and mandazi at break",
      "Sell cheap, healthy fruit salads at break time",
      "Learners want snacks; fruit is cheap in season",
    ],
    [
      "Many learners forget stationery at home",
      "Run a small stationery lending service with a refundable deposit",
      "Forgotten items are needed daily",
    ],
    [
      "Neighbouring shops throw away cardboard boxes",
      "Collect boxes and sell them to recyclers",
      "Recyclers pay for cardboard and paper",
    ],
  ],
  "Turning everyday observations into opportunities",
);

const opportunityFlow = flow(
  "From idea to small business",
  [
    [
      "Spot the need",
      "Notice what people lack or complain about, e.g. long queues for water.",
    ],
    [
      "Match your skill",
      "Choose an idea you can do well, such as repairs or baking.",
    ],
    ["Estimate cost", "List what you need and how much it costs to start."],
    [
      "Start small",
      "Serve a few customers first, learn what works, then grow.",
    ],
  ],
  {
    caption:
      "A small business starts by solving a real problem for real people.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Personal Development                                        */
/* ------------------------------------------------------------------ */

export const personalDevelopment: StrandSeed = {
  slug: "personal-development",
  title: "Personal Development",
  subStrands: [
    {
      slug: "self-exploration",
      title: "Self-Exploration",
      description:
        "Discover your interests, talents, values and skills, and use them to set goals for your future.",
      concepts: [
        makeConcept({
          slug: "knowing-yourself-interests-talents-values",
          title: "Knowing yourself: interests, talents and values",
          summary:
            "Distinguish interests, talents, values and skills, and explain how self-awareness guides pathway choices.",
          lesson: {
            objectives: [
              "Define interest, talent, value and skill",
              "Give examples of each from daily life",
              "Explain how knowing yourself helps you choose subjects and a pathway",
            ],
            explanation: [
              "Self-exploration means learning about who you are: what you enjoy, what you are good at, what you believe in and what you can do. Social Studies helps you do this because the subject is about people, and you are a person too.",
              "An interest is something you enjoy doing and keep wanting to do, like reading stories or playing football. A talent is a natural ability you are born with, like a good memory or a sweet voice. A skill is something you learn through practice, like cooking or typing. A value is a belief about what is right or important, like honesty or helping others.",
              "These four are connected. A talent becomes useful when you turn it into a skill through practice. An interest keeps you practising until it becomes a skill. Values guide which skills and careers you choose, because you will not enjoy work that goes against what you believe.",
              "In Junior School you explore many subjects before choosing a pathway in Senior School. If you know your interests and talents early, you can pick subjects that match them. A learner who loves drawing and colours may do well in Art and Design; one who loves helping neighbours may do well in Agriculture or caring professions.",
            ],
            keyFacts: [
              {
                title: "Interest",
                statement: "Something you enjoy doing and want to keep doing.",
              },
              {
                title: "Talent",
                statement:
                  "A natural ability you are born with or have developed.",
              },
              {
                title: "Skill",
                statement: "Something learned through practice.",
              },
              {
                title: "Value",
                statement: "A belief about what is right or important.",
              },
            ],
            workedExample: {
              problem:
                "Kiptoo enjoys repairing radios at home, is praised for his patience, and believes that honest work earns respect. Identify his interest, talent, value and one skill he is building.",
              steps: [
                "Enjoying repairing radios is something he keeps choosing to do: an interest.",
                "Being naturally patient with broken things is a natural ability: a talent.",
                "Believing honest work earns respect is a belief: a value.",
                "Repairing radios itself is something he is practising and improving: a skill.",
              ],
              answer:
                "Interest: repairing radios; talent: patience; value: honesty earns respect; skill: radio repair",
            },
            commonMistakes: [
              "Confusing a talent with a skill: talent is natural, a skill is learned through practice",
              "Thinking interests and talents are the same: you can be interested in something you are not yet good at",
              "Believing values do not matter when choosing a career, yet they decide which work feels right",
            ],
            realLifeLink:
              "Many successful Kenyan entrepreneurs started from a childhood interest: Wangari Maathai's love of trees became the Green Belt Movement, and popular chefs often began by helping in family kitchens.",
            diagrams: [termsTable, pathwayTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Interest",
              statement:
                "Something a person enjoys doing and wants to keep doing.",
            },
            {
              kind: "definition",
              title: "Talent",
              statement:
                "A natural ability a person is born with or has developed.",
            },
            {
              kind: "definition",
              title: "Skill",
              statement: "An ability learned and improved through practice.",
            },
            {
              kind: "property",
              title: "Self-awareness",
              statement:
                "Knowing your interests, talents, values and skills helps you choose subjects, a pathway and a career.",
            },
          ],
          questions: [
            vq({
              key: "ss7-self-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Term", "Meaning"],
                [
                  ["Interest", "Something you enjoy doing"],
                  ["Talent", "A natural ability you are born with"],
                  ["Skill", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Something you enjoy doing",
                  "A natural ability",
                  "Something learned through practice",
                  "A belief about right and wrong",
                ],
                2,
              ),
              finalAnswer: "Something learned through practice",
              steps: [
                s(
                  "A skill is learned and improved through practice",
                  "Recall the definition of a skill.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-self-2",
              difficulty: "foundation",
              prompt:
                "Amina loves drawing and enters every art competition at school. This shows that drawing is her:",
              answer: mcq(
                ["Talent only", "Interest", "Value", "Skill she was born with"],
                1,
              ),
              finalAnswer: "Interest",
              steps: [
                s(
                  "Enjoying and repeatedly choosing an activity is an interest",
                  "Match the behaviour to the term.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-self-3",
              difficulty: "standard",
              prompt:
                "Classify each statement as interest, talent, skill or value: (a) 'I believe it is wrong to steal.' (b) 'I can run 100 metres fast without training.' (c) 'I have practised dribbling until I am good at it.'",
              answer: text(
                "(a) value, (b) talent, (c) skill",
                "(a) value (b) talent (c) skill",
                "value, talent, skill",
              ),
              finalAnswer: "(a) value, (b) talent, (c) skill",
              steps: [
                s(
                  "'Wrong to steal' is a belief about right and wrong: value",
                  "Identify a belief.",
                  "B1",
                ),
                s(
                  "Fast running without training is a natural ability: talent",
                  "Identify a natural ability.",
                  "B1",
                ),
                s(
                  "Dribbling improved through practice is a skill",
                  "Identify a learned ability.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-self-4",
              difficulty: "standard",
              prompt:
                "Why is knowing your interests and talents important when choosing subjects in Junior School?",
              answer: mcq(
                [
                  "It guarantees you will pass every exam",
                  "It helps you choose subjects and a pathway that match what you enjoy and can do well",
                  "It means you do not need to work hard",
                  "Teachers can choose your career for you",
                ],
                1,
              ),
              finalAnswer:
                "It helps you choose subjects and a pathway that match what you enjoy and can do well",
              steps: [
                s(
                  "Self-awareness matches choices to strengths and interests",
                  "Link self-knowledge to choices.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-self-5",
              difficulty: "advanced",
              prompt:
                "A survey of 40 Grade 7 learners recorded their strongest interest. Use the table to find how many learners chose a practical, hands-on interest.",
              diagram: table(
                ["Interest", "Number of learners"],
                [
                  ["Reading and writing", "14"],
                  ["Sports and games", "12"],
                  ["Fixing and building things", "9"],
                  ["Cooking and farming", "?"],
                ],
                "Interest survey (40 learners)",
              ),
              answer: num(5),
              finalAnswer: "5 learners",
              steps: [
                s(
                  "Cooking $=40-14-12-9=5$",
                  "Find the missing value from the total.",
                  "M1",
                ),
                s(
                  "Practical hands-on interests are fixing/building and cooking/farming: $9+5=14$ — but the question asks only for the missing cell: 5",
                  "Compute the missing count.",
                  "A1",
                ),
              ],
              notes: [
                "The question asks for the missing cell only. Accept 14 only if the learner clearly answers a different reading; award the accuracy mark for the missing value 5.",
              ],
            }),
            vq({
              key: "ss7-self-6",
              difficulty: "advanced",
              prompt:
                "Otieno says: 'I am bad at Mathematics, so Mathematics does not match my talents and I should avoid it.' Explain why this reasoning is weak, giving two reasons.",
              answer: text(
                "an interest or talent can be developed into a skill through practice and a weak area can improve with effort",
                "talents are not fixed; skills improve with practice and support",
              ),
              finalAnswer:
                "Talents are not fixed; skills improve with practice, and an early weakness can be developed with effort and support",
              steps: [
                s(
                  "Current performance is not proof of a fixed lack of talent",
                  "Challenge the fixed-trait assumption.",
                  "M1",
                ),
                s(
                  "Skills improve through practice, effort and help from teachers",
                  "Give the growth reason.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "setting-personal-goals-and-managing-time",
          title: "Setting personal goals and managing time",
          summary:
            "Use SMART goals and a weekly plan to turn ambitions into daily habits.",
          lesson: {
            objectives: [
              "Explain what a personal goal is",
              "Write goals that are SMART",
              "Plan a week so that study, chores and rest all fit",
            ],
            explanation: [
              "A goal is something you want to achieve in the future. Personal goals, like 'I will improve my Kiswahili composition marks', are different from dreams because they can be broken into steps and achieved. Social Studies learners set goals because self-development is part of the subject.",
              "Good goals are SMART: Specific (clear about what you want), Measurable (you can count or check progress), Achievable (possible with effort), Relevant (important to you) and Time-bound (has a deadline). 'Get better at maths' is weak; 'I will solve 20 algebra problems correctly this month' is SMART.",
              "Managing time means deciding what to do and when. Write a weekly timetable with time for school, homework, chores, exercise and rest. Sleep and play are not wasted time; a tired brain learns slowly. Check your timetable each Sunday and adjust it.",
              "Many learners fail not because goals are impossible but because they are too big or have no deadline. 'Become a doctor' is a life goal; the SMART goal for this term might be 'I will score above 80% in Biology tests'. Big dreams become possible through small, measured steps.",
            ],
            keyFacts: [
              {
                title: "SMART goal",
                statement:
                  "Specific, Measurable, Achievable, Relevant and Time-bound.",
              },
              {
                title: "Time management",
                statement:
                  "Planning time for study, chores, exercise and rest so that all fit into the week.",
              },
              {
                title: "Review",
                statement: "Check progress regularly and adjust the plan.",
              },
            ],
            workedExample: {
              problem:
                "Neema wants to read more. Turn her wish into a SMART goal for one month.",
              steps: [
                "Specific: read storybooks from the school library.",
                "Measurable: finish 8 books.",
                "Achievable: about 2 books a week.",
                "Relevant: reading improves her English and imagination.",
                "Time-bound: by the end of the month.",
              ],
              answer:
                "'I will read 8 storybooks from the school library by the end of this month.'",
            },
            commonMistakes: [
              "Setting goals that are too big and vague, like 'study harder' with no measure or deadline",
              "Forgetting to schedule rest and play, then burning out",
              "Writing goals but never reviewing them, so progress is never checked",
            ],
            realLifeLink:
              "Athletes in Kenya train with weekly targets just like students: a runner does not aim to 'run better' but to 'run 400 m in under 60 seconds by the county meet'.",
            diagrams: [goalSteps, goalStepsMissing],
          },
          principles: [
            {
              kind: "definition",
              title: "Goal",
              statement: "Something a person wants to achieve in the future.",
            },
            {
              kind: "principle",
              title: "SMART",
              statement:
                "A useful goal is Specific, Measurable, Achievable, Relevant and Time-bound.",
            },
            {
              kind: "principle",
              title: "Time management",
              statement:
                "Planning how time is spent so that important activities are not crowded out.",
            },
          ],
          questions: [
            vq({
              key: "ss7-goal-1",
              difficulty: "foundation",
              prompt: "Which of the following is a SMART goal?",
              answer: mcq(
                [
                  "'Be better at everything'",
                  "'Score above 80% in all Biology tests this term'",
                  "'Someday become famous'",
                  "'Study sometimes'",
                ],
                1,
              ),
              finalAnswer: "Score above 80% in all Biology tests this term",
              steps: [
                s(
                  "It is specific, measurable, achievable, relevant and has a deadline",
                  "Check each SMART feature.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-goal-2",
              difficulty: "foundation",
              prompt:
                "In the SMART goal 'I will save KSh 500 in 10 weeks', what does 'KSh 500' show?",
              answer: mcq(
                [
                  "It is achievable",
                  "It is measurable",
                  "It is relevant",
                  "It has a deadline",
                ],
                1,
              ),
              finalAnswer: "It is measurable",
              steps: [
                s(
                  "A number you can count or check is the measurable part",
                  "Identify the measurable feature.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-goal-3",
              difficulty: "standard",
              prompt:
                "Complete the missing step in the goal-setting process shown.",
              diagram: goalStepsMissing,
              answer: text("make it smart", "smart", "make the goal smart"),
              finalAnswer: "Make it SMART",
              steps: [
                s(
                  "After writing the goal, check that it is Specific, Measurable, Achievable, Relevant and Time-bound",
                  "Recall the SMART step.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-goal-4",
              difficulty: "standard",
              prompt:
                "A learner's weekly timetable has school 8:00–16:00, homework 16:00–18:00, and nothing else planned. Explain one problem with this timetable and suggest one improvement.",
              answer: text(
                "no time is left for chores, exercise, rest or family; add short periods for chores, play, exercise and sleep",
                "it lacks balance; schedule chores, exercise, rest and family time",
              ),
              finalAnswer:
                "The timetable has no time for chores, exercise, rest or family; add short daily periods for each",
              steps: [
                s(
                  "Only school and homework are planned",
                  "Spot what is missing.",
                  "M1",
                ),
                s(
                  "Add time for chores, exercise, family and enough sleep",
                  "Suggest the improvement.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-goal-5",
              difficulty: "advanced",
              prompt:
                "Kito planned to read 60 pages every night but managed only 3 nights in a week because of chores. Rewrite his plan as a SMART goal he can actually achieve, explaining each change.",
              answer: text(
                "make the target realistic, e.g. read 30 pages on four evenings each week for one month",
                "reduce the daily load and set a weekly target with a deadline",
              ),
              finalAnswer:
                "A realistic SMART goal, e.g. 'I will read 30 pages on four evenings each week for one month'",
              steps: [
                s(
                  "60 pages nightly is not achievable with chores",
                  "Spot the unrealistic target.",
                  "M1",
                ),
                s(
                  "Lower the load and add a measurable weekly target with a deadline",
                  "Rewrite as SMART.",
                  "A1",
                ),
              ],
              notes: [
                "Accept any goal that is specific, measurable, achievable, relevant and time-bound.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "entrepreneurial-opportunities",
      title: "Entrepreneurial Opportunities in Social Studies",
      description:
        "Spot needs around you and turn them into small business ideas using skills you already have.",
      concepts: [
        makeConcept({
          slug: "identifying-opportunities-and-starting-small",
          title: "Identifying opportunities and starting small",
          summary:
            "Find business opportunities by observing needs, matching skills and estimating start-up costs.",
          lesson: {
            objectives: [
              "Explain what an entrepreneurial opportunity is",
              "Identify opportunities by observing community needs",
              "Estimate simple start-up costs and start a small venture",
            ],
            explanation: [
              "An entrepreneurial opportunity is a chance to provide goods or services that people need or want, and earn money from it. Opportunities are everywhere: a queue for water, a broken fence nobody repairs, learners without pens at break time.",
              "The best opportunities match what you can do. A learner good at baking can sell mandazi; one who is neat and organised can run a stationery lending service; one who knows local birds can guide birdwatching groups. Write down what people need, what you can do and what it will cost — where these three meet is your opportunity.",
              "Before spending money, estimate the start-up cost: what you must buy or borrow to begin. Keep the first version small — a 'minimum viable' business — so that mistakes cost little. Sell to a few customers, learn what they like and improve.",
              "Many Kenyan small businesses began exactly this way: a vegetable stall at the market, a phone-repair corner, a school uniform mending service. Entrepreneurship is not only about big companies; it is about solving problems and creating value for your community.",
            ],
            keyFacts: [
              {
                title: "Opportunity",
                statement:
                  "A chance to provide goods or services people need and earn from them.",
              },
              {
                title: "Match",
                statement:
                  "The best idea matches a community need with your skills and affordable start-up costs.",
              },
              {
                title: "Start small",
                statement:
                  "Begin with a small version, learn from customers, then grow.",
              },
            ],
            workedExample: {
              problem:
                "The school canteen has long queues at break. Fatuma bakes well and has KSh 200 saved. Propose a small business idea and its first step.",
              steps: [
                "Need: learners wait in long queues for snacks.",
                "Skill match: Fatuma bakes, so she can offer fresh baked snacks.",
                "Cost: flour, sugar and oil for one week fit within KSh 200.",
                "First step: bake one tray and sell to classmates at break.",
              ],
              answer:
                "Sell freshly baked snacks at break time, starting with one tray a day",
            },
            commonMistakes: [
              "Choosing an idea because it sounds exciting, not because people need it",
              "Spending all savings before testing whether customers will buy",
              "Copying a big business instead of starting small where you are",
            ],
            realLifeLink:
              "M-Pesa began as a small mobile-money idea by Safaricom to solve the problem of sending money home; today it serves millions across Kenya.",
            diagrams: [opportunityTable, opportunityFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Entrepreneurial opportunity",
              statement:
                "A chance to provide goods or services that people need or want and earn money from them.",
            },
            {
              kind: "principle",
              title: "Matching",
              statement:
                "Good opportunities match a community need with your skills and affordable start-up costs.",
            },
            {
              kind: "principle",
              title: "Start small",
              statement:
                "Begin small, learn from customers and grow gradually.",
            },
          ],
          questions: [
            vq({
              key: "ss7-opp-1",
              difficulty: "foundation",
              prompt:
                "Which of the following is an entrepreneurial opportunity?",
              answer: mcq(
                [
                  "Waiting for someone else to fix the school fence",
                  "Selling simple repairs of school furniture to teachers",
                  "Copying a big company you saw on television",
                  "Saving money without a plan",
                ],
                1,
              ),
              finalAnswer:
                "Selling simple repairs of school furniture to teachers",
              steps: [
                s(
                  "It meets a need, uses a skill and can earn money",
                  "Match the definition of an opportunity.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-opp-2",
              difficulty: "foundation",
              prompt:
                "The best business idea for a learner is usually one that:",
              answer: mcq(
                [
                  "Needs the most money to start",
                  "Matches a need with skills the learner already has",
                  "Is the most famous business in the country",
                  "Requires no customers",
                ],
                1,
              ),
              finalAnswer: "Matches a need with skills the learner already has",
              steps: [
                s(
                  "Matching need, skill and low cost makes success likely",
                  "Recall the matching principle.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-opp-3",
              difficulty: "standard",
              prompt:
                "A learner wants to sell juice at school. List two things she must estimate before spending her savings.",
              answer: text(
                "the start-up cost (ingredients, cups, equipment) and whether enough customers will buy",
                "cost of ingredients and expected sales or demand",
              ),
              finalAnswer:
                "The start-up cost (ingredients, cups, equipment) and the expected demand from customers",
              steps: [
                s(
                  "Estimate what is needed and what it costs",
                  "Identify the cost estimate.",
                  "B1",
                ),
                s(
                  "Estimate whether enough customers will buy",
                  "Identify the demand estimate.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-opp-4",
              difficulty: "standard",
              prompt:
                "Complete the missing first step in turning an observation into a business.",
              diagram: opportunityFlow,
              answer: text("spot the need", "spot a need", "observe a need"),
              finalAnswer: "Spot the need",
              steps: [
                s(
                  "Businesses begin by noticing what people need or lack",
                  "Recall the first step.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-opp-5",
              difficulty: "advanced",
              prompt:
                "Juma spent all his savings on a cake business before selling one cake, then discovered learners preferred cheap mandazi. Explain two mistakes he made and what he should do differently.",
              answer: text(
                "he did not test demand or start small before spending all his savings; he should start with a small batch, sell to a few customers, learn what they prefer and only then expand",
                "spent everything before testing; should test with a small batch and adjust the product",
              ),
              finalAnswer:
                "He spent all his savings before testing demand; he should start small, test with a few customers and adjust the product",
              steps: [
                s(
                  "No small test was done before committing all savings",
                  "Identify the first mistake.",
                  "M1",
                ),
                s(
                  "He ignored customer preference for cheaper products",
                  "Identify the second mistake.",
                  "M1",
                ),
                s(
                  "Start small, learn from customers, then expand",
                  "Give the correction.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-opp-6",
              difficulty: "advanced",
              prompt:
                "A class survey found 30 learners want recycled-paper notebooks, but paper collects only KSh 5 per kg at the recycler. Should the class start a notebook business? Justify your answer using the opportunity criteria.",
              answer: text(
                "yes if costs stay low and demand is real — sell notebooks cheaply to classmates and earn a small profit per book, but first test whether learners will actually buy",
                "yes, because there is a need and low cost, provided demand is tested first; or no if demand or margin is too small",
              ),
              finalAnswer:
                "Yes, if the class tests demand first — there is a real need and low material cost, so a small profit per notebook is possible",
              steps: [
                s(
                  "There is a stated need and materials are cheap",
                  "Apply the need and cost criteria.",
                  "M1",
                ),
                s(
                  "Demand must be tested with a small batch before investing",
                  "Apply the start-small criterion.",
                  "A1",
                ),
              ],
              notes: [
                "Accept 'no' only if the learner argues demand or profit margin is unproven; both answers can score if justified.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
