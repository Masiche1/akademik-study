import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 CRE, additional strand: Old Testament. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const otTable = table(
  ["Figure", "Role", "Key event"],
  [
    [
      "Abraham",
      "Patriarch, father of faith",
      "Called by God; covenant promise",
    ],
    [
      "Moses",
      "Prophet and lawgiver",
      "Led Israelites out of Egypt; Ten Commandments",
    ],
    ["David", "King of Israel", "Defeated Goliath; established Jerusalem"],
    ["Solomon", "King, son of David", "Built the Temple; known for wisdom"],
    ["Joseph", "Son of Jacob", "Interpreted dreams; saved Egypt from famine"],
  ],
  "Key figures in the Old Testament",
);

const covenantTable = table(
  ["Covenant", "With whom", "Promise", "Sign"],
  [
    ["Noahic", "All humanity", "Never again destroy earth by flood", "Rainbow"],
    [
      "Abrahamic",
      "Abraham and descendants",
      "Great nation, land and blessing",
      "Circumcision",
    ],
    [
      "Mosaic",
      "Israelites",
      "Law and blessing for obedience",
      "Sabbath, commandments",
    ],
    [
      "Davidic",
      "David's dynasty",
      "Eternal kingdom through his line",
      "None specified",
    ],
  ],
  "The covenants in the Old Testament",
);

export const oldTestament11: StrandSeed = {
  slug: "old-testament",
  title: "Old Testament",
  subStrands: [
    {
      slug: "patriarchs-and-covenants",
      title: "Patriarchs and Covenants",
      description:
        "Study key Old Testament figures and the covenants God made with them.",
      concepts: [
        makeConcept({
          slug: "patriarchs-of-the-old-testament",
          title: "Patriarchs of the Old Testament",
          summary:
            "Describe the lives and roles of Abraham, Moses, David and Solomon.",
          lesson: {
            objectives: [
              "Identify key patriarchs of the Old Testament",
              "Describe their roles and achievements",
              "Explain their significance in biblical history",
            ],
            explanation: [
              "The patriarchs are the founding fathers of the Israelite nation. Abraham is called the father of faith — God called him to leave his homeland and promised to make him a great nation. He is the ancestor of Jews, Christians and Muslims.",
              "Moses led the Israelites out of Egypt (Exodus) after 400 years of slavery. He received the Ten Commandments on Mount Sinai and gave the Israelites the Law. He is considered the greatest prophet in Judaism.",
              "David was Israel's greatest king — he defeated the giant Goliath, united the tribes and established Jerusalem as the capital. He is remembered as a man after God's own heart despite his failures.",
              "Solomon, David's son, built the First Temple in Jerusalem and was known for wisdom. His reign marked Israel's golden age but ended with division. Joseph, son of Jacob, saved Egypt from famine through his dream interpretation.",
            ],
            keyFacts: [
              {
                title: "Abraham",
                statement:
                  "Father of faith; called by God; ancestor of three religions.",
              },
              {
                title: "Moses",
                statement:
                  "Led Exodus; gave Ten Commandments; greatest prophet.",
              },
              {
                title: "David",
                statement:
                  "Defeated Goliath; united Israel; established Jerusalem.",
              },
              {
                title: "Solomon",
                statement: "Built the Temple; known for wisdom.",
              },
            ],
            workedExample: {
              problem: "Why is Abraham called the father of faith?",
              steps: [
                "God called Abraham to leave his homeland.",
                "He trusted God's promise despite not seeing it fulfilled.",
              ],
              answer:
                "Because he trusted God's promise and became ancestor of three religions",
            },
            commonMistakes: [
              "Confusing David and Solomon — David defeated Goliath; Solomon built the Temple",
              "Thinking Moses only led people — he also gave the Law",
              "Ignoring that these figures are shared by Judaism, Christianity and Islam",
            ],
            realLifeLink:
              "Kenyan Christians and Muslims share respect for Abraham — the father of faiths — making him a figure of unity.",
            diagrams: [otTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Patriarch",
              statement: "Founding father of the Israelite nation.",
            },
            {
              kind: "property",
              title: "Abraham",
              statement:
                "Father of faith; ancestor of Jews, Christians, Muslims.",
            },
            {
              kind: "property",
              title: "Moses",
              statement: "Lawgiver; led Exodus; received commandments.",
            },
          ],
          questions: [
            vq({
              key: "cre11-ot-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: otTable,
              answer: mcq(["Abraham", "Moses", "David", "Solomon"], 2),
              finalAnswer: "David",
              steps: [
                s(
                  "David defeated Goliath and established Jerusalem",
                  "Recall the figure.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-ot-2",
              difficulty: "foundation",
              prompt: "Who led the Israelites out of Egypt?",
              answer: mcq(["Abraham", "Moses", "David", "Solomon"], 1),
              finalAnswer: "Moses",
              steps: [s("Moses led the Exodus", "Recall the figure.", "B1")],
            }),
            vq({
              key: "cre11-ot-3",
              difficulty: "standard",
              prompt: "State two achievements of King David.",
              answer: text(
                "defeated Goliath and united Israel; established Jerusalem as capital",
                "defeated Goliath and built Jerusalem",
              ),
              finalAnswer:
                "Defeated Goliath and established Jerusalem as capital",
              steps: [
                s("Name one achievement", "Defeated Goliath.", "B1"),
                s("Name another", "Established Jerusalem.", "B1"),
              ],
            }),
            vq({
              key: "cre11-ot-4",
              difficulty: "standard",
              prompt: "Explain why Abraham is called the father of faith.",
              answer: text(
                "he trusted God's promise and became ancestor of Jews, Christians and Muslims",
                "trusted God's promise; ancestor of three religions",
              ),
              finalAnswer:
                "He trusted God's promise and became ancestor of three religions",
              steps: [
                s("Identify his faith", "Trusted God's promise.", "M1"),
                s("Explain significance", "Ancestor of three religions.", "A1"),
              ],
            }),
            vq({
              key: "cre11-ot-5",
              difficulty: "advanced",
              prompt:
                "Compare the roles of Moses and Solomon in Israel's history.",
              answer: text(
                "Moses led the Exodus and gave the Law; Solomon built the Temple and was known for wisdom",
                "Moses: lawgiver; Solomon: temple builder",
              ),
              finalAnswer:
                "Moses was lawgiver and Exodus leader; Solomon built the Temple and was wise",
              steps: [
                s("Describe Moses", "Lawgiver and Exodus leader.", "M1"),
                s("Describe Solomon", "Temple builder and wise king.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "covenants-in-the-old-testament",
          title: "Covenants in the Old Testament",
          summary:
            "Describe the covenants God made with Noah, Abraham, Moses and David.",
          lesson: {
            objectives: [
              "Define a covenant",
              "Describe the major covenants",
              "Explain their significance",
            ],
            explanation: [
              "A covenant is a solemn agreement or promise between God and His people. The Old Testament records several covenants that shaped biblical history and theology.",
              "The Noahic covenant was with all humanity — God promised never to destroy the earth by flood again, signified by the rainbow. The Abrahamic covenant was with Abraham — God promised a great nation, land and blessing, signified by circumcision.",
              "The Mosaic covenant was with the Israelites through Moses — God gave them the Law and promised blessing for obedience. The Davidic covenant was with David — God promised an eternal kingdom through his descendants.",
              "These covenants show God's faithfulness and progressive revelation. They point forward to the New Covenant in Christ, which Christians believe fulfils and completes them.",
            ],
            keyFacts: [
              {
                title: "Covenant",
                statement: "Solemn agreement between God and His people.",
              },
              { title: "Noahic", statement: "No more flood; sign = rainbow." },
              {
                title: "Abrahamic",
                statement: "Great nation; sign = circumcision.",
              },
              {
                title: "Mosaic",
                statement: "Law and blessing; sign = commandments.",
              },
              {
                title: "Davidic",
                statement: "Eternal kingdom through David's line.",
              },
            ],
            workedExample: {
              problem: "What was the sign of the Abrahamic covenant?",
              steps: [
                "God promised Abraham descendants and land.",
                "Circumcision was the sign of the covenant.",
              ],
              answer: "Circumcision",
            },
            commonMistakes: [
              "Confusing the covenants — each has a different sign and promise",
              "Thinking covenants were equal — they build progressively",
              "Ignoring that the New Covenant fulfils them",
            ],
            realLifeLink:
              "Kenyan Christians see the covenants as showing God's faithfulness throughout history, leading to Christ.",
            diagrams: [covenantTable, otTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Covenant",
              statement: "Solemn agreement between God and His people.",
            },
            {
              kind: "property",
              title: "Progressive",
              statement: "Covenants build toward the New Covenant in Christ.",
            },
            {
              kind: "property",
              title: "Signs",
              statement:
                "Each covenant has a sign: rainbow, circumcision, commandments.",
            },
          ],
          questions: [
            vq({
              key: "cre11-cov-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: covenantTable,
              answer: mcq(["Rainbow", "Circumcision", "Sabbath", "None"], 0),
              finalAnswer: "Rainbow",
              steps: [
                s(
                  "Rainbow is the sign of the Noahic covenant",
                  "Recall covenant signs.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-cov-2",
              difficulty: "foundation",
              prompt: "A covenant is:",
              answer: mcq(
                [
                  "A law only",
                  "A solemn agreement between God and His people",
                  "A war treaty",
                  "A business contract",
                ],
                1,
              ),
              finalAnswer: "A solemn agreement between God and His people",
              steps: [
                s(
                  "Covenant = sacred agreement",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-cov-3",
              difficulty: "standard",
              prompt: "State the sign of the Mosaic covenant.",
              answer: text(
                "the Sabbath and commandments — the Law given to Israel",
                "Sabbath and commandments",
              ),
              finalAnswer: "The Sabbath and commandments",
              steps: [
                s("Recall the covenant", "Mosaic.", "M1"),
                s("State the sign", "Sabbath/commandments.", "A1"),
              ],
            }),
            vq({
              key: "cre11-cov-4",
              difficulty: "standard",
              prompt: "Explain how the covenants relate to each other.",
              answer: text(
                "they build progressively — each adds to the previous, pointing toward the New Covenant in Christ",
                "progressive revelation leading to Christ",
              ),
              finalAnswer:
                "They build progressively, pointing toward the New Covenant in Christ",
              steps: [
                s("Identify the pattern", "Progressive.", "M1"),
                s("Connect to Christ", "New Covenant fulfils them.", "A1"),
              ],
            }),
            vq({
              key: "cre11-cov-5",
              difficulty: "advanced",
              prompt:
                "Why is the Abrahamic covenant significant for Christians, Jews and Muslims?",
              answer: text(
                "Abraham is the common ancestor of all three faiths; the covenant established God's promise to his descendants",
                "common ancestor; God's promise to descendants",
              ),
              finalAnswer:
                "Abraham is ancestor of all three faiths; covenant shows God's promise",
              steps: [
                s("Identify common link", "Abraham is shared ancestor.", "M1"),
                s(
                  "Explain significance",
                  "God's promise to descendants.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
