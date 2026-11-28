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

/* KICD Grade 6 Christian Religious Education — expansion strand B.
 * Covers NEW topics not in the base strand or expand_a: the Old
 * Testament story of creation, the fall and the patriarchs; Moses,
 * the Exodus and the Ten Commandments; the parables of Jesus; the
 * Sermon on the Mount and the Lord's Prayer; and prayer and worship.
 * Question keys are prefixed "cre6b-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const daysTable = table(
  ["Day", "What God created"],
  [
    ["1", "Light, then day and night"],
    ["2", "The sky (firmament) and water above and below"],
    ["3", "Land, seas and vegetation"],
    ["4", "Sun, moon and stars"],
  ],
  "The first days of creation",
);

const parablesTable = table(
  ["Parable", "Main lesson"],
  [
    ["The Sower", "People respond differently to God's word"],
    ["The Lost Sheep", "God rejoices when a sinner repents"],
    ["The Prodigal Son", "God forgives those who return to Him"],
    ["The Good Samaritan", "We must love our neighbour and help the needy"],
  ],
  "Parables of Jesus and their lessons",
);

const prayerTable = table(
  ["Type of prayer", "What it is"],
  [
    ["Adoration", "Praising God for who He is"],
    ["Confession", "Admitting our sins and asking forgiveness"],
    ["Thanksgiving", "Giving thanks for God's gifts and blessings"],
    ["Supplication", "Asking God for what we need"],
  ],
  "Types of prayer",
);

const beatitudesFlow = flow(
  "The Beatitudes",
  [
    ["Poor in spirit", "Blessed — theirs is the kingdom of heaven"],
    ["Those who mourn", "Blessed — they will be comforted"],
    ["The meek", "Blessed — they will inherit the earth"],
    ["Those who hunger for righteousness", "Blessed — they will be filled"],
    ["The merciful", "Blessed — they will be shown mercy"],
    ["The pure in heart", "Blessed — they will see God"],
  ],
  { caption: "Some of the Beatitudes from the Sermon on the Mount" },
);

/* ------------------------------------------------------------------ */
/* Strand: God's Story and Christian Living                            */
/* ------------------------------------------------------------------ */

export const cre6ExpandB: StrandSeed = {
  slug: "god-story-and-christian-living",
  title: "God's Story and Christian Living",
  subStrands: [
    {
      slug: "old-testament-story",
      title: "The Old Testament Story",
      description:
        "Learn the story of creation, the fall, the patriarchs, Moses and the covenant at Sinai.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "creation-fall-patriarchs",
          title: "Creation, the Fall and the Patriarchs",
          summary:
            "Describe how God created the world, what happened when sin entered, and the stories of Noah and Abraham.",
          lesson: {
            objectives: [
              "Describe the days of creation as told in Genesis 1",
              "Explain what the Fall of humanity means",
              "Summarise the stories of Cain and Abel and of Noah",
              "Explain God's covenant with Abraham",
            ],
            explanation: [
              "The Bible begins with God creating the heavens and the earth. In Genesis 1, God created the world in six days — light, sky, land and vegetation, the sun and moon, sea creatures and birds, animals and finally human beings — and rested on the seventh day. God made humans in His own image, male and female, and placed them in the Garden of Eden to care for it.",
              "God gave Adam and Eve freedom to choose, but the serpent tempted them to disobey God by eating the forbidden fruit. This was the Fall: sin entered the world and broke the perfect relationship between God and humanity. Because of sin, death and suffering came into the world. Adam and Eve were driven out of Eden, but God promised that one day a Saviour would come to crush the serpent.",
              "Their sons Cain and Abel offered sacrifices to God. God accepted Abel's offering but rejected Cain's because Cain's heart was not right. In anger, Cain killed his brother Abel — the first murder. God then punished Cain, and Cain went to live away from his family.",
              "Because sin spread, God decided to send a flood to judge the world, but He saved Noah and his family because Noah was righteous. God told Noah to build an ark, and after the flood God made a covenant with Noah, promising never again to destroy the earth with a flood. God also set the rainbow as a sign of this covenant.",
              "God then called Abraham to leave his home and go to a land God would show him, promising to make him a great nation and bless all peoples through him. Abraham believed God and was counted righteous because of his faith. God tested Abraham by asking him to offer his son Isaac, but stopped him and provided a ram instead. Abraham's descendants became the nation of Israel.",
            ],
            keyFacts: [
              {
                title: "Creation",
                statement:
                  "God created the world in six days and rested on the seventh; humans were made in God's image.",
              },
              {
                title: "The Fall",
                statement:
                  "Adam and Eve disobeyed God in Eden; sin entered the world and broke the relationship with God.",
              },
              {
                title: "Noah's covenant",
                statement:
                  "God saved Noah from the flood and promised never again to destroy the earth with water; the rainbow is its sign.",
              },
              {
                title: "Abraham",
                statement:
                  "God called Abraham, promised to bless all nations through him, and tested his faith with Isaac.",
              },
            ],
            workedExample: {
              problem:
                "Explain what the Fall means and why it matters for all people.",
              steps: [
                "Adam and Eve chose to disobey God in the Garden of Eden.",
                "Their sin entered the world, bringing death and separation from God for all humanity.",
              ],
              answer:
                "The Fall is humanity's disobedience to God, which brought sin, death and separation from God into the world",
            },
            commonMistakes: [
              "Thinking God made humans because He was lonely — He created them to care for creation",
              "Thinking Cain was punished for bringing an animal instead of grain — God rejected his heart, not the gift type",
              "Thinking the rainbow is only decoration — it is the sign of God's covenant promise",
            ],
            realLifeLink:
              "Kenyan Christians often display a 'Genesis' cross or rainbow artwork as a reminder of God's covenant promises. Many churches teach children the story of creation and Noah as part of Sunday school.",
            diagrams: [daysTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Creation",
              statement:
                "God's act of making the heavens, the earth and all living things, as recorded in Genesis 1.",
            },
            {
              kind: "principle",
              title: "The Fall",
              statement:
                "Humanity's disobedience to God in Eden, which brought sin and death into the world.",
            },
            {
              kind: "principle",
              title: "Covenant",
              statement:
                "A solemn promise from God to His people — first with Noah and then with Abraham.",
            },
          ],
          questions: [
            q1(
              "cre6b-patriarchs-01",
              "foundation",
              "According to Genesis 1, in how many days did God create the world?",
              mcq(["Three days", "Five days", "Six days", "Ten days"], 2),
              "Six days",
              [
                "Genesis 1 says God created the world in six days and rested on the seventh.",
                "Recall the days of creation.",
              ],
            ),
            q1(
              "cre6b-patriarchs-02",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Land, seas and vegetation",
                  "The sun and the moon",
                  "Sea creatures and birds",
                  "Human beings",
                ],
                0,
              ),
              "Land, seas and vegetation",
              [
                "On day three God separated land from water and made plants grow.",
                "Recall the order of creation.",
              ],
              table(
                ["Day", "What God created"],
                [
                  ["1", "Light, then day and night"],
                  ["2", "The sky and water above and below"],
                  ["3", "?"],
                  ["4", "Sun, moon and stars"],
                ],
                "The first days of creation",
              ),
            ),
            q1(
              "cre6b-patriarchs-04",
              "foundation",
              "Where did God place Adam and Eve at the beginning?",
              mcq(
                ["In a city called Babylon", "In the Garden of Eden", "On Mount Sinai", "By the River Jordan"],
                1,
              ),
              "In the Garden of Eden",
              [
                "God placed Adam and Eve in the Garden of Eden to care for it.",
                "Recall the first home of humanity.",
              ],
            ),
            q1(
              "cre6b-patriarchs-05",
              "foundation",
              "What did Adam and Eve do that caused the Fall?",
              mcq(
                ["They built a tower to reach heaven", "They disobeyed God by eating the forbidden fruit", "They refused to name the animals", "They left the garden without telling God"],
                1,
              ),
              "They disobeyed God by eating the forbidden fruit",
              [
                "The Fall happened when Adam and Eve ate the fruit God had forbidden.",
                "Recall the cause of the Fall.",
              ],
            ),
            q1(
              "cre6b-patriarchs-06",
              "foundation",
              "Who tempted Adam and Eve to disobey God?",
              mcq(["A lion", "The serpent", "A talking donkey", "An angel"], 1),
              "The serpent",
              [
                "The serpent (the devil) tempted Eve to eat the forbidden fruit.",
                "Recall who tempted them.",
              ],
            ),
            q1(
              "cre6b-patriarchs-08",
              "foundation",
              "Why was Cain's offering to God rejected?",
              mcq(
                [
                  "Because it was fruit instead of grain",
                  "Because his heart was not right — he did not bring his best and was jealous",
                  "Because God only accepts gold",
                  "Because Abel had already given his offering first",
                ],
                1,
              ),
              "Because his heart was not right — he did not bring his best and was jealous",
              [
                "God saw Cain's heart and attitude, not just the gift.",
                "Recall why the offering was rejected.",
              ],
            ),
            bq({
              key: "cre6b-patriarchs-09",
              difficulty: "foundation",
              prompt: "State two consequences of the Fall for the world.",
              answer: text([
                "sin entered the world; death and suffering came; humanity was separated from god; adam and eve were driven from eden",
                "death and suffering entered the world; humans became separated from god",
              ]),
              finalAnswer:
                "Sin entered the world, bringing death, suffering and separation from God",
              steps: [
                [
                  "Sin entered the world through Adam and Eve's disobedience.",
                  "First consequence.",
                  "B1",
                ],
                [
                  "Death, suffering and separation from God followed.",
                  "Second consequence.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-patriarchs-10",
              "foundation",
              "Who did God tell to build an ark because He would send a flood?",
              mcq(["Abraham", "Noah", "Moses", "David"], 1),
              "Noah",
              [
                "God told Noah to build an ark to save his family from the flood.",
                "Recall who built the ark.",
              ],
            ),
            bq({
              key: "cre6b-patriarchs-12",
              difficulty: "standard",
              prompt:
                "Explain what a covenant is and name two covenants God made in the Old Testament.",
              answer: text([
                "a covenant is a solemn promise from god to his people; the covenant with noah promised never to destroy the earth with flood, and the covenant with abraham promised to bless all nations through him",
                "a solemn promise; god's covenant with noah (no more flood) and with abraham (bless all nations)",
              ]),
              finalAnswer:
                "A covenant is God's solemn promise to His people — with Noah (no more flood) and Abraham (bless all nations)",
              steps: [
                [
                  "A covenant is a solemn promise from God to His people.",
                  "Definition.",
                  "M1",
                ],
                [
                  "Name two: the covenant with Noah and the covenant with Abraham.",
                  "Examples.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-patriarchs-13",
              "standard",
              "Why was Abraham considered righteous?",
              mcq(
                [
                  "Because he built a large house",
                  "Because he believed God and obeyed Him",
                  "Because he was very rich",
                  "Because he never sinned",
                ],
                1,
              ),
              "Because he believed God and obeyed Him",
              [
                "Genesis says Abraham believed God, and it was counted to him as righteousness.",
                "Recall Abraham's faith.",
              ],
            ),
            q1(
              "cre6b-patriarchs-14",
              "standard",
              "What promise did God make to Abraham about his descendants?",
              mcq(
                [
                  "That they would never get sick",
                  "That through him all nations of the earth would be blessed",
                  "That they would rule Egypt forever",
                  "That they would never have to work",
                ],
                1,
              ),
              "That through him all nations of the earth would be blessed",
              [
                "God promised to make Abraham a great nation and bless all peoples through him.",
                "Recall the promise to Abraham.",
              ],
            ),
            q1(
              "cre6b-patriarchs-15",
              "standard",
              "Read the passage. What did God ask Abraham to do, and what does this story show about Abraham?",
              mcq(
                [
                  "To build a house — showing Abraham was a builder",
                  "To offer his son Isaac — showing Abraham's deep faith and obedience to God",
                  "To leave his wife — showing Abraham was cruel",
                  "To go to Egypt — showing Abraham feared God",
                ],
                1,
              ),
              "To offer his son Isaac — showing Abraham's deep faith and obedience to God",
              [
                "God tested Abraham's faith by asking for Isaac; Abraham obeyed, trusting God would provide.",
                "Recall the story of the binding of Isaac.",
              ],
              passage(
                "prose",
                [
                  "God tested Abraham by asking him to offer his son Isaac as a sacrifice. Abraham obeyed, but at the last moment God stopped him and provided a ram to offer instead.",
                  "Abraham's willingness to obey showed his great faith in God.",
                ],
                { title: "The testing of Abraham" },
              ),
            ),
            bq({
              key: "cre6b-patriarchs-16",
              difficulty: "standard",
              prompt:
                "State two ways in which God's creation of human beings was special.",
              answer: text([
                "humans were made in god's own image; god gave them responsibility to care for the garden and the earth; male and female together reflect god",
                "made in god's image and given the task to care for creation",
              ]),
              finalAnswer:
                "Humans were made in God's image and given responsibility to care for His creation",
              steps: [
                [
                  "Humans were made in God's own image, male and female.",
                  "First point.",
                  "B1",
                ],
                [
                  "God gave humans the task to care for the Garden and the earth.",
                  "Second point.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-patriarchs-17",
              "standard",
              "Why did God choose Noah to build the ark?",
              mcq(
                [
                  "Because Noah was the strongest man",
                  "Because Noah was righteous — he walked with God and obeyed",
                  "Because Noah was very rich",
                  "Because God chose him by chance",
                ],
                1,
              ),
              "Because Noah was righteous — he walked with God and obeyed",
              [
                "Genesis describes Noah as righteous and blameless; he obeyed God's command to build the ark.",
                "Recall why Noah was chosen.",
              ],
            ),
            q1(
              "cre6b-patriarchs-18",
              "standard",
              "What did Cain do after God rejected his offering and warned him?",
              mcq(
                [
                  "He repented and worshipped God",
                  "He killed his brother Abel and went to live away from his family",
                  "He built another altar",
                  "He left the garden for a better land",
                ],
                1,
              ),
              "He killed his brother Abel and went to live away from his family",
              [
                "In anger, Cain killed Abel; God then sent him away from his family.",
                "Recall what Cain did.",
              ],
            ),
            bq({
              key: "cre6b-patriarchs-19",
              difficulty: "standard",
              prompt:
                "Explain the difference between the covenant God made with Noah and the covenant He made with Abraham.",
              answer: text([
                "with noah god promised never again to destroy the earth with a flood, signified by the rainbow; with abraham god promised to make him a great nation and bless all nations through him",
                "noah's covenant is about never flooding the earth again (rainbow); abraham's is about blessing all nations through his descendants",
              ]),
              finalAnswer:
                "Noah's covenant promises no more flood (sign: rainbow); Abraham's covenant promises blessing to all nations through him",
              steps: [
                [
                  "Noah's covenant: God promised never again to destroy the earth with flood; rainbow is the sign.",
                  "First covenant.",
                  "B1",
                ],
                [
                  "Abraham's covenant: God promised to make him a great nation and bless all nations through him.",
                  "Second covenant.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-patriarchs-20",
              "standard",
              "Which of the following is NOT one of the days of creation described in Genesis 1?",
              mcq(
                [
                  "God created the sun, moon and stars",
                  "God created human beings in His image",
                  "God created the rainbow as a sign",
                  "God rested on the seventh day",
                ],
                2,
              ),
              "God created the rainbow as a sign",
              [
                "The rainbow came later as a sign of the covenant with Noah, not a day of creation.",
                "Identify what was not part of creation week.",
              ],
            ),
            q1(
              "cre6b-patriarchs-21",
              "standard",
              "What did God promise to provide for Abraham's descendants through whom all nations would be blessed?",
              mcq(
                [
                  "A river of gold",
                  "A great nation and ultimately a Saviour for all nations",
                  "A mountain of silver",
                  "A palace in Egypt",
                ],
                1,
              ),
              "A great nation and ultimately a Saviour for all nations",
              [
                "The promise to Abraham pointed forward to Jesus Christ, through whom all nations are blessed.",
                "Recall the fulfillment of the promise.",
              ],
            ),
            q1(
              "cre6b-patriarchs-22",
              "advanced",
              "Adam and Eve had everything they needed in Eden, yet they sinned. What does this teach about sin?",
              mcq(
                [
                  "Sin only happens when people are poor",
                  "Sin is a choice — even with everything good, people can choose to disobey God",
                  "Sin cannot be avoided by anyone",
                  "God forced them to sin",
                ],
                1,
              ),
              "Sin is a choice — even with everything good, people can choose to disobey God",
              [
                "The Fall shows sin comes from the human heart choosing to disobey, not from circumstances.",
                "Analyse the lesson of the Fall.",
              ],
            ),
            bq({
              key: "cre6b-patriarchs-23",
              difficulty: "advanced",
              prompt:
                "Compare Cain's offering with Abel's and explain the lesson for worshippers today.",
              answer: text([
                "abel offered the best of his flock with a right heart and his offering was accepted; cain offered carelessly with a wrong heart and was rejected; god looks at the heart, so we must worship with sincerity and give our best",
                "abel gave his best with a sincere heart; cain did not; god judges the heart behind the offering",
              ]),
              finalAnswer:
                "God accepts worship offered with a sincere heart and the best we have, not merely outward gifts",
              steps: [
                [
                  "Abel offered the best of his flock with a sincere heart; Cain's heart was wrong.",
                  "Comparison.",
                  "M1",
                ],
                [
                  "The lesson: God looks at the heart, so worship must be sincere and given gladly.",
                  "Lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-patriarchs-24",
              "advanced",
              "Why is the story of Noah important for Christians today?",
              mcq(
                [
                  "Because it proves the earth is flat",
                  "Because it shows God's judgment on sin and His mercy in saving those who trust and obey Him",
                  "Because it teaches us how to build boats",
                  "Because it says rainbows are lucky",
                ],
                1,
              ),
              "Because it shows God's judgment on sin and His mercy in saving those who trust and obey Him",
              [
                "Noah's story reveals God's holiness, judgment of sin, and mercy toward those who walk with Him.",
                "Evaluate the significance of the story.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "moses-exodus-commandments",
          title: "Moses, the Exodus and the Ten Commandments",
          summary:
            "Describe how God rescued Israel through Moses, the giving of the Law at Sinai, and what the Ten Commandments teach.",
          lesson: {
            objectives: [
              "Summarise Moses' early life and calling at the burning bush",
              "Describe the Exodus and crossing of the Red Sea",
              "Explain the giving of the Ten Commandments at Mount Sinai",
              "Relate the commandments to loving God and neighbour",
            ],
            explanation: [
              "Moses was born when the Israelites were slaves in Egypt. His mother hid him in a basket among the reeds of the Nile, and Pharaoh's daughter found and adopted him. Grown up in Pharaoh's palace, Moses later fled Egypt after killing an Egyptian. While tending sheep in Midian, God spoke to him from a burning bush that was not consumed by fire. God told Moses to go back to Egypt and lead His people out of slavery.",
              "Moses obeyed and, with his brother Aaron, confronted Pharaoh. God sent ten plagues on Egypt because Pharaoh refused to let God's people go. After the final plague — the death of the firstborn — Pharaoh let the Israelites leave. The Israelites celebrated the Passover meal, remembering how God 'passed over' their homes.",
              "At the Red Sea, the Israelites were trapped between the sea and Pharaoh's army. God parted the sea and they crossed on dry land; when the Egyptians followed, the sea closed over them. God then guided the Israelites through the wilderness, providing manna from heaven and water from a rock.",
              "At Mount Sinai, God gave the Ten Commandments to Moses on stone tablets. These commandments are the foundation of God's covenant law: the first four teach how to love God (worship Him alone, not misuse His name, keep the Sabbath), and the last six teach how to love our neighbour (honour parents, do not kill, steal, commit adultery, lie or covet).",
              "The commandments show that loving God and loving neighbour are two sides of the same life. Jesus later summarised all the law as: love God with all your heart and love your neighbour as yourself.",
            ],
            keyFacts: [
              {
                title: "Moses",
                statement:
                  "Israel's deliverer, called by God at the burning bush to lead the people out of Egypt.",
              },
              {
                title: "Exodus",
                statement:
                  "The great rescue of Israel from slavery in Egypt through the plagues and the crossing of the Red Sea.",
              },
              {
                title: "Ten Commandments",
                statement:
                  "God's law given at Sinai on stone tablets, teaching love for God and for neighbour.",
              },
              {
                title: "Manna",
                statement:
                  "The bread-like food God provided daily for Israel in the wilderness.",
              },
            ],
            workedExample: {
              problem:
                "Group the Ten Commandments into those about loving God and those about loving neighbour.",
              steps: [
                "First four commandments: love God — worship Him alone, no idols, not misuse His name, keep the Sabbath.",
                "Last six: love neighbour — honour parents, no killing, stealing, adultery, lying or coveting.",
              ],
              answer:
                "First four teach love for God; last six teach love for neighbour",
            },
            commonMistakes: [
              "Thinking the plagues were just bad luck — they were God's judgment on Pharaoh's stubbornness",
              "Thinking the Red Sea crossing was a natural event — God miraculously parted the waters",
              "Thinking the commandments are only rules to obey — they show how to love God and neighbour",
            ],
            realLifeLink:
              "In Kenya, many churches still recite or teach the Ten Commandments. Children learn them in Sunday school, and some families display the commandments in the home as a guide for Christian living.",
            diagrams: [
              table(
                ["Event", "What happened"],
                [
                  ["Burning bush", "God called Moses to lead Israel out of Egypt"],
                  ["Ten plagues", "God judged Egypt until Pharaoh freed the Israelites"],
                  ["Passover", "Israel celebrated God's deliverance; the firstborn were spared"],
                  ["Red Sea", "God parted the sea so Israel crossed on dry land"],
                ],
                "The Exodus story",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Exodus",
              statement:
                "God's rescue of the Israelites from slavery in Egypt, leading them to the Promised Land.",
            },
            {
              kind: "principle",
              title: "The Ten Commandments",
              statement:
                "God's law at Sinai: love God fully and love your neighbour as yourself.",
            },
            {
              kind: "principle",
              title: "Covenant law",
              statement:
                "The commandments are the terms of God's covenant with Israel, calling them to holy living.",
            },
          ],
          questions: [
            q1(
              "cre6b-exodus-01",
              "foundation",
              "What did Pharaoh do to the Israelite baby boys when Moses was born?",
              mcq(
                ["He adopted them all", "He ordered them killed, but Moses' mother hid him in a basket on the Nile", "He sent them to school", "He made them soldiers"],
                1,
              ),
              "He ordered them killed, but Moses' mother hid him in a basket on the Nile",
              [
                "Pharaoh ordered the death of Israelite baby boys; Moses was hidden in a basket among the reeds.",
                "Recall Moses' birth story.",
              ],
            ),
            q1(
              "cre6b-exodus-03",
              "foundation",
              "Why did God send ten plagues on Egypt?",
              mcq(
                ["Because the Egyptians were poor", "Because Pharaoh refused to let God's people go", "Because of a bad harvest", "Because the Egyptians worshipped idols"],
                1,
              ),
              "Because Pharaoh refused to let God's people go",
              [
                "The plagues were God's judgment on Pharaoh's stubborn refusal to free Israel.",
                "Recall why the plagues came.",
              ],
            ),
            q1(
              "cre6b-exodus-04",
              "foundation",
              "What did the Israelites eat in the wilderness that God provided each day?",
              mcq(["Bread from Egypt", "Manna", "Fish from the sea", "Dates only"], 1),
              "Manna",
              [
                "God provided manna, a bread-like food, for Israel in the wilderness.",
                "Recall God's provision.",
              ],
            ),
            q1(
              "cre6b-exodus-05",
              "foundation",
              "At which mountain did God give the Ten Commandments to Moses?",
              mcq(["Mount Carmel", "Mount Sinai", "Mount Nebo", "Mount Tabor"], 1),
              "Mount Sinai",
              [
                "God gave the Ten Commandments on stone tablets at Mount Sinai.",
                "Recall where the law was given.",
              ],
            ),
            q1(
              "cre6b-exodus-07",
              "foundation",
              "What is the first of the Ten Commandments?",
              mcq(
                ["Honour your father and mother", "You shall have no other gods before Me", "You shall not steal", "Remember the Sabbath day"],
                1,
              ),
              "You shall have no other gods before Me",
              [
                "The first commandment calls us to worship the one true God alone.",
                "Recall the first commandment.",
              ],
            ),
            q1(
              "cre6b-exodus-08",
              "foundation",
              "What did God do to help the Israelites escape when Pharaoh's army chased them?",
              mcq(
                ["He sent angels to fight", "He parted the Red Sea so they crossed on dry land", "He hid them in a cave", "He made them fly"],
                1,
              ),
              "He parted the Red Sea so they crossed on dry land",
              [
                "God miraculously parted the Red Sea; Israel crossed and the sea closed over the Egyptians.",
                "Recall the crossing of the sea.",
              ],
            ),
            bq({
              key: "cre6b-exodus-09",
              difficulty: "foundation",
              prompt: "State two ways God provided for the Israelites in the wilderness.",
              answer: text([
                "manna from heaven each morning; water from a rock when they were thirsty",
                "manna and water; also guidance by pillar of cloud by day and fire by night",
              ]),
              finalAnswer:
                "Manna for food and water from the rock; God also guided them by cloud and fire",
              steps: [
                [
                  "God gave manna as food each day.",
                  "First provision.",
                  "B1",
                ],
                [
                  "God gave water from the rock and guided them by cloud and fire.",
                  "Second provision.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-exodus-10",
              "foundation",
              "What was the Passover?",
              mcq(
                [
                  "A festival of boats",
                  "The meal Israel ate remembering how God 'passed over' their homes and spared the firstborn",
                  "A war between Egypt and Israel",
                  "A harvest celebration",
                ],
                1,
              ),
              "The meal Israel ate remembering how God 'passed over' their homes and spared the firstborn",
              [
                "Passover remembers God's deliverance — He passed over Israelite homes marked by the blood of the lamb.",
                "Recall the meaning of Passover.",
              ],
            ),
            q1(
              "cre6b-exodus-11",
              "foundation",
              "Which commandment tells us to honour our parents?",
              mcq(
                [
                  "You shall not commit adultery",
                  "Honour your father and your mother",
                  "You shall not steal",
                  "You shall not take the name of the Lord in vain",
                ],
                1,
              ),
              "Honour your father and your mother",
              [
                "One of the commandments commands honouring father and mother.",
                "Recall the commandment about parents.",
              ],
            ),
            bq({
              key: "cre6b-exodus-12",
              difficulty: "standard",
              prompt:
                "Describe what happened at the burning bush and what God asked Moses to do.",
              answer: text([
                "god spoke to moses from a bush that burned but was not consumed; he told moses he had seen the suffering of israel and commanded him to go to pharaoh and lead his people out of egypt",
                "moses was called at the burning bush to go to egypt and lead israel out of slavery",
              ]),
              finalAnswer:
                "God called Moses at the burning bush to go to Pharaoh and lead Israel out of Egypt",
              steps: [
                [
                  "God spoke to Moses from the burning bush that was not consumed.",
                  "The call.",
                  "M1",
                ],
                [
                  "God told Moses to go to Pharaoh and lead Israel out of slavery.",
                  "The command.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-exodus-13",
              "standard",
              "What was the last plague sent on Egypt before Pharaoh let the Israelites go?",
              mcq(
                ["The plague of darkness", "The death of all the firstborn", "The plague of boils", "The plague of hail"],
                1,
              ),
              "The death of all the firstborn",
              [
                "The final plague was the death of Egypt's firstborn; Israelite homes marked with the lamb's blood were spared.",
                "Recall the last plague.",
              ],
            ),
            q1(
              "cre6b-exodus-14",
              "standard",
              "Read the passage. Why were the Israelites able to cross the Red Sea?",
              mcq(
                [
                  "They swam across quickly",
                  "God miraculously parted the waters so they crossed on dry ground",
                  "They built a bridge",
                  "The Egyptians helped them",
                ],
                1,
              ),
              "God miraculously parted the waters so they crossed on dry ground",
              [
                "God opened a path through the sea; it was a miracle of deliverance.",
                "Recall the miracle at the sea.",
              ],
              passage(
                "prose",
                [
                  "The Israelites reached the Red Sea with nowhere to go — the sea was in front and Pharaoh's army behind. God told Moses to stretch out his hand, and He made the sea stand up like walls of water. The people crossed on dry land.",
                  "When the Egyptians followed, the waters returned and covered them.",
                ],
                { title: "Crossing the Red Sea" },
              ),
            ),
            bq({
              key: "cre6b-exodus-15",
              difficulty: "standard",
              prompt:
                "Name two commandments that teach us to love our neighbour, and explain what each forbids.",
              answer: text([
                "you shall not kill — forbids harming others; you shall not steal — forbids taking what belongs to others; also not commit adultery, not lie or covet",
                "do not kill and do not steal (or not commit adultery, not lie, not covet)",
              ]),
              finalAnswer:
                "Any two: do not kill, do not steal, do not commit adultery, do not lie, do not covet",
              steps: [
                [
                  "Name one neighbour commandment such as 'do not kill' or 'do not steal'.",
                  "First answer.",
                  "B1",
                ],
                [
                  "Name a second, such as 'do not commit adultery', 'do not lie' or 'do not covet'.",
                  "Second answer.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two of the last six commandments with a correct explanation.",
              ],
            }),
            q1(
              "cre6b-exodus-16",
              "standard",
              "How do the first four commandments teach us to love God?",
              mcq(
                [
                  "They tell us to worship only God, respect His name, keep the Sabbath and have no idols",
                  "They tell us to share food with neighbours",
                  "They tell us to build churches",
                  "They tell us to obey the king",
                ],
                0,
              ),
              "They tell us to worship only God, respect His name, keep the Sabbath and have no idols",
              [
                "The first four commandments direct our worship and devotion to God alone.",
                "Recall the first table of the law.",
              ],
            ),
            bq({
              key: "cre6b-exodus-18",
              difficulty: "standard",
              prompt:
                "Explain why the giving of the Ten Commandments was important for Israel as a nation.",
              answer: text([
                "the commandments were the terms of god's covenant with israel; they taught the people how to worship god and treat one another, making them a holy nation distinct from other peoples",
                "they were god's covenant law showing how israel should love god and neighbour",
              ]),
              finalAnswer:
                "The commandments were God's covenant law, teaching Israel to worship God and live rightly as His people",
              steps: [
                [
                  "The commandments were the terms of God's covenant with Israel.",
                  "Covenant basis.",
                  "M1",
                ],
                [
                  "They taught Israel to love God and neighbour, making them a holy nation.",
                  "Purpose.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-exodus-19",
              "standard",
              "Which of these is one of the last six commandments (about loving neighbour)?",
              mcq(
                [
                  "You shall have no other gods before Me",
                  "You shall not take the name of the Lord your God in vain",
                  "You shall not commit adultery",
                  "Remember the Sabbath day, to keep it holy",
                ],
                2,
              ),
              "You shall not commit adultery",
              [
                "The commandment against adultery is in the second table, about relationships with people.",
                "Identify a neighbour commandment.",
              ],
            ),
            q1(
              "cre6b-exodus-20",
              "standard",
              "What happened to the golden calf the Israelites made while Moses was on the mountain?",
              mcq(
                [
                  "They worshipped it as their god, breaking the first commandment; Moses broke the tablets in anger",
                  "They kept it as a pet",
                  "It melted by itself",
                  "They sold it for gold",
                ],
                0,
              ),
              "They worshipped it as their god, breaking the first commandment; Moses broke the tablets in anger",
              [
                "Israel made and worshipped a golden calf; Moses smashed the stone tablets showing the covenant was broken.",
                "Recall the golden calf incident.",
              ],
            ),
            q1(
              "cre6b-exodus-21",
              "advanced",
              "Moses was reluctant to return to Egypt ('Who am I?'). What does his obedience despite fear teach Christians?",
              mcq(
                [
                  "That we should only serve God when we feel confident",
                  "That God calls ordinary people and empowers them when they trust and obey Him",
                  "That fear means we should refuse every task",
                  "That leaders must never be afraid",
                ],
                1,
              ),
              "That God calls ordinary people and empowers them when they trust and obey Him",
              [
                "Moses felt inadequate but obeyed; God promised to be with him — a pattern for all believers.",
                "Analyse the lesson from Moses' call.",
              ],
            ),
            bq({
              key: "cre6b-exodus-22",
              difficulty: "advanced",
              prompt:
                "Compare the plagues on Egypt with the Passover. How did these two events work together in God's plan?",
              answer: text([
                "the plagues judged egypt's stubbornness and showed god's power over pharaoh; the passover spared israel's firstborn and became their deliverance, pointing forward to christ as the lamb whose blood saves",
                "plagues showed judgment on egypt; passover showed mercy to israel and foreshadowed christ",
              ]),
              finalAnswer:
                "The plagues judged Egypt while the Passover delivered Israel — a pattern of judgment and salvation fulfilled in Christ",
              steps: [
                [
                  "The plagues were God's judgment on Pharaoh's refusal to free His people.",
                  "Judgment.",
                  "M1",
                ],
                [
                  "The Passover spared Israel and foreshadowed Christ, the Lamb whose blood saves.",
                  "Salvation foreshadowed.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-exodus-23",
              "advanced",
              "Jesus summarised the whole law as loving God and loving neighbour. Which two commandments best represent 'love your neighbour'?",
              mcq(
                [
                  "Worship no idols and keep the Sabbath",
                  "Do not kill and do not steal",
                  "Have no other gods and do not misuse God's name",
                  "Make no idols and remember the Sabbath",
                ],
                1,
              ),
              "Do not kill and do not steal",
              [
                "The neighbour commandments — not killing, stealing, committing adultery, lying or coveting — express love for neighbour.",
                "Connect the law to love of neighbour.",
              ],
            ),
            bq({
              key: "cre6b-exodus-24",
              difficulty: "advanced",
              prompt:
                "The commandments were given to a nation of former slaves. Argue whether the commandments are meant to restrict freedom or to give freedom, giving two reasons.",
              answer: text([
                "they give freedom — they protect people from harm (killing, stealing) and free them to worship god rightly; rules that prevent harm create real freedom, like a fence around a dangerous cliff",
                "the commandments give true freedom by protecting life and directing worship to god",
              ]),
              finalAnswer:
                "The commandments give true freedom by protecting people from harm and directing them to worship God rightly",
              steps: [
                [
                  "They protect people from harming one another (no killing, stealing, lying).",
                  "Protection.",
                  "M1",
                ],
                [
                  "They free people to worship God rightly instead of idols.",
                  "Freedom to worship.",
                  "A1",
                ],
              ],
              notes: [
                "Accept a well-reasoned answer that the law protects and guides rather than merely restricts.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "parables-and-teaching",
      title: "Parables and Teaching of Jesus",
      description:
        "Explore the parables Jesus told, the Sermon on the Mount and the Lord's Prayer.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "parables-of-jesus",
          title: "The Parables of Jesus",
          summary:
            "Understand what a parable is and explain the lessons of Jesus' famous parables.",
          lesson: {
            objectives: [
              "Define a parable and explain why Jesus used them",
              "Explain the parable of the Sower and its four soils",
              "Explain the parables of the Lost Sheep, Lost Coin and Prodigal Son",
              "Explain the parables of the Good Samaritan and the Talents",
            ],
            explanation: [
              "A parable is a short story with a spiritual lesson, usually using everyday objects and events. Jesus taught many parables because they made deep truths easy to remember and helped people think about God's kingdom. Some parables were told to reveal truth to those who wanted to understand and to hide it from those who refused to listen.",
              "The Parable of the Sower describes seed falling on four kinds of ground: the path (where the word is stolen before it takes root), rocky ground (where it sprouts but withers because there is no depth), thorns (where worries and riches choke it), and good soil (where it bears fruit a hundredfold). It teaches that how we hear God's word determines whether it changes our lives.",
              "The Lost Sheep, Lost Coin and Prodigal Son all celebrate God's joy when a sinner repents. The shepherd leaves ninety-nine sheep to find one lost sheep; the woman searches carefully for her lost coin; the father runs to welcome his wayward son home with a feast. Jesus taught that God loves sinners and forgives those who return to Him — even those who have wasted their lives.",
              "The Good Samaritan tells of a man beaten and left for dead. A priest and a Levite pass by, but a Samaritan — a people despised by the Jews — stops, tends his wounds and pays for his care. Jesus used it to answer 'Who is my neighbour?' and to teach that we must love and help even our enemies.",
              "The Parable of the Talents tells of a master who gave three servants money (talents) to invest before he travelled. Two doubled their money and were praised; the third hid his and was punished for being unfaithful. It teaches that God gives each of us gifts and expects us to use them faithfully for His kingdom.",
            ],
            keyFacts: [
              {
                title: "Parable",
                statement:
                  "A short story with a spiritual lesson, using everyday things to teach about God's kingdom.",
              },
              {
                title: "The Sower",
                statement:
                  "Teaches that people respond differently to God's word depending on the condition of their hearts.",
              },
              {
                title: "Lost sheep, coin and son",
                statement:
                  "God rejoices when a sinner repents and returns to Him.",
              },
              {
                title: "Talents",
                statement:
                  "God gives gifts to be used faithfully; He will ask what we did with them.",
              },
            ],
            workedExample: {
              problem:
                "What is the main lesson of the Parable of the Prodigal Son?",
              steps: [
                "The son wasted his inheritance but returned home repentant.",
                "The father ran to welcome him with forgiveness and a feast — showing God's joy over a returning sinner.",
              ],
              answer:
                "God forgives and rejoices when a sinner repents and returns to Him",
            },
            commonMistakes: [
              "Thinking parables are just nice stories with no lesson",
              "Thinking the Good Samaritan means only Samaritans are kind — Jesus means anyone in need is our neighbour",
              "Thinking the Talents parable is about money only — it is about using whatever gifts God gives",
            ],
            realLifeLink:
              "Kenyan churches often tell parables in children's Sunday school and sermons. The Good Samaritan is a favourite story for teaching children to help strangers and neighbours in need.",
            diagrams: [parablesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Parable",
              statement:
                "A story Jesus told to teach a spiritual lesson about God's kingdom through familiar images.",
            },
            {
              kind: "principle",
              title: "Response to the word",
              statement:
                "The Sower shows that our response to God's word determines whether it bears fruit in us.",
            },
            {
              kind: "principle",
              title: "Love for neighbour",
              statement:
                "The Good Samaritan commands us to help anyone in need, even enemies.",
            },
          ],
          questions: [
            q1(
              "cre6b-parables-01",
              "foundation",
              "What is a parable?",
              mcq(
                [
                  "A song sung in church",
                  "A short story with a spiritual lesson, usually using everyday things",
                  "A long prophecy about the end of the world",
                  "A list of rules",
                ],
                1,
              ),
              "A short story with a spiritual lesson, usually using everyday things",
              [
                "A parable is a story with a deeper spiritual lesson, often using familiar objects.",
                "Recall the definition of a parable.",
              ],
            ),
            q1(
              "cre6b-parables-02",
              "foundation",
              "Why did Jesus teach in parables?",
              mcq(
                [
                  "Because he could not read",
                  "To make deep truths easy to remember and to reveal truth to those willing to understand",
                  "To confuse his enemies",
                  "Because parables were the law",
                ],
                1,
              ),
              "To make deep truths easy to remember and to reveal truth to those willing to understand",
              [
                "Parables made spiritual truths memorable and invited listeners to think and respond.",
                "Recall Jesus' teaching method.",
              ],
            ),
            q1(
              "cre6b-parables-03",
              "foundation",
              "Study the table. Which parable is about loving and helping a neighbour in need?",
              mcq(
                ["The Sower", "The Lost Sheep", "The Good Samaritan", "The Talents"],
                2,
              ),
              "The Good Samaritan",
              [
                "The Good Samaritan teaches love and help for anyone in need, even enemies.",
                "Recall which parable teaches neighbour-love.",
              ],
              table(
                ["Parable", "Main lesson"],
                [
                  ["The Sower", "People respond differently to God's word"],
                  ["The Lost Sheep", "God rejoices when a sinner repents"],
                  ["The Good Samaritan", "We must love our neighbour and help the needy"],
                  ["The Talents", "Use the gifts God gives faithfully"],
                ],
                "Parables of Jesus and their lessons",
              ),
            ),
            q1(
              "cre6b-parables-05",
              "foundation",
              "In the Parable of the Sower, which soil represents a heart that truly receives God's word?",
              mcq(
                ["The path", "The rocky ground", "The good soil", "The thorny ground"],
                2,
              ),
              "The good soil",
              [
                "Good soil represents a heart that hears, understands and bears fruit.",
                "Recall the good soil.",
              ],
            ),
            q1(
              "cre6b-parables-06",
              "foundation",
              "Who is the hero of the Parable of the Good Samaritan?",
              mcq(
                ["The priest", "The Levite", "The Samaritan traveller", "The innkeeper"],
                2,
              ),
              "The Samaritan traveller",
              [
                "The Samaritan — despised by Jews — was the one who stopped to help the wounded man.",
                "Recall who helped the victim.",
              ],
            ),
            q1(
              "cre6b-parables-07",
              "foundation",
              "Why did the priest and Levite pass by the wounded man in the parable?",
              mcq(
                [
                  "They did not see him",
                  "They were too busy and avoided becoming ritually unclean by touching blood",
                  "They were afraid of the robbers",
                  "They had no money",
                ],
                1,
              ),
              "They were too busy and avoided becoming ritually unclean by touching blood",
              [
                "The religious leaders passed by, prioritising their own concerns over mercy.",
                "Recall why they did not help.",
              ],
            ),
            bq({
              key: "cre6b-parables-08",
              difficulty: "foundation",
              prompt: "State the main lesson of the Parable of the Lost Sheep.",
              answer: text([
                "god rejoices when a sinner repents and returns to him; the shepherd leaves the ninety-nine to find the one lost sheep",
                "god cares deeply for each person and rejoices when the lost are found",
              ]),
              finalAnswer:
                "God rejoices when a sinner repents and returns to Him, just as the shepherd rejoiced over the lost sheep",
              steps: [
                [
                  "The shepherd left the ninety-nine to find the one lost sheep.",
                  "The story.",
                  "B1",
                ],
                [
                  "God rejoices over every sinner who repents.",
                  "The lesson.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-parables-09",
              "foundation",
              "In the Parable of the Prodigal Son, what did the father do when his son returned home?",
              mcq(
                [
                  "He punished him severely",
                  "He ran to him, forgave him and held a feast to celebrate his return",
                  "He refused to speak to him",
                  "He sent him away again",
                ],
                1,
              ),
              "He ran to him, forgave him and held a feast to celebrate his return",
              [
                "The father welcomed the repentant son with forgiveness and celebration.",
                "Recall the father's response.",
              ],
            ),
            bq({
              key: "cre6b-parables-11",
              difficulty: "standard",
              prompt:
                "Match these parables to their lessons: Sower, Lost Coin, Talents.",
              answer: text([
                "sower — people respond differently to god's word; lost coin — god rejoices when a sinner is found; talents — use the gifts god gives faithfully",
                "sower: response to the word; lost coin: joy over the lost being found; talents: faithfulness with gifts",
              ]),
              finalAnswer:
                "Sower = response to God's word; Lost Coin = joy over the lost being found; Talents = faithfulness with the gifts God gives",
              steps: [
                [
                  "Sower: how people respond to God's word.",
                  "First match.",
                  "B1",
                ],
                [
                  "Lost Coin: God rejoices when the lost are found; Talents: use gifts faithfully.",
                  "Second and third matches.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-parables-13",
              "standard",
              "Read the passage. Who did Jesus say was the true neighbour in the story?",
              mcq(
                [
                  "The priest",
                  "The man who showed mercy — the Samaritan",
                  "The innkeeper",
                  "The wounded man himself",
                ],
                1,
              ),
              "The man who showed mercy — the Samaritan",
              [
                "Jesus said the neighbour was the one who showed mercy, not the one of a certain race or religion.",
                "Recall Jesus' answer.",
              ],
              passage(
                "prose",
                [
                  "A man was beaten and left half-dead on the road from Jerusalem to Jericho. A priest and a Levite passed by on the other side. But a Samaritan, when he saw him, had compassion, bandaged his wounds, took him to an inn and paid for his care.",
                  "Jesus asked: 'Which of these three was a neighbour to the man?'",
                ],
                { title: "The Parable of the Good Samaritan" },
              ),
            ),
            bq({
              key: "cre6b-parables-14",
              difficulty: "standard",
              prompt:
                "Explain what the Parable of the Talents teaches about the gifts God gives us.",
              answer: text([
                "god gives each person gifts and abilities; he expects us to use them faithfully for his kingdom rather than hide them; we will give an account of what we did with them",
                "god entrusts gifts to each of us; faithful use is rewarded and unfaithful hiding is punished",
              ]),
              finalAnswer:
                "God entrusts gifts to each believer and expects them to be used faithfully for His kingdom",
              steps: [
                [
                  "God gives each person different gifts and abilities.",
                  "The gifts.",
                  "M1",
                ],
                [
                  "We must use them faithfully for God's kingdom and will give an account.",
                  "The expectation.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-parables-15",
              "standard",
              "In the Parable of the Lost Coin, what did the woman do after finding her lost coin?",
              mcq(
                [
                  "She kept it secretly",
                  "She called her friends and neighbours to rejoice with her",
                  "She bought a new house",
                  "She forgot about it",
                ],
                1,
              ),
              "She called her friends and neighbours to rejoice with her",
              [
                "The woman lit a lamp, searched carefully, and celebrated with friends when she found the coin.",
                "Recall the woman's response.",
              ],
            ),
            q1(
              "cre6b-parables-16",
              "standard",
              "What common theme unites the parables of the Lost Sheep, Lost Coin and Prodigal Son?",
              mcq(
                [
                  "God is angry with sinners",
                  "God's joy and love when a lost sinner repents and returns to Him",
                  "Money is more important than people",
                  "Sheep and coins are holy objects",
                ],
                1,
              ),
              "God's joy and love when a lost sinner repents and returns to Him",
              [
                "All three celebrate God's delight in finding and forgiving the lost who repent.",
                "Identify the common lesson.",
              ],
            ),
            bq({
              key: "cre6b-parables-17",
              difficulty: "standard",
              prompt:
                "A classmate says, 'The Good Samaritan is only about helping strangers.' Correct this understanding.",
              answer: text([
                "jesus' question 'who is my neighbour' shows the parable means we must love and help anyone in need — including those we consider enemies — not only strangers",
                "it teaches us to love our neighbour as ourselves, helping anyone in need even those we dislike",
              ]),
              finalAnswer:
                "The parable teaches us to love and help anyone in need, even those we consider enemies — neighbour means everyone",
              steps: [
                [
                  "The story challenges prejudice: the despised Samaritan was the true neighbour.",
                  "What the parable challenges.",
                  "M1",
                ],
                [
                  "Jesus' point: love your neighbour as yourself, whoever they are.",
                  "The true lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-parables-19",
              "standard",
              "Why is the Prodigal Son's return described as a cause for celebration?",
              mcq(
                [
                  "Because he brought money",
                  "Because he was dead and is alive again, lost and found — a picture of repentance",
                  "Because the party was free",
                  "Because his brother was away",
                ],
                1,
              ),
              "Because he was dead and is alive again, lost and found — a picture of repentance",
              [
                "The father celebrated because his son had returned from sin — like a lost person saved.",
                "Recall the meaning of the celebration.",
              ],
            ),
            q1(
              "cre6b-parables-20",
              "standard",
              "Which of the following is NOT a parable of Jesus?",
              mcq(
                [
                  "The Sower",
                  "The Good Samaritan",
                  "The Ten Commandments",
                  "The Prodigal Son",
                ],
                2,
              ),
              "The Ten Commandments",
              [
                "The Ten Commandments are God's law given through Moses, not a parable of Jesus.",
                "Identify what is not a parable.",
              ],
            ),
            q1(
              "cre6b-parables-21",
              "advanced",
              "In the Sower parable, Jesus says some hear the word 'and do not understand'. What does this teach about hearing God's word?",
              mcq(
                [
                  "That only educated people can understand the Bible",
                  "That hearing is not enough — we must understand, accept and obey the word for it to bear fruit",
                  "That God only speaks to prophets",
                  "That the word is too difficult for anyone",
                ],
                1,
              ),
              "That hearing is not enough — we must understand, accept and obey the word for it to bear fruit",
              [
                "The four soils show stages of response: hearing, understanding, accepting and bearing fruit.",
                "Analyse the parable's deeper lesson.",
              ],
            ),
            bq({
              key: "cre6b-parables-22",
              difficulty: "advanced",
              prompt:
                "Jesus told parables 'so that though seeing, they may not see; though hearing, they may not understand.' Explain how this fits with the purpose of parables.",
              answer: text([
                "parables reveal truth to those who genuinely seek it but hide it from those who are hardened or unwilling; they invite response — those who want to understand will understand, while those who refuse will remain blind",
                "parables test the heart: the willing understand and the unwilling stay confused",
              ]),
              finalAnswer:
                "Parables reveal truth to the willing heart and conceal it from the hardened — they test whether we truly seek God",
              steps: [
                [
                  "Parables make truth memorable and accessible to those who seek it.",
                  "Reveal to the willing.",
                  "M1",
                ],
                [
                  "They also harden those who refuse to respond, fulfilling God's purpose of testing hearts.",
                  "Conceal from the unwilling.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-parables-23",
              "advanced",
              "The elder brother in the Prodigal Son was angry that his father celebrated. What does his attitude warn Christians about?",
              mcq(
                [
                  "That celebrations are always wrong",
                  "That religious people can be proud and resentful, failing to share God's joy for the lost",
                  "That parties should be banned",
                  "That younger brothers are always right",
                ],
                1,
              ),
              "That religious people can be proud and resentful, failing to share God's joy for the lost",
              [
                "The elder brother pictures the self-righteous who serve God without love and resent God's mercy to sinners.",
                "Analyse the elder brother's attitude.",
              ],
            ),
            bq({
              key: "cre6b-parables-24",
              difficulty: "advanced",
              prompt:
                "Choose two parables and show how each challenges a common attitude among young Christians today.",
              answer: text([
                "the good samaritan challenges indifference — we must help anyone in need; the talents challenges laziness — we must use our gifts; the sower challenges shallow faith — we must let the word take deep root",
                "e.g. the good samaritan challenges us to help neighbours in need; the talents challenges us to use our gifts not hide them",
              ]),
              finalAnswer:
                "E.g. the Good Samaritan challenges indifference to those in need; the Talents challenges hiding our gifts instead of using them",
              steps: [
                [
                  "Name two parables and the attitude each challenges (e.g. Good Samaritan — indifference; Talents — laziness).",
                  "Two parables linked to attitudes.",
                  "M1",
                ],
                [
                  "Explain how each parable's lesson applies to Christian living today.",
                  "Application.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any two parables with a correct attitude and application.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sermon-mount-prayer",
          title: "The Sermon on the Mount and the Lord's Prayer",
          summary:
            "Learn Jesus' teaching on the mountain, the Beatitudes, and how to pray as He taught.",
          lesson: {
            objectives: [
              "Describe the setting and purpose of the Sermon on the Mount",
              "Explain the Beatitudes and what they teach",
              "Describe Jesus' teaching on salt, light, anger and loving enemies",
              "Explain the structure and meaning of the Lord's Prayer",
            ],
            explanation: [
              "The Sermon on the Mount is Jesus' most famous teaching, delivered on a hillside near the Sea of Galilee to large crowds of disciples. It presents the values of God's kingdom — a 'constitution' for Christian living. Jesus began with the Beatitudes: blessings pronounced on those who are poor in spirit, mourn, are meek, hunger for righteousness, are merciful, pure in heart, peacemakers and persecuted for righteousness.",
              "The Beatitudes turn the world's values upside down. The world honours the rich, powerful and self-assertive; Jesus blesses the humble, the mourners and the peacemakers. 'Poor in spirit' means recognising our spiritual need — depending on God rather than ourselves. Jesus also taught that His followers are 'the salt of the earth' and 'the light of the world' — preserving goodness and shining God's truth in darkness.",
              "Jesus deepened the law: He said anger is like murder in the heart, lust is like adultery, and that we must love even our enemies and pray for those who persecute us. The golden rule — 'Do to others as you would have them do to you' — summarises loving neighbour.",
              "Jesus also taught His disciples to pray, giving them the Lord's Prayer as a model: 'Our Father in heaven, hallowed be Your name...' It begins with worship and reverence for God, then moves to God's kingdom, daily provision, forgiveness, protection from temptation and deliverance from evil. Jesus also warned against showing off prayers to be seen by others — prayer should be sincere, not performed.",
            ],
            keyFacts: [
              {
                title: "Beatitudes",
                statement:
                  "Jesus' blessings on the humble, mourners, meek, merciful and peacemakers — the values of God's kingdom.",
              },
              {
                title: "Salt and light",
                statement:
                  "Christians are called to preserve goodness and shine God's truth in a dark world.",
              },
              {
                title: "Golden rule",
                statement:
                  "Do to others as you would have them do to you.",
              },
              {
                title: "Lord's Prayer",
                statement:
                  "The model prayer Jesus gave: worship God, seek His kingdom, ask daily needs, seek forgiveness and protection.",
              },
            ],
            workedExample: {
              problem:
                "Break the Lord's Prayer into its main parts and explain what each teaches us about prayer.",
              steps: [
                "Worship: 'Our Father in heaven, hallowed be Your name' — honour God first.",
                "Requests: kingdom come, daily bread, forgiveness, deliverance — depend on God for needs.",
              ],
              answer:
                "The prayer begins with worship of God, then asks for His kingdom, daily needs, forgiveness and protection",
            },
            commonMistakes: [
              "Thinking the Beatitudes are only for special saints — they describe the character God wants in all His people",
              "Thinking 'poor in spirit' means being poor in money — it means depending on God, not self",
              "Thinking prayer is only asking for things — it begins with worship and ends with trusting God's will",
            ],
            realLifeLink:
              "The Lord's Prayer is recited in churches across Kenya in English and Kiswahili ('Baba yetu uliye mbinguni'). Many families pray it together at meals and bedtime.",
            diagrams: [beatitudesFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Sermon on the Mount",
              statement:
                "Jesus' teaching on the values of God's kingdom, given to His disciples on a hillside.",
            },
            {
              kind: "principle",
              title: "Kingdom values",
              statement:
                "God's kingdom honours humility, mercy, purity and peace — not worldly power and pride.",
            },
            {
              kind: "principle",
              title: "Model prayer",
              statement:
                "The Lord's Prayer shows prayer that worships God, seeks His kingdom, and trusts Him for every need.",
            },
          ],
          questions: [
            q1(
              "cre6b-sermon-01",
              "foundation",
              "Where did Jesus deliver the Sermon on the Mount?",
              mcq(
                ["In the temple in Jerusalem", "On a hillside near the Sea of Galilee", "In a synagogue in Capernaum", "On Mount Sinai"],
                1,
              ),
              "On a hillside near the Sea of Galilee",
              [
                "Jesus taught the crowd on a mountainside near the Sea of Galilee.",
                "Recall the setting.",
              ],
            ),
            q1(
              "cre6b-sermon-02",
              "foundation",
              "What are the Beatitudes?",
              mcq(
                [
                  "A list of Roman laws",
                  "Jesus' blessings pronounced on those with kingdom character — the poor in spirit, mourners, meek and merciful",
                  "Old Testament sacrifices",
                  "Names of the twelve apostles",
                ],
                1,
              ),
              "Jesus' blessings pronounced on those with kingdom character — the poor in spirit, mourners, meek and merciful",
              [
                "The Beatitudes are Jesus' pronouncements of blessing on the humble and godly.",
                "Recall what the Beatitudes are.",
              ],
            ),
            q1(
              "cre6b-sermon-03",
              "foundation",
              "Who is blessed, according to the Beatitudes, for theirs is the kingdom of heaven?",
              mcq(
                ["The rich", "The poor in spirit", "The powerful", "The famous"],
                1,
              ),
              "The poor in spirit",
              [
                "'Blessed are the poor in spirit, for theirs is the kingdom of heaven.'",
                "Recall the first Beatitude.",
              ],
            ),
            q1(
              "cre6b-sermon-04",
              "foundation",
              "What does 'poor in spirit' mean?",
              mcq(
                [
                  "Being poor and having no money",
                  "Recognising our spiritual need and depending on God rather than ourselves",
                  "Being weak and unable to work",
                  "Having no friends",
                ],
                1,
              ),
              "Recognising our spiritual need and depending on God rather than ourselves",
              [
                "Poor in spirit means humility before God — admitting we need Him.",
                "Explain the phrase.",
              ],
            ),
            q1(
              "cre6b-sermon-05",
              "foundation",
              "What two things did Jesus call His followers in the Sermon on the Mount?",
              mcq(
                ["The light of the world and the salt of the earth", "The kings and the priests", "The strong and the mighty", "The wise and the learned"],
                0,
              ),
              "The light of the world and the salt of the earth",
              [
                "Christians are salt (preserving goodness) and light (shining truth) in the world.",
                "Recall Jesus' images for His followers.",
              ],
            ),
            q1(
              "cre6b-sermon-06",
              "foundation",
              "Study the diagram. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Blessed — they will be filled",
                  "Blessed — they will inherit the earth",
                  "Blessed — they will be called children of God",
                  "Blessed — they will see God",
                ],
                2,
              ),
              "Blessed — they will be called children of God",
              [
                "'Blessed are the peacemakers, for they will be called children of God.'",
                "Recall the peacemakers' blessing.",
              ],
              flow(
                "The Beatitudes",
                [
                  ["Poor in spirit", "Blessed — theirs is the kingdom of heaven"],
                  ["Those who mourn", "Blessed — they will be comforted"],
                  ["The meek", "Blessed — they will inherit the earth"],
                  ["Peacemakers", "?"],
                ],
                { caption: "Some of the Beatitudes from the Sermon on the Mount" },
              ),
            ),
            q1(
              "cre6b-sermon-07",
              "foundation",
              "What is the 'golden rule' that Jesus taught?",
              mcq(
                ["Do whatever makes you happy", "Do to others as you would have them do to you", "Treat others as they treat you", "Never help your enemies"],
                1,
              ),
              "Do to others as you would have them do to you",
              [
                "The golden rule summarises love of neighbour in one sentence.",
                "Recall the golden rule.",
              ],
            ),
            q1(
              "cre6b-sermon-08",
              "foundation",
              "How did Jesus teach that anger relates to murder?",
              mcq(
                [
                  "He said anger is always a crime",
                  "He said that hating or insulting someone is like murder in the heart",
                  "He said murder is never wrong",
                  "He said anger is a gift from God",
                ],
                1,
              ),
              "He said that hating or insulting someone is like murder in the heart",
              [
                "Jesus deepened the law: anger and hatred break the same commandment as murder.",
                "Recall Jesus' teaching on anger.",
              ],
            ),
            bq({
              key: "cre6b-sermon-09",
              difficulty: "foundation",
              prompt: "Name the first line of the Lord's Prayer and explain what it teaches us.",
              answer: text([
                "our father in heaven, hallowed be your name — it teaches us to worship god first and honour him as holy",
                "our father in heaven hallowed be your name; prayer begins with worship and reverence for god",
              ]),
              finalAnswer:
                "'Our Father in heaven, hallowed be Your name' — prayer begins by worshipping and honouring God",
              steps: [
                [
                  "The first line addresses God as Father and praises Him as holy.",
                  "The line.",
                  "B1",
                ],
                [
                  "It teaches us to put worship of God first in prayer.",
                  "The lesson.",
                  "B1",
                ],
              ],
            }),
            bq({
              key: "cre6b-sermon-12",
              difficulty: "standard",
              prompt:
                "Explain what 'the meek' means and why Jesus blessed them.",
              answer: text([
                "the meek are those who are gentle and humble, not proud or self-assertive; they will inherit the earth because god's kingdom values humility over worldly power",
                "meek means gentle and humble before god; they inherit the earth because god honours the humble",
              ]),
              finalAnswer:
                "The meek are gentle and humble; they will inherit the earth because God's kingdom honours humility",
              steps: [
                [
                  "The meek are gentle, humble and not proud or demanding.",
                  "Meaning.",
                  "M1",
                ],
                [
                  "Jesus blessed them because God's kingdom values humility over worldly power.",
                  "Why blessed.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-sermon-14",
              "standard",
              "What did Jesus teach about praying publicly to be seen by others?",
              mcq(
                [
                  "It is the only correct way to pray",
                  "Prayer should be sincere, not performed to impress others",
                  "Only priests may pray aloud",
                  "Prayer is only private",
                ],
                1,
              ),
              "Prayer should be sincere, not performed to impress others",
              [
                "Jesus warned against praying to be seen; prayer is about the heart's sincerity to God.",
                "Recall Jesus' teaching on prayer.",
              ],
            ),
            bq({
              key: "cre6b-sermon-15",
              difficulty: "standard",
              prompt:
                "List four things the Lord's Prayer asks for after the opening worship.",
              answer: text([
                "thy kingdom come; thy will be done; give us this day our daily bread; forgive us our debts as we forgive; lead us not into temptation; deliver us from evil",
                "god's kingdom; god's will; daily bread; forgiveness of sins; protection from temptation and evil",
              ]),
              finalAnswer:
                "God's kingdom, God's will, daily bread, forgiveness of sins, and protection from temptation and evil",
              steps: [
                [
                  "Name two requests: kingdom come, daily bread, forgiveness, deliverance from evil.",
                  "Any two.",
                  "B1",
                ],
                [
                  "Name a further two to complete four.",
                  "Two more.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any four requests from the Lord's Prayer.",
              ],
            }),
            q1(
              "cre6b-sermon-16",
              "standard",
              "What does 'hallowed be Your name' in the Lord's Prayer mean?",
              mcq(
                [
                  "God's name should be forgotten",
                  "God's name is holy and should be honoured and revered",
                  "We should use God's name as a swear word",
                  "God has no name",
                ],
                1,
              ),
              "God's name is holy and should be honoured and revered",
              [
                "To hallow is to make holy — we honour God's name as sacred.",
                "Explain the phrase.",
              ],
            ),
            q1(
              "cre6b-sermon-17",
              "standard",
              "Why did Jesus say we should love our enemies?",
              mcq(
                [
                  "Because enemies are always right",
                  "Because God loves all people and calls us to reflect His love, breaking the cycle of hatred",
                  "Because enemies cannot hurt us",
                  "Because loving enemies makes us popular",
                ],
                1,
              ),
              "Because God loves all people and calls us to reflect His love, breaking the cycle of hatred",
              [
                "Jesus taught enemy-love as the supreme mark of kingdom citizenship — reflecting God's own love.",
                "Recall why enemy-love is commanded.",
              ],
            ),
            bq({
              key: "cre6b-sermon-18",
              difficulty: "standard",
              prompt:
                "Explain how the Beatitudes turn worldly values upside down. Give two examples.",
              answer: text([
                "the world honours the rich and powerful but jesus blesses the poor in spirit; the world admires the proud but jesus blesses the meek; the world respects those who fight back but jesus blesses the merciful and peacemakers",
                "world values wealth and power; kingdom values humility, mercy and peace",
              ]),
              finalAnswer:
                "The world honours wealth, power and pride, but Jesus blesses humility, mercy, meekness and peace",
              steps: [
                [
                  "World values: wealth, power, self-assertion, revenge.",
                  "Worldly values.",
                  "M1",
                ],
                [
                  "Kingdom values: poor in spirit, meek, merciful, peacemakers.",
                  "Kingdom values.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-sermon-19",
              "standard",
              "What does 'Blessed are those who hunger and thirst for righteousness' mean?",
              mcq(
                [
                  "We should always be hungry for food",
                  "Those who strongly desire to be right with God and live rightly will be filled",
                  "Righteousness is only for adults",
                  "Only prophets hunger for righteousness",
                ],
                1,
              ),
              "Those who strongly desire to be right with God and live rightly will be filled",
              [
                "A deep longing for God's righteousness will be satisfied — God fills those who seek Him.",
                "Explain the Beatitude.",
              ],
            ),
            q1(
              "cre6b-sermon-20",
              "standard",
              "Why did Jesus teach the Sermon on the Mount to a crowd rather than only to His twelve disciples?",
              mcq(
                [
                  "Because the disciples were absent",
                  "Because His teaching was meant for all who would follow Him — the kingdom values apply to every believer",
                  "Because crowds were easier to teach",
                  "Because He wanted to confuse the religious leaders",
                ],
                1,
              ),
              "Because His teaching was meant for all who would follow Him — the kingdom values apply to every believer",
              [
                "The sermon presents the charter of God's kingdom for all who would be Jesus' disciples.",
                "Reason about the audience.",
              ],
            ),
            q1(
              "cre6b-sermon-21",
              "advanced",
              "A student says, 'Being meek means being a doormat.' Using Jesus' teaching, correct this.",
              mcq(
                [
                  "The student is right — meekness is weakness",
                  "Meekness is strength under control — gentle and humble before God, yet inheriting the earth",
                  "Meekness means never standing up for yourself",
                  "Meekness only matters for old people",
                ],
                1,
              ),
              "Meekness is strength under control — gentle and humble before God, yet inheriting the earth",
              [
                "Biblical meekness is power surrendered to God — not weakness but godly strength and humility.",
                "Evaluate the meaning of meekness.",
              ],
            ),
            bq({
              key: "cre6b-sermon-22",
              difficulty: "advanced",
              prompt:
                "Jesus said 'if your right eye causes you to sin, pluck it out.' Is He teaching self-harm? Explain what He really means.",
              answer: text([
                "jesus uses exaggeration to teach that sin is deadly serious and we must take drastic action to avoid it; the point is to remove whatever leads us into sin, not literal self-harm",
                "it is hyperbole warning us to take sin seriously and cut off whatever causes us to sin",
              ]),
              finalAnswer:
                "Jesus uses strong language to teach that sin is deadly serious — we must remove whatever leads us into temptation",
              steps: [
                [
                  "Recognise the statement as deliberate exaggeration (hyperbole).",
                  "Genre recognition.",
                  "M1",
                ],
                [
                  "The lesson: treat sin as deadly; remove whatever draws us into it.",
                  "Real meaning.",
                  "A1",
                ],
              ],
              notes: [
                "Award the mark for recognising hyperbole plus the lesson about taking sin seriously.",
              ],
            }),
            q1(
              "cre6b-sermon-23",
              "advanced",
              "Compare the world's idea of blessing with the Beatitudes' idea of blessing.",
              mcq(
                [
                  "They are identical",
                  "The world blesses wealth, fame and success; Jesus blesses the humble, merciful and persecuted — God's favour rests on kingdom character, not worldly success",
                  "The world blesses only the poor",
                  "The Beatitudes bless only future rewards with no present meaning",
                ],
                1,
              ),
              "The world blesses wealth, fame and success; Jesus blesses the humble, merciful and persecuted — God's favour rests on kingdom character, not worldly success",
              [
                "Worldly blessing tracks visible success; kingdom blessing rests on character God produces.",
                "Compare two views of blessing.",
              ],
            ),
            bq({
              key: "cre6b-sermon-24",
              difficulty: "advanced",
              prompt:
                "How does the Lord's Prayer model both worship and dependence on God? Explain using two parts of the prayer.",
              answer: text([
                "worship — 'hallowed be your name' and 'your kingdom come' put god first; dependence — 'give us this day our daily bread' and 'forgive us' admit we need god daily for provision and forgiveness",
                "the prayer worships god first, then admits dependence for daily bread and forgiveness",
              ]),
              finalAnswer:
                "The prayer worships God first ('hallowed be Your name'), then expresses dependence for daily needs and forgiveness",
              steps: [
                [
                  "Worship: hallowing God's name and seeking His kingdom come first.",
                  "Worship element.",
                  "M1",
                ],
                [
                  "Dependence: asking for daily bread and forgiveness admits we need God every day.",
                  "Dependence element.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "prayer-and-worship",
      title: "Prayer and Worship",
      description:
        "Learn the different kinds of prayer, the role of Psalms, and how the church worships God.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "prayer-and-psalms",
          title: "Prayer and the Psalms",
          summary:
            "Describe the types and purposes of prayer, and how the Psalms teach us to pray honestly to God.",
          lesson: {
            objectives: [
              "Define prayer and state its purposes",
              "Describe the main types of prayer",
              "Explain what the Psalms are and how they help us pray",
              "Relate prayer to worship and daily Christian living",
            ],
            explanation: [
              "Prayer is talking to God — worshipping Him, thanking Him, confessing sin and asking Him for what we need. It is the believer's direct line to God, made possible because Jesus opened the way to the Father. Prayer is not only asking for things; it is relationship with God.",
              "There are different kinds of prayer. Adoration praises God for who He is. Confession admits our sins and asks forgiveness. Thanksgiving gives thanks for blessings received. Supplication asks God for needs — for ourselves or others (intercession). Jesus also taught that we should pray privately and sincerely, and that persistent prayer matters.",
              "The Psalms are the prayer-book of the Bible — 150 poems and songs of Israel used in worship. They cover every human emotion: praise, joy, anger, sorrow, confession, trust and lament. David, the shepherd-king, wrote many psalms. The Psalms teach us that we can bring every feeling honestly to God — He already knows our hearts.",
              "Praying the Psalms connects us to the worship of God's people across history. In Kenyan churches, psalms are sung and read during services, and many Christians memorise favourite psalms for comfort in hard times. Prayer, like worship, should be daily — not only in church but in every part of life.",
            ],
            keyFacts: [
              {
                title: "Prayer",
                statement:
                  "Talking to God — worshipping, thanking, confessing and asking — made possible through Jesus Christ.",
              },
              {
                title: "Types of prayer",
                statement:
                  "Adoration, confession, thanksgiving and supplication (asking).",
              },
              {
                title: "Psalms",
                statement:
                  "The 150 songs and prayers of the Bible, expressing every human emotion before God.",
              },
              {
                title: "David",
                statement:
                  "The shepherd-king who wrote many of the Psalms.",
              },
            ],
            workedExample: {
              problem:
                "Your friend lost their job and feels hopeless. Which type of prayer would you encourage first, and what Psalm might comfort them?",
              steps: [
                "Encourage supplication — asking God for help and provision — and confession if needed.",
                "Psalms of trust such as Psalm 23 or Psalm 27 comfort those who feel hopeless.",
              ],
              answer:
                "Supplication and trust; Psalms like Psalm 23 remind us God cares for us like a shepherd",
            },
            commonMistakes: [
              "Thinking prayer is only asking for things — it includes worship, thanks and confession",
              "Thinking God only hears long prayers — sincerity matters more than length",
              "Thinking we must hide bad feelings from God — the Psalms show we can be honest with Him",
            ],
            realLifeLink:
              "In Kenyan churches, the Psalms are sung in Kiswahili and English during worship. Many believers keep a 'prayer journal' or memorise a favourite psalm to pray when facing exams, illness or family problems.",
            diagrams: [prayerTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prayer",
              statement:
                "Communicating with God in worship, confession, thanksgiving and request, through Jesus Christ.",
            },
            {
              kind: "principle",
              title: "Honest prayer",
              statement:
                "The Psalms teach that God welcomes every honest emotion — joy, anger, sorrow and doubt.",
            },
            {
              kind: "principle",
              title: "Daily prayer",
              statement:
                "Prayer is a daily relationship with God, not only a church activity.",
            },
          ],
          questions: [
            q1(
              "cre6b-prayer-01",
              "foundation",
              "What is prayer?",
              mcq(
                [
                  "A list of rules for church",
                  "Talking to God — worshipping, thanking, confessing and asking Him",
                  "A kind of hymn only",
                  "Reading the Bible silently",
                ],
                1,
              ),
              "Talking to God — worshipping, thanking, confessing and asking Him",
              [
                "Prayer is communication with God in all its forms.",
                "Recall the definition of prayer.",
              ],
            ),
            q1(
              "cre6b-prayer-02",
              "foundation",
              "Study the table. Which type of prayer is 'giving thanks for what God has done'?",
              mcq(["Adoration", "Confession", "Thanksgiving", "Supplication"], 2),
              "Thanksgiving",
              [
                "Thanksgiving is giving thanks for God's gifts and blessings.",
                "Recall the types of prayer.",
              ],
              table(
                ["Type of prayer", "What it is"],
                [
                  ["Adoration", "Praising God for who He is"],
                  ["Confession", "Admitting our sins and asking forgiveness"],
                  ["Thanksgiving", "Giving thanks for God's gifts and blessings"],
                  ["Supplication", "Asking God for what we need"],
                ],
                "Types of prayer",
              ),
            ),
            q1(
              "cre6b-prayer-03",
              "foundation",
              "What is confession in prayer?",
              mcq(
                [
                  "Telling everyone your secrets",
                  "Admitting our sins to God and asking for forgiveness",
                  "Making a public announcement",
                  "Repeating the same words many times",
                ],
                1,
              ),
              "Admitting our sins to God and asking for forgiveness",
              [
                "Confession is honestly admitting sin to God and seeking His pardon.",
                "Recall what confession means.",
              ],
            ),
            q1(
              "cre6b-prayer-04",
              "foundation",
              "What are the Psalms?",
              mcq(
                [
                  "A book of laws",
                  "The 150 songs and prayers of the Bible expressing every human emotion before God",
                  "Stories about kings only",
                  "A type of bread",
                ],
                1,
              ),
              "The 150 songs and prayers of the Bible expressing every human emotion before God",
              [
                "The Psalms are Israel's prayer-book — songs covering praise, sorrow, trust and lament.",
                "Recall what the Psalms are.",
              ],
            ),
            q1(
              "cre6b-prayer-06",
              "foundation",
              "What does 'supplication' mean in prayer?",
              mcq(
                [
                  "Praising God loudly",
                  "Asking God for what we need, for ourselves or others",
                  "Confessing sins",
                  "Singing hymns",
                ],
                1,
              ),
              "Asking God for what we need, for ourselves or others",
              [
                "Supplication is asking — for our needs or interceding for others.",
                "Recall the meaning of supplication.",
              ],
            ),
            q1(
              "cre6b-prayer-07",
              "foundation",
              "What is 'intercession' in prayer?",
              mcq(
                [
                  "Praying only for yourself",
                  "Praying on behalf of others — asking God to help them",
                  "Repeating words without thinking",
                  "Singing without words",
                ],
                1,
              ),
              "Praying on behalf of others — asking God to help them",
              [
                "Intercession is praying for others — family, friends, the sick, leaders and enemies.",
                "Recall what intercession means.",
              ],
            ),
            bq({
              key: "cre6b-prayer-08",
              difficulty: "foundation",
              prompt: "State two purposes of prayer.",
              answer: text([
                "to worship and praise god; to thank him; to confess sins; to ask for help and needs; to grow in relationship with god",
                "worship; thanksgiving; confession; asking for needs",
              ]),
              finalAnswer:
                "Worship, thanksgiving, confession and asking God for what we need",
              steps: [
                [
                  "Name one purpose such as worship or confession.",
                  "First purpose.",
                  "B1",
                ],
                [
                  "Name a second such as thanksgiving or asking for needs.",
                  "Second purpose.",
                  "B1",
                ],
              ],
              notes: ["Accept any two correct purposes of prayer."],
            }),
            q1(
              "cre6b-prayer-10",
              "foundation",
              "What did Jesus teach about praying in private versus publicly?",
              mcq(
                [
                  "Prayer must always be loud",
                  "Prayer should be sincere to God, not performed to impress people",
                  "Only men may pray",
                  "Public prayer is forbidden",
                ],
                1,
              ),
              "Prayer should be sincere to God, not performed to impress people",
              [
                "Jesus warned against praying to be seen; sincerity matters more than display.",
                "Recall Jesus' teaching on prayer.",
              ],
            ),
            bq({
              key: "cre6b-prayer-11",
              difficulty: "standard",
              prompt:
                "A Psalm says, 'Why are you cast down, O my soul?' Explain what this shows about how we can pray.",
              answer: text([
                "we can be completely honest with god, even about sadness and doubt; the psalms show prayer includes lament and questions, not only happy words",
                "we can bring all our feelings — even sorrow and questioning — honestly to god",
              ]),
              finalAnswer:
                "Prayer can be completely honest — we may bring sadness, doubt and questions to God, as the Psalms show",
              steps: [
                [
                  "The psalm expresses honest sorrow and questioning.",
                  "What the line shows.",
                  "M1",
                ],
                [
                  "God welcomes honest prayer — we do not need to pretend.",
                  "Lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-prayer-12",
              "standard",
              "What is 'lament' as used in the Psalms?",
              mcq(
                [
                  "A type of food",
                  "Honest crying out to God in sorrow, pain or trouble",
                  "A loud argument",
                  "A silent prayer only",
                ],
                1,
              ),
              "Honest crying out to God in sorrow, pain or trouble",
              [
                "Lament psalms pour out grief and trouble honestly before God.",
                "Recall what lament means.",
              ],
            ),
            q1(
              "cre6b-prayer-13",
              "standard",
              "Why is it important that the Psalms express anger and sorrow?",
              mcq(
                [
                  "Because anger is always good",
                  "Because it shows we can bring every honest emotion to God instead of hiding it",
                  "Because God gets angry too",
                  "Because sorrow should be avoided",
                ],
                1,
              ),
              "Because it shows we can bring every honest emotion to God instead of hiding it",
              [
                "The Psalms legitimise honest prayer — God knows our hearts and welcomes truth.",
                "Explain the significance.",
              ],
            ),
            bq({
              key: "cre6b-prayer-14",
              difficulty: "standard",
              prompt:
                "Describe a good way to pray every day, using at least two elements.",
              answer: text([
                "pray privately and sincerely each day; include adoration or thanksgiving, confession of sins, and requests for needs; also pray with family or in church",
                "daily private prayer with worship, thanks, confession and requests; also pray with others",
              ]),
              finalAnswer:
                "Daily private prayer with worship, confession and requests, plus praying with others",
              steps: [
                [
                  "Pray daily and privately, sincerely to God.",
                  "Habit.",
                  "B1",
                ],
                [
                  "Include adoration, confession, thanksgiving and supplication.",
                  "Content.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6b-prayer-15",
              "standard",
              "What does Psalm 23 teach about God?",
              mcq(
                [
                  "God is far away and uncaring",
                  "God cares for us like a shepherd cares for sheep — providing, guiding and protecting",
                  "God only helps shepherds",
                  "God wants us to be sheep forever",
                ],
                1,
              ),
              "God cares for us like a shepherd cares for sheep — providing, guiding and protecting",
              [
                "Psalm 23 pictures God as a loving shepherd who provides, guides and protects His people.",
                "Recall Psalm 23.",
              ],
            ),
            bq({
              key: "cre6b-prayer-17",
              difficulty: "standard",
              prompt:
                "Your friend says, 'Prayer is boring because I always ask for things.' How would you respond using what you know about prayer?",
              answer: text([
                "prayer is not only asking — it includes adoration, thanksgiving and confession; we can praise god, thank him for blessings and admit our sins, not only make requests",
                "remind them prayer includes worship, thanks and confession, not just requests",
              ]),
              finalAnswer:
                "Prayer includes more than asking — we also worship, thank and confess to God",
              steps: [
                [
                  "Prayer has many forms beyond requests.",
                  "Broaden the view.",
                  "M1",
                ],
                [
                  "Name adoration, thanksgiving and confession as examples.",
                  "Examples.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-prayer-18",
              "standard",
              "What does it mean that prayer is made possible 'through Jesus Christ'?",
              mcq(
                [
                  "Jesus writes our prayers for us",
                  "Jesus opened the way to the Father — through Him we can approach God",
                  "Jesus answers every prayer instantly",
                  "Only Jesus may pray",
                ],
                1,
              ),
              "Jesus opened the way to the Father — through Him we can approach God",
              [
                "Jesus is the mediator — through His death and resurrection, believers can come to God in prayer.",
                "Explain access through Christ.",
              ],
            ),
            q1(
              "cre6b-prayer-19",
              "standard",
              "Why do Christians memorise verses or psalms?",
              mcq(
                [
                  "To show off",
                  "To have God's word ready in hard times — for comfort, guidance and prayer",
                  "To sell them later",
                  "Memorising is forbidden",
                ],
                1,
              ),
              "To have God's word ready in hard times — for comfort, guidance and prayer",
              [
                "Memorised scripture strengthens faith and is available when we need encouragement or guidance.",
                "Reason about memorising scripture.",
              ],
            ),
            q1(
              "cre6b-prayer-20",
              "standard",
              "Read the passage. What does this psalm show about honest prayer?",
              mcq(
                [
                  "That we must only pray happy thoughts",
                  "That we may cry out to God honestly in pain and still end in trust",
                  "That prayers must be long",
                  "That God ignores sad prayers",
                ],
                1,
              ),
              "That we may cry out to God honestly in pain and still end in trust",
              [
                "The psalm moves from lament to trust — honest prayer can end in faith.",
                "Interpret the psalm's honesty.",
               ],
              passage(
                "prose",
                [
                  "My God, my God, why have You forsaken me? Why are You so far from saving me?",
                  "Yet I trust in You; You are my God.",
                ],
                { title: "An honest prayer" },
              ),
            ),
            q1(
              "cre6b-prayer-21",
              "advanced",
              "A student prays the same memorised words every day and says 'prayer is boring'. How would you advise them?",
              mcq(
                [
                  "They should stop praying",
                  "Prayer is relationship, not repetition — talk to God honestly about your day, feelings and needs",
                  "They should only pray in church",
                  "God does not hear boring prayers",
                ],
                1,
              ),
              "Prayer is relationship, not repetition — talk to God honestly about your day, feelings and needs",
              [
                "Authentic prayer is conversation with God — honest, varied and personal, not mechanical repetition.",
                "Evaluate the student's view of prayer.",
              ],
            ),
            bq({
              key: "cre6b-prayer-22",
              difficulty: "advanced",
              prompt:
                "Compare adoration, confession and supplication. Why does a balanced prayer life need all three?",
              answer: text([
                "adoration worships god for who he is; confession admits sin and seeks forgiveness; supplication asks for needs; together they form a complete relationship — honouring god, being cleansed and depending on him",
                "adoration honours god; confession cleanses us; supplication depends on god — all three are needed for whole prayer",
              ]),
              finalAnswer:
                "Adoration honours God, confession cleanses us, supplication depends on Him — a balanced prayer life needs all three",
              steps: [
                [
                  "Define two of the three: adoration, confession, supplication.",
                  "Definitions.",
                  "M1",
                ],
                [
                  "Explain that together they form complete relationship with God.",
                  "Balance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-prayer-23",
              "advanced",
              "Why might it be spiritually healthy to pray the Psalms rather than only our own words?",
              mcq(
                [
                  "Because our own words are always wrong",
                  "Because the Psalms give God-honouring language for every emotion and connect us to centuries of worshippers",
                  "Because memorising is easier than thinking",
                  "It is not healthier — we should never use the Psalms",
                ],
                1,
              ),
              "Because the Psalms give God-honouring language for every emotion and connect us to centuries of worshippers",
              [
                "The Psalms offer tested, God-inspired words for joy, grief, anger and trust — joining the prayer of the church across time.",
                "Evaluate praying the Psalms.",
              ],
            ),
            bq({
              key: "cre6b-prayer-24",
              difficulty: "advanced",
              prompt:
                "Jesus said, 'When you pray, do not be like the hypocrites who love to pray standing in the synagogues.' Evaluate what Jesus values in prayer.",
              answer: text([
                "jesus values sincerity and private devotion over public display; prayer is about the heart's relationship with god, not earning human praise; go into your room, close the door and pray to your father who is unseen",
                "sincere private prayer to god matters more than public performance",
              ]),
              finalAnswer:
                "Jesus values sincere, private prayer to God over public display — prayer is about the heart, not human praise",
              steps: [
                [
                  "Jesus criticised praying to be seen by others.",
                  "The criticism.",
                  "M1",
                ],
                [
                  "He commends private, sincere prayer to the Father who sees in secret.",
                  "The value.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "worship-in-church",
          title: "Worship in the Church",
          summary:
            "Understand what worship is, its elements in the church service, and how Christians live lives of worship.",
          lesson: {
            objectives: [
              "Define worship and distinguish it from singing alone",
              "Describe the elements of a typical church service of worship",
              "Explain worship 'in spirit and in truth'",
              "Relate worship to daily Christian living",
            ],
            explanation: [
              "Worship is giving honour, praise and devotion to God. It is broader than singing — worship includes prayer, reading and listening to God's word, giving offerings, confessing sin and living obedient lives. Singing praises God, but worship is the whole life offered to Him. The Bible calls believers to 'worship in spirit and in truth' — with sincerity of heart, not mere outward routine.",
              "A typical Christian service of worship includes several elements: gathering and praising God through hymns and songs; praying together; reading and preaching God's word; confessing sin and receiving assurance of forgiveness; taking up offerings for God's work; and sending out to live as witnesses. Different denominations order these differently, but all centre on honouring God.",
              "Worship 'in spirit and in truth' means engaging the whole person — heart, mind and will — not going through motions. It means worshipping God as He truly is (truth) with genuine devotion (spirit). External forms matter, but they are empty without sincere hearts.",
              "Worship does not end when the service ends. Romans 12 calls believers to offer their bodies as 'living sacrifices' — the daily choices of honesty, kindness, forgiveness and service are worship too. Christians worship in church together and in daily life by honouring God in all they do.",
            ],
            keyFacts: [
              {
                title: "Worship",
                statement:
                  "Giving honour, praise and devotion to God — broader than singing alone.",
              },
              {
                title: "In spirit and in truth",
                statement:
                  "Worshipping God with sincere hearts and according to who He truly is.",
              },
              {
                title: "Service elements",
                statement:
                  "Praises, prayer, God's word, confession, offerings and sending out.",
              },
              {
                title: "Living sacrifice",
                statement:
                  "Daily obedience and service offered to God as worship.",
              },
            ],
            workedExample: {
              problem:
                "A visitor says, 'Worship is just singing hymns in church.' How would you correct them?",
              steps: [
                "Worship includes prayer, hearing God's word, giving offerings, confession and daily obedience — not only singing.",
              ],
              answer:
                "Worship is the whole life offered to God — singing is only one part of it",
            },
            commonMistakes: [
              "Thinking worship only happens in church on Sunday",
              "Thinking singing alone is worship — worship includes prayer, word and obedient living",
              "Thinking different denominations' orders of service are 'wrong' — forms vary, sincerity is what matters",
            ],
            realLifeLink:
              "Kenyan churches worship with rich music — hymns in English and Kiswahili, gospel songs, drums and keyboards. Many churches hold midweek 'prayer and worship' meetings, and families worship together at home.",
            diagrams: [
              flow(
                "Elements of a service of worship",
                [
                  ["Gathering and praises", "Singing and praising God together"],
                  ["Prayer", "Confession, thanksgiving and intercession"],
                  ["God's word", "Reading and preaching the Bible"],
                  ["Offerings", "Giving to support God's work"],
                  ["Sending out", "Living as witnesses in daily life"],
                ],
                { caption: "A typical order of worship" },
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Worship",
              statement:
                "Giving honour, praise and devoted obedience to God in all of life.",
            },
            {
              kind: "principle",
              title: "Spirit and truth",
              statement:
                "Worship must be sincere in heart and truthful about who God is.",
            },
            {
              kind: "principle",
              title: "Living sacrifice",
              statement:
                "Daily obedience — honesty, kindness, service — is worship offered to God.",
            },
          ],
          questions: [
            q1(
              "cre6b-worship-01",
              "foundation",
              "What is worship?",
              mcq(
                [
                  "Only singing hymns",
                  "Giving honour, praise and devotion to God",
                  "Building a church",
                  "Reading the Bible once a year",
                ],
                1,
              ),
              "Giving honour, praise and devotion to God",
              [
                "Worship is honouring God with praise, devotion and obedience.",
                "Recall the definition of worship.",
              ],
            ),
            q1(
              "cre6b-worship-02",
              "foundation",
              "Which of these is NOT part of worship?",
              mcq(
                ["Praying together", "Listening to God's word", "Giving offerings", "Competing to be the best singer"],
                3,
              ),
              "Competing to be the best singer",
              [
                "Worship is devotion to God, not competition for human recognition.",
                "Identify what is not worship.",
              ],
            ),
            q1(
              "cre6b-worship-04",
              "foundation",
              "Which element of a church service involves confessing sin and receiving forgiveness?",
              mcq(
                ["The sermon", "Confession and assurance of forgiveness", "The offertory", "The benediction"],
                1,
              ),
              "Confession and assurance of forgiveness",
              [
                "Services include a time of confessing sin and hearing God's forgiveness.",
                "Recall the element.",
              ],
            ),
            q1(
              "cre6b-worship-05",
              "foundation",
              "What are 'offerings' in a church service?",
              mcq(
                [
                  "Free bread given to children",
                  "Gifts of money or goods given to support God's work",
                  "Prayer requests written on paper",
                  "Songs sung without words",
                ],
                1,
              ),
              "Gifts of money or goods given to support God's work",
              [
                "Offerings are gifts given to support the church's ministry and mission.",
                "Recall what offerings are.",
              ],
            ),
            q1(
              "cre6b-worship-06",
              "foundation",
              "According to Romans 12, what should believers offer to God as a 'living sacrifice'?",
              mcq(
                ["Their money only", "Their whole lives — bodies offered in daily obedience and service", "Their houses", "Their silence"],
                1,
              ),
              "Their whole lives — bodies offered in daily obedience and service",
              [
                "A living sacrifice is the daily life of obedience offered to God.",
                "Recall the living sacrifice.",
              ],
            ),
            q1(
              "cre6b-worship-07",
              "foundation",
              "Why do churches sing praises together?",
              mcq(
                [
                  "Because it is a legal requirement",
                  "To worship and honour God together as His people",
                  "To fill time",
                  "Because songs are easier than prayer",
                ],
                1,
              ),
              "To worship and honour God together as His people",
              [
                "Corporate singing is an act of united worship and praise to God.",
                "Recall the purpose of praise singing.",
              ],
            ),
            bq({
              key: "cre6b-worship-08",
              difficulty: "foundation",
              prompt: "State two elements found in a typical Christian service of worship.",
              answer: text([
                "singing praises; prayer; reading and preaching the bible; confession; offerings; sending out",
                "praises, prayer, god's word, confession, offerings",
              ]),
              finalAnswer:
                "Praises/singing, prayer, the preaching of God's word, confession and offerings",
              steps: [
                [
                  "Name one element such as singing praises or prayer.",
                  "First element.",
                  "B1",
                ],
                [
                  "Name a second such as the sermon, confession or offerings.",
                  "Second element.",
                  "B1",
                ],
              ],
              notes: ["Accept any two elements of a worship service."],
            }),
            q1(
              "cre6b-worship-09",
              "foundation",
              "Is worship only for Sundays in church?",
              mcq(
                [
                  "Yes, only Sundays",
                  "No — worship is daily living that honours God in everything we do",
                  "Only on holidays",
                  "Only for adults",
                ],
                1,
              ),
              "No — worship is daily living that honours God in everything we do",
              [
                "Worship continues every day through obedience, honesty, kindness and service.",
                "Recall the scope of worship.",
              ],
            ),
            bq({
              key: "cre6b-worship-11",
              difficulty: "standard",
              prompt:
                "Explain why different churches may order their services differently yet all truly worship God.",
              answer: text([
                "the forms and order of worship vary between denominations but what matters is sincere worship of the true god; as long as the service centres on god's word, prayer and honouring him, it is genuine worship",
                "forms differ but sincere heart worship of god is what counts",
              ]),
              finalAnswer:
                "Forms vary between churches, but sincere worship centred on God and His word is genuine worship",
              steps: [
                [
                  "Churches have different traditions and orders of service.",
                  "Forms vary.",
                  "M1",
                ],
                [
                  "What matters is worshipping the true God with sincere hearts.",
                  "What counts.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-worship-12",
              "standard",
              "What does it mean to 'send out' at the end of a worship service?",
              mcq(
                [
                  "Leaving quickly to avoid traffic",
                  "Going back into daily life to live as witnesses of Christ",
                  "Going home to sleep",
                  "Going to another church",
                ],
                1,
              ),
              "Going back into daily life to live as witnesses of Christ",
              [
                "The sending out commissions believers to carry worship into everyday life.",
                "Recall the sending out.",
              ],
            ),
            q1(
              "cre6b-worship-13",
              "standard",
              "Read the passage. What does 'living sacrifices' mean for Christians?",
              mcq(
                [
                  "Giving up everything and living in poverty",
                  "Offering our daily lives to God through obedience, honesty, kindness and service",
                  "Killing animals in church",
                  "Only worshipping on special days",
                ],
                1,
              ),
              "Offering our daily lives to God through obedience, honesty, kindness and service",
              [
                "A living sacrifice is the everyday life of obedience offered to God.",
                "Interpret the phrase.",
               ],
              passage(
                "prose",
                [
                  "I appeal to you, therefore, brothers and sisters, by the mercies of God, to present your bodies as a living sacrifice, holy and acceptable to God, which is your spiritual worship.",
                  "Do not be conformed to this world, but be transformed by the renewal of your mind.",
                ],
                { title: "Romans 12:1-2" },
              ),
            ),
            bq({
              key: "cre6b-worship-14",
              difficulty: "standard",
              prompt:
                "A person attends church every Sunday but lives dishonestly all week. Is their worship complete? Explain.",
              answer: text([
                "no — worship is not only the sunday service; true worship continues in daily obedience; dishonesty contradicts the worship offered in church; worship must be in spirit and in truth, including how we live",
                "worship includes daily living; sunday worship without honest living is incomplete",
              ]),
              finalAnswer:
                "No — true worship includes daily obedience; Sunday worship without honest living is incomplete",
              steps: [
                [
                  "Worship includes the whole life offered to God, not only the service.",
                  "Scope of worship.",
                  "M1",
                ],
                [
                  "Dishonest living contradicts the worship of Sunday — worship must be in truth.",
                  "Consistency needed.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-worship-15",
              "standard",
              "What does it mean to worship 'in truth'?",
              mcq(
                [
                  "Saying whatever we think is true",
                  "Worshipping God according to who He really is, as revealed in the Bible",
                  "Only worshipping facts and figures",
                  "Never admitting doubt",
                ],
                1,
              ),
              "Worshipping God according to who He really is, as revealed in the Bible",
              [
                "Truth means worshipping the real God — Father, Son and Holy Spirit — not a made-up idea of God.",
                "Explain 'in truth'.",
              ],
            ),
            q1(
              "cre6b-worship-16",
              "standard",
              "Why is corporate worship (worshipping together) important?",
              mcq(
                [
                  "Because it is mandatory by law",
                  "Because it unites believers as one body, encourages faith and honours God together",
                  "Because it is easier than worshipping alone",
                  "Because God only hears group prayers",
                ],
                1,
              ),
              "Because it unites believers as one body, encourages faith and honours God together",
              [
                "Corporate worship builds unity, mutual encouragement and shared honour of God.",
                "Recall the value of worship together.",
              ],
            ),
            bq({
              key: "cre6b-worship-17",
              difficulty: "standard",
              prompt:
                "Name three ways Christians can worship God outside the church building.",
              answer: text([
                "praying daily; reading and obeying the bible; honest work and kindness; helping the needy; singing praises at home; giving generously",
                "daily prayer; bible reading and obedience; acts of kindness and service",
              ]),
              finalAnswer:
                "Daily prayer, reading and obeying God's word, and acts of kindness and service",
              steps: [
                [
                  "Name one way such as daily prayer or Bible reading.",
                  "First way.",
                  "B1",
                ],
                [
                  "Name two more such as acts of kindness, singing at home or giving.",
                  "Two more ways.",
                  "B1",
                ],
              ],
              notes: ["Accept any three valid ways of daily worship."],
            }),
            q1(
              "cre6b-worship-19",
              "standard",
              "What is 'confession' during a worship service for?",
              mcq(
                [
                  "To embarrass the congregation",
                  "To admit sin honestly before God and receive His forgiveness",
                  "To announce birthdays",
                  "To collect money",
                ],
                1,
              ),
              "To admit sin honestly before God and receive His forgiveness",
              [
                "Confession in worship clears the way for receiving God's forgiveness and grace.",
                "Recall the purpose of confession.",
              ],
            ),
            q1(
              "cre6b-worship-20",
              "standard",
              "Why should worshippers prepare their hearts before the service?",
              mcq(
                [
                  "Because the pastor demands it",
                  "Because worship 'in spirit and in truth' requires sincere hearts, not just presence",
                  "Because preparation is a tradition only",
                  "Because God cannot hear unprepared hearts",
                ],
                1,
              ),
              "Because worship 'in spirit and in truth' requires sincere hearts, not just presence",
              [
                "Worship is about the heart — preparation makes the service genuine rather than routine.",
                "Reason about preparation.",
              ],
            ),
            q1(
              "cre6b-worship-21",
              "advanced",
              "A critic says, 'Church services are just rituals with no meaning.' Using 'spirit and truth', respond.",
              mcq(
                [
                  "The critic is right — rituals are empty",
                  "Rituals have meaning when done with sincere hearts worshipping the true God; form without sincerity is empty, but form with devotion is genuine worship",
                  "All rituals are forbidden by God",
                  "Only private prayer counts as worship",
                ],
                1,
              ),
              "Rituals have meaning when done with sincere hearts worshipping the true God; form without sincerity is empty, but form with devotion is genuine worship",
              [
                "The critic half-right: outward form alone is empty, but form filled with sincere devotion is true worship.",
                "Evaluate the criticism.",
              ],
            ),
            bq({
              key: "cre6b-worship-22",
              difficulty: "advanced",
              prompt:
                "Explain how a believer's honesty at school or work can be an act of worship.",
              answer: text([
                "worship is offering our whole lives to god; honesty, doing good work and treating people rightly honour god as we would in church; our daily choices are a 'living sacrifice' — spiritual worship",
                "daily honesty and service honour god as a living sacrifice — worship continues outside church",
              ]),
              finalAnswer:
                "Honesty and good work honour God daily — they are a living sacrifice, which is spiritual worship",
              steps: [
                [
                  "Worship is the whole life offered to God, not only church activities.",
                  "Scope.",
                  "M1",
                ],
                [
                  "Honest work and kindness are daily acts of worship — a living sacrifice.",
                  "Application.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6b-worship-23",
              "advanced",
              "Compare 'worship in spirit' with 'worship in truth'. Why does God require both?",
              mcq(
                [
                  "They mean the same thing",
                  "Spirit = sincere devotion from the heart; truth = worshipping God as He really is — both are needed: sincere hearts worshipping the real God",
                  "Spirit means loud singing; truth means reading quietly",
                  "Truth means never feeling emotions",
                ],
                1,
              ),
              "Spirit = sincere devotion from the heart; truth = worshipping God as He really is — both are needed: sincere hearts worshipping the real God",
              [
                "Sincerity without truth could worship a false idea of God; truth without spirit is cold ritual.",
                "Compare the two requirements.",
              ],
            ),
            bq({
              key: "cre6b-worship-24",
              difficulty: "advanced",
              prompt:
                "A church plans its service as: praises, confession, sermon, offerings, prayer, sending out. Evaluate this order as a complete act of worship.",
              answer: text([
                "the order is balanced — it begins with praise, addresses sin through confession, feeds believers with god's word, responds with giving, communes in prayer and sends believers out to live for christ; it covers the whole arc of worship from adoration to mission",
                "the order covers adoration, confession, the word, giving, prayer and mission — a complete worship",
              ]),
              finalAnswer:
                "The order is complete — it moves from praise through confession, God's word, giving and prayer to being sent out in witness",
              steps: [
                [
                  "Identify what each part does: praise (adoration), confession (forgiveness), sermon (word), offerings (giving).",
                  "First half.",
                  "M1",
                ],
                [
                  "Prayer communes with God and sending out commissions daily worship — the service is complete.",
                  "Second half.",
                  "A1",
                ],
              ],
              notes: [
                "Accept an evaluation noting the balance of adoration, word, response and mission.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
