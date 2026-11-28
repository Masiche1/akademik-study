import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Christian Religious Education, Strand 2: The New
 * Testament. Sub-strands: The New Testament Books; Infancy and Early
 * Life of Jesus Christ; Galilean Ministry. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const ntTable = table(
  ["Section", "Books", "Content"],
  [
    [
      "Gospels",
      "Matthew, Mark, Luke, John",
      "The life, teachings, death and resurrection of Jesus",
    ],
    ["Acts", "1 book", "The spread of the early church after Pentecost"],
    [
      "Pauline epistles",
      "Romans to Philemon",
      "Letters of teaching from Paul and others",
    ],
    ["General epistles", "Hebrews to Jude", "Letters to all believers"],
    ["Revelation", "1 book", "A vision of God's ultimate victory"],
  ],
  "The structure of the New Testament",
);

const infancyFlow = flow(
  "The infancy and early life of Jesus",
  [
    [
      "Annunciation",
      "The angel Gabriel announces to Mary that she will conceive by the Holy Spirit.",
    ],
    [
      "Birth in Bethlehem",
      "Jesus is born in a manger; shepherds and wise men worship him.",
    ],
    [
      "Flight to Egypt",
      "The family flees Herod's massacre of infants to Egypt.",
    ],
    [
      "Temple at age 12",
      "Jesus is found in the temple discussing with teachers.",
    ],
    ["Hidden years", "Jesus grows up in Nazareth, 'in wisdom and stature'."],
  ],
  { caption: "Jesus' early life shows his divine identity and human growth." },
);

const ministryTable = table(
  ["Event", "Significance"],
  [
    [
      "Baptism by John",
      "Jesus is anointed by the Holy Spirit; God declares him his Son",
    ],
    [
      "Temptation in the wilderness",
      "Jesus resists Satan's temptations, remaining faithful to God",
    ],
    [
      "Calling disciples",
      "Jesus calls fishermen and others to follow him as his disciples",
    ],
    [
      "Sermon on the Mount",
      "Jesus teaches the Beatitudes and the highest ethical standards",
    ],
    [
      "Miracles",
      "Healing and nature miracles demonstrate God's power and compassion",
    ],
    ["Parables", "Stories like the Good Samaritan teach kingdom values"],
  ],
  "Key events of Jesus' Galilean ministry",
);

/* ------------------------------------------------------------------ */
/* Strand: The New Testament                                            */
/* ------------------------------------------------------------------ */

export const newTestament: StrandSeed = {
  slug: "the-new-testament",
  title: "The New Testament",
  subStrands: [
    {
      slug: "the-new-testament-books",
      title: "The New Testament Books",
      description:
        "Understand the books of the New Testament — Gospels, Acts, epistles and Revelation — and their themes.",
      concepts: [
        makeConcept({
          slug: "books-and-themes-of-the-new-testament",
          title: "Books and themes of the New Testament",
          summary:
            "Describe the sections of the New Testament, their main books and the central message of each.",
          lesson: {
            objectives: [
              "Name the sections of the New Testament and their books",
              "Describe the theme of each section",
              "Explain the central message of the New Testament",
            ],
            explanation: [
              "The New Testament has 27 books recording the fulfilment of God's promises in Jesus Christ. It opens with the four Gospels — Matthew, Mark, Luke and John — which present Jesus' life, teachings, death and resurrection from different angles. Matthew presents Jesus as the promised Messiah, Mark as the suffering servant, Luke as the compassionate saviour of all people, and John as the divine Son of God.",
              "The book of Acts records what happened after Jesus' ascension — the coming of the Holy Spirit at Pentecost and the spread of the gospel through the early church. The next section is the epistles: letters written by apostles, mainly Paul, to churches and individuals, teaching doctrine, correcting errors and guiding Christian living.",
              "The Pauline epistles run from Romans to Philemon — including major letters like Romans, Corinthians, Galatians and Ephesians that explain salvation by grace, the church and Christian conduct. The general epistles — Hebrews, James, Peter, John and Jude — are addressed to all believers. Revelation, the last book, is an apocalyptic vision of the final victory of God over evil.",
              "The New Testament's central message is that Jesus Christ is the Son of God who came to save humanity. Through his death and resurrection, believers receive forgiveness and new life. The Gospels tell what Jesus did, Acts shows the church spreading that message, the epistles explain its meaning, and Revelation points to its ultimate fulfilment when God makes all things new.",
            ],
            keyFacts: [
              {
                title: "27 books",
                statement: "The New Testament has 27 books in five sections.",
              },
              {
                title: "Gospels",
                statement: "Matthew, Mark, Luke, John — the life of Jesus.",
              },
              {
                title: "Acts",
                statement: "The spread of the early church after Pentecost.",
              },
              {
                title: "Central message",
                statement:
                  "Jesus Christ came to save humanity through his death and resurrection.",
              },
            ],
            workedExample: {
              problem:
                "A student wants to read about how the early church spread after Jesus ascended. Which New Testament book should they read?",
              steps: [
                "The book of Acts records the events after Jesus' ascension.",
                "It describes Pentecost and the spread of the gospel.",
              ],
              answer: "The book of Acts",
            },
            commonMistakes: [
              "Confusing the number of Gospels — there are four: Matthew, Mark, Luke, John",
              "Thinking the epistles are history — they are letters of teaching",
              "Believing Revelation is just symbolism with no meaning — it is an apocalyptic vision of God's victory",
              "Forgetting that the New Testament completes the Old Testament's promises",
            ],
            realLifeLink:
              "When Christians read the Gospels during Lent or the epistles for Bible study, they are reading the same 27 books written nearly 2,000 years ago — the foundation of the world's largest religion.",
            diagrams: [ntTable],
          },
          principles: [
            {
              kind: "convention",
              title: "New Testament",
              statement: "27 books: Gospels, Acts, epistles, Revelation.",
            },
            {
              kind: "definition",
              title: "Gospels",
              statement: "Matthew, Mark, Luke, John — accounts of Jesus' life.",
            },
            {
              kind: "definition",
              title: "Epistles",
              statement:
                "Letters of teaching from apostles to churches and individuals.",
            },
            {
              kind: "principle",
              title: "Central message",
              statement:
                "Jesus Christ came to save humanity through death and resurrection.",
            },
          ],
          questions: [
            vq({
              key: "cre10-nt-1",
              difficulty: "foundation",
              prompt: "How many books are in the New Testament?",
              answer: mcq(["39", "27", "66", "12"], 1),
              finalAnswer: "27",
              steps: [
                s("The New Testament has 27 books", "Recall the count.", "B1"),
              ],
            }),
            vq({
              key: "cre10-nt-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Section", "Example book"],
                [
                  ["Gospels", "Matthew"],
                  ["?", "Acts"],
                  ["Epistles", "Romans"],
                ],
              ),
              answer: mcq(
                ["Gospels", "Acts", "Revelation only", "Pentateuch"],
                1,
              ),
              finalAnswer: "Acts",
              steps: [
                s(
                  "Acts is its own section between Gospels and epistles",
                  "Recall the sections.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-nt-3",
              difficulty: "standard",
              prompt:
                "Name the four Gospels and state what each emphasises about Jesus.",
              answer: text(
                "Matthew — Jesus as the promised Messiah; Mark — the suffering servant; Luke — the compassionate saviour of all; John — the divine Son of God",
                "matthew messiah, mark servant, luke compassion, john divine",
              ),
              finalAnswer:
                "Matthew (Messiah), Mark (suffering servant), Luke (compassionate saviour), John (divine Son)",
              steps: [
                s("Name all four Gospels", "Matthew, Mark, Luke, John.", "B1"),
                s(
                  "Give each one's emphasis",
                  "Messiah/servant/compassion/divine.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-nt-4",
              difficulty: "standard",
              prompt: "What is the central message of the New Testament?",
              answer: text(
                "that Jesus Christ is the Son of God who came to save humanity; through his death and resurrection believers receive forgiveness and new life",
                "Jesus came to save humanity through death and resurrection",
              ),
              finalAnswer:
                "Jesus Christ came to save humanity through his death and resurrection",
              steps: [
                s("State who Jesus is", "Son of God.", "B1"),
                s(
                  "State what he did",
                  "Came to save through death and resurrection.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-nt-5",
              difficulty: "advanced",
              prompt:
                "Discuss how the four Gospels complement each other in presenting Jesus Christ.",
              answer: text(
                "each Gospel presents a different portrait: Matthew shows Jesus as the fulfilment of Old Testament prophecy as Messiah; Mark emphasises his suffering and service; Luke highlights his compassion and concern for the marginalised; John presents his divine identity as the eternal Son — together they give a full picture of who Jesus is",
                "four portraits: Messiah, suffering servant, compassionate saviour, divine Son",
              ),
              finalAnswer:
                "The Gospels present complementary portraits — Messiah, suffering servant, compassionate saviour and divine Son",
              steps: [
                s(
                  "Describe the complementary portraits",
                  "Different emphases.",
                  "M1",
                ),
                s(
                  "Explain why this matters",
                  "Together they give a fuller picture of Jesus.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "infancy-and-early-life-of-jesus",
      title: "Infancy and Early Life of Jesus Christ",
      description:
        "Study the events of Jesus' birth, childhood and early life recorded in the Gospels.",
      concepts: [
        makeConcept({
          slug: "infancy-and-early-life-of-jesus",
          title: "The infancy and early life of Jesus",
          summary:
            "Retell the events of Jesus' birth, flight to Egypt, temple visit and hidden years in Nazareth.",
          lesson: {
            objectives: [
              "Retell the events of Jesus' birth and early childhood",
              "Explain the significance of the flight to Egypt and the temple visit",
              "Describe Jesus' hidden years in Nazareth",
            ],
            explanation: [
              "The Gospels open Jesus' story with the announcement of his birth. The angel Gabriel appeared to Mary, announcing that she would conceive by the Holy Spirit and bear the Son of God. Joseph, her husband, was told in a dream to take Mary as his wife. Jesus was born in Bethlehem, where shepherds and wise men came to worship him — the shepherds told by angels, the wise men guided by a star.",
              "King Herod, threatened by the news of a newborn king, ordered the massacre of infants in Bethlehem. Warned in a dream, Joseph fled with Mary and the child to Egypt, fulfilling the prophecy 'out of Egypt I called my son.' After Herod's death, the family returned and settled in Nazareth in Galilee.",
              "At age twelve, Jesus' family went to Jerusalem for the Passover. When they left, Jesus stayed behind in the temple, discussing with the teachers. When found, he said, 'Did you not know that I must be in my Father's house?' — a glimpse of his divine identity even as a boy. After this episode, the Gospels are silent until Jesus' baptism by John the Baptist.",
              "The years between childhood and baptism — about thirty years — are called the 'hidden years.' Jesus grew up in Nazareth, a small village, learning Joseph's trade as a carpenter, attending synagogue and living an ordinary life. These years prepared him for ministry: he learned the scriptures, practised obedience and identified with ordinary people. The hidden years show that Jesus was fully human — he grew, learned and experienced life as we do.",
            ],
            keyFacts: [
              {
                title: "Annunciation",
                statement:
                  "Gabriel announces to Mary that she will bear the Son of God.",
              },
              {
                title: "Birth",
                statement:
                  "Jesus born in Bethlehem; shepherds and wise men worship him.",
              },
              {
                title: "Flight to Egypt",
                statement: "Family flees Herod's massacre; fulfils prophecy.",
              },
              {
                title: "Hidden years",
                statement: "About 30 years in Nazareth before public ministry.",
              },
            ],
            workedExample: {
              problem:
                "Why did Joseph take Mary and Jesus to Egypt, and what prophecy did this fulfil?",
              steps: [
                "Herod ordered the massacre of infants in Bethlehem.",
                "Joseph fled to Egypt, fulfilling 'out of Egypt I called my son' (Hosea 11:1).",
              ],
              answer:
                "To escape Herod's massacre; fulfilled the prophecy 'out of Egypt I called my son.'",
            },
            commonMistakes: [
              "Thinking Jesus was born in Nazareth — he was born in Bethlehem and grew up in Nazareth",
              "Confusing the wise men (who came later) with the shepherds (who came at birth)",
              "Forgetting the temple visit at age 12 — the only childhood episode recorded",
              "Thinking the hidden years were wasted — they prepared Jesus for ministry",
            ],
            realLifeLink:
              "The 'hidden years' remind us that preparation matters — Jesus spent 30 years learning and growing before three years of public ministry. Most of life's preparation happens unseen before the visible work.",
            diagrams: [infancyFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Birthplace",
              statement: "Jesus was born in Bethlehem, not Nazareth.",
            },
            {
              kind: "convention",
              title: "Flight to Egypt",
              statement: "Fled Herod's massacre; fulfilled Hosea 11:1.",
            },
            {
              kind: "convention",
              title: "Temple at 12",
              statement:
                "Jesus stayed in the temple, saying he must be in his Father's house.",
            },
            {
              kind: "principle",
              title: "Hidden years",
              statement:
                "About 30 years of preparation in Nazareth before ministry.",
            },
          ],
          questions: [
            vq({
              key: "cre10-inf-1",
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
              key: "cre10-inf-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing event?",
              diagram: flow("The early life of Jesus", [
                ["Annunciation", "Gabriel announces to Mary."],
                ["Birth in Bethlehem", "Jesus is born; wise men worship him."],
                ["?", "Family flees Herod's massacre."],
                ["Hidden years", "Jesus grows up in Nazareth."],
              ]),
              answer: mcq(
                [
                  "Flight to Egypt",
                  "Flight to Rome",
                  "Flight to Egypt twice",
                  "Flight to Syria",
                ],
                0,
              ),
              finalAnswer: "Flight to Egypt",
              steps: [s("The family fled to Egypt", "Recall the event.", "B1")],
            }),
            vq({
              key: "cre10-inf-3",
              difficulty: "standard",
              prompt:
                "What happened when Jesus was twelve years old, and what did it reveal about him?",
              answer: text(
                "he stayed behind in the temple at Jerusalem discussing with teachers; when found he said he must be in his Father's house — revealing his awareness of his divine identity",
                "temple visit at 12; revealed his divine identity",
              ),
              finalAnswer:
                "At 12 he stayed in the temple, revealing his awareness of being God's Son",
              steps: [
                s("Describe the event", "Stayed in temple discussing.", "M1"),
                s(
                  "State the significance",
                  "Awareness of divine identity.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "cre10-inf-4",
              difficulty: "standard",
              prompt:
                "Explain why the 'hidden years' of Jesus' life are significant.",
              answer: text(
                "the ~30 years in Nazareth were years of preparation — learning scriptures, learning Joseph's trade, growing in wisdom; they show Jesus was fully human and prepared for ministry through ordinary life",
                "hidden years were preparation — learning, growing, being fully human",
              ),
              finalAnswer:
                "The hidden years were preparation — Jesus learned and grew as a fully human person before ministry",
              steps: [
                s(
                  "Explain the preparation",
                  "Learning scriptures and trade.",
                  "B1",
                ),
                s(
                  "State the significance",
                  "Fully human, prepared for ministry.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-inf-5",
              difficulty: "advanced",
              prompt:
                "Discuss how the flight to Egypt fulfilled Old Testament prophecy and what it shows about God's plan.",
              answer: text(
                "Joseph's flight to Egypt fulfilled Hosea 11:1, 'out of Egypt I called my son'; it shows that even Herod's evil plan was within God's sovereign purpose — God used the escape to preserve the Messiah and fulfil scripture",
                "fulfilled Hosea 11:1; shows God's sovereignty over evil plans",
              ),
              finalAnswer:
                "The flight fulfilled Hosea 11:1, showing God's sovereignty even over Herod's evil plan",
              steps: [
                s("Identify the prophecy", "Hosea 11:1 'out of Egypt'.", "M1"),
                s(
                  "Explain the significance",
                  "God's sovereignty over evil.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "galilean-ministry",
      title: "Galilean Ministry",
      description:
        "Study the beginning of Jesus' public ministry — baptism, temptation, calling disciples, teaching and miracles.",
      concepts: [
        makeConcept({
          slug: "galilean-ministry-of-jesus",
          title: "The Galilean ministry of Jesus",
          summary:
            "Describe Jesus' baptism, temptation, calling of disciples, teaching and miracles in Galilee.",
          lesson: {
            objectives: [
              "Describe Jesus' baptism and temptation",
              "Explain the calling of the disciples",
              "Describe Jesus' teaching and miracles in Galilee",
            ],
            explanation: [
              "Jesus' public ministry began when he was about thirty. John the Baptist, preaching repentance, baptised Jesus in the Jordan River. As Jesus came up from the water, the heavens opened, the Holy Spirit descended like a dove, and God's voice declared, 'This is my beloved Son, in whom I am well pleased' — publicly confirming Jesus' identity as the Son of God.",
              "Immediately after baptism, Jesus was led by the Spirit into the wilderness where he fasted for forty days and was tempted by Satan. Jesus resisted each temptation by quoting Scripture, remaining perfectly obedient to God where Israel had failed in the wilderness. He then began preaching: 'Repent, for the kingdom of God is at hand.'",
              "Jesus called his first disciples — fishermen like Peter, Andrew, James and John — saying 'Follow me, and I will make you fishers of men.' He chose twelve disciples to be his close companions. In Galilee, he taught in synagogues and by the sea, proclaimed the kingdom of God, healed the sick, cast out demons and performed nature miracles like calming the storm.",
              "Jesus' teaching centred on the kingdom of God — God's reign breaking into the world. The Sermon on the Mount (Matthew 5-7) contains his core ethics: the Beatitudes, love for enemies, forgiveness and the Lord's Prayer. His parables — the Good Samaritan, the Prodigal Son, the Mustard Seed — made kingdom truth vivid. His miracles demonstrated compassion and divine power, pointing to who he was: the promised Messiah.",
            ],
            keyFacts: [
              {
                title: "Baptism",
                statement:
                  "Jesus baptised by John; Spirit descends; God declares him Son.",
              },
              {
                title: "Temptation",
                statement:
                  "Forty days in wilderness; Jesus resists Satan by Scripture.",
              },
              {
                title: "Disciples",
                statement:
                  "Called fishermen to be 'fishers of men'; chose twelve.",
              },
              {
                title: "Kingdom",
                statement: "Jesus proclaimed the kingdom of God is at hand.",
              },
            ],
            workedExample: {
              problem:
                "At Jesus' baptism, three things happened: the heavens opened, the Spirit descended, and a voice was heard. What did each signify?",
              steps: [
                "The Spirit descending like a dove signified the anointing of Jesus' ministry.",
                "The voice 'This is my beloved Son' confirmed his divine identity.",
              ],
              answer:
                "The Spirit's descent anointed his ministry; the voice confirmed he is God's Son.",
            },
            commonMistakes: [
              "Thinking Jesus began ministry before baptism — baptism launched his public ministry",
              "Confusing the temptation (after baptism) with the hidden years (before)",
              "Thinking disciples were already followers — Jesus called them during Galilean ministry",
              "Forgetting that Jesus taught about the 'kingdom of God', not just rules",
            ],
            realLifeLink:
              "The 'fishers of men' calling still shapes Christian mission — Christians today see themselves as called to 'fish' for people in their communities, just as the first disciples were.",
            diagrams: [ministryTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Baptism",
              statement:
                "Heavens opened, Spirit descended, God declared Jesus his Son.",
            },
            {
              kind: "convention",
              title: "Temptation",
              statement:
                "Forty days in wilderness; Jesus resisted by Scripture.",
            },
            {
              kind: "principle",
              title: "Kingdom of God",
              statement: "God's reign breaking into the world through Jesus.",
            },
            {
              kind: "principle",
              title: "Disciples",
              statement: "Called to follow and become 'fishers of men'.",
            },
          ],
          questions: [
            vq({
              key: "cre10-gal-1",
              difficulty: "foundation",
              prompt: "Who baptised Jesus in the Jordan River?",
              answer: mcq(
                ["Peter", "John the Baptist", "The apostles", "Herod"],
                1,
              ),
              finalAnswer: "John the Baptist",
              steps: [
                s("John the Baptist baptised Jesus", "Recall the event.", "B1"),
              ],
            }),
            vq({
              key: "cre10-gal-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Event", "Significance"],
                [
                  [
                    "Baptism by John",
                    "Spirit descends; God declares Jesus his Son",
                  ],
                  ["?", "Jesus resists Satan's temptations"],
                  ["Calling disciples", "Fishermen called to follow"],
                ],
              ),
              answer: mcq(
                [
                  "Baptism",
                  "Temptation in the wilderness",
                  "Sermon on the Mount",
                  "Transfiguration",
                ],
                1,
              ),
              finalAnswer: "Temptation in the wilderness",
              steps: [
                s(
                  "The wilderness temptation followed baptism",
                  "Recall the sequence.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gal-3",
              difficulty: "standard",
              prompt:
                "What three things happened at Jesus' baptism, and what did each signify?",
              answer: text(
                "the heavens opened (God's presence); the Holy Spirit descended like a dove (anointing for ministry); God's voice declared 'This is my beloved Son' (confirming his divine identity)",
                "heavens opened, Spirit descended, voice declared Son",
              ),
              finalAnswer:
                "Heavens opened, Spirit descended, God's voice declared Jesus his Son",
              steps: [
                s("List the three events", "Heavens, Spirit, voice.", "B1"),
                s(
                  "Explain their meaning",
                  "Anointing and divine confirmation.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gal-4",
              difficulty: "standard",
              prompt:
                "How did Jesus resist the temptations in the wilderness, and why is this significant?",
              answer: text(
                "he resisted by quoting Scripture each time; this is significant because he remained perfectly obedient to God where Israel had failed in the wilderness, showing his qualification as the true Israel and Son of God",
                "resisted by quoting Scripture; remained obedient where Israel failed",
              ),
              finalAnswer:
                "Jesus resisted by quoting Scripture, remaining obedient where Israel had failed",
              steps: [
                s("Describe the resistance", "Quoted Scripture.", "B1"),
                s(
                  "State the significance",
                  "Obedient where Israel failed.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gal-5",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of Jesus' proclamation that 'the kingdom of God is at hand' in his Galilean ministry.",
              answer: text(
                "it announced that God's reign was breaking into the world through Jesus' person and ministry; it called people to repentance and faith; and it redefined God's kingdom as present reality, not just future hope — demonstrated by Jesus' healings and teaching",
                "announced God's reign breaking in through Jesus; called for repentance; present reality",
              ),
              finalAnswer:
                "It announced God's reign breaking into the world through Jesus, calling for repentance and faith",
              steps: [
                s(
                  "Explain the announcement",
                  "God's reign at hand through Jesus.",
                  "M1",
                ),
                s(
                  "Explain the call and reality",
                  "Repentance; kingdom as present reality.",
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
