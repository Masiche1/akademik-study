import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 5 Christian Religious Education.
 * Strand: Jesus Christ — life of Jesus, his teachings and parables
 * for children. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const jesusLife = table(
  ["Event", "What happened"],
  [
    ["Born in Bethlehem", "Jesus was born to Mary and Joseph"],
    ["Grew up in Nazareth", "He lived as a child and young man"],
    ["Baptised by John", "John baptised Jesus in the River Jordan"],
    ["Called disciples", "Jesus chose twelve close followers"],
    ["Taught and healed", "He taught about God's love and healed sick people"],
    ["Died and rose again", "Jesus died on the cross and rose on the third day"],
  ],
  "The life of Jesus",
);

const parablesTable = table(
  ["Parable", "Main teaching", "For children"],
  [
    ["Good Samaritan", "Love everyone, even strangers", "Help anyone in need"],
    ["Lost Sheep", "God loves each person", "God never stops loving us"],
    ["Prodigal Son", "God forgives those who come back", "Forgive friends who make mistakes"],
  ],
  "Parables of Jesus",
);

/* ------------------------------------------------------------------ */
/* Strand: Jesus Christ                                                 */
/* ------------------------------------------------------------------ */

export const jesusChrist5: StrandSeed = {
  slug: "jesus-christ",
  title: "Jesus Christ",
  subStrands: [
    {
      slug: "life-of-jesus",
      title: "Life of Jesus",
      description:
        "Learn about the birth, ministry, death and resurrection of Jesus Christ.",
      concepts: [
        makeConcept({
          slug: "birth-ministry-and-resurrection",
          title: "Birth, ministry and resurrection of Jesus",
          summary:
            "Tell the main events in the life of Jesus: His birth, teaching, death and resurrection.",
          lesson: {
            objectives: [
              "Describe where and when Jesus was born",
              "Explain what Jesus did during His ministry",
              "State the meaning of Jesus' death and resurrection",
            ],
            explanation: [
              "Jesus Christ is the Son of God and the central figure of Christianity. He was born in Bethlehem in a stable because there was no room at the inn. His mother was Mary and His stepfather was Joseph.",
              "Jesus grew up in Nazareth. When He was about thirty years old, John the Baptist baptised Him in the River Jordan. Jesus then began His ministry, calling twelve disciples and travelling around teaching people about God's love.",
              "Jesus healed sick people, fed crowds, forgave sinners and taught in parables — short stories with lessons. Many people listened to Him because He spoke with love and authority.",
              "Jesus was arrested, tried and crucified on the cross. But on the third day He rose from the dead — this is called the resurrection. Christians believe Jesus died for our sins and rose to give us new life.",
            ],
            keyFacts: [
              {
                title: "Bethlehem",
                statement: "Jesus was born in Bethlehem, in a stable.",
              },
              {
                title: "Nazareth",
                statement: "Jesus grew up in Nazareth.",
              },
              {
                title: "Twelve disciples",
                statement: "Jesus called twelve close followers to learn from Him.",
              },
              {
                title: "Resurrection",
                statement: "Jesus rose from the dead on the third day.",
              },
            ],
            workedExample: {
              problem: "Where was Jesus born, and what is the name of His twelve close followers?",
              steps: [
                "Jesus was born in Bethlehem.",
                "His twelve close followers were called disciples.",
              ],
              answer: "Bethlehem; disciples",
            },
            commonMistakes: [
              "Thinking Jesus was born in Nazareth — He was born in Bethlehem",
              "Forgetting that Jesus rose from the dead",
              "Thinking the disciples were Jesus' brothers and sisters",
            ],
            realLifeLink:
              "At Christmas, Kenyan Christian families celebrate Jesus' birth with carols, church services and gifts, remembering that God sent His Son into the world.",
            diagrams: [jesusLife],
          },
          principles: [
            {
              kind: "definition",
              title: "Son of God",
              statement: "Jesus Christ is the Son of God, sent to save people.",
            },
            {
              kind: "principle",
              title: "Resurrection",
              statement: "Jesus died for our sins and rose to give new life.",
            },
          ],
          questions: [
            vq({
              key: "cre5-jc-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Event", "What happened"],
                [
                  ["Born in Bethlehem", "Jesus was born to Mary and Joseph"],
                  ["Called disciples", "Jesus chose twelve close followers"],
                  ["Died and rose again", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Jesus stayed in the stable forever",
                  "Jesus died on the cross and rose on the third day",
                  "Jesus went to live in Egypt",
                  "Jesus was baptised by Mary",
                ],
                1,
              ),
              finalAnswer: "Jesus died on the cross and rose on the third day",
              steps: [
                s(
                  "Jesus died and rose again",
                  "Recall the last event in His life.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre5-jc-2",
              difficulty: "foundation",
              prompt: "In which town was Jesus born?",
              answer: mcq(
                ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"],
                1,
              ),
              finalAnswer: "Bethlehem",
              steps: [
                s(
                  "Jesus was born in Bethlehem",
                  "Recall the birthplace.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre5-jc-3",
              difficulty: "standard",
              prompt: "Who baptised Jesus, and where did this happen?",
              answer: text(
                "john the baptist baptised jesus in the river jordan",
                "john baptised him in the jordan river",
              ),
              finalAnswer: "John the Baptist baptised Jesus in the River Jordan",
              steps: [
                s("Name the baptiser", "John the Baptist.", "B1"),
                s("Name the place", "The River Jordan.", "B1"),
              ],
            }),
            vq({
              key: "cre5-jc-4",
              difficulty: "standard",
              prompt:
                "What is the resurrection, and why is it important to Christians?",
              answer: text(
                "the resurrection is jesus rising from the dead on the third day; it proves jesus is the son of god and gives believers new life",
                "jesus rose from the dead, proving he is god's son and giving new life",
              ),
              finalAnswer:
                "Jesus rose from the dead on the third day, proving He is God's Son and giving new life",
              steps: [
                s("Define resurrection", "Jesus rose on the third day.", "M1"),
                s("State its importance", "Proves Jesus is God's Son.", "A1"),
              ],
            }),
            vq({
              key: "cre5-jc-5",
              difficulty: "advanced",
              prompt:
                "Jesus healed sick people and forgave sinners during His ministry. Explain how these actions show what Jesus was like.",
              answer: text(
                "they show jesus was loving, kind and merciful; he cared for people's needs and forgave those who repented",
                "he was loving, kind and forgiving toward people",
              ),
              finalAnswer:
                "They show Jesus was loving, kind and merciful — He cared for people and forgave them",
              steps: [
                s("Describe the actions", "Healed and forgave.", "M1"),
                s("Infer His character", "Loving, kind and merciful.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "teachings-and-parables",
          title: "Teachings and Parables of Jesus",
          summary:
            "Learn what Jesus taught about love and forgiveness, and understand simple parables.",
          lesson: {
            objectives: [
              "Recall Jesus' main teachings about love",
              "Explain simple parables in child-friendly language",
              "Apply Jesus' teachings in daily life",
            ],
            explanation: [
              "Jesus taught that the most important commandment is to love God and to love our neighbours. He said we should forgive others, be kind to everyone and help those in need.",
              "Jesus often taught using parables — stories with a message. In the Parable of the Good Samaritan, a stranger helps an injured man because he loves his neighbour. In the Parable of the Lost Sheep, a shepherd leaves ninety-nine sheep to find one lost sheep because every person matters to God.",
              "The Parable of the Prodigal Son teaches that when a lost son returns home, his father welcomes him back with joy. This shows how God forgives and welcomes sinners who come back to Him.",
              "Jesus wants us to be like Him: loving, forgiving and helpful. When we forgive friends, help strangers or share with others, we are following Jesus' teachings.",
            ],
            keyFacts: [
              {
                title: "Great Commandment",
                statement: "Love God and love your neighbour.",
              },
              {
                title: "Good Samaritan",
                statement: "Help anyone in need, even strangers.",
              },
              {
                title: "Lost Sheep",
                statement: "Every person is precious to God.",
              },
              {
                title: "Prodigal Son",
                statement: "God forgives and welcomes those who return to Him.",
              },
            ],
            workedExample: {
              problem:
                "What does the Parable of the Good Samaritan teach children to do?",
              steps: [
                "A stranger (a Samaritan) helps an injured man.",
                "Jesus says: go and do likewise — help anyone in need.",
              ],
              answer: "Help anyone who is in need, even strangers",
            },
            commonMistakes: [
              "Thinking parables are just fun stories — each one has a lesson",
              "Limiting 'neighbour' to family only",
              "Thinking forgiveness means pretending nothing happened",
            ],
            realLifeLink:
              "Many Kenyan churches have 'Good Samaritan' programmes that visit the sick and help the poor, following Jesus' example.",
            diagrams: [parablesTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Love",
              statement: "Love God and love your neighbour.",
            },
            {
              kind: "principle",
              title: "Forgiveness",
              statement: "Forgive others as God forgives you.",
            },
            {
              kind: "principle",
              title: "Service",
              statement: "Help those in need.",
            },
          ],
          questions: [
            vq({
              key: "cre5-tp-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Parable", "Main teaching"],
                [
                  ["Good Samaritan", "Love everyone, even strangers"],
                  ["Lost Sheep", "God loves each person"],
                  ["Prodigal Son", "?"],
                ],
              ),
              answer: mcq(
                [
                  "God forgives those who come back",
                  "Never forgive anyone",
                  "God forgets lost people",
                  "Help only your family",
                ],
                0,
              ),
              finalAnswer: "God forgives those who come back",
              steps: [
                s(
                  "The Prodigal Son is about forgiveness",
                  "The father welcomes the lost son back.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre5-tp-2",
              difficulty: "foundation",
              prompt: "What is the most important commandment Jesus taught?",
              answer: mcq(
                [
                  "Love God and love your neighbour",
                  "Never talk to strangers",
                  "Save all your money",
                  "Never miss school",
                ],
                0,
              ),
              finalAnswer: "Love God and love your neighbour",
              steps: [
                s(
                  "Jesus taught love as the greatest commandment",
                  "Recall His teaching.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre5-tp-3",
              difficulty: "standard",
              prompt:
                "Explain what the Parable of the Lost Sheep teaches about God's love.",
              answer: text(
                "it teaches that every person is precious to god; like the shepherd who seeks the lost sheep, god loves and seeks each one of us",
                "every person matters to god; he loves us all",
              ),
              finalAnswer:
                "Every person is precious to God; He loves and seeks each one of us",
              steps: [
                s("Recall the parable", "Shepherd finds lost sheep.", "M1"),
                s("State the lesson", "Every person matters to God.", "A1"),
              ],
            }),
            vq({
              key: "cre5-tp-4",
              difficulty: "standard",
              prompt:
                "Describe two ways children can follow Jesus' teaching about loving neighbours.",
              answer: text(
                "help someone in need, like sharing food or stationery; be kind to everyone including strangers and those different from us",
                "be kind and help those in need",
              ),
              finalAnswer:
                "Be kind and help those in need, including strangers",
              steps: [
                s("Give one example", "Helping in need.", "B1"),
                s("Give another", "Kindness to all.", "B1"),
              ],
            }),
            vq({
              key: "cre5-tp-5",
              difficulty: "advanced",
              prompt:
                "A friend has hurt your feelings and you feel angry. Using Jesus' teaching about forgiveness, explain what you should do and why.",
              answer: text(
                "we should forgive because jesus taught us to forgive others as god forgives us; forgiveness brings peace and heals friendship",
                "forgive them because jesus teaches forgiveness; it brings peace",
              ),
              finalAnswer:
                "Forgive them, because Jesus teaches forgiveness as God forgives us; it brings peace",
              steps: [
                s("State the action", "Forgive the friend.", "M1"),
                s("Give the reason", "Jesus teaches forgiveness; it brings peace.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
