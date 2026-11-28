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

/* KICD Grade 10 Christian Religious Education — expansion strand A.
 * Covers gaps not in the existing strands: David and Solomon, the
 * prophets, parables and miracles, the passion and resurrection, the
 * church in Kenya, and contemporary moral challenges. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const davidFlow = flow(
  "The life of King David",
  [
    ["Anointed by Samuel", "God sends Samuel to anoint the young shepherd David."],
    ["Defeats Goliath", "David kills the Philistine giant with a sling and a stone."],
    ["King of Israel", "David unites the tribes and captures Jerusalem as his capital."],
    ["Covenant with God", "God promises David an everlasting dynasty (2 Samuel 7)."],
    ["Psalmist king", "David writes many psalms and is called a man after God's own heart."],
  ],
  { caption: "David rose from shepherd to king through God's calling." },
);

const prophetTable = table(
  ["Prophet", "Main message"],
  [
    ["Isaiah", "The Messiah would be born; the suffering servant"],
    ["Amos", "God hates injustice and demands justice for the poor"],
    ["Hosea", "Israel's unfaithfulness; God's faithful love"],
    ["Jeremiah", "Judgement on Judah; promise of a new covenant"],
    ["Jonah", "God's mercy extends even to enemies like Nineveh"],
  ],
  "Some Old Testament prophets and their messages",
);

const parableTable = table(
  ["Parable", "Teaching"],
  [
    ["Good Samaritan", "Love your neighbour even across barriers"],
    ["Prodigal Son", "God forgives and restores repentant sinners"],
    ["Mustard Seed", "The kingdom grows from small beginnings"],
    ["Lost Sheep", "God seeks and rejoices over every sinner who returns"],
    ["Rich Fool", "Do not store treasures on earth"],
  ],
  "Some parables of Jesus and their lessons",
);

const passionFlow = flow(
  "The passion and resurrection of Jesus",
  [
    ["Last Supper", "Jesus shares the Passover meal and institutes the Lord's Supper."],
    ["Arrest and trials", "Judas betrays Jesus; he is tried before Jewish and Roman authorities."],
    ["Crucifixion", "Jesus is executed on a cross at Golgotha, dying for the sins of the world."],
    ["Burial", "His body is placed in a tomb guarded by soldiers."],
    ["Resurrection", "On the third day Jesus rises from death, conquering sin and death."],
  ],
  { caption: "The death and resurrection are the heart of the Christian gospel." },
);

const churchTable = table(
  ["Church type", "Examples"],
  [
    ["Catholic", "Roman Catholic Church — sacraments, pope, priests"],
    ["Anglican", "Church of the Province of Kenya (CPK)"],
    ["Protestant", "PCEA, Methodist, Presbyterian, Pentecostal churches"],
    ["African Instituted", "PCC, D.O.R, MCS — rooted in African culture"],
  ],
  "Major Christian denominations in Kenya",
);

const challengeTable = table(
  ["Challenge", "Christian response"],
  [
    ["Corruption", "Honesty, integrity and accountability"],
    ["Drug abuse", "Discipline, healthy choices, church counselling"],
    ["Environmental degradation", "Stewardship of God's creation"],
    ["Exam malpractice", "Honesty even under pressure"],
    ["Early marriage", "Protecting young people's dignity and education"],
  ],
  "Contemporary moral challenges and Christian responses",
);

/* ================================================================== */
/* Strand A: Biblical Story and Kenyan Society                         */
/* ================================================================== */

export const cre10ExpandA: StrandSeed = {
  slug: "biblical-story-and-kenyan-society",
  title: "Biblical Story and Kenyan Society",
  subStrands: [
    {
      slug: "kings-and-prophets",
      title: "Kings and Prophets",
      description:
        "Study the reign of David and Solomon and the messages of the Old Testament prophets.",
      concepts: [
        makeConcept({
          slug: "david-and-solomon-kingship",
          title: "David and Solomon: Israel's golden age",
          summary:
            "Describe the reigns of David and Solomon — God's covenant with David, the building of the Temple and the divided kingdom.",
          lesson: {
            objectives: [
              "Describe David's rise to kingship and his relationship with God",
              "Explain Solomon's wisdom, building projects and later failures",
              "State the significance of the Davidic covenant and the divided kingdom",
            ],
            explanation: [
              "David was a shepherd boy from Bethlehem whom God chose and Samuel anointed as king while Saul still reigned. David's early fame came from defeating the Philistine giant Goliath. After Saul's death, the tribes of Israel united under David, who captured Jerusalem and made it his capital — the City of David. David brought the ark of the covenant to Jerusalem and established a kingdom God blessed.",
              "David's greatest achievement was spiritual: he was 'a man after God's own heart.' God made an everlasting covenant with him, promising that his descendant would rule forever (2 Samuel 7). Yet David was also human — he sinned with Bathsheba and arranged her husband's death. The prophet Nathan confronted him, and David repented deeply, showing that true repentance restores relationship with God.",
              "Solomon, David's son, succeeded him and asked God for wisdom rather than riches — and received both. His wisdom was legendary, shown in the judgment between two mothers claiming one child. Solomon expanded Israel's trade, built fortified cities and constructed the magnificent First Temple in Jerusalem, the centre of Israel's worship.",
              "Solomon's later years brought trouble: his foreign wives led him into idolatry, his heavy taxes burdened the people, and his son Rehoboam's harsh rule caused the kingdom to split — ten northern tribes became Israel and two southern tribes (Judah and Benjamin) became Judah. David's dynasty continued in Judah, and the promise of an everlasting king pointed forward to Jesus Christ.",
            ],
            keyFacts: [
              {
                title: "David",
                statement:
                  "Shepherd from Bethlehem, anointed by Samuel, killed Goliath, united Israel, captured Jerusalem.",
              },
              {
                title: "Davidic covenant",
                statement:
                  "God promised David an everlasting dynasty — fulfilled ultimately in Christ.",
              },
              {
                title: "Solomon",
                statement:
                  "Son of David; asked for wisdom; built the First Temple; his kingdom later divided.",
              },
              {
                title: "Divided kingdom",
                statement:
                  "After Solomon, Israel (north, 10 tribes) and Judah (south, 2 tribes) split.",
              },
            ],
            workedExample: {
              problem:
                "A student asks: 'Why is David called a man after God's own heart even though he committed serious sins?'",
              steps: [
                "David's heart was turned toward God — he sought God, repented sincerely and wrote psalms.",
                "His sin with Bathsheba was real, but he repented when Nathan confronted him (Psalm 51).",
              ],
              answer:
                "Because his fundamental loyalty and repentance were toward God, not away from him.",
            },
            commonMistakes: [
              "Thinking David was perfect — he sinned seriously but repented",
              "Confusing the united kingdom (David, Solomon) with the divided kingdom (after Solomon)",
              "Thinking Solomon only asked for wisdom — he received wisdom plus riches and honour",
              "Forgetting that the promise to David pointed forward to Jesus, the eternal King",
            ],
            realLifeLink:
              "Kenyan leaders often cite David and Solomon: David shows that God raises leaders from humble beginnings (a shepherd boy), while Solomon warns that wisdom without obedience leads to downfall.",
            diagrams: [davidFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "David's origin",
              statement: "A shepherd from Bethlehem, anointed by Samuel.",
            },
            {
              kind: "convention",
              title: "Davidic covenant",
              statement:
                "God promised David's dynasty would endure forever.",
            },
            {
              kind: "convention",
              title: "Solomon's Temple",
              statement:
                "Solomon built the First Temple in Jerusalem as God's house.",
            },
            {
              kind: "principle",
              title: "Repentance",
              statement:
                "True repentance, as David modelled, restores relationship with God.",
            },
          ],
          questions: [
            q1(
              "cre10a-kings-01",
              "foundation",
              "Who anointed David as king of Israel?",
              mcq(["Nathan", "Samuel", "Saul", "Solomon"], 1),
              "Samuel",
              ["Samuel was sent by God to anoint David.", "Recall the anointing."],
            ),
            q1(
              "cre10a-kings-02",
              "foundation",
              "Which Philistine giant did David defeat as a young man?",
              mcq(["Goliath", "Gad", "Absalom", "Doeg"], 0),
              "Goliath",
              ["David killed Goliath with a sling and a stone.", "Recall the story."],
            ),
            q1(
              "cre10a-kings-03",
              "foundation",
              "Which city did David capture and make his capital?",
              mcq(["Bethlehem", "Hebron", "Jerusalem", "Samaria"], 2),
              "Jerusalem",
              ["David captured Jerusalem, the City of David.", "Recall the capital."],
            ),
            q1(
              "cre10a-kings-04",
              "foundation",
              "What did Solomon ask God for above all else?",
              mcq(["Long life", "Wealth", "Wisdom", "Victory in war"], 2),
              "Wisdom",
              ["Solomon asked for wisdom to govern well.", "Recall 1 Kings 3."],
            ),
            q1(
              "cre10a-kings-05",
              "foundation",
              "What great building project is Solomon famous for?",
              mcq([
                "The Great Wall",
                "The First Temple in Jerusalem",
                "The Tower of Babel",
                "The Tabernacle",
              ], 1),
              "The First Temple in Jerusalem",
              ["Solomon built the First Temple.", "Recall his building work."],
            ),
            q1(
              "cre10a-kings-06",
              "foundation",
              "Who was Solomon's mother?",
              mcq(["Ruth", "Bathsheba", "Rahab", "Michal"], 1),
              "Bathsheba",
              ["Bathsheba was David's wife and Solomon's mother.", "Recall the family."],
            ),
            q1(
              "cre10a-kings-07",
              "foundation",
              "Who visited King Solomon with gifts and tested his wisdom?",
              mcq([
                "The Queen of Sheba",
                "The Queen of Egypt",
                "Deborah",
                "Esther",
              ], 0),
              "The Queen of Sheba",
              ["The Queen of Sheba came to test and honour Solomon.", "Recall the visit."],
            ),
            q1(
              "cre10a-kings-08",
              "foundation",
              "How did the kingdom split after Solomon's death?",
              mcq([
                "Into two equal halves under one king",
                "Ten tribes formed Israel; two tribes formed Judah",
                "All tribes united under Rehoboam",
                "The Philistines took over",
              ], 1),
              "Ten tribes formed Israel; two tribes formed Judah",
              ["The kingdom divided into Israel (north) and Judah (south).", "Recall the division."],
            ),
            q1(
              "cre10a-kings-09",
              "standard",
              "Study the flow chart. Which of the following completes the missing event?",
              mcq(
                [
                  "Flight to Egypt",
                  "King of united Israel",
                  "Building the Temple",
                  "Divided kingdom",
                ],
                1,
              ),
              "King of united Israel",
              ["The missing step is David becoming king of united Israel.", "Order the events."],
              flow("The life of David", [
                ["Anointed by Samuel", "God sends Samuel to anoint David."],
                ["Defeats Goliath", "David kills the Philistine giant."],
                ["?", "David unites the tribes and captures Jerusalem."],
                ["Covenant with God", "God promises an everlasting dynasty."],
              ]),
            ),
            q1(
              "cre10a-kings-10",
              "standard",
              "Why was David called 'a man after God's own heart'?",
              text([
                "his heart was turned toward God — he sought God, worshipped him and repented sincerely, as shown in the Psalms and his repentance after sin with Bathsheba",
                "he loved and obeyed God sincerely and repented when he sinned",
              ]),
              "Because his heart was sincerely turned toward God and he repented when he sinned",
              ["Define the phrase and link to repentance.", "Recall 1 Samuel 13:14."],
            ),
            q1(
              "cre10a-kings-11",
              "standard",
              "Explain how the prophet Nathan helped David after his sin with Bathsheba.",
              text([
                "Nathan confronted David with a parable about a rich man stealing a poor man's lamb; David condemned the man, then Nathan said 'You are the man' — leading David to repent (Psalm 51)",
                "Nathan confronted David's sin and David repented deeply",
              ]),
              "Nathan confronted David with a parable, and David repented (Psalm 51)",
              ["Describe Nathan's confrontation and David's repentance.", "Recall 2 Samuel 12."],
            ),
            q1(
              "cre10a-kings-12",
              "standard",
              "Describe two ways Solomon's reign showed his wisdom.",
              text([
                "he asked God for wisdom rather than riches; he judged fairly between two mothers claiming one child; he wrote proverbs and songs",
                "asked for wisdom and gave the wise judgment between the two mothers",
              ]),
              "Two examples: asking for wisdom and the judgment between the two mothers",
              ["Give two correct examples.", "Recall 1 Kings 3-4."],
            ),
            q1(
              "cre10a-kings-13",
              "standard",
              "Why did Solomon's kingdom eventually decline?",
              text([
                "his many foreign wives led him into idolatry; heavy taxes burdened the people; his son Rehoboam's harsh rule caused the kingdom to split",
                "idolatry, heavy taxes and Rehoboam's harsh rule",
              ]),
              "Idolatry through foreign wives, heavy taxes and Rehoboam's harsh rule",
              ["Name at least two correct causes.", "Recall 1 Kings 11-12."],
            ),
            bq({
              key: "cre10a-kings-14",
              difficulty: "standard",
              prompt:
                "State two things God gave Solomon besides wisdom, and one problem that later marked his reign.",
              answer: text([
                "riches and long life; the problem was idolatry through foreign wives (or heavy taxes, or the kingdom splitting after his death)",
                "riches and honour; problem: idolatry",
              ]),
              finalAnswer:
                "e.g. riches and long life; problem: idolatry through foreign wives",
              steps: [
                [
                  "God gave Solomon wisdom, riches, honour and long life (1 Kings 3:13).",
                  "Name any two besides wisdom.",
                  "A1",
                ],
                [
                  "Solomon's foreign wives led him into idolatry; also heavy taxes and the kingdom's division after his death.",
                  "Identify one correct problem.",
                  "A1",
                ],
              ],
              notes: ["Accept any two of: riches, honour, long life."],
            }),
            q1(
              "cre10a-kings-15",
              "standard",
              "Compare David and Solomon in one sentence each: what each is best known for.",
              text([
                "David — united Israel, captured Jerusalem and was 'a man after God's own heart'; Solomon — asked for wisdom and built the First Temple",
                "David united Israel; Solomon built the Temple",
              ]),
              "David united Israel and loved God; Solomon built the Temple and ruled wisely",
              ["Give one correct description for each king.", "Compare their roles."],
            ),
            q1(
              "cre10a-kings-16",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Defeated Goliath",
                  "Built the First Temple",
                  "Led the Exodus",
                  "Wrote most of Genesis",
                ],
                1,
              ),
              "Built the First Temple",
              ["Solomon built the First Temple in Jerusalem.", "Match king to achievement."],
              table(
                ["King", "Achievement"],
                [
                  ["David", "Captured Jerusalem; united Israel"],
                  ["Solomon", "?"],
                  ["Rehoboam", "Kingdom split after his harsh rule"],
                ],
                "Israel's kings",
              ),
            ),
            q1(
              "cre10a-kings-17",
              "standard",
              "What was the significance of the Davidic covenant for later generations?",
              text([
                "God promised David an everlasting dynasty — a descendant would rule forever; Christians see this fulfilled in Jesus Christ, the eternal King from David's line (Isaiah 11:1, Luke 1:32)",
                "an everlasting dynasty promised to David, fulfilled in Jesus",
              ]),
              "An everlasting dynasty promised to David, fulfilled ultimately in Jesus Christ",
              ["Explain the promise and its fulfilment.", "Recall 2 Samuel 7."],
            ),
            q1(
              "cre10a-kings-18",
              "standard",
              "Why did God send Nathan to confront David rather than let the sin go unpunished?",
              text([
                "God hates sin but loves the sinner; Nathan's rebuke led David to repentance and preserved his dynasty — showing that God disciplines those he loves",
                "to lead David to repentance; God disciplines those he loves",
              ]),
              "To lead David to repentance — God disciplines those he loves",
              ["Explain purpose of discipline.", "Recall 2 Samuel 12; Hebrews 12."],
            ),
            q1(
              "cre10a-kings-19",
              "advanced",
              "Evaluate whether Solomon's wisdom was a blessing or a problem for Israel.",
              text([
                "Solomon's wisdom was a real blessing — it brought peace, trade and the Temple; but wisdom without obedience became a problem — his later idolatry and heavy burdens led to the kingdom's division; wisdom must be joined with faithfulness",
                "both a blessing (peace, Temple) and a problem (later idolatry and division); wisdom needs obedience",
              ]),
              "Wisdom was a blessing but without obedience it led to idolatry and division",
              ["Give both sides with evidence.", "Evaluate, not just describe."],
            ),
            q1(
              "cre10a-kings-20",
              "advanced",
              "Discuss how the story of David and Solomon speaks to leadership in Kenya today.",
              text([
                "David shows God can raise leaders from humble beginnings (a shepherd) who seek him; Solomon warns that even great wisdom fails without obedience — Kenyan leaders need integrity, humility and accountability to God, not just skill",
                "David: God raises humble leaders who seek him; Solomon: wisdom without obedience fails; leaders need integrity and accountability",
              ]),
              "David shows humble godly leadership; Solomon warns that wisdom without obedience fails",
              ["Draw a lesson from each king.", "Apply to modern leadership."],
            ),
            q1(
              "cre10a-kings-21",
              "advanced",
              "A student claims, 'Solomon was the wisest man ever, so his later sins don't matter.' Assess this claim.",
              text([
                "the claim is wrong: Solomon's wisdom was genuine but his later idolatry showed wisdom alone cannot save a person — he needed obedience, and his failure split the kingdom; wisdom must serve faithfulness",
                "wrong — wisdom without obedience failed; Solomon's idolatry divided the kingdom",
              ]),
              "Incorrect — Solomon's wisdom did not prevent his idolatry and the kingdom's division",
              ["Identify the error and give evidence.", "Critical evaluation."],
            ),
            bq({
              key: "cre10a-kings-22",
              difficulty: "advanced",
              prompt:
                "Explain the Davidic covenant and its significance for both Israel and Christians.",
              answer: text([
                "God promised David an everlasting dynasty — a descendant on his throne forever (2 Samuel 7); for Israel it anchored hope in God's faithfulness; for Christians it points to Jesus, the promised descendant who reigns eternally",
                "everlasting dynasty promised to David; fulfilled in Jesus Christ",
              ]),
              finalAnswer:
                "An everlasting dynasty promised to David, fulfilled in Jesus Christ",
              steps: [
                [
                  "State the covenant: God promised David's line would rule forever (2 Samuel 7:12-16).",
                  "Recall the promise correctly.",
                  "M1",
                ],
                [
                  "For Israel it was hope in God's faithfulness; for Christians it is fulfilled in Jesus, the eternal King.",
                  "Give both significances.",
                  "A1",
                ],
              ],
              notes: [
                "Accept answers linking the covenant to Isaiah 11:1 or Luke 1:32-33.",
              ],
            }),
            q1(
              "cre10a-kings-23",
              "advanced",
              "Discuss what the divided kingdom teaches about the consequences of leadership failure.",
              text([
                "after Solomon, his son Rehoboam refused wise counsel and ruled harshly, causing ten tribes to rebel and form Israel while Judah remained with David's line; it shows that leaders' choices have generational consequences and that God disciplines but preserves his promises",
                "Rehoboam's harsh rule split the kingdom; leaders' choices have lasting consequences",
              ]),
              "Rehoboam's failure split the kingdom — leadership choices have lasting consequences",
              ["Describe the event and its lesson.", "1 Kings 12."],
            ),
          ],
        }),
        makeConcept({
          slug: "the-prophets-of-israel",
          title: "The prophets of Israel",
          summary:
            "Describe the role of prophets, the messages of major prophets like Isaiah, Amos, Hosea and Jeremiah, and how prophecy points to Christ.",
          lesson: {
            objectives: [
              "Define the role of a prophet in the Old Testament",
              "Describe the messages of Isaiah, Amos, Hosea, Jeremiah and Jonah",
              "Explain how prophetic messages point forward to Jesus Christ",
            ],
            explanation: [
              "Prophets were people specially called by God to speak his message to Israel and the nations. They were God's messengers — 'Thus says the Lord.' Their main work was to call the people back to God when they sinned: to warn of judgement, expose injustice, and promise hope. Prophets were not fortune-tellers but preachers of God's word, often unpopular because they confronted power and sin.",
              "The prophets are divided into major prophets (Isaiah, Jeremiah, Ezekiel, Daniel — longer books) and minor prophets (Hosea, Joel, Amos, Obadiah, Jonah, Micah, Nahum, Habakkuk, Zephaniah, Haggai, Zechariah, Malachi — shorter books). Isaiah prophesied about a coming Messiah — a virgin shall conceive (Immanuel), and a suffering servant who bears our sins (Isaiah 53), fulfilled in Jesus. Amos, a shepherd from Tekoa, thundered against social injustice — 'Let justice roll on like a river' — condemning those who oppress the poor.",
              "Hosea's life illustrated Israel's unfaithfulness — his wife Gomer's infidelity pictured Israel's idolatry, yet God's love remained faithful, promising to win back his people. Jeremiah, called 'the weeping prophet,' warned of Judah's fall to Babylon and wept for his people, but also promised a 'new covenant' written on hearts (Jeremiah 31:31) — fulfilled in Christ. Jonah was sent to Nineveh, Israel's enemy, but ran away; swallowed by a great fish, he finally preached and Nineveh repented — showing God's mercy extends even to enemies.",
              "The prophets' messages have two dimensions: they addressed their own time, calling Israel to repentance and justice, and they pointed forward to the Messiah. Christians read prophecies like Isaiah 53, Micah 5:2 (Bethlehem) and Psalm 22 as fulfilled in Jesus' birth, suffering, death and resurrection. The prophetic call to justice, mercy and humility remains God's word for every generation.",
            ],
            keyFacts: [
              {
                title: "Prophet",
                statement:
                  "A person called by God to speak his message to the people.",
              },
              {
                title: "Major prophets",
                statement: "Isaiah, Jeremiah, Ezekiel, Daniel.",
              },
              {
                title: "Amos",
                statement: "Condemned social injustice; 'let justice roll like a river.'",
              },
              {
                title: "Jonah",
                statement:
                  "Sent to Nineveh; swallowed by a fish; Nineveh repented.",
              },
            ],
            workedExample: {
              problem:
                "Why did the prophets often face opposition from kings and priests?",
              steps: [
                "Prophets confronted sin, injustice and idolatry — often practiced by rulers.",
                "Calling people to repentance threatened those in power, so prophets were rejected and sometimes persecuted.",
              ],
              answer:
                "Because they confronted sin and injustice, threatening those in power.",
            },
            commonMistakes: [
              "Thinking prophets only predicted the future — they mainly called people to repentance and justice",
              "Confusing major and minor prophets — 'major' refers to book length, not importance",
              "Thinking all prophets were welcome — most faced opposition for confronting sin",
              "Forgetting that prophecies about the Messiah were fulfilled in Jesus",
            ],
            realLifeLink:
              "Kenyan churches still hear prophetic preaching — pastors who speak God's word against corruption and injustice continue the prophets' work, often facing pressure but called to faithfulness.",
            diagrams: [prophetTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prophet",
              statement:
                "A person called by God to speak his message to the people.",
            },
            {
              kind: "convention",
              title: "Major prophets",
              statement: "Isaiah, Jeremiah, Ezekiel, Daniel.",
            },
            {
              kind: "principle",
              title: "Prophetic message",
              statement:
                "Call to repentance, justice and return to God.",
            },
            {
              kind: "principle",
              title: "Fulfilment",
              statement: "Messianic prophecies were fulfilled in Jesus Christ.",
            },
          ],
          questions: [
            q1(
              "cre10a-prop-01",
              "foundation",
              "What is a prophet?",
              mcq(
                [
                  "A person who predicts the weather",
                  "A person called by God to speak his message",
                  "A temple priest who offers sacrifices",
                  "A king's advisor on war",
                ],
                1,
              ),
              "A person called by God to speak his message",
              ["Prophets were God's messengers.", "Recall the definition."],
            ),
            q1(
              "cre10a-prop-02",
              "foundation",
              "Which prophet was sent to preach to Nineveh, Israel's enemy?",
              mcq(["Amos", "Jonah", "Hosea", "Micah"], 1),
              "Jonah",
              ["Jonah was sent to Nineveh.", "Recall the story."],
            ),
            q1(
              "cre10a-prop-03",
              "foundation",
              "Which prophet is called 'the weeping prophet'?",
              mcq(["Isaiah", "Jeremiah", "Amos", "Habakkuk"], 1),
              "Jeremiah",
              ["Jeremiah wept for Judah's coming judgement.", "Recall the nickname."],
            ),
            q1(
              "cre10a-prop-04",
              "foundation",
              "Which prophet denounced social injustice and cried, 'Let justice roll on like a river'?",
              mcq(["Hosea", "Amos", "Joel", "Zephaniah"], 1),
              "Amos",
              ["Amos condemned oppression of the poor.", "Recall Amos 5:24."],
            ),
            q1(
              "cre10a-prop-05",
              "foundation",
              "Which prophet foretold that a virgin would conceive and bear Immanuel?",
              mcq(["Jeremiah", "Isaiah", "Daniel", "Malachi"], 1),
              "Isaiah",
              ["Isaiah 7:14 prophesied the virgin birth.", "Recall the prophecy."],
            ),
            q1(
              "cre10a-prop-06",
              "foundation",
              "What is the main task prophets usually gave Israel?",
              mcq(
                [
                  "Build bigger armies",
                  "Return to God and turn from sin",
                  "Trade with neighbouring nations",
                  "Build more temples",
                ],
                1,
              ),
              "Return to God and turn from sin",
              ["Prophets called for repentance.", "Recall their message."],
            ),
            q1(
              "cre10a-prop-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Hosea", "Amos", "Joel", "Malachi"], 1),
              "Amos",
              ["Amos's message was against social injustice.", "Match prophet to message."],
              table(
                ["Prophet", "Message"],
                [
                  ["Isaiah", "Messiah would come; suffering servant"],
                  ["?", "Condemned social injustice"],
                  ["Jonah", "God's mercy to Nineveh"],
                ],
                "Prophets and messages",
              ),
            ),
            q1(
              "cre10a-prop-08",
              "foundation",
              "How many major prophets are there?",
              mcq(["Four", "Twelve", "Thirty-nine", "Sixty-six"], 0),
              "Four",
              ["Isaiah, Jeremiah, Ezekiel, Daniel = four.", "Recall the list."],
            ),
            q1(
              "cre10a-prop-09",
              "standard",
              "Explain why God sent prophets to Israel.",
              text([
                "Israel repeatedly turned from God to idolatry and injustice; God sent prophets to warn them, call them to repentance, expose sin and point to hope — especially the coming Messiah",
                "to call Israel back to God, warn of judgement and promise hope",
              ]),
              "To call Israel back to God, warn of judgement and promise hope",
              ["Explain the purpose of prophecy.", "Consider Israel's repeated unfaithfulness."],
            ),
            q1(
              "cre10a-prop-10",
              "standard",
              "Describe Amos's message and why it was unpopular.",
              text([
                "Amos condemned social injustice — the rich exploiting the poor, dishonest trade and empty ritual without justice; it was unpopular because he confronted the powerful who benefited from injustice",
                "condemned injustice against the poor; unpopular because it threatened the powerful",
              ]),
              "Amos condemned injustice against the poor — unpopular because it threatened the powerful",
              ["State the message and why it was unpopular.", "Amos 2-5."],
            ),
            q1(
              "cre10a-prop-11",
              "standard",
              "Explain the meaning of Hosea's marriage to Gomer.",
              text([
                "Hosea's wife Gomer was unfaithful, picturing Israel's idolatry and unfaithfulness to God; yet Hosea loved and redeemed her, showing God's faithful love that seeks to win back his unfaithful people",
                "Gomer's unfaithfulness pictured Israel's sin; Hosea's love pictured God's faithful love",
              ]),
              "Gomer's unfaithfulness pictured Israel's sin; Hosea's love pictured God's faithful love",
              ["Explain the symbolism of the marriage.", "Hosea 1-3."],
            ),
            q1(
              "cre10a-prop-12",
              "standard",
              "What 'new covenant' did Jeremiah promise, and how was it fulfilled?",
              text([
                "Jeremiah promised a new covenant where God's law would be written on hearts, not just stone tables (Jeremiah 31:31); it was fulfilled in Christ, who established the new covenant through his death",
                "God's law written on hearts; fulfilled in Christ's new covenant",
              ]),
              "A covenant with God's law on hearts, fulfilled through Christ",
              ["State the promise and its fulfilment.", "Jeremiah 31:31; Luke 22:20."],
            ),
            q1(
              "cre10a-prop-13",
              "standard",
              "Name three prophets and one main message of each.",
              text([
                "Isaiah — the coming Messiah/suffering servant; Amos — justice for the poor; Jeremiah — judgement and new covenant; Jonah — mercy to Nineveh; Hosea — God's faithful love",
                "any three with correct messages",
              ]),
              "e.g. Isaiah (Messiah), Amos (justice), Jeremiah (new covenant)",
              ["Name three correctly with messages.", "Any three prophets."],
            ),
            bq({
              key: "cre10a-prop-14",
              difficulty: "standard",
              prompt:
                "State two reasons the Old Testament prophets were important for Israel.",
              answer: text([
                "they called Israel back to God when they sinned; they warned of judgement and promised hope; they preserved God's word; they pointed forward to the Messiah",
                "called to repentance, warned of judgement, preserved God's word, pointed to Messiah",
              ]),
              finalAnswer:
                "e.g. they called Israel to repentance and pointed forward to the Messiah",
              steps: [
                [
                  "Prophets confronted sin and called Israel back to God; warned of judgement and promised hope.",
                  "Give one correct reason.",
                  "A1",
                ],
                [
                  "They preserved God's word and pointed forward to the coming Messiah, fulfilled in Jesus.",
                  "Give a second correct reason.",
                  "A1",
                ],
              ],
              notes: ["Accept any two valid reasons."],
            }),
            q1(
              "cre10a-prop-15",
              "standard",
              "What happened to Jonah, and what does his story teach?",
              text([
                "Jonah ran from God's call to Nineveh, was swallowed by a great fish and after three days preached; Nineveh repented; it teaches that God shows mercy even to enemies and that God calls reluctant servants",
                "swallowed by a fish, preached to Nineveh which repented; teaches God's mercy to enemies",
              ]),
              "Jonah was swallowed by a fish, preached to Nineveh, and the city repented — God's mercy extends to enemies",
              ["Retell the story and its lesson.", "Jonah 1-3."],
            ),
            q1(
              "cre10a-prop-16",
              "standard",
              "How do Old Testament prophecies point forward to Jesus? Give two examples.",
              text([
                "Isaiah 7:14 — virgin conceives Immanuel (Jesus' birth); Isaiah 53 — suffering servant bears sins (Jesus' death); Micah 5:2 — born in Bethlehem; Psalm 22 — pierced hands/feet",
                "Isaiah 7:14 virgin birth; Isaiah 53 suffering servant; Micah 5:2 Bethlehem",
              ]),
              "e.g. Isaiah 7:14 (virgin birth) and Isaiah 53 (suffering servant)",
              ["Give two correct prophetic fulfilments.", "Any two examples."],
            ),
            q1(
              "cre10a-prop-17",
              "standard",
              "Why were prophets often rejected or persecuted?",
              text([
                "they confronted sin, injustice and idolatry — often practised by kings, priests and the powerful; calling people to repentance threatened those who profited from evil",
                "they confronted sin and injustice, threatening those in power",
              ]),
              "Because they confronted sin and injustice, threatening those in power",
              ["Explain the social reason for opposition.", "E.g. Amos, Jeremiah, Zechariah."],
            ),
            q1(
              "cre10a-prop-18",
              "advanced",
              "Discuss how the prophets' call for justice applies to Kenyan society today.",
              text([
                "Amos condemned exploiting the poor — relevant where corruption, land grabbing and inequality persist; Christians should echo the prophets by defending the vulnerable, promoting honest governance and caring for the poor as God's justice requires",
                "prophetic justice applies to corruption and inequality; Christians should defend the vulnerable and promote justice",
              ]),
              "The prophets' call for justice applies to corruption, inequality and defending the vulnerable",
              ["Link Amos's message to modern issues.", "Application question."],
            ),
            q1(
              "cre10a-prop-19",
              "advanced",
              "Evaluate the claim that 'prophecy was only for the Old Testament; it has no relevance today.'",
              text([
                "the claim is wrong: while predictive prophecy was fulfilled in Christ, the prophetic call to repentance, justice and faithfulness remains God's word for every age; prophets' messages still challenge Christians to live righteously",
                "wrong — though fulfilled in Christ, the call to repentance and justice remains relevant",
              ]),
              "Incorrect — the prophetic call to repentance, justice and faithfulness remains relevant",
              ["Give a reasoned evaluation.", "Balanced argument."],
            ),
            q1(
              "cre10a-prop-20",
              "advanced",
              "Compare the ministries of Isaiah and Amos.",
              text([
                "Isaiah ministered in Judah's royal court, emphasising holiness, judgement and the coming Messiah; Amos was a shepherd from the northern kingdom who confronted social injustice and empty ritual; both called to repentance but from different angles",
                "Isaiah — holiness and Messiah in Judah's court; Amos — justice for the poor in Israel; both called to repentance",
              ]),
              "Isaiah emphasised holiness and the Messiah; Amos emphasised justice — both called to repentance",
              ["Contrast their contexts and emphases.", "Compare, don't just list."],
            ),
            bq({
              key: "cre10a-prop-21",
              difficulty: "advanced",
              prompt:
                "Explain how Hosea's and Jeremiah's messages together show both God's judgement and his mercy.",
              answer: text([
                "Hosea showed God's faithful love that seeks to win back unfaithful Israel despite deserved judgement; Jeremiah announced Judah's fall but promised a new covenant written on hearts — judgement is real but God's mercy and redemption are greater",
                "Hosea: faithful love restoring unfaithful Israel; Jeremiah: judgement but promise of new covenant",
              ]),
              finalAnswer:
                "Hosea showed God's faithful love; Jeremiah showed judgement with promise of a new covenant",
              steps: [
                [
                  "Hosea: Israel's unfaithfulness deserved judgement, yet God's love remained faithful and sought restoration.",
                  "State Hosea's message correctly.",
                  "M1",
                ],
                [
                  "Jeremiah: Judah faced judgement and exile, but God promised a new covenant (Jeremiah 31:31) fulfilled in Christ.",
                  "State Jeremiah's message correctly.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10a-prop-22",
              "advanced",
              "Discuss why Jonah's story about Nineveh is significant for understanding God's character.",
              text([
                "Nineveh was Israel's violent enemy, yet God sent Jonah to warn them and showed mercy when they repented; it reveals God's compassion extends beyond Israel to all nations, and that genuine repentance can turn away judgement — a foreshadowing of the gospel for all",
                "God's mercy extends even to enemies like Nineveh when they repent",
              ]),
              "It reveals God's mercy extends to all nations, not just Israel — genuine repentance turns away judgement",
              ["Explain the theological significance.", "Jonah 3-4."],
            ),
            q1(
              "cre10a-prop-23",
              "advanced",
              "A student says prophets were just 'political critics.' Evaluate this statement.",
              text([
                "prophets did confront kings and injustice, but they were first God's messengers speaking divine revelation, not merely political commentators; their messages combined judgement with hope and pointed to God's covenant plan fulfilled in Christ — far more than politics",
                "wrong — they were God's messengers speaking divine revelation, not merely political critics",
              ]),
              "Incorrect — prophets spoke God's word, not merely political criticism",
              ["Give a balanced evaluation.", "Recognise partial truth, reject the reduction."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "ministry-of-jesus",
      title: "The Ministry of Jesus",
      description:
        "Study Jesus' parables and miracles and the events of his death and resurrection.",
      concepts: [
        makeConcept({
          slug: "parables-and-miracles-of-jesus",
          title: "Parables and miracles of Jesus",
          summary:
            "Explain Jesus' teaching through parables and his acts of power through miracles, and their significance for the kingdom of God.",
          lesson: {
            objectives: [
              "Define parables and explain why Jesus used them",
              "Interpret key parables such as the Good Samaritan and Prodigal Son",
              "Describe Jesus' miracles and their significance",
            ],
            explanation: [
              "A parable is a short story Jesus told to teach spiritual truth — often about the kingdom of God. He used everyday images: a shepherd finding a lost sheep, a father welcoming a runaway son, seed growing secretly, a Samaritan helping a wounded traveller. Parables made profound truth memorable and forced hearers to think and respond. Jesus said he used parables so that some would hear and not understand, while others would seek and find understanding.",
              "Key parables reveal the kingdom's values. The Good Samaritan teaches that 'neighbour' means anyone in need — love crosses ethnic and religious barriers. The Prodigal Son shows the Father's joy in forgiving a repentant sinner and calls the self-righteous to humility. The Mustard Seed and Leaven show the kingdom's small beginnings growing to great effect. The Lost Sheep shows God actively seeks sinners. The Rich Fool warns against storing treasures on earth rather than in heaven.",
              "Miracles were Jesus' acts of power demonstrating compassion and divine authority. Healing miracles — the paralytic lowered through a roof, the blind Bartimaeus, the leper — showed Jesus' power over sickness and his compassion for the suffering. Nature miracles — calming the storm, feeding the 5000, walking on water — showed authority over creation. Raising the dead — Jairus' daughter, Lazarus — showed power over death itself. Exorcisms showed authority over evil.",
              "The significance of miracles is threefold: they revealed who Jesus is — the Son of God with authority over sickness, nature, demons and death; they showed the kingdom of God breaking into the world — where Jesus is, disease and death retreat; and they called people to faith — 'Your faith has made you well.' Parables and miracles together form Jesus' powerful teaching: truth in stories, power in acts, both pointing to him as Lord.",
            ],
            keyFacts: [
              {
                title: "Parable",
                statement:
                  "A short story Jesus told to teach spiritual truth about the kingdom.",
              },
              {
                title: "Good Samaritan",
                statement: "Love your neighbour even across ethnic barriers.",
              },
              {
                title: "Prodigal Son",
                statement: "God forgives and restores repentant sinners.",
              },
              {
                title: "Miracles",
                statement:
                  "Healing, nature miracles, raising the dead — showing Jesus' divine authority.",
              },
            ],
            workedExample: {
              problem:
                "Why did Jesus teach in parables rather than always speaking plainly?",
              steps: [
                "Parables made truth memorable using everyday images.",
                "They revealed truth to seekers but concealed it from the hard-hearted — response determined understanding.",
              ],
              answer:
                "To make truth memorable and to reveal it to those who seek while concealing it from the hard-hearted.",
            },
            commonMistakes: [
              "Thinking parables are just children's stories — they carry deep kingdom truth",
              "Reading the Good Samaritan as only about helping strangers — it redefines 'neighbour'",
              "Thinking miracles were magic tricks — they revealed Jesus' divine authority",
              "Forgetting that miracles point to faith in Jesus, not just amazement",
            ],
            realLifeLink:
              "Kenyan preachers still use parables and stories — like the story of the Good Samaritan used to teach youth about caring for strangers — continuing Jesus' method of teaching through story.",
            diagrams: [parableTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Parable",
              statement: "A short story teaching spiritual truth.",
            },
            {
              kind: "principle",
              title: "Kingdom values",
              statement:
                "Love, forgiveness, humility and seeking the lost.",
            },
            {
              kind: "definition",
              title: "Miracle",
              statement:
                "An act of divine power revealing Jesus' authority.",
            },
            {
              kind: "principle",
              title: "Purpose of miracles",
              statement:
                "Reveal who Jesus is and call people to faith.",
            },
          ],
          questions: [
            q1(
              "cre10a-par-01",
              "foundation",
              "What is a parable?",
              mcq(
                [
                  "A long historical account",
                  "A short story Jesus told to teach spiritual truth",
                  "A song sung in the synagogue",
                  "A law given to Moses",
                ],
                1,
              ),
              "A short story Jesus told to teach spiritual truth",
              ["Parables are teaching stories.", "Recall the definition."],
            ),
            q1(
              "cre10a-par-02",
              "foundation",
              "Which parable teaches that we must love our neighbour even across ethnic barriers?",
              mcq([
                "Prodigal Son",
                "Good Samaritan",
                "Mustard Seed",
                "Rich Fool",
              ], 1),
              "Good Samaritan",
              ["The Samaritan helped the wounded Jew.", "Recall the parable."],
            ),
            q1(
              "cre10a-par-03",
              "foundation",
              "Which parable shows the Father joyfully forgiving a repentant sinner?",
              mcq([
                "Lost Sheep",
                "Prodigal Son",
                "Good Samaritan",
                "Rich Fool",
              ], 1),
              "Prodigal Son",
              ["The father ran to welcome his returning son.", "Recall the parable."],
            ),
            q1(
              "cre10a-par-04",
              "foundation",
              "Which parable compares the kingdom of God to a tiny seed that grows into a large tree?",
              mcq(["Leaven", "Mustard Seed", "Sower", "Workers in Vineyard"], 1),
              "Mustard Seed",
              ["Mustard seed grows from smallest to greatest.", "Recall the parable."],
            ),
            q1(
              "cre10a-par-05",
              "foundation",
              "Which miracle involved Jesus feeding five thousand people?",
              mcq([
                "Walking on water",
                "Feeding the five thousand with loaves and fish",
                "Healing the paralytic",
                "Calming the storm",
              ], 1),
              "Feeding the five thousand with loaves and fish",
              ["Jesus multiplied five loaves and two fish.", "Recall the miracle."],
            ),
            q1(
              "cre10a-par-06",
              "foundation",
              "Which miracle showed Jesus' authority over nature?",
              mcq([
                "Raising Lazarus",
                "Calming the storm on the lake",
                "Healing the leper",
                "Casting out demons",
              ], 1),
              "Calming the storm on the lake",
              ["Jesus calmed the storm with a word.", "Recall the miracle."],
            ),
            q1(
              "cre10a-par-07",
              "foundation",
              "Which parable warns against storing up treasures on earth rather than in heaven?",
              mcq([
                "Good Samaritan",
                "Rich Fool",
                "Lost Sheep",
                "Mustard Seed",
              ], 1),
              "Rich Fool",
              ["The rich fool built bigger barns for himself.", "Recall the parable."],
            ),
            q1(
              "cre10a-par-08",
              "foundation",
              "Why did Jesus often teach in parables?",
              mcq(
                [
                  "Because he could not speak plainly",
                  "To make truth memorable and reveal it to seekers while concealing it from the hard-hearted",
                  "To entertain the crowds",
                  "Because parables were required by law",
                ],
                1,
              ),
              "To make truth memorable and reveal it to seekers while concealing it from the hard-hearted",
              ["Parables reveal truth according to response.", "Recall Jesus' explanation."],
            ),
            q1(
              "cre10a-par-09",
              "standard",
              "Explain the teaching of the Good Samaritan parable.",
              text([
                "a Samaritan (hated by Jews) helped a wounded Jewish traveller that priests and Levites passed by; Jesus redefined 'neighbour' as anyone in need and taught love that crosses all barriers",
                "love your neighbour even across ethnic barriers; the Samaritan showed true neighbourly love",
              ]),
              "Love your neighbour even across barriers — true neighbourliness crosses all divides",
              ["Explain who the neighbour is and the lesson.", "Luke 10:25-37."],
            ),
            q1(
              "cre10a-par-10",
              "standard",
              "Explain the message of the Prodigal Son parable.",
              text([
                "a son wasted his inheritance, returned in repentance and the father ran to forgive and restore him; it shows God's joy in forgiving repentant sinners and calls the self-righteous to humility",
                "God forgives and restores repentant sinners; the self-righteous must humble themselves",
              ]),
              "God joyfully forgives repentant sinners — repentance brings restoration",
              ["Explain the father's response and the lesson.", "Luke 15."],
            ),
            q1(
              "cre10a-par-11",
              "standard",
              "Describe two categories of Jesus' miracles and what each showed.",
              text([
                "healing miracles (paralytic, leper, blind) showed power over sickness and compassion; nature miracles (calming storm, feeding 5000, walking on water) showed authority over creation",
                "healing — power over sickness; nature — authority over creation",
              ]),
              "Healing (power over sickness) and nature miracles (authority over creation)",
              ["Give two categories with correct meaning.", "Any two valid categories."],
            ),
            q1(
              "cre10a-par-12",
              "standard",
              "What is the significance of Jesus raising Lazarus from the dead?",
              text([
                "it showed Jesus' power over death — the ultimate enemy; it pointed forward to his own resurrection; it called people to believe that he is 'the resurrection and the life'",
                "showed power over death and pointed to Jesus' resurrection; called for faith",
              ]),
              "Showed Jesus' power over death and pointed forward to his resurrection",
              ["Explain the miracle's meaning.", "John 11."],
            ),
            bq({
              key: "cre10a-par-13",
              difficulty: "standard",
              prompt:
                "Name two parables of Jesus and state the main lesson of each.",
              answer: text([
                "Good Samaritan — love neighbour across barriers; Prodigal Son — God forgives repentant sinners; Lost Sheep — God seeks the lost; Mustard Seed — kingdom grows from small beginnings",
                "any two parables with correct lessons",
              ]),
              finalAnswer:
                "e.g. Good Samaritan — love across barriers; Prodigal Son — forgiveness",
              steps: [
                [
                  "Name the first parable correctly with its lesson.",
                  "Any valid parable.",
                  "A1",
                ],
                [
                  "Name the second parable correctly with its lesson.",
                  "Any valid parable different from the first.",
                  "A1",
                ],
              ],
              notes: ["Accept any two parables with accurate lessons."],
            }),
            q1(
              "cre10a-par-14",
              "standard",
              "What did Jesus mean when he said, 'Your faith has made you well'?",
              text([
                "healing came through faith in him, not magic or rituals; the miracles called people to trust him as Lord, and genuine faith receives God's power",
                "healing came through faith in Jesus; miracles call for trust in him",
              ]),
              "Healing came through faith in Jesus — miracles call people to trust him as Lord",
              ["Explain faith and healing.", "E.g. the woman with the issue of blood."],
            ),
            q1(
              "cre10a-par-15",
              "standard",
              "Explain how the parables of the Lost Sheep and Lost Coin teach about God's character.",
              text([
                "both show God actively seeks the lost — the shepherd leaves the 99 for one sheep, the woman searches for her coin; God rejoices over every sinner who repents — his love pursues the lost",
                "God actively seeks the lost and rejoices when they are found",
              ]),
              "God actively seeks the lost and rejoices when sinners repent",
              ["Explain both parables' message.", "Luke 15."],
            ),
            q1(
              "cre10a-par-16",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Rich Fool", "Mustard Seed", "Lost Sheep", "Workers in Vineyard"], 1),
              "Mustard Seed",
              ["Mustard Seed teaches kingdom growth.", "Match parable to lesson."],
              table(
                ["Parable", "Lesson"],
                [
                  ["Good Samaritan", "Love neighbour across barriers"],
                  ["Prodigal Son", "God forgives repentant sinners"],
                  ["?", "Kingdom grows from small beginnings"],
                ],
                "Parables of Jesus",
              ),
            ),
            q1(
              "cre10a-par-17",
              "advanced",
              "Discuss why Jesus used parables instead of always teaching directly.",
              text([
                "parables engaged hearers — they had to think and respond; they revealed truth to those seeking God but hid it from the hard-hearted (fulfilling Isaiah 6:9-10); they made kingdom truth memorable through everyday images",
                "to engage hearers, reveal truth to seekers and conceal it from the hard-hearted, and make truth memorable",
              ]),
              "Parables engaged hearers, revealed truth to seekers, concealed it from the hard-hearted, and made truth memorable",
              ["Give at least two reasons.", "Matthew 13:10-17."],
            ),
            q1(
              "cre10a-par-18",
              "advanced",
              "Evaluate the claim that 'miracles prove Jesus was merely a good teacher, not God.'",
              text([
                "the claim fails: healing sickness, calming storms, feeding thousands and raising the dead are acts only God can do; miracles demonstrated Jesus' divine authority over creation, sickness, demons and death — pointing to his deity",
                "wrong — miracles showed authority only God has, proving Jesus' divinity",
              ]),
              "Incorrect — miracles demonstrated authority only God has, pointing to Jesus' deity",
              ["Evaluate with evidence.", "John 10:37-38."],
            ),
            q1(
              "cre10a-par-19",
              "advanced",
              "How should the parable of the Prodigal Son shape a Christian student's attitude toward classmates who have gone wrong?",
              text([
                "the student should respond like the father — with compassion, forgiveness and a heart for restoration rather than condemnation; the parable calls us to welcome repentant sinners as God does, not keep score of their failures",
                "respond with compassion and forgiveness like the father, welcoming repentant classmates",
              ]),
              "Respond with compassion and forgiveness like the father — welcome repentant classmates",
              ["Apply the parable to a real situation.", "Application question."],
            ),
            bq({
              key: "cre10a-par-20",
              difficulty: "advanced",
              prompt:
                "Explain how parables and miracles together reveal who Jesus is.",
              answer: text([
                "parables reveal his teaching — the values and nature of the kingdom of God; miracles reveal his power — authority over sickness, nature, demons and death; together they show Jesus as both teacher and Lord, the Son of God",
                "parables show his teaching about the kingdom; miracles show his divine power — together revealing him as Lord",
              ]),
              finalAnswer:
                "Parables reveal his teaching; miracles reveal his divine power — together showing him as Lord",
              steps: [
                [
                  "Parables reveal Jesus' teaching about the kingdom of God and its values.",
                  "State the parables' role.",
                  "M1",
                ],
                [
                  "Miracles reveal his divine authority over sickness, nature, demons and death — pointing to his deity.",
                  "State the miracles' role.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10a-par-21",
              "advanced",
              "Discuss the significance of Jesus' miracle of walking on water (Matthew 14:22-33).",
              text([
                "it showed Jesus' power over nature — walking on the sea as only God can; Peter's attempt and sinking showed both faith and doubt; Jesus' rescue ('Why did you doubt?') taught that faith holds when we fix eyes on Christ even in storms of life",
                "showed power over nature; taught that faith on Christ overcomes life's storms",
              ]),
              "Showed Jesus' power over nature and taught that faith on Christ overcomes life's storms",
              ["Explain the miracle and its lesson.", "Matthew 14."],
            ),
            q1(
              "cre10a-par-22",
              "standard",
              "A student says, 'Parables are just stories — they have no real meaning.' Assess this claim.",
              text([
                "the claim is wrong: parables are packed with spiritual meaning — the Good Samaritan redefines neighbour, the Prodigal Son reveals the Father's heart; Jesus explained their purpose and expected hearers to understand — they are truth in story form",
                "wrong — parables carry deep spiritual truth about the kingdom",
              ]),
              "Incorrect — parables carry deep spiritual truth about the kingdom of God",
              ["Evaluate with examples.", "Mark 4:13."],
            ),
            q1(
              "cre10a-par-23",
              "standard",
              "Discuss how Jesus' miracles challenged the religious leaders of his day.",
              text([
                "the miracles exposed the leaders' unbelief — they attributed Jesus' power to Satan rather than God; they showed the kingdom's power was present in Jesus, not in empty ritual; they forced a choice — accept Jesus or reject him",
                "miracles exposed leaders' unbelief and showed the kingdom's power in Jesus",
              ]),
              "Miracles exposed the leaders' unbelief and showed the kingdom's power in Jesus",
              ["Explain the conflict.", "Matthew 12:22-32."],
            ),
          ],
        }),
        makeConcept({
          slug: "passion-and-resurrection",
          title: "The passion and resurrection of Jesus",
          summary:
            "Retell the events of Jesus' last week — the Last Supper, arrest, crucifixion, burial and resurrection — and explain their meaning.",
          lesson: {
            objectives: [
              "Retell the key events of Jesus' passion and resurrection in order",
              "Explain the meaning of the cross and the empty tomb",
              "Describe the significance of the resurrection for Christians",
            ],
            explanation: [
              "The passion begins with Jesus' final journey to Jerusalem. He rode into the city on a donkey as crowds shouted 'Hosanna' — a deliberate act showing he was the promised King, though a servant-king who came in humility, not on a warhorse. In the temple he confronted the money-changers and taught about the kingdom.",
              "On the last night, Jesus shared the Passover meal with his disciples — the Last Supper. He took bread and wine, saying they represented his body and blood, 'the new covenant in my blood.' He predicted his betrayal — Judas, one of the Twelve, agreed to hand him over for thirty pieces of silver. In Gethsemane Jesus prayed in agony yet submitted to the Father's will: 'Not my will but yours be done.'",
              "Jesus was arrested, tried before the Sanhedrin and Pilate, and crucified at Golgotha — 'the place of the skull.' The inscription read 'Jesus of Nazareth, King of the Jews.' Crucifixion was Rome's cruelest death — slow, public, shameful. Jesus forgave his executioners ('Father, forgive them'), committed his spirit to the Father, and died. His body was placed in Joseph of Arimathea's tomb and sealed.",
              "But death could not hold him. On the third day, the women found the tomb empty and Jesus appeared to his disciples — alive, risen, glorified. He showed them his wounds, ate with them, and commissioned them to make disciples of all nations. The resurrection is Christianity's foundation: it proves Jesus' victory over sin and death, validates his claims, and offers new life to all who believe. 'If Christ has not been raised, your faith is futile' — but he is risen indeed.",
            ],
            keyFacts: [
              {
                title: "Last Supper",
                statement:
                  "Jesus instituted the Lord's Supper; predicted betrayal by Judas.",
              },
              {
                title: "Crucifixion",
                statement:
                  "Jesus died on a cross at Golgotha for the sins of the world.",
              },
              {
                title: "Burial",
                statement: "Body placed in a tomb and sealed with a stone.",
              },
              {
                title: "Resurrection",
                statement:
                  "Jesus rose on the third day — conquering sin and death.",
              },
            ],
            workedExample: {
              problem:
                "Arrange in order: crucifixion, resurrection, Last Supper, arrest, burial.",
              steps: [
                "Last Supper and arrest happen Thursday night.",
                "Crucifixion Friday; burial Friday evening; resurrection Sunday.",
              ],
              answer: "Last Supper → arrest → crucifixion → burial → resurrection",
            },
            commonMistakes: [
              "Confusing the crucifixion (death) with the resurrection (victory over death)",
              "Thinking resurrection was only spiritual — Jesus physically rose with a glorified body",
              "Forgetting that the cross was the centre of God's plan — not an accident",
              "Thinking Easter is only about eggs — it celebrates Christ's victory over death",
            ],
            realLifeLink:
              "Every Sunday, Christians worldwide celebrate the resurrection — 'Christ is risen!' — because it is the event on which all Christian hope rests, from Kenyan churches to the ends of the earth.",
            diagrams: [passionFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Last Supper",
              statement:
                "Jesus instituted the Lord's Supper and predicted his betrayal.",
            },
            {
              kind: "convention",
              title: "Crucifixion",
              statement: "Jesus died on a cross at Golgotha.",
            },
            {
              kind: "principle",
              title: "Atonement",
              statement:
                "Jesus' death paid the penalty for human sin.",
            },
            {
              kind: "convention",
              title: "Resurrection",
              statement:
                "Jesus rose bodily on the third day, conquering death.",
            },
          ],
          questions: [
            q1(
              "cre10a-pass-01",
              "foundation",
              "Where was Jesus crucified?",
              mcq(["Bethlehem", "Golgotha (Calvary)", "Capernaum", "Nazareth"], 1),
              "Golgotha (Calvary)",
              ["Golgotha means 'the place of the skull.'", "Recall the location."],
            ),
            q1(
              "cre10a-pass-02",
              "foundation",
              "Who betrayed Jesus to the authorities?",
              mcq(["Peter", "Judas Iscariot", "Thomas", "Pilate"], 1),
              "Judas Iscariot",
              ["Judas agreed for thirty pieces of silver.", "Recall the betrayal."],
            ),
            q1(
              "cre10a-pass-03",
              "foundation",
              "On which day did Jesus rise from the dead?",
              mcq(["Friday", "Saturday", "The third day (Sunday)", "The seventh day"], 2),
              "The third day (Sunday)",
              ["Jesus rose on the third day — Sunday.", "Recall the timing."],
            ),
            q1(
              "cre10a-pass-04",
              "foundation",
              "What meal did Jesus share with his disciples the night before his arrest?",
              mcq(["The Passover / Last Supper", "A wedding feast", "A fishing feast", "A harvest meal"], 0),
              "The Passover / Last Supper",
              ["The Last Supper was a Passover meal.", "Recall the event."],
            ),
            q1(
              "cre10a-pass-05",
              "foundation",
              "What did the women find when they came to the tomb on Sunday morning?",
              mcq(
                [
                  "The body still in the grave",
                  "An empty tomb with the stone rolled away",
                  "Soldiers guarding the body",
                  "The tomb sealed shut",
                ],
                1,
              ),
              "An empty tomb with the stone rolled away",
              ["The tomb was empty — Jesus had risen.", "Recall Matthew 28."],
            ),
            q1(
              "cre10a-pass-06",
              "foundation",
              "What did Jesus cry out from the cross before dying?",
              mcq(
                [
                  "'I am the way, the truth and the life'",
                  "'It is finished' and 'Father, into your hands I commit my spirit'",
                  "'Why have you forsaken me' only",
                  "'He is risen'",
                ],
                1,
              ),
              "'It is finished' and 'Father, into your hands I commit my spirit'",
              ["'It is finished' declared victory; spirit committed to Father.", "Recall the words."],
            ),
            q1(
              "cre10a-pass-07",
              "foundation",
              "Who provided the tomb where Jesus was buried?",
              mcq(["Herod", "Joseph of Arimathea", "Nicodemus only", "The disciples"], 1),
              "Joseph of Arimathea",
              ["Joseph of Arimathea gave his tomb.", "Recall Matthew 27:57-60."],
            ),
            q1(
              "cre10a-pass-08",
              "foundation",
              "What is the resurrection?",
              mcq(
                [
                  "Jesus' body disappearing",
                  "Jesus rising bodily from death on the third day",
                  "A symbol of spring",
                  "The disciples' belief without evidence",
                ],
                1,
              ),
              "Jesus rising bodily from death on the third day",
              ["Resurrection = Jesus rising from death.", "Recall the definition."],
            ),
            q1(
              "cre10a-pass-09",
              "standard",
              "Explain the significance of the Last Supper.",
              text([
                "Jesus took bread and wine saying they were his body and blood — 'the new covenant in my blood'; he instituted the Lord's Supper, which Christians celebrate in remembrance of his death until he comes",
                "instituted the Lord's Supper — bread and wine representing his body and blood, the new covenant",
              ]),
              "Jesus instituted the Lord's Supper — bread and wine as his body and blood, the new covenant",
              ["Explain what Jesus did and what it means.", "Luke 22:19-20."],
            ),
            q1(
              "cre10a-pass-10",
              "standard",
              "Describe what happened at Jesus' trial and crucifixion.",
              text([
                "Jews tried him before the Sanhedrin; Romans tried him before Pilate who found him innocent but yielded to the crowd; soldiers crucified him at Golgotha with two criminals",
                "tried by Sanhedrin and Pilate, crucified at Golgotha",
              ]),
              "Tried by Jewish and Roman authorities, crucified at Golgotha",
              ["Describe the sequence of events.", "Matthew 26-27."],
            ),
            q1(
              "cre10a-pass-11",
              "standard",
              "Why did Jesus have to die on the cross?",
              text([
                "humanity's sin deserved death; God in his love sent his Son to bear the punishment for sin — Jesus' death paid the penalty (atonement) so believers could be forgiven and reconciled to God",
                "to pay the penalty for human sin — atonement for forgiveness",
              ]),
              "To pay the penalty for human sin — atonement so believers could be forgiven",
              ["Explain atonement.", "Romans 3:25; Isaiah 53."],
            ),
            q1(
              "cre10a-pass-12",
              "standard",
              "What does 'It is finished' mean that Jesus cried on the cross?",
              text([
                "the work of salvation was complete — his suffering, death and victory over sin accomplished God's plan; the Greek tetelestai means 'paid in full' — the debt of sin was fully paid",
                "salvation's work was complete — the debt of sin fully paid",
              ]),
              "The work of salvation was complete — the debt of sin was fully paid",
              ["Explain the declaration.", "John 19:30."],
            ),
            q1(
              "cre10a-pass-13",
              "standard",
              "How did Jesus respond to those crucifying him, and what does this show?",
              text([
                "he prayed 'Father, forgive them, for they do not know what they do'; he showed forgiveness and love even in extreme suffering — the heart of the gospel",
                "he forgave his executioners — showing love and forgiveness at the cross",
              ]),
              "He forgave his executioners — love and forgiveness even in suffering",
              ["Recall Luke 23:34 and its meaning.", "Application to forgiveness."],
            ),
            bq({
              key: "cre10a-pass-14",
              difficulty: "standard",
              prompt:
                "State two reasons the resurrection is the foundation of Christian faith.",
              answer: text([
                "it proves Jesus' victory over sin and death; it validates his claims to be the Son of God; it offers new life and hope to believers; without it faith is futile",
                "victory over death; validates Jesus' claims; offers new life; without it faith futile",
              ]),
              finalAnswer:
                "e.g. it proves Jesus' victory over death and offers believers new life",
              steps: [
                [
                  "The resurrection proves Jesus conquered sin and death and validates his divine claims (1 Corinthians 15:14, 17).",
                  "Give one correct reason.",
                  "A1",
                ],
                [
                  "It offers believers new life and living hope — 'Christ is risen' is the heart of the gospel.",
                  "Give a second correct reason.",
                  "A1",
                ],
              ],
              notes: ["Accept any two valid reasons."],
            }),
            q1(
              "cre10a-pass-15",
              "standard",
              "Study the flow chart. Which of the following completes the missing event?",
              mcq(["The feeding of the 5000", "Crucifixion", "The Sermon on the Mount", "The baptism"], 1),
              "Crucifixion",
              ["The missing step is the crucifixion.", "Order the events."],
              flow("The passion and resurrection", [
                ["Last Supper", "Jesus institutes the Lord's Supper."],
                ["Arrest and trials", "Judas betrays; Jesus is tried."],
                ["?", "Jesus is executed on a cross at Golgotha."],
                ["Resurrection", "Jesus rises from death on the third day."],
              ]),
            ),
            q1(
              "cre10a-pass-16",
              "standard",
              "What did Jesus mean when he said he must 'go to Jerusalem' during his ministry?",
              text([
                "he was heading toward his appointed suffering and death — the cross was God's plan, not an accident; he knew he must die for sin and rise again",
                "he was going to his appointed death on the cross — God's plan",
              ]),
              "He was going to his appointed suffering and death — the cross was God's plan",
              ["Explain the journey's meaning.", "Mark 8:31; Luke 9:31."],
            ),
            q1(
              "cre10a-pass-17",
              "standard",
              "Why is the resurrection more than a 'spiritual experience' or legend?",
              text([
                "the Gospels record physical evidence — Jesus ate, showed his wounds, was touched; hundreds of eyewitnesses saw him alive over 40 days; the empty tomb could not be explained by legend or stolen body",
                "physical evidence and hundreds of eyewitnesses — not legend",
              ]),
              "Physical evidence and hundreds of eyewitnesses prove it was not a legend",
              ["Give evidence for historicity.", "1 Corinthians 15:3-8."],
            ),
            q1(
              "cre10a-pass-18",
              "advanced",
              "Discuss the meaning of the cross for a Christian student today.",
              text([
                "the cross shows the depth of God's love — he gave his Son for sinners; it calls us to repentance and faith; it shows the cost of sin and the value of forgiveness; it shapes our response — love that sacrifices for others",
                "God's love giving his Son; calls to repentance; shows cost of sin; shapes sacrificial love",
              ]),
              "The cross reveals God's love, calls to repentance, shows sin's cost and shapes sacrificial love",
              ["Give at least two meanings applied today.", "Theological reflection."],
            ),
            q1(
              "cre10a-pass-19",
              "advanced",
              "Evaluate the claim that 'Jesus' resurrection is unimportant compared to his teachings.'",
              text([
                "the claim is wrong: the teachings matter, but the resurrection is their validation — without it Jesus is a dead teacher or a liar; the resurrection proves his authority and offers the life he promised; it is Christianity's foundation, not an optional extra",
                "wrong — resurrection validates the teachings and is Christianity's foundation",
              ]),
              "Incorrect — the resurrection validates Jesus' teachings and is the foundation of faith",
              ["Evaluate with reasoning.", "1 Corinthians 15:14."],
            ),
            q1(
              "cre10a-pass-20",
              "advanced",
              "How should the events of Holy Week shape a Christian's observance of Easter in Kenya?",
              text([
                "Easter should be a time of solemn remembrance of the cross followed by joyful celebration of the resurrection; Christians should reflect on Christ's sacrifice, renew commitment to him, and share the good news — not just celebrate socially",
                "solemn remembrance of the cross, joyful celebration of resurrection, renewed commitment and witness",
              ]),
              "Solemn remembrance of the cross and joyful celebration of the resurrection with renewed commitment",
              ["Describe proper Christian observance.", "Application question."],
            ),
            bq({
              key: "cre10a-pass-21",
              difficulty: "advanced",
              prompt:
                "Explain how Jesus' death and resurrection work together in the plan of salvation.",
              answer: text([
                "the cross dealt with sin's penalty — Jesus bore the punishment we deserved; the resurrection dealt with death's power — conquering the grave and offering new life; together they provide forgiveness, reconciliation with God and hope of eternal life",
                "cross paid sin's penalty; resurrection conquered death; together offer forgiveness and eternal life",
              ]),
              finalAnswer:
                "The cross paid sin's penalty; the resurrection conquered death — together offering forgiveness and eternal life",
              steps: [
                [
                  "The cross: Jesus bore the penalty for human sin, satisfying God's justice and providing atonement.",
                  "Explain the cross's role.",
                  "M1",
                ],
                [
                  "The resurrection: Jesus conquered death and offers believers new life and hope — both are needed for salvation.",
                  "Explain the resurrection's role.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10a-pass-22",
              "advanced",
              "Discuss the significance of Jesus' resurrection appearances to his disciples.",
              text([
                "the appearances proved he was truly alive, not a ghost — he ate, showed wounds, invited touch; they transformed fearful disciples into bold witnesses; they commissioned them to preach the gospel to all nations",
                "proved he was alive, transformed disciples into witnesses, commissioned them to preach",
              ]),
              "Appearances proved Jesus alive, transformed disciples into witnesses and commissioned them to preach",
              ["Explain each significance.", "Luke 24; John 20; Acts 1."],
            ),
            q1(
              "cre10a-pass-23",
              "advanced",
              "A student asks, 'Why did Jesus have to suffer so much if he was God's Son?' Give a thoughtful answer.",
              text([
                "because sin against the holy God required a holy sacrifice — only the sinless Son could bear the penalty; his suffering shows the seriousness of sin and the depth of God's love — he gave his best for us",
                "sin required a holy sacrifice only the sinless Son could bear; shows sin's seriousness and God's love",
              ]),
              "Sin required a holy sacrifice only the sinless Son could bear — showing sin's seriousness and God's love",
              ["Give a theologically sound answer.", "Isaiah 53; 2 Corinthians 5:21."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "christianity-and-kenyan-society",
      title: "Christianity and Kenyan Society",
      description:
        "Understand the church in Kenya — its denominations, roles and challenges — and how Christians respond to contemporary moral issues.",
      concepts: [
        makeConcept({
          slug: "the-church-in-kenya",
          title: "The church in Kenya",
          summary:
            "Describe the major denominations of the church in Kenya, its structures, ministries and role in society.",
          lesson: {
            objectives: [
              "Name the major Christian denominations in Kenya",
              "Describe the church's structure, sacraments and ministries",
              "Explain the church's role in Kenyan society",
            ],
            explanation: [
              "Christianity came to Kenya through missionaries in the 19th century and has grown into the nation's dominant religion. Kenya has many denominations: the Roman Catholic Church, the Anglican Church (Church of the Province of Kenya — CPK), mainline Protestants like the Presbyterian Church of East Africa (PCEA), Methodists and Baptists, Pentecostal and evangelical churches, and African Instituted Churches (AICs) such as the PCC, D.O.R and MCS that blend Christianity with African culture.",
              "The church has a structure: local congregations led by pastors, priests or reverends; bishops and archbishops overseeing regions; and denominational headquarters. Ministers are ordained — formally set apart for ministry after training. The church practises sacraments — holy rites like baptism (initiation into the church) and Holy Communion (remembering Christ's sacrifice). Many churches also have confirmation classes for youth.",
              "The church's ministries include worship services (Sunday services, midweek fellowships, vigils), preaching and teaching, pastoral care (counselling, visiting the sick), sacraments, youth and women's ministries, choirs and worship teams, and community service — running schools, hospitals, orphanages and development projects. Many Kenyan schools and hospitals were founded by churches, and churches still run major educational and health institutions.",
              "The church plays a vital role in Kenyan society: it provides moral guidance, educates children, cares for the sick and poor, offers counselling during crises, promotes peace and reconciliation, and advocates for justice. At the same time, the church faces challenges — secularism, corruption in leadership, 'prosperity gospel' distortions, and the need to remain relevant to young Kenyans. A healthy church combines faithful worship with genuine service to the nation.",
            ],
            keyFacts: [
              {
                title: "Denominations",
                statement:
                  "Catholic, Anglican (CPK), Protestant (PCEA, Methodist, Pentecostal), African Instituted Churches.",
              },
              {
                title: "Sacraments",
                statement:
                  "Baptism and Holy Communion are key holy rites.",
              },
              {
                title: "Ordination",
                statement:
                  "Formal setting apart of ministers after training.",
              },
              {
                title: "Church role",
                statement:
                  "Worship, education, health care, community service, moral guidance.",
              },
            ],
            workedExample: {
              problem:
                "A student asks: 'What is the difference between a Catholic and a Pentecostal church in Kenya?'",
              steps: [
                "Catholic — led by priests under the Pope, emphasises sacraments and tradition.",
                "Pentecostal — emphasises the Holy Spirit's gifts, worship and personal salvation experience.",
              ],
              answer:
                "Catholic emphasises sacraments and papal authority; Pentecostal emphasises the Spirit's gifts and experiential worship.",
            },
            commonMistakes: [
              "Thinking all churches in Kenya are the same — there are many denominations",
              "Confusing ordination (formal ministry) with just attending church",
              "Thinking the church's role is only Sunday worship — it serves communities through education, health and development",
              "Forgetting African Instituted Churches exist — they blend Christianity with African culture",
            ],
            realLifeLink:
              "Most Kenyans are Christian — churches are found in every village and estate; CRE is a compulsory school subject; and church-run schools, hospitals and universities like the University of Nairobi's affiliated institutions shape national life.",
            diagrams: [churchTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Denominations",
              statement:
                "Catholic, Anglican, Protestant and African Instituted Churches.",
            },
            {
              kind: "convention",
              title: "Sacraments",
              statement: "Baptism and Holy Communion are key holy rites.",
            },
            {
              kind: "convention",
              title: "Ordination",
              statement:
                "Formal setting apart of ministers after training.",
            },
            {
              kind: "principle",
              title: "Church's role",
              statement:
                "Worship, service, moral guidance and community development.",
            },
          ],
          questions: [
            q1(
              "cre10a-church-01",
              "foundation",
              "Name two major Christian denominations in Kenya.",
              mcq(
                [
                  "Catholic and Anglican",
                  "Buddhist and Hindu",
                  "Muslim and Sikh",
                  "Orthodox Jewish and Shinto",
                ],
                0,
              ),
              "Catholic and Anglican",
              ["Catholic, Anglican (CPK), PCEA, Methodist, Pentecostal are examples.", "Name two."],
            ),
            q1(
              "cre10a-church-02",
              "foundation",
              "What is an African Instituted Church (AIC)?",
              mcq(
                [
                  "A church founded by missionaries",
                  "A church rooted in African culture and initiated by Africans",
                  "A government church",
                  "A foreign mission branch only",
                ],
                1,
              ),
              "A church rooted in African culture and initiated by Africans",
              ["AICs like PCC and D.O.R blend Christianity with African culture.", "Recall the definition."],
            ),
            q1(
              "cre10a-church-03",
              "foundation",
              "What are sacraments?",
              mcq(
                [
                  "Sunday sermons",
                  "Holy rites like baptism and Holy Communion",
                  "Church elections",
                  "Choir practices",
                ],
                1,
              ),
              "Holy rites like baptism and Holy Communion",
              ["Sacraments are sacred rites of the church.", "Recall the definition."],
            ),
            q1(
              "cre10a-church-04",
              "foundation",
              "What does ordination mean?",
              mcq(
                [
                  "Attending church regularly",
                  "Formal setting apart of a person for ministry",
                  "Getting a certificate",
                  "Joining a choir",
                ],
                1,
              ),
              "Formal setting apart of a person for ministry",
              ["Ordination sets apart ministers after training.", "Recall the definition."],
            ),
            q1(
              "cre10a-church-05",
              "foundation",
              "Who typically leads a local church congregation?",
              mcq(["A bishop only", "A pastor, priest or reverend", "The president", "A teacher"], 1),
              "A pastor, priest or reverend",
              ["Local congregations are led by ordained ministers.", "Recall the structure."],
            ),
            q1(
              "cre10a-church-06",
              "foundation",
              "Name two ministries or groups found in Kenyan churches.",
              mcq(
                [
                  "Youth and women's ministries",
                  "Football and drama clubs only",
                  "Debating and chess clubs only",
                  "Trading and farming groups only",
                ],
                0,
              ),
              "Youth and women's ministries",
              ["Youth, women's, choir, ushering and welfare groups exist.", "Name two."],
            ),
            q1(
              "cre10a-church-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Catholic", "Anglican", "Orthodox", "Buddhist"], 1),
              "Anglican",
              ["CPK is the Anglican church.", "Match type to example."],
              table(
                ["Church type", "Examples"],
                [
                  ["Catholic", "Roman Catholic Church"],
                  ["?", "Church of the Province of Kenya (CPK)"],
                  ["Protestant", "PCEA, Methodist, Pentecostal"],
                ],
                "Churches in Kenya",
              ),
            ),
            q1(
              "cre10a-church-08",
              "foundation",
              "What is CRE?",
              mcq(
                [
                  "Computer Related Education",
                  "Christian Religious Education",
                  "Civic and Religious Ethics",
                  "Community Resource Education",
                ],
                1,
              ),
              "Christian Religious Education",
              ["CRE is a school subject teaching Christianity.", "Recall the subject."],
            ),
            q1(
              "cre10a-church-09",
              "standard",
              "Describe two roles the church plays in Kenyan society.",
              text([
                "provides moral guidance and values; runs schools, hospitals and orphanages; offers counselling and care for the sick and poor; promotes peace and reconciliation; advocates for justice",
                "moral guidance, education, health care, community service, peace building",
              ]),
              "e.g. moral guidance and running schools/hospitals",
              ["Give two correct roles.", "Consider church activities in Kenya."],
            ),
            q1(
              "cre10a-church-10",
              "standard",
              "Explain the difference between the Catholic and Protestant churches in Kenya.",
              text([
                "Catholics recognise the Pope's authority, emphasise sacraments and are led by priests; Protestants emerged from the Reformation, reject papal authority, emphasise the Bible and faith alone, and have many denominations",
                "Catholic — Pope, sacraments, priests; Protestant — Bible-centred, many denominations, no Pope",
              ]),
              "Catholic: Pope and sacraments; Protestant: Bible-centred, many denominations",
              ["Give one correct difference for each.", "Basic church history."],
            ),
            q1(
              "cre10a-church-11",
              "standard",
              "What is the significance of baptism in the Christian church?",
              text([
                "baptism is initiation into the church — a public declaration of faith in Jesus Christ; it symbolises washing away of sin and new life in Christ, and many churches baptise infants while others baptise believers",
                "initiation into the church — public declaration of faith and new life in Christ",
              ]),
              "Baptism is initiation into the church — declaring faith in Christ and new life",
              ["Explain meaning and significance.", "Mark 1:9-11; Acts 2:38."],
            ),
            q1(
              "cre10a-church-12",
              "standard",
              "How does the church support education in Kenya?",
              text([
                "many schools were founded by churches (mission schools); churches run academies and colleges; they offer scholarships to poor students; Sunday schools and catechism teach children; moral education complements academic learning",
                "founded schools, run academies, offer scholarships, teach children in Sunday schools",
              ]),
              "Churches founded many schools, run academies, offer scholarships and teach children",
              ["Give at least two correct ways.", "Kenyan context."],
            ),
            bq({
              key: "cre10a-church-13",
              difficulty: "standard",
              prompt:
                "Name two ministries of the church and explain what each does.",
              answer: text([
                "pastoral care — counselling and visiting the sick; youth ministry — guiding young people; women's ministry — supporting women; community service — running schools, hospitals, orphanages; evangelism — spreading the gospel",
                "any two ministries with correct descriptions",
              ]),
              finalAnswer:
                "e.g. pastoral care — counselling the sick; youth ministry — guiding young people",
              steps: [
                [
                  "Name the first ministry correctly with its function.",
                  "Any valid ministry.",
                  "A1",
                ],
                [
                  "Name the second ministry correctly with its function.",
                  "Any valid ministry different from the first.",
                  "A1",
                ],
              ],
              notes: ["Accept any two correct ministries with descriptions."],
            }),
            q1(
              "cre10a-church-14",
              "standard",
              "What challenges does the church face in Kenya today? Name two.",
              text([
                "secularism and declining moral values; corruption in church leadership; 'prospecting gospel' distortions; keeping young people engaged; interfaith tensions; poverty affecting congregations",
                "secularism, corruption in leadership, prosperity gospel, youth disengagement",
              ]),
              "e.g. secularism and corruption in church leadership",
              ["Give two correct challenges.", "Contemporary issues."],
            ),
            q1(
              "cre10a-church-15",
              "standard",
              "Why is religious education (CRE) important in Kenyan schools?",
              text([
                "it teaches moral values, biblical knowledge and Christian living; it helps students understand their faith; it promotes tolerance and respect for other religions; it shapes character and national values",
                "teaches moral values, faith, character and tolerance",
              ]),
              "It teaches moral values, biblical knowledge, character and tolerance",
              ["Explain at least two reasons.", "Curriculum context."],
            ),
            q1(
              "cre10a-church-16",
              "standard",
              "Describe the structure of the church from local to national level.",
              text([
                "local congregations led by pastors/priests; regional oversight by bishops or district superintendents; national denominational headquarters; all under the broader Christian church united in faith",
                "congregation — pastor; region — bishop; nation — denominational headquarters",
              ]),
              "Congregation (pastor), region (bishop), national headquarters",
              ["Describe the hierarchy.", "Basic church polity."],
            ),
            q1(
              "cre10a-church-17",
              "advanced",
              "Discuss the church's role in promoting peace and reconciliation in Kenya.",
              text([
                "Kenya has experienced ethnic violence and political conflict; churches have mediated peace, preached forgiveness and reconciliation, run peace-building programmes and provided neutral spaces for dialogue — fulfilling Jesus' call to be peacemakers",
                "churches mediate peace, preach reconciliation and run peace-building programmes",
              ]),
              "Churches mediate peace, preach reconciliation and provide neutral spaces for dialogue",
              ["Give examples of church peace work.", "Matthew 5:9."],
            ),
            q1(
              "cre10a-church-18",
              "advanced",
              "Evaluate the impact of 'prosperity gospel' teaching on Kenyan churches.",
              text([
                "prosperity gospel claims faith guarantees wealth and health, distorting the gospel into a transaction; it has led some to exploit followers financially and neglect true discipleship; a healthy church balances God's provision with faithful obedience, not guaranteed riches",
                "distorts gospel into transaction, exploits followers; true discipleship is obedience not guaranteed wealth",
              ]),
              "It distorts the gospel into a transaction and can exploit followers; healthy faith is obedience",
              ["Give a balanced evaluation.", "1 Timothy 6:5-10."],
            ),
            q1(
              "cre10a-church-19",
              "advanced",
              "How should the church respond to Kenya's youth who are leaving churches for secular pursuits?",
              text([
                "the church must engage youth through relevant programmes — sports, music, technology, mentorship; address real issues like unemployment and identity; make worship and teaching relevant without compromising truth; model authentic faith that young people can respect",
                "engage through relevant programmes, address real issues, keep truth, model authentic faith",
              ]),
              "Engage youth through relevant programmes, address real issues and model authentic faith",
              ["Give practical suggestions.", "Youth ministry focus."],
            ),
            bq({
              key: "cre10a-church-20",
              difficulty: "advanced",
              prompt:
                "Explain how African Instituted Churches (AICs) differ from missionary-founded churches in Kenya.",
              answer: text([
                "AICs were initiated by Africans, blend Christianity with African culture, customs and music, and emphasise African identity; missionary churches (Catholic, Anglican, PCEA) came from Europe/America, emphasise Western forms and denominations",
                "AICs are African-initiated and culturally blended; missionary churches came from abroad",
              ]),
              finalAnswer:
                "AICs are African-initiated with cultural blending; missionary churches came from abroad",
              steps: [
                [
                  "AICs were initiated by Africans and blend Christianity with African culture, customs and music.",
                  "State the AIC characteristic.",
                  "M1",
                ],
                [
                  "Missionary churches (Catholic, Anglican, PCEA) came from Europe/America and emphasise Western denominational forms.",
                  "State the missionary church characteristic.",
                  "A1",
                ],
              ],
              notes: [
                "Accept examples like PCC, D.O.R, MCS for AICs.",
              ],
            }),
            q1(
              "cre10a-church-21",
              "standard",
              "Discuss the relationship between church and state in Kenya.",
              text([
                "Kenya is a secular state but most citizens are Christian; churches should speak truth to power on moral issues while respecting the separation of church and state; churches run institutions under government regulation; healthy relations balance religious freedom with civic responsibility",
                "secular state, Christian majority; churches speak on moral issues while respecting separation",
              ]),
              "Kenya is secular with a Christian majority; churches should balance moral witness with civic responsibility",
              ["Explain the balance.", "Constitutional context."],
            ),
            q1(
              "cre10a-church-22",
              "advanced",
              "A student says, 'The church is only for Sundays — it has nothing to do with society.' Evaluate this claim.",
              text([
                "the claim is wrong: the church is called to be salt and light in society — running schools and hospitals, caring for orphans, promoting justice, offering counselling, building peace; its mission extends far beyond Sunday worship",
                "wrong — the church serves society through education, health, justice and care",
              ]),
              "Incorrect — the church serves society through education, health, justice and care",
              ["Evaluate with examples.", "Matthew 5:13-16."],
            ),
            q1(
              "cre10a-church-23",
              "standard",
              "Discuss how the church can contribute to national development in Kenya.",
              text([
                "through education (schools, scholarships), health care (hospitals, clinics), economic empowerment (chamas, vocational training), moral formation (values, integrity), peace building and advocacy for the poor — churches are major development actors alongside government and NGOs",
                "education, health, economic empowerment, moral formation, peace building",
              ]),
              "Churches contribute through education, health, economic empowerment, moral formation and peace building",
              ["Give at least three contributions.", "Development perspective."],
            ),
          ],
        }),
        makeConcept({
          slug: "contemporary-moral-challenges",
          title: "Contemporary moral challenges",
          summary:
            "Analyse moral challenges facing Kenyan youth — corruption, drug abuse, environmental degradation, exam malpractice and early marriage — and Christian responses.",
          lesson: {
            objectives: [
              "Define corruption, drug abuse and exam malpractice",
              "Describe environmental degradation and other challenges facing Kenya",
              "Explain how Christians should respond to contemporary moral issues",
            ],
            explanation: [
              "Corruption is the misuse of power or position for private gain — stealing public funds, taking bribes, favouritism and embezzlement. It is a grave sin against God's justice and a major obstacle to Kenya's development. Drug abuse is the harmful use of substances — alcohol, bhang (marijuana), cocaine, khat (miraa) and inhalants — which destroys health, families and futures. Exam malpractice is cheating in examinations — copying, leaking papers, impersonation — which undermines education's integrity.",
              "Environmental degradation is another critical challenge — deforestation, pollution, soil erosion, climate change and waste mismanagement threaten Kenya's future. Water scarcity, drought and flooding affect millions. The Bible calls humans to be stewards of creation — 'the earth is the Lord's' — so environmental care is a religious duty, not just a political issue. Other challenges include early marriage, gender-based violence, teenage pregnancy, HIV/AIDS, social media misuse and the erosion of family values.",
              "The causes of these challenges are complex: poverty and unemployment, weak institutions, peer pressure, family breakdown, media influence, lack of moral education and greed. Christians must address both symptoms and root causes — not just condemning but offering alternatives, counselling, accountability and hope.",
              "Christian responses are practical and prophetic. Against corruption: honesty in all dealings, integrity in public service, advocacy for transparent institutions. Against drugs: self-discipline, wise choices, church counselling, peer support groups. Against environmental degradation: stewardship — planting trees, conserving water, proper waste disposal. Against exam malpractice: honesty even under pressure, trust in God rather than cheating. The church must model and teach the values it preaches — integrity, self-control, justice and care for creation.",
            ],
            keyFacts: [
              {
                title: "Corruption",
                statement:
                  "Misuse of power for private gain — stealing, bribes, favouritism.",
              },
              {
                title: "Drug abuse",
                statement:
                  "Harmful use of substances — alcohol, bhang, cocaine, khat.",
              },
              {
                title: "Exam malpractice",
                statement: "Cheating in examinations — copying, leaking, impersonation.",
              },
              {
                title: "Stewardship",
                statement:
                  "Caring for God's creation — trees, water, soil, animals.",
              },
            ],
            workedExample: {
              problem:
                "A student is offered money to leak KCSE exam papers. What should they do and why?",
              steps: [
                "Leaking papers is exam malpractice — a crime and a sin against honesty.",
                "Refuse, report the offer, and trust God rather than money — integrity matters more than gain.",
              ],
              answer:
                "Refuse and report — integrity and honesty are worth more than money; God rewards faithfulness.",
            },
            commonMistakes: [
              "Thinking corruption only affects leaders — it exists at all levels, including small bribes",
              "Believing drug abuse only affects 'bad' people — addiction can trap anyone",
              "Thinking exam cheating is 'smart' — it destroys learning and character",
              "Ignoring environmental degradation because it seems 'too big' — individual stewardship matters",
            ],
            realLifeLink:
              "Kenya's 'narcotics control' campaigns, church anti-drug programmes, and tree-planting initiatives like the government's goal of 15 billion trees all show communities responding to these challenges — Christians are often at the forefront.",
            diagrams: [challengeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Corruption",
              statement: "Misuse of power for private gain.",
            },
            {
              kind: "definition",
              title: "Drug abuse",
              statement: "Harmful use of substances.",
            },
            {
              kind: "principle",
              title: "Stewardship",
              statement: "Caring for God's creation as managers, not owners.",
            },
            {
              kind: "principle",
              title: "Integrity",
              statement: "Honesty and consistency between belief and action.",
            },
          ],
          questions: [
            q1(
              "cre10a-cont-01",
              "foundation",
              "What is corruption?",
              mcq(
                [
                  "Working hard for success",
                  "Misuse of power or position for private gain",
                  "Sharing resources equally",
                  "Following the law",
                ],
                1,
              ),
              "Misuse of power or position for private gain",
              ["Corruption = stealing, bribes, favouritism.", "Recall the definition."],
            ),
            q1(
              "cre10a-cont-02",
              "foundation",
              "What is drug abuse?",
              mcq(
                [
                  "Using medicine correctly",
                  "Harmful use of substances like alcohol, bhang or cocaine",
                  "Exercise and fitness",
                  "Eating healthy food",
                ],
                1,
              ),
              "Harmful use of substances like alcohol, bhang or cocaine",
              ["Drug abuse = harmful substance use.", "Recall the definition."],
            ),
            q1(
              "cre10a-cont-03",
              "foundation",
              "What is exam malpractice?",
              mcq(
                [
                  "Studying hard for exams",
                  "Cheating in examinations — copying, leaking, impersonation",
                  "Taking exams on time",
                  "Writing clear answers",
                ],
                1,
              ),
              "Cheating in examinations — copying, leaking, impersonation",
              ["Exam malpractice = cheating.", "Recall the definition."],
            ),
            q1(
              "cre10a-cont-04",
              "foundation",
              "Name two substances commonly abused by Kenyan youth.",
              mcq(
                [
                  "Alcohol and bhang (marijuana)",
                  "Water and juice",
                  "Tea and milk",
                  "Bread and rice",
                ],
                0,
              ),
              "Alcohol and bhang (marijuana)",
              ["Alcohol, bhang, cocaine, khat are common.", "Name two."],
            ),
            q1(
              "cre10a-cont-05",
              "foundation",
              "What does HIV stand for?",
              mcq(
                [
                  "Human Infection Virus",
                  "Human Immunodeficiency Virus",
                  "Health Infection Vaccine",
                  "High Immune Virus",
                ],
                1,
              ),
              "Human Immunodeficiency Virus",
              ["HIV attacks the immune system.", "Recall the abbreviation."],
            ),
            q1(
              "cre10a-cont-06",
              "foundation",
              "What is environmental degradation?",
              mcq(
                [
                  "Planting trees",
                  "Damage to the environment — deforestation, pollution, soil erosion",
                  "Recycling waste",
                  "Saving water",
                ],
                1,
              ),
              "Damage to the environment — deforestation, pollution, soil erosion",
              ["Environmental degradation harms nature.", "Recall the definition."],
            ),
            q1(
              "cre10a-cont-07",
              "foundation",
              "What is stewardship of creation?",
              mcq(
                [
                  "Owning the earth",
                  "Caring for God's creation as responsible managers",
                  "Ignoring nature",
                  "Exploiting resources",
                ],
                1,
              ),
              "Caring for God's creation as responsible managers",
              ["Stewardship = managing God's creation wisely.", "Recall the concept."],
            ),
            q1(
              "cre10a-cont-08",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Exam malpractice", "Environmental degradation", "Early marriage", "HIV/AIDS"], 1),
              "Environmental degradation",
              ["Stewardship responds to environmental degradation.", "Match challenge to response."],
              table(
                ["Challenge", "Christian response"],
                [
                  ["Corruption", "Honesty and integrity"],
                  ["Drug abuse", "Discipline and counselling"],
                  ["?", "Stewardship of creation"],
                ],
                "Moral challenges",
              ),
            ),
            q1(
              "cre10a-cont-09",
              "standard",
              "Describe two effects of drug abuse on young people.",
              text([
                "physical and mental health damage; addiction leading to dependency; academic failure and dropouts; family breakdown; involvement in crime; wasted potential",
                "health damage, addiction, academic failure, family breakdown, crime",
              ]),
              "e.g. health damage and academic failure",
              ["Give two correct effects.", "Any two valid effects."],
            ),
            q1(
              "cre10a-cont-10",
              "standard",
              "Explain two causes of corruption in Kenya.",
              text([
                "greed and love of money; weak institutions and poor enforcement; poverty driving 'survival corruption'; cultural tolerance of bribery; lack of accountability; poor salaries",
                "greed, weak institutions, poverty, cultural tolerance, lack of accountability",
              ]),
              "e.g. greed and weak institutions",
              ["Give two correct causes.", "Economic and social factors."],
            ),
            q1(
              "cre10a-cont-11",
              "standard",
              "How should a Christian student respond to exam pressure honestly?",
              text([
                "prepare thoroughly through hard work; trust God rather than resort to cheating; maintain integrity even when results seem important; remember that honesty is a Christian virtue and God's honour matters more than grades",
                "prepare hard, trust God, maintain integrity — honesty over grades",
              ]),
              "Prepare hard, trust God and maintain integrity — honesty over grades",
              ["Give practical Christian response.", "Integrity under pressure."],
            ),
            q1(
              "cre10a-cont-12",
              "standard",
              "Explain why environmental degradation is a moral and religious issue.",
              text([
                "the earth is God's creation — humans are stewards, not owners; destroying creation violates our God-given responsibility; pollution and deforestation harm present and future generations — caring for creation is worship and obedience",
                "earth is God's creation; stewardship is obedience; degradation harms generations",
              ]),
              "Environmental care is stewardship — our God-given responsibility to care for creation",
              ["Connect theology to ecology.", "Genesis 1:28; Psalm 24:1."],
            ),
            q1(
              "cre10a-cont-13",
              "standard",
              "Name three ways Christians can combat drug abuse in their communities.",
              text([
                "preach and teach about self-control and the dangers; provide counselling and support for addicts; promote positive youth activities (sports, clubs, talent); work with parents and schools; support rehabilitation programmes",
                "teach, counsel, provide activities, work with parents, support rehabilitation",
              ]),
              "e.g. teaching, counselling and positive youth activities",
              ["Give three practical ways.", "Church and community response."],
            ),
            bq({
              key: "cre10a-cont-14",
              difficulty: "standard",
              prompt:
                "State two effects of corruption on Kenya's development and one Christian response.",
              answer: text([
                "effects: stolen public funds, poor services, lost investor confidence, inequality; response: honesty, integrity, advocacy for transparent institutions, accountability",
                "effects — stolen funds, poor services, lost confidence; response — integrity and accountability",
              ]),
              finalAnswer:
                "e.g. stolen funds and poor services; response: integrity and accountability",
              steps: [
                [
                  "Name two correct effects: stolen funds, poor services, lost investor confidence, inequality, unemployment.",
                  "Give two effects.",
                  "A1",
                ],
                [
                  "Give one Christian response: personal honesty, integrity in public service, advocacy for accountability, supporting anti-corruption agencies.",
                  "Give one response.",
                  "A1",
                ],
              ],
              notes: ["Accept any reasonable effects and responses."],
            }),
            q1(
              "cre10a-cont-15",
              "standard",
              "What is early marriage and why is it harmful?",
              text([
                "early marriage is marriage before physical and emotional maturity — often involving girls; it denies education, risks health complications, traps girls in poverty and violates their rights to childhood and development",
                "marriage before maturity — denies education, health risks, poverty, violates rights",
              ]),
              "Marriage before maturity — denies education, risks health, traps in poverty, violates rights",
              ["Define and give harms.", "Kenyan context."],
            ),
            q1(
              "cre10a-cont-16",
              "standard",
              "How does social media misuse challenge Christian youth?",
              text([
                "exposure to immoral content, cyberbullying, addiction reducing study time, false values and comparison culture, sexting and privacy risks — Christians must use media wisely and guard their hearts",
                "immoral content, cyberbullying, addiction, false values, privacy risks",
              ]),
              "e.g. immoral content and cyberbullying",
              ["Give two correct challenges.", "Digital age issues."],
            ),
            q1(
              "cre10a-cont-17",
              "advanced",
              "Discuss how corruption undermines Kenya's development and what Christians can do about it.",
              text([
                "corruption steals billions meant for schools, hospitals and roads; it drives away investors and deepens inequality; Christians should model integrity personally, refuse to pay or accept bribes, support whistleblowers, advocate for transparent governance and vote for accountable leaders",
                "steals funds, drives investors away, deepens inequality; Christians model integrity, refuse bribes, advocate accountability",
              ]),
              "Corruption steals development funds and drives away investors; Christians must model integrity and advocate accountability",
              ["Explain impact and give Christian actions.", "Economic and ethical analysis."],
            ),
            q1(
              "cre10a-cont-18",
              "advanced",
              "Evaluate the role of the church in combating drug abuse among Kenyan youth.",
              text([
                "the church is well-placed — it reaches youth through schools and youth groups, offers moral teaching, provides counselling and community; but it must go beyond condemnation to rehabilitation, family support and addressing root causes like poverty and peer pressure",
                "church reaches youth and offers counselling but must go beyond condemnation to rehabilitation and root causes",
              ]),
              "The church can reach and counsel youth but must address root causes, not just condemn",
              ["Give balanced evaluation.", "Romans 12:2; 1 Corinthians 6:12."],
            ),
            q1(
              "cre10a-cont-19",
              "advanced",
              "Discuss Christian stewardship in the face of climate change in Kenya.",
              text([
                "Kenya faces drought, flooding and food insecurity from climate change; Christians believe creation is God's gift to steward — plant trees, conserve water and energy, reduce waste, support climate justice; environmental care is obedience to God's command to 'work and keep' the garden",
                "steward creation — plant trees, conserve resources, support climate justice; care for creation is obedience",
              ]),
              "Climate care is stewardship — Christians should conserve resources and support climate justice",
              ["Connect faith to environmental action.", "Genesis 2:15."],
            ),
            bq({
              key: "cre10a-cont-20",
              difficulty: "advanced",
              prompt:
                "Explain why integrity matters to a Christian even when 'everyone cheats' in exams or business.",
              answer: text([
                "integrity means consistency between belief and action — Christians represent Christ's character; cheating may bring short-term gain but destroys trust, conscience and witness; God sees everything and rewards faithfulness — 'whatever you do, work at it with all your heart, as for the Lord'",
                "integrity reflects Christ, builds trust, honours God who sees all; short-term cheating destroys character",
              ]),
              finalAnswer:
                "Integrity reflects Christ and honours God — short-term cheating destroys character and trust",
              steps: [
                [
                  "Integrity means consistency between belief and action — Christians represent Christ's character.",
                  "Define integrity's Christian meaning.",
                  "M1",
                ],
                [
                  "Cheating brings short-term gain but destroys trust, conscience and witness; God sees all and rewards faithfulness (Colossians 3:23).",
                  "Explain why integrity matters despite pressure.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre10a-cont-21",
              "standard",
              "Discuss how early marriage and gender-based violence are connected and how the church should respond.",
              text([
                "both stem from harmful gender norms and poverty — girls are seen as burdens or economic assets; early marriage exposes girls to GBV and health risks; the church must teach dignity and equality, protect girls' education, challenge harmful practices and support survivors",
                "both stem from harmful norms and poverty; church must teach dignity, protect education, challenge practices, support survivors",
              ]),
              "Both stem from harmful norms and poverty; church must teach dignity, protect education and support survivors",
              ["Explain connection and response.", "Integrated approach."],
            ),
            q1(
              "cre10a-cont-22",
              "standard",
              "A student argues, 'Corruption is everywhere — one person can't make a difference.' Evaluate this claim.",
              text([
                "the claim is partially true but wrong in conclusion: while corruption is systemic, individual integrity matters — refusing bribes, not stealing, being honest in small things; when many individuals act with integrity, systems change; Jesus called his followers to be salt and light, not to wait for others",
                "partially true but wrong — individual integrity matters and collective integrity changes systems",
              ]),
              "Partially true — but individual integrity matters and collective integrity changes systems",
              ["Balanced evaluation.", "Matthew 5:13-16."],
            ),
            q1(
              "cre10a-cont-23",
              "advanced",
              "Discuss how Christian values can help solve Kenya's unemployment and poverty challenges.",
              text([
                "Christian values promote honesty in business (no shortcuts, no exploitation), diligence and stewardship of resources, generosity and community support (chamas, table banking), creativity and hard work — churches can teach vocational skills, support small businesses and model economic ethics",
                "honesty, diligence, stewardship, generosity, community support; churches teach skills and support enterprise",
              ]),
              "Christian values — honesty, diligence, stewardship, generosity — support enterprise and community uplift",
              ["Link faith to economic life.", "Colossians 3:23-24."],
            ),
          ],
        }),
      ],
    },
  ],
};
