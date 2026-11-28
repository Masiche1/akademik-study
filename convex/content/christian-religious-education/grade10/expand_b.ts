import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 10 Christian Religious Education — expansion strand B.
 * Covers remaining Grade 10 topics: the prophets of Israel (Old
 * Testament); the passion, resurrection and ascension (New
 * Testament); and Christian response to youth challenges and
 * stewardship of creation (Christian Living Today). */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const prophetFlow = flow(
  "How God spoke through the prophets",
  [
    [
      "Call",
      "God called ordinary people — farmers, shepherds, priests — to be his messengers.",
    ],
    [
      "Message",
      "Prophets spoke God's word: warning of judgment for covenant unfaithfulness and calling Israel to repentance.",
    ],
    [
      "Signs and deeds",
      "Many prophets performed signs — Elijah called down fire, Isaiah walked barefoot — to confirm their message.",
    ],
    [
      "Hope",
      "Beyond judgment, prophets promised restoration: a coming deliverer and a renewed people of God.",
    ],
  ],
  {
    caption:
      "The prophets were God's messengers, calling Israel back to covenant faithfulness.",
  },
);

const prophetTable = table(
  ["Prophet", "Time", "Main message"],
  [
    ["Moses", "Exodus era", "Led Israel out of Egypt; gave God's law at Sinai"],
    ["Elijah", "9th century BC", "Challenged Baal worship; called Israel back to God"],
    ["Amos", "8th century BC", "Condemned social injustice; 'let justice roll down'"],
    [
      "Isaiah",
      "8th century BC",
      "Promised a suffering servant and a holy, restored people",
    ],
    ["Jeremiah", "Late 7th century BC", "Warned of exile; promised a new covenant"],
  ],
  "Selected prophets of Israel",
);

const passionFlow = flow(
  "The passion of Jesus Christ",
  [
    [
      "Last Supper",
      "Jesus institutes the Lord's Supper, breaking bread and sharing the cup as his body and blood.",
    ],
    [
      "Arrest in Gethsemane",
      "Jesus prays in the garden; Judas betrays him and he is arrested.",
    ],
    [
      "Trials",
      "Jesus faces the Sanhedrin and Pilate, is mocked and sentenced to death.",
    ],
    [
      "Crucifixion",
      "At Golgotha Jesus is crucified between two criminals; darkness covers the land.",
    ],
    [
      "Death and burial",
      "Jesus cries 'It is finished', dies, and is laid in a tomb owned by Joseph of Arimathea.",
    ],
  ],
  {
    caption:
      "The passion is the climax of Jesus' mission — his willing sacrifice for sin.",
  },
);

const resurrectionFlow = flow(
  "The resurrection and ascension of Jesus",
  [
    [
      "Empty tomb",
      "Women find the tomb empty; angels announce that Jesus has risen.",
    ],
    [
      "Appearances",
      "Jesus appears to Mary Magdalene, the disciples and others, proving he is alive.",
    ],
    [
      "Commission",
      "Jesus commissions his disciples to make disciples of all nations.",
    ],
    [
      "Ascension",
      "Forty days later Jesus ascends into heaven, promising the Holy Spirit.",
    ],
    [
      "Pentecost",
      "The Spirit comes upon the church, launching the Christian mission.",
    ],
  ],
  {
    caption:
      "The resurrection is God's vindication of Jesus and the foundation of Christian faith.",
  },
);

const youthTable = table(
  ["Challenge", "Christian response"],
  [
    ["Peer pressure", "Stand firm in faith; choose friends who honour God"],
    ["Drug and alcohol abuse", "Avoid harmful substances; seek help and accountability"],
    ["Exam and career anxiety", "Trust God; work hard and pray for wisdom"],
    ["Sexual temptation", "Flee from immorality; guard heart and body as God's temple"],
    ["Social media influence", "Use media wisely; fill the mind with good things"],
  ],
  "Youth challenges and Christian responses",
);

const creationFlow = flow(
  "Christian stewardship of creation",
  [
    [
      "Creation is God's",
      "Everything — land, water, air, animals, humans — belongs to God.",
    ],
    [
      "Humans are stewards",
      "God put humans in charge to care for creation, not to destroy it.",
    ],
    [
      "Care and conservation",
      "Christians protect the environment: plant trees, conserve water, reduce waste.",
    ],
    [
      "Accountability",
      "We will answer to God for how we treated the world he entrusted to us.",
    ],
  ],
  {
    caption:
      "Stewardship means caring for God's creation as accountable managers.",
  },
);

/* ================================================================== */
/* Strand: Deepening the Christian Faith                              */
/* ================================================================== */

export const cre10ExpandB: StrandSeed = {
  slug: "deepening-the-christian-faith",
  title: "Deepening the Christian Faith",
  subStrands: [
    /* -------------------------------------------------------------- */
    /* Sub-strand 1: The Prophets of Israel                           */
    /* -------------------------------------------------------------- */
    {
      slug: "the-prophets-of-israel",
      title: "The Prophets of Israel",
      description:
        "Study the role, message and significance of the prophets of the Old Testament.",
      concepts: [
        makeConcept({
          slug: "role-and-message-of-the-prophets",
          title: "The role and message of the prophets",
          summary:
            "Explain who the prophets were, how God called them, and what their message was to Israel.",
          lesson: {
            objectives: [
              "Define what a prophet is and how prophets were called",
              "Explain the prophets' main message to Israel",
              "Describe the prophets' role in warning, calling and promising",
            ],
            explanation: [
              "A prophet was a person called and equipped by God to speak his word to the people. Prophets were not primarily fortune-tellers; they were God's authorised messengers whose task was to declare what God was saying to Israel. God called people from every walk of life — shepherds like Amos, priests like Jeremiah, and even a foreigner like Balaam — showing that the call comes from God, not from human status.",
              "Prophets received God's message in different ways — through dreams, visions and sometimes direct speech — and they delivered it boldly, even when it was unpopular. They confronted kings, priests and the people, calling Israel back to the covenant God had made with them at Sinai. A true prophet's message was tested by whether it came true and whether it pointed people to God.",
              "The prophets' message had two main parts. First, warning: because Israel had broken the covenant through idolatry, injustice and immorality, God would judge them — often through war, famine or exile. Second, hope: beyond judgment, God promised restoration — a coming deliverer, a renewed people and a new covenant written on hearts. Prophets like Isaiah and Jeremiah held both together: judgment for unfaithfulness, mercy for the repentant.",
              "The prophets matter because they show God is not silent. He speaks to confront sin, call people to repentance and sustain hope in hard times. For Christians, the prophets prepare the way for Christ: Isaiah's suffering servant points to Jesus, and Jeremiah's new covenant finds fulfilment in him. Studying the prophets teaches that God still speaks through Scripture and expects his people to live in covenant faithfulness.",
            ],
            keyFacts: [
              {
                title: "Prophet",
                statement:
                  "A person called by God to speak his word to the people.",
              },
              {
                title: "The call",
                statement:
                  "God called ordinary people — shepherds, priests, farmers — not the powerful.",
              },
              {
                title: "Main message",
                statement:
                  "Warning of judgment for covenant unfaithfulness; call to repentance and justice.",
              },
              {
                title: "Hope",
                statement:
                  "Promise of restoration, a coming deliverer and a new covenant.",
              },
            ],
            workedExample: {
              problem:
                "A student says prophets were mainly people who predicted the future. Is this a correct understanding?",
              steps: [
                "Prophets were God's authorised messengers who declared his word.",
                "Their main work was calling Israel to covenant faithfulness, warning of judgment and promising restoration — not mainly predicting events.",
              ],
              answer:
                "Partly — they did sometimes foretell future events, but their primary role was speaking God's word to call Israel to repentance and faithfulness.",
            },
            commonMistakes: [
              "Thinking prophets were mainly fortune-tellers — they were covenant messengers",
              "Believing prophets only spoke comfortable words — they often confronted kings and people",
              "Thinking only famous prophets spoke for God — God called ordinary people",
              "Ignoring the prophets' hope — beyond judgment they promised restoration and a deliverer",
            ],
            realLifeLink:
              "Kenyan churches still hear God's word proclaimed in preaching and teaching — the prophetic task of speaking truth, calling repentance and offering hope continues today.",
            diagrams: [prophetFlow, prophetTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prophet",
              statement:
                "A person called and equipped by God to speak his word to the people.",
            },
            {
              kind: "principle",
              title: "The call",
              statement: "God calls whom he chooses, often ordinary people.",
            },
            {
              kind: "principle",
              title: "Warning and hope",
              statement:
                "Prophets warned of judgment for unfaithfulness and promised restoration.",
            },
            {
              kind: "principle",
              title: "Fulfilment",
              statement:
                "The prophets' promises find fulfilment in Jesus Christ.",
            },
          ],
          questions: [
            q1(
              "cre10b-proph-01",
              "foundation",
              "What is a prophet?",
              mcq(
                [
                  "A person who only predicts the future",
                  "A person called by God to speak his word to the people",
                  "A king who rules Israel",
                  "A priest who offers sacrifices",
                ],
                1,
              ),
              "A person called by God to speak his word to the people",
              ["A prophet is God's authorised messenger to the people.", "Recall the definition."],
            ),
            q1(
              "cre10b-proph-02",
              "foundation",
              "Who calls a person to be a prophet?",
              mcq(
                ["The people", "The king", "God", "The priests only"],
                2,
              ),
              "God",
              ["God calls and equips prophets.", "Recall the source of the call."],
            ),
            q1(
              "cre10b-proph-03",
              "foundation",
              "Study the flow chart. Which of the following completes the missing step?",
              mcq(
                [
                  "Warning of judgment",
                  "Promise of restoration and hope",
                  "Collection of taxes",
                  "Building the temple",
                ],
                1,
              ),
              "Promise of restoration and hope",
              [
                "Beyond warning, prophets promised restoration.",
                "Read the flow chart order.",
              ],
              flow("The message of the prophets", [
                ["Call", "God calls a messenger."],
                ["Warning", "Judgment for covenant unfaithfulness."],
                ["?", "Beyond judgment, a coming deliverer is promised."],
              ]),
            ),
            q1(
              "cre10b-proph-04",
              "foundation",
              "Which of the following is NOT a way prophets received God's message?",
              mcq(
                ["Dreams", "Visions", "Direct speech from God", "Guessing popular opinion"],
                3,
              ),
              "Guessing popular opinion",
              [
                "Prophets received revelation through dreams, visions and speech — not guessing.",
                "Identify the odd one out.",
              ],
            ),
            q1(
              "cre10b-proph-05",
              "foundation",
              "What was the prophets' main reason for confronting Israel's kings and priests?",
              mcq(
                [
                  "To gain political power",
                  "To call them back to covenant faithfulness to God",
                  "To collect offerings",
                  "To write history books",
                ],
                1,
              ),
              "To call them back to covenant faithfulness to God",
              ["Prophets called Israel back to the covenant.", "Recall the message."],
            ),
            q1(
              "cre10b-proph-06",
              "foundation",
              "Which prophet was a shepherd before God called him?",
              mcq(["Moses", "Jeremiah", "Amos", "Elijah"], 2),
              "Amos",
              ["Amos was a shepherd and orchard worker called by God.", "Recall Amos' background."],
            ),
            bq({
              key: "cre10b-proph-07",
              difficulty: "standard",
              prompt: "State two parts of the prophets' message to Israel.",
              answer: text([
                "warning of God's judgment for covenant unfaithfulness, and a call to repentance; promise of restoration and hope in a coming deliverer",
                "warning of judgment and promise of restoration",
              ]),
              finalAnswer:
                "Warning of judgment for unfaithfulness and promise of restoration and hope",
              steps: [
                ["The first part is warning of judgment.", "Recall the warning.", "B1"],
                ["The second part is promise of restoration/hope.", "Recall the hope.", "B1"],
              ],
              notes: ["Accept 'call to repentance and justice' as the warning element."],
            }),
            bq({
              key: "cre10b-proph-08",
              difficulty: "standard",
              prompt:
                "Explain why God chose ordinary people rather than kings to be prophets.",
              answer: text([
                "to show that prophetic authority comes from God, not human status; ordinary people like shepherds and farmers could speak God's word boldly to the powerful",
                "authority comes from God, not human status; the message matters more than position",
              ]),
              finalAnswer:
                "To show prophetic authority comes from God, not human status — ordinary people could speak boldly to the powerful",
              steps: [
                [
                  "State that authority comes from God.",
                  "The call is God's, not earned.",
                  "M1",
                ],
                [
                  "Give the implication.",
                  "Ordinary people could confront the powerful.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-proph-09",
              "standard",
              "Study the table. Which prophet promised a 'new covenant' written on hearts?",
              mcq(["Moses", "Jeremiah", "Amos", "Elijah"], 1),
              "Jeremiah",
              [
                "Jeremiah foretold the new covenant.",
                "Match prophet to message.",
              ],
              table(
                ["Prophet", "Main message"],
                [
                  ["Moses", "Led Israel out of Egypt"],
                  ["?", "Warned of exile; promised a new covenant"],
                  ["Amos", "Condemned social injustice"],
                ],
                "Selected prophets",
              ),
            ),
            q1(
              "cre10b-proph-10",
              "standard",
              "What did prophets do when kings and people refused to listen to God's message?",
              mcq(
                [
                  "They stopped speaking",
                  "They continued to proclaim God's word faithfully",
                  "They joined the kings",
                  "They wrote secret letters only",
                ],
                1,
              ),
              "They continued to proclaim God's word faithfully",
              [
                "Prophets persisted despite opposition.",
                "Recall their faithfulness.",
              ],
            ),
            q1(
              "cre10b-proph-11",
              "standard",
              "Which of the following was a sign performed by a prophet to confirm his message?",
              mcq(
                [
                  "Calling down fire from heaven (Elijah)",
                  "Building a palace for the king",
                  "Collecting temple taxes",
                  "Writing a law code",
                ],
                0,
              ),
              "Calling down fire from heaven (Elijah)",
              [
                "Elijah's fire from heaven confirmed his message.",
                "Recall prophetic signs.",
              ],
            ),
            bq({
              key: "cre10b-proph-12",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the prophets for understanding God's character.",
              answer: text([
                "the prophets reveal God as holy and just — he judges covenant unfaithfulness; but also merciful — he promises restoration to the repentant; they show God is actively involved in history, speaking and acting for his people",
                "God is holy and just yet merciful; he speaks and acts in history for his people",
              ]),
              finalAnswer:
                "The prophets reveal God as holy and just, yet merciful — he speaks and acts in history for his people",
              steps: [
                [
                  "Explain what prophets reveal about God's justice.",
                  "Judgment for unfaithfulness.",
                  "M1",
                ],
                [
                  "Explain what they reveal about mercy and involvement.",
                  "Restoration promised; God active in history.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre10b-proph-13",
              difficulty: "advanced",
              prompt:
                "A student claims: 'Prophets only spoke bad news.' Evaluate this claim.",
              answer: text([
                "the claim is wrong — prophets balanced warning with hope; they called Israel to repentance AND promised restoration, a deliverer and a new covenant; judgment was not the whole message",
                "wrong — prophets also promised hope, restoration and a coming deliverer",
              ]),
              finalAnswer:
                "Wrong — prophets balanced judgment with promises of restoration and hope",
              steps: [
                [
                  "Identify what the claim misses.",
                  "Prophets also gave hope and promises.",
                  "M1",
                ],
                [
                  "Give evidence.",
                  "Restoration, new covenant, deliverer.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-proph-14",
              "foundation",
              "How many main parts does the prophets' message usually have?",
              mcq(["One — only warnings", "Two — warning and hope", "Three — taxes, laws, prayers", "None"], 1),
              "Two — warning and hope",
              ["Warning of judgment plus promise of restoration.", "Recall the structure."],
            ),
            q1(
              "cre10b-proph-15",
              "standard",
              "Name two ways God called prophets from ordinary walks of life.",
              text([
                "shepherds like Amos, farmers, priests like Jeremiah, even a foreigner like Balaam",
                "shepherds and priests and farmers",
              ]),
              "e.g. shepherds (Amos) and priests (Jeremiah)",
              ["God called people from all walks of life.", "Recall examples."],
            ),
            q1(
              "cre10b-proph-16",
              "foundation",
              "What is the 'covenant' that prophets called Israel to keep?",
              text([
                "the agreement God made with Israel at Sinai — to worship him alone, obey his law and be his holy people",
                "the Sinai covenant — worship God, obey his law",
              ]),
              "The Sinai covenant between God and Israel",
              ["Recall the Sinai covenant."],
            ),
            q1(
              "cre10b-proph-17",
              "advanced",
              "Explain how the prophets prepared the way for Christ.",
              text([
                "prophetic promises — like Isaiah's suffering servant and Jeremiah's new covenant — point forward to Jesus as the promised deliverer; the prophets' hope finds fulfilment in his life, death and resurrection",
                "prophetic promises point to Jesus as the promised deliverer",
              ]),
              "Prophetic promises point forward to Jesus Christ as the promised deliverer",
              ["Link prophecy to Christ."],
            ),
            q1(
              "cre10b-proph-18",
              "foundation",
              "Which book contains the writings of many prophets?",
              mcq(
                ["Genesis", "Psalms", "The prophetic books of the Old Testament", "Acts"],
                2,
              ),
              "The prophetic books of the Old Testament",
              ["Isaiah, Jeremiah, Amos and others are the prophetic books.", "Recall the OT structure."],
            ),
            q1(
              "cre10b-proph-19",
              "standard",
              "What does it mean that a prophet's message was 'tested'?",
              text([
                "a true prophet's message came true and pointed people to God; false prophets led people astray",
                "message had to come true and honour God",
              ]),
              "A true prophet's message came true and pointed people to God",
              ["Recall how prophets were validated."],
            ),
            q1(
              "cre10b-proph-20",
              "advanced",
              "Why is it significant that prophets spoke against injustice, not only idolatry?",
              text([
                "because covenant faithfulness includes treating people justly; Amos condemned those who oppressed the poor — showing that worship of God requires justice toward neighbour",
                "faithfulness includes justice toward others; Amos condemned oppression of the poor",
              ]),
              "Because covenant faithfulness includes justice toward neighbours, not just worship",
              ["Link justice to covenant faithfulness."],
            ),
            q1(
              "cre10b-proph-21",
              "advanced",
              "Evaluate: 'God does not speak to people today.'",
              text([
                "the statement is wrong for Christians — God speaks through Scripture (including the prophets' fulfilled words) and by his Spirit; though he does not add new authoritative revelation, his written word still speaks today",
                "wrong — God speaks through Scripture and the Spirit, though not new authoritative revelation",
              ]),
              "Wrong — God speaks through Scripture and the Holy Spirit today",
              ["Evaluate the claim using Scripture and Spirit."],
            ),
            bq({
              key: "cre10b-proph-22",
              difficulty: "advanced",
              prompt: "Give two reasons why the prophets are important in the Old Testament story.",
              answer: text([
                "they show God is actively involved in history and speaks to his people; they preserve hope of restoration and point forward to the coming deliverer fulfilled in Christ",
                "show God's involvement and preserve hope pointing to Christ",
              ]),
              finalAnswer:
                "They show God speaks and acts in history, and they preserve hope pointing to Christ",
              steps: [
                ["Give the first reason.", "God speaks/acts in history.", "B1"],
                ["Give the second reason.", "Hope of restoration pointing to Christ.", "B1"],
              ],
            }),
            q1(
              "cre10b-proph-23",
              "foundation",
              "What did prophets call Israel to turn away from?",
              mcq(
                ["Good deeds", "Idolatry, injustice and sin", "Hard work", "Family"],
                1,
              ),
              "Idolatry, injustice and sin",
              ["Prophets called Israel from sin back to God.", "Recall the call."],
            ),
          ],
        }),
        makeConcept({
          slug: "isaiah-and-amos",
          title: "Isaiah and Amos",
          summary:
            "Study two major prophets — Isaiah's messages of judgment and hope, and Amos' condemnation of injustice.",
          lesson: {
            objectives: [
              "Describe the historical setting of Isaiah and Amos",
              "Explain Isaiah's messages of judgment, the holy God and the suffering servant",
              "Explain Amos' condemnation of social injustice and his call for justice",
            ],
            explanation: [
              "Isaiah and Amos prophesied in the eighth century BC, during a time when Israel and Judah faced the threat of Assyrian invasion. Isaiah prophesied mainly to Judah in Jerusalem; Amos, a shepherd from Tekoa, prophesied to the northern kingdom of Israel. Both confronted a people who kept religious rituals but neglected justice and covenant faithfulness.",
              "Isaiah emphasised the holiness of God — 'Holy, holy, holy is the Lord Almighty' — and warned that Judah's sin would bring judgment, including exile. Yet Isaiah is also the prophet of hope: he promised a holy remnant, a new exodus, and most famously the suffering servant who would bear the sins of many. Christians see this servant fulfilled in Jesus Christ.",
              "Amos, however, focused on social injustice. He condemned the wealthy who oppressed the poor, sold the needy for silver and trampled on the helpless. His famous cry was, 'Let justice roll on like a river, righteousness like a never-failing stream.' Amos showed that worship without justice is empty — God rejects the religious festivals of those who exploit their neighbours.",
              "Together Isaiah and Amos show two sides of the prophetic message: God is holy and will judge sin, but he also calls his people to live justly and offers hope of restoration through the coming deliverer. For Kenyan Christians, Amos' message speaks directly to issues of inequality, corruption and care for the poor — true worship of God must produce justice in society.",
            ],
            keyFacts: [
              {
                title: "Isaiah",
                statement:
                  "8th century BC; prophesied to Judah; holiness of God, judgment, hope and the suffering servant.",
              },
              {
                title: "Amos",
                statement:
                  "Shepherd from Tekoa; prophesied to Israel; condemned social injustice.",
              },
              {
                title: "Suffering servant",
                statement:
                  "Isaiah's portrait of one who bears others' sins — fulfilled in Christ.",
              },
              {
                title: "Justice",
                statement:
                  "Amos: 'Let justice roll on like a river' — worship must produce justice.",
              },
            ],
            workedExample: {
              problem:
                "A wealthy businessman attends church every Sunday but underpays his workers. Which prophet's message speaks most directly to him, and why?",
              steps: [
                "The man keeps religious rituals but exploits workers — social injustice.",
                "Amos condemned exactly this: worship without justice is rejected by God.",
              ],
              answer:
                "Amos — he condemned the wealthy who oppressed the poor and taught that true worship requires justice.",
            },
            commonMistakes: [
              "Thinking Isaiah only spoke of judgment — he also gave great hope and the servant songs",
              "Thinking Amos only condemned idolatry — his focus was social injustice",
              "Believing worship replaces justice — Amos showed God rejects ritual without justice",
              "Confusing the two prophets' audiences — Isaiah to Judah, Amos to Israel",
            ],
            realLifeLink:
              "Amos' call for justice challenges Kenyan Christians who worship God while tolerating corruption, inequality and exploitation of the poor.",
            diagrams: [prophetTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Isaiah",
              statement:
                "8th century BC prophet to Judah; holiness, judgment, hope, suffering servant.",
            },
            {
              kind: "convention",
              title: "Amos",
              statement:
                "Shepherd-prophet to Israel; condemned social injustice.",
            },
            {
              kind: "principle",
              title: "Holiness",
              statement: "God is holy and will judge sin and unfaithfulness.",
            },
            {
              kind: "principle",
              title: "Justice",
              statement:
                "True worship of God must produce justice toward neighbours.",
            },
          ],
          questions: [
            q1(
              "cre10b-isa-01",
              "foundation",
              "In which century BC did Isaiah and Amos prophesy?",
              mcq(["5th century BC", "8th century BC", "1st century AD", "15th century BC"], 1),
              "8th century BC",
              ["Both prophesied in the 8th century BC.", "Recall the period."],
            ),
            q1(
              "cre10b-isa-02",
              "foundation",
              "Which kingdom did Amos prophesy to?",
              mcq(["Judah", "Israel (the northern kingdom)", "Egypt", "Babylon"], 1),
              "Israel (the northern kingdom)",
              ["Amos was sent to Israel; Isaiah mainly to Judah.", "Recall the audience."],
            ),
            q1(
              "cre10b-isa-03",
              "foundation",
              "What was Amos' occupation before God called him?",
              mcq(["King", "Shepherd and orchard worker", "Priest", "Soldier"], 1),
              "Shepherd and orchard worker",
              ["Amos was a shepherd from Tekoa.", "Recall Amos' background."],
            ),
            q1(
              "cre10b-isa-04",
              "foundation",
              "Study the table. Which prophet is described by the cell marked ?",
              mcq(["Amos", "Isaiah", "Jeremiah", "Moses"], 1),
              "Isaiah",
              [
                "Isaiah prophesied of the suffering servant.",
                "Match prophet to message.",
              ],
              table(
                ["Prophet", "Main message"],
                [
                  ["Amos", "Let justice roll like a river"],
                  ["?", "Suffering servant who bears sins"],
                  ["Jeremiah", "New covenant promised"],
                ],
                "Prophets and messages",
              ),
            ),
            q1(
              "cre10b-isa-05",
              "foundation",
              "What famous words did Isaiah use to describe God's holiness?",
              mcq(
                ["'God is love' only", "'Holy, holy, holy is the Lord Almighty'", "'The Lord is my shepherd' only", "'God is great'"],
                1,
              ),
              "'Holy, holy, holy is the Lord Almighty'",
              ["Isaiah emphasised God's holiness.", "Recall Isaiah's vision."],
            ),
            q1(
              "cre10b-isa-06",
              "foundation",
              "What did Amos famously say should 'roll on like a river'?",
              mcq(["Wealth", "Justice and righteousness", "Water", "Anger"], 1),
              "Justice and righteousness",
              ["Amos 5:24 — let justice roll on like a river.", "Recall the famous line."],
            ),
            bq({
              key: "cre10b-isa-07",
              difficulty: "standard",
              prompt:
                "Name two messages found in the book of Isaiah.",
              answer: text([
                "judgment on Judah's sin and the holiness of God; hope through a holy remnant, restoration and the suffering servant",
                "judgment for sin and hope through the suffering servant",
              ]),
              finalAnswer:
                "Judgment on sin and hope through restoration and the suffering servant",
              steps: [
                ["Give one message.", "Judgment/holiness of God.", "B1"],
                ["Give the second message.", "Hope, restoration, suffering servant.", "B1"],
              ],
            }),
            bq({
              key: "cre10b-isa-08",
              difficulty: "standard",
              prompt:
                "Explain what Amos meant when he said worship without justice is empty.",
              answer: text([
                "God rejects religious rituals performed by people who oppress the poor; true worship must produce justice toward neighbours — 'let justice roll on like a river'",
                "ritual without justice is rejected by God; worship must produce justice",
              ]),
              finalAnswer:
                "God rejects ritual worship without justice — true worship must produce justice toward neighbours",
              steps: [
                [
                  "State Amos' teaching.",
                  "Ritual without justice is empty.",
                  "M1",
                ],
                [
                  "Give the famous line.",
                  "Justice rolling like a river.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-isa-09",
              "advanced",
              "Who is the 'suffering servant' in Isaiah's prophecy, and how do Christians understand him?",
              text([
                "a figure who bears the sins of many; Christians see him fulfilled in Jesus Christ who suffered and died for humanity's sins",
                "fulfilled in Jesus Christ",
              ]),
              "The suffering servant is fulfilled in Jesus Christ",
              ["Link Isaiah's servant to Christ."],
            ),
            q1(
              "cre10b-isa-10",
              "standard",
              "Why did Amos condemn the wealthy in Israel?",
              text([
                "because they oppressed the poor, sold the needy for silver and trampled on the helpless while keeping religious rituals",
                "they exploited the poor while worshipping",
              ]),
              "Because they oppressed the poor while maintaining religious rituals",
              ["Recall Amos' target."],
            ),
            q1(
              "cre10b-isa-11",
              "advanced",
              "Which prophet gives more hope about restoration — Isaiah or Amos — and why?",
              text([
                "Isaiah — he prophesied of a holy remnant, a new exodus and the suffering servant; though Amos also had elements of hope, Isaiah is known for hope",
                "Isaiah — restoration, new exodus, suffering servant",
              ]),
              "Isaiah — he prophesied restoration, a new exodus and the suffering servant",
              ["Compare the two prophets' emphases."],
            ),
            q1(
              "cre10b-isa-12",
              "advanced",
              "How does Amos' message apply to a Kenyan society with corruption and inequality?",
              text([
                "it challenges Christians to pursue justice, reject exploitation and ensure worship of God produces fair treatment of the poor and vulnerable",
                "calls for justice and fair treatment of the poor",
              ]),
              "It calls Christians to pursue justice and fair treatment of the poor",
              ["Apply Amos to modern Kenya."],
            ),
            bq({
              key: "cre10b-isa-13",
              difficulty: "advanced",
              prompt:
                "Compare Isaiah and Amos — how do their messages complement each other?",
              answer: text([
                "Isaiah emphasises the holiness of God, judgment and hope through the suffering servant; Amos emphasises social justice and condemns exploitation of the poor; together they show true worship requires both reverence for God and justice toward neighbour",
                "Isaiah: holiness and hope; Amos: justice; together they show worship requires reverence and justice",
              ]),
              finalAnswer:
                "Isaiah shows God's holiness and hope; Amos shows justice is required — together they call for reverence and justice",
              steps: [
                ["Describe Isaiah's emphasis.", "Holiness, judgment, hope/servant.", "M1"],
                ["Describe Amos' emphasis and the complement.", "Justice; together worship requires both.", "A1"],
              ],
            }),
            q1(
              "cre10b-isa-14",
              "foundation",
              "What threat did Israel and Judah face during Isaiah and Amos' time?",
              mcq(
                ["Roman invasion", "Assyrian invasion", "Greek conquest", "Egyptian famine"],
                1,
              ),
              "Assyrian invasion",
              ["Assyria threatened the region in the 8th century BC.", "Recall the setting."],
            ),
            q1(
              "cre10b-isa-15",
              "standard",
              "Explain what Isaiah meant by 'holy, holy, holy'.",
              text([
                "God's absolute holiness — he is utterly separate from sin and deserves complete reverence; this holiness means he will judge sin",
                "God's absolute holiness and separateness from sin",
              ]),
              "God's absolute holiness — utterly separate from sin",
              ["Explain the triple holiness."],
            ),
            q1(
              "cre10b-isa-16",
              "foundation",
              "Name two forms of social injustice Amos condemned.",
              text([
                "oppressing the poor, selling the needy for silver, trampling on the helpless, perverting justice for the poor",
                "oppression of the poor and perverting justice",
              ]),
              "Two forms, e.g. oppressing the poor and perverting justice",
              ["Recall Amos' condemnations."],
            ),
            q1(
              "cre10b-isa-17",
              "advanced",
              "Evaluate the claim that 'religious observance is enough for God.'",
              text([
                "the claim fails Amos' test — God rejected Israel's festivals because they oppressed the poor; genuine faith produces justice and mercy toward neighbours, not just ritual observance",
                "wrong — Amos showed ritual without justice is rejected by God",
              ]),
              "Wrong — Amos showed ritual without justice is rejected by God",
              ["Evaluate using Amos."],
            ),
            q1(
              "cre10b-isa-18",
              "foundation",
              "Which prophet walked barefoot as a sign for two years?",
              mcq(["Isaiah", "Amos", "Jeremiah", "Moses"], 0),
              "Isaiah",
              ["Isaiah walked barefoot and naked as a sign to Egypt and Cush.", "Recall the sign."],
            ),
            q1(
              "cre10b-isa-19",
              "standard",
              "What is a 'holy remnant' in Isaiah's prophecy?",
              text([
                "the small faithful group God preserves through judgment — a remnant through whom he would fulfil his promises",
                "the faithful few preserved through judgment",
              ]),
              "The faithful few God preserves through judgment",
              ["Recall the remnant concept."],
            ),
            q1(
              "cre10b-isa-20",
              "standard",
              "Why is Amos sometimes called the 'social justice prophet'?",
              text([
                "because his central message was condemning exploitation of the poor and demanding justice for the vulnerable — more than ritual or doctrine",
                "his focus was justice for the poor and vulnerable",
              ]),
              "Because his central message was justice for the poor and vulnerable",
              ["Explain the title."],
            ),
            bq({
              key: "cre10b-isa-21",
              difficulty: "standard",
              prompt: "State two things Amos teaches about true worship of God.",
              answer: text([
                "worship must be accompanied by justice toward the poor; God hates religious rituals performed by oppressors — 'let justice roll on like a river'",
                "worship requires justice; ritual without justice is rejected",
              ]),
              finalAnswer:
                "True worship requires justice toward the poor — ritual without justice is rejected",
              steps: [
                ["Give one teaching.", "Worship needs justice.", "B1"],
                ["Give the second teaching.", "Ritual without justice rejected.", "B1"],
              ],
            }),
            q1(
              "cre10b-isa-22",
              "advanced",
              "Discuss how Isaiah's suffering servant points to Jesus Christ.",
              text([
                "Isaiah described one who would be despised, suffer and bear the sins of many; Christians see Jesus as that servant — he suffered innocently and died to take away sins, fulfilling the prophecy",
                "Jesus fulfils the suffering servant — suffered and bore sins for many",
              ]),
              "Jesus fulfils the suffering servant — he suffered and bore sins for many",
              ["Connect prophecy to Christ."],
            ),
            q1(
              "cre10b-isa-23",
              "foundation",
              "Which kingdom did Isaiah mainly prophesy to?",
              mcq(["Israel (north)", "Judah", "Egypt", "Assyria"], 1),
              "Judah",
              ["Isaiah prophesied mainly to Judah; Amos to Israel.", "Recall the audience."],
            ),
          ],
        }),
      ],
    },
    /* -------------------------------------------------------------- */
    /* Sub-strand 2: The Passion, Resurrection and Ascension           */
    /* -------------------------------------------------------------- */
    {
      slug: "passion-resurrection-and-ascension",
      title: "The Passion, Resurrection and Ascension",
      description:
        "Study the final week of Jesus' life — his arrest, trials, crucifixion, resurrection and ascension.",
      concepts: [
        makeConcept({
          slug: "the-passion-and-crucifixion-of-jesus",
          title: "The passion and crucifixion of Jesus",
          summary:
            "Retell the events of Jesus' arrest, trials and crucifixion, and explain their significance.",
          lesson: {
            objectives: [
              "Retell the events of Jesus' arrest, trials and crucifixion",
              "Explain the significance of the Last Supper",
              "Describe the meaning of Jesus' death on the cross",
            ],
            explanation: [
              "The passion is the climax of Jesus' mission. After the Last Supper — where he instituted the Lord's Supper, breaking bread and sharing the cup as his body and blood — Jesus went to Gethsemane to pray. There he was arrested after Judas betrayed him with a kiss. The disciples fled, and Jesus was taken before the religious authorities and then the Roman governor Pilate.",
              "Jesus faced trials before the Sanhedrin and Pilate. Though innocent, he was mocked, beaten and sentenced to death by crucifixion — the Roman method of executing criminals. Carrying his cross, he was taken to Golgotha, the place of the skull, where he was crucified between two criminals. Darkness covered the land for three hours as he bore the weight of humanity's sin.",
              "At the ninth hour Jesus cried out, 'It is finished,' bowed his head and died. His body was taken down and laid in a tomb belonging to Joseph of Arimathea. The centurion who witnessed the crucifixion declared, 'Truly this was the Son of God.' Christians believe Jesus' death was not defeat but the willing sacrifice that took away the sins of the world — the Lamb of God who bears the sin of many.",
              "The passion reveals the depth of God's love: the Son of God died for sinners while they were still enemies. It also reveals human sin — the rejection of God's own Son. Yet the cross is not the end of the story: it is the doorway to resurrection and new life, showing that God's power and love overcome even death.",
            ],
            keyFacts: [
              {
                title: "Last Supper",
                statement:
                  "Jesus instituted the Lord's Supper — bread and cup as his body and blood.",
              },
              {
                title: "Arrest",
                statement:
                  "Judas betrayed Jesus in Gethsemane; disciples fled.",
              },
              {
                title: "Crucifixion",
                statement:
                  "At Golgotha, crucified between two criminals; darkness covered the land.",
              },
              {
                title: "Death",
                statement:
                  "'It is finished'; buried in Joseph of Arimathea's tomb.",
              },
            ],
            workedExample: {
              problem:
                "Why is Jesus' death on the cross described as a 'sacrifice' rather than a defeat?",
              steps: [
                "Jesus willingly died to take away the sins of the world.",
                "His death fulfilled God's plan of redemption — like the Passover lamb.",
              ],
              answer:
                "It was a willing sacrifice for sin, not a defeat — it opened the way to resurrection and forgiveness.",
            },
            commonMistakes: [
              "Thinking Jesus was killed against his will — he willingly laid down his life",
              "Confusing the Last Supper with the Passover meal — they are connected but distinct",
              "Thinking crucifixion was a Roman accident — it was God's plan for redemption",
              "Believing the cross is only about suffering — it is about love and atonement",
            ],
            realLifeLink:
              "Kenyan Christians remember Jesus' death at Holy Communion services — the Lord's Supper instituted at the Last Supper is still central to worship today.",
            diagrams: [passionFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Last Supper",
              statement:
                "Jesus instituted the Lord's Supper — bread and cup as his body and blood.",
            },
            {
              kind: "convention",
              title: "Gethsemane",
              statement: "Jesus prayed; Judas betrayed him; he was arrested.",
            },
            {
              kind: "principle",
              title: "Willing sacrifice",
              statement:
                "Jesus willingly laid down his life to take away sins.",
            },
            {
              kind: "principle",
              title: "Atonement",
              statement:
                "His death reconciles humanity to God — the Lamb who bears sin.",
            },
          ],
          questions: [
            q1(
              "cre10b-pass-01",
              "foundation",
              "What did Jesus institute at the Last Supper?",
              mcq(
                [
                  "The Ten Commandments",
                  "The Lord's Supper — bread and cup as his body and blood",
                  "The Passover lamb",
                  "Baptism",
                ],
                1,
              ),
              "The Lord's Supper — bread and cup as his body and blood",
              ["Recall the Last Supper institution."],
            ),
            q1(
              "cre10b-pass-02",
              "foundation",
              "Who betrayed Jesus to the authorities?",
              mcq(["Peter", "Judas Iscariot", "Pilate", "Caiaphas only"], 1),
              "Judas Iscariot",
              ["Judas betrayed Jesus with a kiss in Gethsemane.", "Recall the betrayer."],
            ),
            q1(
              "cre10b-pass-03",
              "foundation",
              "Study the flow chart. Which of the following completes the missing event?",
              mcq(
                ["The birth of Jesus", "The crucifixion at Golgotha", "The ascension", "Pentecost"],
                1,
              ),
              "The crucifixion at Golgotha",
              [
                "After trials came crucifixion.",
                "Read the passion sequence.",
              ],
              flow("The passion of Jesus", [
                ["Last Supper", "Lord's Supper instituted."],
                ["Arrest", "Judas betrays; disciples flee."],
                ["Trials", "Sanhedrin and Pilate."],
                ["?", "Crucified at Golgotha."],
                ["Death and burial", "'It is finished'; laid in a tomb."],
              ]),
            ),
            q1(
              "cre10b-pass-04",
              "foundation",
              "Where was Jesus crucified?",
              mcq(["Bethlehem", "Golgotha", "Nazareth", "Jericho"], 1),
              "Golgotha",
              ["Golgotha means 'place of the skull'.", "Recall the place."],
            ),
            q1(
              "cre10b-pass-05",
              "foundation",
              "What happened to the sky during Jesus' crucifixion?",
              mcq(
                ["It turned to gold", "Darkness covered the land for three hours", "Lightning struck", "It was normal"],
                1,
              ),
              "Darkness covered the land for three hours",
              ["Darkness covered the land during the crucifixion.", "Recall the sign."],
            ),
            bq({
              key: "cre10b-pass-06",
              difficulty: "standard",
              prompt: "State two things Jesus did at the Last Supper.",
              answer: text([
                "instituted the Lord's Supper — broke bread and shared the cup as his body and blood; predicted that one of the disciples would betray him",
                "instituted the Supper and predicted betrayal",
              ]),
              finalAnswer:
                "Instituted the Lord's Supper and predicted his betrayal",
              steps: [
                ["Give the first act.", "Lord's Supper instituted.", "B1"],
                ["Give the second act.", "Predicted betrayal.", "B1"],
              ],
            }),
            bq({
              key: "cre10b-pass-07",
              difficulty: "standard",
              prompt:
                "Explain why Jesus' death is called a 'sacrifice' rather than a defeat.",
              answer: text([
                "Jesus willingly laid down his life to take away humanity's sins — like the Passover lamb; his death was God's plan for redemption, not a military or political defeat",
                "willing death for sins, God's plan for redemption, like the Passover lamb",
              ]),
              finalAnswer:
                "A willing sacrifice for sin that fulfilled God's plan of redemption — not a defeat",
              steps: [
                [
                  "Explain the willing sacrifice.",
                  "Died for humanity's sins.",
                  "M1",
                ],
                [
                  "Contrast with defeat.",
                  "God's plan, not failure.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-pass-08",
              "standard",
              "Who was Joseph of Arimathea, and what did he do?",
              text([
                "a member of the Sanhedrin who asked Pilate for Jesus' body and laid it in his own tomb",
                "a council member who buried Jesus in his tomb",
              ]),
              "A Sanhedrin member who gave Jesus his tomb",
              ["Recall Joseph of Arimathea."],
            ),
            q1(
              "cre10b-pass-09",
              "standard",
              "What did the Roman centurion declare at the crucifixion?",
              text([
                "'Truly this was the Son of God' — recognising Jesus' divine identity even in death",
                "'This was the Son of God'",
              ]),
              "'Truly this was the Son of God'",
              ["Recall the centurion's confession."],
            ),
            q1(
              "cre10b-pass-10",
              "standard",
              "Why is Jesus called the 'Lamb of God'?",
              text([
                "because like the Passover lamb whose blood saved Israel, Jesus' death takes away the sin of the world",
                "his death takes away sin like the Passover lamb",
              ]),
              "Because his death takes away the sin of the world, like the Passover lamb",
              ["Connect to Passover imagery."],
            ),
            q1(
              "cre10b-pass-11",
              "standard",
              "What happened to Jesus' disciples after his arrest?",
              text([
                "they fled and scattered — Peter denied him three times; only John stayed near the cross",
                "they fled; Peter denied him",
              ]),
              "They fled and scattered — Peter denied him",
              ["Recall the disciples' response."],
            ),
            bq({
              key: "cre10b-pass-12",
              difficulty: "advanced",
              prompt:
                "Discuss the theological significance of Jesus' crucifixion for Christians.",
              answer: text([
                "the cross is the centre of Christian faith — it shows God's love in giving his Son for sinners; it achieves atonement, reconciling humanity to God; it fulfils Old Testament prophecy and the Passover; it demonstrates that salvation comes through Christ's sacrifice, not human effort",
                "God's love, atonement for sin, fulfilment of prophecy, salvation through Christ",
              ]),
              finalAnswer:
                "The cross shows God's love, achieves atonement for sin, fulfils prophecy and brings salvation through Christ",
              steps: [
                [
                  "Explain the atonement.",
                  "Reconciliation through Christ's sacrifice.",
                  "M1",
                ],
                [
                  "Explain fulfilment and salvation.",
                  "Prophecy fulfilled; salvation through Christ.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-pass-13",
              "foundation",
              "What did Jesus cry out on the cross just before dying?",
              mcq(
                ["'Father, forgive them' only", "'It is finished'", "'My God, why have you forsaken me' only", "'I am thirsty'"],
                1,
              ),
              "'It is finished'",
              ["His final cry was 'It is finished'.", "Recall the last words."],
            ),
            q1(
              "cre10b-pass-14",
              "standard",
              "Who sentenced Jesus to crucifixion?",
              mcq(
                ["Herod", "Pontius Pilate", "Caiaphas alone", "The Sanhedrin alone"],
                1,
              ),
              "Pontius Pilate",
              ["Pilate, the Roman governor, ordered the crucifixion.", "Recall the authority."],
            ),
            q1(
              "cre10b-pass-15",
              "standard",
              "What is 'atonement' in relation to the cross?",
              text([
                "the work by which Jesus' death reconciles humanity to God — covering and removing sin",
                "reconciliation of humanity to God through Christ's death",
              ]),
              "Reconciliation of humanity to God through Christ's death",
              ["Recall the meaning of atonement."],
            ),
            q1(
              "cre10b-pass-16",
              "advanced",
              "Evaluate the claim that 'Jesus' death proves he was a failure.'",
              text([
                "the claim is wrong — Jesus willingly gave his life to accomplish salvation; his death was God's plan, confirmed by resurrection; apparent defeat became the means of victory over sin and death",
                "wrong — death was God's plan; resurrection proved victory",
              ]),
              "Wrong — his death was God's plan, vindicated by resurrection",
              ["Evaluate the claim."],
            ),
            q1(
              "cre10b-pass-17",
              "foundation",
              "Between whom was Jesus crucified?",
              mcq(
                ["Two soldiers", "Two criminals", "Two priests", "Two disciples"],
                1,
              ),
              "Two criminals",
              ["He was crucified between two criminals.", "Recall the detail."],
            ),
            q1(
              "cre10b-pass-18",
              "foundation",
              "What happened to Peter after Jesus' arrest?",
              text([
                "he denied knowing Jesus three times before the rooster crowed, as Jesus predicted",
                "he denied Jesus three times",
              ]),
              "Peter denied Jesus three times",
              ["Recall Peter's denial."],
            ),
            q1(
              "cre10b-pass-19",
              "standard",
              "Why did Jesus pray in Gethsemane?",
              text([
                "he was troubled about the suffering ahead yet submitted to God's will — 'not my will, but yours be done'",
                "to submit to God's will despite suffering",
              ]),
              "To submit to God's will despite the suffering ahead",
              ["Recall Gethsemane prayer."],
            ),
            q1(
              "cre10b-pass-20",
              "advanced",
              "Discuss how the passion reveals both God's love and human sin.",
              text([
                "God's love: he gave his own Son to die for sinners; human sin: people rejected and crucified the Son of God — the same people he came to save; the cross exposes both the depth of divine love and the depth of human rebellion",
                "God gave his Son (love); people rejected him (sin)",
              ]),
              "The cross reveals God's love in giving his Son and human sin in rejecting him",
              ["Weigh both truths."],
            ),
            bq({
              key: "cre10b-pass-21",
              difficulty: "standard",
              prompt: "Name two events of Jesus' final week in order.",
              answer: text([
                "the Last Supper, then arrest in Gethsemane, then trials, then crucifixion — any two in order",
                "e.g. Last Supper then crucifixion",
              ]),
              finalAnswer:
                "e.g. Last Supper → arrest → trials → crucifixion (any two in order)",
              steps: [
                ["Give two events.", "Any two from the passion.", "B1"],
                ["Check the order.", "Events must be in correct sequence.", "B1"],
              ],
            }),
            q1(
              "cre10b-pass-22",
              "foundation",
              "What was Golgotha?",
              mcq(
                ["A temple in Jerusalem", "The place of crucifixion outside Jerusalem", "A mountain in Galilee", "The Sanhedrin's hall"],
                1,
              ),
              "The place of crucifixion outside Jerusalem",
              ["Golgotha = place of the skull.", "Recall the location."],
            ),
            q1(
              "cre10b-pass-23",
              "advanced",
              "Why did the darkness during the crucifixion matter?",
              text([
                "it signified God's judgment on sin being borne by Jesus, and the cosmic significance of his death",
                "signified judgment on sin borne by Jesus",
              ]),
              "It signified God's judgment on sin being borne by Jesus",
              ["Interpret the darkness."],
            ),
          ],
        }),
        makeConcept({
          slug: "resurrection-ascension-and-pentecost",
          title: "Resurrection, ascension and Pentecost",
          summary:
            "Describe Jesus' resurrection, appearances, ascension and the coming of the Holy Spirit at Pentecost.",
          lesson: {
            objectives: [
              "Describe the discovery of the empty tomb",
              "Explain Jesus' resurrection appearances and their significance",
              "Describe the ascension and Pentecost",
            ],
            explanation: [
              "On the third day after his death, Jesus rose from the dead — the central event of the Christian faith. Early on Sunday morning, women who came to anoint the body found the tomb empty. Angels announced, 'He is not here; he has risen.' Jesus then appeared alive to Mary Magdalene, to the disciples on the road to Emmaus, to the ten disciples in the locked room, and to others — over forty days in all.",
              "The resurrection appearances proved Jesus had conquered death — he was not a ghost or a spirit but physically risen. They transformed the disciples from fearful deserters into bold witnesses. Jesus showed them his wounds, ate with them and commissioned them: 'Go into all the world and make disciples of all nations.' The resurrection confirmed everything he taught and opened the way to forgiveness and new life for believers.",
              "After forty days, Jesus led his disciples to the Mount of Olives and ascended into heaven in their sight. Angels promised he would return the same way. Before ascending he promised the Holy Spirit — 'you will receive power when the Holy Spirit comes upon you.' Ten days later, at Pentecost, the Spirit came upon the believers as wind and fire, and they began speaking in languages, launching the Christian mission to the world.",
              "The resurrection, ascension and Pentecost form the climax of God's plan: the Son conquered death, returned to the Father in glory, and sent the Spirit to indwell and empower his church. Christians celebrate Easter for the resurrection, Ascension Day for Jesus' return to heaven, and Pentecost for the Spirit's coming — three events that together launch the mission of the church.",
            ],
            keyFacts: [
              {
                title: "Empty tomb",
                statement:
                  "Women found the tomb empty; angels announced Jesus had risen.",
              },
              {
                title: "Appearances",
                statement:
                  "Jesus appeared alive to Mary, disciples and others over 40 days.",
              },
              {
                title: "Ascension",
                statement:
                  "Jesus ascended into heaven from the Mount of Olives; promised to return.",
              },
              {
                title: "Pentecost",
                statement:
                  "The Holy Spirit came as wind and fire; disciples spoke in languages.",
              },
            ],
            workedExample: {
              problem:
                "Why was Jesus' resurrection so important to the disciples' faith and mission?",
              steps: [
                "The resurrection proved Jesus was who he claimed — the Son of God who conquered death.",
                "It turned fearful disciples into bold witnesses and launched the mission.",
              ],
              answer:
                "The resurrection proved Jesus' divine identity and turned the disciples into bold witnesses of the gospel.",
            },
            commonMistakes: [
              "Thinking Jesus' body was stolen — the tomb was empty because he rose",
              "Believing resurrection was only spiritual — Jesus physically appeared and ate",
              "Confusing ascension (Jesus to heaven) with Pentecost (Spirit to earth)",
              "Thinking Pentecost was the same as the resurrection — resurrection was Jesus, Pentecost was the Spirit",
            ],
            realLifeLink:
              "Kenyan Christians celebrate Easter, Ascension Day and Pentecost every year — the resurrection is why Christians have hope that death is not the end.",
            diagrams: [resurrectionFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Empty tomb",
              statement:
                "Women found the tomb empty on the third day.",
            },
            {
              kind: "principle",
              title: "Resurrection",
              statement:
                "Jesus physically rose from death — the foundation of Christian faith.",
            },
            {
              kind: "convention",
              title: "Ascension",
              statement:
                "Jesus ascended into heaven; promised to return.",
            },
            {
              kind: "principle",
              title: "Pentecost",
              statement:
                "The Holy Spirit came to empower the church for mission.",
            },
          ],
          questions: [
            q1(
              "cre10b-res-01",
              "foundation",
              "On which day did Jesus rise from the dead?",
              mcq(["First day", "Third day", "Seventh day", "Fortieth day"], 1),
              "Third day",
              ["Jesus rose on the third day.", "Recall the timing."],
            ),
            q1(
              "cre10b-res-02",
              "foundation",
              "Who first discovered the empty tomb?",
              mcq(
                ["The disciples", "Women followers of Jesus", "The apostles", "Pilate"],
                1,
              ),
              "Women followers of Jesus",
              ["Women came to anoint the body and found the tomb empty.", "Recall who came."],
            ),
            q1(
              "cre10b-res-03",
              "foundation",
              "Study the flow chart. Which event comes after the resurrection appearances?",
              mcq(
                ["The crucifixion", "The ascension", "The birth", "The temptation"],
                1,
              ),
              "The ascension",
              [
                "After appearances and commission came ascension.",
                "Read the sequence.",
              ],
              flow("After the resurrection", [
                ["Empty tomb", "Women find it empty."],
                ["Appearances", "Jesus appears alive to many."],
                ["Commission", "Make disciples of all nations."],
                ["?", "Jesus ascends into heaven."],
                ["Pentecost", "Spirit comes; mission launches."],
              ]),
            ),
            q1(
              "cre10b-res-04",
              "foundation",
              "How long did Jesus appear to his disciples after the resurrection?",
              mcq(["Three days", "Forty days", "Seven weeks", "One year"], 1),
              "Forty days",
              ["Jesus appeared over forty days before ascending.", "Recall the period."],
            ),
            q1(
              "cre10b-res-05",
              "foundation",
              "Where did Jesus ascend into heaven?",
              mcq(
                ["Bethlehem", "The Mount of Olives", "Jericho", "Capernaum"],
                1,
              ),
              "The Mount of Olives",
              ["Jesus ascended from the Mount of Olives.", "Recall the place."],
            ),
            bq({
              key: "cre10b-res-06",
              difficulty: "standard",
              prompt: "Name two resurrection appearances of Jesus.",
              answer: text([
                "to Mary Magdalene at the tomb; to the disciples on the road to Emmaus; to the ten disciples in the locked room; to others — any two",
                "e.g. Mary Magdalene and the Emmaus disciples",
              ]),
              finalAnswer:
                "e.g. Mary Magdalene and the disciples on the road to Emmaus",
              steps: [
                ["Give one appearance.", "Any correct appearance.", "B1"],
                ["Give a second appearance.", "Any correct appearance.", "B1"],
              ],
            }),
            bq({
              key: "cre10b-res-07",
              difficulty: "standard",
              prompt:
                "Explain the difference between the ascension and Pentecost.",
              answer: text([
                "ascension is Jesus returning to heaven to be with the Father; Pentecost is the Holy Spirit coming down to empower the church — Jesus goes up, the Spirit comes down",
                "ascension = Jesus to heaven; Pentecost = Spirit to earth",
              ]),
              finalAnswer:
                "Ascension is Jesus returning to heaven; Pentecost is the Spirit coming to empower the church",
              steps: [
                ["Explain ascension.", "Jesus returns to heaven.", "M1"],
                ["Explain Pentecost.", "Spirit comes to empower church.", "A1"],
              ],
            }),
            q1(
              "cre10b-res-08",
              "standard",
              "What did the angels announce at the empty tomb?",
              text([
                "'He is not here; he has risen' — announcing Jesus' resurrection",
                "'He has risen'",
              ]),
              "'He is not here; he has risen'",
              ["Recall the angelic announcement."],
            ),
            q1(
              "cre10b-res-09",
              "standard",
              "What did Jesus commission his disciples to do before ascending?",
              text([
                "'Go into all the world and make disciples of all nations' — the Great Commission",
                "make disciples of all nations",
              ]),
              "Make disciples of all nations",
              ["Recall the Great Commission."],
            ),
            q1(
              "cre10b-res-10",
              "standard",
              "What happened at Pentecost?",
              text([
                "the Holy Spirit came upon the believers as wind and fire; they began speaking in languages and proclaiming the gospel",
                "Spirit came as wind and fire; disciples spoke in languages",
              ]),
              "The Holy Spirit came as wind and fire; disciples spoke in languages",
              ["Recall Pentecost."],
            ),
            q1(
              "cre10b-res-11",
              "standard",
              "Why did the resurrection appearances matter to the disciples?",
              text([
                "they proved Jesus was alive and had conquered death — turning fearful disciples into bold witnesses",
                "proved Jesus alive; turned disciples into witnesses",
              ]),
              "They proved Jesus was alive and turned disciples into bold witnesses",
              ["Explain the significance."],
            ),
            bq({
              key: "cre10b-res-12",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the resurrection for Christian faith and hope.",
              answer: text([
                "the resurrection proves Jesus is the Son of God who conquered death; it validates his teachings and atoning death; it gives believers hope of resurrection and eternal life; without it, Christianity would be false — 'if Christ has not been raised, your faith is futile'",
                "proves Jesus' identity, validates his death, gives hope of eternal life",
              ]),
              finalAnswer:
                "The resurrection proves Jesus' identity, validates his death, gives hope of eternal life and is essential to Christian faith",
              steps: [
                [
                  "Explain what resurrection proves.",
                  "Jesus' identity and victory over death.",
                  "M1",
                ],
                [
                  "Explain the hope it gives.",
                  "Eternal life; faith would be futile without it.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-res-13",
              "foundation",
              "How did Jesus appear to the disciples in the locked room?",
              mcq(
                [
                  "As a ghost",
                  "Physically — he showed his wounds and ate with them",
                  "Only in a dream",
                  "As an angel",
                ],
                1,
              ),
              "Physically — he showed his wounds and ate with them",
              ["Jesus physically appeared, not as a ghost.", "Recall the nature."],
            ),
            q1(
              "cre10b-res-14",
              "standard",
              "What did Jesus promise before ascending regarding the Holy Spirit?",
              text([
                "that the disciples would receive power when the Holy Spirit came upon them",
                "power when the Spirit comes",
              ]),
              "Power when the Holy Spirit comes",
              ["Recall the promise."],
            ),
            q1(
              "cre10b-res-15",
              "advanced",
              "Why is Pentecost called the birthday of the church?",
              text([
                "because the Holy Spirit came upon the believers and the church was empowered to preach the gospel to all nations — the church's mission began",
                "Spirit came; church empowered to preach to all nations",
              ]),
              "Because the Spirit empowered the church to preach to all nations",
              ["Explain the 'birthday' image."],
            ),
            q1(
              "cre10b-res-16",
              "advanced",
              "Evaluate the claim that 'the resurrection was only a spiritual experience, not physical.'",
              text([
                "the claim is wrong — Jesus physically appeared, ate food, showed wounds and was touched; Paul lists eyewitnesses; the resurrection was bodily, not merely spiritual",
                "wrong — Jesus physically appeared, ate and showed wounds",
              ]),
              "Wrong — Jesus physically appeared, ate and showed his wounds",
              ["Evaluate the claim."],
            ),
            q1(
              "cre10b-res-17",
              "foundation",
              "What did the women come to do at Jesus' tomb?",
              mcq(
                ["Steal the body", "Anoint his body with spices", "Pray all day", "Look for treasure"],
                1,
              ),
              "Anoint his body with spices",
              ["Women came to anoint the body.", "Recall their purpose."],
            ),
            q1(
              "cre10b-res-18",
              "foundation",
              "What is the 'Great Commission'?",
              text([
                "Jesus' command to his disciples to go into all the world and make disciples of all nations",
                "go and make disciples of all nations",
              ]),
              "Jesus' command to make disciples of all nations",
              ["Recall the commission."],
            ),
            q1(
              "cre10b-res-19",
              "standard",
              "What two symbols represented the Holy Spirit at Pentecost?",
              mcq(
                ["Wind and fire", "Dove and oil", "Water and bread", "Gold and silver"],
                0,
              ),
              "Wind and fire",
              ["Wind and fire symbolised the Spirit at Pentecost.", "Recall the symbols."],
            ),
            q1(
              "cre10b-res-20",
              "advanced",
              "Discuss how resurrection, ascension and Pentecost work together in God's plan.",
              text([
                "resurrection proves Jesus conquered death and is Lord; ascension returns him to the Father in glory; Pentecost sends the Spirit to apply his work in the church — together they complete the gospel: Christ's victory, his exaltation and the Spirit's empowering mission",
                "victory (resurrection), exaltation (ascension), empowering (Pentecost)",
              ]),
              "Resurrection = victory, ascension = exaltation, Pentecost = empowering mission",
              ["Synthesize the three events."],
            ),
            bq({
              key: "cre10b-res-21",
              difficulty: "standard",
              prompt: "State two ways the resurrection changed the disciples.",
              answer: text([
                "turned fear into bold witness; gave them certainty that Jesus was Lord and death was conquered; transformed them from deserters to founders of the church",
                "fear to bold witness; certainty of Jesus' lordship",
              ]),
              finalAnswer:
                "It turned fear into bold witness and gave certainty of Jesus' lordship",
              steps: [
                ["Give one change.", "Fear → bold witness.", "B1"],
                ["Give the second change.", "Certainty of lordship/victory.", "B1"],
              ],
            }),
            q1(
              "cre10b-res-22",
              "foundation",
              "On which mountain did Jesus ascend?",
              mcq(["Sinai", "The Mount of Olives", "Carmel", "Hermon"], 1),
              "The Mount of Olives",
              ["Jesus ascended from the Mount of Olives.", "Recall the mountain."],
            ),
            q1(
              "cre10b-res-23",
              "standard",
              "Why did the disciples meet together after the ascension?",
              text([
                "to pray and wait for the promised Holy Spirit, as Jesus commanded",
                "to pray and wait for the Spirit",
              ]),
              "To pray and wait for the promised Holy Spirit",
              ["Recall their activity."],
            ),
          ],
        }),
      ],
    },
    /* -------------------------------------------------------------- */
    /* Sub-strand 3: Christian Response to Social Issues               */
    /* -------------------------------------------------------------- */
    {
      slug: "christian-response-to-social-issues",
      title: "Christian Response to Social Issues",
      description:
        "Study how Christians should respond to youth challenges and care for God's creation.",
      concepts: [
        makeConcept({
          slug: "youth-challenges-peer-pressure-and-substance-abuse",
          title: "Youth challenges: peer pressure and substance abuse",
          summary:
            "Identify challenges facing young people — peer pressure, drugs, exam anxiety — and Christian responses.",
          lesson: {
            objectives: [
              "Identify major challenges facing youth today",
              "Explain how peer pressure and substance abuse work",
              "Describe biblical and practical Christian responses",
            ],
            explanation: [
              "Young people today face many pressures: peer pressure to conform, temptation to use drugs and alcohol, anxiety about exams and careers, sexual temptation, and the influence of social media. These challenges are real and can lead to addiction, broken relationships, poor decisions and spiritual compromise. Christians are not exempt — youth in church face the same pressures as those outside.",
              "Peer pressure is the influence of friends or groups to adopt their beliefs or behaviours. It can be positive — encouraging study, honesty and good values — or negative — pushing drugs, sexual immorality or cheating. Substance abuse (drugs, alcohol, tobacco) offers temporary escape but leads to addiction, health problems, financial waste and damaged relationships. The Bible warns against being 'drunk with wine' and calls believers to be self-controlled.",
              "Christian responses begin with identity: knowing you are created in God's image and called to holiness changes how you respond to pressure. Practical responses include choosing friends wisely, having the courage to say no, finding healthy outlets for stress, seeking help when needed, and accountability through church and family. Scripture provides boundaries — 'flee from sexual immorality', 'be self-controlled' — and promises God's strength in temptation.",
              "The church plays a vital role: youth groups, mentoring and honest teaching equip young people to resist pressure. Young Christians should also witness by living differently — their integrity in exams, their refusal of drugs and their purity in relationships can influence peers positively. Facing these challenges with faith, wisdom and community is part of growing into the maturity God intends for every young person.",
            ],
            keyFacts: [
              {
                title: "Challenges",
                statement:
                  "Peer pressure, substance abuse, exam anxiety, sexual temptation, media influence.",
              },
              {
                title: "Peer pressure",
                statement:
                  "Influence of friends/groups to conform — can be positive or negative.",
              },
              {
                title: "Substance abuse",
                statement:
                  "Drugs, alcohol, tobacco — temporary escape leading to addiction and harm.",
              },
              {
                title: "Response",
                statement:
                  "Identity in Christ, wise friends, courage to say no, accountability, God's strength.",
              },
            ],
            workedExample: {
              problem:
                "A student is offered drugs at a party by friends. What should a Christian do?",
              steps: [
                "Recognise this as peer pressure and a harmful substance.",
                "Refuse firmly, leave the situation, tell a trusted adult, and choose friends who honour God.",
              ],
              answer:
                "Refuse the drugs, leave, tell a trusted adult and choose better friends — God's strength helps resist temptation.",
            },
            commonMistakes: [
              "Thinking 'just this once' is harmless — substances lead to addiction",
              "Believing peer pressure is unavoidable — Christians can choose their friends",
              "Thinking Christians are immune to temptation — all face pressure",
              "Handling pressure alone — accountability and community help",
            ],
            realLifeLink:
              "Many Kenyan schools and churches run anti-drug campaigns and youth mentorship programmes precisely because these pressures affect every young person.",
            diagrams: [youthTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Peer pressure",
              statement:
                "Influence of friends or groups to conform to their beliefs or behaviours.",
            },
            {
              kind: "principle",
              title: "Identity",
              statement:
                "Knowing you are God's image-bearer strengthens resistance to pressure.",
            },
            {
              kind: "law",
              title: "Self-control",
              statement:
                "Scripture commands believers to be self-controlled and flee immorality.",
            },
            {
              kind: "principle",
              title: "Accountability",
              statement:
                "Community — church, family, mentors — helps youth resist pressure.",
            },
          ],
          questions: [
            q1(
              "cre10b-youth-01",
              "foundation",
              "What is peer pressure?",
              mcq(
                [
                  "Pressure from teachers to study",
                  "Influence of friends or groups to conform to their beliefs or behaviours",
                  "Pressure to win games",
                  "Pressure from parents only",
                ],
                1,
              ),
              "Influence of friends or groups to conform to their beliefs or behaviours",
              ["Recall the definition."],
            ),
            q1(
              "cre10b-youth-02",
              "foundation",
              "Which of these is a form of substance abuse?",
              mcq(
                ["Drinking clean water", "Using drugs or alcohol", "Reading the Bible", "Playing football"],
                1,
              ),
              "Using drugs or alcohol",
              ["Drugs, alcohol and tobacco are substances.", "Identify the abuse."],
            ),
            q1(
              "cre10b-youth-03",
              "foundation",
              "Study the table. Which challenge is matched correctly?",
              mcq(
                [
                  "Exam anxiety — choose better friends",
                  "Substance abuse — avoid harmful substances and seek help",
                  "Peer pressure — plant trees",
                  "Sexual temptation — study harder",
                ],
                1,
              ),
              "Substance abuse — avoid harmful substances and seek help",
              [
                "Match challenge to response.",
                "Read the table carefully.",
              ],
              youthTable,
            ),
            q1(
              "cre10b-youth-04",
              "foundation",
              "Name two challenges facing young people today.",
              text([
                "peer pressure, substance abuse (drugs/alcohol), exam and career anxiety, sexual temptation, social media influence",
                "peer pressure and substance abuse",
              ]),
              "Two challenges, e.g. peer pressure and substance abuse",
              ["List two correct challenges."],
            ),
            q1(
              "cre10b-youth-05",
              "foundation",
              "What does 'self-control' mean in the context of temptation?",
              mcq(
                [
                  "Controlling other people",
                  "Mastering one's own desires and impulses",
                  "Avoiding all friends",
                  "Ignoring problems",
                ],
                1,
              ),
              "Mastering one's own desires and impulses",
              ["Self-control is mastery over one's own desires.", "Recall the meaning."],
            ),
            bq({
              key: "cre10b-youth-06",
              difficulty: "standard",
              prompt: "State two negative effects of substance abuse.",
              answer: text([
                "addiction and health problems; damaged relationships and wasted money; poor academic performance and spiritual compromise",
                "addiction/health problems and damaged relationships",
              ]),
              finalAnswer:
                "Two effects, e.g. addiction/health problems and damaged relationships",
              steps: [
                ["Give one effect.", "Addiction, health, relationships.", "B1"],
                ["Give a second effect.", "Any other correct effect.", "B1"],
              ],
            }),
            bq({
              key: "cre10b-youth-07",
              difficulty: "standard",
              prompt:
                "Explain two ways Christians can resist negative peer pressure.",
              answer: text([
                "choose friends who honour God and positive influences; have courage to say no firmly and leave harmful situations; rely on God's strength and seek accountability",
                "choose good friends and have courage to say no",
              ]),
              finalAnswer:
                "Choose godly friends and have the courage to say no, relying on God's strength",
              steps: [
                ["Give one way.", "Choose good friends.", "B1"],
                ["Give the second way.", "Say no firmly; accountability.", "B1"],
              ],
            }),
            q1(
              "cre10b-youth-08",
              "standard",
              "Why can peer pressure be positive as well as negative?",
              text([
                "friends can encourage good behaviour — studying, honesty, church attendance — not just harmful things; the influence depends on the group",
                "friends can encourage good values too",
              ]),
              "Because friends can also encourage good behaviour and values",
              ["Explain both sides."],
            ),
            q1(
              "cre10b-youth-09",
              "standard",
              "What should a Christian do if they are struggling with temptation or addiction?",
              text([
                "admit the problem, seek help from trusted adults, church or counselling, pray for strength, and accept accountability",
                "seek help, pray, accept accountability",
              ]),
              "Admit it, seek help, pray and accept accountability",
              ["Give the Christian response."],
            ),
            q1(
              "cre10b-youth-10",
              "standard",
              "How does knowing you are created in God's image help resist peer pressure?",
              text([
                "it grounds your identity in God rather than in fitting in — you belong to God and can afford to be different",
                "identity in God frees you to be different",
              ]),
              "It grounds identity in God, freeing you to be different",
              ["Connect identity to resistance."],
            ),
            q1(
              "cre10b-youth-11",
              "standard",
              "Name two resources churches provide to help youth face challenges.",
              text([
                "youth groups and mentoring; honest teaching on temptation; counselling and accountability; positive peer fellowship",
                "youth groups and mentoring/counselling",
              ]),
              "Two resources, e.g. youth groups and counselling",
              ["Recall church support."],
            ),
            bq({
              key: "cre10b-youth-12",
              difficulty: "advanced",
              prompt:
                "Evaluate the attitude: 'Everyone drinks and takes drugs — I can't be different.'",
              answer: text([
                "the attitude is wrong — 'everyone' is an exaggeration and peer pressure is not destiny; Christians are called to be different and holy; choosing wisely and finding godly community makes resistance possible",
                "wrong — peer pressure is not destiny; Christians can choose differently",
              ]),
              finalAnswer:
                "Wrong — peer pressure is not destiny; Christians are called to be different and holy",
              steps: [
                ["Identify the flaw.", "Exaggeration; pressure is not destiny.", "M1"],
                ["Give the Christian answer.", "Called to holiness; choose community.", "A1"],
              ],
            }),
            q1(
              "cre10b-youth-13",
              "foundation",
              "What does the Bible command regarding self-control?",
              mcq(
                [
                  "Avoid all friends",
                  "Be self-controlled — master your desires",
                  "Ignore temptations",
                  "Only pray once",
                ],
                1,
              ),
              "Be self-controlled — master your desires",
              ["Scripture commands self-control.", "Recall the command."],
            ),
            q1(
              "cre10b-youth-14",
              "standard",
              "Why is 'just this once' dangerous thinking about drugs?",
              text([
                "because substances create dependence — 'just once' often leads to repeated use and addiction; the first use lowers the barrier",
                "first use lowers the barrier to addiction",
              ]),
              "Because first use lowers the barrier to repeated use and addiction",
              ["Explain the danger."],
            ),
            q1(
              "cre10b-youth-15",
              "standard",
              "How can a young Christian positively influence peers?",
              text([
                "by living with integrity — honesty in exams, refusal of drugs, purity in relationships — their different life can draw others to Christ",
                "live differently with integrity to influence peers",
              ]),
              "By living with integrity — a different life can draw others to Christ",
              ["Explain positive influence."],
            ),
            q1(
              "cre10b-youth-16",
              "advanced",
              "Discuss why Christian youth need both personal conviction and community support to resist pressure.",
              text([
                "personal conviction — identity in Christ and Scripture — gives the inner strength to say no; community — friends, mentors, church — provides accountability and encouragement when alone we fail",
                "conviction gives inner strength; community gives accountability",
              ]),
              "Personal conviction gives strength; community gives accountability",
              ["Weigh both elements."],
            ),
            q1(
              "cre10b-youth-17",
              "foundation",
              "What is 'accountability' in the Christian life?",
              mcq(
                [
                  "Doing whatever you want",
                  "Being answerable to trusted people who help you stay faithful",
                  "Blaming others",
                  "Avoiding responsibility",
                ],
                1,
              ),
              "Being answerable to trusted people who help you stay faithful",
              ["Accountability = answerable to trusted people.", "Recall the meaning."],
            ),
            q1(
              "cre10b-youth-18",
              "standard",
              "Name two healthy outlets for stress that Christians can use instead of substances.",
              text([
                "prayer and worship; exercise and sports; hobbies and creative activities; talking with trusted friends or counsellors",
                "prayer, exercise, hobbies, talking to trusted people",
              ]),
              "Two outlets, e.g. prayer and exercise",
              ["Give two healthy alternatives."],
            ),
            q1(
              "cre10b-youth-19",
              "standard",
              "What should you do if friends pressure you to cheat in an exam?",
              text([
                "refuse to cheat, maintain integrity, and possibly help friends understand why cheating dishonours God and self",
                "refuse; maintain integrity; witness by example",
              ]),
              "Refuse, maintain integrity and witness by example",
              ["Apply integrity to exams."],
            ),
            q1(
              "cre10b-youth-20",
              "advanced",
              "Evaluate the statement: 'Christian youth should avoid all non-Christian friends.'",
              text([
                "the statement is too extreme — Christians should avoid harmful influences and choose godly company, but they can also befriend non-believers to witness to them; wisdom and discernment are needed",
                "too extreme — avoid harmful friends but can witness to others",
              ]),
              "Too extreme — avoid harmful influences but can witness to non-believers",
              ["Evaluate with balance."],
            ),
            bq({
              key: "cre10b-youth-21",
              difficulty: "standard",
              prompt: "Give two biblical reasons to avoid substance abuse.",
              answer: text([
                "the body is the temple of the Holy Spirit — we must not damage it; Scripture commands self-control and sober-mindedness; substances lead to addiction and sin",
                "body is God's temple; command to be self-controlled",
              ]),
              finalAnswer:
                "Body is God's temple and Scripture commands self-control",
              steps: [
                ["Give the first reason.", "Body is God's temple.", "B1"],
                ["Give the second reason.", "Self-control command; addiction risk.", "B1"],
              ],
            }),
            q1(
              "cre10b-youth-22",
              "foundation",
              "What is 'social media influence' as a youth challenge?",
              mcq(
                [
                  "Only positive inspiration",
                  "Pressure from online content shaping values, body image and behaviour",
                  "No effect at all",
                  "Only for adults",
                ],
                1,
              ),
              "Pressure from online content shaping values, body image and behaviour",
              ["Social media can shape values and behaviour.", "Recall the challenge."],
            ),
            q1(
              "cre10b-youth-23",
              "standard",
              "How does prayer help a Christian facing temptation?",
              text([
                "it brings God's strength and guidance, helps resist temptation and keeps the believer close to God",
                "brings God's strength and guidance to resist",
              ]),
              "Prayer brings God's strength and guidance to resist temptation",
              ["Explain prayer's role."],
            ),
          ],
        }),
        makeConcept({
          slug: "christian-stewardship-of-creation",
          title: "Christian stewardship of creation",
          summary:
            "Explain the Christian responsibility to care for God's creation — the environment, resources and all life.",
          lesson: {
            objectives: [
              "Explain the biblical basis for environmental stewardship",
              "Describe practical ways Christians can care for creation",
              "Discuss the consequences of neglecting creation",
            ],
            explanation: [
              "Christian stewardship of creation begins in Genesis: God created the world and declared it 'very good,' then placed humans in the garden 'to work it and take care of it.' Humans are not owners of the earth but managers — stewards accountable to God for how they treat his creation. Every tree, river, animal and person belongs ultimately to God.",
              "Stewardship means using creation's resources wisely and protecting its health. This includes conserving water and electricity, reducing waste, planting trees, protecting wildlife, and avoiding pollution. It also means caring for the human community — the poor, the vulnerable and future generations. Christians believe creation care is not optional but a duty flowing from our love for the Creator.",
              "Neglecting creation has consequences: deforestation causes floods and soil erosion; pollution poisons water and air; climate change threatens food security and displaces communities. In Kenya, environmental degradation affects agriculture, water sources and wildlife. Christians are called to be part of the solution — modelling responsible living and advocating for policies that protect the environment.",
              "The Bible teaches that creation itself 'groans' under the weight of human sin and awaits redemption. Our care for creation is a foretaste of the renewed creation promised in Revelation — 'a new heaven and a new earth.' Christians who care for God's world demonstrate reverence for the Creator and hope in his ultimate restoration of all things.",
            ],
            keyFacts: [
              {
                title: "Basis",
                statement:
                  "Genesis: humans placed to 'work and take care of' creation.",
              },
              {
                title: "Stewardship",
                statement:
                  "We are managers, not owners — accountable to God.",
              },
              {
                title: "Care",
                statement:
                  "Conserve water/energy, reduce waste, plant trees, protect wildlife.",
              },
              {
                title: "Hope",
                statement:
                  "Creation awaits redemption — a new heaven and new earth.",
              },
            ],
            workedExample: {
              problem:
                "A school wants to plant trees as part of its Christian commitment. How does this express stewardship?",
              steps: [
                "Trees clean air, prevent soil erosion and provide habitat — caring for creation.",
                "Planting trees as worship of the Creator who made the world.",
              ],
              answer:
                "Planting trees expresses stewardship — caring for God's creation as accountable managers.",
            },
            commonMistakes: [
              "Thinking creation is ours to use and discard — we are stewards, not owners",
              "Believing only big industries harm the environment — individual choices matter",
              "Thinking environmental care is political, not spiritual — it flows from reverence for God",
              "Neglecting future generations — stewardship includes leaving a healthy world",
            ],
            realLifeLink:
              "Kenyan churches and schools participate in tree-planting campaigns and clean-up exercises — caring for creation is a practical expression of Christian faith.",
            diagrams: [creationFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Stewardship",
              statement:
                "Managing God's creation wisely as accountable caretakers.",
            },
            {
              kind: "principle",
              title: "Ownership",
              statement: "Everything belongs to God — we are managers, not owners.",
            },
            {
              kind: "principle",
              title: "Care",
              statement:
                "Protect water, air, soil, wildlife and future generations.",
            },
            {
              kind: "principle",
              title: "Hope",
              statement:
                "Creation awaits redemption — a new heaven and new earth.",
            },
          ],
          questions: [
            q1(
              "cre10b-stew-01",
              "foundation",
              "What does 'stewardship of creation' mean?",
              mcq(
                [
                  "Owning the earth absolutely",
                  "Caring for God's creation as accountable managers",
                  "Ignoring nature",
                  "Only using resources",
                ],
                1,
              ),
              "Caring for God's creation as accountable managers",
              ["Recall the definition."],
            ),
            q1(
              "cre10b-stew-02",
              "foundation",
              "Who placed humans in the garden 'to work it and take care of it'?",
              mcq(["No one", "God", "The animals", "Kings only"], 1),
              "God",
              ["God placed humans as stewards.", "Recall Genesis."],
            ),
            q1(
              "cre10b-stew-03",
              "foundation",
              "Study the flow chart. Which principle completes the missing step?",
              mcq(
                [
                  "Humans own the earth",
                  "We are accountable managers before God",
                  "Nature belongs to no one",
                  "God does not care about creation",
                ],
                1,
              ),
              "We are accountable managers before God",
              [
                "Stewards are accountable to God.",
                "Read the flow chart.",
              ],
              flow("Christian stewardship", [
                ["Creation is God's", "Everything belongs to God."],
                ["Humans are stewards", "Put in charge to care."],
                ["Care and conservation", "Protect resources."],
                ["?", "We answer to God for our care."],
              ]),
            ),
            q1(
              "cre10b-stew-04",
              "foundation",
              "Name two practical ways Christians can care for creation.",
              text([
                "conserve water and electricity; reduce waste and recycle; plant trees; protect wildlife; avoid pollution",
                "conserve water/energy and plant trees",
              ]),
              "Two ways, e.g. conserve water and plant trees",
              ["List two correct practices."],
            ),
            q1(
              "cre10b-stew-05",
              "foundation",
              "What does it mean that humans are 'stewards' rather than 'owners'?",
              mcq(
                [
                  "They can do whatever they want",
                  "They manage what belongs to God and are accountable for it",
                  "They own nothing at all",
                  "God abandoned creation",
                ],
                1,
              ),
              "They manage what belongs to God and are accountable for it",
              ["Steward = manager, not owner.", "Recall the distinction."],
            ),
            bq({
              key: "cre10b-stew-06",
              difficulty: "standard",
              prompt: "State two consequences of environmental neglect in Kenya.",
              answer: text([
                "deforestation causing floods and soil erosion; water pollution affecting health; climate change threatening food security and displacing communities",
                "floods/soil erosion and water pollution/food insecurity",
              ]),
              finalAnswer:
                "Two consequences, e.g. floods/soil erosion and water pollution",
              steps: [
                ["Give one consequence.", "Floods, pollution, food insecurity.", "B1"],
                ["Give a second consequence.", "Any other correct effect.", "B1"],
              ],
            }),
            bq({
              key: "cre10b-stew-07",
              difficulty: "standard",
              prompt:
                "Explain the biblical basis for Christians caring for the environment.",
              answer: text([
                "Genesis shows God created the world as 'very good' and placed humans to work it and take care of it; since everything belongs to God, our care for creation is an act of worship and stewardship before him",
                "God created it good and entrusted it to humans as stewards",
              ]),
              finalAnswer:
                "God created the world and entrusted it to humans as stewards to care for",
              steps: [
                [
                  "Give the Genesis basis.",
                  "Created good; humans to care.",
                  "M1",
                ],
                [
                  "Explain the implication.",
                  "Care is worship/stewardship before God.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-stew-08",
              "standard",
              "Why is conservation of water and electricity an act of Christian stewardship?",
              text([
                "because resources are God's gifts entrusted to us — wasting them dishonours the Giver and harms others who lack them",
                "resources are God's gifts; wasting them dishonours God and harms others",
              ]),
              "Because resources are God's gifts and wasting them harms others",
              ["Connect conservation to stewardship."],
            ),
            q1(
              "cre10b-stew-09",
              "standard",
              "What does 'creation groans' mean in Romans 8?",
              text([
                "creation suffers under human sin and awaits redemption — it longs for the renewal God will bring",
                "creation suffers under sin and awaits renewal",
              ]),
              "Creation suffers under human sin and awaits redemption",
              ["Explain the 'groaning'."],
            ),
            q1(
              "cre10b-stew-10",
              "standard",
              "How does caring for creation include caring for people?",
              text([
                "because environmental harm — pollution, drought, deforestation — hits the poor and vulnerable hardest; justice to people and care for earth go together",
                "harm hits the poor hardest; justice to people and earth together",
              ]),
              "Because environmental harm hits the poor hardest — people and earth together",
              ["Link people and planet."],
            ),
            q1(
              "cre10b-stew-11",
              "standard",
              "Name two ways a Kenyan church or school can practise stewardship.",
              text([
                "tree-planting campaigns; clean-up exercises; conserving water/energy; teaching creation care; supporting conservation projects",
                "tree planting and clean-ups",
              ]),
              "Two ways, e.g. tree-planting and clean-ups",
              ["Give local examples."],
            ),
            bq({
              key: "cre10b-stew-12",
              difficulty: "advanced",
              prompt:
                "Discuss the connection between loving God and caring for creation.",
              answer: text([
                "loving God includes loving what he made — creation reflects his character; care for creation is worship of the Creator; neglecting creation dishonours God who declared it 'very good'",
                "caring for creation honours the Creator whose work is 'very good'",
              ]),
              finalAnswer:
                "Caring for creation honours the Creator — love for God includes love for what he made",
              steps: [
                [
                  "Explain the connection.",
                  "Creation reflects God; care is worship.",
                  "M1",
                ],
                [
                  "Give the conclusion.",
                  "Neglect dishonours the Creator.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10b-stew-13",
              "foundation",
              "What did God declare about creation in Genesis?",
              mcq(
                [
                  "It was bad",
                  "It was 'very good'",
                  "It was unfinished",
                  "It was cursed",
                ],
                1,
              ),
              "It was 'very good'",
              ["God declared creation 'very good'.", "Recall Genesis."],
            ),
            q1(
              "cre10b-stew-14",
              "advanced",
              "Why should Christians care about future generations regarding the environment?",
              text([
                "because stewardship includes leaving a healthy world for those who come after us — we borrow the earth from our children",
                "we borrow the earth from future generations",
              ]),
              "Because we borrow the earth from future generations",
              ["Explain intergenerational duty."],
            ),
            q1(
              "cre10b-stew-15",
              "standard",
              "What is 'pollution' and why does it violate stewardship?",
              text([
                "contaminating air, water or soil with harmful substances; it harms God's creatures and people and degrades the good creation entrusted to us",
                "contaminating air/water/soil; harms creation and people",
              ]),
              "Contaminating air, water or soil — harms creation and people",
              ["Define pollution and its violation."],
            ),
            q1(
              "cre10b-stew-16",
              "advanced",
              "Evaluate: 'Environmental care is a political issue, not a Christian one.'",
              text([
                "the claim is wrong — creation care flows from the biblical doctrine of stewardship; Christians should engage both personally (conserving resources) and advocate for just environmental policies",
                "wrong — stewardship is biblical; Christians engage personally and politically",
              ]),
              "Wrong — creation care is biblical stewardship, not merely political",
              ["Evaluate the claim."],
            ),
            q1(
              "cre10b-stew-17",
              "foundation",
              "What does 'recycling' mean as a stewardship practice?",
              mcq(
                [
                  "Throwing things away",
                  "Reusing materials to reduce waste",
                  "Buying more",
                  "Burning rubbish",
                ],
                1,
              ),
              "Reusing materials to reduce waste",
              ["Recycling reduces waste.", "Recall the practice."],
            ),
            q1(
              "cre10b-stew-18",
              "standard",
              "How does planting trees express Christian faith?",
              text([
                "as an act of worship to the Creator — caring for his creation, improving the environment and providing for future generations",
                "worship of the Creator through caring for creation",
              ]),
              "As worship of the Creator through caring for creation",
              ["Link trees to worship."],
            ),
            q1(
              "cre10b-stew-19",
              "standard",
              "What does Revelation promise about the future of creation?",
              text([
                "'a new heaven and a new earth' — God's renewal of all creation in the age to come",
                "a new heaven and new earth",
              ]),
              "A new heaven and a new earth",
              ["Recall the promise."],
            ),
            q1(
              "cre10b-stew-20",
              "advanced",
              "Discuss why individual choices matter in environmental stewardship, even when big industries pollute more.",
              text([
                "individual choices — conserving water, reducing waste, planting trees — collectively make a large difference; they also model faith to others and shape community habits; stewardship begins with personal responsibility",
                "collective individual choices matter and model faith",
              ]),
              "Individual choices collectively matter and model Christian faith",
              ["Argue for personal responsibility."],
            ),
            bq({
              key: "cre10b-stew-21",
              difficulty: "standard",
              prompt: "Name two ways Christians should respond to environmental problems.",
              answer: text([
                "personal conservation — conserve resources, reduce waste; community action — tree planting, clean-ups; advocacy — support policies protecting the environment",
                "personal conservation and community action/advocacy",
              ]),
              finalAnswer:
                "Personal conservation and community action/advocacy for the environment",
              steps: [
                ["Give one response.", "Personal conservation.", "B1"],
                ["Give the second response.", "Community action or advocacy.", "B1"],
              ],
            }),
            q1(
              "cre10b-stew-22",
              "foundation",
              "What is 'deforestation'?",
              mcq(
                [
                  "Planting more trees",
                  "Cutting down forests, leading to soil erosion and floods",
                  "Cleaning rivers",
                  "Saving wildlife",
                ],
                1,
              ),
              "Cutting down forests, leading to soil erosion and floods",
              ["Deforestation = cutting forests.", "Recall the term."],
            ),
            q1(
              "cre10b-stew-23",
              "foundation",
              "Why is the environment called 'God's good creation'?",
              text([
                "because God made it and declared it 'very good' — it reflects his wisdom and goodness and belongs to him",
                "God made it and declared it very good",
              ]),
              "Because God made it and declared it 'very good'",
              ["Recall God's verdict."],
            ),
            q1(
              "cre10b-stew-24",
              "advanced",
              "Discuss how stewardship of creation relates to the Christian hope of renewal.",
              text([
                "our care for creation now anticipates the 'new heaven and new earth'; redeeming people goes hand in hand with redeeming the world; caring for creation is participating in God's restoration project",
                "caring now anticipates the new creation; participating in God's restoration",
              ]),
              "Our care now anticipates the new creation — participating in God's restoration",
              ["Connect stewardship to hope."],
            ),
          ],
        }),
      ],
    },
  ],
};
