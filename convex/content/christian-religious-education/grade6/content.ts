import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 6 Christian Religious Education.
 * Strand: The Church and Christian Living — the church, worship,
 * and Christian values in daily life. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const churchTable = table(
  ["Part of the church", "What happens there"],
  [
    ["Altar / communion table", "Where bread and wine are shared"],
    ["Pulpit", "Where the minister preaches God's word"],
    ["Baptismal font", "Where babies or believers are baptised"],
    ["Font / baptismal place", "Symbol of new life in Christ"],
    ["Pews", "Where the congregation sits"],
    ["Crucifix / cross", "Reminds us of Jesus' sacrifice"],
  ],
  "Parts of a church building",
);

const valuesTable = table(
  ["Value", "Meaning", "Example"],
  [
    ["Honesty", "Telling the truth", "Admitting you broke a rule"],
    ["Forgiveness", "Letting go of anger", "Forgiving a friend"],
    ["Kindness", "Being caring to others", "Helping an elderly neighbour"],
    ["Respect", "Valuing others' feelings", "Listening when others speak"],
    ["Responsibility", "Doing what is right", "Completing homework on time"],
  ],
  "Christian values for daily life",
);

/* ------------------------------------------------------------------ */
/* Strand: The Church and Christian Living                              */
/* ------------------------------------------------------------------ */

export const churchAndLiving6: StrandSeed = {
  slug: "church-and-christian-living",
  title: "The Church and Christian Living",
  subStrands: [
    {
      slug: "the-church",
      title: "The Church",
      description:
        "Learn what the church is, its parts and the meaning of worship and sacraments.",
      concepts: [
        makeConcept({
          slug: "what-is-the-church",
          title: "What is the church?",
          summary:
            "Describe the church as the community of believers and explain worship and sacraments.",
          lesson: {
            objectives: [
              "Define the church as the community of believers",
              "Identify parts of a church building",
              "Explain worship, baptism and Holy Communion",
            ],
            explanation: [
              "The church is the community of people who believe in Jesus Christ. It is not only a building — it is all the believers gathered together, in Kenya and all over the world.",
              "Church buildings have special parts. The pulpit is where the minister preaches God's word. The altar or communion table is where bread and wine are shared. The baptismal font is where people are baptised. The cross reminds believers of Jesus' sacrifice.",
              "Worship is how Christians honour God — through prayer, singing, reading the Bible and listening to preaching. Worship can happen in church or anywhere.",
              "Baptism is a sacrament where a person is welcomed into the Christian family with water. Holy Communion is another sacrament where bread and wine remind believers of Jesus' body and blood given for them.",
            ],
            keyFacts: [
              {
                title: "Church",
                statement: "The community of believers in Jesus Christ.",
              },
              {
                title: "Pulpit",
                statement: "Where the minister preaches God's word.",
              },
              {
                title: "Worship",
                statement: "Honouring God through prayer, singing and the Bible.",
              },
              {
                title: "Sacraments",
                statement: "Holy acts like baptism and communion that show God's grace.",
              },
            ],
            workedExample: {
              problem:
                "Name the part of the church where the minister preaches and explain what worship means.",
              steps: [
                "The pulpit is where the minister preaches.",
                "Worship is honouring God through prayer, singing and the Bible.",
              ],
              answer:
                "The pulpit; worship is honouring God through prayer, singing and the Bible",
            },
            commonMistakes: [
              "Thinking the church is only a building",
              "Thinking worship only happens on Sunday",
              "Confusing baptism and communion as the same thing",
            ],
            realLifeLink:
              "Kenyan churches like ACK, PCEA, AIC and Catholic churches all have similar buildings with altars, fonts and crosses where worship happens weekly.",
            diagrams: [churchTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Church",
              statement:
                "The community of believers in Jesus Christ, gathered together.",
            },
            {
              kind: "definition",
              title: "Worship",
              statement: "Honouring God through prayer, singing and the Bible.",
            },
            {
              kind: "definition",
              title: "Sacraments",
              statement: "Holy acts like baptism and communion that show God's grace.",
            },
          ],
          questions: [
            vq({
              key: "cre6-ch-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Part of the church", "What happens there"],
                [
                  ["Pulpit", "Where the minister preaches God's word"],
                  ["Altar / communion table", "?"],
                  ["Baptismal font", "Where people are baptised"],
                ],
              ),
              answer: mcq(
                [
                  "Where bread and wine are shared",
                  "Where the minister sleeps",
                  "Where the choir practises",
                  "Where shoes are kept",
                ],
                0,
              ),
              finalAnswer: "Where bread and wine are shared",
              steps: [
                s(
                  "The altar is for communion",
                  "Recall the church parts.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre6-ch-2",
              difficulty: "foundation",
              prompt: "What is the church?",
              answer: mcq(
                [
                  "The community of believers in Jesus Christ",
                  "Only a building made of bricks",
                  "A school for learning maths",
                  "A place to buy food",
                ],
                0,
              ),
              finalAnswer: "The community of believers in Jesus Christ",
              steps: [
                s(
                  "The church is the community of believers",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre6-ch-3",
              difficulty: "standard",
              prompt:
                "Explain what worship means and give two ways Christians worship God.",
              answer: text(
                "worship means honouring god; Christians worship through prayer, singing, reading the bible and listening to preaching",
                "honouring god through prayer, singing and the bible",
              ),
              finalAnswer:
                "Worship is honouring God through prayer, singing, the Bible and preaching",
              steps: [
                s("Define worship", "Honouring God.", "M1"),
                s("Give examples", "Prayer, singing, Bible, preaching.", "A1"),
              ],
            }),
            vq({
              key: "cre6-ch-4",
              difficulty: "standard",
              prompt:
                "Describe what happens during baptism and what it symbolises.",
              answer: text(
                "baptism is when a person is welcomed into the christian family with water; it symbolises new life in christ and forgiveness of sins",
                "water is used to welcome a person into the christian family, symbolising new life",
              ),
              finalAnswer:
                "Baptism welcomes a person into the Christian family with water, symbolising new life in Christ",
              steps: [
                s("Describe the act", "Water is used to welcome into the church.", "M1"),
                s("State the meaning", "New life in Christ.", "A1"),
              ],
            }),
            vq({
              key: "cre6-ch-5",
              difficulty: "advanced",
              prompt:
                "A friend says, 'I don't need to go to church; I can worship God at home.' Evaluate this statement in light of what you have learned about the church.",
              answer: text(
                "the church is the community of believers; worship can happen at home but church gathers believers to worship together, learn the bible and support one another; both are important",
                "worship can be anywhere but church is where believers gather together to worship and encourage each other",
              ),
              finalAnswer:
                "Worship can happen anywhere, but church gathers believers to worship together, learn and support each other",
              steps: [
                s("Acknowledge personal worship", "Yes, worship can be at home.", "M1"),
                s("Explain church's role", "Gathering believers for worship and support.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "christian-values-in-daily-life",
          title: "Christian Values in Daily Life",
          summary:
            "Apply Christian values like honesty, forgiveness, kindness and responsibility in everyday situations.",
          lesson: {
            objectives: [
              "Define key Christian values",
              "Explain how values guide daily choices",
              "Apply values in school and community life",
            ],
            explanation: [
              "Christian values are the principles that guide how believers live. They come from the Bible and the teachings of Jesus. Key values include honesty, forgiveness, kindness, respect and responsibility.",
              "Honesty means telling the truth even when it is hard. Forgiveness means letting go of anger when someone wrongs us. Kindness means caring for others, especially those in need. Respect means valuing other people's feelings and opinions.",
              "These values are not just for church — they guide us every day. A Christian student does not cheat in exams, shares with classmates who have nothing, helps elderly neighbours and apologises when wrong.",
              "When we live by Christian values, we become good citizens and bring peace to our families, schools and communities. Jesus said we should love our neighbours as ourselves — living these values is how we do that.",
            ],
            keyFacts: [
              {
                title: "Honesty",
                statement: "Telling the truth even when it is difficult.",
              },
              {
                title: "Forgiveness",
                statement: "Letting go of anger when wronged.",
              },
              {
                title: "Kindness",
                statement: "Caring for others, especially those in need.",
              },
              {
                title: "Responsibility",
                statement: "Doing what is right and completing duties.",
              },
            ],
            workedExample: {
              problem:
                "A classmate asks to copy your homework. Using Christian values, what should you do?",
              steps: [
                "Honesty means not cheating or copying.",
                "Kindness means helping them understand instead.",
              ],
              answer:
                "Do not let them copy; instead help them learn the work honestly",
            },
            commonMistakes: [
              "Thinking values only matter in church",
              "Cheating because 'everyone does it'",
              "Refusing to forgive because 'they don't deserve it'",
            ],
            realLifeLink:
              "Many Kenyan schools have 'character education' programmes that teach honesty, respect and responsibility — values shared by Christian and other faiths.",
            diagrams: [valuesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Christian values",
              statement:
                "Principles from the Bible that guide daily conduct.",
            },
            {
              kind: "principle",
              title: "Integrity",
              statement: "Be honest and do what is right even when no one watches.",
            },
            {
              kind: "principle",
              title: "Service",
              statement: "Serve and care for others as Jesus taught.",
            },
          ],
          questions: [
            vq({
              key: "cre6-cl-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Value", "Meaning", "Example"],
                [
                  ["Honesty", "Telling the truth", "Admitting you broke a rule"],
                  ["Forgiveness", "Letting go of anger", "?"],
                  ["Kindness", "Being caring to others", "Helping an elderly neighbour"],
                ],
              ),
              answer: mcq(
                [
                  "Forgiving a friend",
                  "Cheating in exams",
                  "Littering the school",
                  "Being rude to teachers",
                ],
                0,
              ),
              finalAnswer: "Forgiving a friend",
              steps: [
                s(
                  "Forgiveness means letting go of anger",
                  "Recall the example.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre6-cl-2",
              difficulty: "foundation",
              prompt: "Which value means being caring to others?",
              answer: mcq(
                ["Honesty", "Kindness", "Forgiveness", "Responsibility"],
                1,
              ),
              finalAnswer: "Kindness",
              steps: [
                s(
                  "Kindness means caring for others",
                  "Recall the value.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre6-cl-3",
              difficulty: "standard",
              prompt:
                "Explain what honesty means and give one example of how a student can show it.",
              answer: text(
                "honesty means telling the truth; a student shows it by not cheating in exams and admitting mistakes",
                "telling the truth even when hard; not cheating",
              ),
              finalAnswer:
                "Honesty means telling the truth; a student shows it by not cheating",
              steps: [
                s("Define honesty", "Telling the truth.", "M1"),
                s("Give an example", "Not cheating in exams.", "A1"),
              ],
            }),
            vq({
              key: "cre6-cl-4",
              difficulty: "standard",
              prompt:
                "Describe two ways a Christian can show kindness and responsibility in the community.",
              answer: text(
                "helping elderly neighbours or the poor; volunteering in church or community clean-ups; completing duties like homework and chores on time",
                "helping others and doing duties responsibly",
              ),
              finalAnswer:
                "Helping others in need and completing duties responsibly",
              steps: [
                s("Give one kind act", "Helping neighbours.", "B1"),
                s("Give one responsible act", "Doing duties on time.", "B1"),
              ],
            }),
            vq({
              key: "cre6-cl-5",
              difficulty: "advanced",
              prompt:
                "Your friend offers to pay you to cheat in an examination. Using Christian values, explain why you should refuse and what you should do instead.",
              answer: text(
                "cheating is dishonest and against christian values; you should refuse, tell the truth, study honestly and may even report the offer to a teacher",
                "refuse because cheating is dishonest; study honestly and tell a teacher",
              ),
              finalAnswer:
                "Refuse because cheating is dishonest; study honestly and tell a teacher",
              steps: [
                s("Identify the wrong", "Cheating is dishonest.", "M1"),
                s("State right action", "Refuse, study honestly, tell teacher.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
