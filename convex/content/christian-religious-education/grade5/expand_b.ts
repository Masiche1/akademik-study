import {
  bq,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 5 Christian Religious Education — expansion strand B.
 * Covers NEW topics: David and Solomon (kings of Israel), Samuel and the
 * prophets (including Elijah), and John the Baptist.
 * Question keys are prefixed "cre5b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const davidTable = table(
  ["Event", "What happened"],
  [
    ["Called by Samuel", "Samuel anointed the young shepherd David as the next king"],
    ["Killed Goliath", "David defeated the giant Goliath with a sling and a stone"],
    ["King of Israel", "David became king and made Jerusalem the capital"],
    ["Psalm writer", "David wrote many psalms, such as Psalm 23"],
    ["Repented", "David turned from sin and trusted God to forgive him"],
  ],
  "The story of David",
);

const solomonTable = table(
  ["Event", "What happened"],
  [
    ["Asked for wisdom", "Solomon asked God for wisdom to lead the people well"],
    ["Built the Temple", "Solomon built the first Temple in Jerusalem"],
    ["Queen of Sheba", "The Queen of Sheba visited Solomon and was amazed"],
    ["Wrote wisdom books", "Solomon wrote Proverbs, Ecclesiastes and the Song of Songs"],
    ["Kingdom divided", "After Solomon's death the kingdom divided into two"],
  ],
  "The story of Solomon",
);

const prophetsTable = table(
  ["Person", "What they did"],
  [
    ["Samuel", "Heard God's voice as a boy and anointed kings for Israel"],
    ["Elijah", "Confronted wicked King Ahab and called fire from heaven"],
    ["Elisha", "Elijah's helper who carried on God's work after him"],
    ["Prophets", "They spoke God's word and called people back to Him"],
  ],
  "Prophets of Israel",
);

const johnTable = table(
  ["Event", "What happened"],
  [
    ["Born to elderly parents", "Zechariah and Elizabeth had John in their old age"],
    ["Wilderness preacher", "John preached in the wilderness near the Jordan River"],
    ["Baptism of repentance", "He baptized people who turned from their sins"],
    ["Pointed to Jesus", "John said, 'He is the Lamb of God'"],
    ["Baptized Jesus", "John baptized Jesus in the River Jordan"],
  ],
  "The story of John the Baptist",
);

/* ------------------------------------------------------------------ */
/* Strand: Kings, Prophets and the Way to Jesus                        */
/* ------------------------------------------------------------------ */

export const cre5ExpandB: StrandSeed = {
  slug: "kings-prophets-and-john",
  title: "Kings, Prophets and the Way to Jesus",
  subStrands: [
    {
      slug: "the-kings",
      title: "Kings of Israel",
      description:
        "Learn how God used David and Solomon — the shepherd king and the wise king who built the Temple.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "david-the-shepherd-king",
          title: "David: The Shepherd King",
          summary:
            "Tell the story of David from shepherd boy to king, including Goliath, Jerusalem and the psalms he wrote.",
          lesson: {
            objectives: [
              "Recall David's early life as a shepherd in Bethlehem",
              "Describe how David became king of Israel",
              "Explain what made David a 'man after God's own heart'",
            ],
            explanation: [
              "David was the youngest son of Jesse, a farmer in Bethlehem. While his older brothers worked in the fields, David looked after the family's sheep. He was a shepherd, a musician and a brave young man.",
              "When the Philistine army threatened Israel, a giant named Goliath challenged a soldier to fight him. David, though only a boy, trusted God, picked up five smooth stones and a sling, and defeated Goliath. King Saul heard of David's courage and made him a leader in his army.",
              "After Saul died, David became king over all Israel. He made Jerusalem his capital and God promised him that his family would rule forever. David wrote many psalms — prayers and songs such as Psalm 23, 'The Lord is my shepherd'.",
              "David was not perfect — he sinned with Bathsheba and faced hard consequences. But when he turned back to God and repented, God forgave him. That is why the Bible calls David 'a man after God's own heart': he loved God and trusted Him even after he failed.",
            ],
            keyFacts: [
              {
                title: "Bethlehem",
                statement: "David's hometown, where he worked as a shepherd.",
              },
              {
                title: "Goliath",
                statement: "The giant David defeated with a sling and a stone.",
              },
              {
                title: "Jerusalem",
                statement: "The city David made the capital of Israel.",
              },
              {
                title: "Psalms",
                statement: "The songs and prayers David wrote, such as Psalm 23.",
              },
            ],
            workedExample: {
              problem:
                "How did David show courage when he faced Goliath?",
              steps: [
                "David was only a boy, but he trusted God.",
                "He used a sling and a stone to defeat the giant.",
              ],
              answer:
                "He trusted God and defeated Goliath with a sling and a stone",
            },
            commonMistakes: [
              "Thinking David was a giant himself — Goliath was the giant",
              "Thinking David was the first king — Saul was king before him",
              "Thinking David never sinned — he repented and God forgave him",
            ],
            realLifeLink:
              "Psalm 23 is sung and read in Kenyan churches every Sunday. David's prayer 'The Lord is my shepherd; I shall not want' reminds Christians that God cares for them like a shepherd cares for sheep.",
            diagrams: [davidTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Shepherd",
              statement:
                "A person who looks after sheep; David was a shepherd before he was king.",
            },
            {
              kind: "principle",
              title: "A man after God's heart",
              statement:
                "David loved God and trusted Him, and repented when he sinned.",
            },
          ],
          questions: [
            q1(
              "cre5b-david-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He wrote the book of Proverbs",
                  "He defeated the giant Goliath with a sling and a stone",
                  "He built the first Temple",
                  "He led the Israelites out of Egypt",
                ],
                1,
              ),
              "He defeated the giant Goliath with a sling and a stone",
              [
                "David killed Goliath as a young shepherd boy.",
                "Recall what David did to Goliath.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Called by Samuel", "Samuel anointed David as the next king"],
                  ["Goliath", "?"],
                  ["King of Israel", "He made Jerusalem the capital"],
                ],
                "The story of David",
              ),
            ),
            q1(
              "cre5b-david-02",
              "foundation",
              "In which town was David born and where he worked as a shepherd?",
              mcq(["Nazareth", "Bethlehem", "Jericho", "Cairo"], 1),
              "Bethlehem",
              [
                "David was from Bethlehem, the town of Jesse.",
                "Recall David's hometown.",
              ],
            ),
            q1(
              "cre5b-david-03",
              "foundation",
              "Who was the giant that David defeated?",
              mcq(["Goliath", "Goli", "Samson", "Nebuchadnezzar"], 0),
              "Goliath",
              [
                "Goliath was the Philistine giant David defeated.",
                "Recall the giant's name.",
              ],
            ),
            q1(
              "cre5b-david-04",
              "foundation",
              "What weapon did David use to defeat Goliath?",
              mcq(
                [
                  "A sword and shield",
                  "A sling and a stone",
                  "A bow and arrow",
                  "A spear",
                ],
                1,
              ),
              "A sling and a stone",
              [
                "David picked five smooth stones and used his sling.",
                "Recall the weapon David used.",
              ],
            ),
            q1(
              "cre5b-david-05",
              "foundation",
              "What was David's job before he became king?",
              mcq(
                ["A farmer's son who herded sheep", "A soldier in Egypt", "A priest", "A fisherman"],
                0,
              ),
              "A farmer's son who herded sheep",
              [
                "David looked after his father's sheep as a shepherd.",
                "Recall David's early work.",
              ],
            ),
            q1(
              "cre5b-david-06",
              "foundation",
              "Who anointed David as the next king of Israel?",
              mcq(["Moses", "Samuel", "Solomon", "Elijah"], 1),
              "Samuel",
              [
                "The prophet Samuel anointed David.",
                "Recall who anointed David.",
              ],
            ),
            bq({
              key: "cre5b-david-07",
              difficulty: "foundation",
              prompt: "State two things David did that made him famous.",
              answer: text([
                "he defeated goliath the giant and became king of israel; he made jerusalem the capital and wrote psalms",
                "defeated goliath and became king of israel",
              ]),
              finalAnswer:
                "He defeated Goliath and became king of Israel, making Jerusalem his capital",
              steps: [
                [
                  "David defeated the giant Goliath.",
                  "First famous act.",
                  "B1",
                ],
                [
                  "David became king and made Jerusalem the capital.",
                  "Second famous act.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-david-08",
              "foundation",
              "What is a psalm?",
              mcq(
                [
                  "A law given to Moses",
                  "A song or prayer, many of which David wrote",
                  "A type of bread",
                  "A city in Israel",
                ],
                1,
              ),
              "A song or prayer, many of which David wrote",
              [
                "The psalms are songs and prayers; David wrote many.",
                "Recall the definition of a psalm.",
              ],
            ),
            q1(
              "cre5b-david-09",
              "foundation",
              "What does Psalm 23 begin with?",
              mcq(
                [
                  "The Lord is my shepherd; I shall not want",
                  "Blessed are the poor in spirit",
                  "Our Father who art in heaven",
                  "In the beginning God created",
                ],
                0,
              ),
              "The Lord is my shepherd; I shall not want",
              [
                "Psalm 23 is David's famous shepherd psalm.",
                "Recall the opening of Psalm 23.",
              ],
            ),
            q1(
              "cre5b-david-10",
              "foundation",
              "What city did David make the capital of Israel?",
              mcq(["Bethlehem", "Jerusalem", "Samaria", "Nineveh"], 1),
              "Jerusalem",
              [
                "David made Jerusalem the capital city.",
                "Recall the capital.",
              ],
            ),
            bq({
              key: "cre5b-david-11",
              difficulty: "standard",
              prompt:
                "Explain how David's life shows that God can use ordinary people for great things.",
              answer: text([
                "david was only a young shepherd boy but god chose him to defeat goliath and become king; god does not choose people by age or fame but by faith",
                "god chose a humble shepherd to be king, showing he can use anyone who trusts him",
              ]),
              finalAnswer:
                "God chose a humble shepherd boy to defeat Goliath and become king — He can use anyone who trusts Him",
              steps: [
                [
                  "David was young and ordinary — a shepherd boy.",
                  "Describe David's humble start.",
                  "M1",
                ],
                [
                  "God used him to defeat Goliath and lead Israel.",
                  "Show what God did through him.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5b-david-12",
              difficulty: "standard",
              prompt:
                "Describe what happened when Goliath challenged the Israelite army.",
              answer: text([
                "goliath the giant challenged a soldier to fight him; david a young shepherd came forward, trusted god and defeated him with a sling and a stone",
                "david volunteered to fight the giant goliath and won with a sling and stone",
              ]),
              finalAnswer:
                "Goliath challenged the army; David, a young shepherd, defeated him with a sling and a stone",
              steps: [
                [
                  "Goliath the giant challenged Israel's soldiers.",
                  "Describe the challenge.",
                  "M1",
                ],
                [
                  "David defeated Goliath using a sling and a stone.",
                  "Describe the outcome.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-david-13",
              "standard",
              "Why did the people of Israel want David to be their king?",
              mcq(
                [
                  "Because he was the richest man",
                  "Because he had shown courage and God had blessed him",
                  "Because he was the oldest",
                  "Because he had a big army",
                ],
                1,
              ),
              "Because he had shown courage and God had blessed him",
              [
                "David's courage against Goliath and God's favour made him king.",
                "Infer why David was chosen.",
              ],
            ),
            bq({
              key: "cre5b-david-14",
              difficulty: "standard",
              prompt:
                "What does the phrase 'a man after God's own heart' mean?",
              answer: text([
                "it means david loved god and trusted him; even when he sinned he repented and turned back to god",
                "it means david pleased god by loving and obeying him",
              ]),
              finalAnswer:
                "David loved and trusted God, and repented when he sinned",
              steps: [
                [
                  "David loved and trusted God in his life.",
                  "Explain the love for God.",
                  "M1",
                ],
                [
                  "When he sinned, he repented and was forgiven.",
                  "Explain the repentance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-david-15",
              "standard",
              "Read the passage. What does David's story teach about trusting God in hard situations?",
              mcq(
                [
                  "Trust God only when things are easy",
                  "Trust God even when we feel afraid or small",
                  "Never trust God with big problems",
                  "Trust only in church buildings",
                ],
                1,
              ),
              "Trust God even when we feel afraid or small",
              [
                "David was a boy facing a giant, yet he trusted God.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "David was just a shepherd boy when the giant Goliath came out to fight. All the soldiers were afraid. But David said, 'The battle belongs to the Lord.' He trusted God, picked up his sling and five stones, and defeated the giant.",
                  "Later, David became the greatest king Israel had ever known.",
                ],
                { title: "David and Goliath" },
              ),
            ),
            bq({
              key: "cre5b-david-16",
              difficulty: "standard",
              prompt:
                "Name two ways David showed his love for God in his life.",
              answer: text([
                "he wrote psalms praising god; he obeyed god and trusted him even when afraid",
                "he prayed and sang psalms to god; he trusted god to help him defeat goliath",
              ]),
              finalAnswer:
                "He wrote psalms praising God and trusted and obeyed Him even when afraid",
              steps: [
                [
                  "David wrote psalms that praised and prayed to God.",
                  "First way.",
                  "B1",
                ],
                [
                  "David trusted and obeyed God even when afraid.",
                  "Second way.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two clear examples of David loving or obeying God.",
              ],
            }),
            q1(
              "cre5b-david-17",
              "standard",
              "Who was Saul in the story of David?",
              mcq(
                [
                  "David's father",
                  "The first king of Israel who David served before becoming king himself",
                  "The giant David fought",
                  "A prophet who wrote the psalms",
                ],
                1,
              ),
              "The first king of Israel who David served before becoming king himself",
              [
                "Saul was king before David; David was his armour-bearer and later replaced him.",
                "Recall Saul's role.",
              ],
            ),
            bq({
              key: "cre5b-david-18",
              difficulty: "standard",
              prompt:
                "Explain why David is called a 'man after God's own heart'.",
              answer: text([
                "because he loved god, trusted him and obeyed him; even when he made mistakes he turned back to god in repentance",
                "he pleased god by loving and obeying him and by repenting when he sinned",
              ]),
              finalAnswer:
                "Because he loved, trusted and obeyed God, and repented when he sinned",
              steps: [
                [
                  "David loved and obeyed God throughout his life.",
                  "Love and obedience.",
                  "M1",
                ],
                [
                  "He repented and turned back to God after sinning.",
                  "Repentance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-david-19",
              "advanced",
              "David sinned but was still called a man after God's heart. Evaluate how his repentance teaches Christians to respond when they sin.",
              mcq(
                [
                  "Christians should hide their sins forever",
                  "Christians should turn back to God, confess and ask for forgiveness",
                  "Christians should blame others for their sins",
                  "Once you sin, God will never forgive you",
                ],
                1,
              ),
              "Christians should turn back to God, confess and ask for forgiveness",
              [
                "David's repentance shows God forgives those who turn back to Him.",
                "Evaluate the lesson for today.",
              ],
            ),
            bq({
              key: "cre5b-david-20",
              difficulty: "advanced",
              prompt:
                "A classmate says, 'David was perfect, so his story is not like mine.' Using what you have learned, explain why this statement is partly wrong.",
              answer: text([
                "david was not perfect; he sinned but he loved and trusted god and repented; his story shows god forgives imperfect people who turn back to him",
                "david sinned too; his value is that he repented and trusted god, which is what matters",
              ]),
              finalAnswer:
                "David was not perfect — he sinned but loved, trusted and repented to God",
              steps: [
                [
                  "David was not perfect; he sinned during his life.",
                  "Correct the false idea.",
                  "M1",
                ],
                [
                  "He loved, trusted and repented to God, which is why he is honoured.",
                  "Explain what really mattered.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-david-21",
              "advanced",
              "Why did God choose David, a shepherd boy, rather than a famous warrior to be king?",
              mcq(
                [
                  "Because David was the strongest man alive",
                  "Because God looks at the heart — David loved and trusted Him",
                  "Because David paid God a lot of money",
                  "Because David was the oldest son",
                ],
                1,
              ),
              "Because God looks at the heart — David loved and trusted Him",
              [
                "God chose David for his heart and faith, not outward strength.",
                "Analyse God's choice of David.",
              ],
            ),
            bq({
              key: "cre5b-david-22",
              difficulty: "advanced",
              prompt:
                "Compare how David trusted God as a boy facing Goliath with how he trusted God as a king facing his enemies. What does this teach about faith at every stage of life?",
              answer: text([
                "david trusted god both as a boy and as a king; faith in god is needed whether we are young or old, weak or strong",
                "faith means trusting god in every situation of life, from childhood to leadership",
              ]),
              finalAnswer:
                "Faith means trusting God in every stage and situation of life",
              steps: [
                [
                  "As a boy, David trusted God against Goliath.",
                  "Faith in youth.",
                  "M1",
                ],
                [
                  "As king, David trusted God in battles and troubles.",
                  "Faith in leadership.",
                  "M1",
                ],
                [
                  "Both show trusting God applies to every stage of life.",
                  "State the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-david-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He defeated Goliath and became king of Israel",
                  "He built the Temple in Jerusalem",
                  "He was taken to heaven in a chariot of fire",
                  "He wrote the book of Genesis",
                ],
                0,
              ),
              "He defeated Goliath and became king of Israel",
              [
                "David was the shepherd boy who became king.",
                "Recall David's main achievement.",
              ],
              table(
                ["King", "Main achievement"],
                [
                  ["David", "?"],
                  ["Solomon", "Built the Temple in Jerusalem"],
                ],
                "Kings of Israel",
              ),
            ),
            bq({
              key: "cre5b-david-24",
              difficulty: "standard",
              prompt:
                "List three lessons a child can learn from David's life.",
              answer: text([
                "trust god even when afraid; be brave because god is with us; when we sin, turn back to god and repent",
                "trust god, be courageous and repent when we sin",
              ]),
              finalAnswer:
                "Trust God when afraid, be courageous, and repent when we sin",
              steps: [
                [
                  "Trust God even when afraid or facing difficulties.",
                  "Lesson one.",
                  "B1",
                ],
                [
                  "Be courageous because God is with us.",
                  "Lesson two.",
                  "B1",
                ],
                [
                  "When we sin, turn back to God and repent.",
                  "Lesson three.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for any three reasonable lessons from David's life.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "solomon-and-the-temple",
          title: "Solomon and the Temple",
          summary:
            "Describe Solomon's wisdom, the building of the Temple in Jerusalem, and the lessons of his life.",
          lesson: {
            objectives: [
              "Explain why Solomon asked God for wisdom",
              "Describe the building of the Temple in Jerusalem",
              "Describe the Queen of Sheba's visit and Solomon's later mistakes",
            ],
            explanation: [
              "Solomon was the son of David and Bathsheba. When he became king, God appeared to him in a dream and asked what he wanted. Solomon did not ask for riches or a long life — he asked for wisdom to lead God's people well. God was pleased and gave him great wisdom, as well as riches and honour.",
              "Solomon built the first Temple in Jerusalem, a beautiful house for God to be worshipped in. It took many years and thousands of workers. The Temple became the centre of Israel's worship, where people offered sacrifices and prayed.",
              "Solomon became very famous. Kings and queens came to hear his wisdom — the most famous visitor was the Queen of Sheba, who travelled a long way to meet him. Solomon wrote books of wisdom, including Proverbs, Ecclesiastes and the Song of Songs.",
              "But Solomon made a serious mistake later in life. He married many foreign wives who worshipped idols, and he built places for their gods. Because of this, God said the kingdom would be divided after Solomon's death — and it was. Solomon's story teaches that wisdom and success do not protect us from choosing wrong.",
            ],
            keyFacts: [
              {
                title: "Wisdom",
                statement: "Solomon asked God for wisdom and received it, plus riches and honour.",
              },
              {
                title: "The Temple",
                statement: "The beautiful house Solomon built in Jerusalem for worshipping God.",
              },
              {
                title: "Queen of Sheba",
                statement: "The queen who visited Solomon and was amazed by his wisdom.",
              },
              {
                title: "Divided kingdom",
                statement: "After Solomon's death the kingdom split into two parts.",
              },
            ],
            workedExample: {
              problem:
                "Why was Solomon's request to God so pleasing?",
              steps: [
                "Solomon asked for wisdom, not riches or fame.",
                "God gave him wisdom plus riches and honour.",
              ],
              answer:
                "He asked to lead God's people well, so God gave him wisdom",
            },
            commonMistakes: [
              "Thinking the Temple was Solomon's palace — it was a house for worshipping God",
              "Thinking Solomon stayed wise all his life — he turned to idolatry late in life",
              "Thinking the Queen of Sheba was Solomon's wife — she was a visitor",
            ],
            realLifeLink:
              "Kenyan churches still speak of Solomon's wisdom — his Proverbs are read for guidance. His story also warns children not to let success lead them away from God.",
            diagrams: [solomonTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Ask for wisdom",
              statement:
                "Solomon asked God for wisdom to serve others, and God gave it generously.",
            },
            {
              kind: "principle",
              title: "Success is not enough",
              statement:
                "Solomon had wealth and fame but still fell away — we must keep choosing God.",
            },
          ],
          questions: [
            q1(
              "cre5b-solomon-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He defeated Goliath",
                  "He built the first Temple in Jerusalem",
                  "He wrote the book of Genesis",
                  "He led the Israelites across the Red Sea",
                ],
                1,
              ),
              "He built the first Temple in Jerusalem",
              [
                "Solomon built the Temple in Jerusalem.",
                "Recall Solomon's greatest work.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Asked for wisdom", "God gave him wisdom, riches and honour"],
                  ["Temple", "?"],
                ],
                "The story of Solomon",
              ),
            ),
            q1(
              "cre5b-solomon-02",
              "foundation",
              "Who was Solomon's father?",
              mcq(["Saul", "David", "Abraham", "Moses"], 1),
              "David",
              [
                "Solomon was the son of David and Bathsheba.",
                "Recall Solomon's father.",
              ],
            ),
            q1(
              "cre5b-solomon-03",
              "foundation",
              "What did Solomon ask God for when He appeared to him in a dream?",
              mcq(
                [
                  "Long life and great riches",
                  "Wisdom to lead God's people well",
                  "A large army",
                  "Fame and power over all nations",
                ],
                1,
              ),
              "Wisdom to lead God's people well",
              [
                "Solomon asked for wisdom, not riches.",
                "Recall Solomon's request.",
              ],
            ),
            q1(
              "cre5b-solomon-04",
              "foundation",
              "In which city did Solomon build the Temple?",
              mcq(["Bethlehem", "Jerusalem", "Nazareth", "Samaria"], 1),
              "Jerusalem",
              [
                "The Temple was built in Jerusalem, David's capital.",
                "Recall the city of the Temple.",
              ],
            ),
            q1(
              "cre5b-solomon-05",
              "foundation",
              "What was the Temple used for?",
              mcq(
                [
                  "A palace for the king",
                  "A house where people worshipped God",
                  "A market for traders",
                  "A school for children",
                ],
                1,
              ),
              "A house where people worshipped God",
              [
                "The Temple was built as a house for God and worship.",
                "Recall the Temple's purpose.",
              ],
            ),
            q1(
              "cre5b-solomon-06",
              "foundation",
              "Who was the Queen of Sheba?",
              mcq(
                [
                  "Solomon's wife",
                  "A queen who visited Solomon and was amazed by his wisdom",
                  "Solomon's sister",
                  "A prophetess who built the Temple",
                ],
                1,
              ),
              "A queen who visited Solomon and was amazed by his wisdom",
              [
                "The Queen of Sheba travelled far to meet Solomon.",
                "Recall who the Queen of Sheba was.",
              ],
            ),
            bq({
              key: "cre5b-solomon-07",
              difficulty: "foundation",
              prompt: "State two things Solomon is famous for.",
              answer: text([
                "his wisdom and building the temple; the queen of sheba visited him and he wrote books of wisdom",
                "building the temple in jerusalem and his great wisdom",
              ]),
              finalAnswer:
                "His wisdom and building the Temple in Jerusalem",
              steps: [
                [
                  "Solomon was famous for his great wisdom.",
                  "First fame.",
                  "B1",
                ],
                [
                  "He built the Temple in Jerusalem.",
                  "Second fame.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-solomon-08",
              "foundation",
              "Which book did Solomon NOT write?",
              mcq(
                [
                  "Proverbs",
                  "Ecclesiastes",
                  "Genesis",
                  "Song of Songs",
                ],
                2,
              ),
              "Genesis",
              [
                "Solomon wrote Proverbs, Ecclesiastes and the Song of Songs — not Genesis.",
                "Recall which books Solomon wrote.",
              ],
            ),
            q1(
              "cre5b-solomon-09",
              "foundation",
              "What happened to Israel's kingdom after Solomon died?",
              mcq(
                [
                  "It became the richest kingdom in the world",
                  "It was divided into two kingdoms",
                  "It was destroyed completely",
                  "It moved to Egypt",
                ],
                1,
              ),
              "It was divided into two kingdoms",
              [
                "Because of Solomon's idolatry, the kingdom divided after his death.",
                "Recall what happened after Solomon.",
              ],
            ),
            q1(
              "cre5b-solomon-10",
              "foundation",
              "What mistake did Solomon make late in his life?",
              mcq(
                [
                  "He stopped praying",
                  "He married foreign wives who worshipped idols and built places for their gods",
                  "He forgot how to read",
                  "He refused to build the Temple",
                ],
                1,
              ),
              "He married foreign wives who worshipped idols and built places for their gods",
              [
                "Solomon turned to idolatry late in life.",
                "Recall Solomon's mistake.",
              ],
            ),
            bq({
              key: "cre5b-solomon-11",
              difficulty: "standard",
              prompt:
                "Explain why God was pleased with Solomon's request.",
              answer: text([
                "solomon asked for wisdom to lead god's people well instead of riches or fame; god was pleased and gave him wisdom plus riches and honour",
                "he asked to serve god's people, so god gave him wisdom and more",
              ]),
              finalAnswer:
                "He asked for wisdom to lead God's people well, so God gave him wisdom, riches and honour",
              steps: [
                [
                  "Solomon asked for wisdom to serve God and His people.",
                  "What he asked for.",
                  "M1",
                ],
                [
                  "God was pleased and gave him wisdom plus riches and honour.",
                  "What God gave.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5b-solomon-12",
              difficulty: "standard",
              prompt:
                "Describe the Temple Solomon built in Jerusalem.",
              answer: text([
                "the temple was a beautiful house built for worshipping god; it took many years and many workers to build",
                "a beautiful house for god where people worshipped, built over many years",
              ]),
              finalAnswer:
                "A beautiful house built in Jerusalem for people to worship God",
              steps: [
                [
                  "The Temple was a house for worshipping God.",
                  "Its purpose.",
                  "M1",
                ],
                [
                  "Solomon built it in Jerusalem with great effort over many years.",
                  "Its building.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-solomon-13",
              "standard",
              "Why did the Queen of Sheba travel to visit Solomon?",
              mcq(
                [
                  "To marry him",
                  "To hear his wisdom, which was famous in many lands",
                  "To sell him spices",
                  "To ask him to build a temple",
                ],
                1,
              ),
              "To hear his wisdom, which was famous in many lands",
              [
                "The Queen of Sheba came to test and hear Solomon's wisdom.",
                "Infer why she visited.",
              ],
            ),
            bq({
              key: "cre5b-solomon-14",
              difficulty: "standard",
              prompt:
                "Name two books of wisdom that Solomon wrote.",
              answer: text([
                "proverbs and ecclesiastes; song of songs",
                "proverbs, ecclesiastes, song of songs",
              ]),
              finalAnswer:
                "Proverbs, Ecclesiastes and the Song of Songs (any two)",
              steps: [
                [
                  "Solomon wrote Proverbs, full of wise sayings.",
                  "First book.",
                  "B1",
                ],
                [
                  "He also wrote Ecclesiastes and the Song of Songs.",
                  "Other books.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-solomon-15",
              "standard",
              "Read the dialogue. What does it show about Solomon's choice at the start of his reign?",
              mcq(
                [
                  "Solomon asked for wealth and power first",
                  "Solomon asked for wisdom to serve the people well",
                  "Solomon refused to speak to God",
                  "Solomon wanted to be a soldier",
                ],
                1,
              ),
              "Solomon asked for wisdom to serve the people well",
              [
                "Solomon's dream shows he valued serving God over riches.",
                "Infer his priorities from the dialogue.",
              ],
              passage(
                "dialogue",
                [
                  "God: 'Ask for whatever you want and I will give it.'",
                  "Solomon: 'I am only a little child. Give me wisdom to lead Your people well.'",
                  "God: 'Because you asked for wisdom and not riches, I will give you both.'",
                ],
                { title: "Solomon's dream" },
              ),
            ),
            bq({
              key: "cre5b-solomon-16",
              difficulty: "standard",
              prompt:
                "Explain what went wrong at the end of Solomon's life and what it cost Israel.",
              answer: text([
                "solomon married foreign wives who worshipped idols and he built places for their gods; because of this god said the kingdom would be divided after his death",
                "his idolatry caused god to divide the kingdom after his death",
              ]),
              finalAnswer:
                "His idolatry made God divide the kingdom after his death",
              steps: [
                [
                  "Solomon turned to idolatry through foreign wives and idol shrines.",
                  "What went wrong.",
                  "M1",
                ],
                [
                  "The kingdom was divided into two after his death.",
                  "The cost to Israel.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-solomon-17",
              "standard",
              "What is wisdom, as shown in Solomon's life?",
              mcq(
                [
                  "Knowing many facts by heart",
                  "The ability to make good decisions and lead people well",
                  "Being able to win every argument",
                  "Having lots of money",
                ],
                1,
              ),
              "The ability to make good decisions and lead people well",
              [
                "Wisdom is good judgement in leading and serving others.",
                "Recall what wisdom means.",
              ],
            ),
            bq({
              key: "cre5b-solomon-18",
              difficulty: "standard",
              prompt:
                "Describe two ways Solomon showed his wisdom during his reign.",
              answer: text([
                "he settled a dispute between two women by asking the right questions; he wrote proverbs full of wise sayings",
                "he judged wisely in difficult cases and taught wisdom through his books",
              ]),
              finalAnswer:
                "He judged difficult cases wisely and wrote books of wise sayings",
              steps: [
                [
                  "Solomon gave wise judgments in hard cases, like the two mothers.",
                  "First example.",
                  "B1",
                ],
                [
                  "He wrote Proverbs and other books sharing wisdom.",
                  "Second example.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two clear examples of Solomon's wisdom.",
              ],
            }),
            q1(
              "cre5b-solomon-19",
              "advanced",
              "Solomon had great wisdom and riches but still turned away from God. Evaluate what his life teaches about the danger of success.",
              mcq(
                [
                  "Success means we no longer need God",
                  "Success can make us forget to keep choosing God",
                  "Only poor people need to pray",
                  "Wealth guarantees happiness forever",
                ],
                1,
              ),
              "Success can make us forget to keep choosing God",
              [
                "Solomon's fall shows success does not protect us from sin.",
                "Evaluate the lesson about success.",
              ],
            ),
            bq({
              key: "cre5b-solomon-20",
              difficulty: "advanced",
              prompt:
                "A friend says, 'If God gave Solomon wisdom, why did Solomon still fail?' Explain the answer using what you know about Solomon's life.",
              answer: text([
                "god gave solomon wisdom but solomon still chose to turn to idolatry through his wives; wisdom does not force us to obey — we must keep choosing god",
                "wisdom is a gift but obedience is a choice; solomon chose wrong late in life",
              ]),
              finalAnswer:
                "Wisdom is a gift but obedience is a choice — Solomon chose idolatry",
              steps: [
                [
                  "God gave Solomon wisdom, but Solomon still chose idol worship.",
                  "Show the choice he made.",
                  "M1",
                ],
                [
                  "This shows gifts do not remove the need to keep choosing God.",
                  "State the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-solomon-21",
              "advanced",
              "Why is Solomon's request for wisdom still an example for children today?",
              mcq(
                [
                  "Because children should ask only for toys",
                  "Because asking God for wisdom to do right is better than asking for riches or fame",
                  "Because wisdom means knowing sports results",
                  "Because only adults can ask God for things",
                ],
                1,
              ),
              "Because asking God for wisdom to do right is better than asking for riches or fame",
              [
                "Solomon valued serving well over personal gain — a lesson for all ages.",
                "Apply Solomon's example to children today.",
              ],
            ),
            bq({
              key: "cre5b-solomon-22",
              difficulty: "advanced",
              prompt:
                "Compare the beginning and the end of Solomon's reign. How does his story warn us about keeping close to God?",
              answer: text([
                "at first solomon asked for wisdom and built the temple for god; later he turned to idolatry and the kingdom divided; the warning is to keep choosing god every day",
                "solomon began well but ended badly; we must guard our hearts and keep following god",
              ]),
              finalAnswer:
                "Solomon began wisely but ended in idolatry — we must keep choosing God daily",
              steps: [
                [
                  "At first Solomon honoured God and built the Temple.",
                  "The good beginning.",
                  "M1",
                ],
                [
                  "Later he turned to idols and the kingdom divided.",
                  "The bad ending.",
                  "M1",
                ],
                [
                  "The lesson: keep choosing God every day.",
                  "The warning.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-solomon-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "The Queen of Sheba came to visit him",
                  "He was taken to heaven in a chariot",
                  "He defeated the giant Goliath",
                  "He was anointed king by Samuel",
                ],
                0,
              ),
              "The Queen of Sheba came to visit him",
              [
                "The Queen of Sheba visited Solomon because of his fame.",
                "Recall who visited Solomon.",
              ],
              table(
                ["Person", "Connection to Solomon"],
                [
                  ["David", "His father"],
                  ["Queen of Sheba", "?"],
                  ["Bathsheba", "His mother"],
                ],
                "People in Solomon's life",
              ),
            ),
            bq({
              key: "cre5b-solomon-24",
              difficulty: "standard",
              prompt:
                "List three lessons we can learn from Solomon's life.",
              answer: text([
                "ask god for wisdom; use what god gives to serve others; keep choosing god even when we are successful",
                "seek wisdom from god, serve others well and stay faithful to god",
              ]),
              finalAnswer:
                "Ask God for wisdom, serve others well, and stay faithful to God",
              steps: [
                [
                  "Ask God for wisdom rather than riches or fame.",
                  "Lesson one.",
                  "B1",
                ],
                [
                  "Use what God gives to serve others well.",
                  "Lesson two.",
                  "B1",
                ],
                [
                  "Keep choosing God even when successful.",
                  "Lesson three.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for any three reasonable lessons from Solomon's life.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "the-prophets",
      title: "Prophets of Israel",
      description:
        "Meet Samuel, Elijah and Elisha — God's messengers who called the people back to Him.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "samuel-and-gods-voice",
          title: "Samuel: Hearing God's Voice",
          summary:
            "Tell how Samuel heard God as a boy, became a prophet and judge, and anointed Israel's kings.",
          lesson: {
            objectives: [
              "Explain how Samuel first heard God's voice",
              "Describe Samuel's roles as prophet, judge and anointer of kings",
              "Explain what a prophet does",
            ],
            explanation: [
              "Samuel was a boy serving in the Tabernacle under the priest Eli. One night God called him — 'Samuel, Samuel!' — but the boy thought it was Eli calling and ran to him. This happened three times before Eli realised God was calling the boy. Eli told Samuel to answer, 'Speak, Lord, for Your servant is listening.'",
              "God spoke to Samuel many times and gave him messages for the people of Israel. Samuel became a prophet — someone who hears God's word and speaks it to the people. He also became a judge, leading Israel in a difficult time when 'everyone did what was right in their own eyes'.",
              "God told Samuel to anoint two kings: first Saul, who was tall and impressive but later disobeyed God, and then David, the shepherd boy who loved God. Samuel warned the people that having a king was a big change — they were asking for a human king when God was their true King.",
              "Samuel's life teaches that God speaks to those who listen. Even as a child, Samuel was willing to answer God. Prophets like Samuel remind us that God still speaks today — through the Bible, through prayer and through the teaching of His church.",
            ],
            keyFacts: [
              {
                title: "Tabernacle",
                statement: "The tent where God's people worshipped before the Temple was built.",
              },
              {
                title: "Prophet",
                statement: "Someone who hears God's word and speaks it to the people.",
              },
              {
                title: "Judge",
                statement: "A leader who guided and protected Israel before the kings.",
              },
              {
                title: "Anointed",
                statement: "Set apart with oil to serve as king.",
              },
            ],
            workedExample: {
              problem:
                "How did Eli help Samuel learn to hear God?",
              steps: [
                "God kept calling 'Samuel' but Samuel thought it was Eli.",
                "Eli told him to answer, 'Speak, Lord, for Your servant is listening.'",
              ],
              answer:
                "Eli taught Samuel to answer God and listen for His word",
            },
            commonMistakes: [
              "Thinking Samuel was a king — he was a prophet and judge before the kings",
              "Thinking God only spoke to adults — He called Samuel as a boy",
              "Thinking prophets invented their messages — they spoke God's word",
            ],
            realLifeLink:
              "Samuel's story encourages Kenyan children to listen for God in prayer, Bible reading and church. God still speaks today — we just need to listen.",
            diagrams: [prophetsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prophet",
              statement:
                "A person who hears God's word and speaks it to the people.",
            },
            {
              kind: "principle",
              title: "God calls the willing",
              statement:
                "Samuel was a boy, yet God called him because he was willing to listen.",
            },
          ],
          questions: [
            q1(
              "cre5b-samuel-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He built the first Temple",
                  "He heard God's voice as a boy and became a prophet and judge",
                  "He wrote the Ten Commandments",
                  "He led the Israelites across the Red Sea",
                ],
                1,
              ),
              "He heard God's voice as a boy and became a prophet and judge",
              [
                "Samuel heard God as a boy and became a prophet and judge.",
                "Recall Samuel's story.",
              ],
              table(
                ["Person", "What they did"],
                [
                  ["Moses", "Led the Israelites out of Egypt"],
                  ["Samuel", "?"],
                  ["David", "Defeated Goliath and became king"],
                ],
                "Leaders of Israel",
              ),
            ),
            q1(
              "cre5b-samuel-02",
              "foundation",
              "Where was Samuel serving when God first called him?",
              mcq(
                ["In the fields herding sheep", "In the Tabernacle", "In King Saul's palace", "In Egypt"],
                1,
              ),
              "In the Tabernacle",
              [
                "Samuel served at the Tabernacle under Eli.",
                "Recall where Samuel was.",
              ],
            ),
            q1(
              "cre5b-samuel-03",
              "foundation",
              "Who first heard God's voice calling 'Samuel, Samuel'?",
              mcq(["Eli", "Samuel", "Saul", "David"], 1),
              "Samuel",
              [
                "God called the boy Samuel by name.",
                "Recall who God called.",
              ],
            ),
            q1(
              "cre5b-samuel-04",
              "foundation",
              "What did Eli tell Samuel to answer when he heard God calling?",
              mcq(
                [
                  "'I am asleep, leave me alone'",
                  "'Speak, Lord, for Your servant is listening'",
                  "'Call my mother'",
                  "'I do not know who that is'",
                ],
                1,
              ),
              "'Speak, Lord, for Your servant is listening'",
              [
                "Eli taught Samuel to answer God and listen.",
                "Recall Eli's advice.",
              ],
            ),
            q1(
              "cre5b-samuel-05",
              "foundation",
              "What is a prophet?",
              mcq(
                [
                  "A person who tells fortunes",
                  "A person who hears God's word and speaks it to the people",
                  "A soldier who fights battles",
                  "A king who rules a nation",
                ],
                1,
              ),
              "A person who hears God's word and speaks it to the people",
              [
                "Prophets spoke God's word to the people.",
                "Recall the definition of a prophet.",
              ],
            ),
            q1(
              "cre5b-samuel-06",
              "foundation",
              "Who did Samuel anoint as the first king of Israel?",
              mcq(["David", "Saul", "Solomon", "Abraham"], 1),
              "Saul",
              [
                "Samuel first anointed Saul, then later David.",
                "Recall the first king.",
              ],
            ),
            bq({
              key: "cre5b-samuel-07",
              difficulty: "foundation",
              prompt: "State two roles Samuel played in Israel's history.",
              answer: text([
                "he was a prophet who spoke god's word and a judge who led israel; he anointed saul and david as kings",
                "prophet and judge; he anointed kings for israel",
              ]),
              finalAnswer:
                "Prophet, judge, and the one who anointed Saul and David as kings",
              steps: [
                [
                  "Samuel was a prophet who spoke God's word.",
                  "First role.",
                  "B1",
                ],
                [
                  "He was a judge and anointed Saul and David as kings.",
                  "Second role.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-08",
              "foundation",
              "How old was Samuel when God first called him?",
              mcq(["A grown man", "A young boy", "An old man", "A baby"], 1),
              "A young boy",
              [
                "God called Samuel while he was still a boy.",
                "Recall Samuel's age.",
              ],
            ),
            q1(
              "cre5b-samuel-09",
              "foundation",
              "What was the Tabernacle?",
              mcq(
                [
                  "A palace for the king",
                  "The tent where God's people worshipped before the Temple was built",
                  "A type of ship",
                  "A market in Jerusalem",
                ],
                1,
              ),
              "The tent where God's people worshipped before the Temple was built",
              [
                "The Tabernacle was a tent used for worship.",
                "Recall what the Tabernacle was.",
              ],
            ),
            q1(
              "cre5b-samuel-10",
              "foundation",
              "Who was Eli to Samuel?",
              mcq(
                [
                  "His father",
                  "The old priest under whom Samuel served",
                  "His best friend",
                  "The first king of Israel",
                ],
                1,
              ),
              "The old priest under whom Samuel served",
              [
                "Eli was the priest; Samuel served under him.",
                "Recall Eli's relationship to Samuel.",
              ],
            ),
            bq({
              key: "cre5b-samuel-11",
              difficulty: "standard",
              prompt:
                "Explain how Samuel learned to hear God's voice.",
              answer: text([
                "god called 'samuel' several times but samuel thought it was eli; eli told him to answer and listen; finally samuel answered 'speak, lord, for your servant is listening'",
                "eli taught samuel to answer god and listen for his word",
              ]),
              finalAnswer:
                "Eli helped Samuel learn to answer God and listen for His word",
              steps: [
                [
                  "God called Samuel but he first thought it was Eli.",
                  "The confusion.",
                  "M1",
                ],
                [
                  "Eli told him to answer and listen, so Samuel learned to hear God.",
                  "The lesson learned.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5b-samuel-12",
              difficulty: "standard",
              prompt:
                "Describe what a prophet does and give an example from Samuel's life.",
              answer: text([
                "a prophet hears god's word and speaks it to the people; samuel heard god's messages and spoke them to israel",
                "a prophet speaks god's word to people; samuel delivered god's messages to israel",
              ]),
              finalAnswer:
                "A prophet hears God's word and speaks it to the people, as Samuel did for Israel",
              steps: [
                [
                  "Define a prophet: hears God's word and speaks it.",
                  "Definition.",
                  "M1",
                ],
                [
                  "Samuel heard God's messages and spoke them to Israel.",
                  "Example.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-13",
              "standard",
              "Why did the people of Israel ask for a king?",
              mcq(
                [
                  "Because they wanted to copy other nations",
                  "Because they wanted a leader like the other nations had",
                  "Because God forced them",
                  "Because they had no food",
                ],
                1,
              ),
              "Because they wanted a leader like the other nations had",
              [
                "The people wanted a king like other nations, though God was their true King.",
                "Recall why they asked for a king.",
              ],
            ),
            bq({
              key: "cre5b-samuel-14",
              difficulty: "standard",
              prompt:
                "Describe the two kings Samuel anointed for Israel.",
              answer: text([
                "first saul who was tall and impressive but later disobeyed god; then david the shepherd boy who loved god",
                "saul first, then david who loved god",
              ]),
              finalAnswer:
                "Saul first, then David — the shepherd boy who loved God",
              steps: [
                [
                  "Samuel first anointed Saul, the tall first king.",
                  "First king.",
                  "B1",
                ],
                [
                  "He later anointed David, the shepherd who loved God.",
                  "Second king.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-15",
              "standard",
              "Read the passage. What does Samuel's story teach children about listening to God?",
              mcq(
                [
                  "God only speaks to adults",
                  "God calls those who are willing to listen, even children",
                  "Children should never pray",
                  "God's voice is too quiet to hear",
                ],
                1,
              ),
              "God calls those who are willing to listen, even children",
              [
                "Samuel was a boy and still heard God clearly.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "Samuel was a small boy serving in the Tabernacle. In the night, God called his name again and again. The boy was afraid but Eli helped him answer: 'Speak, Lord, for Your servant is listening.' God spoke to Samuel and gave him important messages for Israel.",
                  "From that day Samuel became a great prophet.",
                ],
                { title: "God calls Samuel" },
              ),
            ),
            bq({
              key: "cre5b-samuel-16",
              difficulty: "standard",
              prompt:
                "Explain why Samuel warned the people about asking for a king.",
              answer: text([
                "samuel warned them because a human king was a big change; god was meant to be israel's true king and leader",
                "he warned them they were replacing god as their king",
              ]),
              finalAnswer:
                "Because God was meant to be Israel's true King and leader",
              steps: [
                [
                  "The people wanted a human king like other nations.",
                  "What they asked for.",
                  "M1",
                ],
                [
                  "Samuel warned that God, not a human, should lead them.",
                  "Why he warned them.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-17",
              "standard",
              "What does 'anoint' mean?",
              mcq(
                [
                  "To crown with gold",
                  "To set apart with oil for a special service, like being king",
                  "To baptize in the river",
                  "To build a house",
                ],
                1,
              ),
              "To set apart with oil for a special service, like being king",
              [
                "Anointing with oil set someone apart for God's service.",
                "Recall the meaning of anoint.",
              ],
            ),
            bq({
              key: "cre5b-samuel-18",
              difficulty: "standard",
              prompt:
                "Describe the time in Israel's history when Samuel was a judge.",
              answer: text([
                "in those days there was no king and everyone did what was right in their own eyes; samuel led and judged the people as god's servant",
                "it was a difficult time without a king; samuel guided the people as a judge",
              ]),
              finalAnswer:
                "A difficult time with no king; Samuel guided Israel as a judge",
              steps: [
                [
                  "Israel had no king and people did as they pleased.",
                  "The situation.",
                  "M1",
                ],
                [
                  "Samuel led and judged the people as God's servant.",
                  "Samuel's role.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-19",
              "advanced",
              "Samuel was a boy when God called him. Evaluate how his willingness to listen teaches children to respond to God today.",
              mcq(
                [
                  "Children cannot hear God",
                  "Like Samuel, children can listen and answer God in prayer",
                  "Only prophets can hear God",
                  "God only speaks in church buildings",
                ],
                1,
              ),
              "Like Samuel, children can listen and answer God in prayer",
              [
                "Samuel's example shows children too can hear and answer God.",
                "Evaluate the lesson for children today.",
              ],
            ),
            bq({
              key: "cre5b-samuel-20",
              difficulty: "advanced",
              prompt:
                "A friend says, 'God only spoke to people in Bible times, not today.' Using Samuel's story, explain why this is wrong.",
              answer: text([
                "god spoke to samuel long ago and still speaks today through the bible, prayer and the church; the way we listen has changed but god still speaks",
                "god still speaks today through scripture and prayer, just as he spoke to samuel",
              ]),
              finalAnswer:
                "God still speaks today through the Bible, prayer and the church",
              steps: [
                [
                  "God spoke to Samuel in Bible times.",
                  "Recall the past.",
                  "M1",
                ],
                [
                  "God still speaks today through Scripture, prayer and church.",
                  "Apply to today.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-21",
              "advanced",
              "Why was it significant that God called Samuel as a child rather than an adult?",
              mcq(
                [
                  "Because children make better kings",
                  "Because it showed God calls and uses people of any age who are willing",
                  "Because adults were too busy to hear",
                  "Because Samuel was the only child in Israel",
                ],
                1,
              ),
              "Because it showed God calls and uses people of any age who are willing",
              [
                "God chose a boy to show He uses anyone willing to listen.",
                "Analyse the significance of Samuel's age.",
              ],
            ),
            bq({
              key: "cre5b-samuel-22",
              difficulty: "advanced",
              prompt:
                "Compare Samuel's obedience in answering God with the people's request for a king. What do both teach about listening to God versus following the crowd?",
              answer: text([
                "samuel obeyed god by answering and listening; the people followed the crowd and asked for a king; listening to god is better than following what others do",
                "obedience to god's voice matters more than copying what other people do",
              ]),
              finalAnswer:
                "Listening to God matters more than following the crowd",
              steps: [
                [
                  "Samuel listened and obeyed God's call.",
                  "Samuel's obedience.",
                  "M1",
                ],
                [
                  "The people followed other nations and asked for a king.",
                  "The crowd's influence.",
                  "M1",
                ],
                [
                  "The lesson: listen to God, not just the crowd.",
                  "The comparison.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-samuel-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He defeated Goliath with a sling",
                  "He heard God's voice as a boy and anointed the kings",
                  "He built the Temple in Jerusalem",
                  "He led the Israelites through the desert",
                ],
                1,
              ),
              "He heard God's voice as a boy and anointed the kings",
              [
                "Samuel heard God as a boy and anointed kings.",
                "Recall Samuel's achievement.",
              ],
              table(
                ["Leader", "Main achievement"],
                [
                  ["Moses", "Led Israel out of Egypt"],
                  ["Samuel", "?"],
                ],
                "Leaders of Israel",
              ),
            ),
            bq({
              key: "cre5b-samuel-24",
              difficulty: "standard",
              prompt:
                "List three lessons a child can learn from Samuel's life.",
              answer: text([
                "listen for god's voice; be willing to answer when god calls; god can use young people who are faithful",
                "listen to god, be willing to serve him and remember god uses people of any age",
              ]),
              finalAnswer:
                "Listen for God's voice, be willing to serve, and remember God uses people of any age",
              steps: [
                [
                  "Listen for God's voice in prayer and the Bible.",
                  "Lesson one.",
                  "B1",
                ],
                [
                  "Be willing to answer when God calls.",
                  "Lesson two.",
                  "B1",
                ],
                [
                  "God uses young people who are faithful.",
                  "Lesson three.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for any three reasonable lessons from Samuel's life.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "elijah-the-prophet",
          title: "Elijah: God's Messenger to Kings",
          summary:
            "Tell the story of Elijah confronting King Ahab, the contest on Mount Carmel, and his bold faith in God.",
          lesson: {
            objectives: [
              "Recall who Elijah was and the time he lived",
              "Describe Elijah's confrontation with King Ahab and Queen Jezebel",
              "Explain the contest on Mount Carmel and what it proved",
            ],
            explanation: [
              "Elijah was a prophet who lived in the northern kingdom of Israel during the reign of the wicked King Ahab and his wife Jezebel. Ahab worshipped Baal, a false god, and led the people away from the true God. Elijah boldly confronted the king and announced that God would send a drought because the people had turned to idols.",
              "During the drought, God took care of Elijah in remarkable ways — ravens brought him food, and later a widow's small jar of flour and oil kept feeding them both. When the drought ended, Elijah challenged the prophets of Baal on Mount Carmel: whichever god answered with fire would be the true God. God answered Elijah's prayer with fire from heaven, and the people fell down and worshipped Him.",
              "Elijah also heard God not in a storm, earthquake or fire, but in a 'still small voice'. He showed that true faith listens quietly for God. At the end of his ministry, Elijah was taken up to heaven in a chariot of fire, and his helper Elisha carried on God's work.",
              "Elijah's story teaches boldness: he stood alone against a powerful king because he trusted God. Christians honour Elijah as a model of courage and faith — trusting God even when it is lonely to stand for what is right.",
            ],
            keyFacts: [
              {
                title: "King Ahab",
                statement: "The wicked king of Israel who worshipped Baal.",
              },
              {
                title: "Mount Carmel",
                statement: "Where Elijah proved God is the true God with fire from heaven.",
              },
              {
                title: "Still small voice",
                statement: "How God spoke to Elijah — quietly, not in storms or fire.",
              },
              {
                title: "Elisha",
                statement: "Elijah's helper who continued God's work after him.",
              },
            ],
            workedExample: {
              problem:
                "How did Elijah prove that God, not Baal, was the true God?",
              steps: [
                "Elijah prayed and God sent fire from heaven to consume the sacrifice.",
                "The people saw God's power and worshipped Him.",
              ],
              answer:
                "God answered Elijah's prayer with fire from heaven on Mount Carmel",
            },
            commonMistakes: [
              "Thinking Elijah was a king — he was a prophet who confronted kings",
              "Thinking Baal was another name for God — Baal was a false god",
              "Thinking Elisha was Elijah's enemy — he was his helper and successor",
            ],
            realLifeLink:
              "Elijah's courage encourages Christians to stand for what is right even when friends or leaders disagree — trusting that God is stronger than any opposition.",
            diagrams: [prophetsTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Bold faith",
              statement:
                "Elijah stood alone against a king because he trusted God completely.",
            },
            {
              kind: "principle",
              title: "God answers prayer",
              statement:
                "God answered Elijah's prayer with fire on Mount Carmel.",
            },
          ],
          questions: [
            q1(
              "cre5b-elijah-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He built the Temple",
                  "He confronted King Ahab and called fire from heaven",
                  "He wrote the psalms",
                  "He led the Israelites through the Red Sea",
                ],
                1,
              ),
              "He confronted King Ahab and called fire from heaven",
              [
                "Elijah confronted Ahab and God answered with fire.",
                "Recall Elijah's famous act.",
              ],
              table(
                ["Person", "What they did"],
                [
                  ["Samuel", "Anointed the kings of Israel"],
                  ["Elijah", "?"],
                  ["Elisha", "Continued Elijah's work"],
                ],
                "Prophets of Israel",
              ),
            ),
            q1(
              "cre5b-elijah-02",
              "foundation",
              "Who was King Ahab?",
              mcq(
                [
                  "A good king who loved God",
                  "The wicked king of Israel who worshipped Baal",
                  "A prophet of God",
                  "David's father",
                ],
                1,
              ),
              "The wicked king of Israel who worshipped Baal",
              [
                "Ahab led Israel into idolatry of Baal.",
                "Recall who Ahab was.",
              ],
            ),
            q1(
              "cre5b-elijah-03",
              "foundation",
              "Who was Jezebel?",
              mcq(
                [
                  "Elijah's wife",
                  "King Ahab's wife who supported the worship of Baal",
                  "A prophetess of God",
                  "A queen of Egypt",
                ],
                1,
              ),
              "King Ahab's wife who supported the worship of Baal",
              [
                "Jezebel was Ahab's wife and promoted Baal worship.",
                "Recall who Jezebel was.",
              ],
            ),
            q1(
              "cre5b-elijah-04",
              "foundation",
              "What is Baal?",
              mcq(
                [
                  "The true God of Israel",
                  "A false god that King Ahab worshipped",
                  "A type of sacrifice",
                  "A mountain in Israel",
                ],
                1,
              ),
              "A false god that King Ahab worshipped",
              [
                "Baal was an idol god, not the true God.",
                "Recall what Baal was.",
              ],
            ),
            q1(
              "cre5b-elijah-05",
              "foundation",
              "On which mountain did Elijah prove God is the true God?",
              mcq(["Mount Sinai", "Mount Carmel", "Mount Moriah", "Mount Zion"], 1),
              "Mount Carmel",
              [
                "The contest happened on Mount Carmel.",
                "Recall the mountain's name.",
              ],
            ),
            q1(
              "cre5b-elijah-06",
              "foundation",
              "Who helped Elijah continue God's work after him?",
              mcq(["Samuel", "Elisha", "Saul", "Nathan"], 1),
              "Elisha",
              [
                "Elisha was Elijah's helper and successor.",
                "Recall who succeeded Elijah.",
              ],
            ),
            bq({
              key: "cre5b-elijah-07",
              difficulty: "foundation",
              prompt: "State two things God did to take care of Elijah during the drought.",
              answer: text([
                "ravens brought him food; a widow's flour and oil jar kept feeding them",
                "god sent ravens with food and used a widow's small supply to feed them",
              ]),
              finalAnswer:
                "Ravens brought him food, and a widow's flour and oil kept feeding them",
              steps: [
                [
                  "Ravens brought Elijah food during the drought.",
                  "First provision.",
                  "B1",
                ],
                [
                  "A widow's jar of flour and oil kept feeding them both.",
                  "Second provision.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-08",
              "foundation",
              "What happened on Mount Carmel that proved God is the true God?",
              mcq(
                [
                  "Elijah ran faster than the prophets of Baal",
                  "God sent fire from heaven to consume Elijah's sacrifice",
                  "The prophets of Baal built a house",
                  "Elijah sang a song",
                ],
                1,
              ),
              "God sent fire from heaven to consume Elijah's sacrifice",
              [
                "Fire from heaven answered Elijah's prayer.",
                "Recall the miracle on Carmel.",
              ],
            ),
            q1(
              "cre5b-elijah-09",
              "foundation",
              "What is a drought?",
              mcq(
                [
                  "A heavy rainstorm",
                  "A long time with little or no rain",
                  "A type of sacrifice",
                  "A flood",
                ],
                1,
              ),
              "A long time with little or no rain",
              [
                "God sent a drought on Israel because of idolatry.",
                "Recall the meaning of drought.",
              ],
            ),
            q1(
              "cre5b-elijah-10",
              "foundation",
              "How did Elijah end his ministry on earth?",
              mcq(
                [
                  "He died of old age",
                  "He was taken up to heaven in a chariot of fire",
                  "He became king of Israel",
                  "He moved to Egypt",
                ],
                1,
              ),
              "He was taken up to heaven in a chariot of fire",
              [
                "God took Elijah up to heaven in a chariot of fire.",
                "Recall how Elijah left earth.",
              ],
            ),
            bq({
              key: "cre5b-elijah-11",
              difficulty: "standard",
              prompt:
                "Explain why Elijah confronted King Ahab.",
              answer: text([
                "ahab led israel into worshipping baal the false god; elijah confronted him to call the people back to the true god",
                "elijah confronted ahab because ahab led israel away from god into idolatry",
              ]),
              finalAnswer:
                "Because Ahab led Israel into worshipping Baal instead of God",
              steps: [
                [
                  "Ahab worshipped Baal and led the people into idolatry.",
                  "The problem.",
                  "M1",
                ],
                [
                  "Elijah confronted him to call Israel back to God.",
                  "Elijah's purpose.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5b-elijah-12",
              difficulty: "standard",
              prompt:
                "Describe the contest on Mount Carmel between Elijah and the prophets of Baal.",
              answer: text([
                "elijah challenged the prophets of baal to call on their god and he would call on the lord; god sent fire and consumed elijah's sacrifice, proving he is the true god",
                "elijah prayed and god sent fire from heaven to prove he is the true god",
              ]),
              finalAnswer:
                "God sent fire from heaven to consume Elijah's sacrifice, proving He is the true God",
              steps: [
                [
                  "Elijah challenged Baal's prophets to a contest on Mount Carmel.",
                  "The challenge.",
                  "M1",
                ],
                [
                  "God answered Elijah's prayer with fire from heaven.",
                  "The result.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-13",
              "standard",
              "What did the people of Israel do after seeing the fire from heaven?",
              mcq(
                [
                  "They worshipped Baal even more",
                  "They fell down and worshipped the true God",
                  "They ran away from the mountain",
                  "They crowned Elijah as king",
                ],
                1,
              ),
              "They fell down and worshipped the true God",
              [
                "The fire proved God's power and the people worshipped Him.",
                "Recall the people's response.",
              ],
            ),
            bq({
              key: "cre5b-elijah-14",
              difficulty: "standard",
              prompt:
                "Explain what Elijah learned about how God speaks.",
              answer: text([
                "elijah learned that god does not always speak in storms, earthquakes or fire but in a still small voice; we must listen quietly for god",
                "god speaks in a still small voice, not only in dramatic ways",
              ]),
              finalAnswer:
                "God speaks in a still small voice — we must listen quietly",
              steps: [
                [
                  "Elijah expected God in wind, earthquake or fire.",
                  "What Elijah expected.",
                  "M1",
                ],
                [
                  "God spoke in a still small voice, teaching quiet listening.",
                  "What Elijah learned.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-15",
              "standard",
              "Read the passage. What does Elijah's story teach about standing for what is right?",
              mcq(
                [
                  "It is fine to follow wicked leaders",
                  "We should stand for God even when we are lonely or afraid",
                  "Only kings can stand for God",
                  "It is better to hide when wicked people rule",
                ],
                1,
              ),
              "We should stand for God even when we are lonely or afraid",
              [
                "Elijah stood alone against Ahab because he trusted God.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "Elijah was the only prophet of God left while hundreds served Baal. King Ahab was powerful and Jezebel was dangerous. But Elijah did not hide — he stood before the king and trusted God. On Mount Carmel, God proved He was the true God with fire from heaven.",
                  "Elijah's courage came from his faith, not from numbers.",
                ],
                { title: "Elijah stands alone" },
              ),
            ),
            bq({
              key: "cre5b-elijah-16",
              difficulty: "standard",
              prompt:
                "Name two ways God showed His power through Elijah's life.",
              answer: text([
                "he sent fire from heaven on mount carmel; he provided food through ravens and a widow's jar during the drought",
                "fire from heaven and provision during the drought",
              ]),
              finalAnswer:
                "Fire from heaven on Mount Carmel and provision during the drought",
              steps: [
                [
                  "God sent fire from heaven to prove He is God.",
                  "First display of power.",
                  "B1",
                ],
                [
                  "God provided for Elijah through ravens and the widow's jar.",
                  "Second display.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-17",
              "standard",
              "Why did God send a drought on Israel in Elijah's time?",
              mcq(
                [
                  "Because the people had no rain clouds",
                  "Because the people turned to worshipping Baal instead of God",
                  "Because Elijah asked for it as a joke",
                  "Because the rivers dried up naturally",
                ],
                1,
              ),
              "Because the people turned to worshipping Baal instead of God",
              [
                "The drought was God's judgement on idolatry.",
                "Recall why the drought came.",
              ],
            ),
            bq({
              key: "cre5b-elijah-18",
              difficulty: "standard",
              prompt:
                "Describe how the widow's flour and oil showed God's provision.",
              answer: text([
                "the widow had almost no food left but god made her small jar of flour and oil last for many days; it showed god provides for those who trust him",
                "god multiplied the widow's small supply so it never ran out",
              ]),
              finalAnswer:
                "God made the widow's small supply of flour and oil last, showing He provides",
              steps: [
                [
                  "The widow had only a little flour and oil left.",
                  "The situation.",
                  "M1",
                ],
                [
                  "God made it last many days — proof of His provision.",
                  "The miracle.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-19",
              "advanced",
              "Elijah stood alone against a powerful king. Evaluate what his courage teaches Christians about standing for what is right today.",
              mcq(
                [
                  "Christians should always agree with leaders",
                  "Christians should stand for God even when they stand alone",
                  "Courage only matters in Bible times",
                  "It is safer to keep quiet when leaders are wrong",
                ],
                1,
              ),
              "Christians should stand for God even when they stand alone",
              [
                "Elijah's example shows faith gives courage to stand for truth.",
                "Evaluate Elijah's courage for today.",
              ],
            ),
            bq({
              key: "cre5b-elijah-20",
              difficulty: "advanced",
              prompt:
                "A friend says, 'If God is real, He would do big miracles for everyone.' Using Elijah's story, explain why this is not quite right.",
              answer: text([
                "god did miracles through elijah but not constantly for everyone; he works through faithful people and answers prayer in his own way and time",
                "god works through faithful people like elijah but answers prayer in his own way, not always with big miracles",
              ]),
              finalAnswer:
                "God works through faithful people and answers prayer in His own way and time",
              steps: [
                [
                  "God did great miracles through Elijah.",
                  "What happened.",
                  "M1",
                ],
                [
                  "But God works through faithful people, not constant miracles for all.",
                  "The wider truth.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-21",
              "advanced",
              "Why is the 'still small voice' an important lesson for prayer and worship today?",
              mcq(
                [
                  "Because God only whispers",
                  "Because God often speaks quietly and we must be still to hear Him",
                  "Because loud worship is wrong",
                  "Because God never speaks in church",
                ],
                1,
              ),
              "Because God often speaks quietly and we must be still to hear Him",
              [
                "The still small voice teaches quiet listening to God.",
                "Analyse the meaning of the still small voice.",
              ],
            ),
            bq({
              key: "cre5b-elijah-22",
              difficulty: "advanced",
              prompt:
                "Compare Elijah's faith during the drought with his faith on Mount Carmel. What do both show about trusting God in different situations?",
              answer: text([
                "during the drought elijah trusted god to feed him in a lonely place; on mount carmel he trusted god to answer prayer publicly; in both he trusted god completely",
                "elijah trusted god whether hidden in the wilderness or standing before thousands on the mountain",
              ]),
              finalAnswer:
                "Elijah trusted God completely whether alone in the wilderness or before the nation",
              steps: [
                [
                  "During the drought, Elijah trusted God alone in the wilderness.",
                  "Private trust.",
                  "M1",
                ],
                [
                  "On Mount Carmel, he trusted God publicly before the nation.",
                  "Public trust.",
                  "M1",
                ],
                [
                  "Both show complete trust in God in every situation.",
                  "The lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-elijah-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He was taken to heaven in a chariot of fire",
                  "He built the first Temple",
                  "He was the first king of Israel",
                  "He wrote the Ten Commandments",
                ],
                0,
              ),
              "He was taken to heaven in a chariot of fire",
              [
                "God took Elijah to heaven in a chariot of fire.",
                "Recall Elijah's departure.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Drought", "God sent a drought because of idolatry"],
                  ["Mount Carmel", "God sent fire to prove He is God"],
                  ["End of ministry", "?"],
                ],
                "The story of Elijah",
              ),
            ),
            bq({
              key: "cre5b-elijah-24",
              difficulty: "standard",
              prompt:
                "List three lessons a child can learn from Elijah's life.",
              answer: text([
                "be brave to stand for what is right; trust god to provide; listen quietly for god's still small voice",
                "courage for truth, trust in god's provision and quiet listening to god",
              ]),
              finalAnswer:
                "Be brave for truth, trust God's provision, and listen for His still small voice",
              steps: [
                [
                  "Be brave to stand for what is right, even alone.",
                  "Lesson one.",
                  "B1",
                ],
                [
                  "Trust God to provide in hard times.",
                  "Lesson two.",
                  "B1",
                ],
                [
                  "Listen quietly for God's still small voice.",
                  "Lesson three.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for any three reasonable lessons from Elijah's life.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "preparing-the-way",
      title: "Preparing the Way for Jesus",
      description:
        "Meet John the Baptist, who announced Jesus' coming and baptised people in the River Jordan.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "john-the-baptist",
          title: "John the Baptist",
          summary:
            "Tell the story of John the Baptist, his preaching in the wilderness and how he pointed people to Jesus.",
          lesson: {
            objectives: [
              "Recall John the Baptist's birth to elderly parents",
              "Describe John's preaching and baptism in the wilderness",
              "Explain how John prepared the way for Jesus",
            ],
            explanation: [
              "John the Baptist was the son of Zechariah and Elizabeth, an elderly couple who had no children until God gave them John in their old age. An angel told Zechariah that this child would prepare the way for the Lord. John's birth was a sign that God was about to do something great.",
              "John grew up in the wilderness, away from the busy towns. He dressed in camel's hair with a leather belt and ate locusts and wild honey. He preached loudly, calling people to repent — to turn away from their sins — because the Kingdom of God was near.",
              "People came from all around to hear John and be baptised in the River Jordan. Baptism was a sign of washing away sins and starting a new life. John warned everyone not to think they were safe just because they were descended from Abraham — everyone needed to turn back to God.",
              "John's greatest work was pointing to Jesus. When Jesus came to the Jordan, John said, 'Behold, the Lamb of God who takes away the sin of the world!' John baptised Jesus, and later he was honest enough to say, 'He must increase, but I must decrease.' John prepared the way for Jesus, the Saviour the world had been waiting for.",
            ],
            keyFacts: [
              {
                title: "Zechariah and Elizabeth",
                statement: "John's elderly parents who had him in their old age.",
              },
              {
                title: "Repentance",
                statement: "Turning away from sin and back to God — John's main message.",
              },
              {
                title: "River Jordan",
                statement: "Where John preached and baptised people.",
              },
              {
                title: "Lamb of God",
                statement: "What John called Jesus — the one who takes away sin.",
              },
            ],
            workedExample: {
              problem:
                "How did John prepare the way for Jesus?",
              steps: [
                "John preached repentance and baptised people in the Jordan.",
                "He pointed people to Jesus as the Lamb of God.",
              ],
              answer:
                "He called people to repent and pointed them to Jesus, the Lamb of God",
            },
            commonMistakes: [
              "Thinking John was Jesus — John pointed to Jesus and baptised Him",
              "Thinking baptism was a new idea of John's — it was a sign of repentance",
              "Thinking John was Jesus' older brother — he was his cousin",
            ],
            realLifeLink:
              "Kenyan churches remember John the Baptist every year. His call to 'repent, for the Kingdom of God is near' is still preached — we turn from sin and follow Jesus.",
            diagrams: [johnTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Repentance",
              statement:
                "Turning away from sin and back to God.",
            },
            {
              kind: "principle",
              title: "Pointing to Jesus",
              statement:
                "John's greatest role was preparing people's hearts for Jesus.",
            },
          ],
          questions: [
            q1(
              "cre5b-john-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He built the Temple",
                  "He was taken to heaven in a chariot of fire",
                  "He called people to repent and pointed them to Jesus",
                  "He wrote the book of Genesis",
                ],
                2,
              ),
              "He called people to repent and pointed them to Jesus",
              [
                "John called people to repent and pointed to Jesus.",
                "Recall John's main work.",
              ],
              table(
                ["Person", "What they did"],
                [
                  ["Elijah", "Confronted King Ahab"],
                  ["John the Baptist", "?"],
                  ["Jesus", "The Saviour who takes away sin"],
                ],
                "People who prepared for Jesus",
              ),
            ),
            q1(
              "cre5b-john-02",
              "foundation",
              "Who were John the Baptist's parents?",
              mcq(
                ["Joseph and Mary", "Zechariah and Elizabeth", "Abraham and Sarah", "David and Bathsheba"],
                1,
              ),
              "Zechariah and Elizabeth",
              [
                "John was the son of Zechariah and Elizabeth.",
                "Recall John's parents.",
              ],
            ),
            q1(
              "cre5b-john-03",
              "foundation",
              "How old were Zechariah and Elizabeth when John was born?",
              mcq(["Young and newly married", "Very old", "Children", "Middle-aged"], 1),
              "Very old",
              [
                "They had no children until God gave them John in old age.",
                "Recall the parents' age.",
              ],
            ),
            q1(
              "cre5b-john-04",
              "foundation",
              "Where did John preach?",
              mcq(
                ["In Jerusalem temple", "In the wilderness near the River Jordan", "In Egypt", "In Galilee villages"],
                1,
              ),
              "In the wilderness near the River Jordan",
              [
                "John preached in the wilderness by the Jordan River.",
                "Recall where John preached.",
              ],
            ),
            q1(
              "cre5b-john-05",
              "foundation",
              "What did John call people to do?",
              mcq(
                [
                  "To build houses",
                  "To repent — turn away from their sins",
                  "To go to Egypt",
                  "To fight the Romans",
                ],
                1,
              ),
              "To repent — turn away from their sins",
              [
                "John's main message was repentance.",
                "Recall John's call.",
              ],
            ),
            q1(
              "cre5b-john-06",
              "foundation",
              "What did John call Jesus?",
              mcq(
                [
                  "The great king",
                  "The Lamb of God who takes away the sin of the world",
                  "A good teacher only",
                  "His older brother",
                ],
                1,
              ),
              "The Lamb of God who takes away the sin of the world",
              [
                "John called Jesus the Lamb of God.",
                "Recall what John said about Jesus.",
              ],
            ),
            bq({
              key: "cre5b-john-07",
              difficulty: "foundation",
              prompt: "State two things John did to prepare people for Jesus.",
              answer: text([
                "he preached repentance and baptised people in the jordan; he pointed to jesus as the lamb of god",
                "he called people to turn from sin and told them jesus was coming",
              ]),
              finalAnswer:
                "He preached repentance, baptised people, and pointed them to Jesus",
              steps: [
                [
                  "John preached repentance and baptised in the Jordan.",
                  "First preparation.",
                  "B1",
                ],
                [
                  "He pointed people to Jesus as the Lamb of God.",
                  "Second preparation.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-john-08",
              "foundation",
              "What did John wear and eat in the wilderness?",
              mcq(
                [
                  "Fine robes and rich food",
                  "Camel's hair with a leather belt, and locusts and wild honey",
                  "A king's uniform",
                  "Silk clothes and bread",
                ],
                1,
              ),
              "Camel's hair with a leather belt, and locusts and wild honey",
              [
                "John dressed simply and ate locusts and wild honey.",
                "Recall John's simple life.",
              ],
            ),
            q1(
              "cre5b-john-09",
              "foundation",
              "What was baptism in John's time a sign of?",
              mcq(
                [
                  "Becoming rich",
                  "Washing away sins and starting a new life",
                  "Joining an army",
                  "Getting married",
                ],
                1,
              ),
              "Washing away sins and starting a new life",
              [
                "John's baptism was a sign of repentance and new life.",
                "Recall what baptism signified.",
              ],
            ),
            q1(
              "cre5b-john-10",
              "foundation",
              "Who baptised Jesus in the River Jordan?",
              mcq(["Peter", "John the Baptist", "Paul", "Elijah"], 1),
              "John the Baptist",
              [
                "John baptised Jesus in the Jordan River.",
                "Recall who baptised Jesus.",
              ],
            ),
            bq({
              key: "cre5b-john-11",
              difficulty: "standard",
              prompt:
                "Explain why John's birth was surprising and significant.",
              answer: text([
                "zechariah and elizabeth were very old and had no children; god gave them john to prepare the way for jesus, showing god was about to act",
                "his birth to elderly parents showed god was preparing for jesus",
              ]),
              finalAnswer:
                "Born to elderly parents with no children, John showed God was preparing the way for Jesus",
              steps: [
                [
                  "Zechariah and Elizabeth were old with no children.",
                  "The surprise.",
                  "M1",
                ],
                [
                  "John was born to prepare the way for Jesus.",
                  "The significance.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5b-john-12",
              difficulty: "standard",
              prompt:
                "Describe what John's baptism meant for the people who received it.",
              answer: text([
                "baptism was a sign of turning away from sins and starting a new life; people came to john to be washed clean and ready for god's coming king",
                "it showed people had repented and wanted a new life with god",
              ]),
              finalAnswer:
                "It signified repentance — turning from sin and starting a new life with God",
              steps: [
                [
                  "People came to be baptised in the Jordan.",
                  "What happened.",
                  "M1",
                ],
                [
                  "It was a sign of repentance and new life.",
                  "Its meaning.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-john-13",
              "standard",
              "Why did John warn people not to rely on being descended from Abraham?",
              mcq(
                [
                  "Because Abraham was a bad man",
                  "Because everyone needed to repent, not just those born into God's people",
                  "Because Abraham had many enemies",
                  "Because family trees did not exist",
                ],
                1,
              ),
              "Because everyone needed to repent, not just those born into God's people",
              [
                "John taught that ancestry was not enough — repentance was needed.",
                "Recall John's warning.",
              ],
            ),
            bq({
              key: "cre5b-john-14",
              difficulty: "standard",
              prompt:
                "Explain what John meant when he said, 'He must increase, but I must decrease.'",
              answer: text([
                "john meant that jesus should become more important while john stepped back; john's role was to prepare the way, not to be the main person",
                "it means jesus is the main person and john was only preparing the way for him",
              ]),
              finalAnswer:
                "Jesus should become more important while John stepped back — he was only preparing the way",
              steps: [
                [
                  "John knew Jesus was the promised Saviour.",
                  "John's understanding.",
                  "M1",
                ],
                [
                  "He humbly let Jesus take the main place.",
                  "What he meant.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-john-15",
              "standard",
              "Read the passage. What does John's life teach about pointing others to Jesus?",
              mcq(
                [
                  "We should keep all attention on ourselves",
                  "Like John, we should prepare others' hearts and point them to Jesus",
                  "Only preachers can point to Jesus",
                  "We should hide our faith from others",
                ],
                1,
              ),
              "Like John, we should prepare others' hearts and point them to Jesus",
              [
                "John's whole life pointed people to Jesus.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "John the Baptist never wanted people to follow him. He told them, 'I am not the Christ. He is coming after me.' When Jesus arrived, John pointed to Him and said, 'Look, the Lamb of God!' John was happy for people to leave him and follow Jesus.",
                  "His joy was in preparing the way, not in being famous.",
                ],
                { title: "John points to Jesus" },
              ),
            ),
            bq({
              key: "cre5b-john-16",
              difficulty: "standard",
              prompt:
                "Describe John's appearance and lifestyle in the wilderness.",
              answer: text([
                "john wore camel's hair with a leather belt and ate locusts and wild honey; he lived simply in the wilderness, far from city life",
                "he dressed simply, ate locusts and honey, and lived in the wilderness",
              ]),
              finalAnswer:
                "Simple clothing of camel's hair and a diet of locusts and wild honey in the wilderness",
              steps: [
                [
                  "John wore camel's hair with a leather belt.",
                  "His clothing.",
                  "B1",
                ],
                [
                  "He ate locusts and wild honey and lived in the wilderness.",
                  "His food and home.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-john-17",
              "standard",
              "What is the 'Kingdom of God' that John preached about?",
              mcq(
                [
                  "A palace in Jerusalem",
                  "God's rule and reign, which was near because Jesus was coming",
                  "A type of government",
                  "The Roman Empire",
                ],
                1,
              ),
              "God's rule and reign, which was near because Jesus was coming",
              [
                "The Kingdom of God means God's rule — it was near with Jesus' coming.",
                "Recall what the Kingdom of God is.",
              ],
            ),
            bq({
              key: "cre5b-john-18",
              difficulty: "standard",
              prompt:
                "Explain how John prepared the way for Jesus in two ways.",
              answer: text([
                "he called people to repent so their hearts were ready; he told them about jesus and baptised jesus himself",
                "he preached repentance and pointed everyone to jesus as the lamb of god",
              ]),
              finalAnswer:
                "He called people to repent and pointed them to Jesus, the Lamb of God",
              steps: [
                [
                  "John called people to repent and be ready.",
                  "First way.",
                  "B1",
                ],
                [
                  "He pointed people to Jesus and baptised Him.",
                  "Second way.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5b-john-19",
              "advanced",
              "John said, 'He must increase, but I must decrease.' Evaluate what this teaches about humility and serving God.",
              mcq(
                [
                  "Humility means never doing anything",
                  "True servants are happy for God and Jesus to be honoured above themselves",
                  "Only famous people can serve God",
                  "We should always want to be first",
                ],
                1,
              ),
              "True servants are happy for God and Jesus to be honoured above themselves",
              [
                "John's humility shows serving God is about pointing to Jesus, not self.",
                "Evaluate John's humility.",
              ],
            ),
            bq({
              key: "cre5b-john-20",
              difficulty: "advanced",
              prompt:
                "A friend says, 'John the Baptist was just a crazy man in the desert.' Using what you have learned, explain why this is wrong.",
              answer: text([
                "john was not crazy; he was god's chosen messenger who prepared the way for jesus, called people to repent and baptised jesus himself",
                "john was god's messenger who prepared the way for jesus; his desert life was deliberate",
              ]),
              finalAnswer:
                "John was God's chosen messenger who prepared the way for Jesus",
              steps: [
                [
                  "John was chosen by God as a messenger.",
                  "His calling.",
                  "M1",
                ],
                [
                  "He prepared the way for Jesus and baptised Him.",
                  "His importance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-john-21",
              "advanced",
              "Why was John's message of repentance still needed even though he was not the Messiah?",
              mcq(
                [
                  "Because repentance is only for bad people",
                  "Because people had to turn from sin to be ready for the coming Saviour",
                  "Because baptism was fashionable",
                  "Because John wanted attention",
                ],
                1,
              ),
              "Because people had to turn from sin to be ready for the coming Saviour",
              [
                "John's repentance prepared hearts for Jesus' coming.",
                "Analyse why repentance was needed.",
              ],
            ),
            bq({
              key: "cre5b-john-22",
              difficulty: "advanced",
              prompt:
                "Compare John's role with Jesus' role. How does John's life show the difference between preparing and fulfilling God's plan?",
              answer: text([
                "john prepared the way by preaching and baptising but jesus was the saviour who took away sin; john's role was important but secondary to jesus",
                "john prepared hearts for jesus; jesus saved people — john pointed, jesus fulfilled",
              ]),
              finalAnswer:
                "John prepared the way; Jesus fulfilled God's plan as Saviour",
              steps: [
                [
                  "John's role was to prepare people for Jesus.",
                  "John's role.",
                  "M1",
                ],
                [
                  "Jesus' role was to save people from sin.",
                  "Jesus' role.",
                  "M1",
                ],
                [
                  "Both were important, but Jesus is the centre.",
                  "The comparison.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5b-john-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He was born to elderly parents and called people to repent",
                  "He built the first Temple",
                  "He was the first king of Israel",
                  "He wrote the Ten Commandments",
                ],
                0,
              ),
              "He was born to elderly parents and called people to repent",
              [
                "John was born to Zechariah and Elizabeth and preached repentance.",
                "Recall John's story.",
              ],
              table(
                ["Person", "Main fact"],
                [
                  ["Samuel", "Heard God's voice as a boy"],
                  ["John the Baptist", "?"],
                  ["David", "Defeated Goliath"],
                ],
                "People in the Bible",
              ),
            ),
            bq({
              key: "cre5b-john-24",
              difficulty: "standard",
              prompt:
                "List three lessons a child can learn from John the Baptist's life.",
              answer: text([
                "turn from sin and repent; point others to jesus; be humble and let jesus be first",
                "repent of sins, tell others about jesus and be humble",
              ]),
              finalAnswer:
                "Repent of sins, point others to Jesus, and be humble",
              steps: [
                [
                  "Turn from sin and repent — John's main call.",
                  "Lesson one.",
                  "B1",
                ],
                [
                  "Point others to Jesus, not to ourselves.",
                  "Lesson two.",
                  "B1",
                ],
                [
                  "Be humble — 'He must increase, but I must decrease.'",
                  "Lesson three.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for any three reasonable lessons from John's life.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
