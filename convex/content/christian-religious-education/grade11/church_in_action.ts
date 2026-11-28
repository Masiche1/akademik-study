import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 CRE, additional strand: Church in Action. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const missionaryTable = table(
  ["Missionary", "Region", "Contribution"],
  [
    [
      "Johann Ludwig Krapf",
      "Near Mombasa, 1844",
      "First Protestant missionary to Kenya",
    ],
    ["Johannes Rebmann", "Near Mombasa, 1846", "Discovered Mount Kenya"],
    ["Jacob Erhardt", "Near Mombasa, 1844", "First Catholic missionary"],
    ["Johann Thomas", "Interior, 1846", "First to reach Mt Kenya region"],
    ["Daudi Livingstone", "Central Africa", "Explored Lake Malawi/Nyasa"],
  ],
  "Early missionaries in East Africa",
);

const doctrineTable = table(
  ["Doctrine", "Teaching", "Scripture basis"],
  [
    ["Sin", "Transgression of God's law", "Romans 3:23 — all have sinned"],
    [
      "Salvation",
      "Deliverance from sin through Christ",
      "John 3:16; Ephesians 2:8",
    ],
    ["Repentance", "Turning from sin to God", "Acts 2:38; Luke 13:3"],
    [
      "Justification",
      "Declared righteous through faith",
      "Romans 5:1; Galatians 2:16",
    ],
  ],
  "Church doctrines on sin and salvation",
);

export const churchInAction11: StrandSeed = {
  slug: "church-in-action",
  title: "Church in Action",
  subStrands: [
    {
      slug: "early-church-missionaries-and-doctrines",
      title: "The Early Church, Missionaries and Doctrines",
      description:
        "Study the Acts of the Apostles, Christianity's spread in East Africa and core doctrines of sin and salvation.",
      concepts: [
        makeConcept({
          slug: "the-early-church-in-acts",
          title: "The early church in Acts",
          summary:
            "Describe the growth of the early church after Pentecost and the role of the Holy Spirit.",
          lesson: {
            objectives: [
              "Describe the events of Pentecost",
              "Explain how the early church grew",
              "Identify key figures in Acts",
            ],
            explanation: [
              "The book of Acts records the early church after Jesus' ascension. At Pentecost, the Holy Spirit came upon the disciples, enabling them to speak in different languages — 3,000 people were converted that day.",
              "The early church was characterised by fellowship, breaking of bread, prayer and sharing possessions. Peter and John healed a lame man; Stephen became the first martyr; Saul (Paul) was converted on the road to Damascus.",
              "The church spread from Jerusalem to Judea, Samaria and eventually to Rome — fulfilling Jesus' command to be witnesses 'to the ends of the earth'. Persecution actually spread the gospel further.",
              "The early church model — community, worship, service and bold witness — remains the pattern for churches today, including Kenyan churches.",
            ],
            keyFacts: [
              {
                title: "Pentecost",
                statement:
                  "Holy Spirit came; disciples spoke in tongues; 3,000 converted.",
              },
              {
                title: "Early church marks",
                statement: "Fellowship, prayer, sharing, bold witness.",
              },
              {
                title: "Stephen",
                statement: "First Christian martyr.",
              },
              {
                title: "Paul",
                statement:
                  "Converted on road to Damascus; spread gospel widely.",
              },
            ],
            workedExample: {
              problem:
                "Explain how persecution helped spread the gospel according to Acts.",
              steps: [
                "Persecution scattered believers from Jerusalem.",
                "Scattered believers preached in new regions.",
              ],
              answer:
                "Persecution scattered Christians who then preached the gospel in new regions, spreading it beyond Jerusalem",
            },
            commonMistakes: [
              "Thinking the church started with Constantine — it began at Pentecost",
              "Believing Acts only records miracles — it records community and mission",
              "Forgetting that Stephen was the first martyr, not Peter",
            ],
            realLifeLink:
              "Kenyan churches follow the Acts model — fellowship groups, prayer meetings and community service.",
            diagrams: [missionaryTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Pentecost",
              statement: "Outpouring of the Holy Spirit on the early church.",
            },
            {
              kind: "principle",
              title: "Witness",
              statement:
                "The church is called to testify to the ends of the earth.",
            },
            {
              kind: "definition",
              title: "Martyr",
              statement:
                "A person killed for their faith; Stephen was the first.",
            },
          ],
          questions: [
            vq({
              key: "cre11-church-1",
              difficulty: "foundation",
              prompt:
                "At Pentecost, what enabled the disciples to speak in different languages?",
              answer: mcq(
                [
                  "A miracle of healing",
                  "The coming of the Holy Spirit",
                  "Peter's sermon",
                  "A vision",
                ],
                1,
              ),
              finalAnswer: "The coming of the Holy Spirit",
              steps: [s("Recall event", "Holy Spirit at Pentecost.", "B1")],
            }),
            vq({
              key: "cre11-church-2",
              difficulty: "foundation",
              prompt: "Who was the first Christian martyr?",
              answer: mcq(["Peter", "John", "Stephen", "Paul"], 2),
              finalAnswer: "Stephen",
              steps: [s("Recall Acts", "Stephen stoned.", "B1")],
            }),
            vq({
              key: "cre11-church-3",
              difficulty: "standard",
              prompt:
                "Describe two characteristics of the early church in Acts.",
              answer: text(
                "fellowship and sharing possessions; prayer and bold witness to the gospel",
                "fellowship, sharing, prayer, witness",
              ),
              finalAnswer:
                "Fellowship, sharing possessions, prayer and bold gospel witness",
              steps: [
                s("Characteristic 1", "Fellowship/sharing.", "B1"),
                s("Characteristic 2", "Prayer/witness.", "B1"),
              ],
            }),
            vq({
              key: "cre11-church-4",
              difficulty: "standard",
              prompt:
                "Explain how Paul's conversion on the road to Damascus changed the early church.",
              answer: text(
                "Paul became a major apostle, spreading the gospel to Gentiles and establishing churches across the Roman world",
                "became major apostle to Gentiles",
              ),
              finalAnswer:
                "Paul became Christianity's greatest missionary, spreading the gospel to Gentiles",
              steps: [
                s("Identify change", "New apostle.", "M1"),
                s("Impact", "Gentile mission.", "A1"),
              ],
            }),
            vq({
              key: "cre11-church-5",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the early church's community of goods for modern churches.",
              answer: text(
                "it models Christian generosity and care for the needy; modern churches apply this through tithes, offerings and community support programmes",
                "models generosity; applied through tithes and support",
              ),
              finalAnswer:
                "It models generosity and mutual care, reflected today in tithes and community support",
              steps: [
                s("Historical practice", "Shared possessions.", "M1"),
                s("Modern application", "Tithes/support.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "christianity-in-east-africa-and-doctrines",
          title: "Christianity in East Africa and doctrines",
          summary:
            "Trace Christianity's arrival in East Africa and explain the doctrines of sin and salvation.",
          lesson: {
            objectives: [
              "Describe the arrival of Christianity in East Africa",
              "Identify key missionaries and their contributions",
              "Explain the doctrines of sin and salvation",
            ],
            explanation: [
              "Christianity reached East Africa through European missionaries in the mid-19th century. Johann Ludwig Krapf and Johannes Rebmann arrived near Mombasa in 1844; Jacob Erhardt was the first Catholic missionary. They faced hostility but persisted, learning Swahili and translating the Bible.",
              "Missionaries established schools, hospitals and churches. They contributed to education and healthcare but also were associated with colonial interests — a complex legacy Kenyan Christians still discuss.",
              "The doctrine of sin teaches that all humans have sinned and fall short of God's glory (Romans 3:23). Salvation is deliverance from sin through faith in Jesus Christ (John 3:16) — not earned by works but received by grace through faith.",
              "Core doctrines include: repentance (turning from sin), justification (declared righteous through faith), sanctification (growing in holiness) and the hope of eternal life. These doctrines shape Christian living and worship.",
            ],
            keyFacts: [
              {
                title: "Krapf & Rebmann",
                statement: "First Protestant missionaries, 1844, near Mombasa.",
              },
              {
                title: "Erhardt",
                statement: "First Catholic missionary to Kenya.",
              },
              {
                title: "Sin",
                statement: "All have sinned; fall short of God's glory.",
              },
              {
                title: "Salvation",
                statement: "Deliverance through faith in Christ, by grace.",
              },
            ],
            workedExample: {
              problem:
                "Explain the difference between salvation by works and salvation by grace.",
              steps: [
                "Works: trying to earn salvation through good deeds.",
                "Grace: salvation is God's gift received by faith, not earned.",
              ],
              answer:
                "Salvation by works tries to earn God's favour; salvation by grace receives it as a gift through faith in Christ",
            },
            commonMistakes: [
              "Thinking missionaries came to Africa with colonialism — they preceded formal colonisation",
              "Believing salvation is earned by good works — it is by grace through faith",
              "Forgetting that Christianity in Kenya also spread through African evangelists, not only Europeans",
            ],
            realLifeLink:
              "Kenyan churches trace their roots to these missionaries; denominations like PCEA and Catholic Church grew from their work.",
            diagrams: [missionaryTable, doctrineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Sin",
              statement: "Transgression of God's law; all humans have sinned.",
            },
            {
              kind: "definition",
              title: "Salvation",
              statement: "Deliverance from sin through faith in Jesus Christ.",
            },
            {
              kind: "definition",
              title: "Grace",
              statement: "God's unmerited favour given to believers.",
            },
          ],
          questions: [
            vq({
              key: "cre11-church-6",
              difficulty: "foundation",
              prompt:
                "Study the table. Who was the first Catholic missionary to Kenya?",
              diagram: missionaryTable,
              answer: mcq(["Krapf", "Rebmann", "Erhardt", "Thomas"], 2),
              finalAnswer: "Jacob Erhardt",
              steps: [s("Check table", "First Catholic.", "B1")],
            }),
            vq({
              key: "cre11-church-7",
              difficulty: "foundation",
              prompt: "According to Romans 3:23, all humans have:",
              answer: mcq(
                [
                  "Eternal life",
                  "Sinned and fall short of God's glory",
                  "Perfect faith",
                  "No responsibility",
                ],
                1,
              ),
              finalAnswer: "Sinned and fall short of God's glory",
              steps: [s("Recall verse", "All have sinned.", "B1")],
            }),
            vq({
              key: "cre11-church-8",
              difficulty: "standard",
              prompt: "Explain what salvation means in Christian doctrine.",
              answer: text(
                "salvation is deliverance from sin and its consequences through faith in Jesus Christ; it is received by grace, not earned by works",
                "deliverance from sin through faith in Christ",
              ),
              finalAnswer:
                "Deliverance from sin through faith in Jesus Christ, received by grace",
              steps: [
                s("Define", "Deliverance from sin.", "M1"),
                s("How", "Faith/grace.", "A1"),
              ],
            }),
            vq({
              key: "cre11-church-9",
              difficulty: "standard",
              prompt: "Give two contributions of missionaries to Kenya.",
              answer: text(
                "established schools and hospitals; translated the Bible into Swahili and local languages",
                "schools, hospitals, Bible translation",
              ),
              finalAnswer:
                "Schools, hospitals and Bible translation into local languages",
              steps: [
                s("Contribution 1", "Education/health.", "B1"),
                s("Contribution 2", "Bible translation.", "B1"),
              ],
            }),
            vq({
              key: "cre11-church-10",
              difficulty: "advanced",
              prompt:
                "Discuss the complex legacy of missionaries in Kenya — both positive and negative aspects.",
              answer: text(
                "positive: education, healthcare, Christianity spread; negative: association with colonial interests and cultural disruption",
                "positive: schools/hospitals; negative: colonial association",
              ),
              finalAnswer:
                "Positive: education and healthcare; negative: association with colonialism",
              steps: [
                s("Positive", "Services/gospel.", "M1"),
                s("Negative", "Colonial association.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
