import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Christian Religious Education — expansion strand.
 * Covers NEW topics not in the base strand "God Our Creator":
 * the birth of Jesus, His miracles and ministry, parables,
 * Christian values, and an introduction to the sacraments.
 * Question keys are prefixed "cre4a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const nativityTable = table(
  ["Event", "What happened"],
  [
    ["Angel Gabriel", "Told Mary she would have a son by the Holy Spirit"],
    ["Journey to Bethlehem", "Mary and Joseph travelled for a census ordered by Caesar Augustus"],
    ["Birth of Jesus", "Jesus was born in a stable and laid in a manger"],
    ["Shepherds", "Angels announced the good news to shepherds who came to worship"],
    ["Wise men", "Wise men followed a star to Bethlehem and gave gifts"],
  ],
  "The story of Jesus' birth",
);

const jesusJourney = flow(
  "The journey of Jesus' family",
  [
    ["Nazareth", "Mary and Joseph lived in Nazareth before the journey"],
    ["Bethlehem", "They travelled to Bethlehem for the census; Jesus was born there"],
    ["Egypt", "The family fled to Egypt to escape King Herod"],
    ["Nazareth again", "After Herod died, the family returned to Nazareth"],
  ],
  { caption: "Where Jesus' family travelled" },
);

const miraclesTable = table(
  ["Miracle", "What Jesus did"],
  [
    ["Water into wine", "At a wedding in Cana, Jesus turned water into wine"],
    ["Healing the sick", "Jesus healed many people, including blind Bartimaeus"],
    ["Feeding the crowd", "Jesus fed more than 5,000 people with five loaves and two fish"],
    ["Calming the storm", "Jesus calmed a storm on the Sea of Galilee"],
    ["Raising the dead", "Jesus raised Jairus' daughter and His friend Lazarus"],
  ],
  "Some miracles of Jesus",
);

const parablesTable = table(
  ["Parable", "The lesson it teaches"],
  [
    ["Good Samaritan", "We must love and help every neighbour, even strangers"],
    ["Prodigal Son", "God forgives sinners who truly repent"],
    ["Sower and the seeds", "Only a heart that obeys God's word bears fruit"],
    ["Lost sheep", "God loves and seeks those who are lost"],
    ["Mustard seed", "God's kingdom starts small and grows very great"],
  ],
  "Some parables of Jesus",
);

const valuesTable = table(
  ["Value", "What it means"],
  [
    ["Love", "Caring for God and for other people"],
    ["Forgiveness", "Pardoning those who have wronged us"],
    ["Honesty", "Telling the truth always"],
    ["Humility", "Not thinking we are better than others"],
    ["Prayer", "Talking to God in worship and thanksgiving"],
  ],
  "Christian values",
);

const sacramentsTable = table(
  ["Sacrament", "What it celebrates"],
  [
    ["Baptism", "We become children of God through water"],
    ["Holy Communion", "We share bread and wine in memory of Jesus"],
    ["Confirmation", "We are strengthened by the gifts of the Holy Spirit"],
    ["Reconciliation", "We confess our sins and receive God's forgiveness"],
    ["Holy Matrimony", "A husband and wife are united before God"],
    ["Holy Orders", "Men are ordained to serve the Church as clergy"],
  ],
  "The seven sacraments",
);

/* ------------------------------------------------------------------ */
/* Strand: Jesus Christ and His Message                                */
/* ------------------------------------------------------------------ */

export const cre4ExpandA: StrandSeed = {
  slug: "jesus-christ-and-his-message",
  title: "Jesus Christ and His Message",
  subStrands: [
    {
      slug: "life-of-jesus",
      title: "The Life of Jesus",
      description:
        "Learn about the birth of Jesus, His miracles, and how He began His ministry of preaching and healing.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "birth-of-jesus",
          title: "The Birth of Jesus",
          summary:
            "Tell the story of Jesus' birth — from the angel's message to Mary to the visit of the wise men.",
          lesson: {
            objectives: [
              "Recall the main events in the story of Jesus' birth",
              "Explain why Jesus was born in Bethlehem",
              "Describe how people responded to the news of His birth",
            ],
            explanation: [
              "God promised long ago that He would send a Saviour to His people. An angel named Gabriel appeared to a young woman called Mary and told her that she would have a son by the power of the Holy Spirit. She was to name Him Jesus, which means 'the Lord saves'.",
              "Mary was engaged to a man named Joseph. When Joseph learned of Mary's pregnancy, an angel appeared to him too and told him not to be afraid. Mary and Joseph lived in Nazareth, but the Roman Emperor Caesar Augustus ordered a census, so the family had to travel to Bethlehem, the town of Joseph's ancestor David.",
              "While they were in Bethlehem, there was no room in the inn, so baby Jesus was born in a stable and laid in a manger — a feeding trough for animals. That night, angels appeared to shepherds in the fields and announced the good news: 'Today a Saviour is born in Bethlehem!' The shepherds hurried to see the baby and worshipped Him.",
              "Later, wise men from the East saw a bright star and followed it to Bethlehem. They brought gifts of gold, frankincense and myrrh and worshipped the child. King Herod wanted to harm the baby, so an angel warned Joseph, and the family fled to Egypt until Herod died. Jesus was truly God becoming human — the greatest gift God has ever given.",
            ],
            keyFacts: [
              {
                title: "Mary",
                statement: "The mother of Jesus, chosen by God to bear the Saviour.",
              },
              {
                title: "Joseph",
                statement: "Jesus' earthly father, a carpenter from Bethlehem's family line.",
              },
              {
                title: "Bethlehem",
                statement: "The town where Jesus was born, because of the census ordered by Caesar Augustus.",
              },
              {
                title: "Manger",
                statement: "The feeding trough in the stable where baby Jesus was laid.",
              },
            ],
            workedExample: {
              problem:
                "Give two reasons why Jesus was born in Bethlehem.",
              steps: [
                "Joseph belonged to the family of David, whose town was Bethlehem.",
                "A census ordered by Caesar Augustus required everyone to register in their own town.",
              ],
              answer:
                "Because Joseph's family came from Bethlehem and a census required registration there",
            },
            commonMistakes: [
              "Thinking Jesus was born in Nazareth — He was born in Bethlehem and grew up in Nazareth",
              "Confusing the manger with a bed — a manger is an animal feeding trough",
              "Thinking only kings worshipped Jesus — humble shepherds worshipped Him too",
            ],
            realLifeLink:
              "Kenyan Christians celebrate Christmas every year with carols, nativity plays and church services, remembering that God sent Jesus to save the world.",
            diagrams: [nativityTable, jesusJourney],
          },
          principles: [
            {
              kind: "definition",
              title: "Incarnation",
              statement:
                "God became human in the person of Jesus Christ.",
            },
            {
              kind: "principle",
              title: "God keeps promises",
              statement:
                "Jesus' birth fulfilled God's promise to send a Saviour.",
            },
          ],
          questions: [
            q1(
              "cre4a-birth-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "King Herod built a great palace",
                  "Wise men followed a star to Bethlehem and gave gifts",
                  "Jesus was baptised in the River Jordan",
                  "Jesus began teaching in the temple",
                ],
                1,
              ),
              "Wise men followed a star to Bethlehem and gave gifts",
              [
                "The wise men came after the shepherds, guided by a star.",
                "Recall the events in the birth story.",
              ],
              table(
                ["Event", "What happened"],
                [
                  ["Shepherds", "Angels announced the good news and they came to worship"],
                  ["Wise men", "?"],
                  ["King Herod", "He was afraid and wanted to harm the baby"],
                ],
                "The story of Jesus' birth",
              ),
            ),
            q1(
              "cre4a-birth-02",
              "foundation",
              "In which town was Jesus born?",
              mcq(["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], 1),
              "Bethlehem",
              [
                "Jesus was born in Bethlehem.",
                "Recall the town of Jesus' birth.",
              ],
            ),
            q1(
              "cre4a-birth-03",
              "foundation",
              "Who was the mother of Jesus?",
              mcq(["Elizabeth", "Mary", "Anna", "Martha"], 1),
              "Mary",
              [
                "Mary was chosen by God to be the mother of Jesus.",
                "Recall Jesus' mother.",
              ],
            ),
            q1(
              "cre4a-birth-04",
              "foundation",
              "Who was the earthly father of Jesus?",
              mcq(["Zechariah", "Abraham", "Joseph", "David"], 2),
              "Joseph",
              [
                "Joseph was Mary's husband and Jesus' earthly father.",
                "Recall Jesus' earthly father.",
              ],
            ),
            q1(
              "cre4a-birth-05",
              "foundation",
              "Why did Mary and Joseph travel to Bethlehem?",
              mcq(
                [
                  "To visit relatives for a wedding",
                  "Because Caesar Augustus ordered a census",
                  "Because they wanted to find work",
                  "Because an angel told them to go",
                ],
                1,
              ),
              "Because Caesar Augustus ordered a census",
              [
                "A census required everyone to register in their own town.",
                "Recall the reason for the journey.",
              ],
            ),
            q1(
              "cre4a-birth-06",
              "foundation",
              "Where was baby Jesus laid because there was no room in the inn?",
              mcq(
                ["In a manger", "In a tomb", "In the temple", "In a boat"],
                0,
              ),
              "In a manger",
              [
                "Jesus was born in a stable and laid in a manger.",
                "Recall where the baby was laid.",
              ],
            ),
            q1(
              "cre4a-birth-07",
              "foundation",
              "Who were the first people to hear the angels announce the birth of Jesus?",
              mcq(
                ["The wise men", "The shepherds", "The priests", "The Roman soldiers"],
                1,
              ),
              "The shepherds",
              [
                "Angels appeared to shepherds in the fields to announce the good news.",
                "Recall who heard the announcement first.",
              ],
            ),
            q1(
              "cre4a-birth-08",
              "foundation",
              "Who followed a star to Bethlehem to worship the baby Jesus?",
              mcq(
                ["The shepherds", "The disciples", "The wise men", "The Pharisees"],
                2,
              ),
              "The wise men",
              [
                "Wise men from the East followed a star to find Jesus.",
                "Recall who followed the star.",
              ],
            ),
            q1(
              "cre4a-birth-09",
              "foundation",
              "What is a manger?",
              mcq(
                [
                  "A bed for kings",
                  "A feeding trough for animals",
                  "A house for shepherds",
                  "A temple where people prayed",
                ],
                1,
              ),
              "A feeding trough for animals",
              [
                "Jesus was laid in a manger, a feeding trough.",
                "Recall what a manger is.",
              ],
            ),
            bq({
              key: "cre4a-birth-10",
              difficulty: "foundation",
              prompt:
                "Name two groups of people who came to worship baby Jesus in Bethlehem.",
              answer: text([
                "the shepherds and the wise men",
                "shepherds and wise men",
              ]),
              finalAnswer: "The shepherds and the wise men",
              steps: [
                [
                  "Angels told the shepherds and they came to worship.",
                  "First group.",
                  "B1",
                ],
                [
                  "Wise men followed the star and worshipped the child.",
                  "Second group.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4a-birth-11",
              "standard",
              "What does the word 'incarnation' mean in relation to Jesus?",
              mcq(
                [
                  "God becoming human in the person of Jesus Christ",
                  "Jesus travelling to many countries",
                  "The Bible being written down",
                  "People building churches for Jesus",
                ],
                0,
              ),
              "God becoming human in the person of Jesus Christ",
              [
                "The incarnation means God took on human form in Jesus.",
                "Recall the meaning of incarnation.",
              ],
            ),
            q1(
              "cre4a-birth-12",
              "standard",
              "What did the angel Gabriel tell Mary about her baby son?",
              mcq(
                [
                  "He would be a great king with an army",
                  "He would be conceived by the Holy Spirit and named Jesus",
                  "He would never suffer or die",
                  "He would live in Egypt forever",
                ],
                1,
              ),
              "He would be conceived by the Holy Spirit and named Jesus",
              [
                "Gabriel said the Holy Spirit would come upon Mary and she was to name Him Jesus.",
                "Recall Gabriel's message to Mary.",
              ],
            ),
            bq({
              key: "cre4a-birth-13",
              difficulty: "standard",
              prompt:
                "Explain why Jesus was born in Bethlehem.",
              answer: text([
                "because joseph's family came from bethlehem and a census ordered by caesar augustus required everyone to register in their own town",
                "joseph belonged to the family of david whose town was bethlehem and the census brought the family there",
              ]),
              finalAnswer:
                "Because Joseph's family came from Bethlehem and a census required registration there",
              steps: [
                [
                  "Joseph's family line traced back to David of Bethlehem.",
                  "First reason.",
                  "M1",
                ],
                [
                  "A census ordered by Caesar Augustus required registration in one's own town.",
                  "Second reason.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-birth-14",
              "standard",
              "What gifts did the wise men bring for baby Jesus?",
              mcq(
                [
                  "Bread, fish and wine",
                  "Gold, frankincense and myrrh",
                  "Silver, grain and oil",
                  "Horses, chariots and shields",
                ],
                1,
              ),
              "Gold, frankincense and myrrh",
              [
                "The wise men brought gold, frankincense and myrrh.",
                "Recall the gifts of the wise men.",
              ],
            ),
            q1(
              "cre4a-birth-15",
              "standard",
              "Why did the family flee to Egypt after Jesus was born?",
              mcq(
                [
                  "Because there was a famine in Bethlehem",
                  "Because King Herod wanted to kill the baby and an angel warned Joseph",
                  "Because they wanted to find work",
                  "Because the wise men told them to go",
                ],
                1,
              ),
              "Because King Herod wanted to kill the baby and an angel warned Joseph",
              [
                "Herod feared a new king and ordered all boys under two killed; an angel warned Joseph to flee.",
                "Recall why the family fled.",
              ],
            ),
            q1(
              "cre4a-birth-16",
              "standard",
              "Read the passage. Why do you think God chose humble shepherds to hear the good news first?",
              mcq(
                [
                  "Because shepherds were rich and powerful",
                  "Because God loves and cares for humble, ordinary people",
                  "Because the angels made a mistake",
                  "Because shepherds asked to hear the news",
                ],
                1,
              ),
              "Because God loves and cares for humble, ordinary people",
              [
                "God chose humble shepherds, showing He cares for ordinary people.",
                "Infer the meaning of the story.",
              ],
              passage(
                "prose",
                [
                  "That night there were shepherds in the fields, watching over their sheep. Suddenly an angel appeared, and the glory of the Lord shone around them. The angel said, 'Do not be afraid. I bring you good news of great joy: today a Saviour is born in Bethlehem!'",
                  "The shepherds hurried to Bethlehem, found the baby lying in a manger, and worshipped Him.",
                ],
                { title: "The shepherds and the angels" },
              ),
            ),
            q1(
              "cre4a-birth-17",
              "standard",
              "Why is Jesus' birth celebrated at Christmas?",
              mcq(
                [
                  "Because it is a harvest festival",
                  "Because Christians remember the day God sent His Son to save the world",
                  "Because schools close for the holiday",
                  "Because it is the start of the rainy season",
                ],
                1,
              ),
              "Because Christians remember the day God sent His Son to save the world",
              [
                "Christmas celebrates the birth of Jesus, the Saviour.",
                "Recall the meaning of Christmas.",
              ],
            ),
            bq({
              key: "cre4a-birth-18",
              difficulty: "standard",
              prompt:
                "Give two reasons why the birth of Jesus is the greatest gift from God.",
              answer: text([
                "because jesus is god becoming human to save us from sin; because he is the promised saviour whom god promised to send",
                "jesus saves us from sin and he is the son of god who came to earth for us",
              ]),
              finalAnswer:
                "Jesus is God becoming human to save us from sin — the promised Saviour",
              steps: [
                [
                  "Jesus is God becoming human (the incarnation).",
                  "First reason.",
                  "M1",
                ],
                [
                  "Jesus came to save people from sin.",
                  "Second reason.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-birth-19",
              "standard",
              "What did King Herod try to do to baby Jesus, and what happened instead?",
              mcq(
                [
                  "He gave Jesus a throne, but Jesus refused it",
                  "He ordered boys under two killed, but an angel warned Joseph and the family fled",
                  "He adopted Jesus as his own son",
                  "He built a temple for Jesus",
                ],
                1,
              ),
              "He ordered boys under two killed, but an angel warned Joseph and the family fled",
              [
                "Herod's plan failed because an angel warned Joseph to take the family to Egypt.",
                "Recall what Herod tried and what happened.",
              ],
            ),
            q1(
              "cre4a-birth-20",
              "advanced",
              "Why does it matter that Jesus was born as a baby and grew up like any other child?",
              mcq(
                [
                  "It shows Jesus was not really God",
                  "It shows Jesus fully understands human life because He lived it",
                  "It proves miracles are not possible",
                  "It means Jesus had no special purpose",
                ],
                1,
              ),
              "It shows Jesus fully understands human life because He lived it",
              [
                "Jesus lived a real human life, so He understands us fully.",
                "Explain the significance of Jesus' human childhood.",
              ],
            ),
            q1(
              "cre4a-birth-21",
              "advanced",
              "What was unique about how Jesus was conceived compared with ordinary births?",
              mcq(
                [
                  "His parents were very rich",
                  "He was conceived by the Holy Spirit without a human father",
                  "He was born in a palace",
                  "He was born before the world was created",
                ],
                1,
              ),
              "He was conceived by the Holy Spirit without a human father",
              [
                "The Bible teaches Mary conceived by the Holy Spirit.",
                "Recall the unique conception of Jesus.",
              ],
            ),
            bq({
              key: "cre4a-birth-22",
              difficulty: "advanced",
              prompt:
                "A classmate says Jesus' birth was just an ordinary event that happened by chance. Using what you have learned, explain why Christians disagree.",
              answer: text([
                "christians believe jesus' birth was planned by god long before; the old testament promised a saviour and the birth fulfilled that promise",
                "god planned jesus' birth to save people from sin; it was not by chance",
              ]),
              finalAnswer:
                "Jesus' birth was planned by God to fulfil His promise of a Saviour — not by chance",
              steps: [
                [
                  "God promised a Saviour long ago in the Old Testament.",
                  "First point.",
                  "M1",
                ],
                [
                  "Jesus' birth fulfilled that promise to save people from sin.",
                  "Second point.",
                  "A1",
                ],
              ],
              notes: [
                "Accept answers referring to prophecy and God's promise.",
              ],
            }),
            q1(
              "cre4a-birth-23",
              "foundation",
              "What does the name 'Jesus' mean?",
              mcq(
                [
                  "God is great",
                  "The Lord saves",
                  "King of kings",
                  "Son of man",
                ],
                1,
              ),
              "The Lord saves",
              [
                "Jesus means 'the Lord saves'.",
                "Recall the meaning of Jesus' name.",
              ],
            ),
            bq({
              key: "cre4a-birth-24",
              difficulty: "standard",
              prompt:
                "Describe what the angels told the shepherds on the night Jesus was born.",
              answer: text([
                "do not be afraid; today a saviour is born in bethlehem; you will find the baby lying in a manger",
                "an angel announced good news of great joy: a saviour was born in bethlehem",
              ]),
              finalAnswer:
                "The angels announced that a Saviour was born in Bethlehem, lying in a manger",
              steps: [
                [
                  "The angels told the shepherds not to be afraid.",
                  "First part of the message.",
                  "B1",
                ],
                [
                  "They announced a Saviour was born in Bethlehem and pointed to the manger.",
                  "Second part of the message.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "miracles-and-ministry",
          title: "Jesus' Miracles and Ministry",
          summary:
            "Describe the miracles Jesus performed and how He began His ministry of preaching and healing.",
          lesson: {
            objectives: [
              "Recall some miracles Jesus performed",
              "Explain what miracles show about Jesus",
              "Describe where and how Jesus began His ministry",
            ],
            explanation: [
              "When Jesus was about thirty years old, He was baptised by John the Baptist in the River Jordan. As Jesus came up from the water, the heavens opened, the Holy Spirit descended like a dove, and a voice from heaven said, 'This is my Son, whom I love.' Jesus then went into the wilderness to be tested, but He did not sin.",
              "Jesus began His ministry in Galilee, around the Sea of Galilee, where He preached that the Kingdom of God had come near. He called twelve men to be His disciples — including Peter, Andrew, James and John — and travelled from town to town teaching and healing.",
              "Jesus performed many miracles — wonderful acts that only God could do. At a wedding in Cana, He turned water into wine, His first miracle. He healed sick people, gave sight to the blind, fed more than five thousand people with only five loaves and two fish, calmed a storm on the Sea of Galilee, and even raised the dead, including His friend Lazarus and Jairus' daughter.",
              "Miracles showed that Jesus is the Son of God and that God's power and love were truly present in Him. They also showed Jesus' compassion — He cared deeply for people who were sick, hungry, afraid or dead. Jesus' ministry taught that the Kingdom of God is about love, forgiveness and serving others.",
            ],
            keyFacts: [
              {
                title: "Baptism",
                statement: "Jesus was baptised by John the Baptist in the River Jordan.",
              },
              {
                title: "Galilee",
                statement: "The region where Jesus spent much of His ministry.",
              },
              {
                title: "Twelve disciples",
                statement: "The twelve men Jesus called to follow Him.",
              },
              {
                title: "Miracle",
                statement: "A wonderful act only God can do, showing His power and love.",
              },
            ],
            workedExample: {
              problem:
                "What was Jesus' first miracle and what does it show about Him?",
              steps: [
                "Jesus' first miracle was turning water into wine at a wedding in Cana.",
                "It shows Jesus has power over creation and cares about people's needs.",
              ],
              answer:
                "Turning water into wine at Cana; it shows His divine power and care",
            },
            commonMistakes: [
              "Thinking John the Baptist and Jesus are the same person",
              "Thinking miracles were only magic tricks — they revealed God's power",
              "Thinking Jesus only preached in Jerusalem — He ministered mainly in Galilee",
            ],
            realLifeLink:
              "Many Kenyan Christians pray for healing and believe God still works through prayer, just as Jesus healed people during His ministry.",
            diagrams: [miraclesTable, img(LANG_IMG.familyStory, "A family gathered around a storyteller sharing a Bible story", "Sharing Bible stories with family")],
          },
          principles: [
            {
              kind: "definition",
              title: "Miracle",
              statement:
                "A wonderful act of God that shows His power and love.",
            },
            {
              kind: "principle",
              title: "Compassion",
              statement:
                "Jesus healed and helped people because He cared for them.",
            },
          ],
          questions: [
            q1(
              "cre4a-ministry-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jesus fed a crowd with five loaves and two fish",
                  "Jesus wrote a book about fishing",
                  "Jesus opened a shop in Capernaum",
                  "Jesus became king of Galilee",
                ],
                0,
              ),
              "Jesus fed a crowd with five loaves and two fish",
              [
                "The feeding of the five thousand is one of Jesus' miracles.",
                "Recall the miracles of Jesus.",
              ],
              table(
                ["Miracle", "What Jesus did"],
                [
                  ["Water into wine", "At a wedding in Cana, Jesus turned water into wine"],
                  ["Feeding the crowd", "?"],
                  ["Calming the storm", "Jesus calmed a storm on the Sea of Galilee"],
                ],
                "Some miracles of Jesus",
              ),
            ),
            q1(
              "cre4a-ministry-02",
              "foundation",
              "Where was Jesus baptised?",
              mcq(["In the Nile", "In the River Jordan", "In the Sea of Galilee", "In a well at Nazareth"], 1),
              "In the River Jordan",
              [
                "Jesus was baptised in the River Jordan by John the Baptist.",
                "Recall where Jesus was baptised.",
              ],
            ),
            q1(
              "cre4a-ministry-03",
              "foundation",
              "Who baptised Jesus?",
              mcq(["Peter", "James", "John the Baptist", "Moses"], 2),
              "John the Baptist",
              [
                "John the Baptist baptised Jesus in the Jordan.",
                "Recall who baptised Jesus.",
              ],
            ),
            q1(
              "cre4a-ministry-04",
              "foundation",
              "What was Jesus' first miracle?",
              mcq(
                [
                  "Raising Lazarus from the dead",
                  "Turning water into wine at a wedding in Cana",
                  "Feeding five thousand people",
                  "Walking on water",
                ],
                1,
              ),
              "Turning water into wine at a wedding in Cana",
              [
                "Jesus' first miracle was at the wedding in Cana.",
                "Recall the first miracle.",
              ],
            ),
            q1(
              "cre4a-ministry-05",
              "foundation",
              "What did Jesus use to feed the crowd of more than five thousand?",
              mcq(
                [
                  "Ten loaves and five fish",
                  "Five loaves and two fish",
                  "A hundred baskets of bread",
                  "Two loaves and ten fish",
                ],
                1,
              ),
              "Five loaves and two fish",
              [
                "A boy gave Jesus five loaves and two fish, and everyone was fed.",
                "Recall what Jesus used to feed the crowd.",
              ],
            ),
            q1(
              "cre4a-ministry-06",
              "foundation",
              "What did Jesus calm during a storm on the Sea of Galilee?",
              mcq(
                ["A wild animal", "A storm with strong wind and waves", "A crowd of enemies", "A fire in a boat"],
                1,
              ),
              "A storm with strong wind and waves",
              [
                "Jesus calmed the storm while the disciples were in a boat.",
                "Recall what Jesus calmed.",
              ],
            ),
            q1(
              "cre4a-ministry-07",
              "foundation",
              "What did Jesus say to calm the storm?",
              mcq(
                ["Open your eyes and see", "Peace, be still!", "Come out of him!", "Your faith has saved you"],
                1,
              ),
              "Peace, be still!",
              [
                "Jesus said 'Peace, be still' and the storm stopped.",
                "Recall Jesus' words to the storm.",
              ],
            ),
            q1(
              "cre4a-ministry-08",
              "foundation",
              "Whose daughter did Jesus raise from the dead?",
              mcq(["Mary's", "Jairus'", "Herod's", "Joseph's"], 1),
              "Jairus'",
              [
                "Jesus raised Jairus' daughter, saying 'Talitha cumi' — little girl, get up.",
                "Recall whose daughter was raised.",
              ],
            ),
            q1(
              "cre4a-ministry-09",
              "foundation",
              "What did Jesus heal in blind Bartimaeus?",
              mcq(["A broken leg", "Blindness", "A fever", "Lameness"], 1),
              "Blindness",
              [
                "Bartimaeus was blind and Jesus gave him sight.",
                "Recall what Jesus healed in Bartimaeus.",
              ],
            ),
            bq({
              key: "cre4a-ministry-10",
              difficulty: "foundation",
              prompt:
                "Name two of the twelve disciples that Jesus called to follow Him.",
              answer: text([
                "peter and andrew",
                "james and john",
                "peter, james and john",
              ]),
              finalAnswer:
                "e.g. Peter and Andrew, or James and John",
              steps: [
                [
                  "Peter and Andrew were fishermen Jesus called first.",
                  "First pair of disciples.",
                  "B1",
                ],
                [
                  "James and John were also called as disciples.",
                  "Second pair of disciples.",
                  "B1",
                ],
              ],
              notes: ["Accept any two of the twelve disciples."],
            }),
            q1(
              "cre4a-ministry-11",
              "standard",
              "What does a miracle show about Jesus?",
              mcq(
                [
                  "That He was a clever magician",
                  "That He has the power and love of God",
                  "That He only wanted attention",
                  "That He did not care about people",
                ],
                1,
              ),
              "That He has the power and love of God",
              [
                "Miracles revealed Jesus as the Son of God with divine power.",
                "Explain what miracles show.",
              ],
            ),
            q1(
              "cre4a-ministry-12",
              "standard",
              "Where did Jesus spend much of His ministry, preaching and teaching?",
              mcq(
                ["In the city of Rome", "Around the Sea of Galilee in Galilee", "In the desert of Sinai", "In the temple in Jerusalem only"],
                1,
              ),
              "Around the Sea of Galilee in Galilee",
              [
                "Jesus ministered mainly in Galilee around the Sea of Galilee.",
                "Recall where Jesus ministered.",
              ],
            ),
            bq({
              key: "cre4a-ministry-13",
              difficulty: "standard",
              prompt:
                "Describe what happened when Jesus fed the five thousand people.",
              answer: text([
                "a boy gave jesus five loaves and two fish; jesus blessed the food and there was enough for everyone with leftovers",
                "jesus multiplied five loaves and two fish so that everyone ate and there were twelve baskets left",
              ]),
              finalAnswer:
                "A boy gave five loaves and two fish; Jesus multiplied them so all were fed",
              steps: [
                [
                  "A boy offered five loaves and two fish.",
                  "What was given.",
                  "B1",
                ],
                [
                  "Jesus multiplied the food; everyone ate and leftovers were gathered.",
                  "What happened.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-ministry-14",
              "standard",
              "What lesson does the feeding of the five thousand teach us?",
              mcq(
                [
                  "We should keep all our food for ourselves",
                  "Jesus cares for people's needs and we should share what we have",
                  "Miracles only happen at weddings",
                  "It is wrong to eat fish",
                ],
                1,
              ),
              "Jesus cares for people's needs and we should share what we have",
              [
                "Jesus fed everyone and taught us to share and care for others.",
                "Explain the lesson of the miracle.",
              ],
            ),
            q1(
              "cre4a-ministry-15",
              "standard",
              "Read the passage. What does turning water into wine show about Jesus?",
              mcq(
                [
                  "Jesus was a wine seller",
                  "Jesus has power over creation and cares about people's needs",
                  "Jesus did not like weddings",
                  "Water is more valuable than wine",
                ],
                1,
              ),
              "Jesus has power over creation and cares about people's needs",
              [
                "The miracle showed Jesus' divine power and compassion.",
                "Infer the meaning from the story.",
              ],
              passage(
                "prose",
                [
                  "At a wedding in the town of Cana, the wine ran out. Jesus' mother told Him about the problem. Jesus told the servants to fill six jars with water, and when they drew some out, it had become the best wine. This was the first miracle Jesus performed.",
                ],
                { title: "The wedding at Cana" },
              ),
            ),
            bq({
              key: "cre4a-ministry-16",
              difficulty: "standard",
              prompt:
                "Explain why Jesus performed miracles such as healing the sick and feeding the hungry.",
              answer: text([
                "to show that he is the son of god and that god's love and power are in him; and because he had compassion for people's needs",
                "to prove he is god's son and to show god's love by helping people who were suffering",
              ]),
              finalAnswer:
                "To show He is the Son of God and to reveal God's love and compassion for people",
              steps: [
                [
                  "Miracles showed Jesus' divine power and identity as God's Son.",
                  "First reason.",
                  "M1",
                ],
                [
                  "Jesus had compassion for people in need.",
                  "Second reason.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-ministry-17",
              "standard",
              "What happened when Jesus raised Jairus' daughter?",
              mcq(
                [
                  "She went to sleep and never woke",
                  "Jesus took her hand and said 'Talitha cumi' — she got up",
                  "She was taken to another town",
                  "She became a disciple",
                ],
                1,
              ),
              "Jesus took her hand and said 'Talitha cumi' — she got up",
              [
                "Jesus spoke to the dead girl and she rose to life.",
                "Recall what happened with Jairus' daughter.",
              ],
            ),
            q1(
              "cre4a-ministry-18",
              "standard",
              "Why did Jesus call twelve disciples?",
              mcq(
                [
                  "To make them His servants who carried His bags",
                  "To learn from Him, help His ministry and become leaders of His church",
                  "To fight His enemies",
                  "To count money for the temple",
                ],
                1,
              ),
              "To learn from Him, help His ministry and become leaders of His church",
              [
                "The disciples followed Jesus, learned from Him and later led His church.",
                "Explain why Jesus called disciples.",
              ],
            ),
            q1(
              "cre4a-ministry-19",
              "advanced",
              "Why is the raising of Lazarus one of the most powerful signs of Jesus' identity?",
              mcq(
                [
                  "Because Lazarus was a famous king",
                  "Because it shows Jesus has power even over death",
                  "Because it made Lazarus rich",
                  "Because it happened in a palace",
                ],
                1,
              ),
              "Because it shows Jesus has power even over death",
              [
                "Raising Lazarus proved Jesus' power over death and pointed to His own resurrection.",
                "Explain the significance of Lazarus' resurrection.",
              ],
            ),
            bq({
              key: "cre4a-ministry-20",
              difficulty: "advanced",
              prompt:
                "Some people say Jesus' miracles were only tricks to impress people. Explain, using what you have learned, why Christians believe they were real acts of God.",
              answer: text([
                "the miracles were witnessed by many people and showed jesus' power over nature, sickness and death; they revealed him as the son of god rather than being tricks",
                "they were real because they showed power only god has and helped people believe jesus is god's son",
              ]),
              finalAnswer:
                "Miracles were real acts of God showing power only God has, not tricks",
              steps: [
                [
                  "Miracles showed power over nature, sickness and death.",
                  "First point.",
                  "M1",
                ],
                [
                  "They revealed Jesus as the Son of God and led people to faith.",
                  "Second point.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-ministry-21",
              "advanced",
              "How do Jesus' miracles show both His humanity and His divinity?",
              mcq(
                [
                  "He never got tired so He was only divine",
                  "He felt compassion and hunger like a human, yet performed acts only God could do",
                  "He refused to touch sick people",
                  "He spoke only in parables and never acted",
                ],
                1,
              ),
              "He felt compassion and hunger like a human, yet performed acts only God could do",
              [
                "Jesus lived as a human with compassion while showing divine power.",
                "Explain how miracles show both natures of Jesus.",
              ],
            ),
            bq({
              key: "cre4a-ministry-22",
              difficulty: "advanced",
              prompt:
                "How can Christians today respond to Jesus' miracles and ministry? Give two ways.",
              answer: text([
                "by trusting jesus in times of difficulty like the disciples learned to do; and by showing compassion and helping those in need like jesus did",
                "trusting jesus when we face problems and caring for others in need",
              ]),
              finalAnswer:
                "Trust Jesus in difficulties and show compassion by helping those in need",
              steps: [
                [
                  "Trust Jesus in difficulties, as the disciples learned to do.",
                  "First response.",
                  "M1",
                ],
                [
                  "Show compassion and help people in need, as Jesus did.",
                  "Second response.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-ministry-23",
              "standard",
              "What happened at Jesus' baptism that showed He was the Son of God?",
              mcq(
                [
                  "The river turned into wine",
                  "The heavens opened, the Holy Spirit descended like a dove, and a voice said 'This is my Son'",
                  "Angels gave Him a crown",
                  "He walked on water immediately",
                ],
                1,
              ),
              "The heavens opened, the Holy Spirit descended like a dove, and a voice said 'This is my Son'",
              [
                "At His baptism, the Holy Spirit and the Father's voice confirmed Jesus as His Son.",
                "Recall what happened at Jesus' baptism.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "teachings-and-sacraments",
      title: "The Teachings of Jesus and the Sacraments",
      description:
        "Learn about the parables of Jesus, the Christian values He taught, and an introduction to the sacraments of the Church.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "parables-of-jesus",
          title: "The Parables of Jesus",
          summary:
            "Explain what a parable is and tell the stories and lessons of famous parables.",
          lesson: {
            objectives: [
              "Define what a parable is",
              "Retell the Good Samaritan and Prodigal Son parables",
              "Explain the lessons these parables teach",
            ],
            explanation: [
              "A parable is a simple story that Jesus told to teach a deep lesson about God and His kingdom. Jesus used everyday things — farming, shepherds, coins, travellers — so that ordinary people could understand and remember His teaching.",
              "In the parable of the Good Samaritan, a man was attacked by robbers and left hurt on the road. A priest and a Levite passed by without helping, but a Samaritan — a person the Jews despised — stopped, bandaged the man's wounds, took him to an inn and paid for his care. Jesus asked, 'Which of these three was a neighbour to the man?' The answer: the one who showed mercy. Jesus taught that a true neighbour is anyone who shows love and helps, even someone we do not like.",
              "In the parable of the Prodigal Son, a young man demanded his share of his father's property, left home and wasted all his money. When he was hungry and desperate, he decided to return and ask to be a servant. But his father ran to meet him, forgave him and celebrated with a feast. Jesus taught that God loves sinners who truly repent and welcomes them back with joy.",
              "In the parable of the Sower, a farmer scattered seed on four kinds of soil: a hard path, rocky ground, thorny ground and good soil. Only the seed that fell on good soil grew and bore fruit. Jesus explained that the seed is the word of God, and the soils are different kinds of hearts — only a heart that hears and obeys God's word bears good fruit.",
            ],
            keyFacts: [
              {
                title: "Parable",
                statement: "A simple story Jesus told to teach a lesson about God.",
              },
              {
                title: "Good Samaritan",
                statement: "Teaches that we must love and help every neighbour.",
              },
              {
                title: "Prodigal Son",
                statement: "Teaches that God forgives and welcomes back those who repent.",
              },
              {
                title: "Sower",
                statement: "Teaches that only an obedient heart bears fruit for God.",
              },
            ],
            workedExample: {
              problem:
                "What lesson does the parable of the Good Samaritan teach?",
              steps: [
                "A Samaritan helped a hurt stranger when others passed by.",
                "Jesus taught that a neighbour is anyone who shows mercy and love.",
              ],
              answer:
                "We must love and help everyone, even people we do not like",
            },
            commonMistakes: [
              "Thinking parables are just fun stories with no meaning — each teaches a lesson",
              "Thinking only Jews can be good neighbours — Jesus used a Samaritan as the hero",
              "Thinking the Prodigal Son was punished — his father forgave and celebrated",
            ],
            realLifeLink:
              "Kenyan children learn the Good Samaritan in Sunday school and it inspires them to help classmates and strangers in need.",
            diagrams: [parablesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Parable",
              statement:
                "A story Jesus told to teach a lesson about God's kingdom.",
            },
            {
              kind: "principle",
              title: "Mercy",
              statement:
                "Jesus taught that true neighbours show mercy and love.",
            },
          ],
          questions: [
            q1(
              "cre4a-parables-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "God loves and seeks those who are lost",
                  "We must never forgive enemies",
                  "Farming is the most important work",
                  "Coins are more valuable than sheep",
                ],
                0,
              ),
              "God loves and seeks those who are lost",
              [
                "The lost sheep parable teaches that God seeks the lost.",
                "Recall the lessons of the parables.",
              ],
              table(
                ["Parable", "The lesson it teaches"],
                [
                  ["Good Samaritan", "We must love and help every neighbour"],
                  ["Lost sheep", "?"],
                  ["Mustard seed", "God's kingdom starts small and grows very great"],
                ],
                "Some parables of Jesus",
              ),
            ),
            q1(
              "cre4a-parables-02",
              "foundation",
              "What is a parable?",
              mcq(
                [
                  "A song sung in church",
                  "A simple story Jesus told to teach a lesson",
                  "A law given to Moses",
                  "A kind of bread eaten at feasts",
                ],
                1,
              ),
              "A simple story Jesus told to teach a lesson",
              [
                "Parables are stories with a lesson about God.",
                "Recall the definition of a parable.",
              ],
            ),
            q1(
              "cre4a-parables-03",
              "foundation",
              "Who told the parables?",
              mcq(["Moses", "David", "Jesus", "John the Baptist"], 2),
              "Jesus",
              [
                "Jesus told many parables to teach His followers.",
                "Recall who told parables.",
              ],
            ),
            q1(
              "cre4a-parables-04",
              "foundation",
              "In the parable of the Good Samaritan, who helped the wounded man?",
              mcq(
                ["The priest", "The Levite", "A Samaritan", "A Roman soldier"],
                2,
              ),
              "A Samaritan",
              [
                "The Samaritan stopped and helped even though others passed by.",
                "Recall who helped the wounded man.",
              ],
            ),
            q1(
              "cre4a-parables-05",
              "foundation",
              "In the parable of the Prodigal Son, what did the younger son do after receiving his share of money?",
              mcq(
                [
                  "He saved it all for his old age",
                  "He travelled to a far country and wasted his money",
                  "He gave it all to the poor",
                  "He bought a farm",
                ],
                1,
              ),
              "He travelled to a far country and wasted his money",
              [
                "The younger son wasted everything and became hungry and poor.",
                "Recall what the younger son did.",
              ],
            ),
            q1(
              "cre4a-parables-06",
              "foundation",
              "How did the father respond when the Prodigal Son returned home?",
              mcq(
                [
                  "He refused to talk to him",
                  "He ran to meet him, forgave him and celebrated",
                  "He sent him away again",
                  "He punished him severely",
                ],
                1,
              ),
              "He ran to meet him, forgave him and celebrated",
              [
                "The father forgave his son and held a feast for him.",
                "Recall the father's response.",
              ],
            ),
            q1(
              "cre4a-parables-07",
              "foundation",
              "In the parable of the Sower, what does the good soil represent?",
              mcq(
                [
                  "A hard heart that does not listen",
                  "A heart that hears God's word and obeys it",
                  "A field full of rocks",
                  "A path with no grass",
                ],
                1,
              ),
              "A heart that hears God's word and obeys it",
              [
                "The good soil is a heart that receives and obeys God's word.",
                "Recall what the good soil represents.",
              ],
            ),
            q1(
              "cre4a-parables-08",
              "foundation",
              "Which parable teaches that God loves and seeks those who are lost?",
              mcq(
                ["The mustard seed", "The lost sheep", "The workers in the vineyard", "The ten bridesmaids"],
                1,
              ),
              "The lost sheep",
              [
                "The shepherd left the ninety-nine sheep to find the one that was lost.",
                "Recall which parable teaches about the lost.",
              ],
            ),
            q1(
              "cre4a-parables-09",
              "foundation",
              "What does the parable of the mustard seed teach about God's kingdom?",
              mcq(
                [
                  "It is only for farmers",
                  "It starts very small but grows very great",
                  "It will never grow",
                  "It is hidden forever",
                ],
                1,
              ),
              "It starts very small but grows very great",
              [
                "The tiny mustard seed grows into a great tree, like God's kingdom.",
                "Recall the lesson of the mustard seed.",
              ],
            ),
            bq({
              key: "cre4a-parables-10",
              difficulty: "foundation",
              prompt:
                "Name two parables that Jesus told.",
              answer: text([
                "the good samaritan and the prodigal son",
                "the sower and the lost sheep",
                "the mustard seed and the good samaritan",
              ]),
              finalAnswer: "e.g. The Good Samaritan and the Prodigal Son",
              steps: [
                ["Name one parable, e.g. the Good Samaritan.", "First parable.", "B1"],
                ["Name a second parable, e.g. the Prodigal Son.", "Second parable.", "B1"],
              ],
              notes: ["Accept any two parables of Jesus."],
            }),
            q1(
              "cre4a-parables-11",
              "standard",
              "Why did Jesus use parables to teach?",
              mcq(
                [
                  "Because He could not speak clearly",
                  "Because simple stories help people understand and remember deep truths",
                  "Because He wanted to confuse His enemies",
                  "Because writing books was forbidden",
                ],
                1,
              ),
              "Because simple stories help people understand and remember deep truths",
              [
                "Parables made deep truths easy to understand and remember.",
                "Explain why Jesus used parables.",
              ],
            ),
            q1(
              "cre4a-parables-12",
              "standard",
              "What lesson does the parable of the Good Samaritan teach about who our neighbour is?",
              mcq(
                [
                  "Only people who live next door",
                  "Anyone who shows love and helps others, even strangers or enemies",
                  "Only fellow church members",
                  "Only rich people",
                ],
                1,
              ),
              "Anyone who shows love and helps others, even strangers or enemies",
              [
                "Jesus showed that neighbourly love crosses all barriers.",
                "Explain the lesson about neighbours.",
              ],
            ),
            bq({
              key: "cre4a-parables-13",
              difficulty: "standard",
              prompt:
                "Explain what the Prodigal Son parable teaches about forgiveness.",
              answer: text([
                "god forgives and welcomes back sinners who truly repent; the father celebrated his son's return instead of punishing him",
                "god loves sinners who repent and forgives them, just as the father forgave his son",
              ]),
              finalAnswer:
                "God forgives and welcomes back those who truly repent",
              steps: [
                [
                  "The son returned repentant and the father forgave him.",
                  "What the story shows.",
                  "M1",
                ],
                [
                  "It teaches that God welcomes back repentant sinners.",
                  "The lesson.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre4a-parables-14",
              difficulty: "standard",
              prompt:
                "In the parable of the Sower, what do the four kinds of soil represent, and which one bears fruit?",
              answer: text([
                "the soils represent different kinds of hearts: hard, shallow, distracted and good; only the good soil, a heart that obeys god's word, bears fruit",
                "hard soil is a closed heart, rocky soil is shallow faith, thorny soil is a distracted heart, good soil is an obedient heart",
              ]),
              finalAnswer:
                "The soils are different hearts; only the obedient heart (good soil) bears fruit",
              steps: [
                [
                  "The soils represent different kinds of hearts.",
                  "What the soils mean.",
                  "M1",
                ],
                [
                  "Only the good soil — an obedient heart — bears fruit.",
                  "Which soil bears fruit.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-parables-15",
              "standard",
              "Read the passage. Who does Jesus say is the true neighbour in the story?",
              mcq(
                [
                  "The priest who passed by",
                  "The one who showed mercy and helped — the Samaritan",
                  "The robbers",
                  "The innkeeper",
                ],
                1,
              ),
              "The one who showed mercy and helped — the Samaritan",
              [
                "Jesus said the neighbour is the one who showed mercy.",
                "Recall the answer Jesus gave.",
              ],
              passage(
                "prose",
                [
                  "A man travelling from Jerusalem to Jericho was attacked by robbers. They beat him and left him half dead. A priest and a Levite saw him but passed by on the other side. Then a Samaritan came, saw him, had compassion, bandaged his wounds, took him to an inn and paid for his care.",
                  "Jesus asked, 'Which of these three was a neighbour to the man who fell among the robbers?'",
                ],
                { title: "The Good Samaritan" },
              ),
            ),
            q1(
              "cre4a-parables-16",
              "standard",
              "What does the parable of the lost sheep teach about God?",
              mcq(
                [
                  "God only cares about animals",
                  "God loves each person and seeks those who are lost",
                  "Sheep are more important than people",
                  "God gets angry when people are lost",
                ],
                1,
              ),
              "God loves each person and seeks those who are lost",
              [
                "The shepherd searched for the one lost sheep, showing God's love.",
                "Explain the lesson of the lost sheep.",
              ],
            ),
            bq({
              key: "cre4a-parables-17",
              difficulty: "standard",
              prompt:
                "Why was it surprising that Jesus made a Samaritan the hero of the Good Samaritan parable?",
              answer: text([
                "because samaritans were despised by the jews, yet jesus showed that true neighbourly love can come from anyone",
                "jews looked down on samaritans, so jesus surprised his listeners by making a samaritan the hero",
              ]),
              finalAnswer:
                "Because Samaritans were despised, yet Jesus showed love can come from anyone",
              steps: [
                [
                  "Samaritans were looked down on by the Jews.",
                  "Why it was surprising.",
                  "M1",
                ],
                [
                  "Jesus taught that anyone can be a true neighbour.",
                  "The lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-parables-18",
              "standard",
              "In the parable of the Sower, what does the seed represent?",
              mcq(
                ["Money", "The word of God", "A farmer's tools", "Rain"],
                1,
              ),
              "The word of God",
              [
                "Jesus explained the seed is the word of God.",
                "Recall what the seed represents.",
              ],
            ),
            q1(
              "cre4a-parables-19",
              "standard",
              "What lesson do all the parables of Jesus share?",
              mcq(
                [
                  "That life is always easy",
                  "That God's kingdom is about love, mercy, forgiveness and obedience to God",
                  "That only adults can understand God's word",
                  "That miracles happen every day",
                ],
                1,
              ),
              "That God's kingdom is about love, mercy, forgiveness and obedience to God",
              [
                "All parables teach lessons about God's kingdom and how to live.",
                "Identify the shared lesson of the parables.",
              ],
            ),
            q1(
              "cre4a-parables-20",
              "advanced",
              "In the parable of the Sower, what is the difference between the rocky soil and the good soil?",
              mcq(
                [
                  "Rocky soil is deeper than good soil",
                  "Rocky soil receives the word with joy but falls away in trouble; good soil keeps obeying and bears fruit",
                  "There is no difference between them",
                  "Rocky soil produces more fruit",
                ],
                1,
              ),
              "Rocky soil receives the word with joy but falls away in trouble; good soil keeps obeying and bears fruit",
              [
                "Rocky soil is shallow faith that falls away; good soil is lasting obedience.",
                "Compare the two soils.",
              ],
            ),
            q1(
              "cre4a-parables-21",
              "advanced",
              "A student says parables are just entertaining stories with no real meaning. How would you correct this using what you have learned?",
              mcq(
                [
                  "Agree with the student — parables have no meaning",
                  "Disagree — every parable teaches a lesson about God's kingdom and how to live",
                  "Agree — Jesus told parables only to pass time",
                  "Parables are only for farmers",
                ],
                1,
              ),
              "Disagree — every parable teaches a lesson about God's kingdom and how to live",
              [
                "Parables were Jesus' way of teaching deep truths simply.",
                "Correct the misunderstanding about parables.",
              ],
            ),
            bq({
              key: "cre4a-parables-22",
              difficulty: "advanced",
              prompt:
                "How can a Grade 4 student apply the lessons of the parables in daily life? Give two ways.",
              answer: text([
                "by showing mercy and helping others like the good samaritan; and by forgiving those who wrong us like the prodigal son's father",
                "helping neighbours in need and forgiving people who hurt us; also obeying god's word like the good soil",
              ]),
              finalAnswer:
                "Show mercy to neighbours and forgive those who wrong us",
              steps: [
                [
                  "Show mercy and help others, like the Good Samaritan.",
                  "First application.",
                  "M1",
                ],
                [
                  "Forgive those who wrong us, like the father in the Prodigal Son.",
                  "Second application.",
                  "A1",
                ],
              ],
              notes: [
                "Accept applications of any parable lesson.",
              ],
            }),
            q1(
              "cre4a-parables-23",
              "standard",
              "In the parable of the lost sheep, why did the shepherd leave the ninety-nine sheep to find the one that was lost?",
              mcq(
                [
                  "Because the ninety-nine sheep were not his",
                  "Because every sheep was precious to him and he loved the lost one",
                  "Because the lost sheep was the biggest",
                  "Because he wanted to sell the ninety-nine",
                ],
                1,
              ),
              "Because every sheep was precious to him and he loved the lost one",
              [
                "The shepherd loved each sheep and searched for the lost one, like God seeks the lost.",
                "Explain the shepherd's action.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "christian-values",
          title: "Christian Values Taught by Jesus",
          summary:
            "Explain the values Jesus taught — love, forgiveness, honesty, humility and prayer — and how to live them.",
          lesson: {
            objectives: [
              "Recall the greatest commandments Jesus taught",
              "Describe Christian values such as forgiveness, honesty and humility",
              "Explain what prayer is and why Jesus taught the Lord's Prayer",
            ],
            explanation: [
              "Jesus taught that the most important commandment is to love God with all our heart, soul, mind and strength, and the second is to love our neighbour as ourselves. Everything else in the law depends on these two commands. Love is the heart of everything Jesus taught.",
              "Jesus taught forgiveness. While hanging on the cross, He prayed, 'Father, forgive them, for they do not know what they are doing.' He forgave those who crucified Him. Christians are called to forgive others as God forgives us, because holding on to anger hurts us and breaks relationships.",
              "Jesus also taught honesty, humility and service. He said the truth will set us free, warned against showing off our good deeds, and washed His disciples' feet to show that the greatest is the one who serves. Honesty means always telling the truth; humility means not thinking we are better than others.",
              "Jesus taught His disciples to pray. He gave them the Lord's Prayer — 'Our Father in heaven...' — to teach them how to talk to God with reverence, thanksgiving and trust. Prayer is how Christians worship God, thank Him, confess sins and ask for help. Kenyan Christians pray together as families and in church every day.",
            ],
            keyFacts: [
              {
                title: "Greatest commandment",
                statement: "Love God with all your heart; love your neighbour as yourself.",
              },
              {
                title: "Forgiveness",
                statement: "Jesus forgave even those who crucified Him.",
              },
              {
                title: "Lord's Prayer",
                statement: "The prayer Jesus taught His disciples, beginning 'Our Father'.",
              },
              {
                title: "Golden Rule",
                statement: "Do to others as you would have them do to you.",
              },
            ],
            workedExample: {
              problem:
                "What are the two greatest commandments Jesus taught?",
              steps: [
                "Love God with all your heart, soul, mind and strength.",
                "Love your neighbour as yourself.",
              ],
              answer:
                "Love God completely and love your neighbour as yourself",
            },
            commonMistakes: [
              "Thinking forgiveness means forgetting what happened — it means pardoning and letting go of bitterness",
              "Thinking humility means thinking badly of yourself — it means thinking of others",
              "Thinking prayer is only asking for things — it also includes worship and thanksgiving",
            ],
            realLifeLink:
              "Kenyan families pray together before meals and before bed, and many churches end services with prayers of forgiveness and peace.",
            diagrams: [valuesTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Love",
              statement: "Love for God and neighbour is the greatest commandment.",
            },
            {
              kind: "principle",
              title: "Forgiveness",
              statement: "As God forgives us, we must forgive others.",
            },
          ],
          questions: [
            q1(
              "cre4a-values-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Pardoning those who have wronged us",
                  "Always winning arguments",
                  "Collecting many possessions",
                  "Talking loudly in church",
                ],
                0,
              ),
              "Pardoning those who have wronged us",
              [
                "Forgiveness means pardoning those who wronged us.",
                "Recall the meaning of forgiveness.",
              ],
              table(
                ["Value", "What it means"],
                [
                  ["Love", "Caring for God and for other people"],
                  ["Forgiveness", "?"],
                  ["Honesty", "Telling the truth always"],
                ],
                "Christian values",
              ),
            ),
            q1(
              "cre4a-values-02",
              "foundation",
              "What is the greatest commandment Jesus taught?",
              mcq(
                [
                  "Love God with all your heart, soul, mind and strength",
                  "Never tell lies",
                  "Go to church every day",
                  "Give all your money to the poor",
                ],
                0,
              ),
              "Love God with all your heart, soul, mind and strength",
              [
                "The greatest commandment is to love God completely.",
                "Recall the greatest commandment.",
              ],
            ),
            q1(
              "cre4a-values-03",
              "foundation",
              "What is the second greatest commandment?",
              mcq(
                [
                  "Love your neighbour as yourself",
                  "Remember the Sabbath day",
                  "Do not steal",
                  "Honour your father and mother",
                ],
                0,
              ),
              "Love your neighbour as yourself",
              [
                "The second commandment is to love our neighbour as ourselves.",
                "Recall the second commandment.",
              ],
            ),
            q1(
              "cre4a-values-04",
              "foundation",
              "What does forgiveness mean?",
              mcq(
                [
                  "Forgetting that anything happened",
                  "Pardoning someone who has wronged you",
                  "Punishing the person who hurt you",
                  "Telling everyone about the wrong",
                ],
                1,
              ),
              "Pardoning someone who has wronged you",
              [
                "Forgiveness means pardoning and letting go of bitterness.",
                "Recall the meaning of forgiveness.",
              ],
            ),
            q1(
              "cre4a-values-05",
              "foundation",
              "What is honesty?",
              mcq(
                [
                  "Telling only part of the truth",
                  "Telling the truth always",
                  "Keeping secrets from everyone",
                  "Agreeing with everything",
                ],
                1,
              ),
              "Telling the truth always",
              [
                "Honesty means always telling the truth.",
                "Recall the meaning of honesty.",
              ],
            ),
            q1(
              "cre4a-values-06",
              "foundation",
              "What is humility?",
              mcq(
                [
                  "Thinking you are better than everyone",
                  "Not thinking you are better than others",
                  "Refusing to try new things",
                  "Wearing simple clothes only",
                ],
                1,
              ),
              "Not thinking you are better than others",
              [
                "Humility means thinking of others, not boasting.",
                "Recall the meaning of humility.",
              ],
            ),
            q1(
              "cre4a-values-07",
              "foundation",
              "What is prayer?",
              mcq(
                [
                  "Singing alone in the bathroom",
                  "Talking to God in worship, thanksgiving and asking for help",
                  "Reading newspapers",
                  "Writing letters to friends",
                ],
                1,
              ),
              "Talking to God in worship, thanksgiving and asking for help",
              [
                "Prayer is talking to God — worship, thanks and requests.",
                "Recall what prayer is.",
              ],
            ),
            bq({
              key: "cre4a-values-08",
              difficulty: "foundation",
              prompt:
                "Name any two Christian values that Jesus taught.",
              answer: text([
                "love and forgiveness",
                "honesty and humility",
                "prayer and service",
              ]),
              finalAnswer: "e.g. Love and forgiveness",
              steps: [
                ["Name one value, e.g. love.", "First value.", "B1"],
                ["Name a second value, e.g. forgiveness.", "Second value.", "B1"],
              ],
              notes: ["Accept any two Christian values."],
            }),
            q1(
              "cre4a-values-09",
              "standard",
              "What is the Lord's Prayer?",
              mcq(
                [
                  "A prayer only priests may say",
                  "The prayer Jesus taught His disciples, beginning 'Our Father in heaven'",
                  "A song sung at weddings",
                  "A list of rules in the Bible",
                ],
                1,
              ),
              "The prayer Jesus taught His disciples, beginning 'Our Father in heaven'",
              [
                "Jesus taught His disciples the Lord's Prayer.",
                "Recall what the Lord's Prayer is.",
              ],
            ),
            q1(
              "cre4a-values-10",
              "standard",
              "What did Jesus teach about loving our enemies?",
              mcq(
                [
                  "Hate them as much as they hate you",
                  "Pray for them and love them as God loves everyone",
                  "Ignore them completely",
                  "Take revenge on them",
                ],
                1,
              ),
              "Pray for them and love them as God loves everyone",
              [
                "Jesus taught us to love even our enemies and pray for them.",
                "Recall Jesus' teaching on enemies.",
              ],
            ),
            bq({
              key: "cre4a-values-11",
              difficulty: "standard",
              prompt:
                "Give two ways a student can show love for others at school.",
              answer: text([
                "help classmates who are struggling; share food and books; be kind and respectful to everyone",
                "helping others, sharing things, being kind and respectful",
              ]),
              finalAnswer:
                "e.g. Helping classmates and sharing things with others",
              steps: [
                ["Give one loving action, e.g. helping a classmate.", "First way.", "B1"],
                ["Give another loving action, e.g. sharing or being kind.", "Second way.", "B1"],
              ],
              notes: ["Accept any two loving actions at school."],
            }),
            q1(
              "cre4a-values-12",
              "standard",
              "Why is honesty important to Christians?",
              mcq(
                [
                  "Because lying makes you taller",
                  "Because God is the God of truth and lying breaks trust with Him and others",
                  "Because teachers like it only",
                  "Because the Bible forbids smiling",
                ],
                1,
              ),
              "Because God is the God of truth and lying breaks trust with Him and others",
              [
                "God values truth; honesty builds trust with God and people.",
                "Explain why honesty matters.",
              ],
            ),
            q1(
              "cre4a-values-13",
              "standard",
              "Read the passage. What is this rule called?",
              mcq(
                [
                  "The Ten Commandments",
                  "The Golden Rule",
                  "The Lord's Prayer",
                  "The Great Commission",
                ],
                1,
              ),
              "The Golden Rule",
              [
                "'Do to others as you would have them do to you' is the Golden Rule.",
                "Identify the name of the rule.",
              ],
              passage(
                "prose",
                [
                  "Jesus said, 'So in everything, do to others what you would have them do to you, for this sums up the Law and the Prophets.'",
                ],
                { title: "A saying of Jesus", source: "Matthew 7:12" },
              ),
            ),
            q1(
              "cre4a-values-14",
              "standard",
              "What does the Golden Rule teach us to do?",
              mcq(
                [
                  "Treat others exactly as they treat us",
                  "Do to others as we would want them to do to us",
                  "Only help people who can help us back",
                  "Always put ourselves first",
                ],
                1,
              ),
              "Do to others as we would want them to do to us",
              [
                "The Golden Rule teaches treating others as we want to be treated.",
                "Recall the Golden Rule.",
              ],
            ),
            q1(
              "cre4a-values-15",
              "standard",
              "What does it mean to serve others as Jesus did?",
              mcq(
                [
                  "Ordering people around",
                  "Helping and caring for people who are in need",
                  "Working only for money",
                  "Waiting for others to serve you",
                ],
                1,
              ),
              "Helping and caring for people who are in need",
              [
                "Jesus served others; we serve by helping those in need.",
                "Explain what serving means.",
              ],
            ),
            bq({
              key: "cre4a-values-16",
              difficulty: "standard",
              prompt:
                "Give two ways a student can show humility.",
              answer: text([
                "admitting when we are wrong; listening to others and not boasting about our achievements",
                "not bragging, admitting mistakes and valuing others",
              ]),
              finalAnswer:
                "e.g. Admitting mistakes and not boasting about achievements",
              steps: [
                ["Give one humble action, e.g. admitting mistakes.", "First way.", "B1"],
                ["Give another humble action, e.g. not boasting.", "Second way.", "B1"],
              ],
            }),
            q1(
              "cre4a-values-17",
              "standard",
              "What is worship?",
              mcq(
                [
                  "Singing badly in church",
                  "Giving God honour, praise and thanks",
                  "Building a large house for God",
                  "Reading the Bible once a year",
                ],
                1,
              ),
              "Giving God honour, praise and thanks",
              [
                "Worship is honouring and praising God.",
                "Recall what worship is.",
              ],
            ),
            q1(
              "cre4a-values-18",
              "advanced",
              "Why is forgiveness difficult but still important for Christians?",
              mcq(
                [
                  "It is easy and not important at all",
                  "It is hard because of pride and hurt, but it heals relationships and follows Jesus' example",
                  "It means we must forget everything",
                  "It is only needed by adults",
                ],
                1,
              ),
              "It is hard because of pride and hurt, but it heals relationships and follows Jesus' example",
              [
                "Forgiveness is hard but brings healing and obeys Jesus' teaching.",
                "Explain why forgiveness matters despite being hard.",
              ],
            ),
            q1(
              "cre4a-values-19",
              "advanced",
              "A student says, 'It is okay to lie if it helps you get out of trouble.' Using the values Jesus taught, explain why this is wrong.",
              mcq(
                [
                  "Agree — lying is fine if nobody knows",
                  "Disagree — honesty is a commandment and God values truth always",
                  "Agree — trouble justifies lying",
                  "Lying is only wrong on Sundays",
                ],
                1,
              ),
              "Disagree — honesty is a commandment and God values truth always",
              [
                "Jesus taught truthfulness; lying breaks trust with God and people.",
                "Correct the statement using Jesus' teaching.",
              ],
            ),
            q1(
              "cre4a-values-20",
              "advanced",
              "How did Jesus model Christian values for His followers? Give two examples.",
              mcq(
                [
                  "He loved His enemies and forgave those who crucified Him",
                  "He never ate with anyone",
                  "He refused to pray",
                  "He demanded rich offerings",
                ],
                0,
              ),
              "He loved His enemies and forgave those who crucified Him",
              [
                "Jesus forgave His enemies and served others humbly.",
                "Give examples of Jesus modelling values.",
              ],
            ),
            bq({
              key: "cre4a-values-21",
              difficulty: "advanced",
              prompt:
                "Explain how living Christian values affects a person's relationship with God and with other people.",
              answer: text([
                "loving and obeying god draws us closer to him; forgiveness, honesty and kindness build trust and peace with other people",
                "it makes us closer to god through obedience and helps us live peacefully with others",
              ]),
              finalAnswer:
                "It draws us closer to God and builds trust and peace with others",
              steps: [
                [
                  "Loving and obeying God draws us closer to Him.",
                  "Effect on relationship with God.",
                  "M1",
                ],
                [
                  "Values like forgiveness and honesty build good relationships with people.",
                  "Effect on relationships with people.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre4a-values-22",
              difficulty: "standard",
              prompt:
                "List three Christian values and, for each, one way it can be shown at home or school.",
              answer: text([
                "love — helping siblings or classmates; forgiveness — pardoning a friend who wronged you; honesty — telling the truth even when it is hard",
                "honesty — not cheating in class; humility — sharing credit; service — helping at home",
              ]),
              finalAnswer:
                "e.g. Love by helping others, honesty by telling the truth, service by helping at home",
              steps: [
                ["Name a value and show it, e.g. honesty by not cheating.", "First value.", "B1"],
                ["Name a second value and show it, e.g. service by helping at home.", "Second value.", "B1"],
                ["Name a third value and show it, e.g. forgiveness by pardoning a friend.", "Third value.", "B1"],
              ],
              notes: ["Accept any three values with correct examples."],
            }),
            q1(
              "cre4a-values-23",
              "foundation",
              "What does it mean to 'love your neighbour as yourself'?",
              mcq(
                [
                  "Love only people who live near you",
                  "Treat other people with the same care and kindness you want for yourself",
                  "Love yourself more than others",
                  "Love only your family members",
                ],
                1,
              ),
              "Treat other people with the same care and kindness you want for yourself",
              [
                "Loving your neighbour means treating others as you want to be treated.",
                "Explain the meaning of loving your neighbour.",
              ],
            ),
            bq({
              key: "cre4a-values-24",
              difficulty: "standard",
              prompt:
                "Explain why Christians should forgive others, using what Jesus did.",
              answer: text([
                "because jesus forgave even those who crucified him; as god forgives us, we should forgive others",
                "jesus forgave his enemies on the cross, so christians should forgive those who wrong them",
              ]),
              finalAnswer:
                "Because Jesus forgave even those who crucified Him, we should forgive others",
              steps: [
                [
                  "Jesus forgave even His enemies on the cross.",
                  "Jesus' example.",
                  "M1",
                ],
                [
                  "As God forgives us, we should forgive others.",
                  "The teaching for Christians.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "introduction-to-sacraments",
          title: "Introduction to the Sacraments",
          summary:
            "Explain what a sacrament is and describe the main sacraments of the Church.",
          lesson: {
            objectives: [
              "Define what a sacrament is",
              "Name the main sacraments and what they celebrate",
              "Explain why sacraments are important to Christians",
            ],
            explanation: [
              "A sacrament is a sacred sign or celebration through which God gives His grace to His people. Christians believe that sacraments were instituted by Jesus Christ Himself, and they are visible signs of God's invisible work in our lives. The Church celebrates seven sacraments.",
              "Baptism is the sacrament through which a person becomes a child of God and a member of the Church. Water is used as the sign, symbolising washing away sin and new life. Holy Communion (also called the Eucharist) is the sacrament in which we share bread and wine in memory of Jesus' death, believing they are His body and blood given for us.",
              "Confirmation is the sacrament in which the gifts of the Holy Spirit are strengthened in a believer, often marked by the laying on of hands and anointing with oil. Reconciliation (Confession) is the sacrament in which we confess our sins and receive God's forgiveness through the priest. Holy Matrimony unites a husband and wife in a lifelong covenant before God, and Holy Orders ordains men to serve the Church as clergy.",
              "Sacraments matter because they are not empty rituals — they are meetings with God. Through them, Christians receive grace, grow in faith, and are united to Christ and to one another as one body, the Church. In Kenyan churches, baptism and Holy Communion are celebrated with great joy and thanksgiving.",
            ],
            keyFacts: [
              {
                title: "Sacrament",
                statement: "A sacred sign through which God gives His grace.",
              },
              {
                title: "Seven sacraments",
                statement: "Baptism, Confirmation, Holy Communion, Reconciliation, Holy Matrimony and Holy Orders — seven in all.",
              },
              {
                title: "Water",
                statement: "The sign used in Baptism, symbolising new life.",
              },
              {
                title: "Bread and wine",
                statement: "The elements shared in Holy Communion in memory of Jesus.",
              },
            ],
            workedExample: {
              problem:
                "What is a sacrament and name two examples.",
              steps: [
                "A sacrament is a sacred sign through which God gives His grace.",
                "Examples include Baptism and Holy Communion.",
              ],
              answer:
                "A sacred sign of God's grace; e.g. Baptism and Holy Communion",
            },
            commonMistakes: [
              "Thinking sacraments are only traditions — they are signs through which God gives grace",
              "Confusing Baptism with Confirmation — Baptism initiates, Confirmation strengthens",
              "Thinking only Baptism and Communion exist — the Church celebrates seven sacraments",
            ],
            realLifeLink:
              "Many Kenyan babies are baptised in church soon after birth, and families celebrate Holy Communion during Sunday services as a sign of unity with Christ.",
            diagrams: [sacramentsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Sacrament",
              statement:
                "A sacred sign or celebration through which God gives His grace.",
            },
            {
              kind: "principle",
              title: "Grace",
              statement:
                "Sacraments are visible signs of God's invisible, loving work.",
            },
          ],
          questions: [
            q1(
              "cre4a-sacraments-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "We confess our sins and receive God's forgiveness",
                  "We plant trees in the church garden",
                  "We sing the national anthem",
                  "We count the money in the offering",
                ],
                0,
              ),
              "We confess our sins and receive God's forgiveness",
              [
                "Reconciliation is the sacrament of confession and forgiveness.",
                "Recall what each sacrament celebrates.",
              ],
              table(
                ["Sacrament", "What it celebrates"],
                [
                  ["Baptism", "We become children of God through water"],
                  ["Reconciliation", "?"],
                  ["Holy Matrimony", "A husband and wife are united before God"],
                ],
                "The seven sacraments",
              ),
            ),
            q1(
              "cre4a-sacraments-02",
              "foundation",
              "What is a sacrament?",
              mcq(
                [
                  "A rule the priest made up",
                  "A sacred sign through which God gives His grace",
                  "A kind of church building",
                  "A collection of Bible stories",
                ],
                1,
              ),
              "A sacred sign through which God gives His grace",
              [
                "Sacraments are sacred signs of God's grace.",
                "Recall the definition of a sacrament.",
              ],
            ),
            q1(
              "cre4a-sacraments-03",
              "foundation",
              "How many sacraments does the Church celebrate?",
              mcq(["Two", "Three", "Five", "Seven"], 3),
              "Seven",
              [
                "The Church celebrates seven sacraments.",
                "Recall the number of sacraments.",
              ],
            ),
            q1(
              "cre4a-sacraments-04",
              "foundation",
              "What is Baptism?",
              mcq(
                [
                  "A party after a baby is born",
                  "The sacrament through which a person becomes a child of God",
                  "A type of offering in the temple",
                  "A punishment for sinning",
                ],
                1,
              ),
              "The sacrament through which a person becomes a child of God",
              [
                "Baptism makes us children of God and members of the Church.",
                "Recall what Baptism is.",
              ],
            ),
            q1(
              "cre4a-sacraments-05",
              "foundation",
              "What sign is used in the sacrament of Baptism?",
              mcq(["Bread", "Water", "Oil only", "Wine"], 1),
              "Water",
              [
                "Water is used in Baptism, symbolising new life.",
                "Recall the sign of Baptism.",
              ],
            ),
            q1(
              "cre4a-sacraments-06",
              "foundation",
              "What is Holy Communion?",
              mcq(
                [
                  "A meal eaten only on birthdays",
                  "The sacrament of sharing bread and wine in memory of Jesus",
                  "A prayer said at bedtime",
                  "A hymn sung at weddings",
                ],
                1,
              ),
              "The sacrament of sharing bread and wine in memory of Jesus",
              [
                "Holy Communion shares bread and wine in remembrance of Jesus.",
                "Recall what Holy Communion is.",
              ],
            ),
            q1(
              "cre4a-sacraments-07",
              "foundation",
              "What elements are used in Holy Communion?",
              mcq(["Rice and water", "Bread and wine", "Milk and honey", "Oil and salt"], 1),
              "Bread and wine",
              [
                "Bread and wine are shared in Holy Communion.",
                "Recall the elements of Holy Communion.",
              ],
            ),
            q1(
              "cre4a-sacraments-08",
              "foundation",
              "What is Confirmation?",
              mcq(
                [
                  "Being baptised as a baby",
                  "The sacrament that strengthens a believer's faith with the gifts of the Holy Spirit",
                  "Getting married in church",
                  "Confessing sins to a priest",
                ],
                1,
              ),
              "The sacrament that strengthens a believer's faith with the gifts of the Holy Spirit",
              [
                "Confirmation strengthens faith through the Holy Spirit.",
                "Recall what Confirmation is.",
              ],
            ),
            bq({
              key: "cre4a-sacraments-09",
              difficulty: "foundation",
              prompt:
                "Name any two of the seven sacraments.",
              answer: text([
                "baptism and holy communion",
                "confirmation and reconciliation",
                "holy matrimony and holy orders",
              ]),
              finalAnswer: "e.g. Baptism and Holy Communion",
              steps: [
                ["Name one sacrament, e.g. Baptism.", "First sacrament.", "B1"],
                ["Name a second sacrament, e.g. Holy Communion.", "Second sacrament.", "B1"],
              ],
              notes: ["Accept any two of the seven sacraments."],
            }),
            q1(
              "cre4a-sacraments-10",
              "standard",
              "Why is Baptism important for a Christian?",
              mcq(
                [
                  "It gives the person a new bicycle",
                  "It unites the person with Christ's death and resurrection and begins their Christian life",
                  "It makes the person rich",
                  "It is only a party",
                ],
                1,
              ),
              "It unites the person with Christ's death and resurrection and begins their Christian life",
              [
                "Baptism begins the Christian life and unites us to Christ.",
                "Explain the importance of Baptism.",
              ],
            ),
            q1(
              "cre4a-sacraments-11",
              "standard",
              "What happens during Holy Communion?",
              mcq(
                [
                  "People eat a birthday cake",
                  "We remember Jesus' death and share bread and wine as His body and blood",
                  "We plant seeds in the church garden",
                  "We count money for the church",
                ],
                1,
              ),
              "We remember Jesus' death and share bread and wine as His body and blood",
              [
                "Holy Communion is a remembrance of Jesus and a union with Him.",
                "Describe what happens in Holy Communion.",
              ],
            ),
            bq({
              key: "cre4a-sacraments-12",
              difficulty: "standard",
              prompt:
                "Explain why sacraments are important to Christians.",
              answer: text([
                "they are sacred signs through which god gives his grace; they help christians grow in faith and unite them to christ and to one another",
                "they are meetings with god where he gives grace and unites believers as one body",
              ]),
              finalAnswer:
                "Sacraments are sacred signs through which God gives grace and unites believers",
              steps: [
                [
                  "Sacraments are signs through which God gives His grace.",
                  "First point.",
                  "M1",
                ],
                [
                  "They help Christians grow in faith and unite them to Christ and each other.",
                  "Second point.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-sacraments-13",
              "standard",
              "What is the sacrament of Reconciliation (Confession)?",
              mcq(
                [
                  "A party to celebrate good grades",
                  "The sacrament where we confess our sins and receive God's forgiveness",
                  "A hymn sung at funerals",
                  "A prayer for good weather",
                ],
                1,
              ),
              "The sacrament where we confess our sins and receive God's forgiveness",
              [
                "Reconciliation is confession of sins and receiving forgiveness.",
                "Recall what Reconciliation is.",
              ],
            ),
            q1(
              "cre4a-sacraments-14",
              "standard",
              "What is Holy Matrimony?",
              mcq(
                [
                  "A birthday celebration",
                  "The sacrament that unites a husband and wife in a lifelong covenant before God",
                  "A school prize",
                  "A type of fast",
                ],
                1,
              ),
              "The sacrament that unites a husband and wife in a lifelong covenant before God",
              [
                "Holy Matrimony unites husband and wife before God.",
                "Recall what Holy Matrimony is.",
              ],
            ),
            q1(
              "cre4a-sacraments-15",
              "standard",
              "Read the notice. What sacrament is being celebrated?",
              mcq(
                ["Holy Matrimony", "Baptism", "Holy Orders", "Confirmation"],
                1,
              ),
              "Baptism",
              [
                "The notice announces a baptism service.",
                "Identify the sacrament from the notice.",
              ],
              passage(
                "notice",
                [
                  "NOTICE",
                  "The Parish announces the Baptism of baby Baraka, son of Mr. and Mrs. Otieno, on Sunday 14th at 10:00 a.m. at St. Paul's Church, Nairobi. All are welcome.",
                ],
                { title: "Church notice" },
              ),
            ),
            q1(
              "cre4a-sacraments-16",
              "standard",
              "What is Holy Orders?",
              mcq(
                [
                  "A school examination",
                  "The sacrament that ordains men to serve the Church as clergy",
                  "A type of offering",
                  "A feast for the harvest",
                ],
                1,
              ),
              "The sacrament that ordains men to serve the Church as clergy",
              [
                "Holy Orders is ordination to serve the Church.",
                "Recall what Holy Orders is.",
              ],
            ),
            bq({
              key: "cre4a-sacraments-17",
              difficulty: "standard",
              prompt:
                "Distinguish between Baptism and Confirmation.",
              answer: text([
                "baptism is the sacrament through which a person becomes a child of god; confirmation is the sacrament that strengthens a believer's faith with the gifts of the holy spirit",
                "baptism initiates a person into the church; confirmation strengthens and matures their faith",
              ]),
              finalAnswer:
                "Baptism begins Christian life; Confirmation strengthens faith through the Holy Spirit",
              steps: [
                [
                  "Baptism makes a person a child of God and a member of the Church.",
                  "What Baptism does.",
                  "M1",
                ],
                [
                  "Confirmation strengthens faith with the gifts of the Holy Spirit.",
                  "What Confirmation does.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4a-sacraments-18",
              "standard",
              "Why are sacraments called 'signs of grace'?",
              mcq(
                [
                  "Because they are made of gold and silver",
                  "Because they are visible signs of God's invisible, loving work in our lives",
                  "Because only priests can see them",
                  "Because they are written on paper",
                ],
                1,
              ),
              "Because they are visible signs of God's invisible, loving work in our lives",
              [
                "Sacraments are outward signs of God's inward grace.",
                "Explain why they are called signs of grace.",
              ],
            ),
            q1(
              "cre4a-sacraments-19",
              "advanced",
              "Some people say sacraments are just old traditions with no real power. Using what you have learned, explain why Christians disagree.",
              mcq(
                [
                  "Agree — they are only traditions",
                  "Disagree — sacraments were instituted by Jesus and are signs through which He gives grace",
                  "Agree — only the Bible has power",
                  "Sacraments are only for adults",
                ],
                1,
              ),
              "Disagree — sacraments were instituted by Jesus and are signs through which He gives grace",
              [
                "Christians believe Jesus instituted sacraments as means of His grace.",
                "Correct the statement using what was learned.",
              ],
            ),
            q1(
              "cre4a-sacraments-20",
              "advanced",
              "How do the sacraments build Christian community?",
              mcq(
                [
                  "They divide people into groups",
                  "They unite believers to Christ and to one another as one body, the Church",
                  "They are only for priests",
                  "They replace the need for prayer",
                ],
                1,
              ),
              "They unite believers to Christ and to one another as one body, the Church",
              [
                "Sacraments unite us to Christ and to each other.",
                "Explain how sacraments build community.",
              ],
            ),
            q1(
              "cre4a-sacraments-21",
              "standard",
              "What sign or symbol is used in the sacrament of Confirmation?",
              mcq(
                [
                  "Water only",
                  "Holy oil (chrism) and the laying on of hands",
                  "Rice and beans",
                  "A candle only",
                ],
                1,
              ),
              "Holy oil (chrism) and the laying on of hands",
              [
                "Confirmation uses anointing with holy oil and the laying on of hands.",
                "Recall the signs of Confirmation.",
              ],
            ),
            bq({
              key: "cre4a-sacraments-22",
              difficulty: "advanced",
              prompt:
                "A friend says, 'Sacraments are just ceremonies — they do not really do anything.' Using what you have learned, explain why this is not what Christians believe.",
              answer: text([
                "christians believe sacraments are sacred signs instituted by jesus through which he gives his grace; they are meetings with god, not empty ceremonies",
                "they are not just ceremonies because god works through them to give grace and unite believers to christ",
              ]),
              finalAnswer:
                "Sacraments are sacred signs instituted by Jesus through which He gives grace — not empty ceremonies",
              steps: [
                [
                  "Sacraments were instituted by Jesus Himself.",
                  "First point.",
                  "M1",
                ],
                [
                  "They are signs through which God gives grace and unites believers.",
                  "Second point.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
