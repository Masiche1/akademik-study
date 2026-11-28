import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 5 Christian Religious Education — expansion strand.
 * Covers NEW topics: the patriarchs (Abraham, Jacob and Esau, Joseph),
 * Moses and the Exodus, and the Ten Commandments.
 * Question keys are prefixed "cre5a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const abrahamTable = table(
  ["Event", "What happened"],
  [
    ["Called by God", "God called Abram to leave his home and go to a land He would show him"],
    ["Promised children", "God promised Abram many descendants like the stars"],
    ["Name changed", "God changed Abram's name to Abraham, meaning father of many nations"],
    ["Covenant", "God made a special promise (covenant) with Abraham and his descendants"],
  ],
  "The story of Abraham",
);

const jacobTable = table(
  ["Person", "What they received or did"],
  [
    ["Esau", "The older twin; hunter who sold his birthright for a bowl of stew"],
    ["Jacob", "The younger twin; took the birthright and later tricked Isaac for the blessing"],
    ["Rebekah", "The mother; helped Jacob receive the blessing"],
    ["Isaac", "The father; gave the blessing thinking it was for Esau"],
  ],
  "Jacob and Esau",
);

const josephTable = table(
  ["Event", "What happened"],
  [
    ["Coat of many colours", "Jacob gave Joseph a special coat, making his brothers jealous"],
    ["Sold as slave", "Joseph's brothers sold him to traders who took him to Egypt"],
    ["In prison", "Joseph was wrongly accused and put in prison, but God was with him"],
    ["Pharaoh's dream", "Joseph interpreted Pharaoh's dream and was made ruler of Egypt"],
    ["Forgave brothers", "Joseph forgave his brothers and saved his family from famine"],
  ],
  "The story of Joseph",
);

const exodusFlow = flow(
  "The Exodus",
  [
    ["Israelites enslaved", "The Israelites lived as slaves in Egypt for many years"],
    ["Moses called", "God called Moses to lead the people out of Egypt"],
    ["Ten plagues", "God sent plagues on Egypt until Pharaoh let the people go"],
    ["Red Sea crossing", "God parted the Red Sea so the Israelites crossed safely"],
    ["Ten Commandments", "At Mount Sinai God gave Moses the Ten Commandments"],
  ],
  { caption: "The main steps of the Exodus story" },
);

const commandTable = table(
  ["Commandment", "Meaning for us"],
  [
    ["1-4: Love God", "Worship only God, keep His name holy, remember the Sabbath"],
    ["5-10: Love people", "Honour parents, do not kill, steal, lie or covet"],
  ],
  "The Ten Commandments",
);

/* ------------------------------------------------------------------ */
/* Strand: God's People in the Old Testament                          */
/* ------------------------------------------------------------------ */

export const cre5ExpandA: StrandSeed = {
  slug: "old-testament-foundations",
  title: "God's People in the Old Testament",
  subStrands: [
    {
      slug: "patriarchs",
      title: "The Patriarchs",
      description:
        "Learn about Abraham, Jacob and Esau, and Joseph — the fathers through whom God began His covenant people.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "abraham",
          title: "Abraham: Father of Many Nations",
          summary:
            "Tell the story of Abraham and explain the covenant God made with him.",
          lesson: {
            objectives: [
              "Recall where Abraham came from and where God called him",
              "Explain what the covenant with Abraham meant",
              "Describe how Abraham showed faith and obedience",
            ],
            explanation: [
              "Abraham (originally named Abram) lived in Ur, a city in Mesopotamia, with his wife Sarah. God called him to leave his home and go to a new land that God would show him. Abraham obeyed, even though he did not know where he was going.",
              "God promised Abraham two great things: a land for his descendants and many children. Because Abraham and Sarah were old, they had no children for many years. But God kept His promise and gave them a son named Isaac.",
              "God changed Abram's name to Abraham, which means 'father of many nations'. God also made a covenant — a special, binding promise — with Abraham and all his descendants. This covenant showed that God had chosen Abraham's family to be His special people.",
              "Abraham showed great faith in God. When God asked him to sacrifice Isaac on Mount Moriah, Abraham obeyed because he trusted that God would keep His promise. Christians see Abraham as the father of faith because he believed God even when it was hard.",
            ],
            keyFacts: [
              {
                title: "Ur",
                statement: "Abraham's original home, a city in Mesopotamia.",
              },
              {
                title: "Covenant",
                statement: "God's special promise to Abraham and his descendants.",
              },
              {
                title: "Isaac",
                statement: "The son God gave to Abraham and Sarah in their old age.",
              },
              {
                title: "Father of nations",
                statement: "God changed Abram's name to Abraham, meaning father of many nations.",
              },
            ],
            workedExample: {
              problem:
                "What did God promise Abraham, and how did He show it was a serious promise?",
              steps: [
                "God promised Abraham a land and many descendants.",
                "He made a covenant — a binding promise — with Abraham and his family.",
              ],
              answer:
                "A land and many descendants, sealed by a covenant",
            },
            commonMistakes: [
              "Thinking Abraham stayed in Ur — God called him to leave",
              "Confusing the covenant with a wedding — it is God's promise to His people",
              "Thinking Abraham had many children quickly — Isaac came when they were very old",
            ],
            realLifeLink:
              "In Kenyan churches, Abraham is honoured as the father of faith. Christians remember that God keeps His promises, just as He kept His promise to Abraham.",
            diagrams: [abrahamTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Covenant",
              statement:
                "A special, binding promise God makes with His people.",
            },
            {
              kind: "principle",
              title: "Faith",
              statement:
                "Abraham obeyed God even when he did not understand everything.",
            },
          ],
          questions: [
            q1(
              "cre5a-abraham-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "God changed Abram's name to Abraham",
                  "Abraham built the first church",
                  "Abraham became king of Egypt",
                  "Abraham wrote the Ten Commandments",
                ],
                0,
              ),
              "God changed Abram's name to Abraham",
              [
                "God changed the name to mean father of many nations.",
                "Recall the events in Abraham's life.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Called by God", "God called Abram to leave his home"],
                  ["Name changed", "?"],
                  ["Covenant", "God made a special promise with Abraham"],
                ],
                "The story of Abraham",
              ),
            ),
            q1(
              "cre5a-abraham-02",
              "foundation",
              "From which city did God call Abraham to leave?",
              mcq(["Ur", "Bethlehem", "Jerusalem", "Cairo"], 0),
              "Ur",
              [
                "Abraham lived in Ur in Mesopotamia.",
                "Recall Abraham's original home.",
              ],
            ),
            q1(
              "cre5a-abraham-03",
              "foundation",
              "What is the name of the son God gave to Abraham and Sarah?",
              mcq(["Jacob", "Joseph", "Isaac", "Moses"], 2),
              "Isaac",
              [
                "God gave them a son named Isaac in their old age.",
                "Recall the promised son.",
              ],
            ),
            q1(
              "cre5a-abraham-04",
              "foundation",
              "What does the name 'Abraham' mean?",
              mcq(
                [
                  "King of the earth",
                  "Father of many nations",
                  "Servant of God",
                  "Leader of the Israelites",
                ],
                1,
              ),
              "Father of many nations",
              [
                "God changed Abram's name to Abraham, meaning father of many nations.",
                "Recall the meaning of the new name.",
              ],
            ),
            q1(
              "cre5a-abraham-05",
              "foundation",
              "What is a covenant?",
              mcq(
                [
                  "A type of food eaten at feasts",
                  "A special, binding promise God makes with His people",
                  "A building where people worship",
                  "A song sung in church",
                ],
                1,
              ),
              "A special, binding promise God makes with His people",
              [
                "The covenant is God's binding promise to Abraham and his descendants.",
                "Recall the definition of covenant.",
              ],
            ),
            q1(
              "cre5a-abraham-06",
              "foundation",
              "What two things did God promise Abraham?",
              mcq(
                [
                  "A house and a car",
                  "A land for his descendants and many children",
                  "A throne and an army",
                  "Gold and silver",
                ],
                1,
              ),
              "A land for his descendants and many children",
              [
                "God promised a land and many descendants.",
                "Recall the promises to Abraham.",
              ],
            ),
            bq({
              key: "cre5a-abraham-07",
              difficulty: "foundation",
              prompt: "State two promises God made to Abraham.",
              answer: text([
                "a land for his descendants and many children",
                "a land and many descendants",
              ]),
              finalAnswer:
                "A land for his descendants and many children",
              steps: [
                [
                  "God promised a land for Abraham's descendants.",
                  "First promise.",
                  "B1",
                ],
                [
                  "God promised many children like the stars.",
                  "Second promise.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-abraham-08",
              "foundation",
              "How old were Abraham and Sarah when Isaac was born?",
              mcq(
                [
                  "Young and newly married",
                  "Very old",
                  "Children themselves",
                  "Exactly twenty",
                ],
                1,
              ),
              "Very old",
              [
                "They had no children for many years because they were old.",
                "Recall when Isaac was born.",
              ],
            ),
            q1(
              "cre5a-abraham-09",
              "foundation",
              "What did God ask Abraham to do that showed his obedience?",
              mcq(
                [
                  "Build a great palace",
                  "Sacrifice Isaac on Mount Moriah",
                  "Fight a giant",
                  "Swim across the Nile",
                ],
                1,
              ),
              "Sacrifice Isaac on Mount Moriah",
              [
                "Abraham obeyed God even in this difficult test of faith.",
                "Recall the test on Mount Moriah.",
              ],
            ),
            q1(
              "cre5a-abraham-10",
              "foundation",
              "Who is called the 'father of faith' in the Bible?",
              mcq(["Moses", "David", "Abraham", "Joseph"], 2),
              "Abraham",
              [
                "Abraham believed God even when it was hard.",
                "Recall who is the father of faith.",
              ],
            ),
            bq({
              key: "cre5a-abraham-11",
              difficulty: "standard",
              prompt:
                "Explain what the covenant God made with Abraham means for God's people.",
              answer: text([
                "the covenant is god's special promise to abraham and his descendants; it means god chose abraham's family to be his special people",
                "it means god chose abraham's descendants to be his special people",
              ]),
              finalAnswer:
                "The covenant is God's special promise that He chose Abraham's family to be His special people",
              steps: [
                [
                  "A covenant is a binding promise.",
                  "Define the term.",
                  "M1",
                ],
                [
                  "It means God chose Abraham's family as His special people.",
                  "Explain its meaning.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5a-abraham-12",
              difficulty: "standard",
              prompt:
                "Describe two ways Abraham showed his faith in God.",
              answer: text([
                "he obeyed god by leaving his home not knowing where he was going; he was willing to sacrifice isaac trusting god would keep his promise",
                "he left ur and obeyed god's call; he trusted god when asked to sacrifice isaac",
              ]),
              finalAnswer:
                "He obeyed God's call to leave home and trusted God when asked to sacrifice Isaac",
              steps: [
                [
                  "He left Ur and obeyed God's call.",
                  "First example of faith.",
                  "B1",
                ],
                [
                  "He trusted God when asked to sacrifice Isaac.",
                  "Second example of faith.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-abraham-13",
              "standard",
              "Why did God change Abram's name to Abraham?",
              mcq(
                [
                  "Because he became very rich",
                  "Because he would be the father of many nations",
                  "Because he moved to a new country",
                  "Because he wrote many books",
                ],
                1,
              ),
              "Because he would be the father of many nations",
              [
                "The new name means father of many nations.",
                "Recall why the name changed.",
              ],
            ),
            bq({
              key: "cre5a-abraham-14",
              difficulty: "standard",
              prompt:
                "In what country did Abraham finally settle with his family?",
              answer: text([
                "canaan",
                "the land of canaan",
                "palestine",
              ]),
              finalAnswer: "Canaan (the land God promised him)",
              steps: [
                [
                  "Abraham travelled to the land God showed him.",
                  "Recall the promised land.",
                  "M1",
                ],
                [
                  "The land is called Canaan.",
                  "Name the land.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-abraham-15",
              "standard",
              "Read the passage. What does Abraham's story teach children about obeying God?",
              mcq(
                [
                  "Obey God even when we do not understand everything",
                  "Never ask God questions",
                  "Only obey when it is easy",
                  "Obey only when we see the result",
                ],
                0,
              ),
              "Obey God even when we do not understand everything",
              [
                "Abraham obeyed without knowing the way or the outcome.",
                "Infer the lesson from the story.",
              ],
              passage(
                "prose",
                [
                  "Abraham heard God call him to leave his home in Ur and go to a land he had never seen. He did not know the way, but he trusted God and obeyed. Later, God asked him to sacrifice Isaac, and again Abraham obeyed because he believed God would keep His promise.",
                  "Abraham is remembered as the father of faith.",
                ],
                { title: "Abraham the obedient" },
              ),
            ),
            bq({
              key: "cre5a-abraham-16",
              difficulty: "standard",
              prompt:
                "Explain why Christians call Abraham the 'father of faith'.",
              answer: text([
                "because he believed and obeyed god even when it was difficult; he trusted god's promises completely",
                "he trusted god completely and obeyed him even in hard times",
              ]),
              finalAnswer:
                "Because he believed and obeyed God completely, even when it was hard",
              steps: [
                [
                  "Abraham believed God's promises.",
                  "Faith shown in belief.",
                  "M1",
                ],
                [
                  "He obeyed even when it was difficult.",
                  "Faith shown in obedience.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-abraham-17",
              "standard",
              "Who was Sarah in the story of Abraham?",
              mcq(
                [
                  "Abraham's sister",
                  "Abraham's wife and mother of Isaac",
                  "A servant girl",
                  "A prophetess",
                ],
                1,
              ),
              "Abraham's wife and mother of Isaac",
              [
                "Sarah was Abraham's wife and gave birth to Isaac.",
                "Recall Sarah's role.",
              ],
            ),
            bq({
              key: "cre5a-abraham-18",
              difficulty: "standard",
              prompt:
                "Describe the covenant ceremony God made with Abraham.",
              answer: text([
                "god made a covenant with abraham by a special ceremony involving animals; it was a binding promise that god would bless abraham and his descendants",
                "god made a special binding promise (covenant) with abraham and cut it with a ceremony",
              ]),
              finalAnswer:
                "God made a binding covenant — a special promise — with Abraham through a ceremony involving animals",
              steps: [
                [
                  "The covenant was a binding promise to Abraham and his descendants.",
                  "Explain what the covenant was.",
                  "M1",
                ],
                [
                  "It was confirmed by a special ceremony.",
                  "Describe how it was made.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any clear description of the covenant as God's binding promise to Abraham's family.",
              ],
            }),
            q1(
              "cre5a-abraham-19",
              "advanced",
              "Abraham obeyed God even when he did not know where he was going. Evaluate how this kind of trust applies to a child's life today.",
              mcq(
                [
                  "Children should never trust anyone",
                  "Trusting God means obeying even when the path is unclear",
                  "Trust only makes sense for adults",
                  "Obedience is only for church leaders",
                ],
                1,
              ),
              "Trusting God means obeying even when the path is unclear",
              [
                "Abraham's obedience shows faith applies to everyday choices too.",
                "Apply the story to daily life.",
              ],
            ),
            bq({
              key: "cre5a-abraham-20",
              difficulty: "advanced",
              prompt:
                "A friend says, 'God's promises in the Old Testament were only for Abraham's family, not for me.' Using what you have learned, explain why this statement is wrong.",
              answer: text([
                "god's covenant with abraham included all his descendants and pointed forward to jesus; christian families today are part of god's people through faith in christ",
                "the covenant pointed forward to jesus; believers today are god's people through christ, so the promises matter to all christians",
              ]),
              finalAnswer:
                "The covenant pointed forward to Jesus; all believers today are God's people through Christ",
              steps: [
                [
                  "The covenant was with Abraham's descendants.",
                  "Recall who the covenant covered.",
                  "M1",
                ],
                [
                  "It pointed forward to Jesus, so believers today share in God's promises.",
                  "Explain the connection to today.",
                  "A1",
                ],
              ],
              notes: [
                "Accept answers that mention Jesus as the fulfilment of the covenant.",
              ],
            }),
            q1(
              "cre5a-abraham-21",
              "advanced",
              "Why did God wait so long before giving Abraham a son?",
              mcq(
                [
                  "Because Abraham had disobeyed God",
                  "To show that the promise depended on God's power, not human effort",
                  "Because God had forgotten",
                  "Because Abraham did not want a son",
                ],
                1,
              ),
              "To show that the promise depended on God's power, not human effort",
              [
                "The long wait proved God, not Abraham, would fulfil the promise.",
                "Analyse the purpose of the delay.",
              ],
            ),
            bq({
              key: "cre5a-abraham-22",
              difficulty: "advanced",
              prompt:
                "Compare Abraham's obedience in leaving Ur with his obedience on Mount Moriah. What do both acts teach about faith?",
              answer: text([
                "both acts show abraham trusted god completely even without understanding; faith means obeying god's call however hard it seems",
                "faith means obeying god even when we do not understand or when the test is very hard",
              ]),
              finalAnswer:
                "Faith means obeying God completely, even without understanding or in hard tests",
              steps: [
                [
                  "Leaving Ur: obeyed without knowing the destination.",
                  "First act of obedience.",
                  "M1",
                ],
                [
                  "Mount Moriah: obeyed a painful test, trusting God's promise.",
                  "Second act of obedience.",
                  "M1",
                ],
                [
                  "Both teach that faith is trusting and obeying God completely.",
                  "State the shared lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-abraham-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He received a coat of many colours",
                  "He was sold into slavery",
                  "He became the father of many nations through Isaac",
                  "He led the Israelites out of Egypt",
                ],
                2,
              ),
              "He became the father of many nations through Isaac",
              [
                "Abraham's descendants through Isaac became many nations.",
                "Recall the outcome of the covenant.",
              ],
              table(
                ["Promise", "How it came true"],
                [
                  ["Many descendants", "?"],
                  ["A land", "Canaan, the promised land"],
                ],
                "God's promises to Abraham",
              ),
            ),
            bq({
              key: "cre5a-abraham-24",
              difficulty: "standard",
              prompt:
                "List three things you can learn from Abraham's life that can help you in daily life.",
              answer: text([
                "obey god even when it is hard; trust god's promises; be patient because god keeps his word in his own time",
                "trust god, obey him and be patient",
              ]),
              finalAnswer:
                "Trust God, obey Him and be patient — He keeps His promises",
              steps: [
                [
                  "Abraham teaches trust in God's promises.",
                  "Lesson one.",
                  "B1",
                ],
                [
                  "He teaches obedience even when difficult.",
                  "Lesson two.",
                  "B1",
                ],
                [
                  "He teaches patience because God's timing is perfect.",
                  "Lesson three.",
                  "A1",
                ],
              ],
              notes: [
                "Award marks for any three reasonable lessons from Abraham's life.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "jacob-and-esau",
          title: "Jacob and Esau",
          summary:
            "Tell the story of the twin brothers Jacob and Esau, the birthright, the blessing and how God kept His promise.",
          lesson: {
            objectives: [
              "Identify Jacob and Esau and how they were different",
              "Explain what the birthright and blessing meant",
              "Describe how Jacob's family became the people of Israel",
            ],
            explanation: [
              "Isaac and Rebekah had twin sons. Esau was born first and became a hairy hunter, while Jacob was born holding Esau's heel. The boys grew up very different: Esau loved hunting and the outdoors, while Jacob stayed near the tents and was quiet.",
              "One day Esau came home very hungry and sold his birthright — the special right of the firstborn son — to Jacob for a bowl of stew. This showed that Esau did not value what God had given him.",
              "When Isaac was old, he wanted to give the blessing to Esau, his favourite son. Rebekah helped Jacob pretend to be Esau so he could receive the blessing. Jacob did receive it, and Esau was very angry and wanted to kill him.",
              "Jacob fled to his uncle Laban's house. Years later he returned home with his family and was renamed Israel — meaning 'he wrestled with God'. His twelve sons became the twelve tribes of Israel, the people through whom God worked out His plan.",
            ],
            keyFacts: [
              {
                title: "Birthright",
                statement: "The special right of the firstborn son, including a double share of the inheritance.",
              },
              {
                title: "The blessing",
                statement: "A special word of favour and promise given by a father to his son.",
              },
              {
                title: "Israel",
                statement: "The new name God gave to Jacob, meaning he wrestled with God.",
              },
              {
                title: "Twelve tribes",
                statement: "The twelve sons of Jacob became the tribes of Israel.",
              },
            ],
            workedExample: {
              problem:
                "What did Esau sell to Jacob, and what did it cost him?",
              steps: [
                "Esau sold his birthright for a bowl of stew.",
                "The birthright was the special right of the firstborn.",
              ],
              answer:
                "His birthright — the special right of the firstborn — for a bowl of stew",
            },
            commonMistakes: [
              "Thinking Esau was the younger twin — he was born first",
              "Thinking Jacob was innocent in taking the blessing — he deceived his father",
              "Thinking 'Israel' was only a country — it was first Jacob's new name",
            ],
            realLifeLink:
              "The nation of Israel today traces its name back to Jacob, whose story reminds Christians that God works through imperfect people.",
            diagrams: [jacobTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Birthright",
              statement:
                "The special right of the firstborn son in the family.",
            },
            {
              kind: "principle",
              title: "Deception has consequences",
              statement:
                "Jacob's trick brought family conflict; dishonesty always has consequences.",
            },
          ],
          questions: [
            q1(
              "cre5a-jacob-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He sold his birthright for a bowl of stew",
                  "He built a great house",
                  "He became a priest",
                  "He wrote the Bible",
                ],
                0,
              ),
              "He sold his birthright for a bowl of stew",
              [
                "Esau traded his birthright for food.",
                "Recall what Esau did.",
              ],
              table(
                ["Person", "What they did"],
                [
                  ["Jacob", "Took the birthright and blessing"],
                  ["Esau", "?"],
                ],
                "Jacob and Esau",
              ),
            ),
            q1(
              "cre5a-jacob-02",
              "foundation",
              "Who was born first — Jacob or Esau?",
              mcq(["Jacob", "They were the same age", "Esau", "Nobody knows"], 2),
              "Esau",
              [
                "Esau was the older twin.",
                "Recall the birth order.",
              ],
            ),
            q1(
              "cre5a-jacob-03",
              "foundation",
              "What was Esau's job or way of life?",
              mcq(
                ["Farming", "Hunting", "Fishing", "Weaving"],
                1,
              ),
              "Hunting",
              [
                "Esau was a hunter who loved the outdoors.",
                "Recall Esau's occupation.",
              ],
            ),
            q1(
              "cre5a-jacob-04",
              "foundation",
              "What is a birthright?",
              mcq(
                [
                  "A right to be buried in the family land",
                  "The special right of the firstborn son",
                  "A right to marry first",
                  "A right to own the family shop",
                ],
                1,
              ),
              "The special right of the firstborn son",
              [
                "The birthright belonged to the firstborn son.",
                "Recall the definition of birthright.",
              ],
            ),
            q1(
              "cre5a-jacob-05",
              "foundation",
              "What food did Esau trade for his birthright?",
              mcq(
                ["Bread and honey", "A bowl of stew", "Roasted meat", "Fruit"],
                1,
              ),
              "A bowl of stew",
              [
                "Esau was hungry and traded for stew.",
                "Recall the food involved.",
              ],
            ),
            q1(
              "cre5a-jacob-06",
              "foundation",
              "Who were the parents of Jacob and Esau?",
              mcq(
                ["Abraham and Sarah", "Isaac and Rebekah", "Joseph and Mary", "Moses and Zipporah"],
                1,
              ),
              "Isaac and Rebekah",
              [
                "Isaac and Rebekah were the twin's parents.",
                "Recall the family.",
              ],
            ),
            bq({
              key: "cre5a-jacob-07",
              difficulty: "foundation",
              prompt: "State two differences between Jacob and Esau.",
              answer: text([
                "esau was the older twin and a hunter while jacob was younger and stayed near the tents; esau was hairy and jacob was smooth",
                "esau was born first and loved hunting; jacob was born second and was quieter",
              ]),
              finalAnswer:
                "Esau was the older hunter; Jacob was the younger, quieter twin",
              steps: [
                [
                  "Esau was born first and loved hunting.",
                  "First difference.",
                  "B1",
                ],
                [
                  "Jacob was born second and stayed near the tents.",
                  "Second difference.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-08",
              "foundation",
              "What is a blessing in the story of Jacob and Esau?",
              mcq(
                [
                  "A prayer said before eating",
                  "A special word of favour and promise given by a father",
                  "A gift of money",
                  "A birthday party",
                ],
                1,
              ),
              "A special word of favour and promise given by a father",
              [
                "The blessing carried the father's favour and promise.",
                "Recall what a blessing is.",
              ],
            ),
            q1(
              "cre5a-jacob-09",
              "foundation",
              "Who helped Jacob receive the blessing meant for Esau?",
              mcq(["Sarah", "Rebekah", "Rachel", "Leah"], 1),
              "Rebekah",
              [
                "Rebekah planned for Jacob to receive the blessing.",
                "Recall who helped Jacob.",
              ],
            ),
            q1(
              "cre5a-jacob-10",
              "foundation",
              "What new name did God give to Jacob?",
              mcq(["Abraham", "Israel", "David", "Isaac"], 1),
              "Israel",
              [
                "Jacob was renamed Israel after wrestling with God.",
                "Recall Jacob's new name.",
              ],
            ),
            bq({
              key: "cre5a-jacob-11",
              difficulty: "standard",
              prompt:
                "Explain what the birthright was and why it mattered to Esau and Jacob.",
              answer: text([
                "the birthright was the special right of the firstborn son, including a larger share of the inheritance; it mattered because it showed god's choice for the family line",
                "it was the firstborn son's special right and blessing; esau valued food more while jacob wanted what god promised",
              ]),
              finalAnswer:
                "The birthright was the firstborn son's special right and blessing, showing God's choice for the family",
              steps: [
                [
                  "Define the birthright.",
                  "The special right of the firstborn.",
                  "M1",
                ],
                [
                  "Explain its importance as part of God's promise to the family.",
                  "Why it mattered.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5a-jacob-12",
              difficulty: "standard",
              prompt:
                "Describe what happened when Isaac gave the blessing, thinking it was for Esau.",
              answer: text([
                "jacob disguised himself as esau and received the blessing; esau was very angry and wanted to kill jacob, so jacob fled",
                "jacob tricked isaac into giving him the blessing; esau was furious and jacob had to run away",
              ]),
              finalAnswer:
                "Jacob received the blessing by disguising himself; Esau was angry and Jacob fled",
              steps: [
                [
                  "Jacob pretended to be Esau and got the blessing.",
                  "What happened.",
                  "M1",
                ],
                [
                  "Esau was angry and Jacob fled for safety.",
                  "The consequence.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-13",
              "standard",
              "Read the dialogue. What does it show about the value Esau placed on the birthright?",
              mcq(
                [
                  "He valued it more than anything",
                  "He valued a meal of stew more than his birthright",
                  "He did not understand what it was",
                  "He was tricked into giving it away",
                ],
                1,
              ),
              "He valued a meal of stew more than his birthright",
              [
                "Esau traded his birthright for immediate hunger.",
                "Infer Esau's values from the dialogue.",
              ],
              passage(
                "dialogue",
                [
                  "Esau: 'I am so hungry I could die!'",
                  "Jacob: 'Sell me your birthright for this stew.'",
                  "Esau: 'I am about to die — what good is the birthright to me?'",
                  "So Esau despised his birthright and sold it to Jacob for bread and stew.",
                ],
                { title: "The stew and the birthright" },
              ),
            ),
            bq({
              key: "cre5a-jacob-14",
              difficulty: "standard",
              prompt:
                "Explain why Jacob's deception was wrong even though he received the blessing.",
              answer: text([
                "deception is dishonest and goes against god's ways; jacob's trick caused family conflict and anger, showing that wrong methods cannot be justified by good results",
                "it was wrong because he lied and deceived his father; honesty matters to god even when the outcome seems good",
              ]),
              finalAnswer:
                "It was wrong because deception is dishonest; God honours truth, not tricks",
              steps: [
                [
                  "Deception and lying are dishonesty.",
                  "Identify the wrong.",
                  "M1",
                ],
                [
                  "It caused conflict, showing wrong methods have bad consequences.",
                  "Explain the consequence.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-15",
              "standard",
              "Where did Jacob flee after receiving the blessing?",
              mcq(
                ["To Egypt", "To his uncle Laban's house", "To Jerusalem", "To the desert"],
                1,
              ),
              "To his uncle Laban's house",
              [
                "Jacob fled to Laban's house to escape Esau's anger.",
                "Recall where Jacob went.",
              ],
            ),
            bq({
              key: "cre5a-jacob-16",
              difficulty: "standard",
              prompt:
                "Describe how Jacob became the father of the twelve tribes of Israel.",
              answer: text([
                "jacob had twelve sons who became the heads of the twelve tribes of israel; the nation of israel takes its name from jacob who was renamed israel",
                "his twelve sons became the twelve tribes; israel is named after jacob's new name",
              ]),
              finalAnswer:
                "Jacob's twelve sons became the twelve tribes of Israel, named after Jacob's new name",
              steps: [
                [
                  "Jacob had twelve sons.",
                  "Fact one.",
                  "M1",
                ],
                [
                  "Each son headed a tribe; Israel is named after Jacob.",
                  "Fact two.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-17",
              "standard",
              "What does the name 'Israel' mean?",
              mcq(
                [
                  "Prince of God",
                  "He wrestled with God",
                  "Servant of the Lord",
                  "Chosen one",
                ],
                1,
              ),
              "He wrestled with God",
              [
                "God renamed Jacob Israel, meaning he wrestled with God.",
                "Recall the meaning of Israel.",
              ],
            ),
            bq({
              key: "cre5a-jacob-18",
              difficulty: "standard",
              prompt:
                "Explain what the story teaches about making quick decisions when hungry or angry.",
              answer: text([
                "esau made a hasty decision when he was hungry and lost his birthright; we should think carefully before making important decisions, especially when we are emotional",
                "do not make big decisions when hungry, angry or rushed; think first and seek advice",
              ]),
              finalAnswer:
                "Do not make important decisions when emotional; think carefully first",
              steps: [
                [
                  "Esau decided while hungry and lost the birthright.",
                  "Recall the mistake.",
                  "M1",
                ],
                [
                  "We should pause and think before big decisions.",
                  "State the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-19",
              "advanced",
              "Jacob received God's blessing through deception, yet God still blessed him and made him Israel. What does this teach about God's grace?",
              mcq(
                [
                  "God only blesses perfect people",
                  "God's grace works even through imperfect people, though sin still has consequences",
                  "Sin does not matter if God blesses you",
                  "Deception is acceptable if God approves of it",
                ],
                1,
              ),
              "God's grace works even through imperfect people, though sin still has consequences",
              [
                "God blessed Jacob despite his sin, but the family conflict was a consequence.",
                "Evaluate grace and consequences.",
              ],
            ),
            bq({
              key: "cre5a-jacob-20",
              difficulty: "advanced",
              prompt:
                "Some people say Jacob was right to take the blessing because God had already chosen him. Evaluate this claim using what you know about honesty and God's character.",
              answer: text([
                "the claim is wrong because god's choice does not excuse dishonesty; jacob's deception caused harm and conflict, showing god's ways are honest even when his plans will be fulfilled",
                "wrong because god's plan does not justify lying; honesty is a christian value and jacob's trick brought pain to his family",
              ]),
              finalAnswer:
                "Wrong — God's choice never excuses dishonesty; Jacob's trick caused family pain",
              steps: [
                [
                  "God had chosen Jacob, but choice does not excuse sin.",
                  "Weigh the claim.",
                  "M1",
                ],
                [
                  "The deception caused conflict, proving wrong methods have consequences.",
                  "Judge by the outcome and God's character.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-21",
              "advanced",
              "Why did Esau's selling of his birthright matter for the whole family story?",
              mcq(
                [
                  "It gave Jacob food for the journey",
                  "It transferred the covenant blessing line to Jacob, shaping Israel's history",
                  "It made Esau rich",
                  "It ended the family line",
                ],
                1,
              ),
              "It transferred the covenant blessing line to Jacob, shaping Israel's history",
              [
                "The birthright carried God's promise; Jacob's line became Israel.",
                "Analyse the long-term significance.",
              ],
            ),
            bq({
              key: "cre5a-jacob-22",
              difficulty: "advanced",
              prompt:
                "Compare Esau and Jacob in terms of what they valued. What warning does the story give to children today?",
              answer: text([
                "esau valued immediate food over his birthright while jacob valued god's promise; the warning is not to trade away what is truly important for temporary pleasure or gain",
                "do not trade what matters most for what is temporary; choose god's values over immediate wants",
              ]),
              finalAnswer:
                "Do not trade what is truly important for temporary pleasure — choose God's values",
              steps: [
                [
                  "Esau valued food over the birthright; Jacob valued the promise.",
                  "Compare their values.",
                  "M1",
                ],
                [
                  "The warning: do not trade lasting good for temporary gain.",
                  "State the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-jacob-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He became king of Egypt",
                  "He was renamed Israel and fathered twelve tribes",
                  "He wrote the Ten Commandments",
                  "He built the first temple",
                ],
                1,
              ),
              "He was renamed Israel and fathered twelve tribes",
              [
                "Jacob was renamed Israel and had twelve sons.",
                "Recall Jacob's legacy.",
              ],
              table(
                ["Person", "Legacy"],
                [
                  ["Esau", "Sold his birthright"],
                  ["Jacob", "?"],
                ],
                "Jacob and Esau",
              ),
            ),
            bq({
              key: "cre5a-jacob-24",
              difficulty: "standard",
              prompt:
                "Give two lessons a Christian child can learn from the story of Jacob and Esau.",
              answer: text([
                "do not be impulsive or trade important things for temporary pleasure; be honest because deception brings pain and conflict",
                "think before deciding and value honesty over shortcuts",
              ]),
              finalAnswer:
                "Think before deciding; value honesty over shortcuts",
              steps: [
                [
                  "Lesson one: do not make hasty trades of what matters.",
                  "First lesson.",
                  "B1",
                ],
                [
                  "Lesson two: honesty is better than deception.",
                  "Second lesson.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two reasonable lessons from the story.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "joseph",
          title: "Joseph and His Brothers",
          summary:
            "Tell the story of Joseph — from the coat of many colours to forgiving his brothers — and explain what it teaches about forgiveness and God's care.",
          lesson: {
            objectives: [
              "Retell the main events in Joseph's life",
              "Explain why Joseph's brothers were jealous",
              "Describe how Joseph forgave his brothers and trusted God",
            ],
            explanation: [
              "Joseph was the eleventh son of Jacob and Rachel's son Benjamin's older brother — the favourite son. Jacob gave him a special coat of many colours, which made his brothers jealous. Joseph also had dreams that showed he would one day rule over them.",
              "His brothers were so jealous that they sold Joseph to traders, who took him to Egypt as a slave. In Egypt, Joseph was put in prison after being falsely accused, but God was with him and gave him the ability to interpret dreams.",
              "When Pharaoh had strange dreams, Joseph interpreted them: seven years of plenty followed by seven years of famine. Pharaoh was so pleased that he made Joseph ruler over all Egypt. During the famine, Joseph's brothers came to Egypt for food and did not recognise him.",
              "Joseph could have taken revenge, but he forgave his brothers, saying God sent him to Egypt to save lives. He brought his whole family to Egypt, where they were safe. Joseph's story shows that God is with us even in hard times and that forgiveness brings healing.",
            ],
            keyFacts: [
              {
                title: "Coat of many colours",
                statement: "Jacob's special gift to Joseph that made his brothers jealous.",
              },
              {
                title: "Sold into slavery",
                statement: "Joseph's brothers sold him to traders who took him to Egypt.",
              },
              {
                title: "Pharaoh's dreams",
                statement: "Joseph interpreted them and was made ruler of Egypt.",
              },
              {
                title: "Forgiveness",
                statement: "Joseph forgave his brothers, saying God sent him to save lives.",
              },
            ],
            workedExample: {
              problem:
                "Why were Joseph's brothers jealous of him?",
              steps: [
                "Jacob loved Joseph and gave him a special coat.",
                "Joseph also had dreams showing he would rule over them.",
              ],
              answer:
                "Because of the special coat and Joseph's dreams of ruling over them",
            },
            commonMistakes: [
              "Thinking Joseph was the youngest son — Benjamin was younger",
              "Thinking Joseph forgave instantly — he tested his brothers first",
              "Thinking Joseph's rise was luck — God was with him throughout",
            ],
            realLifeLink:
              "Joseph's story is a favourite in Kenyan churches because it teaches that God can turn even painful situations into something good when we trust and forgive.",
            diagrams: [josephTable],
          },
          principles: [
            {
              kind: "principle",
              title: "God's presence in hardship",
              statement: "God was with Joseph in slavery and prison.",
            },
            {
              kind: "principle",
              title: "Forgiveness",
              statement: "Joseph forgave those who wronged him.",
            },
          ],
          questions: [
            q1(
              "cre5a-joseph-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He was made ruler of Egypt",
                  "He became a shepherd",
                  "He returned to Ur",
                  "He built a temple",
                ],
                0,
              ),
              "He was made ruler of Egypt",
              [
                "Joseph became ruler after interpreting Pharaoh's dream.",
                "Recall Joseph's rise in Egypt.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Sold as slave", "Joseph was taken to Egypt"],
                  ["Pharaoh's dream", "?"],
                  ["Forgave brothers", "He welcomed his family to Egypt"],
                ],
                "The story of Joseph",
              ),
            ),
            q1(
              "cre5a-joseph-02",
              "foundation",
              "Who gave Joseph the coat of many colours?",
              mcq(["Rebekah", "Jacob", "Isaac", "Laban"], 1),
              "Jacob",
              [
                "Jacob gave Joseph the special coat.",
                "Recall who gave the coat.",
              ],
            ),
            q1(
              "cre5a-joseph-03",
              "foundation",
              "What did Joseph's brothers do that made them jealous?",
              mcq(
                [
                  "They shared their food",
                  "They envied his special coat and dreams",
                  "They helped him study",
                  "They protected him from harm",
                ],
                1,
              ),
              "They envied his special coat and dreams",
              [
                "The coat and dreams made the brothers jealous.",
                "Recall the cause of jealousy.",
              ],
            ),
            q1(
              "cre5a-joseph-04",
              "foundation",
              "Where were Joseph's brothers when they sold him?",
              mcq(
                ["At the market in Egypt", "In the fields near their home", "In a temple", "At school"],
                1,
              ),
              "In the fields near their home",
              [
                "They saw Joseph coming and sold him to traders.",
                "Recall where the brothers were.",
              ],
            ),
            q1(
              "cre5a-joseph-05",
              "foundation",
              "What country was Joseph taken to as a slave?",
              mcq(["Canaan", "Egypt", "Ur", "Philistia"], 1),
              "Egypt",
              [
                "Traders took Joseph to Egypt.",
                "Recall the destination.",
              ],
            ),
            q1(
              "cre5a-joseph-06",
              "foundation",
              "Who was the powerful ruler whose dream Joseph interpreted?",
              mcq(["King David", "Pharaoh", "King Saul", "Emperor Caesar"], 1),
              "Pharaoh",
              [
                "Pharaoh ruled Egypt and had the dream.",
                "Recall who ruled Egypt.",
              ],
            ),
            bq({
              key: "cre5a-joseph-07",
              difficulty: "foundation",
              prompt: "State two things that made Joseph's brothers jealous of him.",
              answer: text([
                "the special coat of many colours his father gave him; his dreams that he would rule over them",
                "the coat and the dreams",
              ]),
              finalAnswer:
                "The special coat and Joseph's dreams of ruling over them",
              steps: [
                [
                  "Jacob gave him the coat of many colours.",
                  "First cause of jealousy.",
                  "B1",
                ],
                [
                  "Joseph's dreams showed he would rule over them.",
                  "Second cause of jealousy.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-08",
              "foundation",
              "Why was Joseph put in prison in Egypt?",
              mcq(
                [
                  "Because he stole food",
                  "He was falsely accused by Potiphar's wife",
                  "Because he refused to work",
                  "Because he escaped",
                ],
                1,
              ),
              "He was falsely accused by Potiphar's wife",
              [
                "Joseph was wrongly accused and imprisoned.",
                "Recall why Joseph was imprisoned.",
              ],
            ),
            q1(
              "cre5a-joseph-09",
              "foundation",
              "What gift did God give Joseph that helped him in prison and in Pharaoh's court?",
              mcq(
                [
                  "The ability to interpret dreams",
                  "Superhuman strength",
                  "The ability to fly",
                  "The gift of music only",
                ],
                0,
              ),
              "The ability to interpret dreams",
              [
                "God enabled Joseph to interpret dreams.",
                "Recall Joseph's God-given ability.",
              ],
            ),
            q1(
              "cre5a-joseph-10",
              "foundation",
              "What was Pharaoh's dream about?",
              mcq(
                [
                  "Seven fat cows and seven thin cows",
                  "Seven golden rings",
                  "Seven seas",
                  "Seven mountains",
                ],
                0,
              ),
              "Seven fat cows and seven thin cows",
              [
                "The dream showed seven years of plenty then famine.",
                "Recall the dream's meaning.",
              ],
            ),
            bq({
              key: "cre5a-joseph-11",
              difficulty: "standard",
              prompt:
                "Explain how Joseph showed forgiveness to his brothers when they came to Egypt.",
              answer: text([
                "joseph recognised his brothers and could have punished them, but he forgave them and told them god sent him to egypt to save lives; he provided for them and brought his family to egypt",
                "he forgave them because he believed god had a plan even through their evil act; he provided food and brought his family to safety",
              ]),
              finalAnswer:
                "He forgave them, saying God sent him to Egypt to save lives, and cared for his family",
              steps: [
                [
                  "Joseph recognised his brothers but forgave instead of punishing.",
                  "His choice.",
                  "M1",
                ],
                [
                  "He saw God's purpose: to save lives during famine.",
                  "His reasoning.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5a-joseph-12",
              difficulty: "standard",
              prompt:
                "Describe two ways God showed He was with Joseph during his hard times.",
              answer: text([
                "god gave joseph favour with potiphar and later with pharaoh; god enabled him to interpret dreams which lifted him from prison to ruler",
                "god gave him wisdom to interpret dreams and favour with rulers",
              ]),
              finalAnswer:
                "God gave Joseph the gift of dream interpretation and favour with rulers",
              steps: [
                [
                  "God gave Joseph the ability to interpret dreams.",
                  "First way.",
                  "B1",
                ],
                [
                  "God gave him favour with Potiphar and Pharaoh.",
                  "Second way.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-13",
              "standard",
              "Read the letter. What does Joseph's message to his brothers show about his character?",
              mcq(
                [
                  "He was still angry with them",
                  "He forgave them and trusted God's plan",
                  "He wanted revenge",
                  "He forgot them completely",
                ],
                1,
              ),
              "He forgave them and trusted God's plan",
              [
                "Joseph saw God's purpose and welcomed his brothers.",
                "Infer Joseph's character from the letter.",
              ],
              passage(
                "letter",
                [
                  "My dear brothers,",
                  "You meant to harm me, but God meant it for good, to save many lives. Do not be afraid. I will provide for you and our father. Come and live in Egypt where there is food.",
                  "Your brother, Joseph",
                ],
                { title: "Joseph's letter to his brothers" },
              ),
            ),
            bq({
              key: "cre5a-joseph-14",
              difficulty: "standard",
              prompt:
                "Explain what Pharaoh's dream meant and what Joseph advised him to do.",
              answer: text([
                "the dream meant seven years of plenty followed by seven years of famine; joseph advised pharaoh to store grain during the good years to survive the famine",
                "seven years of plenty then famine; store food in the good years",
              ]),
              finalAnswer:
                "Seven years of plenty then famine; store grain during plenty for the famine",
              steps: [
                [
                  "Interpret the dream: plenty then famine.",
                  "The meaning.",
                  "M1",
                ],
                [
                  "Advice: store grain in the good years.",
                  "The advice.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-15",
              "standard",
              "Who was Potiphar in Joseph's story?",
              mcq(
                [
                  "Joseph's brother",
                  "The Egyptian official who bought Joseph as a slave",
                  "The king of Canaan",
                  "A prophet",
                ],
                1,
              ),
              "The Egyptian official who bought Joseph as a slave",
              [
                "Potiphar bought Joseph and put him in charge of his house.",
                "Recall Potiphar's role.",
              ],
            ),
            bq({
              key: "cre5a-joseph-16",
              difficulty: "standard",
              prompt:
                "Describe the journey of Joseph from Canaan to becoming ruler of Egypt.",
              answer: text([
                "joseph was sold by his brothers, taken to egypt as a slave, imprisoned after false accusation, then rose to interpret pharaoh's dream and became ruler",
                "sold into slavery, prison, then ruler after interpreting the dream",
              ]),
              finalAnswer:
                "Sold into slavery, imprisoned, then made ruler after interpreting Pharaoh's dream",
              steps: [
                [
                  "Joseph was sold and taken to Egypt.",
                  "First stage.",
                  "M1",
                ],
                [
                  "He was imprisoned, then rose to rule Egypt.",
                  "Second stage.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-17",
              "standard",
              "What did Joseph say to his brothers about why he was sent to Egypt?",
              mcq(
                [
                  "To become rich",
                  "God sent him there to save lives during the famine",
                  "To escape his brothers",
                  "To become a priest",
                ],
                1,
              ),
              "God sent him there to save lives during the famine",
              [
                "Joseph saw God's purpose in his suffering.",
                "Recall Joseph's explanation.",
              ],
            ),
            bq({
              key: "cre5a-joseph-18",
              difficulty: "standard",
              prompt:
                "Explain why Joseph's story encourages people who are going through hard times.",
              answer: text([
                "joseph faced slavery, prison and betrayal yet god was with him and brought good out of evil; his story shows god can turn pain into purpose for those who trust him",
                "because god was with joseph through prison and slavery and finally blessed him; hard times can lead to god's purpose",
              ]),
              finalAnswer:
                "God was with Joseph through hardship and turned evil into good for those who trust Him",
              steps: [
                [
                  "Joseph suffered slavery, prison and betrayal.",
                  "The hardship.",
                  "M1",
                ],
                [
                  "God was with him and brought good out of it.",
                  "The encouragement.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-19",
              "advanced",
              "Joseph forgave his brothers, but only after testing them. Evaluate whether his testing was wise or unnecessary.",
              mcq(
                [
                  "Testing was wrong — forgiveness should be instant",
                  "Testing showed whether the brothers had changed before trusting them again",
                  "Testing was only about revenge",
                  "Forgiveness should never involve wisdom",
                ],
                1,
              ),
              "Testing showed whether the brothers had changed before trusting them again",
              [
                "Joseph wisely checked their hearts before restoring the relationship.",
                "Evaluate the purpose of the test.",
              ],
            ),
            bq({
              key: "cre5a-joseph-20",
              difficulty: "advanced",
              prompt:
                "Joseph said, 'You meant it for evil, but God meant it for good.' Explain how this statement helps Christians make sense of suffering.",
              answer: text([
                "it shows god can bring good out of evil when people trust him; suffering is not the end of the story — god's purposes can still be fulfilled",
                "god can turn evil into good; trust god even in pain because his plan is bigger",
              ]),
              finalAnswer:
                "God can bring good out of evil; trust Him even in suffering because His plan is bigger",
              steps: [
                [
                  "The brothers meant evil; God meant good.",
                  "Explain the statement.",
                  "M1",
                ],
                [
                  "It teaches trust in God's purposes during suffering.",
                  "Apply it to suffering.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-21",
              "advanced",
              "The brothers' jealousy led to Joseph's suffering, yet it also led to Egypt's salvation. What does this teach about how God works through human failure?",
              mcq(
                [
                  "God never uses bad choices",
                  "God can bring good even from people's wrong choices when they are part of His plan",
                  "Human failure always ruins God's plan",
                  "Only perfect people can be used by God",
                ],
                1,
              ),
              "God can bring good even from people's wrong choices when they are part of His plan",
              [
                "God's plan worked through the brothers' evil act.",
                "Analyse God's sovereignty.",
              ],
            ),
            bq({
              key: "cre5a-joseph-22",
              difficulty: "advanced",
              prompt:
                "Compare the jealousy of Joseph's brothers with the jealousy of Esau toward Jacob. What common lesson do both stories teach?",
              answer: text([
                "both stories show jealousy destroys families and relationships; envy leads to wrong actions like selling a brother or selling a birthright, while contentment and honesty bring peace",
                "jealousy ruins relationships; be content with what god gives you",
              ]),
              finalAnswer:
                "Jealousy destroys relationships; be content with what God gives",
              steps: [
                [
                  "Both brothers acted from jealousy.",
                  "Identify the common cause.",
                  "M1",
                ],
                [
                  "Both families suffered conflict as a result.",
                  "Identify the common consequence.",
                  "M1",
                ],
                [
                  "The lesson: be content and avoid envy.",
                  "State the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-joseph-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "He died in prison",
                  "He interpreted Pharaoh's dream and was made ruler",
                  "He returned to Canaan immediately",
                  "He became a shepherd",
                ],
                1,
              ),
              "He interpreted Pharaoh's dream and was made ruler",
              [
                "Joseph rose from prison to ruler of Egypt.",
                "Recall Joseph's rise.",
              ],
              table(
                ["Stage", "What happened"],
                [
                  ["Slave in Egypt", "Potiphar's household"],
                  ["Prison", "?"],
                  ["Ruler", "Ruled all Egypt"],
                ],
                "Joseph's rise in Egypt",
              ),
            ),
            bq({
              key: "cre5a-joseph-24",
              difficulty: "standard",
              prompt:
                "Give two lessons a Christian child can learn from Joseph's story.",
              answer: text([
                "forgive those who wrong you; trust god even in hard times because he is always with you",
                "be content, forgive and trust god through hardship",
              ]),
              finalAnswer:
                "Forgive those who wrong you and trust God through hardship",
              steps: [
                [
                  "Lesson one: forgive like Joseph forgave.",
                  "First lesson.",
                  "B1",
                ],
                [
                  "Lesson two: trust God even in prison-like hard times.",
                  "Second lesson.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two reasonable lessons from Joseph's story.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "moses-and-gods-law",
      title: "Moses and God's Law",
      description:
        "Learn how God rescued the Israelites through Moses and gave them the Ten Commandments at Mount Sinai.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "moses-and-exodus",
          title: "Moses and the Exodus",
          summary:
            "Tell the story of Moses leading the Israelites out of Egypt, across the Red Sea, to Mount Sinai.",
          lesson: {
            objectives: [
              "Recall how Moses was called by God",
              "Describe the plagues and the crossing of the Red Sea",
              "Explain why the Exodus matters to God's people",
            ],
            explanation: [
              "The Israelites lived as slaves in Egypt for many years. God heard their cries and called Moses — who had been hidden as a baby and raised in Pharaoh's palace — to lead His people out of Egypt.",
              "Moses went to Pharaoh and asked him to let God's people go. Pharaoh refused, so God sent ten plagues on Egypt: water turned to blood, frogs, lice, flies, dead livestock, boils, hail, locusts, darkness and the death of the firstborn. After the last plague, Pharaoh let the Israelites go.",
              "The Israelites hurried out, but Pharaoh changed his mind and chased them with his army. At the Red Sea, God commanded Moses to stretch out his hand. The sea parted and the Israelites crossed on dry ground, while the Egyptian army was destroyed when the sea closed over them.",
              "The Israelites then travelled to Mount Sinai, where God gave them the Ten Commandments. The Exodus became the great act of God's rescue — a picture of how God saves His people from bondage.",
            ],
            keyFacts: [
              {
                title: "Moses",
                statement: "The leader God chose to bring the Israelites out of Egypt.",
              },
              {
                title: "Ten plagues",
                statement: "God's judgments on Egypt that finally freed the Israelites.",
              },
              {
                title: "Red Sea",
                statement: "God parted the sea so the Israelites crossed safely.",
              },
              {
                title: "Mount Sinai",
                statement: "Where God gave Moses the Ten Commandments.",
              },
            ],
            workedExample: {
              problem:
                "What happened at the Red Sea, and what does it show about God?",
              steps: [
                "God parted the Red Sea so the Israelites crossed on dry ground.",
                "The Egyptian army was destroyed when the sea closed.",
              ],
              answer:
                "God saved His people and judged their enemies at the Red Sea",
            },
            commonMistakes: [
              "Thinking Moses led the people because he was a king — God chose and sent him",
              "Thinking the Red Sea crossing was Moses' own power — it was God's miracle",
              "Thinking the plagues were random — each judged a false Egyptian god",
            ],
            realLifeLink:
              "Kenyan Christians remember the Exodus at Passover and Easter services as a picture of salvation — just as God rescued Israel, He rescues believers through Jesus.",
            diagrams: [exodusFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Exodus",
              statement:
                "The great rescue of the Israelites from slavery in Egypt.",
            },
            {
              kind: "principle",
              title: "God hears and saves",
              statement: "God hears His people's cries and rescues them.",
            },
          ],
          questions: [
            q1(
              "cre5a-moses-01",
              "foundation",
              "Study the flow chart. Which of the following completes the step marked ?",
              mcq(
                [
                  "God called Moses to lead the people out of Egypt",
                  "Moses became king of Egypt",
                  "The Israelites built a city",
                  "God sent rain on the fields",
                ],
                0,
              ),
              "God called Moses to lead the people out of Egypt",
              [
                "Moses was called after the Israelites were enslaved.",
                "Recall the first step of the Exodus.",
              ],
              flow(
                "The Exodus",
                [
                  ["Israelites enslaved", "They lived as slaves in Egypt"],
                  ["?", "God's chosen leader"],
                  ["Red Sea crossing", "God parted the sea"],
                ],
              ),
            ),
            q1(
              "cre5a-moses-02",
              "foundation",
              "Where did the Israelites live as slaves?",
              mcq(["Canaan", "Egypt", "Ur", "Babylon"], 1),
              "Egypt",
              [
                "The Israelites were enslaved in Egypt.",
                "Recall the place of slavery.",
              ],
            ),
            q1(
              "cre5a-moses-03",
              "foundation",
              "Who did God choose to lead the Israelites out of Egypt?",
              mcq(["Aaron only", "Moses", "Joshua first", "Pharaoh"], 1),
              "Moses",
              [
                "God called Moses to lead the people.",
                "Recall the leader.",
              ],
            ),
            q1(
              "cre5a-moses-04",
              "foundation",
              "How many plagues did God send on Egypt?",
              mcq(["Three", "Seven", "Ten", "Twelve"], 2),
              "Ten",
              [
                "God sent ten plagues before Pharaoh let the people go.",
                "Recall the number of plagues.",
              ],
            ),
            q1(
              "cre5a-moses-05",
              "foundation",
              "What was the last plague God sent on Egypt?",
              mcq(
                [
                  "Water turned to blood",
                  "Locusts ate the crops",
                  "The death of the firstborn",
                  "Darkness covered the land",
                ],
                2,
              ),
              "The death of the firstborn",
              [
                "The final plague struck the firstborn of Egypt.",
                "Recall the last plague.",
              ],
            ),
            q1(
              "cre5a-moses-06",
              "foundation",
              "What body of water did God part for the Israelites?",
              mcq(["The Nile", "The Red Sea", "The Jordan", "The Dead Sea"], 1),
              "The Red Sea",
              [
                "God parted the Red Sea for the crossing.",
                "Recall the miracle at the sea.",
              ],
            ),
            bq({
              key: "cre5a-moses-07",
              difficulty: "foundation",
              prompt: "State two things that happened at the Red Sea.",
              answer: text([
                "god parted the red sea so the israelites crossed on dry ground; the egyptian army was destroyed when the sea closed over them",
                "the sea parted and israelites crossed; the egyptians chasing them were destroyed",
              ]),
              finalAnswer:
                "The sea parted for the Israelites to cross, and the Egyptian army was destroyed",
              steps: [
                [
                  "God parted the sea for the Israelites.",
                  "First event.",
                  "B1",
                ],
                [
                  "The pursuing Egyptian army was destroyed.",
                  "Second event.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-08",
              "foundation",
              "Where did God give the Ten Commandments to Moses?",
              mcq(["On Mount Everest", "On Mount Sinai", "In the temple", "By the Nile"], 1),
              "On Mount Sinai",
              [
                "God gave the commandments at Mount Sinai.",
                "Recall the location.",
              ],
            ),
            q1(
              "cre5a-moses-09",
              "foundation",
              "Why did God send the plagues on Egypt?",
              mcq(
                [
                  "To punish random people",
                  "To show His power and force Pharaoh to free His people",
                  "To make Egypt rich",
                  "To test Moses only",
                ],
                1,
              ),
              "To show His power and force Pharaoh to free His people",
              [
                "The plagues displayed God's power and broke Pharaoh's resistance.",
                "Recall the purpose of the plagues.",
              ],
            ),
            q1(
              "cre5a-moses-10",
              "foundation",
              "What did Pharaoh do after the Israelites left Egypt?",
              mcq(
                [
                  "He welcomed them",
                  "He changed his mind and chased them with his army",
                  "He forgot about them",
                  "He joined them",
                ],
                1,
              ),
              "He changed his mind and chased them with his army",
              [
                "Pharaoh pursued the Israelites with his army.",
                "Recall Pharaoh's response.",
              ],
            ),
            bq({
              key: "cre5a-moses-11",
              difficulty: "standard",
              prompt:
                "Explain why the Israelites left Egypt in a hurry.",
              answer: text([
                "after the tenth plague killed the firstborn, pharaoh finally let the people go; the Israelites left quickly because they did not want to wait and god had told them to be ready to leave",
                "the last plague convinced pharaoh to let them go and they left quickly",
              ]),
              finalAnswer:
                "The tenth plague made Pharaoh release them, and they left quickly",
              steps: [
                [
                  "The tenth plague struck the firstborn.",
                  "The final plague.",
                  "M1",
                ],
                [
                  "Pharaoh released them and they hurried out.",
                  "The result.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5a-moses-12",
              difficulty: "standard",
              prompt:
                "Describe what happened when the Egyptian army chased the Israelites at the Red Sea.",
              answer: text([
                "the israelites reached the sea with no way forward; god parted the water at moses' command, they crossed on dry ground, then the sea closed over the pursuing egyptian army",
                "god parted the sea, israelites crossed safely, and the egyptian army was destroyed",
              ]),
              finalAnswer:
                "God parted the sea; the Israelites crossed and the Egyptian army was destroyed",
              steps: [
                [
                  "The Israelites were trapped between the sea and the army.",
                  "The danger.",
                  "M1",
                ],
                [
                  "God parted the sea; Israelites crossed; Egyptians were destroyed.",
                  "The rescue.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-13",
              "standard",
              "Read the passage. What does Moses' hesitation to go to Pharaoh teach about doing God's work?",
              mcq(
                [
                  "Only confident people can serve God",
                  "God calls ordinary people and provides help when we feel inadequate",
                  "God never asks difficult tasks",
                  "Speaking skills matter more than obedience",
                ],
                1,
              ),
              "God calls ordinary people and provides help when we feel inadequate",
              [
                "Moses felt inadequate, yet God sent Aaron to help and was with him.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "God called Moses from tending sheep to confront the most powerful king on earth. Moses said he was not a good speaker and asked God to send someone else. But God promised to be with him and gave Aaron his brother to help. Moses went — and God worked through him.",
                ],
                { title: "Moses and the burning bush" },
              ),
            ),
            bq({
              key: "cre5a-moses-14",
              difficulty: "standard",
              prompt:
                "Name two miracles God performed during the Exodus.",
              answer: text([
                "the ten plagues on egypt; parting the red sea for the israelites to cross",
                "plagues on egypt and the red sea crossing",
                "parting the red sea and giving the ten commandments",
              ]),
              finalAnswer:
                "The ten plagues on Egypt and the parting of the Red Sea",
              steps: [
                [
                  "God sent ten plagues on Egypt.",
                  "First miracle.",
                  "B1",
                ],
                [
                  "God parted the Red Sea.",
                  "Second miracle.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-15",
              "standard",
              "Who was Aaron in the story of the Exodus?",
              mcq(
                [
                  "Moses' brother who spoke for him",
                  "The king of Egypt",
                  "A slave who led the people",
                  "A prophet who stayed in Canaan",
                ],
                0,
              ),
              "Moses' brother who spoke for him",
              [
                "Aaron was Moses' brother and spokesman.",
                "Recall Aaron's role.",
              ],
            ),
            bq({
              key: "cre5a-moses-16",
              difficulty: "standard",
              prompt:
                "Explain what the Exodus teaches about God as Saviour.",
              answer: text([
                "the exodus shows god hears his people's cries and rescues them from bondage; just as he saved israel from egypt, he saves believers from sin through jesus",
                "god saves his people from slavery; the exodus points forward to salvation through jesus christ",
              ]),
              finalAnswer:
                "God rescues His people from bondage — a picture of salvation through Jesus",
              steps: [
                [
                  "God heard the Israelites' cries and rescued them.",
                  "The Exodus lesson.",
                  "M1",
                ],
                [
                  "It points forward to salvation in Christ.",
                  "The Christian meaning.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-17",
              "standard",
              "What happened to the Egyptian army after the Israelites crossed the sea?",
              mcq(
                [
                  "They returned home peacefully",
                  "They were destroyed when the sea closed over them",
                  "They joined the Israelites",
                  "They built a new city",
                ],
                1,
              ),
              "They were destroyed when the sea closed over them",
              [
                "The sea closed on the pursuing army.",
                "Recall the fate of the army.",
              ],
            ),
            bq({
              key: "cre5a-moses-18",
              difficulty: "standard",
              prompt:
                "Describe the journey the Israelites took after leaving Egypt.",
              answer: text([
                "they left egypt, crossed the red sea, travelled through the wilderness and reached mount sinai where god gave them the ten commandments",
                "egypt, red sea crossing, wilderness, then mount sinai",
              ]),
              finalAnswer:
                "Egypt → Red Sea → wilderness → Mount Sinai",
              steps: [
                [
                  "They left Egypt and crossed the Red Sea.",
                  "First part.",
                  "M1",
                ],
                [
                  "They travelled through the wilderness to Mount Sinai.",
                  "Second part.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-19",
              "advanced",
              "The plagues judged Egypt's false gods one by one. Evaluate what this shows about God's power.",
              mcq(
                [
                  "The plagues were random disasters",
                  "God's power is supreme — He defeated every object of Egyptian worship",
                  "The plagues only affected animals",
                  "Pharaoh's gods were stronger than God",
                ],
                1,
              ),
              "God's power is supreme — He defeated every object of Egyptian worship",
              [
                "Each plague struck a domain of Egyptian idolatry.",
                "Analyse the plagues' significance.",
              ],
            ),
            bq({
              key: "cre5a-moses-20",
              difficulty: "advanced",
              prompt:
                "Moses was raised in Pharaoh's palace yet chose to identify with his suffering people. Explain what this teaches about choosing loyalty to God's people over comfort.",
              answer: text([
                "moses gave up royal comfort to stand with god's people; christian children should choose to stand with god's people and do what is right even when it costs them",
                "choose loyalty to god's people and truth over personal comfort and privilege",
              ]),
              finalAnswer:
                "Choose loyalty to God's people and truth over comfort and privilege",
              steps: [
                [
                  "Moses left palace comfort to join the Israelites.",
                  "The choice Moses made.",
                  "M1",
                ],
                [
                  "We should similarly choose God's people over convenience.",
                  "Apply the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-21",
              "advanced",
              "Some say the Red Sea crossing was just a story. Using what Christians believe about God's miracles, explain why this event is important.",
              mcq(
                [
                  "It is only a children's story",
                  "It shows God saves His people in impossible situations, pointing to salvation in Christ",
                  "It proves the sea is shallow",
                  "It has no meaning for today",
                ],
                1,
              ),
              "It shows God saves His people in impossible situations, pointing to salvation in Christ",
              [
                "The crossing is a picture of God's saving power.",
                "Explain the event's significance.",
              ],
            ),
            bq({
              key: "cre5a-moses-22",
              difficulty: "advanced",
              prompt:
                "Compare Pharaoh's response to God's command with Moses' response to God's call. What do both teach about responding to God?",
              answer: text([
                "pharaoh resisted and hardened his heart while moses obeyed despite fear; obedience brings blessing while resistance brings judgment",
                "obeying god brings blessing; resisting him brings consequences",
              ]),
              finalAnswer:
                "Obeying God brings blessing; resisting Him brings consequences",
              steps: [
                [
                  "Pharaoh resisted God's command to free the people.",
                  "Pharaoh's response.",
                  "M1",
                ],
                [
                  "Moses obeyed God's call despite his fear.",
                  "Moses' response.",
                  "M1",
                ],
                [
                  "Obedience brings blessing; resistance brings judgment.",
                  "The lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-moses-23",
              "standard",
              "Study the flow chart. Which of the following completes the step marked ?",
              mcq(
                [
                  "God sent the ten plagues on Egypt",
                  "The Israelites crossed the Nile",
                  "Moses became Pharaoh",
                  "The sea swallowed the Israelites",
                ],
                0,
              ),
              "God sent the ten plagues on Egypt",
              [
                "The plagues came after Moses asked Pharaoh to let the people go.",
                "Recall the step before the Red Sea.",
              ],
              flow(
                "The Exodus",
                [
                  ["Moses called", "God chose him to lead"],
                  ["?", "Judgments on Egypt"],
                  ["Red Sea crossing", "God parted the sea"],
                ],
              ),
            ),
            bq({
              key: "cre5a-moses-24",
              difficulty: "standard",
              prompt:
                "Give two lessons a Christian child can learn from the story of Moses and the Exodus.",
              answer: text([
                "trust god to save us in impossible situations; be willing to obey god even when we feel inadequate",
                "god hears our cries and saves us; obey him even when afraid",
              ]),
              finalAnswer:
                "Trust God to save us and obey Him even when we feel inadequate",
              steps: [
                [
                  "Lesson one: trust God in impossible situations.",
                  "First lesson.",
                  "B1",
                ],
                [
                  "Lesson two: obey God even when afraid or inadequate.",
                  "Second lesson.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two reasonable lessons from the Exodus story.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "ten-commandments",
          title: "The Ten Commandments",
          summary:
            "Learn the Ten Commandments God gave through Moses at Mount Sinai and how they guide Christian living.",
          lesson: {
            objectives: [
              "Recall that God gave the Ten Commandments at Mount Sinai",
              "Name the main groups of commandments",
              "Explain how the commandments guide daily Christian life",
            ],
            explanation: [
              "After the Exodus, the Israelites reached Mount Sinai. There God called Moses up the mountain and gave him the Ten Commandments — the basic rules for living as God's people. They are written in the books of Exodus and Deuteronomy.",
              "The first four commandments teach us how to love God: worship only Him, do not use His name carelessly, keep the Sabbath day holy and do not worship idols. The last six teach us how to love people: honour your parents, do not kill, commit adultery, steal, lie or covet what belongs to others.",
              "The commandments are not just a list of rules — they show God's character and His design for human relationships. Jesus later summarised them as loving God with all our heart and loving our neighbour as ourselves.",
              "For Christians, the commandments remain a guide. They teach honesty, respect for life and property, purity and honouring family. Breaking them hurts God and others; keeping them brings blessing and peace.",
            ],
            keyFacts: [
              {
                title: "Mount Sinai",
                statement: "Where God gave the Ten Commandments to Moses.",
              },
              {
                title: "First four",
                statement: "Commandments about loving and worshipping God.",
              },
              {
                title: "Last six",
                statement: "Commandments about loving and respecting people.",
              },
              {
                title: "Jesus' summary",
                statement: "Love God with all your heart and love your neighbour as yourself.",
              },
            ],
            workedExample: {
              problem:
                "Into which two groups are the Ten Commandments divided?",
              steps: [
                "The first four are about loving God.",
                "The last six are about loving people.",
              ],
              answer:
                "First four: love God; last six: love people",
            },
            commonMistakes: [
              "Thinking the commandments only applied to the Israelites — they still guide Christians",
              "Thinking all commandments are about church — many guide daily life",
              "Thinking keeping commandments earns salvation — salvation is by grace through faith",
            ],
            realLifeLink:
              "Many Kenyan churches teach the Ten Commandments to children in Sunday school and confirmation classes as the foundation of Christian morality.",
            diagrams: [commandTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Ten Commandments",
              statement:
                "The ten rules God gave Moses showing how to love God and love people.",
            },
            {
              kind: "principle",
              title: "Love fulfilled",
              statement:
                "The commandments are summed up in loving God and loving neighbour.",
            },
          ],
          questions: [
            q1(
              "cre5a-commandments-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Worship only God and keep the Sabbath",
                  "Share food with neighbours",
                  "Study hard for exams",
                  "Plant trees",
                ],
                0,
              ),
              "Worship only God and keep the Sabbath",
              [
                "The first four commandments are about loving God.",
                "Recall the first group.",
              ],
              table(
                ["Group", "Commandments about"],
                [
                  ["First four", "?"],
                  ["Last six", "Loving and respecting people"],
                ],
                "The Ten Commandments",
              ),
            ),
            q1(
              "cre5a-commandments-02",
              "foundation",
              "Where did God give the Ten Commandments to Moses?",
              mcq(["Mount Sinai", "Mount Kenya", "Mount Zion", "Mount Olivet"], 0),
              "Mount Sinai",
              [
                "The commandments were given at Mount Sinai.",
                "Recall the location.",
              ],
            ),
            q1(
              "cre5a-commandments-03",
              "foundation",
              "How many commandments did God give Moses?",
              mcq(["Seven", "Ten", "Twelve", "Forty"], 1),
              "Ten",
              [
                "God gave ten commandments.",
                "Recall the number.",
              ],
            ),
            q1(
              "cre5a-commandments-04",
              "foundation",
              "Which commandments teach us to love and respect people?",
              mcq(
                ["The first four", "The last six", "Only the first one", "Only the last one"],
                1,
              ),
              "The last six",
              [
                "The last six commandments are about people.",
                "Recall the second group.",
              ],
            ),
            q1(
              "cre5a-commandments-05",
              "foundation",
              "Which commandment tells us to honour our parents?",
              mcq(
                ["The first", "The fifth", "The tenth", "The seventh"],
                1,
              ),
              "The fifth",
              [
                "Honour your father and mother is the fifth commandment.",
                "Recall the commandment number.",
              ],
            ),
            q1(
              "cre5a-commandments-06",
              "foundation",
              "What does the commandment 'You shall not steal' teach us?",
              mcq(
                [
                  "It is okay to borrow without asking",
                  "We must respect other people's property",
                  "We can take things if we need them",
                  "Stealing is only wrong in church",
                ],
                1,
              ),
              "We must respect other people's property",
              [
                "The commandment protects others' property.",
                "Recall the meaning of the commandment.",
              ],
            ),
            bq({
              key: "cre5a-commandments-07",
              difficulty: "foundation",
              prompt:
                "State two commandments that teach us to love God.",
              answer: text([
                "worship only god; do not use god's name carelessly; keep the sabbath day holy; do not worship idols",
                "worship only god and keep the sabbath holy",
              ]),
              finalAnswer:
                "Worship only God and keep the Sabbath day holy (any two of the first four)",
              steps: [
                [
                  "Worship only God.",
                  "First example.",
                  "B1",
                ],
                [
                  "Keep the Sabbath holy / do not worship idols / do not misuse God's name.",
                  "Second example.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-08",
              "foundation",
              "Which commandment tells us not to tell lies?",
              mcq(
                ["The third", "The sixth", "The ninth", "The fourth"],
                2,
              ),
              "The ninth",
              [
                "'You shall not bear false witness' is the ninth commandment.",
                "Recall the commandment number.",
              ],
            ),
            q1(
              "cre5a-commandments-09",
              "foundation",
              "What does 'You shall not covet' mean?",
              mcq(
                [
                  "Do not eat too much",
                  "Do not desire what belongs to others",
                  "Do not forget your homework",
                  "Do not walk on the grass",
                ],
                1,
              ),
              "Do not desire what belongs to others",
              [
                "Coveting means wanting what is not yours.",
                "Recall the meaning of covet.",
              ],
            ),
            q1(
              "cre5a-commandments-10",
              "foundation",
              "How did Jesus summarise the Ten Commandments?",
              mcq(
                [
                  "Work hard and save money",
                  "Love God with all your heart and love your neighbour as yourself",
                  "Go to church every day",
                  "Never make mistakes",
                ],
                1,
              ),
              "Love God with all your heart and love your neighbour as yourself",
              [
                "Jesus summed them as love for God and neighbour.",
                "Recall Jesus' summary.",
              ],
            ),
            bq({
              key: "cre5a-commandments-11",
              difficulty: "standard",
              prompt:
                "Explain why the Ten Commandments are divided into two groups.",
              answer: text([
                "the first four are about loving and worshipping god, and the last six are about loving and respecting people; together they show that love for god leads to love for people",
                "first four: love god; last six: love people — together they teach complete love",
              ]),
              finalAnswer:
                "The first four teach love for God and the last six teach love for people",
              steps: [
                [
                  "The first four are about worshipping God.",
                  "First group.",
                  "M1",
                ],
                [
                  "The last six are about respecting people.",
                  "Second group.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5a-commandments-12",
              difficulty: "standard",
              prompt:
                "Describe two ways the Ten Commandments guide a student's daily life at school.",
              answer: text([
                "honesty — do not lie or cheat; respect — honour teachers and do not steal or damage others' property; kindness — do not hurt others",
                "be honest, respect teachers and property, and do not harm others",
              ]),
              finalAnswer:
                "They guide honesty, respect for teachers and property, and kindness",
              steps: [
                [
                  "Honesty: do not lie, cheat or steal.",
                  "Example one.",
                  "M1",
                ],
                [
                  "Respect: honour parents and teachers, care for others' property.",
                  "Example two.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-13",
              "standard",
              "Read the notice. Which commandment does it remind people about?",
              mcq(
                [
                  "Do not steal",
                  "Do not bear false witness / be honest",
                  "Keep the Sabbath",
                  "Do not covet",
                ],
                1,
              ),
              "Do not bear false witness / be honest",
              [
                "The notice stresses telling the truth about leaving on time.",
                "Match the notice to a commandment.",
              ],
              passage(
                "notice",
                [
                  "NOTICE TO ALL PARENTS AND LEARNERS",
                  "School closes at 4:00 p.m. every weekday. Learners must leave school grounds before the gate is locked. Please ensure all belongings are collected on time.",
                  "Headteacher, Greenhill Primary School",
                ],
                { title: "School notice" },
              ),
            ),
            bq({
              key: "cre5a-commandments-14",
              difficulty: "standard",
              prompt:
                "Explain the difference between the commandments about God and those about people, with one example of each.",
              answer: text([
                "commandments about god: worship only god, keep the sabbath; commandments about people: honour parents, do not steal, do not lie",
                "god: worship only him; people: honour parents and do not steal",
              ]),
              finalAnswer:
                "God: worship only Him; people: honour parents, do not steal or lie",
              steps: [
                [
                  "About God: worship only Him / keep Sabbath.",
                  "Example of first group.",
                  "M1",
                ],
                [
                  "About people: honour parents / do not steal / do not lie.",
                  "Example of second group.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-15",
              "standard",
              "Why is it important to honour your parents according to the commandments?",
              mcq(
                [
                  "Because parents own you",
                  "Because it is God's command and it brings blessing and order to the family",
                  "Because it makes you rich",
                  "It is not important at all",
                ],
                1,
              ),
              "Because it is God's command and it brings blessing and order to the family",
              [
                "Honouring parents is a commandment that blesses families.",
                "Recall the importance of the fifth commandment.",
              ],
            ),
            bq({
              key: "cre5a-commandments-16",
              difficulty: "standard",
              prompt:
                "A classmate says, 'The Ten Commandments only mattered for the Israelites, not for me.' Explain why this is wrong.",
              answer: text([
                "the commandments reveal god's moral law which still guides christians today; jesus reaffirmed them and paul taught that love fulfils them; they guide how we love god and people",
                "they still guide christians because they teach love for god and people; jesus affirmed them",
              ]),
              finalAnswer:
                "The commandments still guide Christians because they teach love for God and people",
              steps: [
                [
                  "The commandments reveal God's moral law.",
                  "Their lasting value.",
                  "M1",
                ],
                [
                  "Jesus and the apostles reaffirmed them as guides for believers.",
                  "Christian relevance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-17",
              "standard",
              "Which commandment says 'Remember the Sabbath day and keep it holy'?",
              mcq(["The first", "The second", "The third", "The fourth"], 3),
              "The fourth",
              [
                "The fourth commandment is about the Sabbath.",
                "Recall the commandment number.",
              ],
            ),
            bq({
              key: "cre5a-commandments-18",
              difficulty: "standard",
              prompt:
                "Explain why 'You shall not covet' is often called the hardest commandment to keep.",
              answer: text([
                "coveting is a desire in the heart, not just an outward act; it is hard because it attacks our attitudes and requires contentment rather than just avoiding actions",
                "because it is about the heart's desires, not just actions; we must learn contentment",
              ]),
              finalAnswer:
                "Because it deals with inner desires and requires contentment, not just outward actions",
              steps: [
                [
                  "Coveting is a heart attitude, not just an action.",
                  "Why it is inward.",
                  "M1",
                ],
                [
                  "It requires contentment with what we have.",
                  "Why it is hard.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-19",
              "advanced",
              "Some people think keeping the commandments saves them. Evaluate this view in light of what Christians believe about salvation.",
              mcq(
                [
                  "This is correct — good works save us",
                  "The commandments guide life but salvation comes through faith in Jesus Christ, not by earning it",
                  "The commandments are only for the old covenant",
                  "Salvation is impossible",
                ],
                1,
              ),
              "The commandments guide life but salvation comes through faith in Jesus Christ, not by earning it",
              [
                "The law shows what is right but cannot save; grace through faith saves.",
                "Evaluate the view theologically.",
              ],
            ),
            bq({
              key: "cre5a-commandments-20",
              difficulty: "advanced",
              prompt:
                "Jesus said the greatest commandment is to love God and the second is to love your neighbour. Show how this fulfils the Ten Commandments.",
              answer: text([
                "loving god fully leads us to worship only him, honour his name, keep the sabbath and reject idols; loving neighbour leads us to honour parents, protect life, be faithful, not steal, not lie and not covet",
                "love for god fulfils the first four; love for neighbour fulfils the last six",
              ]),
              finalAnswer:
                "Love for God fulfils the first four commandments; love for neighbour fulfils the last six",
              steps: [
                [
                  "Loving God fully fulfils the first four.",
                  "First link.",
                  "M1",
                ],
                [
                  "Loving neighbour fulfils the last six.",
                  "Second link.",
                  "M1",
                ],
                [
                  "The two great commandments summarise all ten.",
                  "Conclusion.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-21",
              "advanced",
              "A student argues, 'If I keep all the commandments perfectly, I will go to heaven.' Why is this reasoning flawed for a Christian?",
              mcq(
                [
                  "It is correct — heaven is earned",
                  "No one can keep the commandments perfectly; salvation is by God's grace through faith in Jesus",
                  "The commandments do not matter",
                  "Heaven is only for priests",
                ],
                1,
              ),
              "No one can keep the commandments perfectly; salvation is by God's grace through faith in Jesus",
              [
                "The law shows our need for a Saviour; grace saves.",
                "Analyse the flaw in the reasoning.",
              ],
            ),
            bq({
              key: "cre5a-commandments-22",
              difficulty: "advanced",
              prompt:
                "Compare the Ten Commandments with Jesus' teaching to love your enemies. How do both work together in Christian life?",
              answer: text([
                "the commandments set boundaries for right conduct while jesus' teaching goes deeper into heart attitudes; together they call christians to outward obedience and inward love",
                "commandments guide actions; jesus' teaching guides attitudes — both call for love",
              ]),
              finalAnswer:
                "Commandments guide outward conduct; Jesus' teaching guides inward attitudes — both call for love",
              steps: [
                [
                  "The commandments set boundaries for actions.",
                  "The law's role.",
                  "M1",
                ],
                [
                  "Jesus' teaching transforms inner attitudes.",
                  "Jesus' role.",
                  "M1",
                ],
                [
                  "Together they call for love in deed and heart.",
                  "Conclusion.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5a-commandments-23",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Honour parents and do not steal",
                  "Worship idols",
                  "Use God's name carelessly",
                  "Forget the Sabbath",
                ],
                0,
              ),
              "Honour parents and do not steal",
              [
                "The last six commandments are about people.",
                "Recall the second group.",
              ],
              table(
                ["Commandment group", "Examples"],
                [
                  ["First four", "Worship only God; keep Sabbath"],
                  ["Last six", "?"],
                ],
                "The Ten Commandments",
              ),
            ),
            bq({
              key: "cre5a-commandments-24",
              difficulty: "standard",
              prompt:
                "Give two ways the Ten Commandments help a Christian child make good choices.",
              answer: text([
                "they teach honesty so we do not lie or steal; they teach respect for god, parents and others' property",
                "they guide honesty and respect in daily choices",
              ]),
              finalAnswer:
                "They guide honesty and respect in daily choices",
              steps: [
                [
                  "They teach honesty — do not lie or steal.",
                  "First way.",
                  "B1",
                ],
                [
                  "They teach respect for God, parents and others.",
                  "Second way.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two reasonable applications of the commandments.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
