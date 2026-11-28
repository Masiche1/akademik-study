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

/* KICD Grade 4 Christian Religious Education — expansion strand 2.
 * Covers NEW topics not in "God Our Creator" or "Jesus Christ and His
 * Message": Moses and the Exodus, David the shepherd king, the prophets
 * Elijah and Jonah, prayer, and the church service.
 * Question keys are prefixed "cre4b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const plaguesTable = table(
  ["Event", "What happened"],
  [
    ["Birth of Moses", "Moses was put in a basket on the Nile and found by Pharaoh's daughter"],
    ["Burning bush", "God spoke to Moses and told him to lead Israel out of Egypt"],
    ["Ten plagues", "God sent ten plagues because Pharaoh would not let God's people go"],
    ["Passover", "Israelite families marked their doors so the destroyer would pass over"],
    ["Red Sea", "God parted the Red Sea and Israel crossed on dry ground"],
    ["Manna", "God sent bread from heaven each morning during the journey"],
    ["Ten Commandments", "God gave Moses stone tablets on Mount Sinai"],
  ],
  "The story of Moses and the Exodus",
);

const exodusFlow = flow(
  "The journey of the Exodus",
  [
    ["Egypt", "God told Moses to lead His people out of slavery in Egypt"],
    ["Red Sea", "Israel crossed the sea on dry ground, escaping Pharaoh's army"],
    ["Sinai", "Moses received the Ten Commandments on Mount Sinai"],
    ["Promised Land", "After forty years, Joshua led the people into the land God promised"],
  ],
  { caption: "From slavery in Egypt to the Promised Land" },
);

const davidTable = table(
  ["Event", "What happened"],
  [
    ["Shepherd boy", "David was the youngest son of Jesse and kept his father's sheep"],
    ["Samuel anoints David", "The prophet Samuel poured oil on David's head; he would be king"],
    ["David and Goliath", "David defeated the giant Goliath with a sling and a stone"],
    ["Fleeing from Saul", "King Saul became jealous and David hid in caves and wilderness"],
    ["King of Israel", "David became king of all Israel and brought the ark to Jerusalem"],
    ["A man after God's heart", "God loved David because he trusted and obeyed Him"],
  ],
  "The life of David",
);

const prophetsTable = table(
  ["Prophet", "What happened in his story"],
  [
    ["Elijah", "He challenged King Ahab, called down fire from heaven, and was taken to heaven in a chariot of fire"],
    ["Jonah", "He ran from God's call to Nineveh, was swallowed by a great fish, then preached and the people repented"],
  ],
  "Two prophets of the Old Testament",
);

const prayerTypesTable = table(
  ["Type of prayer", "What we do"],
  [
    ["Adoration and praise", "Worship God for who He is — great, holy and loving"],
    ["Thanksgiving", "Thank God for His gifts, blessings and answered prayers"],
    ["Confession", "Admit our sins and ask God to forgive us"],
    ["Petition", "Ask God for what we need, such as health or food"],
    ["Intercession", "Pray for other people who need God's help"],
  ],
  "Types of prayer",
);

const churchServiceFlow = flow(
  "A typical church service",
  [
    ["Gathering and praise", "People sing hymns and worship songs to praise God"],
    ["Prayers", "The congregation prays together, led by the pastor or leaders"],
    ["Bible reading", "God's word is read from the Bible"],
    ["Sermon", "The pastor preaches and teaches from God's word"],
    ["Offering", "The congregation gives gifts of money to support God's work"],
    ["Sending out", "The people leave to live as Christians in the world"],
  ],
  { caption: "What happens during a church service" },
);

/* ------------------------------------------------------------------ */
/* Strand: Bible Heroes and Christian Practice                         */
/* ------------------------------------------------------------------ */

export const cre4ExpandB: StrandSeed = {
  slug: "bible-heroes-and-christian-practice",
  title: "Bible Heroes and Christian Practice",
  subStrands: [
    {
      slug: "old-testament-heroes",
      title: "Heroes of the Old Testament",
      description:
        "Learn the stories of Moses, David, Elijah and Jonah — how God used ordinary people to do great things.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "moses-and-exodus",
          title: "Moses and the Exodus",
          summary:
            "Tell the story of how God rescued His people from slavery in Egypt through Moses and led them to the Promised Land.",
          lesson: {
            objectives: [
              "Recall the main events in the life of Moses",
              "Explain how God rescued Israel from Egypt",
              "Describe what the Ten Commandments mean",
            ],
            explanation: [
              "Moses was born to Hebrew parents in Egypt at a time when Pharaoh ordered all baby boys to be killed. His mother hid him for three months, then placed him in a basket among the reeds of the Nile River. Pharaoh's daughter found the baby, took pity on him and raised him in the palace as her own son.",
              "As a young man Moses saw an Egyptian beating a Hebrew slave and killed the Egyptian. Fearing Pharaoh, Moses fled to Midian, where he married Zipporah and worked as a shepherd. One day God spoke to him from a burning bush that was not consumed by fire. God told Moses: 'I am who I am' and commanded him to go back to Egypt and lead God's people out of slavery.",
              "Moses went to Pharaoh and demanded freedom for the Israelites, but Pharaoh refused. God sent ten plagues on Egypt — including water turning to blood, darkness and the death of the firstborn. On the night of the last plague, Israelite families marked their doors with lamb's blood so the destroyer would 'pass over' them. That night the Israelites left Egypt — this is called the Exodus.",
              "At the Red Sea, God parted the waters so the people crossed on dry ground, while Pharaoh's army was drowned. In the wilderness God fed them with manna from heaven and gave water from a rock. On Mount Sinai, God gave Moses two stone tablets written with the Ten Commandments — God's rules for living. After forty years of wandering, Joshua led the people into the Promised Land.",
            ],
            keyFacts: [
              {
                title: "Moses",
                statement: "The man God chose to lead His people out of slavery in Egypt.",
              },
              {
                title: "Exodus",
                statement: "The great journey of God's people out of Egypt to freedom.",
              },
              {
                title: "Passover",
                statement: "The night God 'passed over' marked houses and freed Israel.",
              },
              {
                title: "Ten Commandments",
                statement: "Ten rules from God given to Moses on Mount Sinai.",
              },
              {
                title: "Manna",
                statement: "Bread from heaven God sent each morning in the wilderness.",
              },
            ],
            workedExample: {
              problem:
                "Explain why the Israelites' escape from Egypt is called the Passover.",
              steps: [
                "Israelite families marked their doors with lamb's blood.",
                "God sent the last plague but 'passed over' the marked houses.",
              ],
              answer:
                "Because God passed over the houses marked with blood and spared their firstborn",
            },
            commonMistakes: [
              "Thinking Moses led the people straight to the Promised Land — they wandered forty years first",
              "Confusing the Red Sea with the Jordan River — the people crossed the Red Sea escaping Egypt",
              "Thinking Pharaoh let the people go willingly — God sent plagues until he did",
            ],
            realLifeLink:
              "Kenyan Christians remember the Exodus because it shows God hears the cries of His people and rescues them — just as He rescued His people from slavery.",
            diagrams: [plaguesTable, exodusFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "God hears and rescues",
              statement:
                "God heard the cries of His enslaved people and rescued them through Moses.",
            },
            {
              kind: "definition",
              title: "Exodus",
              statement:
                "The journey of God's people out of Egypt to the Promised Land.",
            },
          ],
          questions: [
            q1(
              "cre4b-mos-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Moses received the Ten Commandments",
                  "God sent ten plagues on Egypt because Pharaoh refused to free the Israelites",
                  "Joshua led the people into the Promised Land",
                  "David defeated the giant Goliath",
                ],
                1,
              ),
              "God sent ten plagues on Egypt because Pharaoh refused to free the Israelites",
              [
                "Pharaoh hardened his heart and God sent plagues to force him to let the people go.",
                "Recall why the plagues happened.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Burning bush", "God told Moses to lead His people out of Egypt"],
                  ["Ten plagues", "?"],
                  ["Red Sea", "Israel crossed on dry ground"],
                ],
                "The story of Moses and the Exodus",
              ),
            ),
            q1(
              "cre4b-mos-02",
              "foundation",
              "What did Moses' mother do to save him from Pharaoh's soldiers?",
              mcq(
                [
                  "She hid him in a cave",
                  "She placed him in a basket on the Nile River",
                  "She sent him to live with relatives",
                  "She dressed him as a girl",
                ],
                1,
              ),
              "She placed him in a basket on the Nile River",
              [
                "Moses' mother put him in a basket among the reeds of the Nile.",
                "Recall how baby Moses was saved.",
              ],
            ),
            q1(
              "cre4b-mos-03",
              "foundation",
              "Who found baby Moses in the basket on the river?",
              mcq(
                ["Pharaoh's daughter", "Zipporah", "Jochebed", "Miriam's mother"],
                0,
              ),
              "Pharaoh's daughter",
              [
                "Pharaoh's daughter found Moses and raised him in the palace.",
                "Recall who found Moses.",
              ],
            ),
            q1(
              "cre4b-mos-04",
              "foundation",
              "How did God speak to Moses and give him His message?",
              mcq(
                [
                  "Through a burning bush that was not consumed",
                  "Through a dream every night",
                  "Through an angel in the palace",
                  "Through writing on the wall",
                ],
                0,
              ),
              "Through a burning bush that was not consumed",
              [
                "God spoke to Moses from a burning bush at Mount Horeb.",
                "Recall how God spoke to Moses.",
              ],
            ),
            q1(
              "cre4b-mos-05",
              "foundation",
              "What did God tell Moses His name was?",
              mcq(
                [
                  "'The Great One'",
                  "'I am who I am'",
                  "'The King of Egypt'",
                  "'The Voice of Thunder'",
                ],
                1,
              ),
              "'I am who I am'",
              [
                "God told Moses His name is 'I am who I am'.",
                "Recall God's answer to Moses.",
              ],
            ),
            q1(
              "cre4b-mos-06",
              "foundation",
              "How many plagues did God send on Egypt?",
              mcq(["Five", "Seven", "Ten", "Twelve"], 2),
              "Ten",
              [
                "God sent ten plagues on Egypt.",
                "Recall the number of plagues.",
              ],
            ),
            q1(
              "cre4b-mos-07",
              "foundation",
              "What did Israelite families put on their doors on the night of the last plague?",
              mcq(
                [
                  "Red paint",
                  "Lamb's blood",
                  "A cross of salt",
                  "A silver coin",
                ],
                1,
              ),
              "Lamb's blood",
              [
                "They marked their doors with lamb's blood so the destroyer would pass over.",
                "Recall the sign on the doors.",
              ],
            ),
            q1(
              "cre4b-mos-08",
              "foundation",
              "What is the name of the night God 'passed over' the marked houses and freed Israel?",
              mcq(
                ["The Day of Atonement", "Passover", "Pentecost", "Sabbath"],
                1,
              ),
              "Passover",
              [
                "It is called Passover because God passed over the marked houses.",
                "Recall the name of the night.",
              ],
            ),
            q1(
              "cre4b-mos-09",
              "foundation",
              "What food did God send from heaven each morning for the Israelites in the wilderness?",
              mcq(
                ["Quail only", "Manna", "Bread baked by angels", "Dates and figs"],
                1,
              ),
              "Manna",
              [
                "God sent manna, a bread-like food, each morning.",
                "Recall the food God provided.",
              ],
            ),
            q1(
              "cre4b-mos-10",
              "foundation",
              "On which mountain did God give Moses the Ten Commandments?",
              mcq(["Mount Carmel", "Mount Sinai", "Mount Zion", "Mount Tabor"], 1),
              "Mount Sinai",
              [
                "God gave the Ten Commandments to Moses on Mount Sinai.",
                "Recall the mountain.",
              ],
            ),
            bq({
              key: "cre4b-mos-11",
              difficulty: "standard",
              prompt:
                "Explain why Moses ran away to Midian before God called him.",
              answer: text([
                "he killed an egyptian who was beating a hebrew slave and feared pharaoh's punishment",
                "moses killed an egyptian and fled because pharaoh wanted to punish him",
              ]),
              finalAnswer:
                "He killed an Egyptian beating a Hebrew slave and feared Pharaoh's punishment",
              steps: [
                [
                  "Moses saw an Egyptian beating a Hebrew slave and killed him.",
                  "What Moses did.",
                  "M1",
                ],
                [
                  "Pharaoh heard of it and wanted to kill Moses, so Moses fled to Midian.",
                  "Why he ran away.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-mos-12",
              "standard",
              "What happened at the Red Sea during the Exodus?",
              mcq(
                [
                  "The sea dried up completely",
                  "God parted the waters so Israel crossed on dry ground",
                  "The people swam across with the help of fish",
                  "Pharaoh's army built a bridge",
                ],
                1,
              ),
              "God parted the waters so Israel crossed on dry ground",
              [
                "God parted the Red Sea; Israel crossed safely while Pharaoh's army was drowned.",
                "Recall what happened at the Red Sea.",
              ],
            ),
            q1(
              "cre4b-mos-13",
              "standard",
              "Why did God send the ten plagues on Egypt?",
              mcq(
                [
                  "To punish the Israelites",
                  "Because Pharaoh refused to let God's people go free",
                  "To make Egypt rich",
                  "Because the Nile River was dirty",
                ],
                1,
              ),
              "Because Pharaoh refused to let God's people go free",
              [
                "God sent the plagues to force Pharaoh to release the Israelites.",
                "Recall the reason for the plagues.",
              ],
            ),
            bq({
              key: "cre4b-mos-14",
              difficulty: "standard",
              prompt:
                "Name two ways God provided for the Israelites in the wilderness.",
              answer: text([
                "manna and water from a rock",
                "manna from heaven and water from the rock",
                "bread from heaven and water",
              ]),
              finalAnswer:
                "Manna from heaven and water from a rock",
              steps: [
                [
                  "God sent manna, bread from heaven, each morning.",
                  "First provision.",
                  "B1",
                ],
                [
                  "When water was scarce, God gave water from a rock.",
                  "Second provision.",
                  "B1",
                ],
              ],
              notes: [
                "Also accept quail (birds God sent for meat) as a provision.",
              ],
            }),
            q1(
              "cre4b-mos-15",
              "standard",
              "What are the Ten Commandments?",
              mcq(
                [
                  "Ten laws given to Moses by God on Mount Sinai",
                  "Ten rules made by Pharaoh for the slaves",
                  "Ten prayers the Israelites sang",
                  "Ten cities conquered by Joshua",
                ],
                0,
              ),
              "Ten laws given to Moses by God on Mount Sinai",
              [
                "The Ten Commandments are God's rules for living, written on stone tablets.",
                "Recall what the Ten Commandments are.",
              ],
            ),
            q1(
              "cre4b-mos-16",
              "standard",
              "Read the passage. Why do you think God chose Moses — who had fled to Midian — to lead His people?",
              mcq(
                [
                  "Because Moses was the strongest man in Egypt",
                  "Because God sees potential in people and calls them for His purposes",
                  "Because Pharaoh asked for Moses specifically",
                  "Because Moses was already a great leader",
                ],
                1,
              ),
              "Because God sees potential in people and calls them for His purposes",
              [
                "God chose a humble shepherd who had fled Egypt; He works through unlikely people.",
                "Infer the meaning of the story.",
              ],
              passage(
                "prose",
                [
                  "Moses was now eighty years old, living quietly as a shepherd in Midian. One day, while tending his father-in-law's sheep, he saw a bush burning with fire that did not consume it.",
                  "God called out from the bush: 'Moses, Moses!' When Moses answered, God said, 'Do not come near. Take off your sandals, for the place where you are standing is holy ground. I have indeed seen the misery of my people in Egypt.'",
                ],
                { title: "The burning bush" },
              ),
            ),
            bq({
              key: "cre4b-mos-17",
              difficulty: "standard",
              prompt:
                "Arrange these events of the Exodus in the correct order: crossing the Red Sea, the ten plagues, receiving the Ten Commandments, the Israelites leaving Egypt.",
              answer: text([
                "ten plagues, leaving egypt, crossing the red sea, receiving the ten commandments",
                "plagues, exodus from egypt, red sea crossing, ten commandments at sinai",
              ]),
              finalAnswer:
                "Ten plagues, leaving Egypt, crossing the Red Sea, receiving the Ten Commandments",
              steps: [
                [
                  "The plagues came first, forcing Pharaoh to release the people.",
                  "First events.",
                  "M1",
                ],
                [
                  "Then the Exodus, the Red Sea crossing, and finally the commandments at Sinai.",
                  "Remaining events in order.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-mos-18",
              "standard",
              "Who succeeded Moses as leader of God's people?",
              mcq(
                ["Joshua", "Samuel", "Aaron only", "King Saul"],
                0,
              ),
              "Joshua",
              [
                "Joshua led the people into the Promised Land after Moses died.",
                "Recall who followed Moses.",
              ],
            ),
            q1(
              "cre4b-mos-19",
              "standard",
              "Why did God give the Ten Commandments to the Israelites?",
              mcq(
                [
                  "So they would have many rules for games",
                  "To teach them how to live as God's holy people",
                  "To make the journey longer",
                  "So Pharaoh could read them",
                ],
                1,
              ),
              "To teach them how to live as God's holy people",
              [
                "The commandments show God's people how to live rightly before Him.",
                "Recall the purpose of the commandments.",
              ],
            ),
            bq({
              key: "cre4b-mos-20",
              difficulty: "advanced",
              prompt:
                "A friend says, 'The Exodus is just an old story with no meaning for us today.' Give two reasons why Christians still value the story of Moses.",
              answer: text([
                "it shows god rescues his people who call on him; the passover pointed forward to jesus the lamb of god; it teaches us to trust and obey god",
                "god hears the cries of his people and the exodus shows his faithfulness; jesus is the greater passover lamb",
              ]),
              finalAnswer:
                "It shows God rescues His people who call on Him, and it points forward to Jesus, the true Passover Lamb",
              steps: [
                [
                  "The Exodus shows God hears the cries of His people and rescues them.",
                  "First reason.",
                  "M1",
                ],
                [
                  "Jesus is the greater fulfilment — the Lamb whose blood saves, like the Passover lamb.",
                  "Second reason.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-mos-21",
              "advanced",
              "Pharaoh's heart was 'hardened' and he kept refusing to free the Israelites. What does this teach us about human nature?",
              mcq(
                [
                  "People always obey God quickly",
                  "People can stubbornly refuse God's will when they love power",
                  "Kings are always kind to slaves",
                  "God gives up on stubborn people immediately",
                ],
                1,
              ),
              "People can stubbornly refuse God's will when they love power",
              [
                "Pharaoh loved his power and refused God's command — a warning against stubbornness.",
                "Analyse what Pharaoh's stubbornness teaches.",
              ],
            ),
            q1(
              "cre4b-mos-22",
              "advanced",
              "Why is it significant that God gave the Ten Commandments after rescuing His people, and not before?",
              mcq(
                [
                  "It does not matter when rules are given",
                  "God first saved His people by grace, then taught them how to live as His people",
                  "Moses forgot the rules earlier",
                  "The people refused to listen before the Exodus",
                ],
                1,
              ),
              "God first saved His people by grace, then taught them how to live as His people",
              [
                "God rescued Israel first, then gave them rules to live by — salvation comes before obedience.",
                "Analyse the order of rescue and rules.",
              ],
            ),
            q1(
              "cre4b-mos-23",
              "advanced",
              "Moses made many excuses when God first called him ('Who am I?', 'I am slow of speech'). What finally persuaded him to go?",
              mcq(
                [
                  "God promised him great wealth",
                  "God promised to be with him and give him Aaron to help",
                  "His wife forced him to go",
                  "Pharaoh invited him back",
                ],
                1,
              ),
              "God promised to be with him and give him Aaron to help",
              [
                "God promised His presence and gave Moses his brother Aaron as a helper.",
                "Recall what persuaded Moses.",
              ],
            ),
            q1(
              "cre4b-mos-24",
              "advanced",
              "Read the passage about the burning bush. Why might God have chosen a bush that burned but was not consumed to speak to Moses?",
              mcq(
                [
                  "To show off His power over fire",
                  "To show that God's presence is holy and He does not destroy what is His",
                  "Because all bushes burn in the desert",
                  "To warn Moses to stay away from fire",
                ],
                1,
              ),
              "To show that God's presence is holy and He does not destroy what is His",
              [
                "The bush burned yet lived — a sign of God's holy, living presence.",
                "Infer the meaning of the sign.",
              ],
              passage(
                "prose",
                [
                  "Moses looked and saw that though the bush was on fire, it was not consumed. 'I must go over and see this strange sight,' he said. When the LORD saw that he had gone over to look, God called to him from within the bush.",
                  "'Take off your sandals, for the place where you are standing is holy ground.'",
                ],
                { title: "A strange sight", source: "Exodus 3" },
              ),
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "david-the-shepherd-king",
          title: "David the Shepherd King",
          summary:
            "Learn how God raised a young shepherd boy to become the greatest king of Israel.",
          lesson: {
            objectives: [
              "Tell the story of David and Goliath",
              "Explain why David was called 'a man after God's own heart'",
              "Describe the main events in David's life as king",
            ],
            explanation: [
              "David was the youngest son of Jesse, a farmer in Bethlehem. While his brothers tended the sheep, David stayed home — but then he was given the job of shepherd. As a shepherd he protected the sheep from lions and bears, played his harp and sang songs to God.",
              "When Samuel the prophet came to anoint a new king, Jesse's older sons looked impressive, but God told Samuel: 'Man looks at the outward appearance, but the LORD looks at the heart.' David was called in from the fields, and Samuel poured oil on his head. David was chosen to be the next king.",
              "Years later, the Philistine army attacked Israel. A giant named Goliath challenged any Israelite to fight him — for forty days no one dared. David, bringing food to his brothers, heard the challenge. With God's help he faced Goliath with only a sling and five smooth stones, struck him on the forehead, and the giant fell. David became a hero in Israel.",
              "King Saul became jealous of David and tried to kill him. David fled into the wilderness and caves, twice sparing Saul's life when he could have killed the king. Finally David became king — first of Judah, then of all Israel. He brought the ark of God to Jerusalem and wrote many of the Psalms. Because David trusted and obeyed God even when it was hard, God called him 'a man after His own heart'. His son Solomon became king after him.",
            ],
            keyFacts: [
              {
                title: "David",
                statement: "The shepherd boy God chose to be king of Israel.",
              },
              {
                title: "Goliath",
                statement: "The giant David defeated with a sling and a stone.",
              },
              {
                title: "Samuel",
                statement: "The prophet who anointed David as king.",
              },
              {
                title: "Psalms",
                statement: "Songs and prayers David wrote, found in the Bible's book of Psalms.",
              },
              {
                title: "Man after God's heart",
                statement: "What God called David because he trusted and obeyed Him.",
              },
            ],
            workedExample: {
              problem: "How did God choose David to be king?",
              steps: [
                "Samuel anointed David, the youngest son of Jesse, who was out shepherding.",
                "God looks at the heart, not outward appearance.",
              ],
              answer:
                "God chose David, the youngest shepherd son of Jesse, because He looks at the heart",
            },
            commonMistakes: [
              "Thinking David was the oldest and strongest son — he was the youngest",
              "Thinking David killed Goliath with a sword — he used a sling and a stone",
              "Thinking David was perfect — he sinned, but he truly repented",
            ],
            realLifeLink:
              "David shows Kenyan children that God does not choose people by size, age or fame — He looks at the heart, and even young people can do great things for God.",
            diagrams: [davidTable],
          },
          principles: [
            {
              kind: "principle",
              title: "God looks at the heart",
              statement:
                "God chooses people not by appearance or strength but by their heart.",
            },
            {
              kind: "principle",
              title: "Trust and obey",
              statement:
                "David trusted God in every danger and was called a man after God's own heart.",
            },
          ],
          questions: [
            q1(
              "cre4b-dav-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "David killed the giant Goliath with a sling and a stone",
                  "David built the first temple in Jerusalem",
                  "David became king immediately without trouble",
                  "David wrote the book of Genesis",
                ],
                0,
              ),
              "David killed the giant Goliath with a sling and a stone",
              [
                "David defeated Goliath with a sling and five smooth stones.",
                "Recall what David did to Goliath.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Shepherd boy", "David kept his father's sheep in Bethlehem"],
                  ["David and Goliath", "?"],
                  ["Fleeing from Saul", "David hid in caves from the jealous king"],
                ],
                "The life of David",
              ),
            ),
            q1(
              "cre4b-dav-02",
              "foundation",
              "Where did David live and work as a young man?",
              mcq(
                ["In Jerusalem as a soldier", "In Bethlehem as a shepherd", "In Egypt as a slave", "In Nazareth as a carpenter"],
                1,
              ),
              "In Bethlehem as a shepherd",
              [
                "David was a shepherd boy in Bethlehem, the youngest son of Jesse.",
                "Recall David's home and work.",
              ],
            ),
            q1(
              "cre4b-dav-03",
              "foundation",
              "Who anointed David as the next king of Israel?",
              mcq(
                ["King Saul", "Moses", "The prophet Samuel", "The priest Eli"],
                2,
              ),
              "The prophet Samuel",
              [
                "Samuel poured oil on David's head to show he was chosen as king.",
                "Recall who anointed David.",
              ],
            ),
            q1(
              "cre4b-dav-04",
              "foundation",
              "What weapon did David use to defeat Goliath?",
              mcq(
                ["A sword", "A spear", "A sling and a stone", "A bow and arrow"],
                2,
              ),
              "A sling and a stone",
              [
                "David struck Goliath's forehead with a stone from his sling.",
                "Recall David's weapon.",
              ],
            ),
            q1(
              "cre4b-dav-05",
              "foundation",
              "Who was Goliath?",
              mcq(
                [
                  "A kind shepherd",
                  "A giant Philistine warrior who challenged Israel",
                  "David's older brother",
                  "A prophet of God",
                ],
                1,
              ),
              "A giant Philistine warrior who challenged Israel",
              [
                "Goliath was a giant warrior from the Philistine army.",
                "Recall who Goliath was.",
              ],
            ),
            q1(
              "cre4b-dav-06",
              "foundation",
              "Why did King Saul become jealous of David?",
              mcq(
                [
                  "Because David took his crown",
                  "Because the people praised David more than Saul",
                  "Because David married Saul's daughter",
                  "Because David built a bigger palace",
                ],
                1,
              ),
              "Because the people praised David more than Saul",
              [
                "Saul feared David would take his throne and tried to kill him.",
                "Recall why Saul was jealous.",
              ],
            ),
            q1(
              "cre4b-dav-07",
              "foundation",
              "What did David write that we still read in the Bible today?",
              mcq(
                ["The Ten Commandments", "The Psalms", "The Gospels", "The laws of Egypt"],
                1,
              ),
              "The Psalms",
              [
                "David wrote many songs and prayers found in the book of Psalms.",
                "Recall what David wrote.",
              ],
            ),
            q1(
              "cre4b-dav-08",
              "foundation",
              "What did Samuel say God looks at when choosing a king?",
              mcq(
                ["The size of their army", "Their outward appearance", "Their heart", "Their wealth"],
                2,
              ),
              "Their heart",
              [
                "God told Samuel that He looks at the heart, not outward appearance.",
                "Recall what God looks at.",
              ],
            ),
            q1(
              "cre4b-dav-09",
              "foundation",
              "What city did David bring the ark of God to?",
              mcq(["Bethlehem", "Jerusalem", "Egypt", "Capernaum"], 1),
              "Jerusalem",
              [
                "David brought the ark of God to Jerusalem.",
                "Recall the city.",
              ],
            ),
            q1(
              "cre4b-dav-10",
              "foundation",
              "Who became king of Israel after David?",
              mcq(
                ["Saul", "Goliath", "Solomon", "Samuel"],
                2,
              ),
              "Solomon",
              [
                "David's son Solomon became king after him.",
                "Recall who succeeded David.",
              ],
            ),
            bq({
              key: "cre4b-dav-11",
              difficulty: "standard",
              prompt:
                "Explain why the story of David and Goliath encourages young people.",
              answer: text([
                "god can use young and weak people to do great things when they trust him; david was just a boy but with god's help he defeated the giant",
                "it shows god helps those who trust him even when they seem too young or small",
              ]),
              finalAnswer:
                "It shows God can use young, unlikely people to do great things when they trust Him",
              steps: [
                [
                  "David was a young shepherd, not a soldier or giant.",
                  "Who David was.",
                  "M1",
                ],
                [
                  "With God's help he defeated Goliath — God uses the weak to show His power.",
                  "The lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-dav-12",
              "standard",
              "Why did God choose David instead of Jesse's older, stronger-looking sons?",
              mcq(
                [
                  "Because the older sons refused to be anointed",
                  "Because God looks at the heart, and David had a heart for God",
                  "Because David paid Samuel gold",
                  "Because the older sons were all sick",
                ],
                1,
              ),
              "Because God looks at the heart, and David had a heart for God",
              [
                "God said He does not look at outward appearance but at the heart.",
                "Recall why David was chosen.",
              ],
            ),
            q1(
              "cre4b-dav-13",
              "standard",
              "What did David do when King Saul tried to kill him?",
              mcq(
                [
                  "He killed Saul in battle",
                  "He fled into the wilderness and caves, twice sparing Saul's life",
                  "He surrendered and became Saul's servant",
                  "He hid in Egypt for thirty years",
                ],
                1,
              ),
              "He fled into the wilderness and caves, twice sparing Saul's life",
              [
                "David hid from Saul and twice could have killed him but spared his life.",
                "Recall David's response to Saul.",
              ],
            ),
            bq({
              key: "cre4b-dav-14",
              difficulty: "standard",
              prompt:
                "State two qualities of David that made God call him 'a man after God's own heart'.",
              answer: text([
                "he trusted god and obeyed him; he repented when he sinned; he praised and worshipped god",
                "trusting god and obeying him even in danger",
              ]),
              finalAnswer:
                "He trusted God, obeyed Him and repented when he sinned",
              steps: [
                [
                  "David trusted God and obeyed Him even in danger.",
                  "First quality.",
                  "B1",
                ],
                [
                  "When he sinned, David truly repented — God forgave him.",
                  "Second quality.",
                  "B1",
                ],
              ],
              notes: [
                "Accept 'wrote psalms praising God' as a related quality.",
              ],
            }),
            q1(
              "cre4b-dav-15",
              "standard",
              "Read the passage. What does this teach about how God chooses leaders?",
              mcq(
                [
                  "God chooses the biggest and strongest",
                  "God chooses people with clean hearts, not by outward looks",
                  "God chooses only rich people",
                  "God chooses whoever begs the loudest",
                ],
                1,
              ),
              "God chooses people with clean hearts, not by outward looks",
              [
                "Samuel learned that God looks at the heart, not appearance.",
                "Infer the teaching of the story.",
              ],
              passage(
                "prose",
                [
                  "When they came, Samuel saw Eliab and thought, 'Surely the LORD's anointed stands here before the LORD.' But the LORD said to Samuel, 'Do not consider his appearance or his height, for I have rejected him. The LORD does not look at the things people look at. People look at the outward appearance, but the LORD looks at the heart.'",
                  "Then Jesse made all seven of his older sons pass before Samuel, but Samuel said to Jesse, 'The LORD has not chosen these.'",
                ],
                { title: "Samuel chooses a king", source: "1 Samuel 16" },
              ),
            ),
            q1(
              "cre4b-dav-16",
              "standard",
              "What were the 'five smooth stones' significant in David's victory over Goliath?",
              mcq(
                [
                  "They were payment to the Philistines",
                  "They showed David trusted God would help him win with simple tools",
                  "They were used to build a wall",
                  "They were gifts for his brothers",
                ],
                1,
              ),
              "They showed David trusted God would help him win with simple tools",
              [
                "David took only a sling and five stones — he trusted God, not weapons.",
                "Explain the significance of the stones.",
              ],
            ),
            q1(
              "cre4b-dav-17",
              "standard",
              "Why did David refuse to kill King Saul even though Saul was trying to kill him?",
              mcq(
                [
                  "Because he was afraid of Saul's army",
                  "Because Saul was God's anointed king and David respected God's choice",
                  "Because Saul promised to give him gold",
                  "Because David had already been crowned",
                ],
                1,
              ),
              "Because Saul was God's anointed king and David respected God's choice",
              [
                "David said it was wrong to harm 'the LORD's anointed' even when it was dangerous.",
                "Recall David's reason.",
              ],
            ),
            bq({
              key: "cre4b-dav-18",
              difficulty: "standard",
              prompt:
                "List in order three main stages in David's life: shepherd, hero, king.",
              answer: text([
                "shepherd boy, defeated goliath and became a hero, then king of israel",
                "shepherd, hero who killed goliath, king",
              ]),
              finalAnswer:
                "Shepherd boy → hero who defeated Goliath → king of Israel",
              steps: [
                [
                  "David began as a shepherd boy in Bethlehem.",
                  "First stage.",
                  "B1",
                ],
                [
                  "He defeated Goliath and became a hero, then king of Israel.",
                  "Later stages in order.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-dav-19",
              "standard",
              "What is the book of Psalms?",
              mcq(
                [
                  "A book of laws for kings",
                  "A collection of songs and prayers, many written by David",
                  "A history of the Exodus",
                  "A book of proverbs for children",
                ],
                1,
              ),
              "A collection of songs and prayers, many written by David",
              [
                "The Psalms are songs and prayers to God, many written by David.",
                "Recall what the Psalms are.",
              ],
            ),
            bq({
              key: "cre4b-dav-20",
              difficulty: "advanced",
              prompt:
                "David was not a perfect man — he sinned — yet God still called him 'a man after God's own heart'. What does this teach us about God and repentance?",
              answer: text([
                "god forgives those who truly repent; david's heart was for god even though he sinned; god does not require perfection but sincere love and repentance",
                "god forgives repentant sinners; what matters is a heart turned to god",
              ]),
              finalAnswer:
                "God forgives those who truly repent — what matters is a heart turned to God, not perfection",
              steps: [
                [
                  "David sinned but truly repented when confronted by the prophet Nathan.",
                  "David's sin and repentance.",
                  "M1",
                ],
                [
                  "God forgave him because his heart belonged to God.",
                  "The lesson about repentance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-dav-21",
              "advanced",
              "Why do you think the story of David sparing Saul's life twice is important?",
              mcq(
                [
                  "It proves David was afraid of Saul",
                  "It shows David honoured God's authority even when it cost him his safety",
                  "It shows Saul was a good king",
                  "It was just a lucky escape both times",
                ],
                1,
              ),
              "It shows David honoured God's authority even when it cost him his safety",
              [
                "David respected God's anointed king even while being hunted — obedience over convenience.",
                "Analyse the meaning of David sparing Saul.",
              ],
            ),
            q1(
              "cre4b-dav-22",
              "advanced",
              "A classmate says 'God picks the strongest people for important jobs.' Using David's story, explain why this is not true.",
              mcq(
                [
                  "It is true — David was strong",
                  "God chose David, the youngest shepherd, because He looks at the heart",
                  "It is true — Goliath was stronger",
                  "David was chosen because he was rich",
                ],
                1,
              ),
              "God chose David, the youngest shepherd, because He looks at the heart",
              [
                "David was the youngest son and a mere shepherd, yet God chose him for His heart.",
                "Evaluate the claim using the story.",
              ],
            ),
            q1(
              "cre4b-dav-23",
              "advanced",
              "As a shepherd, David fought lions and bears to protect his sheep. How might this have prepared him for his later life?",
              mcq(
                [
                  "It had no connection to his later life",
                  "It taught him courage and trust in God, which he used when facing Goliath and Saul",
                  "It made him want to become a soldier only",
                  "It taught him to hate all animals",
                ],
                1,
              ),
              "It taught him courage and trust in God, which he used when facing Goliath and Saul",
              [
                "David's sheep-protecting courage and faith prepared him for greater dangers.",
                "Connect David's early life to his later courage.",
              ],
            ),
            q1(
              "cre4b-dav-24",
              "advanced",
              "Read the passage. What does 'the LORD looks at the heart' mean for how you should treat other people?",
              mcq(
                [
                  "Judge people only by their clothes",
                  "Value people's character and kindness over looks or wealth",
                  "Only befriend rich people",
                  "Never judge anyone at all",
                ],
                1,
              ),
              "Value people's character and kindness over looks or wealth",
              [
                "Since God looks at the heart, we should value character over outward things.",
                "Apply the teaching to daily life.",
              ],
              passage(
                "prose",
                [
                  "The LORD said to Samuel, 'Do not consider his appearance or his height, for I have rejected him. The LORD does not look at the things people look at. People look at the outward appearance, but the LORD looks at the heart.'",
                ],
                { title: "A lesson for Samuel", source: "1 Samuel 16:7" },
              ),
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "elijah-and-jonah",
          title: "Elijah and Jonah the Prophets",
          summary:
            "Learn how God used the prophets Elijah and Jonah to call His people back to Him.",
          lesson: {
            objectives: [
              "Tell the stories of Elijah and Jonah",
              "Explain what a prophet is",
              "Describe how both prophets learned about God's mercy and power",
            ],
            explanation: [
              "A prophet is a person God calls to speak His message to the people. During the time of the wicked King Ahab and Queen Jezebel, who worshipped idols, God sent the prophet Elijah.",
              "Elijah challenged the prophets of the false god Baal on Mount Carmel. He built an altar to God, prayed, and fire came down from heaven and consumed his sacrifice — proving the LORD is the true God. Elijah also prayed for rain during a long drought, and God sent fire and rain. God even fed Elijah through ravens and through a widow's small amount of flour and oil that never ran out. At the end of his ministry, God took Elijah up to heaven in a chariot of fire, and his servant Elisha continued as prophet.",
              "Jonah was a prophet God told to go to the great city of Nineveh and warn the people to turn from their sins. Jonah did not want to go — he ran away and boarded a ship sailing in the opposite direction. God sent a great storm, and the sailors threw Jonah into the sea, where a great fish swallowed him. After three days inside the fish, Jonah prayed, and God had the fish spit him out on dry land.",
              "This time Jonah obeyed and went to Nineveh. He preached that God would judge the city in forty days — but the people repented, dressed in sackcloth and ashes, and turned from their evil ways. God saw their repentance and did not destroy the city. Jonah was angry at God's mercy, but God taught him that His compassion extends to all people. Both prophets show us that God is powerful, merciful, and calls people to turn back to Him.",
            ],
            keyFacts: [
              {
                title: "Prophet",
                statement: "A person God calls to speak His message to the people.",
              },
              {
                title: "Elijah",
                statement: "The prophet who called down fire from heaven on Mount Carmel.",
              },
              {
                title: "Jonah",
                statement: "The prophet swallowed by a great fish who learned about God's mercy.",
              },
              {
                title: "Nineveh",
                statement: "The great city Jonah was sent to warn.",
              },
              {
                title: "Repentance",
                statement: "Turning away from sin — the Ninevites repented and God spared them.",
              },
            ],
            workedExample: {
              problem:
                "Why did God forgive the people of Nineveh?",
              steps: [
                "Jonah preached that the city would be judged in forty days.",
                "The people repented and turned from their sins.",
                "God saw their repentance and spared the city.",
              ],
              answer:
                "Because the people of Nineveh truly repented and turned from their sins",
            },
            commonMistakes: [
              "Thinking Jonah went to Nineveh right away — he ran away first",
              "Thinking the fish killed Jonah — God rescued him after three days",
              "Thinking God punishes everyone who sins — He forgives those who truly repent",
            ],
            realLifeLink:
              "Elijah and Jonah remind Kenyan Christians that God calls people to turn from sin, that He is powerful to rescue, and that His mercy reaches even the worst sinners who repent.",
            diagrams: [prophetsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prophet",
              statement:
                "A person God calls to speak His message to His people.",
            },
            {
              kind: "principle",
              title: "God is merciful",
              statement:
                "God forgives and spares people who truly repent, as He did with Nineveh.",
            },
          ],
          questions: [
            q1(
              "cre4b-pro-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jonah called down fire from heaven",
                  "Jonah was swallowed by a great fish and later preached to Nineveh",
                  "Jonah built a chariot of fire",
                  "Jonah led the Israelites out of Egypt",
                ],
                1,
              ),
              "Jonah was swallowed by a great fish and later preached to Nineveh",
              [
                "Jonah ran from God's call, was swallowed by a fish, then obeyed and preached in Nineveh.",
                "Recall Jonah's story.",
              ],
              table(
                ["Prophet", "What happened"],
                [
                  ["Elijah", "He called down fire from heaven on Mount Carmel"],
                  ["Jonah", "?"],
                ],
                "Two prophets of the Old Testament",
              ),
            ),
            q1(
              "cre4b-pro-02",
              "foundation",
              "What is a prophet?",
              mcq(
                [
                  "A person who tells fortunes",
                  "A person God calls to speak His message to the people",
                  "A king who rules over prophets",
                  "A soldier who fights for God",
                ],
                1,
              ),
              "A person God calls to speak His message to the people",
              [
                "A prophet speaks God's message to the people.",
                "Recall the definition of a prophet.",
              ],
            ),
            q1(
              "cre4b-pro-03",
              "foundation",
              "What did Elijah do on Mount Carmel to prove the LORD is the true God?",
              mcq(
                [
                  "He built a golden statue",
                  "He prayed and fire came down from heaven to consume his sacrifice",
                  "He made it rain by dancing",
                  "He won a wrestling match",
                ],
                1,
              ),
              "He prayed and fire came down from heaven to consume his sacrifice",
              [
                "God sent fire from heaven to burn Elijah's sacrifice, proving He is the true God.",
                "Recall Elijah's test on Mount Carmel.",
              ],
            ),
            q1(
              "cre4b-pro-04",
              "foundation",
              "Who was the wicked king and queen during Elijah's time?",
              mcq(
                ["Herod and Herodias", "Ahab and Jezebel", "Saul and David", "Pharaoh and his wife"],
                1,
              ),
              "Ahab and Jezebel",
              [
                "King Ahab and Queen Jezebel worshipped idols during Elijah's ministry.",
                "Recall the rulers in Elijah's time.",
              ],
            ),
            q1(
              "cre4b-pro-05",
              "foundation",
              "What did God send to feed Elijah during the drought?",
              mcq(
                ["A flock of sheep", "Ravens", "Angels with baskets", "Merchants with food"],
                1,
              ),
              "Ravens",
              [
                "God sent ravens to bring food to Elijah, and later the widow's flour and oil never ran out.",
                "Recall how God fed Elijah.",
              ],
            ),
            q1(
              "cre4b-pro-06",
              "foundation",
              "How was Elijah taken up to heaven at the end of his ministry?",
              mcq(
                [
                  "He walked on water to heaven",
                  "A chariot of fire with horses of fire appeared",
                  "An angel carried him on wings",
                  "He climbed a tall mountain alone",
                ],
                1,
              ),
              "A chariot of fire with horses of fire appeared",
              [
                "God took Elijah to heaven in a chariot of fire.",
                "Recall Elijah's departure.",
              ],
            ),
            q1(
              "cre4b-pro-07",
              "foundation",
              "Where did God tell Jonah to go to preach?",
              mcq(["Bethlehem", "Nineveh", "Jerusalem", "Egypt"], 1),
              "Nineveh",
              [
                "God told Jonah to go to the great city of Nineveh.",
                "Recall the city Jonah was sent to.",
              ],
            ),
            q1(
              "cre4b-pro-08",
              "foundation",
              "What did Jonah do instead of going to Nineveh?",
              mcq(
                [
                  "He went to Nineveh immediately",
                  "He ran away and boarded a ship to Tarshish",
                  "He hid in the desert for forty days",
                  "He sent a letter instead of going",
                ],
                1,
              ),
              "He ran away and boarded a ship to Tarshish",
              [
                "Jonah ran in the opposite direction and sailed for Tarshish.",
                "Recall Jonah's disobedience.",
              ],
            ),
            q1(
              "cre4b-pro-09",
              "foundation",
              "What swallowed Jonah after he was thrown into the sea?",
              mcq(
                ["A whale", "A great fish", "A storm cloud", "A sea serpent"],
                1,
              ),
              "A great fish",
              [
                "A great fish swallowed Jonah and kept him for three days.",
                "Recall what swallowed Jonah.",
              ],
            ),
            q1(
              "cre4b-pro-10",
              "foundation",
              "How did the people of Nineveh respond to Jonah's preaching?",
              mcq(
                [
                  "They attacked Jonah",
                  "They ignored him completely",
                  "They repented, wore sackcloth and ashes, and turned from their sins",
                  "They built a bigger temple",
                ],
                2,
              ),
              "They repented, wore sackcloth and ashes, and turned from their sins",
              [
                "The Ninevites repented sincerely when they heard God's warning.",
                "Recall how Nineveh responded.",
              ],
            ),
            bq({
              key: "cre4b-pro-11",
              difficulty: "standard",
              prompt:
                "Explain why God spared the city of Nineveh.",
              answer: text([
                "because the people truly repented and turned from their sins",
                "god saw their repentance and had mercy on them",
              ]),
              finalAnswer:
                "Because the people of Nineveh truly repented and turned from their sins",
              steps: [
                [
                  "Jonah warned the city would be judged in forty days.",
                  "Jonah's warning.",
                  "M1",
                ],
                [
                  "The people repented, so God showed mercy and did not destroy the city.",
                  "God's response to repentance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-pro-12",
              "standard",
              "Why was Jonah angry after Nineveh repented?",
              mcq(
                [
                  "Because he wanted the city destroyed",
                  "Because God showed mercy to enemies he hated",
                  "Because the city refused to listen",
                  "Because he wanted to leave Nineveh immediately",
                ],
                1,
              ),
              "Because God showed mercy to enemies he hated",
              [
                "Jonah disliked the Ninevites and did not want God to forgive them.",
                "Recall why Jonah was angry.",
              ],
            ),
            bq({
              key: "cre4b-pro-13",
              difficulty: "standard",
              prompt:
                "Describe what happened to Jonah during his attempt to run away from God.",
              answer: text([
                "a storm came, the sailors threw him into the sea, and a great fish swallowed him; after three days he prayed and the fish spit him out",
                "he boarded a ship, a storm arose, he was thrown into the sea and swallowed by a fish for three days",
              ]),
              finalAnswer:
                "A storm came, Jonah was thrown into the sea and swallowed by a fish for three days",
              steps: [
                [
                  "Jonah boarded a ship sailing away; God sent a great storm.",
                  "The storm at sea.",
                  "M1",
                ],
                [
                  "The sailors threw Jonah overboard; a great fish swallowed him for three days.",
                  "Jonah's rescue by the fish.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-pro-14",
              "standard",
              "Read the passage. Why do you think God rescued Jonah with the fish rather than letting him drown?",
              mcq(
                [
                  "Because fish are stronger than people",
                  "Because God gives people second chances and still wants them to obey",
                  "Because the sailors asked for Jonah to be saved",
                  "Because Jonah was too young to die",
                ],
                1,
              ),
              "Because God gives people second chances and still wants them to obey",
              [
                "God rescued Jonah so he could still carry out the mission to Nineveh.",
                "Infer God's purpose in the rescue.",
              ],
              passage(
                "prose",
                [
                  "Now the LORD provided a great fish to swallow Jonah, and Jonah was inside the fish three days and three nights. But the LORD commanded the fish, and it vomited Jonah onto dry land.",
                  "Then the word of the LORD came to Jonah a second time: 'Go to the great city of Nineveh and proclaim to it the message I give you.' So Jonah obeyed the word of the LORD and went to Nineveh.",
                ],
                { title: "Jonah rescued", source: "Jonah 2" },
              ),
            ),
            q1(
              "cre4b-pro-15",
              "standard",
              "What lesson did God teach Jonah through the vine and the worm?",
              mcq(
                [
                  "That worms are dangerous",
                  "That God cares even for people Jonah did not care about",
                  "That Jonah should grow vines",
                  "That God was angry with the worm",
                ],
                1,
              ),
              "That God cares even for people Jonah did not care about",
              [
                "God provided a shade vine for Jonah, then removed it — showing He cares about Nineveh's many people.",
                "Recall the lesson of the vine.",
              ],
            ),
            bq({
              key: "cre4b-pro-16",
              difficulty: "standard",
              prompt:
                "State two ways Elijah's story shows God's power.",
              answer: text([
                "fire came down from heaven on mount carmel; god sent rain after a long drought; god fed elijah through ravens and the widow's flour and oil never ran out",
                "the fire from heaven and the drought ending with rain",
              ]),
              finalAnswer:
                "Fire from heaven on Mount Carmel and rain after the drought",
              steps: [
                [
                  "God sent fire from heaven to consume Elijah's sacrifice on Mount Carmel.",
                  "First display of power.",
                  "B1",
                ],
                [
                  "God ended the drought and sent rain when Elijah prayed.",
                  "Second display of power.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4b-pro-17",
              "standard",
              "What is the meaning of the word 'repent'?",
              mcq(
                [
                  "To run away quickly",
                  "To turn away from sin and turn back to God",
                  "To build a bigger house",
                  "To travel to another country",
                ],
                1,
              ),
              "To turn away from sin and turn back to God",
              [
                "Repentance means turning from sin and back to God — what the Ninevites did.",
                "Recall the meaning of repentance.",
              ],
            ),
            q1(
              "cre4b-pro-18",
              "standard",
              "Why did God keep sending prophets like Elijah and Jonah to His people?",
              mcq(
                [
                  "To entertain the people",
                  "To warn them to turn from sin and turn back to Him",
                  "To collect taxes for the king",
                  "To write history books",
                ],
                1,
              ),
              "To warn them to turn from sin and turn back to Him",
              [
                "Prophets called God's people back to obedience when they strayed into sin.",
                "Recall the purpose of prophets.",
              ],
            ),
            bq({
              key: "cre4b-pro-19",
              difficulty: "standard",
              prompt:
                "Compare Elijah and Jonah: what did both prophets learn about God?",
              answer: text([
                "both learned that god is powerful and merciful; elijah saw god's power over fire and drought while jonah learned about god's mercy to repentant sinners",
                "god is powerful and merciful — elijah saw his power and jonah experienced his mercy",
              ]),
              finalAnswer:
                "Both learned God is powerful and merciful — Elijah saw His power, Jonah His mercy",
              steps: [
                [
                  "Elijah experienced God's great power — fire, drought ending, ravens.",
                  "Elijah's lesson.",
                  "M1",
                ],
                [
                  "Jonah learned God's mercy — Nineveh was spared when they repented.",
                  "Jonah's lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-pro-20",
              "standard",
              "What happened to the sailors who threw Jonah into the sea?",
              mcq(
                [
                  "They drowned and died",
                  "They feared the LORD and offered sacrifices to Him",
                  "They became prophets",
                  "They sailed back to Tarshish",
                ],
                1,
              ),
              "They feared the LORD and offered sacrifices to Him",
              [
                "After the storm calmed, the sailors worshipped God and made offerings.",
                "Recall the sailors' response.",
              ],
            ),
            bq({
              key: "cre4b-pro-21",
              difficulty: "advanced",
              prompt:
                "Some people find it unfair that God spared Nineveh but punished others. Explain what Jonah's story teaches about God's justice and mercy.",
              answer: text([
                "god's justice is fair because he gives people time to repent; his mercy means he forgives those who turn to him; god is slow to anger and rich in compassion",
                "god is both just and merciful — he warns people and forgives those who repent",
              ]),
              finalAnswer:
                "God is just and merciful — He warns people and forgives those who repent",
              steps: [
                [
                  "God warned Nineveh through Jonah and gave them forty days to repent.",
                  "God's warning and patience.",
                  "M1",
                ],
                [
                  "When they repented, God forgave them — mercy follows genuine repentance.",
                  "God's mercy.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-pro-22",
              "advanced",
              "Jonah knew God's character well — he even said God is 'gracious, compassionate, slow to anger and abounding in love'. Why did he still run from God's call?",
              mcq(
                [
                  "Because he did not believe God was real",
                  "Because he knew God would forgive Nineveh and he did not want his enemies saved",
                  "Because he was afraid of the sea",
                  "Because he wanted to be a sailor",
                ],
                1,
              ),
              "Because he knew God would forgive Nineveh and he did not want his enemies saved",
              [
                "Jonah ran because he knew God is merciful and did not want Nineveh forgiven.",
                "Analyse Jonah's motive.",
              ],
            ),
            q1(
              "cre4b-pro-23",
              "advanced",
              "On Mount Carmel, the prophets of Baal cried out all day with no answer, while Elijah's simple prayer brought fire from heaven. What does this teach about prayer?",
              mcq(
                [
                  "Prayer is only powerful for prophets",
                  "True prayer to the one true God is answered; false gods cannot hear",
                  "Loud prayers are always answered",
                  "God answers prayers only on mountains",
                ],
                1,
              ),
              "True prayer to the one true God is answered; false gods cannot hear",
              [
                "Elijah prayed to the living God and was answered; Baal could not answer.",
                "Infer the teaching about prayer.",
              ],
            ),
            q1(
              "cre4b-pro-24",
              "advanced",
              "Read the passage. What does God's question about the vine teach about how we should view other people?",
              mcq(
                [
                  "We should only care about ourselves",
                  "God cares about all people — even those we dislike — so we should too",
                  "Vines are more important than people",
                  "We should be angry when others are happy",
                ],
                1,
              ),
              "God cares about all people — even those we dislike — so we should too",
              [
                "God asked Jonah if his anger over a vine was justified since God cares for Nineveh's people.",
                "Apply the passage to daily life.",
              ],
              passage(
                "prose",
                [
                  "But the LORD replied, 'You have been concerned about this vine, though you did not tend it or make it grow. It sprang up overnight and died overnight. But Nineveh has more than a hundred and twenty thousand people who cannot tell their right hand from their left, and many cattle as well. Should I not be concerned about that great city?'",
                ],
                { title: "God's question to Jonah", source: "Jonah 4" },
              ),
            ),
          ],
        }),
      ],
    },
    {
      slug: "prayer-and-worship",
      title: "Prayer and Worship",
      description:
        "Learn how Christians pray to God and what happens during worship in church.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "prayer-to-god",
          title: "Prayer: Talking with God",
          summary:
            "Understand what prayer is, the different types of prayer, and the words of the Lord's Prayer.",
          lesson: {
            objectives: [
              "Explain what prayer is and why Christians pray",
              "Name the different types of prayer",
              "Recall the main parts of the Lord's Prayer",
            ],
            explanation: [
              "Prayer is talking to God — telling Him our thoughts, thanks, needs and sorrows, and listening for His answer. Christians believe prayer is how we build a personal relationship with God. Jesus prayed often — before meals, in the morning, in the evening and before great decisions — and taught His disciples to pray.",
              "There are different kinds of prayer. In adoration and praise we worship God for who He is — great, holy and loving. In thanksgiving we thank God for His gifts and blessings. In confession we admit our sins and ask God to forgive us. In petition we ask God for what we need — health, food, help for others. In intercession we pray for other people.",
              "The Lord's Prayer is the prayer Jesus taught His disciples. It begins 'Our Father in heaven, hallowed be Your name' — honouring God as our Father. Then it asks for God's kingdom to come, for daily bread, for forgiveness of sins as we forgive others, and asks God not to lead us into temptation but to deliver us from evil. It ends 'For Yours is the kingdom and the power and the glory, forever and ever. Amen.' The word 'Amen' means 'so be it' — we agree with the prayer.",
              "Christians can pray anywhere and at any time — at home, at school, in church, or alone in a quiet place. Many families pray before meals and at bedtime. Prayer does not change God's mind like begging does — rather, God already knows our needs, and prayer brings our hearts closer to Him.",
            ],
            keyFacts: [
              {
                title: "Prayer",
                statement: "Talking to God — telling Him our thoughts and listening for His answer.",
              },
              {
                title: "Adoration",
                statement: "Praising God for who He is.",
              },
              {
                title: "Confession",
                statement: "Admitting our sins and asking God to forgive us.",
              },
              {
                title: "Lord's Prayer",
                statement: "The prayer Jesus taught His disciples, beginning 'Our Father'.",
              },
              {
                title: "Amen",
                statement: "A word meaning 'so be it' — we agree with the prayer.",
              },
            ],
            workedExample: {
              problem:
                "Amina says 'thank you God for my family and for this food' before eating. What type of prayer is this?",
              steps: [
                "She is thanking God for gifts and blessings.",
                "Thanking God is called thanksgiving prayer.",
              ],
              answer: "Thanksgiving prayer",
            },
            commonMistakes: [
              "Thinking prayer is only for grown-ups — children can pray too",
              "Thinking prayer is only asking for things — prayer also includes praise, thanks and confession",
              "Thinking prayer must be in a special place — we can pray anywhere",
            ],
            realLifeLink:
              "Kenyan Christian families pray before meals, at bedtime and in church. Many schools begin assembly with prayer, teaching children to talk with God daily.",
            diagrams: [prayerTypesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prayer",
              statement:
                "Talking to God in worship, thanksgiving, confession and petition.",
            },
            {
              kind: "principle",
              title: "Jesus taught us to pray",
              statement:
                "The Lord's Prayer is the model prayer Jesus gave His disciples.",
            },
          ],
          questions: [
            q1(
              "cre4b-pray-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Asking God for what we need, such as health or food",
                  "Singing loudly in church",
                  "Reading the Bible silently",
                  "Giving money to the poor",
                ],
                0,
              ),
              "Asking God for what we need, such as health or food",
              [
                "Petition is asking God for our needs.",
                "Recall what petition prayer means.",
              ],
              table(
                ["Type of prayer", "What we do"],
                [
                  ["Thanksgiving", "Thank God for His gifts and blessings"],
                  ["Petition", "?"],
                  ["Confession", "Admit our sins and ask forgiveness"],
                ],
                "Types of prayer",
              ),
            ),
            q1(
              "cre4b-pray-02",
              "foundation",
              "What is prayer?",
              mcq(
                [
                  "Reading a storybook",
                  "Talking to God — telling Him our thoughts and listening for His answer",
                  "Singing without words",
                  "Writing letters to friends",
                ],
                1,
              ),
              "Talking to God — telling Him our thoughts and listening for His answer",
              [
                "Prayer is communication with God.",
                "Recall the definition of prayer.",
              ],
            ),
            q1(
              "cre4b-pray-03",
              "foundation",
              "When we thank God for His gifts and blessings, what kind of prayer is it?",
              mcq(
                ["Adoration", "Thanksgiving", "Confession", "Petition"],
                1,
              ),
              "Thanksgiving",
              [
                "Thanking God is called thanksgiving prayer.",
                "Recall the type of prayer.",
              ],
            ),
            q1(
              "cre4b-pray-04",
              "foundation",
              "When we admit our sins and ask God to forgive us, what kind of prayer is it?",
              mcq(
                ["Petition", "Intercession", "Confession", "Adoration"],
                2,
              ),
              "Confession",
              [
                "Admitting sins and asking forgiveness is confession.",
                "Recall the type of prayer.",
              ],
            ),
            q1(
              "cre4b-pray-05",
              "foundation",
              "What does 'intercession' mean?",
              mcq(
                [
                  "Praying for ourselves only",
                  "Praying for other people who need God's help",
                  "Singing in the choir",
                  "Reading the Bible",
                ],
                1,
              ),
              "Praying for other people who need God's help",
              [
                "Intercession is praying on behalf of others.",
                "Recall the meaning of intercession.",
              ],
            ),
            q1(
              "cre4b-pray-06",
              "foundation",
              "How does the Lord's Prayer begin?",
              mcq(
                [
                  "'Hail Mary, full of grace'",
                  "'Our Father in heaven'",
                  "'Blessed is the fruit of thy womb'",
                  "'The Lord is my shepherd'",
                ],
                1,
              ),
              "'Our Father in heaven'",
              [
                "The Lord's Prayer begins 'Our Father in heaven, hallowed be Your name'.",
                "Recall how the Lord's Prayer begins.",
              ],
            ),
            q1(
              "cre4b-pray-07",
              "foundation",
              "Who taught His disciples the Lord's Prayer?",
              mcq(
                ["Moses", "David", "Jesus", "Samuel"],
                2,
              ),
              "Jesus",
              [
                "Jesus taught His disciples to pray, giving them the Lord's Prayer.",
                "Recall who taught the Lord's Prayer.",
              ],
            ),
            q1(
              "cre4b-pray-08",
              "foundation",
              "What does the word 'Amen' mean at the end of a prayer?",
              mcq(
                [
                  "'Goodbye'",
                  "'So be it' — we agree with the prayer",
                  "'Thank you for listening'",
                  "'Let us eat'",
                ],
                1,
              ),
              "'So be it' — we agree with the prayer",
              [
                "Amen means 'so be it', agreeing with the prayer.",
                "Recall the meaning of Amen.",
              ],
            ),
            q1(
              "cre4b-pray-09",
              "foundation",
              "Where can Christians pray?",
              mcq(
                [
                  "Only inside a church building",
                  "Anywhere — at home, at school, in church or outdoors",
                  "Only in the morning",
                  "Only when alone and quiet",
                ],
                1,
              ),
              "Anywhere — at home, at school, in church or outdoors",
              [
                "We can pray anywhere and at any time.",
                "Recall where prayer can happen.",
              ],
            ),
            q1(
              "cre4b-pray-10",
              "foundation",
              "When praying 'give us this day our daily bread', what are we asking God for?",
              mcq(
                [
                  "Money for a new house",
                  "Our daily needs — food and what we require to live",
                  "A better job only",
                  "More friends",
                ],
                1,
              ),
              "Our daily needs — food and what we require to live",
              [
                "We ask God for our daily needs, like food and provision.",
                "Recall the meaning of 'daily bread'.",
              ],
            ),
            bq({
              key: "cre4b-pray-11",
              difficulty: "standard",
              prompt:
                "Name two types of prayer besides asking for things.",
              answer: text([
                "praise or adoration; thanksgiving; confession; intercession",
                "adoration and thanksgiving",
              ]),
              finalAnswer:
                "Praise/adoration and thanksgiving (or confession or intercession)",
              steps: [
                [
                  "Praising God for who He is is called adoration.",
                  "First type.",
                  "B1",
                ],
                [
                  "Thanking God for blessings is called thanksgiving; confessing sins and interceding for others are also types.",
                  "Second type.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4b-pray-12",
              "standard",
              "What does 'hallowed be Your name' in the Lord's Prayer mean?",
              mcq(
                [
                  "God's name should be honoured and kept holy",
                  "We should never say God's name",
                  "God has many names",
                  "We are naming our baby",
                ],
                0,
              ),
              "God's name should be honoured and kept holy",
              [
                "Hallowed means holy — we ask that God's name be honoured.",
                "Explain the phrase.",
              ],
            ),
            q1(
              "cre4b-pray-13",
              "standard",
              "In the Lord's Prayer, what do we ask God about forgiving others?",
              mcq(
                [
                  "To forgive only our enemies",
                  "To forgive us as we forgive others",
                  "To forget everyone else's sins",
                  "To punish those who wrong us",
                ],
                1,
              ),
              "To forgive us as we forgive others",
              [
                "The prayer asks God to forgive us in the same way we forgive others.",
                "Recall the part about forgiveness.",
              ],
            ),
            bq({
              key: "cre4b-pray-14",
              difficulty: "standard",
              prompt:
                "Give one example each of a prayer of praise and a prayer of confession.",
              answer: text([
                "praise: 'god you are great and holy'; confession: 'god i am sorry for my sins, please forgive me'",
                "adoration: thanking god for who he is; confession: admitting sins and asking forgiveness",
              ]),
              finalAnswer:
                "Praise — honouring God for who He is; Confession — admitting sins and asking forgiveness",
              steps: [
                [
                  "Praise/adoration honours God for who He is.",
                  "Example of praise.",
                  "B1",
                ],
                [
                  "Confession admits sins and asks God to forgive.",
                  "Example of confession.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4b-pray-15",
              "standard",
              "Read the passage. Why did Jesus often go to a lonely place to pray?",
              mcq(
                [
                  "Because He was afraid of people",
                  "To spend time alone with God, away from distractions",
                  "Because He had no friends",
                  "To sleep in peace",
                ],
                1,
              ),
              "To spend time alone with God, away from distractions",
              [
                "Jesus went to lonely places to pray and be close to His Father.",
                "Infer Jesus' reason for praying alone.",
              ],
              passage(
                "prose",
                [
                  "Very early in the morning, while it was still dark, Jesus got up, left the house and went off to a solitary place, where he prayed. Simon and his companions went to look for him, and when they found him, they exclaimed, 'Everyone is looking for you!'",
                  "Jesus replied, 'Let us go somewhere else to the nearby villages — so we can preach there also.'",
                ],
                { title: "Jesus prays alone", source: "Mark 1:35" },
              ),
            ),
            q1(
              "cre4b-pray-16",
              "standard",
              "Why do many families pray before meals and at bedtime?",
              mcq(
                [
                  "Because it is a rule with no meaning",
                  "To thank God for food and to commit the day and sleep to Him",
                  "Because it makes food taste better only",
                  "Because parents want children to sleep faster",
                ],
                1,
              ),
              "To thank God for food and to commit the day and sleep to Him",
              [
                "Praying before meals thanks God for food; bedtime prayer commits the night to Him.",
                "Recall why families pray at these times.",
              ],
            ),
            q1(
              "cre4b-pray-17",
              "standard",
              "What does praying 'lead us not into temptation' ask of God?",
              mcq(
                [
                  "To stop us from ever being tested",
                  "To help us resist temptation and stay away from evil",
                  "To give us more temptations",
                  "To make us stronger fighters",
                ],
                1,
              ),
              "To help us resist temptation and stay away from evil",
              [
                "We ask God to keep us from evil and help us resist temptation.",
                "Recall the meaning of this part of the prayer.",
              ],
            ),
            bq({
              key: "cre4b-pray-18",
              difficulty: "standard",
              prompt:
                "State two reasons why Christians pray.",
              answer: text([
                "to talk with god and build a relationship with him; to thank him, ask for help and confess sins",
                "to worship god and express thanks, needs and confession",
              ]),
              finalAnswer:
                "To build a relationship with God and to worship, thank, ask and confess",
              steps: [
                [
                  "Prayer is how we talk with God and grow close to Him.",
                  "First reason.",
                  "B1",
                ],
                [
                  "We pray to praise, thank, ask for help and confess our sins.",
                  "Second reason.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4b-pray-19",
              "standard",
              "What is 'adoration'?",
              mcq(
                [
                  "Asking God for things",
                  "Praising and worshipping God for who He is",
                  "Saying sorry for sins",
                  "Praying for a sick friend",
                ],
                1,
              ),
              "Praising and worshipping God for who He is",
              [
                "Adoration is praising God for His greatness and holiness.",
                "Recall the meaning of adoration.",
              ],
            ),
            bq({
              key: "cre4b-pray-20",
              difficulty: "advanced",
              prompt:
                "A friend says prayer is only for asking God for things. Explain, using what you have learned, why this view is incomplete.",
              answer: text([
                "prayer is also praise, thanksgiving, confession and intercession; we pray to worship god and build a relationship, not only to ask for things",
                "prayer includes adoration, thanksgiving, confession and intercession, not just asking",
              ]),
              finalAnswer:
                "Prayer includes praise, thanksgiving, confession and intercession — not only asking for things",
              steps: [
                [
                  "Name the other types of prayer: adoration, thanksgiving, confession, intercession.",
                  "Other types of prayer.",
                  "M1",
                ],
                [
                  "Prayer is about relationship with God, not just requests.",
                  "Conclusion.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-pray-21",
              "advanced",
              "Some people pray loudly and publicly; others pray quietly alone. Does God hear both? Explain.",
              mcq(
                [
                  "God hears only loud prayers",
                  "God hears all sincere prayers, loud or quiet, public or private",
                  "God hears only prayers in church",
                  "God hears only long prayers",
                ],
                1,
              ),
              "God hears all sincere prayers, loud or quiet, public or private",
              [
                "God hears the heart, not the volume — sincerity matters most.",
                "Evaluate different styles of prayer.",
              ],
            ),
            q1(
              "cre4b-pray-22",
              "advanced",
              "Why might it be wrong to think God only answers prayers for important things like exams, but not small things like a lost pencil?",
              mcq(
                [
                  "God does not care about small things",
                  "God cares about all our needs, big and small, and invites us to bring everything to Him",
                  "Pencils are not important to God",
                  "We should only pray for others",
                ],
                1,
              ),
              "God cares about all our needs, big and small, and invites us to bring everything to Him",
              [
                "Nothing is too small for God — He invites us to bring all our cares to Him.",
                "Apply the teaching about prayer.",
              ],
            ),
            q1(
              "cre4b-pray-23",
              "advanced",
              "The Lord's Prayer asks 'forgive us our sins as we forgive those who sin against us.' Why is forgiving others linked to being forgiven?",
              mcq(
                [
                  "It is just a tradition with no meaning",
                  "Forgiving others shows we understand God's mercy; harbouring unforgiveness blocks our hearts",
                  "God only forgives people who never get angry",
                  "It means we should punish wrongdoers first",
                ],
                1,
              ),
              "Forgiving others shows we understand God's mercy; harbouring unforgiveness blocks our hearts",
              [
                "The prayer links receiving forgiveness with giving forgiveness — a heart that forgives receives mercy.",
                "Analyse the link between forgiveness in the prayer.",
              ],
            ),
            q1(
              "cre4b-pray-24",
              "advanced",
              "Read the passage. Jesus prayed alone before big decisions. What can we learn about prayer before making important choices?",
              mcq(
                [
                  "Never pray before deciding",
                  "Pray and seek God's guidance before important decisions",
                  "Only pray after making mistakes",
                  "Let others decide for you",
                ],
                1,
              ),
              "Pray and seek God's guidance before important decisions",
              [
                "Jesus prayed before choosing His disciples and other big steps — we should too.",
                "Apply Jesus' example to daily life.",
              ],
              passage(
                "prose",
                [
                  "One of those days Jesus went out to a mountainside to pray, and spent the night praying to God. When daylight came, he called his disciples to him and chose twelve of them, whom he also designated apostles.",
                ],
                { title: "Jesus chooses the twelve", source: "Luke 6" },
              ),
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "church-service-and-practice",
          title: "The Church Service and Christian Practice",
          summary:
            "Learn what happens in a church service and how Christians live out their faith in daily life.",
          lesson: {
            objectives: [
              "Describe the main parts of a church service",
              "Name some leaders and helpers in a church",
              "Explain Christian practices Christians follow in daily life",
            ],
            explanation: [
              "A church is a place where Christians gather to worship God together. A typical church service has several parts. People gather and praise God through hymns and worship songs. Prayers are said together — often led by the pastor or church leaders. A reading from the Bible follows, and then the pastor preaches a sermon — a teaching based on God's word. The congregation gives an offering of money to support God's work, and at the end the people are sent out to live as Christians in the world.",
              "Every church has leaders and helpers. The pastor (also called a minister or reverend) leads worship and preaches. Elders are mature members who help guide the church. Deacons serve the church's practical needs. Ushers welcome people and keep order. The choir leads singing, Sunday school teachers teach children, and the treasurer looks after the church's money.",
              "Christians also celebrate special times in the church calendar. Christmas celebrates Jesus' birth, Good Friday remembers His death on the cross, Easter celebrates His resurrection, Pentecost remembers the coming of the Holy Spirit, and Lent is a season of preparation before Easter.",
              "Christian practice is not only what happens in church — it is how Christians live every day. They pray regularly, read the Bible, attend church, give offerings, help the poor, forgive others, tell the truth, care for creation and show love to everyone. Jesus taught that people will know we are His disciples by our love for one another.",
            ],
            keyFacts: [
              {
                title: "Church service",
                statement: "A time when Christians gather to worship God together.",
              },
              {
                title: "Sermon",
                statement: "A teaching given by the pastor based on the Bible.",
              },
              {
                title: "Offering",
                statement: "Money given by the congregation to support God's work.",
              },
              {
                title: "Pastor",
                statement: "The church leader who leads worship and preaches.",
              },
              {
                title: "Christian practice",
                statement: "How Christians live out their faith daily — prayer, Bible reading, love, forgiveness.",
              },
            ],
            workedExample: {
              problem:
                "During a church service, the pastor stands and teaches the people from a passage in the Bible. What is this part of the service called?",
              steps: [
                "The pastor is preaching.",
                "This part of the service is called the sermon.",
              ],
              answer: "The sermon",
            },
            commonMistakes: [
              "Thinking church is only a building — church also means the people of God",
              "Thinking the offering is a fee to enter — it is a gift to support God's work",
              "Thinking Christianity is only for Sundays — it is a way of life every day",
            ],
            realLifeLink:
              "Kenyan churches like the PCEA, ACK and Catholic churches hold services on Sundays with hymns, prayers and sermons. Many also have midweek services and fellowship groups.",
            diagrams: [churchServiceFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Church",
              statement:
                "The gathering of Christians who worship God together.",
            },
            {
              kind: "principle",
              title: "Faith lived daily",
              statement:
                "Being a Christian means living out love, prayer and forgiveness every day, not only in church.",
            },
          ],
          questions: [
            q1(
              "cre4b-chu-01",
              "foundation",
              "Study the diagram. Which of the following completes the step marked ?",
              mcq(
                [
                  "The pastor preaches a sermon from God's word",
                  "The congregation eats lunch together",
                  "The church building is cleaned",
                  "The choir buys new uniforms",
                ],
                0,
              ),
              "The pastor preaches a sermon from God's word",
              [
                "After the Bible reading comes the sermon — the pastor's teaching.",
                "Recall the order of a church service.",
              ],
              flow(
                "A typical church service",
                [
                  ["Gathering and praise", "People sing hymns and worship songs"],
                  ["Prayers", "The congregation prays together"],
                  ["Bible reading", "God's word is read from the Bible"],
                  ["?", "The pastor teaches from God's word"],
                  ["Offering", "The congregation gives gifts of money"],
                  ["Sending out", "People leave to live as Christians"],
                ],
                { caption: "What happens during a church service" },
              ),
            ),
            q1(
              "cre4b-chu-02",
              "foundation",
              "What is a church?",
              mcq(
                [
                  "Only a building made of stone",
                  "The gathering of Christians who worship God together",
                  "A place where only old people meet",
                  "A shop that sells Bibles",
                ],
                1,
              ),
              "The gathering of Christians who worship God together",
              [
                "Church means both the building and, more importantly, the people of God.",
                "Recall what church means.",
              ],
            ),
            q1(
              "cre4b-chu-03",
              "foundation",
              "Who leads worship and preaches the sermon in most churches?",
              mcq(
                ["The treasurer", "The pastor", "The usher", "The choir leader only"],
                1,
              ),
              "The pastor",
              [
                "The pastor (also called a minister or reverend) leads worship and preaches.",
                "Recall who leads the church service.",
              ],
            ),
            q1(
              "cre4b-chu-04",
              "foundation",
              "What is a sermon?",
              mcq(
                [
                  "A song sung by the choir",
                  "A teaching given by the pastor based on the Bible",
                  "A long prayer said in silence",
                  "A collection of money",
                ],
                1,
              ),
              "A teaching given by the pastor based on the Bible",
              [
                "The sermon is the pastor's preaching and teaching from God's word.",
                "Recall what a sermon is.",
              ],
            ),
            q1(
              "cre4b-chu-05",
              "foundation",
              "What is the 'offering' in a church service?",
              mcq(
                [
                  "Money given by the congregation to support God's work",
                  "A fee everyone must pay to enter",
                  "Food shared after the service",
                  "A gift for the pastor's birthday",
                ],
                0,
              ),
              "Money given by the congregation to support God's work",
              [
                "The offering is a gift of money to support the church and God's work.",
                "Recall what the offering is.",
              ],
            ),
            q1(
              "cre4b-chu-06",
              "foundation",
              "Which festival celebrates the resurrection of Jesus?",
              mcq(
                ["Christmas", "Easter", "Lent", "Pentecost"],
                1,
              ),
              "Easter",
              [
                "Easter celebrates Jesus rising from the dead.",
                "Recall the festival.",
              ],
            ),
            q1(
              "cre4b-chu-07",
              "foundation",
              "Which festival celebrates the birth of Jesus?",
              mcq(
                ["Easter", "Good Friday", "Christmas", "Pentecost"],
                2,
              ),
              "Christmas",
              [
                "Christmas celebrates the birth of Jesus.",
                "Recall the festival.",
              ],
            ),
            q1(
              "cre4b-chu-08",
              "foundation",
              "What does the choir do in a church service?",
              mcq(
                [
                  "They collect the offering",
                  "They lead the singing and praise",
                  "They guard the door",
                  "They teach the sermon",
                ],
                1,
              ),
              "They lead the singing and praise",
              [
                "The choir leads the congregation in singing hymns and worship songs.",
                "Recall the choir's role.",
              ],
            ),
            q1(
              "cre4b-chu-09",
              "foundation",
              "What do ushers do during a church service?",
              mcq(
                [
                  "They preach the sermon",
                  "They welcome people and help keep order",
                  "They collect money secretly",
                  "They clean the church every Sunday",
                ],
                1,
              ),
              "They welcome people and help keep order",
              [
                "Ushers welcome worshippers and help the service run smoothly.",
                "Recall the ushers' role.",
              ],
            ),
            q1(
              "cre4b-chu-10",
              "foundation",
              "Name one Christian practice that is part of daily life, not only church.",
              mcq(
                [
                  "Only attending church on Sundays",
                  "Praying daily and reading the Bible",
                  "Wearing a special uniform",
                  "Only giving money",
                ],
                1,
              ),
              "Praying daily and reading the Bible",
              [
                "Christian practice includes daily prayer, Bible reading, love and forgiveness.",
                "Recall a daily Christian practice.",
              ],
            ),
            bq({
              key: "cre4b-chu-11",
              difficulty: "standard",
              prompt:
                "List in order the main parts of a church service.",
              answer: text([
                "gathering and praise, prayers, bible reading, sermon, offering, sending out",
                "praise, prayers, bible reading, sermon, offering",
              ]),
              finalAnswer:
                "Gathering and praise → prayers → Bible reading → sermon → offering → sending out",
              steps: [
                [
                  "The service begins with gathering, hymns and praise.",
                  "Opening parts.",
                  "B1",
                ],
                [
                  "Then prayers, Bible reading, sermon, offering and sending out.",
                  "Middle and closing parts.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-chu-12",
              "standard",
              "What is a 'hymn'?",
              mcq(
                [
                  "A type of offering",
                  "A sacred song sung in worship to praise God",
                  "A Bible verse written on stone",
                  "A sermon written down",
                ],
                1,
              ),
              "A sacred song sung in worship to praise God",
              [
                "Hymns are songs of worship sung by the congregation.",
                "Recall what a hymn is.",
              ],
            ),
            q1(
              "cre4b-chu-13",
              "standard",
              "What do 'elders' do in a church?",
              mcq(
                [
                  "They only collect money",
                  "They are mature members who help guide and serve the church",
                  "They build the church building",
                  "They sing in the choir only",
                ],
                1,
              ),
              "They are mature members who help guide and serve the church",
              [
                "Elders are experienced members who help lead and guide the church family.",
                "Recall the role of elders.",
              ],
            ),
            q1(
              "cre4b-chu-14",
              "standard",
              "What happens during 'Lent'?",
              mcq(
                [
                  "It is a season of celebration like Christmas",
                  "It is a season of preparation and self-denial before Easter",
                  "It is when churches close for holidays",
                  "It is the season of harvest",
                ],
                1,
              ),
              "It is a season of preparation and self-denial before Easter",
              [
                "Lent is the forty days of preparation before Easter, often with fasting and prayer.",
                "Recall what Lent is.",
              ],
            ),
            bq({
              key: "cre4b-chu-15",
              difficulty: "standard",
              prompt:
                "Name two ways Christians can serve in church besides the pastor.",
              answer: text([
                "choir member, usher, sunday school teacher, deacon, elder, treasurer",
                "singing in the choir and teaching sunday school",
              ]),
              finalAnswer:
                "E.g. choir member, usher, Sunday school teacher, deacon, elder or treasurer",
              steps: [
                [
                  "Church helpers include ushers, choir members, Sunday school teachers, deacons, elders and treasurers.",
                  "Possible roles.",
                  "B1",
                ],
                [
                  "Name any two of these roles.",
                  "Two valid answers.",
                  "B1",
                ],
              ],
              notes: ["Accept any two church helper roles."],
            }),
            q1(
              "cre4b-chu-16",
              "standard",
              "Read the passage. Why do you think it is important that the 'sending out' is part of the church service?",
              mcq(
                [
                  "It is not important — people should stay in church",
                  "Because Christians are sent to live out their faith in the world, not only worship inside",
                  "Because it is the shortest part",
                  "Because the pastor wants people to go home",
                ],
                1,
              ),
              "Because Christians are sent to live out their faith in the world, not only worship inside",
              [
                "Worship sends people out to be Christ's witnesses in daily life.",
                "Infer the meaning of the sending out.",
              ],
              passage(
                "prose",
                [
                  "After the sermon and the offering, the pastor raises his hands and blesses the people. 'Go in peace,' he says, 'to love and serve the Lord.' The congregation responds, 'Thanks be to God.'",
                  "And so the worshippers leave the church building to carry their faith into their homes, schools and workplaces.",
                ],
                { title: "The end of the service" },
              ),
            ),
            q1(
              "cre4b-chu-17",
              "standard",
              "Why do Christians give an offering in church?",
              mcq(
                [
                  "To pay the pastor's salary only",
                  "To support God's work — the ministry, the poor and the church's needs",
                  "Because it is compulsory by law",
                  "To buy new buildings only",
                ],
                1,
              ),
              "To support God's work — the ministry, the poor and the church's needs",
              [
                "The offering supports ministry, charity and the running of the church.",
                "Recall the purpose of the offering.",
              ],
            ),
            q1(
              "cre4b-chu-18",
              "standard",
              "What is 'Pentecost'?",
              mcq(
                [
                  "A festival celebrating Jesus' birth",
                  "A festival remembering the coming of the Holy Spirit on the disciples",
                  "A day of fasting only",
                  "A harvest festival for farmers",
                ],
                1,
              ),
              "A festival remembering the coming of the Holy Spirit on the disciples",
              [
                "Pentecost celebrates the Holy Spirit coming upon the disciples, fifty days after Easter.",
                "Recall what Pentecost celebrates.",
              ],
            ),
            bq({
              key: "cre4b-chu-19",
              difficulty: "standard",
              prompt:
                "State two Christian practices that should happen every day, not only on Sundays.",
              answer: text([
                "praying daily; reading the bible; helping others; forgiving people; showing love",
                "daily prayer and bible reading",
              ]),
              finalAnswer:
                "Daily prayer and Bible reading (also helping others, forgiving, showing love)",
              steps: [
                [
                  "Prayer and Bible reading are daily practices for Christians.",
                  "First practice.",
                  "B1",
                ],
                [
                  "Helping others, forgiving and showing love are also daily practices.",
                  "Second practice.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4b-chu-20",
              "standard",
              "What does it mean that 'church' can mean both a building and people?",
              mcq(
                [
                  "It is a mistake — church means only buildings",
                  "The building is where Christians meet, but the church is really the people of God",
                  "Church means only the pastor",
                  "Church is the same as a school",
                ],
                1,
              ),
              "The building is where Christians meet, but the church is really the people of God",
              [
                "The people are the church; the building is just where they gather.",
                "Explain the two meanings.",
              ],
            ),
            bq({
              key: "cre4b-chu-21",
              difficulty: "advanced",
              prompt:
                "A classmate says 'Being a Christian is only about going to church on Sunday.' Explain, using what you have learned, why this view is wrong.",
              answer: text([
                "christianity is a way of life — prayer, bible reading, love, forgiveness and helping others should happen every day; church is one part of living as a christian",
                "being a christian means living out faith daily, not only attending church on sunday",
              ]),
              finalAnswer:
                "Christianity is a daily way of life — prayer, love and service — not only Sunday church attendance",
              steps: [
                [
                  "Name daily Christian practices: prayer, Bible reading, love, forgiveness, helping others.",
                  "Daily practices.",
                  "M1",
                ],
                [
                  "Church worship is important but it is one part of living as a Christian.",
                  "Conclusion.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4b-chu-22",
              "advanced",
              "Why is it significant that Jesus said people will know His disciples 'by their love for one another'?",
              mcq(
                [
                  "It means Christians should only love each other",
                  "It means our love for others is the visible proof of our faith in Jesus",
                  "It means love is only for family",
                  "It means we should hide our faith",
                ],
                1,
              ),
              "It means our love for others is the visible proof of our faith in Jesus",
              [
                "Love is how the world recognises true disciples of Jesus.",
                "Analyse the significance of Jesus' words.",
              ],
            ),
            q1(
              "cre4b-chu-23",
              "advanced",
              "Why do you think churches have different leaders for different tasks — pastor, treasurer, ushers, choir?",
              mcq(
                [
                  "Because there are too many people",
                  "Because God's work needs many different gifts and every member can serve",
                  "Because it looks impressive",
                  "Because the pastor cannot do anything",
                ],
                1,
              ),
              "Because God's work needs many different gifts and every member can serve",
              [
                "The church is a body where each person serves with their gifts — like the parts of a body.",
                "Evaluate why churches have many helpers.",
              ],
            ),
            q1(
              "cre4b-chu-24",
              "advanced",
              "Read the passage. What does it mean to be 'sent out' from church into the world as a Christian?",
              mcq(
                [
                  "It means the service is finally over",
                  "It means carrying your faith into daily life — loving, helping and witnessing at home, school and work",
                  "It means going on holiday",
                  "It means never returning to church",
                ],
                1,
              ),
              "It means carrying your faith into daily life — loving, helping and witnessing at home, school and work",
              [
                "Being sent out means living as Christ's witness everywhere, not only in church.",
                "Apply the meaning of the sending out.",
              ],
              passage(
                "prose",
                [
                  "'Go into all the world and preach the good news to all creation,' Jesus told His disciples. 'Whoever believes and is baptized will be saved.'",
                  "After worshipping together, Christians go out to share the good news and live as Jesus' followers wherever they are.",
                ],
                { title: "Sent to the world", source: "Mark 16" },
              ),
            ),
          ],
        }),
      ],
    },
  ],
};
