import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Christian Religious Education.
 * Strands: New Testament; Christian Living. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const parablesTable = table(
  ["Parable", "Main teaching", "Application"],
  [
    [
      "Good Samaritan",
      "Love your neighbour regardless of background",
      "Help those in need, even enemies",
    ],
    [
      "Prodigal Son",
      "God forgives and welcomes sinners who repent",
      "Forgive and welcome back those who err",
    ],
    [
      "Parable of the Sower",
      "Response to God's word determines fruitfulness",
      "Receive God's word with a receptive heart",
    ],
    [
      "Workers in the Vineyard",
      "God's grace is generous to all",
      "Do not be envious of others' blessings",
    ],
  ],
  "Teachings of Jesus in parables",
);

const valuesTable = table(
  ["Value", "Meaning", "Example"],
  [
    ["Love", "Selfless concern for others", "Helping a stranger"],
    ["Forgiveness", "Letting go of resentment", "Pardoning an offender"],
    [
      "Stewardship",
      "Responsible care of resources",
      "Using water and energy wisely",
    ],
    ["Integrity", "Honesty and moral uprightness", "Not cheating in exams"],
  ],
  "Christian values",
);

/* ------------------------------------------------------------------ */
/* Strand: New Testament                                                */
/* ------------------------------------------------------------------ */

export const newTestament11: StrandSeed = {
  slug: "new-testament",
  title: "New Testament",
  subStrands: [
    {
      slug: "teachings-of-jesus",
      title: "Teachings of Jesus",
      description:
        "Study the life and teachings of Jesus, especially his parables and ethical lessons.",
      concepts: [
        makeConcept({
          slug: "teachings-and-parables-of-jesus",
          title: "Teachings and parables of Jesus",
          summary:
            "Explain key teachings of Jesus and the meaning of selected parables.",
          lesson: {
            objectives: [
              "Summarise the life and ministry of Jesus",
              "Explain the meaning of selected parables",
              "Apply Jesus' teachings to daily Christian living",
            ],
            explanation: [
              "Jesus Christ is the central figure of Christianity. Born in Bethlehem, he preached the Kingdom of God, healed the sick, forgave sinners and taught through parables — short stories with spiritual lessons.",
              "The Good Samaritan teaches that love for neighbour transcends ethnic and religious boundaries — we must help anyone in need. The Prodigal Son shows God's forgiveness and willingness to welcome back sinners who repent. The Parable of the Sower teaches that the response to God's word determines whether it bears fruit.",
              "Jesus' teachings emphasise love of God and neighbour, forgiveness, humility, service to the poor and the importance of a pure heart. He challenged hypocrisy and called people to genuine righteousness.",
              "For Christians today, these teachings guide ethical decisions: loving enemies, forgiving offenders, caring for the marginalised and living with integrity. They are not abstract ideas but practical instructions for daily life.",
            ],
            keyFacts: [
              {
                title: "Good Samaritan",
                statement: "Love your neighbour regardless of background.",
              },
              {
                title: "Prodigal Son",
                statement: "God forgives and welcomes repentant sinners.",
              },
              {
                title: "Parable of the Sower",
                statement: "Response to God's word determines fruitfulness.",
              },
              {
                title: "Great Commandment",
                statement: "Love God and love your neighbour.",
              },
            ],
            workedExample: {
              problem:
                "Explain the main teaching of the Parable of the Good Samaritan.",
              steps: [
                "A Samaritan helps a wounded Jew, crossing ethnic barriers.",
                "Jesus commands: 'Go and do likewise' — love all neighbours.",
              ],
              answer:
                "We must love and help anyone in need, regardless of background",
            },
            commonMistakes: [
              "Thinking parables are just stories — they carry spiritual lessons",
              "Limiting 'neighbour' to people like ourselves",
              "Ignoring the call to forgive and serve",
            ],
            realLifeLink:
              "Kenyan churches run programmes like feeding the poor and visiting prisoners based on Jesus' teachings about serving the marginalised.",
            diagrams: [parablesTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Love of neighbour",
              statement: "Love all people, regardless of background.",
            },
            {
              kind: "principle",
              title: "Forgiveness",
              statement: "Forgive those who wrong you as God forgives you.",
            },
            {
              kind: "principle",
              title: "Service",
              statement: "Serve the poor and marginalised.",
            },
          ],
          questions: [
            vq({
              key: "cre11-nt-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Parable", "Main teaching"],
                [
                  ["Good Samaritan", "Love your neighbour"],
                  ["Prodigal Son", "God forgives"],
                  ["Parable of the Sower", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Love your neighbour",
                  "God forgives",
                  "Response to God's word determines fruitfulness",
                  "Be generous to all",
                ],
                2,
              ),
              finalAnswer: "Response to God's word determines fruitfulness",
              steps: [
                s(
                  "The Sower parable is about responding to God's word",
                  "Recall the parable.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-nt-2",
              difficulty: "foundation",
              prompt: "Who is the central figure of Christianity?",
              answer: mcq(["Moses", "Jesus Christ", "Abraham", "Muhammad"], 1),
              finalAnswer: "Jesus Christ",
              steps: [
                s(
                  "Jesus is the central figure",
                  "Recall Christian belief.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-nt-3",
              difficulty: "standard",
              prompt:
                "Explain the main teaching of the Parable of the Good Samaritan.",
              answer: text(
                "we must love and help anyone in need, regardless of ethnicity, religion or background",
                "love all neighbours regardless of background",
              ),
              finalAnswer:
                "We must love and help anyone in need, regardless of background",
              steps: [
                s("Identify the lesson", "Love across boundaries.", "M1"),
                s("State it clearly", "Help anyone in need.", "A1"),
              ],
            }),
            vq({
              key: "cre11-nt-4",
              difficulty: "standard",
              prompt:
                "What does the Parable of the Prodigal Son teach about God's character?",
              answer: text(
                "God is forgiving and welcoming to sinners who repent, like the father welcoming his son back",
                "God forgives and welcomes repentant sinners",
              ),
              finalAnswer: "God forgives and welcomes sinners who repent",
              steps: [
                s("Identify the father's action", "Welcomed son back.", "M1"),
                s("Link to God's character", "Forgiving and welcoming.", "A1"),
              ],
            }),
            vq({
              key: "cre11-nt-5",
              difficulty: "advanced",
              prompt:
                "How should a Christian apply Jesus' teaching about loving enemies in modern Kenya? Give two examples.",
              answer: text(
                "forgive those who wrong you and seek reconciliation; help opponents in times of need; avoid hatred and revenge",
                "forgive enemies and help them; reject hatred and revenge",
              ),
              finalAnswer:
                "Forgive enemies, seek reconciliation and help them; reject hatred and revenge",
              steps: [
                s(
                  "Give one practical application",
                  "Forgiveness or help.",
                  "M1",
                ),
                s(
                  "Give another",
                  "Reconciliation or rejection of revenge.",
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

/* ------------------------------------------------------------------ */
/* Strand: Christian Living                                             */
/* ------------------------------------------------------------------ */

export const christianLiving11: StrandSeed = {
  slug: "christian-living",
  title: "Christian Living",
  subStrands: [
    {
      slug: "christian-values-and-stewardship",
      title: "Christian Values and Stewardship",
      description:
        "Apply Christian values such as love, forgiveness, integrity and stewardship in daily life.",
      concepts: [
        makeConcept({
          slug: "christian-values-and-stewardship",
          title: "Christian values and stewardship",
          summary:
            "Describe key Christian values and explain stewardship of God's creation.",
          lesson: {
            objectives: [
              "Define key Christian values",
              "Explain stewardship of creation",
              "Apply values in personal and community life",
            ],
            explanation: [
              "Christian living is guided by values taught in the Bible: love, forgiveness, honesty, integrity, humility, compassion and stewardship. These values shape how believers relate to God, others and creation.",
              "Love is the greatest commandment — love God and love neighbour. Forgiveness reflects God's forgiveness toward us. Integrity means honesty in all dealings, including business and academics. Stewardship is the responsible care of God's creation — treating people, animals, plants and resources with respect.",
              "Stewardship challenges consumerism and waste. Christians are called to protect the environment, conserve water and energy, and use resources justly. This includes practices like recycling, tree planting and responsible consumption.",
              "Applying these values in Kenya means honest business practices, caring for the poor, resolving conflicts peacefully, protecting the environment and participating in community development. Christian values are not private beliefs but public responsibilities.",
            ],
            keyFacts: [
              {
                title: "Love",
                statement: "Selfless concern for God and neighbour.",
              },
              {
                title: "Forgiveness",
                statement: "Letting go of resentment as God forgives.",
              },
              {
                title: "Integrity",
                statement: "Honesty and moral uprightness in all dealings.",
              },
              {
                title: "Stewardship",
                statement: "Responsible care of God's creation and resources.",
              },
            ],
            workedExample: {
              problem:
                "Explain how a Christian student can practise stewardship at school.",
              steps: [
                "Conserve water and electricity by switching off unused taps and lights.",
                "Reduce waste by not littering and recycling where possible.",
                "Care for school gardens and shared resources.",
              ],
              answer:
                "Conserve resources, reduce waste and care for shared school property",
            },
            commonMistakes: [
              "Thinking stewardship means only giving money to church",
              "Separating personal faith from public ethical behaviour",
              "Ignoring environmental responsibility",
            ],
            realLifeLink:
              "Many Kenyan churches run environmental programmes like tree planting and clean-up campaigns as expressions of stewardship.",
            diagrams: [valuesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Christian values",
              statement:
                "Principles such as love, forgiveness, integrity and stewardship that guide believers.",
            },
            {
              kind: "definition",
              title: "Stewardship",
              statement: "Responsible care of God's creation and resources.",
            },
            {
              kind: "principle",
              title: "Public witness",
              statement: "Christian values should be lived out in public life.",
            },
          ],
          questions: [
            vq({
              key: "cre11-cl-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Value", "Meaning"],
                [
                  ["Love", "Selfless concern"],
                  ["Forgiveness", "Letting go of resentment"],
                  ["Stewardship", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Giving money only",
                  "Responsible care of resources",
                  "Avoiding work",
                  "Judging others",
                ],
                1,
              ),
              finalAnswer: "Responsible care of resources",
              steps: [
                s(
                  "Stewardship is responsible care of creation",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-cl-2",
              difficulty: "foundation",
              prompt:
                "Which value means honesty and moral uprightness in all dealings?",
              answer: mcq(["Love", "Integrity", "Stewardship", "Humility"], 1),
              finalAnswer: "Integrity",
              steps: [
                s(
                  "Integrity means honesty and uprightness",
                  "Recall the value.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre11-cl-3",
              difficulty: "standard",
              prompt: "Explain what Christian stewardship of creation means.",
              answer: text(
                "it means caring responsibly for God's creation — people, animals, plants and resources — by conserving water, energy and avoiding waste",
                "responsible care of creation and resources",
              ),
              finalAnswer:
                "Stewardship means responsibly caring for God's creation and conserving resources",
              steps: [
                s("Define stewardship", "Care for creation.", "M1"),
                s("Give examples", "Conserve water/energy, avoid waste.", "A1"),
              ],
            }),
            vq({
              key: "cre11-cl-4",
              difficulty: "standard",
              prompt:
                "Describe two ways a Christian can show integrity in academic work.",
              answer: text(
                "not cheat in exams and submit own work; be honest about mistakes and avoid plagiarism",
                "no cheating and honest submission of own work",
              ),
              finalAnswer:
                "Not cheating, submitting own work and avoiding plagiarism",
              steps: [
                s("Name one practice", "No cheating.", "B1"),
                s("Name another", "Honest submission/no plagiarism.", "B1"),
              ],
            }),
            vq({
              key: "cre11-cl-5",
              difficulty: "advanced",
              prompt:
                "A business owner cuts corners to maximise profit, selling expired goods. Evaluate this behaviour in light of Christian values.",
              answer: text(
                "it violates integrity, love of neighbour and stewardship; Christians must be honest in business and care for customers' wellbeing",
                "violates integrity and love; dishonest and harmful",
              ),
              finalAnswer:
                "It violates integrity, love and stewardship; dishonest business harms customers",
              steps: [
                s(
                  "Identify violated values",
                  "Integrity, love, stewardship.",
                  "M1",
                ),
                s("Explain the harm", "Customers' wellbeing at risk.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
