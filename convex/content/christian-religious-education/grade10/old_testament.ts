import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Christian Religious Education, Strand 1: The Old Testament.
 * Sub-strands: The Holy Bible; Methods of Studying the Bible; The Exodus. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const bibleTable = table(
  ["Section", "Books", "Main content"],
  [
    [
      "Old Testament",
      "39 books",
      "Creation to the prophets; law, history, poetry and prophecy",
    ],
    [
      "New Testament",
      "27 books",
      "Gospels, Acts, epistles and Revelation; the life and teachings of Jesus",
    ],
    [
      "Pentateuch",
      "First 5 books of the OT",
      "Genesis to Deuteronomy; origins and the law",
    ],
    [
      "Gospels",
      "Matthew, Mark, Luke, John",
      "The life, death and resurrection of Jesus Christ",
    ],
    [
      "Epistles",
      "Letters in the NT",
      "Teaching and guidance for early churches",
    ],
  ],
  "The structure of the Holy Bible",
);

const studyMethodFlow = flow(
  "The inductive method of studying the Bible",
  [
    [
      "Observation",
      "Read carefully and ask: what does the text say? Who, what, when, where?",
    ],
    [
      "Interpretation",
      "Ask: what did it mean to the original audience? What is the main point?",
    ],
    ["Application", "Ask: what does it mean for me and my community today?"],
  ],
  {
    caption:
      "Good Bible study moves from what the text says, to what it meant, to how it applies.",
  },
);

const exodusFlow = flow(
  "The Exodus story",
  [
    [
      "Slavery in Egypt",
      "The Israelites were enslaved and their male babies killed.",
    ],
    ["Moses called", "God called Moses to lead the people out of Egypt."],
    [
      "Ten plagues",
      "God sent plagues to force Pharaoh to release the Israelites.",
    ],
    [
      "Passover",
      "The angel of death 'passed over' homes marked with lamb's blood.",
    ],
    [
      "Red Sea crossing",
      "God parted the Red Sea so the Israelites crossed on dry land.",
    ],
    [
      "Sinai covenant",
      "At Mount Sinai God gave the Ten Commandments and the law.",
    ],
  ],
  {
    caption: "The Exodus is the defining story of God's deliverance of Israel.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: The Old Testament                                            */
/* ------------------------------------------------------------------ */

export const oldTestament: StrandSeed = {
  slug: "the-old-testament",
  title: "The Old Testament",
  subStrands: [
    {
      slug: "the-holy-bible",
      title: "The Holy Bible",
      description:
        "Understand the structure, authorship and authority of the Holy Bible.",
      concepts: [
        makeConcept({
          slug: "structure-and-authority-of-the-bible",
          title: "The structure and authority of the Bible",
          summary:
            "Describe the Bible's books, testaments and genres, and explain its divine inspiration and authority.",
          lesson: {
            objectives: [
              "Describe the structure of the Old and New Testaments",
              "Identify the main genres of Bible literature",
              "Explain the inspiration and authority of Scripture",
            ],
            explanation: [
              "The Holy Bible is the inspired Word of God, written by human authors under the guidance of the Holy Spirit over many centuries. Christians believe it is the supreme authority for faith and life. It is divided into two testaments: the Old Testament, with 39 books covering creation, Israel's history, law, poetry and prophecy, and the New Testament, with 27 books covering the life of Jesus, the early church and letters of teaching.",
              "The Old Testament opens with the Pentateuch — Genesis, Exodus, Leviticus, Numbers and Deuteronomy — which tells of origins, the Exodus and God's law given at Sinai. The historical books continue Israel's story; the poetic books include Psalms and Proverbs; and the prophetic books such as Isaiah and Amos call the people back to God.",
              "The New Testament opens with the four Gospels — Matthew, Mark, Luke and John — which present the life, teachings, death and resurrection of Jesus Christ. The book of Acts records the early church; the epistles are letters by apostles like Paul to churches; and Revelation closes with a vision of God's ultimate victory.",
              "The Bible contains different genres — history, law, poetry, prophecy, parables, letters and apocalyptic writing. Each genre must be read appropriately: a proverb is general wisdom, not a promise; a historical narrative teaches through events. Believers read the Bible prayerfully, seeking to understand it and apply it to daily life.",
            ],
            keyFacts: [
              {
                title: "Bible",
                statement:
                  "66 books: 39 in the Old Testament, 27 in the New Testament.",
              },
              {
                title: "Pentateuch",
                statement: "Genesis to Deuteronomy — the first five books.",
              },
              {
                title: "Gospels",
                statement: "Matthew, Mark, Luke and John — the life of Jesus.",
              },
              {
                title: "Genres",
                statement:
                  "History, law, poetry, prophecy, parables, epistles, apocalyptic.",
              },
            ],
            workedExample: {
              problem:
                "A student opens the Bible and finds the books Genesis, Exodus, Leviticus, Numbers and Deuteronomy together. What is this collection called?",
              steps: [
                "These are the first five books of the Old Testament.",
                "This collection is called the Pentateuch (or Torah).",
              ],
              answer: "The Pentateuch",
            },
            commonMistakes: [
              "Saying the Bible has only one testament — it has two",
              "Confusing the number of books — 39 Old Testament, 27 New Testament",
              "Reading every passage as literal history — genres like poetry and prophecy need different reading",
              "Thinking the Bible is just a human book — Christians believe it is God's inspired Word",
            ],
            realLifeLink:
              "Many Kenyan Christians begin the day with Bible reading and devotion, and churches across the country use the same Bible — one book that unites believers of different denominations.",
            diagrams: [bibleTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Testaments",
              statement: "Old Testament: 39 books; New Testament: 27 books.",
            },
            {
              kind: "definition",
              title: "Pentateuch",
              statement: "The first five books of the Old Testament.",
            },
            {
              kind: "definition",
              title: "Gospels",
              statement:
                "Matthew, Mark, Luke and John — accounts of Jesus' life.",
            },
            {
              kind: "principle",
              title: "Inspiration",
              statement:
                "The Bible is believed to be God's Word written through human authors by the Holy Spirit.",
            },
          ],
          questions: [
            vq({
              key: "cre10-bib-1",
              difficulty: "foundation",
              prompt: "How many books are in the complete Bible?",
              answer: mcq(["39", "27", "66", "12"], 2),
              finalAnswer: "66",
              steps: [
                s(
                  "39 Old Testament + 27 New Testament = 66",
                  "Count the books.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-bib-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Collection", "Books"],
                [
                  ["Old Testament", "39 books"],
                  ["New Testament", "?"],
                  ["Gospels", "Matthew, Mark, Luke, John"],
                ],
              ),
              answer: mcq(["39 books", "27 books", "66 books", "5 books"], 1),
              finalAnswer: "27 books",
              steps: [
                s(
                  "The New Testament has 27 books",
                  "Recall the structure.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-bib-3",
              difficulty: "standard",
              prompt: "Name the five books of the Pentateuch.",
              answer: text(
                "Genesis, Exodus, Leviticus, Numbers and Deuteronomy",
                "genesis exodus leviticus numbers deuteronomy",
              ),
              finalAnswer:
                "Genesis, Exodus, Leviticus, Numbers and Deuteronomy",
              steps: [
                s(
                  "List the five books correctly",
                  "Recall the Pentateuch.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-bib-4",
              difficulty: "standard",
              prompt:
                "Explain why different genres of Bible literature should be read differently, using one example.",
              answer: text(
                "each genre communicates differently — e.g. a proverb gives general wisdom rather than a guaranteed promise, while a historical narrative teaches through events; reading them the same way leads to misunderstanding",
                "genres communicate differently; e.g. proverbs are wisdom, not promises",
              ),
              finalAnswer:
                "Genres must be read appropriately — e.g. proverbs give general wisdom, not guaranteed promises",
              steps: [
                s(
                  "Explain the genre principle",
                  "Different forms, different reading.",
                  "M1",
                ),
                s(
                  "Give a correct example",
                  "Proverb vs history or similar.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "cre10-bib-5",
              difficulty: "advanced",
              prompt:
                "Discuss the meaning of biblical inspiration and why it matters for Christian belief and practice.",
              answer: text(
                "inspiration means God worked through human authors by the Holy Spirit so that Scripture is God's authoritative Word; it matters because it grounds Christian faith, teaching and moral decisions in God's revelation rather than human opinion",
                "the Bible is God's Word through human authors; it is the authority for faith and life",
              ),
              finalAnswer:
                "Inspiration means Scripture is God's Word given through human authors — the authority for Christian faith and practice",
              steps: [
                s(
                  "Define inspiration correctly",
                  "God speaking through human authors.",
                  "M1",
                ),
                s(
                  "Explain its significance",
                  "Authority for faith and practice.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "methods-of-studying-the-bible",
      title: "Methods of Studying the Bible",
      description:
        "Learn to study the Bible using sound methods: context, observation, interpretation and application.",
      concepts: [
        makeConcept({
          slug: "methods-of-studying-the-bible",
          title: "Methods of studying the Bible",
          summary:
            "Apply the inductive method — observation, interpretation and application — and the importance of context.",
          lesson: {
            objectives: [
              "Describe good and poor approaches to Bible study",
              "Apply the inductive method: observation, interpretation, application",
              "Explain why context matters in interpretation",
            ],
            explanation: [
              "Studying the Bible well requires more than reading — it requires method. Eisegesis means reading one's own ideas into the text; exegesis means drawing the meaning out of the text. Good Bible study is exegesis: it seeks what the author intended for the original audience before applying it today.",
              "The inductive method has three steps. Observation asks what the text says — who, what, when, where, repeated words and structure. Interpretation asks what it meant to the original audience — the historical, literary and grammatical context. Application asks what it means for us now — how the truth should shape belief and behaviour.",
              "Context is essential for interpretation. Historical context asks what was happening when it was written — e.g. Amos prophesied during a time of social injustice. Literary context means reading a passage within its book and the whole Bible, not in isolation. Grammatical context means checking the words and sentences. Ignoring context leads to errors — for example, reading a proverb as a promise.",
              "Other helpful practices include praying before reading (the Holy Spirit illuminates understanding), comparing translations, and discussing with other believers. Students should avoid proof-texting — quoting verses without their context — and avoid adding traditions or opinions as if they were Scripture.",
            ],
            keyFacts: [
              {
                title: "Exegesis",
                statement: "Drawing the meaning out of the text.",
              },
              {
                title: "Eisegesis",
                statement:
                  "Reading one's own ideas into the text — to be avoided.",
              },
              {
                title: "Inductive method",
                statement: "Observation → interpretation → application.",
              },
              {
                title: "Context",
                statement:
                  "Historical, literary and grammatical background needed for correct meaning.",
              },
            ],
            workedExample: {
              problem:
                "A student reads 'I can do all things through Christ who strengthens me' and concludes he can pass any exam without studying. What is wrong with this approach?",
              steps: [
                "The verse is quoted without its context — it is proof-texting.",
                "In Philippians 4, Paul writes about contentment in plenty and hunger, not academic shortcuts.",
                "The verse is about Christ's strength in all circumstances, not about avoiding effort.",
              ],
              answer:
                "The verse is taken out of context; it is about finding strength in Christ in all circumstances, not about succeeding without effort.",
            },
            commonMistakes: [
              "Proof-texting — quoting verses without reading their context",
              "Eisegesis — making the text say what one wants it to say",
              "Skipping interpretation and jumping straight to application",
              "Studying without prayer — the Holy Spirit aids understanding",
            ],
            realLifeLink:
              "When a sermon or Bible study quotes a verse, good listeners ask 'what is the context?' — that single habit protects against misusing Scripture.",
            diagrams: [studyMethodFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Exegesis",
              statement: "Drawing meaning out of the text.",
            },
            {
              kind: "definition",
              title: "Eisegesis",
              statement: "Reading personal ideas into the text.",
            },
            {
              kind: "principle",
              title: "Inductive method",
              statement: "Observation → interpretation → application.",
            },
            {
              kind: "principle",
              title: "Context",
              statement:
                "Historical, literary and grammatical background needed for meaning.",
            },
          ],
          questions: [
            vq({
              key: "cre10-meth-1",
              difficulty: "foundation",
              prompt: "What is exegesis?",
              answer: mcq(
                [
                  "Reading one's own ideas into the text",
                  "Drawing the meaning out of the text",
                  "Memorising Bible verses",
                  "Translating the Bible",
                ],
                1,
              ),
              finalAnswer: "Drawing the meaning out of the text",
              steps: [
                s(
                  "Exegesis draws meaning from the text",
                  "Recall the term.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-meth-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing step?",
              diagram: flow("The inductive method", [
                ["Observation", "What does the text say?"],
                ["?", "What did it mean to the original audience?"],
                ["Application", "What does it mean for me today?"],
              ]),
              answer: mcq(
                [
                  "Observation",
                  "Interpretation",
                  "Application",
                  "Memorisation",
                ],
                1,
              ),
              finalAnswer: "Interpretation",
              steps: [
                s(
                  "The middle step is interpretation",
                  "Recall the method.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-meth-3",
              difficulty: "standard",
              prompt:
                "Explain what is meant by 'proof-texting' and why it is a poor method of Bible study.",
              answer: text(
                "proof-texting is quoting a verse without its context to support a pre-held idea; it is poor because verses may mean something different in context, leading to misunderstanding and misuse of Scripture",
                "quoting verses without context; leads to misunderstanding",
              ),
              finalAnswer:
                "Proof-texting is quoting verses without context, which leads to misunderstanding and misuse",
              steps: [
                s(
                  "Define proof-texting",
                  "Verse quoted without context.",
                  "M1",
                ),
                s("Explain why it is wrong", "Context changes meaning.", "A1"),
              ],
            }),
            vq({
              key: "cre10-meth-4",
              difficulty: "standard",
              prompt:
                "State three types of context that help in interpreting a Bible passage.",
              answer: text(
                "historical context, literary context and grammatical context",
                "historical literary grammatical",
              ),
              finalAnswer: "Historical, literary and grammatical context",
              steps: [s("List the three contexts", "Recall the types.", "B1")],
            }),
            vq({
              key: "cre10-meth-5",
              difficulty: "advanced",
              prompt:
                "A student says, 'I read the Bible my own way — that's all that matters.' Evaluate this statement using the principles of good Bible study.",
              answer: text(
                "the statement ignores exegesis and context; good Bible study seeks the author's intended meaning for the original audience through observation, interpretation and application; 'my own way' risks eisegesis and error, though personal application is the final step after interpretation",
                "personal reading must still follow exegesis and context; otherwise it becomes eisegesis",
              ),
              finalAnswer:
                "Reading 'my own way' without exegesis and context leads to eisegesis; good study interprets before applying",
              steps: [
                s("Identify the error", "Eisegesis vs exegesis.", "M1"),
                s(
                  "Give the correct approach",
                  "Observation-interpretation-application.",
                  "A1",
                ),
              ],
              notes: [
                "Credit answers that balance personal response with responsible interpretation.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "the-exodus",
      title: "The Exodus",
      description:
        "Study the story of Israel's deliverance from Egypt, the Passover, the Red Sea crossing and the Sinai covenant.",
      concepts: [
        makeConcept({
          slug: "the-exodus-deliverance-of-israel",
          title: "The Exodus: God's deliverance of Israel",
          summary:
            "Retell the Exodus story — slavery, Moses, plagues, Passover, Red Sea crossing and Sinai covenant — and its significance.",
          lesson: {
            objectives: [
              "Retell the main events of the Exodus in order",
              "Explain the meaning of the Passover and the Red Sea crossing",
              "State the significance of the Sinai covenant and Ten Commandments",
            ],
            explanation: [
              "The Exodus is the story of God rescuing the Israelites from slavery in Egypt — the defining event of the Old Testament. The Israelites had been enslaved for generations; their male babies were killed, and they laboured under harsh taskmasters. God heard their groaning and called Moses, a Hebrew raised in Pharaoh's palace, to lead them out.",
              "Moses confronted Pharaoh, demanding 'Let my people go.' When Pharaoh refused, God sent ten plagues — water turned to blood, frogs, gnats, flies, livestock disease, boils, hail, locusts, darkness and the death of the firstborn. The final plague killed every firstborn in Egypt, but God told the Israelites to sacrifice a lamb and mark their doors with its blood — the Passover — so the angel of death would 'pass over' their homes.",
              "After the Passover, Pharaoh released the Israelites. They fled toward the Red Sea, but Pharaoh changed his mind and pursued them with his army. God parted the Red Sea so the Israelites crossed on dry ground, then closed the waters over the pursuing Egyptians. The people were free — rescued by God's mighty power.",
              "At Mount Sinai, God made a covenant with Israel and gave them the Ten Commandments — the foundation of God's law. The Exodus became Israel's defining memory: at Passover each year, Jews and Christians remember God's deliverance. For Christians, it prefigures Christ, the Lamb whose sacrifice delivers from sin, and the crossing to freedom prefigures new life.",
            ],
            keyFacts: [
              {
                title: "Passover",
                statement:
                  "Israelites marked doors with lamb's blood; the angel of death 'passed over'.",
              },
              {
                title: "Plagues",
                statement:
                  "Ten plagues forced Pharaoh to release the Israelites.",
              },
              {
                title: "Red Sea",
                statement:
                  "God parted the sea; Israelites crossed, Egyptians were destroyed.",
              },
              {
                title: "Sinai covenant",
                statement: "God gave the Ten Commandments at Mount Sinai.",
              },
            ],
            workedExample: {
              problem:
                "Arrange these Exodus events in order: (a) crossing the Red Sea, (b) the Passover, (c) the ten plagues, (d) the covenant at Sinai.",
              steps: [
                "The plagues came first, then the Passover night.",
                "Then the Red Sea crossing, and finally the covenant at Sinai.",
              ],
              answer: "c, b, a, d",
            },
            commonMistakes: [
              "Confusing the Passover (marking doors with blood) with the Red Sea crossing",
              "Thinking Moses led the people because of his own power — God called and empowered him",
              "Forgetting that the Sinai covenant included the Ten Commandments",
              "Reading the story as only history — for Christians it points forward to Christ",
            ],
            realLifeLink:
              "Every year at Passover, Jewish families retell the Exodus at the Seder meal — 'in every generation we must see ourselves as if we came out of Egypt.' The story still shapes identity and remembrance.",
            diagrams: [exodusFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Ten plagues",
              statement: "God sent plagues to force Pharaoh to release Israel.",
            },
            {
              kind: "convention",
              title: "Passover",
              statement:
                "Lamb's blood on doors caused death to 'pass over' Israelite homes.",
            },
            {
              kind: "convention",
              title: "Sinai covenant",
              statement: "God gave Israel the Ten Commandments at Mount Sinai.",
            },
            {
              kind: "principle",
              title: "Deliverance",
              statement:
                "The Exodus is God's act of rescuing his people from slavery.",
            },
          ],
          questions: [
            vq({
              key: "cre10-exo-1",
              difficulty: "foundation",
              prompt: "Who did God call to lead the Israelites out of Egypt?",
              answer: mcq(["Abraham", "Moses", "David", "Aaron only"], 1),
              finalAnswer: "Moses",
              steps: [
                s(
                  "God called Moses to lead the Exodus",
                  "Recall the story.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-exo-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing step?",
              diagram: flow("The Exodus story", [
                ["Slavery in Egypt", "Israelites enslaved."],
                ["?", "God sent plagues; Passover; Red Sea crossing."],
                ["Sinai covenant", "God gave the Ten Commandments."],
              ]),
              answer: mcq(
                [
                  "Creation",
                  "Deliverance from Egypt",
                  "The exile",
                  "The conquest of Canaan",
                ],
                1,
              ),
              finalAnswer: "Deliverance from Egypt",
              steps: [
                s(
                  "The middle stage is deliverance from Egypt",
                  "Recall the story.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-exo-3",
              difficulty: "standard",
              prompt: "Explain what the Passover signified for the Israelites.",
              answer: text(
                "during the tenth plague, Israelites marked their doors with lamb's blood and the angel of death 'passed over' their homes; it saved them from death and became a lasting memorial of God's deliverance",
                "lamb's blood saved Israelite homes from the plague of death; a memorial of deliverance",
              ),
              finalAnswer:
                "The Passover saved Israelite homes from death and became a memorial of God's deliverance",
              steps: [
                s("Explain the sign", "Blood on doors.", "M1"),
                s("Explain its meaning", "Deliverance and memorial.", "A1"),
              ],
            }),
            vq({
              key: "cre10-exo-4",
              difficulty: "standard",
              prompt:
                "Describe what happened when the Israelites reached the Red Sea.",
              answer: text(
                "God parted the Red Sea so the Israelites crossed on dry ground; when the Egyptian army followed, the waters closed over them, destroying Pharaoh's army and securing Israel's freedom",
                "God parted the sea; Israelites crossed and the Egyptian army was destroyed",
              ),
              finalAnswer:
                "God parted the Red Sea; the Israelites crossed safely and the pursuing Egyptian army was destroyed",
              steps: [
                s("Describe the crossing", "Sea parted, dry ground.", "B1"),
                s(
                  "Describe the outcome",
                  "Egyptian army destroyed, freedom secured.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-exo-5",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the Sinai covenant for Israel and for Christians today.",
              answer: text(
                "at Sinai God made a covenant with Israel and gave the Ten Commandments, establishing God's law and Israel's identity as his people; for Christians it points forward to the new covenant in Christ, and the commandments still teach God's moral standards",
                "Sinai established God's law and Israel's covenant identity; for Christians it points to the new covenant in Christ",
              ),
              finalAnswer:
                "Sinai established God's law and Israel's covenant identity; for Christians it points to the new covenant in Christ",
              steps: [
                s(
                  "Explain the Old Testament significance",
                  "Law and covenant identity.",
                  "M1",
                ),
                s(
                  "Explain the Christian significance",
                  "Points to new covenant in Christ.",
                  "A1",
                ),
              ],
              notes: [
                "Credit answers connecting the commandments to Christian moral teaching.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
