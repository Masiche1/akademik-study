import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 4 Christian Religious Education.
 * Strand: God Our Creator — creation stories, God as creator,
 * and caring for creation. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const creationDays = table(
  ["Day", "What God made"],
  [
    ["Day 1", "Light and darkness"],
    ["Day 2", "Sky and the sea"],
    ["Day 3", "Land, plants and trees"],
    ["Day 4", "Sun, moon and stars"],
    ["Day 5", "Birds and fish"],
    ["Day 6", "Animals and human beings"],
    ["Day 7", "God rested — the Sabbath day"],
  ],
  "The six days of creation",
);

const careTable = table(
  ["Way we can care for creation", "Example"],
  [
    ["Plant trees", "Grow a tree in the school garden"],
    ["Do not litter", "Put rubbish in a bin"],
    ["Save water", "Close taps after washing"],
    ["Save energy", "Switch off lights when not needed"],
    ["Respect animals", "Feed pets well and be kind to them"],
  ],
  "Caring for God's creation",
);

/* ------------------------------------------------------------------ */
/* Strand: God Our Creator                                              */
/* ------------------------------------------------------------------ */

export const godOurCreator4: StrandSeed = {
  slug: "god-our-creator",
  title: "God Our Creator",
  subStrands: [
    {
      slug: "creation-stories",
      title: "Creation Stories",
      description:
        "Learn the Bible creation story and what it teaches about God as Creator.",
      concepts: [
        makeConcept({
          slug: "god-is-our-creator",
          title: "God is our Creator",
          summary:
            "Describe how God made the world in six days and is the Creator of everything.",
          lesson: {
            objectives: [
              "Tell the story of creation",
              "Explain that God created everything",
              "Identify that God is the Creator",
            ],
            explanation: [
              "The Bible tells us in Genesis that God created everything. In the beginning, the world had no light, no land and no animals. God spoke, and things came into being.",
              "God made the world in six days. On the first day He made light, then the sky and sea, land and plants, the sun, moon and stars, birds and fish, and on the sixth day He made the animals and human beings — man and woman in His own image.",
              "On the seventh day God rested. That day is called the Sabbath, a day of rest and worship.",
              "Because God created everything, He is our Creator. Christians believe God is all-powerful, all-knowing and loving. He made each one of us on purpose.",
            ],
            keyFacts: [
              {
                title: "The Bible",
                statement: "Tells the story of how God created everything.",
              },
              {
                title: "Six days",
                statement: "God made the world in six days and rested on the seventh.",
              },
              {
                title: "In God's image",
                statement: "Human beings were made in God's own image.",
              },
              {
                title: "Sabbath",
                statement: "The seventh day is a day of rest and worship for God.",
              },
            ],
            workedExample: {
              problem:
                "In which book of the Bible is the creation story found, and on which day were human beings created?",
              steps: [
                "The creation story is found in the book of Genesis.",
                "God created human beings on the sixth day.",
              ],
              answer: "Genesis; the sixth day",
            },
            commonMistakes: [
              "Thinking only some things were created by God — He created everything",
              "Confusing the number of days — there are six days of creation",
              "Forgetting that human beings were made in God's image",
            ],
            realLifeLink:
              "Many Kenyan families begin the day with prayer and thanks to God for His creation, just as the Bible teaches.",
            diagrams: [creationDays],
          },
          principles: [
            {
              kind: "definition",
              title: "Creator",
              statement: "God, who made everything that exists.",
            },
            {
              kind: "principle",
              title: "Purpose",
              statement: "Human beings were made in God's image on purpose.",
            },
          ],
          questions: [
            vq({
              key: "cre4-gc-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Day", "What God made"],
                [
                  ["Day 1", "Light and darkness"],
                  ["Day 5", "Birds and fish"],
                  ["Day 6", "?"],
                ],
              ),
              answer: mcq(
                [
                  "The sun, moon and stars",
                  "Animals and human beings",
                  "Plants and trees",
                  "The sky and the sea",
                ],
                1,
              ),
              finalAnswer: "Animals and human beings",
              steps: [
                s(
                  "Day 6 is when God made animals and people",
                  "Recall the order of creation.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre4-gc-2",
              difficulty: "foundation",
              prompt: "In which book of the Bible is the creation story found?",
              answer: mcq(["Genesis", "Psalms", "Matthew", "Revelation"], 0),
              finalAnswer: "Genesis",
              steps: [
                s(
                  "Genesis is the first book of the Bible",
                  "It contains the creation story.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre4-gc-3",
              difficulty: "standard",
              prompt:
                "How many days did God take to create the world, and what did He do on the seventh day?",
              answer: text(
                "six days; he rested on the seventh day",
                "six days and rested on the seventh",
              ),
              finalAnswer: "Six days; He rested on the seventh day",
              steps: [
                s("State the number of days", "Six days.", "B1"),
                s("Say what happened on day seven", "God rested.", "B1"),
              ],
            }),
            vq({
              key: "cre4-gc-4",
              difficulty: "standard",
              prompt:
                "What does it mean that human beings were made 'in the image of God'?",
              answer: text(
                "it means human beings are special to God and reflect His likeness in a way other creatures do not",
                "we are made in God's likeness and are special",
              ),
              finalAnswer:
                "It means we are made like God and are very special to Him",
              steps: [
                s(
                  "Explain 'image of God'",
                  "Made like God, special.",
                  "M1",
                ),
                s("State the meaning", "We are very special to God.", "A1"),
              ],
            }),
            vq({
              key: "cre4-gc-5",
              difficulty: "advanced",
              prompt:
                "A classmate says, 'The world just happened by accident.' Explain, using what you have learned, why Christians believe God is the Creator.",
              answer: text(
                "christians believe the bible teaches that god created everything in six days; the world is not an accident but the work of god who made us in his image",
                "the bible says god created everything, so the world is not an accident",
              ),
              finalAnswer:
                "The Bible teaches God created everything in six days, so the world is not an accident",
              steps: [
                s(
                  "Refer to the Bible story",
                  "Creation in six days.",
                  "M1",
                ),
                s("Draw the conclusion", "World is God's creation, not accident.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "caring-for-creation",
          title: "Caring for Creation",
          summary:
            "Explain how God wants us to take care of His creation — our world, plants, animals and one another.",
          lesson: {
            objectives: [
              "Explain why we must care for creation",
              "Describe ways of caring for God's world",
              "Identify responsible actions in daily life",
            ],
            explanation: [
              "God created the world and gave human beings a special responsibility — to take care of it. This is called stewardship: being good caretakers of everything God made.",
              "Caring for creation means treating the earth, plants, animals and other people with respect. It means not wasting water, not littering, planting trees and being kind to animals.",
              "When we destroy forests, pollute rivers or mistreat animals, we are not honouring God's creation. Christians are called to protect and preserve what God has made.",
              "Caring for creation also means caring for people, because human beings are part of God's creation and are made in His image. We show love by helping others and living peacefully.",
            ],
            keyFacts: [
              {
                title: "Stewardship",
                statement: "God gives us the responsibility to care for His creation.",
              },
              {
                title: "Respect creation",
                statement: "We should not waste resources or harm the environment.",
              },
              {
                title: "Plant trees",
                statement: "Tree planting helps care for God's earth.",
              },
              {
                title: "People too",
                statement: "Caring for creation includes caring for people made in God's image.",
              },
            ],
            workedExample: {
              problem:
                "Name two ways you can care for God's creation at home or school.",
              steps: [
                "Plant a tree or water the school garden.",
                "Put rubbish in the bin instead of littering.",
              ],
              answer:
                "Planting trees and putting rubbish in the bin instead of littering",
            },
            commonMistakes: [
              "Thinking creation care only means going to church",
              "Littering because 'someone else will clean it'",
              "Hurting animals or wasting water without thinking",
            ],
            realLifeLink:
              "Kenya's 'Mazingira Safi' (clean environment) campaigns and school tree-planting days encourage everyone to care for God's creation.",
            diagrams: [careTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Stewardship",
              statement: "We are caretakers of everything God created.",
            },
            {
              kind: "principle",
              title: "Respect",
              statement: "Treat the earth, plants, animals and people with respect.",
            },
          ],
          questions: [
            vq({
              key: "cre4-cc-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Way we can care for creation", "Example"],
                [
                  ["Plant trees", "Grow a tree in the school garden"],
                  ["Do not litter", "?"],
                  ["Save water", "Close taps after washing"],
                ],
              ),
              answer: mcq(
                [
                  "Put rubbish in a bin",
                  "Cut down all the trees",
                  "Throw waste in the river",
                  "Leave the tap running",
                ],
                0,
              ),
              finalAnswer: "Put rubbish in a bin",
              steps: [
                s(
                  "Not littering means using a bin",
                  "Recall the example of not littering.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre4-cc-2",
              difficulty: "foundation",
              prompt: "What is stewardship?",
              answer: mcq(
                [
                  "Taking care of everything God created",
                  "Owning many animals",
                  "Planting crops for sale only",
                  "Building a church",
                ],
                0,
              ),
              finalAnswer: "Taking care of everything God created",
              steps: [
                s(
                  "Stewardship means caring for creation",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre4-cc-3",
              difficulty: "standard",
              prompt:
                "Explain why Christians should care for God's creation.",
              answer: text(
                "because god created everything and gave us the responsibility to care for it; creation is precious to him",
                "god created the world and wants us to take care of it",
              ),
              finalAnswer:
                "Because God created everything and gave us the responsibility to care for it",
              steps: [
                s("Recall God's role", "God created everything.", "B1"),
                s("State the responsibility", "We must care for His creation.", "A1"),
              ],
            }),
            vq({
              key: "cre4-cc-4",
              difficulty: "standard",
              prompt:
                "Describe two things you can do at school to show you care for God's creation.",
              answer: text(
                "not littering and putting waste in bins; watering plants and saving water; switching off lights when not in use",
                "planting trees and not littering",
              ),
              finalAnswer:
                "Not littering, saving water and energy, and caring for plants",
              steps: [
                s("Give one action", "E.g. not littering.", "B1"),
                s("Give another action", "E.g. saving water.", "B1"),
              ],
            }),
            vq({
              key: "cre4-cc-5",
              difficulty: "advanced",
              prompt:
                "Your friend throws plastic bottles into the river and says it does not matter. How would you explain to them why this is wrong, using what you know about caring for creation?",
              answer: text(
                "littering pollutes water that animals and people need; we must respect and protect god's creation by putting rubbish in bins",
                "it pollutes water and harms creation; rubbish belongs in bins",
              ),
              finalAnswer:
                "It pollutes the water and harms God's creation; rubbish should go in bins",
              steps: [
                s("Explain the harm", "Pollutes water, harms life.", "M1"),
                s("Give the right action", "Put rubbish in bins.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
