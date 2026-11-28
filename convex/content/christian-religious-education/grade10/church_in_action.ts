import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Christian Religious Education, Strand 3: Church in
 * Action. Sub-strands: The Holy Spirit; The Gifts of the Holy Spirit;
 * The Holy Trinity. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const spiritTable = table(
  ["Aspect", "Description"],
  [
    ["Person", "The Holy Spirit is the third person of the Trinity, fully God"],
    ["Symbol", "Represented by wind, fire and a dove"],
    ["Role in creation", "The Spirit hovered over the waters at creation"],
    [
      "Role in Jesus' life",
      "Conceived Jesus, anointed his ministry, raised him from death",
    ],
    [
      "Role in believers",
      "Indwells, guides, comforts, empowers and produces fruit",
    ],
    [
      "Baptism",
      "Believers are baptised in the name of Father, Son and Holy Spirit",
    ],
  ],
  "The Holy Spirit",
);

const giftsTable = table(
  ["Category", "Examples"],
  [
    ["Speaking gifts", "Tongues, interpretation, prophecy"],
    ["Serving gifts", "Helps, administration, mercy, giving"],
    ["Teaching gifts", "Teaching, wisdom, knowledge, discernment"],
    ["Miracle gifts", "Faith, healing, miracles"],
    ["Leadership gifts", "Pastoring, leadership, evangelism"],
  ],
  "Gifts of the Holy Spirit",
);

const trinityFlow = flow(
  "The Holy Trinity",
  [
    ["One God", "Christians believe in one God — not three gods."],
    [
      "Three persons",
      "Father, Son and Holy Spirit — distinct persons in one being.",
    ],
    [
      "Equal in nature",
      "All three are fully God, sharing the same divine nature.",
    ],
    [
      "Different roles",
      "Father plans, Son redeems, Spirit applies and empowers.",
    ],
  ],
  {
    caption:
      "The Trinity is one God in three persons — a mystery of Christian faith.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Church in Action                                             */
/* ------------------------------------------------------------------ */

export const churchInAction: StrandSeed = {
  slug: "church-in-action",
  title: "Church in Action",
  subStrands: [
    {
      slug: "the-holy-spirit",
      title: "The Holy Spirit",
      description:
        "Understand who the Holy Spirit is, the symbols used for him, and his work in creation, Jesus and believers.",
      concepts: [
        makeConcept({
          slug: "the-person-and-work-of-the-holy-spirit",
          title: "The person and work of the Holy Spirit",
          summary:
            "Describe the Holy Spirit's person, symbols, and roles in creation, Jesus' life and believers' lives.",
          lesson: {
            objectives: [
              "Explain who the Holy Spirit is",
              "Identify the symbols of the Holy Spirit",
              "Describe the Spirit's work in creation, Jesus and believers",
            ],
            explanation: [
              "The Holy Spirit is the third person of the Trinity — fully God, not merely a force or influence. Christians believe he is a person who can be grieved, lied to and blasphemed, and who speaks, teaches and guides. He is sometimes called the Comforter, Advocate or Helper.",
              "The Holy Spirit is symbolised by wind (invisible yet powerful, blowing where it wills), fire (purifying and empowering) and a dove (representing peace and the Spirit's descent at Jesus' baptism). Water is also associated with him through baptism. These symbols point to his nature: powerful, purifying, gentle and life-giving.",
              "The Spirit's work spans history. At creation, 'the Spirit of God hovered over the waters.' He inspired the prophets and authors of Scripture. In Jesus' life, he conceived Jesus in Mary, anointed Jesus' ministry at baptism, empowered his miracles, and raised Jesus from the dead. After Pentecost, he came upon the church in power.",
              "For believers today, the Spirit indwells every Christian, guiding them into truth, convicting of sin, producing spiritual fruit (love, joy, peace, patience and more), empowering them for service, and giving spiritual gifts. The Spirit also builds the church — uniting believers and enabling worship and mission. Christians are called to be filled with and led by the Spirit.",
            ],
            keyFacts: [
              {
                title: "Person",
                statement:
                  "Third person of the Trinity, fully God — not just a force.",
              },
              { title: "Symbols", statement: "Wind, fire, dove, water." },
              {
                title: "Work",
                statement: "Creation, Scripture, Jesus' life, believers today.",
              },
              {
                title: "Fruit",
                statement:
                  "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
              },
            ],
            workedExample: {
              problem:
                "Why is the Holy Spirit called a 'person' rather than just an influence or power?",
              steps: [
                "He can be grieved, lied to and blasphemed — things only a person can be.",
                "He speaks, teaches and guides — personal actions, not impersonal forces.",
              ],
              answer:
                "Because he has personal attributes — can be grieved, speaks, teaches and guides — showing he is a person.",
            },
            commonMistakes: [
              "Thinking the Holy Spirit is just an influence or power, not a person",
              "Confusing the Spirit's work in the Old Testament (inspiring prophets) with the New Testament (indwelling believers)",
              "Forgetting that the Spirit is fully God, equal with Father and Son",
              "Thinking spiritual gifts are earned — they are given by the Spirit",
            ],
            realLifeLink:
              "At Pentecost, described in Acts 2, the Holy Spirit came upon the disciples as wind and fire — the same symbols used today — and they began speaking in languages, launching the Christian mission.",
            diagrams: [spiritTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Holy Spirit",
              statement: "Third person of the Trinity, fully God.",
            },
            {
              kind: "property",
              title: "Symbols",
              statement: "Wind, fire, dove, water.",
            },
            {
              kind: "principle",
              title: "Indwelling",
              statement:
                "The Spirit lives in every believer, guiding and empowering.",
            },
            {
              kind: "property",
              title: "Fruit",
              statement:
                "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
            },
          ],
          questions: [
            vq({
              key: "cre10-sp-1",
              difficulty: "foundation",
              prompt:
                "Which of the following is NOT a symbol of the Holy Spirit?",
              answer: mcq(["Wind", "Fire", "Dove", "Lion"], 3),
              finalAnswer: "Lion",
              steps: [
                s(
                  "Wind, fire and dove are symbols; lion is not",
                  "Recall the symbols.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-sp-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Role", "Description"],
                [
                  ["In creation", "Hovered over the waters"],
                  ["?", "Indwells, guides, comforts believers"],
                  [
                    "In Jesus' life",
                    "Conceived him, anointed ministry, raised him",
                  ],
                ],
              ),
              answer: mcq(
                [
                  "In the Old Testament only",
                  "In believers' lives",
                  "In the Trinity only",
                  "In creation only",
                ],
                1,
              ),
              finalAnswer: "In believers' lives",
              steps: [
                s(
                  "The Spirit indwells believers today",
                  "Recall the roles.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-sp-3",
              difficulty: "standard",
              prompt:
                "Explain why the Holy Spirit is described as a 'person' rather than an impersonal force.",
              answer: text(
                "he can be grieved, lied to and blasphemed; he speaks, teaches and guides — personal attributes that an impersonal force could not have",
                "can be grieved/spoken to; speaks and guides — personal attributes",
              ),
              finalAnswer:
                "The Spirit is a person because he can be grieved, speaks, teaches and guides",
              steps: [
                s(
                  "Give evidence of personhood",
                  "Grieved, lied to, speaks.",
                  "M1",
                ),
                s(
                  "Contrast with impersonal force",
                  "Forces don't speak or feel.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "cre10-sp-4",
              difficulty: "standard",
              prompt:
                "Name three roles of the Holy Spirit in believers' lives today.",
              answer: text(
                "indwells believers; guides them into truth and convicts of sin; produces spiritual fruit; empowers them for service and gives spiritual gifts",
                "indwelling, guiding, fruit, empowering/gifts",
              ),
              finalAnswer:
                "Three roles, e.g. indwelling, guiding into truth, producing fruit",
              steps: [
                s(
                  "List three correct roles",
                  "Indwell, guide, fruit/gifts.",
                  "B1",
                ),
                s(
                  "State that all are Spirit's work",
                  "Roles are from the Spirit.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-sp-5",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the Holy Spirit in the life of the church.",
              answer: text(
                "the Spirit unites believers into one body, empowers worship and mission, distributes spiritual gifts for service, produces Christlike character, and guided the early church at Pentecost — he is the church's life and power",
                "unites, empowers worship/mission, distributes gifts, produces character",
              ),
              finalAnswer:
                "The Spirit unites, empowers and gifts the church, making it the body of Christ",
              steps: [
                s(
                  "Explain the Spirit's church role",
                  "Unites, empowers, gifts.",
                  "M1",
                ),
                s("Connect to mission", "Pentecost, spread of gospel.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "gifts-of-the-holy-spirit",
      title: "The Gifts of the Holy Spirit",
      description:
        "Study the spiritual gifts, their categories, purpose and proper use in the church.",
      concepts: [
        makeConcept({
          slug: "gifts-of-the-holy-spirit",
          title: "The gifts of the Holy Spirit",
          summary:
            "Describe the spiritual gifts, their categories, their purpose and how they should be used.",
          lesson: {
            objectives: [
              "Define spiritual gifts and their source",
              "Categorise the main gifts",
              "Explain the purpose and proper use of gifts",
            ],
            explanation: [
              "Spiritual gifts are abilities given by the Holy Spirit to believers for the benefit of the church and the world. They are not earned or self-made — Paul writes that there are different kinds of gifts but the same Spirit distributes them to each person as he determines. Every believer has at least one gift, though not all have the same gifts.",
              "The gifts are often grouped into categories. Speaking gifts include prophecy, tongues and interpretation. Serving gifts include helps, administration, mercy, giving and hospitality. Teaching gifts include teaching, wisdom, knowledge and discernment of spirits. Miraculous gifts include faith, healing and miracles. Leadership gifts include pastoring, leadership and evangelism.",
              "The purpose of gifts is not personal glory but building up the church and serving others. Paul compares the church to a body: just as an eye and a hand have different functions but work together, believers have different gifts that complement each other. No gift is superior — all are needed for the body to function fully.",
              "Gifts must be used properly: in love, for the common good, and in order. Abuse occurs when gifts are used for self-promotion, when they are practised without love, or when some gifts are elevated above others. The goal is not to show off spiritual power but to serve others and build up the church. Believers are called to discover, develop and use their gifts faithfully.",
            ],
            keyFacts: [
              {
                title: "Source",
                statement:
                  "Given by the Holy Spirit to each believer as he determines.",
              },
              {
                title: "Categories",
                statement:
                  "Speaking, serving, teaching, miraculous, leadership.",
              },
              {
                title: "Purpose",
                statement:
                  "Build up the church and serve others, not self-glory.",
              },
              {
                title: "Body metaphor",
                statement:
                  "Different gifts like different body parts work together.",
              },
            ],
            workedExample: {
              problem:
                "A believer discovers they have the gift of teaching. According to Paul, what is the proper purpose of this gift?",
              steps: [
                "Gifts are for building up the church, not personal glory.",
                "The gift should be used in love to help others understand and grow in faith.",
              ],
              answer: "To build up the church by teaching others in love.",
            },
            commonMistakes: [
              "Thinking gifts are earned or self-made — they are given by the Spirit",
              "Believing some gifts are superior — all are needed for the body",
              "Using gifts for self-promotion rather than serving others",
              "Thinking only 'super Christians' have gifts — every believer has at least one",
            ],
            realLifeLink:
              "In Kenyan churches, believers serve in different ways — some teach, some organise, some care for the sick, some give generously — each gift contributing to the church's life and mission.",
            diagrams: [giftsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Spiritual gifts",
              statement:
                "Abilities given by the Holy Spirit for the church's benefit.",
            },
            {
              kind: "principle",
              title: "Source",
              statement: "Given by the Spirit as he determines, not earned.",
            },
            {
              kind: "principle",
              title: "Purpose",
              statement: "Build up the church and serve others.",
            },
            {
              kind: "property",
              title: "Categories",
              statement: "Speaking, serving, teaching, miraculous, leadership.",
            },
          ],
          questions: [
            vq({
              key: "cre10-gift-1",
              difficulty: "foundation",
              prompt: "Who distributes spiritual gifts to believers?",
              answer: mcq(
                [
                  "Believers themselves",
                  "The Holy Spirit",
                  "The pastor only",
                  "The church",
                ],
                1,
              ),
              finalAnswer: "The Holy Spirit",
              steps: [
                s(
                  "The Holy Spirit distributes gifts",
                  "Recall the source.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gift-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Category", "Example gift"],
                [
                  ["Speaking", "Tongues, prophecy"],
                  ["?", "Helps, administration, mercy"],
                  ["Teaching", "Teaching, wisdom"],
                ],
              ),
              answer: mcq(
                ["Miraculous", "Serving", "Leadership", "Speaking"],
                1,
              ),
              finalAnswer: "Serving",
              steps: [
                s(
                  "Helps/administration/mercy are serving gifts",
                  "Classify the gifts.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gift-3",
              difficulty: "standard",
              prompt:
                "Explain the 'body of Christ' metaphor for spiritual gifts.",
              answer: text(
                "just as a body has different parts (eye, hand, foot) with different functions working together, the church has believers with different gifts that complement each other; no part is unimportant and all are needed",
                "different gifts like body parts work together; all needed",
              ),
              finalAnswer:
                "Different gifts like body parts work together — all are needed for the church to function",
              steps: [
                s(
                  "Explain the metaphor",
                  "Body parts with different functions.",
                  "M1",
                ),
                s(
                  "Apply to gifts",
                  "Different gifts complement each other.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "cre10-gift-4",
              difficulty: "standard",
              prompt:
                "What is the proper purpose of spiritual gifts according to Paul?",
              answer: text(
                "to build up the church and serve others in love; not for personal glory or self-promotion",
                "build up church, serve others in love, not self-glory",
              ),
              finalAnswer: "To build up the church and serve others in love",
              steps: [
                s("State the purpose", "Build up church, serve others.", "B1"),
                s("State what it is not", "Not self-glory.", "B1"),
              ],
            }),
            vq({
              key: "cre10-gift-5",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that 'not all spiritual gifts are equal.'",
              answer: text(
                "in one sense all gifts are equal in value because all are given by the same Spirit for the body's benefit; however they differ in function, and some may be more visible — but Paul warns against elevating some gifts above others, for love is the greatest",
                "all equally valuable from the Spirit but differ in function; love is greatest",
              ),
              finalAnswer:
                "All gifts are equally valuable from the Spirit but differ in function; love is greatest",
              steps: [
                s("Explain equal value", "Same Spirit, same purpose.", "M1"),
                s(
                  "Explain differences and warning",
                  "Different functions; don't elevate; love greatest.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "the-holy-trinity",
      title: "The Holy Trinity",
      description:
        "Understand the doctrine of the Trinity — one God in three persons: Father, Son and Holy Spirit.",
      concepts: [
        makeConcept({
          slug: "the-holy-trinity",
          title: "The Holy Trinity",
          summary:
            "Explain the doctrine of the Trinity — one God in three persons — and the distinct roles of Father, Son and Spirit.",
          lesson: {
            objectives: [
              "State the doctrine of the Trinity",
              "Explain the distinct persons and roles",
              "Describe the Trinity's work in creation, redemption and sanctification",
            ],
            explanation: [
              "The Trinity is Christianity's central doctrine: Christians believe in one God who exists as three persons — the Father, the Son (Jesus Christ) and the Holy Spirit. This is not three gods (tritheism) nor one person wearing three masks (modalism). It is one divine being in three distinct persons, equal in nature, power and glory.",
              "The Father is the first person — the Creator and sovereign ruler of the universe. He is the source of all things, the one to whom prayer is ultimately directed. The Son is the second person — Jesus Christ, fully God and fully man, who came to redeem humanity through his life, death and resurrection. The Holy Spirit is the third person — who proceeds from the Father (and the Son), indwells believers and empowers the church.",
              "The three persons have distinct but complementary roles. In creation, the Father planned, the Son created (through whom all things were made), and the Spirit gave life. In redemption, the Father sent the Son, the Son died for sins, and the Spirit applies salvation to believers. In sanctification, the Spirit works in believers to make them more like Christ, while the Son intercedes for them and the Father adopts them as children.",
              "The Trinity is a mystery — finite human minds cannot fully grasp how one being can be three persons. But Christians affirm it because Scripture reveals it: the Father sends the Son, the Son prays to the Father, the Spirit proceeds from the Father, and all three are worshipped as God. This doctrine shapes Christian worship, prayer and understanding of God's nature — one God who is inherently relational, love itself.",
            ],
            keyFacts: [
              {
                title: "One God",
                statement: "Not three gods — one divine being.",
              },
              {
                title: "Three persons",
                statement: "Father, Son and Holy Spirit — distinct persons.",
              },
              {
                title: "Roles",
                statement:
                  "Father plans, Son redeems, Spirit applies and empowers.",
              },
              {
                title: "Mystery",
                statement:
                  "Cannot be fully understood but is affirmed from Scripture.",
              },
            ],
            workedExample: {
              problem:
                "How is the Trinity different from three separate gods and from one God who changes roles?",
              steps: [
                "Three separate gods = tritheism, rejected by Christians.",
                "One God changing roles = modalism, also rejected.",
                "Trinity = one being, three simultaneous distinct persons.",
              ],
              answer:
                "The Trinity is one God existing as three distinct persons at once — not three gods nor one person in different modes.",
            },
            commonMistakes: [
              "Thinking the Trinity means three gods — it is one God in three persons",
              "Confusing modalism (one person, three modes) with the Trinity (three persons)",
              "Thinking the Son or Spirit is less divine — all three are fully God",
              "Believing the Trinity can be fully understood — it is a revealed mystery",
            ],
            realLifeLink:
              "Kenyan Christians worship the Trinity every Sunday — prayers often address 'Father, Son and Holy Spirit' together, reflecting the doctrine's centrality to worship and daily faith.",
            diagrams: [trinityFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Trinity",
              statement:
                "One God in three persons: Father, Son and Holy Spirit.",
            },
            {
              kind: "property",
              title: "Father",
              statement: "Creator and sovereign ruler; source of all things.",
            },
            {
              kind: "property",
              title: "Son",
              statement: "Jesus Christ, fully God and man, redeemer.",
            },
            {
              kind: "property",
              title: "Holy Spirit",
              statement:
                "Indwells and empowers believers; proceeds from the Father.",
            },
          ],
          questions: [
            vq({
              key: "cre10-tri-1",
              difficulty: "foundation",
              prompt: "How many persons are in the Trinity?",
              answer: mcq(["One", "Two", "Three", "Four"], 2),
              finalAnswer: "Three",
              steps: [
                s(
                  "Father, Son and Holy Spirit = three persons",
                  "Recall the doctrine.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-tri-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing concept?",
              diagram: flow("The Holy Trinity", [
                ["One God", "Not three gods."],
                ["?", "Father, Son and Holy Spirit."],
                [
                  "Distinct roles",
                  "Father plans, Son redeems, Spirit empowers.",
                ],
              ]),
              answer: mcq(
                ["Three gods", "Three persons", "One person", "Two persons"],
                1,
              ),
              finalAnswer: "Three persons",
              steps: [
                s("One God in three persons", "Recall the doctrine.", "B1"),
              ],
            }),
            vq({
              key: "cre10-tri-3",
              difficulty: "standard",
              prompt:
                "Name the three persons of the Trinity and one role of each.",
              answer: text(
                "Father — Creator and ruler; Son — Jesus Christ, redeemer; Holy Spirit — indwells and empowers believers",
                "father creator, son redeemer, spirit indwells/empowers",
              ),
              finalAnswer:
                "Father (Creator), Son (redeemer), Holy Spirit (indwells/empowers)",
              steps: [
                s("Name all three persons", "Father, Son, Spirit.", "B1"),
                s("Give one role each", "Creator/redeemer/indwelling.", "B1"),
              ],
            }),
            vq({
              key: "cre10-tri-4",
              difficulty: "standard",
              prompt:
                "Explain how the Trinity is different from three separate gods.",
              answer: text(
                "the Trinity is one God existing as three persons, not three independent gods; the three persons share one divine nature, essence and will, while tritheism would mean three separate beings",
                "one God in three persons, not three separate gods; shared nature",
              ),
              finalAnswer:
                "The Trinity is one God in three persons sharing one nature, not three separate gods",
              steps: [
                s("State the difference", "One being vs three beings.", "M1"),
                s("Explain shared nature", "Same essence, will, glory.", "A1"),
              ],
            }),
            vq({
              key: "cre10-tri-5",
              difficulty: "advanced",
              prompt:
                "Discuss why Christians describe the Trinity as a 'mystery' and why they still affirm it.",
              answer: text(
                "the Trinity cannot be fully grasped by human reason — one being cannot be fully understood as three persons; but Christians affirm it because Scripture reveals it: the Father sends the Son, the Son prays to the Father, the Spirit proceeds — and all three are worshipped as God",
                "cannot be fully understood but affirmed from Scripture's revelation",
              ),
              finalAnswer:
                "It's a mystery beyond full human understanding, but affirmed because Scripture reveals it",
              steps: [
                s("Explain why it's a mystery", "Beyond human reason.", "M1"),
                s(
                  "Explain why affirmed",
                  "Scripture reveals it; worshipped as God.",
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
