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

/* KICD Grade 5 Christian Religious Education — expansion strand C.
 * Covers NEW topics: the Sermon on the Mount, the miracles of Jesus,
 * the disciples and the early church, and Christian stewardship/ethics.
 * Question keys are prefixed "cre5c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const sermonTable = table(
  ["Part of the sermon", "What Jesus taught"],
  [
    ["Beatitudes", "Blessed are the poor in spirit, the meek, the merciful and those who hunger for righteousness"],
    ["Salt and light", "Christians should be like salt and light in the world"],
    ["Lord's Prayer", "Jesus taught His disciples how to pray"],
    ["Love enemies", "Love your enemies and pray for those who hate you"],
  ],
  "The Sermon on the Mount",
);

const miraclesTable = table(
  ["Miracle", "What Jesus did"],
  [
    ["Water into wine", "At a wedding in Cana, Jesus turned water into wine"],
    ["Calming the storm", "Jesus calmed a storm on the Sea of Galilee"],
    ["Feeding the five thousand", "Jesus fed a huge crowd with five loaves and two fish"],
    ["Healing the sick", "Jesus healed many sick people, including a man born blind"],
    ["Raising Lazarus", "Jesus raised Lazarus from the dead"],
  ],
  "Some miracles of Jesus",
);

const disciplesTable = table(
  ["Person", "Role in the early church"],
  [
    ["The twelve disciples", "Jesus' closest followers, sent out to preach"],
    ["Peter", "A bold leader of the early church"],
    ["Pentecost", "The day the Holy Spirit came upon the disciples"],
    ["Stephen", "The first Christian to be martyred for his faith"],
    ["Paul", "A great teacher who spread the gospel to many nations"],
  ],
  "The early church",
);

const stewardshipTable = table(
  ["Gift or resource", "How to use it wisely"],
  [
    ["Time", "Use it for prayer, study and helping others"],
    ["Talents", "Develop and use the abilities God has given you"],
    ["Money", "Save, give to the church and avoid waste"],
    ["Creation", "Take care of the environment God made"],
  ],
  "Stewardship in action",
);

/* ------------------------------------------------------------------ */
/* Strand: Jesus' Teachings and the Early Church                       */
/* ------------------------------------------------------------------ */

export const cre5ExpandC: StrandSeed = {
  slug: "jesus-teachings-early-church",
  title: "Teachings of Jesus and the Early Church",
  subStrands: [
    {
      slug: "teachings-of-jesus",
      title: "Teachings of Jesus",
      description:
        "Explore the Sermon on the Mount and the mighty miracles through which Jesus showed His power and compassion.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sermon-on-the-mount",
          title: "The Sermon on the Mount",
          summary:
            "Explain the key teachings of Jesus in the Sermon on the Mount, including the Beatitudes, the Lord's Prayer and love for enemies.",
          lesson: {
            objectives: [
              "Recall where and why Jesus delivered the Sermon on the Mount",
              "Explain the meaning of the Beatitudes",
              "Describe what Jesus taught about prayer and loving enemies",
            ],
            explanation: [
              "Jesus spent much of His ministry preaching and teaching. One of His most famous teachings is called the Sermon on the Mount, because Jesus delivered it on a hillside near the Sea of Galilee. Large crowds came to listen because His words carried authority — He taught as one who truly knew God's truth.",
              "The sermon begins with the Beatitudes — sayings that begin with 'Blessed are...'. Jesus taught that true happiness comes not from money or fame, but from qualities like being poor in spirit (humble before God), meek (gentle), merciful (kind to those who hurt us) and hungry for righteousness (wanting to do what is right).",
              "Jesus also taught His disciples the Lord's Prayer, the prayer He gave them to pray to God our Father. He said Christians should be like salt and light in the world — salt gives flavour and preserves, and light guides people out of darkness. Jesus also gave the hard teaching to love your enemies and pray for those who hate you.",
              "The Beatitudes turn the world's values upside down. The world says the rich and powerful are happy, but Jesus says the humble, the merciful and the peacemakers are truly blessed. Christians try to live these teachings every day, knowing that God's Kingdom values differ from the world's.",
            ],
            keyFacts: [
              {
                title: "Sermon on the Mount",
                statement: "Jesus' famous teaching delivered on a hillside near the Sea of Galilee.",
              },
              {
                title: "Beatitudes",
                statement: "The 'Blessed are...' sayings that begin the sermon.",
              },
              {
                title: "Poor in spirit",
                statement: "Being humble and recognising our need for God.",
              },
              {
                title: "Lord's Prayer",
                statement: "The prayer Jesus taught His disciples to pray to God our Father.",
              },
            ],
            workedExample: {
              problem:
                "What does Jesus mean when He says 'Blessed are the poor in spirit'?",
              steps: [
                "'Poor in spirit' does not mean having no money.",
                "It means being humble and recognising we need God.",
              ],
              answer:
                "It means people who are humble before God and know they need Him are truly blessed",
            },
            commonMistakes: [
              "Thinking 'poor in spirit' means poor in money — it means humble before God",
              "Thinking the Beatitudes were spoken on a plain — they were on a mountain",
              "Thinking love for enemies means never standing up to wrong — Jesus still stood against injustice",
            ],
            realLifeLink:
              "Kenyan Christians often pray the Lord's Prayer together in church every Sunday. Jesus' words 'love your enemies' challenge pupils to forgive classmates who wrong them, just as Kenyan communities practise reconciliation after conflicts.",
            diagrams: [sermonTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Beatitude",
              statement:
                "A saying beginning 'Blessed are...' that describes who is truly happy in God's eyes.",
            },
            {
              kind: "principle",
              title: "Kingdom values",
              statement:
                "Jesus' teachings value humility, mercy and peacemaking over wealth and power.",
            },
          ],
          questions: [
            q1(
              "cre5c-sermon-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jesus taught that love for enemies is required",
                  "Jesus promised kings would rule forever",
                  "Jesus gave Moses the Ten Commandments",
                  "Jesus built the first Temple",
                ],
                0,
              ),
              "Jesus taught that love for enemies is required",
              [
                "The sermon includes the teaching to love your enemies.",
                "Recall the parts of the sermon.",
              ],
              table(
                ["Part of the sermon", "What Jesus taught"],
                [
                  ["Beatitudes", "Blessed are the humble and merciful"],
                  ["Lord's Prayer", "Jesus taught His disciples to pray"],
                  ["Enemies", "?"],
                ],
                "The Sermon on the Mount",
              ),
            ),
            q1(
              "cre5c-sermon-02",
              "foundation",
              "Where did Jesus deliver the Sermon on the Mount?",
              mcq(
                ["In the Temple in Jerusalem", "On a hillside near the Sea of Galilee", "In the wilderness of Judea", "In a boat on the Nile"],
                1,
              ),
              "On a hillside near the Sea of Galilee",
              [
                "Jesus preached the sermon on a mountain, which is why it is called the Sermon on the Mount.",
                "Recall where the sermon was given.",
              ],
            ),
            q1(
              "cre5c-sermon-03",
              "foundation",
              "What are the 'Beatitudes'?",
              mcq(
                [
                  "The laws Moses gave to Israel",
                  "The 'Blessed are...' sayings at the start of the sermon",
                  "The names of Jesus' disciples",
                  "The ten plagues of Egypt",
                ],
                1,
              ),
              "The 'Blessed are...' sayings at the start of the sermon",
              [
                "The Beatitudes begin 'Blessed are the poor in spirit...' and describe who is truly happy.",
                "Recall the definition of Beatitudes.",
              ],
            ),
            q1(
              "cre5c-sermon-04",
              "foundation",
              "What does 'poor in spirit' mean in the Beatitudes?",
              mcq(
                [
                  "Having no money at all",
                  "Being humble and recognising our need for God",
                  "Being sad all the time",
                  "Living in a poor village",
                ],
                1,
              ),
              "Being humble and recognising our need for God",
              [
                "Poor in spirit means humble before God, not poor in money.",
                "Recall the meaning of the phrase.",
              ],
            ),
            q1(
              "cre5c-sermon-05",
              "foundation",
              "Who are the 'meek' in the Beatitudes?",
              mcq(
                ["The proud and powerful", "The gentle and humble people who trust God", "The rich merchants", "The strong soldiers"],
                1,
              ),
              "The gentle and humble people who trust God",
              [
                "Meek means gentle and humble, trusting God rather than their own strength.",
                "Recall who the meek are.",
              ],
            ),
            q1(
              "cre5c-sermon-06",
              "foundation",
              "What prayer did Jesus teach His disciples?",
              mcq(["The Shema", "The Lord's Prayer", "The Psalms", "The Grace"], 1),
              "The Lord's Prayer",
              [
                "Jesus taught His disciples the prayer we call the Lord's Prayer.",
                "Recall the prayer Jesus taught.",
              ],
            ),
            bq({
              key: "cre5c-sermon-07",
              difficulty: "foundation",
              prompt: "State two things Jesus taught in the Sermon on the Mount.",
              answer: text([
                "love your enemies and pray for those who hate you; be salt and light in the world",
                "the beatitudes teach us who is truly blessed; jesus taught the lord's prayer",
              ]),
              finalAnswer:
                "Love your enemies, be salt and light, and pray using the Lord's Prayer",
              steps: [
                [
                  "Jesus taught His disciples to love their enemies.",
                  "First teaching.",
                  "B1",
                ],
                [
                  "Jesus taught them to be salt and light and to pray the Lord's Prayer.",
                  "Second teaching.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-sermon-08",
              "foundation",
              "What does it mean that Christians should be 'salt and light'?",
              mcq(
                [
                  "They should eat only healthy food",
                  "They should flavour the world with good deeds and guide others like light",
                  "They should build lamps in church",
                  "They should buy salt for the kitchen",
                ],
                1,
              ),
              "They should flavour the world with good deeds and guide others like light",
              [
                "Salt preserves and flavours; light guides out of darkness — Christians do good and show others the way.",
                "Explain the meaning of salt and light.",
              ],
            ),
            q1(
              "cre5c-sermon-09",
              "foundation",
              "According to Jesus, who are truly 'blessed'?",
              mcq(
                ["The rich and famous", "The humble, merciful and peacemaking", "The strong soldiers", "The clever scholars"],
                1,
              ),
              "The humble, merciful and peacemaking",
              [
                "The Beatitudes bless the humble, the merciful and those who make peace.",
                "Recall who Jesus called blessed.",
              ],
            ),
            q1(
              "cre5c-sermon-10",
              "foundation",
              "What did Jesus say about loving enemies?",
              mcq(
                [
                  "Hate your enemies back",
                  "Love your enemies and pray for those who hate you",
                  "Ignore your enemies completely",
                  "Only love your friends",
                ],
                1,
              ),
              "Love your enemies and pray for those who hate you",
              [
                "Jesus gave the difficult command to love enemies and pray for them.",
                "Recall Jesus' teaching on enemies.",
              ],
            ),
            bq({
              key: "cre5c-sermon-11",
              difficulty: "standard",
              prompt:
                "Explain what 'poor in spirit' means and why Jesus said such people are blessed.",
              answer: text([
                "poor in spirit means being humble and recognising we need god; jesus said they are blessed because they know they depend on god and his kingdom",
                "it means being humble before god; such people are blessed because they trust god rather than themselves",
              ]),
              finalAnswer:
                "Poor in spirit means humble before God; such people are blessed because they depend on God",
              steps: [
                [
                  "Poor in spirit means humble and aware of needing God.",
                  "Explain the meaning.",
                  "M1",
                ],
                [
                  "They are blessed because they trust God rather than themselves.",
                  "Explain why they are blessed.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5c-sermon-12",
              difficulty: "standard",
              prompt:
                "Describe two ways the Sermon on the Mount challenges the values of the world.",
              answer: text([
                "the world values wealth and power but jesus blesses the humble and merciful; the world says hate your enemies but jesus says love them",
                "jesus values mercy over revenge; jesus says the poor in spirit are blessed not the rich",
              ]),
              finalAnswer:
                "Jesus blesses the humble and merciful rather than the rich and powerful, and commands love for enemies",
              steps: [
                [
                  "The world prizes wealth and power; Jesus blesses humility and mercy.",
                  "First contrast.",
                  "B1",
                ],
                [
                  "The world says hate enemies; Jesus says love them and pray for them.",
                  "Second contrast.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-sermon-13",
              "standard",
              "Why did the crowds follow Jesus to hear Him preach?",
              mcq(
                [
                  "Because He gave them free food every day",
                  "Because His words carried authority — He taught God's truth",
                  "Because He promised them gold",
                  "Because He was the richest man in Galilee",
                ],
                1,
              ),
              "Because His words carried authority — He taught God's truth",
              [
                "The people were amazed because Jesus taught as one who truly knew God's truth.",
                "Infer why crowds gathered.",
              ],
            ),
            bq({
              key: "cre5c-sermon-14",
              difficulty: "standard",
              prompt:
                "Explain what the Beatitudes teach about where true happiness comes from.",
              answer: text([
                "the beatitudes teach that true happiness comes from godly qualities like humility mercy and peacemaking not from money fame or power",
                "true happiness comes from being poor in spirit meek merciful and hungry for righteousness as jesus taught",
              ]),
              finalAnswer:
                "True happiness comes from godly qualities like humility, mercy and peacemaking, not from wealth or fame",
              steps: [
                [
                  "The Beatitudes bless humble, merciful and peacemaking people.",
                  "State what is blessed.",
                  "M1",
                ],
                [
                  "This shows happiness comes from God, not from worldly success.",
                  "State the lesson.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-sermon-15",
              "standard",
              "Read the passage. What does 'poor in spirit' teach children about their relationship with God?",
              mcq(
                [
                  "Children should be proud of their own abilities",
                  "Children should be humble and depend on God, not on themselves",
                  "Children should never pray",
                  "Children should think they know everything",
                ],
                1,
              ),
              "Children should be humble and depend on God, not on themselves",
              [
                "Poor in spirit means recognising we need God and are not self-sufficient.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "Jesus said, 'Blessed are the poor in spirit, for theirs is the kingdom of heaven.' He did not mean people who have no money. He meant people who know they cannot do everything by themselves and need God.",
                  "Such people are humble. They pray, they listen to God, and they trust Him when things are hard.",
                ],
                { title: "Poor in spirit" },
              ),
            ),
            bq({
              key: "cre5c-sermon-16",
              difficulty: "standard",
              prompt:
                "Explain how a Christian pupil can be 'salt and light' at school.",
              answer: text([
                "by doing good deeds helping others being honest and showing kindness; by being a good example that guides classmates like light",
                "through good conduct honesty kindness and helping others so classmates see christ's values",
              ]),
              finalAnswer:
                "By doing good deeds, being honest and kind, and setting a good example for classmates",
              steps: [
                [
                  "Salt means doing good and preserving good values.",
                  "Explain the salt image.",
                  "M1",
                ],
                [
                  "Light means guiding others by a good example.",
                  "Explain the light image.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-sermon-17",
              "standard",
              "Who is called 'meek' among Jesus' Beatitudes?",
              mcq(
                [
                  "Those who shout loudly in arguments",
                  "The gentle and humble who trust God and do not fight back",
                  "Those who always win fights",
                  "The proud leaders of villages",
                ],
                1,
              ),
              "The gentle and humble who trust God and do not fight back",
              [
                "Meek means gentle, humble and trusting God rather than using force.",
                "Recall the meaning of meek.",
              ],
            ),
            bq({
              key: "cre5c-sermon-18",
              difficulty: "advanced",
              prompt:
                "Evaluate why Jesus' command to 'love your enemies' is both difficult and important for Christians.",
              answer: text([
                "loving enemies is difficult because it goes against human nature to hate back; but it is important because jesus himself loved his enemies and forgave those who crucified him",
                "it is difficult because we naturally want revenge but jesus commands love because he forgave his enemies and showed god's love",
              ]),
              finalAnswer:
                "It is difficult because it goes against our nature to hate back, but important because Jesus Himself loved and forgave His enemies",
              steps: [
                [
                  "Loving enemies is difficult because revenge feels natural.",
                  "Explain the difficulty.",
                  "M1",
                ],
                [
                  "It is important because Jesus modelled it by forgiving those who crucified Him.",
                  "Explain its importance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-sermon-19",
              "advanced",
              "A pupil is mocked by classmates who call him names. Applying the Sermon on the Mount, what should he do?",
              mcq(
                [
                  "Mock them back even harder",
                  "Pray for them, stay kind and trust God",
                  "Stop talking to everyone forever",
                  "Tell the teacher to punish them",
                ],
                1,
              ),
              "Pray for them, stay kind and trust God",
              [
                "Jesus taught to love enemies and pray for those who hate you.",
                "Apply the teaching to the situation.",
              ],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "miracles-of-jesus",
          title: "The Miracles of Jesus",
          summary:
            "Describe the mighty miracles Jesus performed and explain what they showed about His power and compassion.",
          lesson: {
            objectives: [
              "Recall some of the miracles Jesus performed",
              "Explain what the miracles show about Jesus' power and compassion",
              "Describe how the miracles confirmed Jesus as the Son of God",
            ],
            explanation: [
              "A miracle is a wonderful act that only God can do — it goes beyond what human power can achieve. Jesus performed many miracles during His ministry: healing sick people, calming storms, feeding huge crowds, walking on water and even raising the dead.",
              "One of Jesus' first miracles was at a wedding in Cana, where He turned water into wine when the hosts ran out. Later, when a huge crowd of five thousand men plus women and children followed Him in a lonely place, Jesus took five loaves and two fish, blessed them and fed everyone — with twelve baskets of leftovers.",
              "Jesus also showed power over nature and sickness. He calmed a storm on the Sea of Galilee by speaking to it, healed many sick people including a man born blind, and walked on water. His greatest miracle was raising His friend Lazarus from the dead after four days in the tomb.",
              "The miracles were signs that pointed to who Jesus is. They showed His compassion for suffering people and His power over sickness, nature and death itself. John wrote that Jesus did many other signs too, so that people might believe that Jesus is the Christ, the Son of God.",
            ],
            keyFacts: [
              {
                title: "Miracle",
                statement: "A wonderful act only God can do, beyond human power.",
              },
              {
                title: "Water into wine",
                statement: "Jesus' first miracle, at a wedding in Cana of Galilee.",
              },
              {
                title: "Feeding the five thousand",
                statement: "Jesus fed a huge crowd with five loaves and two fish.",
              },
              {
                title: "Lazarus",
                statement: "Jesus raised His friend Lazarus from the dead.",
              },
            ],
            workedExample: {
              problem:
                "What did Jesus' miracles show about Him?",
              steps: [
                "The miracles showed power over sickness, nature and death.",
                "They also showed compassion for suffering people.",
              ],
              answer:
                "Jesus' miracles showed His power as God's Son and His compassion for people",
            },
            commonMistakes: [
              "Thinking miracles are magic tricks — they are God's power working through Jesus",
              "Thinking Jesus only healed people — He also calmed storms and raised the dead",
              "Thinking the feeding of the five thousand was a small meal — it fed thousands",
            ],
            realLifeLink:
              "Kenyan Christians believe God still answers prayer and works miracles today. When a church community prays for a sick person or for rain during drought, they remember that the same Jesus who calmed the storm is with them.",
            diagrams: [miraclesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Miracle",
              statement:
                "A wonderful act that only God's power can accomplish.",
            },
            {
              kind: "principle",
              title: "Signs of faith",
              statement:
                "Jesus' miracles were signs pointing people to believe He is the Son of God.",
            },
          ],
          questions: [
            q1(
              "cre5c-miracles-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jesus fed a huge crowd with five loaves and two fish",
                  "Jesus wrote the book of Genesis",
                  "Jesus built a ship to cross the sea",
                  "Jesus planted a garden in Eden",
                ],
                0,
              ),
              "Jesus fed a huge crowd with five loaves and two fish",
              [
                "The feeding of the five thousand used five loaves and two fish.",
                "Recall the feeding miracle.",
              ],
              table(
                ["Miracle", "What Jesus did"],
                [
                  ["Water into wine", "At the wedding in Cana"],
                  ["Feeding", "?"],
                  ["Lazarus", "Raised him from the dead"],
                ],
                "Some miracles of Jesus",
              ),
            ),
            q1(
              "cre5c-miracles-02",
              "foundation",
              "What is a miracle?",
              mcq(
                [
                  "A kind of magic trick",
                  "A wonderful act that only God's power can do",
                  "A story in a storybook",
                  "A fast way to travel",
                ],
                1,
              ),
              "A wonderful act that only God's power can do",
              [
                "A miracle goes beyond what human power can achieve — it is God's power at work.",
                "Recall the definition of a miracle.",
              ],
            ),
            q1(
              "cre5c-miracles-03",
              "foundation",
              "What was Jesus' first miracle?",
              mcq(
                [
                  "Calming the storm",
                  "Turning water into wine at a wedding in Cana",
                  "Feeding the five thousand",
                  "Walking on water",
                ],
                1,
              ),
              "Turning water into wine at a wedding in Cana",
              [
                "Jesus' first recorded miracle was turning water into wine at the wedding in Cana.",
                "Recall the first miracle.",
              ],
            ),
            q1(
              "cre5c-miracles-04",
              "foundation",
              "Where did Jesus turn water into wine?",
              mcq(["In Jerusalem", "At a wedding in Cana", "In Capernaum", "On the Sea of Galilee"], 1),
              "At a wedding in Cana",
              [
                "The wedding was in Cana of Galilee, where the hosts ran out of wine.",
                "Recall where the first miracle happened.",
              ],
            ),
            q1(
              "cre5c-miracles-05",
              "foundation",
              "How many loaves and fish did Jesus use to feed the five thousand?",
              mcq(
                ["Two loaves and five fish", "Five loaves and two fish", "Twelve loaves and one fish", "Seven loaves and three fish"],
                1,
              ),
              "Five loaves and two fish",
              [
                "A boy gave Jesus five loaves and two fish, and they fed the whole crowd.",
                "Recall the food used in the miracle.",
              ],
            ),
            q1(
              "cre5c-miracles-06",
              "foundation",
              "What did Jesus do to calm the storm on the Sea of Galilee?",
              mcq(
                [
                  "He prayed for three days",
                  "He spoke to the storm and it became calm",
                  "He built a bigger boat",
                  "He sailed away quickly",
                ],
                1,
              ),
              "He spoke to the storm and it became calm",
              [
                "Jesus rebuked the wind and waves, and there was a great calm.",
                "Recall how Jesus calmed the storm.",
              ],
            ),
            bq({
              key: "cre5c-miracles-07",
              difficulty: "foundation",
              prompt: "Name two miracles that Jesus performed.",
              answer: text([
                "he turned water into wine at cana and calmed the storm on the sea of galilee; he fed the five thousand and raised lazarus",
                "feeding the five thousand and healing the sick",
              ]),
              finalAnswer:
                "He turned water into wine, calmed the storm, fed five thousand and raised Lazarus",
              steps: [
                [
                  "Name the first miracle.",
                  "First miracle.",
                  "B1",
                ],
                [
                  "Name another miracle such as calming the storm or feeding the crowd.",
                  "Second miracle.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-miracles-08",
              "foundation",
              "Whom did Jesus raise from the dead after four days in the tomb?",
              mcq(["David", "Lazarus", "Peter", "Elijah"], 1),
              "Lazarus",
              [
                "Lazarus was Jesus' friend whom He raised after four days.",
                "Recall who was raised from the dead.",
              ],
            ),
            q1(
              "cre5c-miracles-09",
              "foundation",
              "What did Jesus do when He walked on the water?",
              mcq(
                [
                  "He swam across the sea to the other side",
                  "He walked on the surface of the water toward the disciples in the boat",
                  "He sailed a boat made of wood",
                  "He climbed a mountain by the sea",
                ],
                1,
              ),
              "He walked on the surface of the water toward the disciples in the boat",
              [
                "Jesus walked on water during a storm to reach His disciples.",
                "Recall the walking on water miracle.",
              ],
            ),
            q1(
              "cre5c-miracles-10",
              "foundation",
              "What did the disciples leave over after Jesus fed the crowd?",
              mcq(
                ["Nothing — they ate every crumb", "Twelve baskets of leftovers", "One basket only", "A whole store of grain"],
                1,
              ),
              "Twelve baskets of leftovers",
              [
                "After everyone ate, twelve baskets full of leftovers remained.",
                "Recall the leftovers.",
              ],
            ),
            bq({
              key: "cre5c-miracles-11",
              difficulty: "standard",
              prompt:
                "Explain what Jesus' miracle of feeding the five thousand shows about Him.",
              answer: text([
                "it shows jesus has power to provide food for huge crowds and that he cares for people's physical needs as well as spiritual needs",
                "jesus showed he can provide abundantly for people out of almost nothing",
              ]),
              finalAnswer:
                "Jesus showed His power to provide and His care for people's physical needs",
              steps: [
                [
                  "Jesus provided food for thousands from five loaves and two fish.",
                  "Describe what happened.",
                  "M1",
                ],
                [
                  "It shows His power and care for people's needs.",
                  "Explain what it shows.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5c-miracles-12",
              difficulty: "standard",
              prompt:
                "Describe what happened when Jesus calmed the storm on the Sea of Galilee.",
              answer: text([
                "the disciples were in a boat when a storm came; jesus was asleep so they woke him; he rebuked the wind and waves and the sea became calm",
                "a storm arose on the sea while jesus slept in the boat; he spoke to the storm and it calmed",
              ]),
              finalAnswer:
                "A storm arose while the disciples were in the boat; Jesus spoke to the storm and it became calm",
              steps: [
                [
                  "A storm came up while Jesus and the disciples were on the sea.",
                  "Describe the storm.",
                  "M1",
                ],
                [
                  "Jesus spoke to the wind and waves and the sea became calm.",
                  "Describe Jesus' action.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-miracles-13",
              "standard",
              "Why did Jesus perform miracles?",
              mcq(
                [
                  "To show off His powers to everyone",
                  "They were signs showing who He is and His compassion for people",
                  "To earn money from the crowds",
                  "To make the Pharisees angry",
                ],
                1,
              ),
              "They were signs showing who He is and His compassion for people",
              [
                "The miracles pointed people to believe Jesus is the Son of God and showed His love for suffering people.",
                "Infer the purpose of the miracles.",
              ],
            ),
            bq({
              key: "cre5c-miracles-14",
              difficulty: "standard",
              prompt:
                "Explain how the miracle of raising Lazarus shows Jesus' power over death.",
              answer: text([
                "lazarus had been dead for four days yet jesus called him out of the tomb and he came back to life; this showed jesus has power even over death",
                "jesus raised lazarus after four days in the tomb proving he has power over death",
              ]),
              finalAnswer:
                "Jesus raised Lazarus from death after four days, showing His power over death itself",
              steps: [
                [
                  "Lazarus had been dead and buried for four days.",
                  "Describe the situation.",
                  "M1",
                ],
                [
                  "Jesus called him out of the tomb and he lived again — power over death.",
                  "Describe the result.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-miracles-15",
              "standard",
              "Read the passage. What does the feeding of the five thousand teach about trusting Jesus' provision?",
              mcq(
                [
                  "Trust Jesus only when you have plenty of food",
                  "Even small offerings given to Jesus can do great things when we trust Him",
                  "Never share your food with others",
                  "Food is more important than prayer",
                ],
                1,
              ),
              "Even small offerings given to Jesus can do great things when we trust Him",
              [
                "The boy's small lunch fed thousands because he trusted Jesus.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "A young boy had only five loaves of bread and two small fish for his lunch. Jesus took the food, gave thanks to God, and the food multiplied until five thousand men and many more women and children had eaten.",
                  "Afterwards, twelve baskets full of leftovers were gathered.",
                ],
                { title: "The boy's lunch" },
              ),
            ),
            bq({
              key: "cre5c-miracles-16",
              difficulty: "standard",
              prompt:
                "Name two people whom Jesus healed or helped through miracles.",
              answer: text([
                "he healed a man born blind and the sick; he raised lazarus from the dead",
                "the man born blind and lazarus",
              ]),
              finalAnswer:
                "He healed the man born blind and raised Lazarus from the dead",
              steps: [
                [
                  "Jesus healed many sick people, including a man born blind.",
                  "First person helped.",
                  "B1",
                ],
                [
                  "Jesus raised His friend Lazarus from the dead.",
                  "Second person helped.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-miracles-17",
              "standard",
              "What was special about the man born blind whom Jesus healed?",
              mcq(
                [
                  "He had been blind since birth and Jesus gave him sight",
                  "He was blind only at night",
                  "He refused Jesus' help",
                  "He was a rich merchant",
                ],
                0,
              ),
              "He had been blind since birth and Jesus gave him sight",
              [
                "Jesus healed a man who had been blind from birth, proving His power over sickness.",
                "Recall the man born blind.",
              ],
            ),
            bq({
              key: "cre5c-miracles-18",
              difficulty: "advanced",
              prompt:
                "Evaluate why the miracles of Jesus matter for Christians today.",
              answer: text([
                "the miracles show jesus is god's son with power over sickness nature and death; they give Christians confidence that god still hears prayer and cares for people today",
                "the miracles prove jesus' power and compassion and encourage christians to trust god in every situation",
              ]),
              finalAnswer:
                "The miracles prove Jesus' power and compassion and give Christians confidence to trust God today",
              steps: [
                [
                  "The miracles prove Jesus is the Son of God with power over all things.",
                  "State what they prove.",
                  "M1",
                ],
                [
                  "They give Christians confidence that God still cares and answers prayer.",
                  "State their relevance today.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-miracles-19",
              "advanced",
              "A classmate is very sick and the family is worried. How does the story of Jesus' miracles help the pupil respond?",
              mcq(
                [
                  "Tell them Jesus cannot help anyone",
                  "Pray for the sick person and trust that Jesus cares and can heal",
                  "Tell them to give up hope",
                  "Say sickness is always a punishment",
                ],
                1,
              ),
              "Pray for the sick person and trust that Jesus cares and can heal",
              [
                "Jesus healed many sick people; Christians pray trusting His compassion and power.",
                "Apply the miracle stories to the situation.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "early-church-and-christian-living",
      title: "The Early Church and Christian Living",
      description:
        "Learn how the early church spread after Jesus' ascension and how Christians are called to live as good stewards.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "disciples-and-early-church",
          title: "The Disciples and the Early Church",
          summary:
            "Explain how Jesus' disciples became the leaders of the early church after Pentecost.",
          lesson: {
            objectives: [
              "Recall who the disciples were and their role",
              "Explain what happened at Pentecost",
              "Describe how the early church spread the gospel",
            ],
            explanation: [
              "Jesus chose twelve disciples to be His closest followers during His ministry. They travelled with Him, listened to His teaching and watched His miracles. After Jesus' resurrection and ascension into heaven, these disciples became the leaders of the church He had begun.",
              "At Pentecost, a Jewish festival fifty days after Passover, something amazing happened. The disciples were gathered together when suddenly a sound like a rushing wind filled the house and tongues of fire appeared on each of them. The Holy Spirit came upon them and they began to speak in languages they had never learned — so people from many nations heard the good news in their own tongues.",
              "Peter stood up and preached a powerful sermon about Jesus, and about three thousand people believed and were baptised that day. From then on, the early church grew as the disciples preached the gospel in Jerusalem, Judea, Samaria and to the ends of the earth.",
              "The early church faced persecution — believers were arrested, beaten and even killed for their faith. Stephen, one of the first deacons, became the first Christian martyr when he was stoned to death for telling people about Jesus. But even persecution could not stop the gospel; it spread to many nations, and great teachers like Paul carried the message far and wide.",
            ],
            keyFacts: [
              {
                title: "Twelve disciples",
                statement: "Jesus' closest followers who became the leaders of the early church.",
              },
              {
                title: "Pentecost",
                statement: "The day the Holy Spirit came upon the disciples and the church was born.",
              },
              {
                title: "Peter",
                statement: "The bold leader who preached at Pentecost.",
              },
              {
                title: "Stephen",
                statement: "The first Christian martyr, stoned for his faith.",
              },
            ],
            workedExample: {
              problem:
                "What happened at Pentecost and why was it important?",
              steps: [
                "The Holy Spirit came upon the disciples with tongues of fire.",
                "They preached and thousands believed — the church was born.",
              ],
              answer:
                "The Holy Spirit empowered the disciples and the early church began to spread the gospel",
            },
            commonMistakes: [
              "Thinking the disciples were twelve kings — they were Jesus' followers and teachers",
              "Thinking Pentecost was a birthday party — it was when the Holy Spirit came and the church began",
              "Thinking the early church grew easily — believers faced serious persecution",
            ],
            realLifeLink:
              "Kenyan Pentecostal churches celebrate Pentecost every year, remembering the day the Holy Spirit came. Kenyan Christians also honour martyrs like Stephen by standing firm for their faith even under pressure.",
            diagrams: [disciplesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Disciple",
              statement:
                "A follower and learner of Jesus who carries on His work.",
            },
            {
              kind: "principle",
              title: "Empowered witness",
              statement:
                "The Holy Spirit empowered the disciples to preach boldly even under persecution.",
            },
          ],
          questions: [
            q1(
              "cre5c-church-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "The day the Holy Spirit came upon the disciples",
                  "The day Jesus was born in Bethlehem",
                  "The day Moses crossed the Red Sea",
                  "The day the Ten Commandments were given",
                ],
                0,
              ),
              "The day the Holy Spirit came upon the disciples",
              [
                "Pentecost is when the Holy Spirit came and the church began.",
                "Recall what Pentecost was.",
              ],
              table(
                ["Person or event", "Role in the early church"],
                [
                  ["Twelve disciples", "Became the leaders"],
                  ["Pentecost", "?"],
                  ["Stephen", "First Christian martyr"],
                ],
                "The early church",
              ),
            ),
            q1(
              "cre5c-church-02",
              "foundation",
              "How many disciples did Jesus choose as His closest followers?",
              mcq(["Seven", "Ten", "Twelve", "Seventy"], 2),
              "Twelve",
              [
                "Jesus chose twelve disciples to be with Him.",
                "Recall the number of disciples.",
              ],
            ),
            q1(
              "cre5c-church-03",
              "foundation",
              "What is Pentecost?",
              mcq(
                [
                  "A Jewish festival fifty days after Passover when the Holy Spirit came",
                  "A wedding feast in Cana",
                  "The day Jesus rose from the dead",
                  "The mountain where Moses received the law",
                ],
                0,
              ),
              "A Jewish festival fifty days after Passover when the Holy Spirit came",
              [
                "Pentecost was a Jewish festival when the Holy Spirit came upon the disciples.",
                "Recall what Pentecost was.",
              ],
            ),
            q1(
              "cre5c-church-04",
              "foundation",
              "What did the disciples see on Pentecost that showed the Holy Spirit had come?",
              mcq(
                ["Angels flying in the sky", "Tongues of fire resting on each of them", "A great earthquake", "Manna falling from heaven"],
                1,
              ),
              "Tongues of fire resting on each of them",
              [
                "A sound like rushing wind filled the house and tongues of fire appeared on them.",
                "Recall the sign of the Spirit's coming.",
              ],
            ),
            q1(
              "cre5c-church-05",
              "foundation",
              "Who preached the powerful sermon at Pentecost?",
              mcq(["John", "Peter", "James", "Paul"], 1),
              "Peter",
              [
                "Peter stood up and preached about Jesus at Pentecost.",
                "Recall who preached at Pentecost.",
              ],
            ),
            q1(
              "cre5c-church-06",
              "foundation",
              "About how many people believed and were baptised on the day of Pentecost?",
              mcq(["About 300", "About 3,000", "About 30,000", "About 12"], 1),
              "About 3,000",
              [
                "About three thousand people believed and were baptised that day.",
                "Recall the number who believed.",
              ],
            ),
            bq({
              key: "cre5c-church-07",
              difficulty: "foundation",
              prompt: "State two things that happened at Pentecost.",
              answer: text([
                "the holy spirit came upon the disciples with tongues of fire; peter preached and about three thousand people believed",
                "the holy spirit came and the disciples spoke in many languages",
              ]),
              finalAnswer:
                "The Holy Spirit came upon the disciples and Peter's sermon led three thousand to believe",
              steps: [
                [
                  "The Holy Spirit came with tongues of fire and wind-like sound.",
                  "First event.",
                  "B1",
                ],
                [
                  "Peter preached and about 3,000 people believed and were baptised.",
                  "Second event.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-church-08",
              "foundation",
              "Who was Stephen in the early church?",
              mcq(
                [
                  "The first pope",
                  "The first Christian to be martyred for his faith",
                  "Jesus' favourite disciple",
                  "The builder of the Temple",
                ],
                1,
              ),
              "The first Christian to be martyred for his faith",
              [
                "Stephen was stoned to death for telling people about Jesus — the first martyr.",
                "Recall who Stephen was.",
              ],
            ),
            q1(
              "cre5c-church-09",
              "foundation",
              "What is a martyr?",
              mcq(
                [
                  "A person who dies for their faith in Jesus",
                  "A person who builds churches",
                  "A king who rules Israel",
                  "A writer of psalms",
                ],
                0,
              ),
              "A person who dies for their faith in Jesus",
              [
                "Stephen was a martyr — he died because he would not stop preaching about Jesus.",
                "Recall the definition of a martyr.",
              ],
            ),
            q1(
              "cre5c-church-10",
              "foundation",
              "After Jesus ascended into heaven, who led the early church?",
              mcq(
                ["Moses and Aaron", "The twelve disciples, especially Peter", "King Solomon", "The prophets of Israel"],
                1,
              ),
              "The twelve disciples, especially Peter",
              [
                "The disciples became the leaders of the church after Jesus ascended.",
                "Recall who led the early church.",
              ],
            ),
            bq({
              key: "cre5c-church-11",
              difficulty: "standard",
              prompt:
                "Explain how the Holy Spirit helped the disciples at Pentecost.",
              answer: text([
                "the holy spirit came upon them with tongues of fire; he gave them boldness and enabled them to preach in languages people understood so the gospel spread",
                "the holy spirit empowered the disciples to preach boldly and in many languages",
              ]),
              finalAnswer:
                "The Holy Spirit gave the disciples boldness and the power to preach the gospel in many languages",
              steps: [
                [
                  "The Spirit came with wind-like sound and tongues of fire.",
                  "Describe the Spirit's coming.",
                  "M1",
                ],
                [
                  "He enabled them to preach boldly so thousands believed.",
                  "Describe the Spirit's work.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5c-church-12",
              difficulty: "standard",
              prompt:
                "Describe how the early church grew despite persecution.",
              answer: text([
                "believers were arrested and even killed like stephen but they did not stop preaching; the gospel spread to jerusalem judea samaria and beyond because the holy spirit empowered them",
                "even under persecution the disciples kept preaching and the church grew to many nations",
              ]),
              finalAnswer:
                "The disciples kept preaching under persecution, and the Holy Spirit helped the church grow across many nations",
              steps: [
                [
                  "Believers faced arrest and even death, like Stephen.",
                  "Describe the persecution.",
                  "M1",
                ],
                [
                  "They did not stop preaching and the gospel spread widely.",
                  "Describe the result.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-church-13",
              "standard",
              "What did Peter's sermon at Pentecost focus on?",
              mcq(
                [
                  "How to build bigger boats",
                  "Jesus — that He is the Lord and Saviour",
                  "The rules of farming",
                  "The history of Egypt",
                ],
                1,
              ),
              "Jesus — that He is the Lord and Saviour",
              [
                "Peter preached about Jesus, His death and resurrection.",
                "Recall Peter's sermon topic.",
              ],
            ),
            bq({
              key: "cre5c-church-14",
              difficulty: "standard",
              prompt:
                "Explain the role of the Holy Spirit in the life of the early church.",
              answer: text([
                "the holy spirit came at pentecost empowered the disciples to preach boldly gave them courage under persecution and helped the gospel spread to many nations",
                "the holy spirit empowered the church to preach boldly and spread the gospel despite persecution",
              ]),
              finalAnswer:
                "The Holy Spirit empowered the disciples to preach boldly and spread the gospel despite persecution",
              steps: [
                [
                  "The Spirit came at Pentecost with wind and fire.",
                  "Describe the Spirit's arrival.",
                  "M1",
                ],
                [
                  "He gave boldness to preach and helped the church grow.",
                  "Describe the Spirit's work.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-church-15",
              "standard",
              "Read the passage. What does the story of Stephen teach Christians about standing firm in faith?",
              mcq(
                [
                  "Christians should deny their faith to avoid trouble",
                  "True faith remains strong even when facing danger or death",
                  "Faith does not matter when danger comes",
                  "Only priests can be martyrs",
                ],
                1,
              ),
              "True faith remains strong even when facing danger or death",
              [
                "Stephen prayed for his killers even while being stoned — his faith did not waver.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "Stephen was a good man full of faith and the Holy Spirit. He told the people about Jesus, but some of them became angry. They dragged him out of the city and stoned him. As the stones fell, Stephen prayed, 'Lord Jesus, receive my spirit' and 'Lord, do not hold this sin against them.'",
                  "Stephen was the first Christian to die for his faith.",
                ],
                { title: "The death of Stephen" },
              ),
            ),
            bq({
              key: "cre5c-church-16",
              difficulty: "standard",
              prompt:
                "Name two ways the disciples showed they were followers of Jesus after His ascension.",
              answer: text([
                "they preached about jesus boldly; they stayed together in prayer and were baptised and taught",
                "they preached the gospel and helped the church grow",
              ]),
              finalAnswer:
                "They preached boldly about Jesus and helped the early church grow",
              steps: [
                [
                  "They preached the gospel in Jerusalem and beyond.",
                  "First way.",
                  "B1",
                ],
                [
                  "They prayed together, baptised new believers and taught them.",
                  "Second way.",
                  "B1",
                ],
              ],
              notes: [
                "Accept any two clear examples of the disciples' work in the early church.",
              ],
            }),
            q1(
              "cre5c-church-17",
              "standard",
              "Why did people from many nations understand Peter's sermon at Pentecost?",
              mcq(
                [
                  "Because they all spoke Hebrew",
                  "Because the Holy Spirit enabled the disciples to speak in languages they had not learned",
                  "Because Peter used a translator",
                  "Because everyone already knew the gospel",
                ],
                1,
              ),
              "Because the Holy Spirit enabled the disciples to speak in languages they had not learned",
              [
                "The miracle of Pentecost let people hear the good news in their own tongues.",
                "Recall the miracle of languages.",
              ],
            ),
            bq({
              key: "cre5c-church-18",
              difficulty: "advanced",
              prompt:
                "Evaluate how the example of the early church encourages Christians facing difficulties today.",
              answer: text([
                "the early church grew even under persecution because believers trusted the holy spirit and stayed faithful; similarly christians today can stand firm trusting god in hard times",
                "the early believers did not give up under persecution and the church spread, encouraging christians to remain faithful today",
              ]),
              finalAnswer:
                "The early church thrived under persecution, encouraging Christians to stay faithful to God in difficulties today",
              steps: [
                [
                  "The early church faced serious persecution yet kept growing.",
                  "Describe the early church's situation.",
                  "M1",
                ],
                [
                  "Its faithfulness encourages Christians to trust God in their own difficulties.",
                  "State the encouragement.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-church-19",
              "advanced",
              "A classmate is afraid to admit they are a Christian because others might laugh. Applying the story of Stephen, what advice fits best?",
              mcq(
                [
                  "Hide your faith completely and never tell anyone",
                  "Be brave like Stephen and stand firm for Jesus, praying for those who mock you",
                  "Stop going to church so nobody knows",
                  "Argue angrily with everyone who disagrees",
                ],
                1,
              ),
              "Be brave like Stephen and stand firm for Jesus, praying for those who mock you",
              [
                "Stephen showed courage and even prayed for his enemies.",
                "Apply Stephen's example to the situation.",
              ],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "christian-stewardship-ethics",
          title: "Christian Stewardship and Ethics",
          summary:
            "Explain what it means to be a good steward of God's gifts and how Christians make wise moral choices.",
          lesson: {
            objectives: [
              "Define stewardship and name the gifts God gives",
              "Describe how Christians should use time, talents, money and creation",
              "Explain how Christian ethics guide daily decisions",
            ],
            explanation: [
              "Stewardship means taking care of what God has entrusted to us. God owns everything — the earth, our time, our abilities and our money — and He has put us in charge of managing them wisely. A good steward does not waste or misuse God's gifts but uses them for His glory and the good of others.",
              "God gives every person gifts and resources to manage. Time should be spent on prayer, study and helping others. Talents — abilities like singing, farming, teaching or football — should be developed and used well. Money should be saved, given to the church and used honestly, not wasted on foolish things.",
              "Stewardship also covers creation itself. Christians believe God made the earth and all living things, so they should care for the environment — not polluting rivers, not wasting water and planting trees. The Bible teaches that humans are to rule creation wisely as God's representatives.",
              "Christian ethics is about making right choices. The Bible's teachings guide Christians to be honest, kind, forgiving and generous. When a pupil finds money, they return it because honesty matters. When someone wrongs them, they forgive because Jesus forgave. These daily choices show whether a person is truly following Christ.",
            ],
            keyFacts: [
              {
                title: "Stewardship",
                statement: "Taking care of what God has entrusted to us — time, talents, money and creation.",
              },
              {
                title: "Talents",
                statement: "Abilities God gives each person to be developed and used.",
              },
              {
                title: "Tithing",
                statement: "Giving a portion of what we have back to God and His work.",
              },
              {
                title: "Creation care",
                statement: "Caring for the environment because God made it.",
              },
            ],
            workedExample: {
              problem:
                "A pupil receives KSh 200 pocket money. How should a Christian steward use it?",
              steps: [
                "Save some money for the future.",
                "Give some to the church and buy useful things — avoid waste.",
              ],
              answer:
                "Save part, give to the church, and spend wisely on useful things",
            },
            commonMistakes: [
              "Thinking stewardship means owning everything — we are managers of God's gifts",
              "Thinking money is only for ourselves — part should be given back to God",
              "Thinking caring for creation is optional — God commands us to care for His world",
            ],
            realLifeLink:
              "Kenyan churches collect offerings and tithes every Sunday. Many schools have 'Harvest' or 'Shamba' days where pupils learn to give back to God. Christian families also teach children to return lost property because honesty is part of Christian ethics.",
            diagrams: [stewardshipTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Steward",
              statement:
                "A person who manages what belongs to another — Christians manage God's gifts.",
            },
            {
              kind: "principle",
              title: "Honesty",
              statement:
                "Christian ethics commands honesty, kindness, forgiveness and wise use of resources.",
            },
          ],
          questions: [
            q1(
              "cre5c-steward-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Develop and use the abilities God has given you",
                  "Hide your abilities from everyone",
                  "Sell your talents to the highest bidder",
                  "Ignore what you are good at",
                ],
                0,
              ),
              "Develop and use the abilities God has given you",
              [
                "Talents should be developed and used to serve God and others.",
                "Recall how talents should be used.",
              ],
              table(
                ["Gift or resource", "How to use it wisely"],
                [
                  ["Time", "Prayer, study and helping others"],
                  ["Talents", "?"],
                  ["Money", "Save, give and avoid waste"],
                ],
                "Stewardship in action",
              ),
            ),
            q1(
              "cre5c-steward-02",
              "foundation",
              "What is stewardship?",
              mcq(
                [
                  "Owning everything you touch",
                  "Taking care of what God has entrusted to us",
                  "Collecting taxes for the government",
                  "Counting money every day",
                ],
                1,
              ),
              "Taking care of what God has entrusted to us",
              [
                "God owns everything and has put us in charge of managing it wisely.",
                "Recall the definition of stewardship.",
              ],
            ),
            q1(
              "cre5c-steward-03",
              "foundation",
              "Which of these is NOT a gift God gives us to manage?",
              mcq(
                ["Time", "Talents", "Money", "The moon we can own forever"],
                3,
              ),
              "The moon we can own forever",
              [
                "Time, talents and money are God's gifts; nobody can own the moon.",
                "Identify what is not a gift to manage.",
              ],
            ),
            q1(
              "cre5c-steward-04",
              "foundation",
              "What are 'talents' in the Bible's sense?",
              mcq(
                ["Money hidden in the ground", "Abilities God gives each person", "Musical instruments only", "Special clothes worn by priests"],
                1,
              ),
              "Abilities God gives each person",
              [
                "Talents are abilities like singing, teaching, farming or sports that God gives.",
                "Recall the meaning of talents.",
              ],
            ),
            q1(
              "cre5c-steward-05",
              "foundation",
              "What does tithing mean?",
              mcq(
                [
                  "Giving a portion of what we have back to God and His work",
                  "Paying school fees only",
                  "Counting sheep for the pastor",
                  "Working in the church garden",
                ],
                0,
              ),
              "Giving a portion of what we have back to God and His work",
              [
                "Tithing is giving part of our income or resources to support God's work.",
                "Recall what tithing means.",
              ],
            ),
            q1(
              "cre5c-steward-06",
              "foundation",
              "How should Christians care for creation?",
              mcq(
                [
                  "Pollute rivers to get rid of waste",
                  "Care for the environment because God made it",
                  "Cut down all trees for firewood",
                  "Waste water freely",
                ],
                1,
              ),
              "Care for the environment because God made it",
              [
                "Christians care for the earth — not polluting, saving water and planting trees.",
                "Recall creation care.",
              ],
            ),
            bq({
              key: "cre5c-steward-07",
              difficulty: "foundation",
              prompt: "Name three gifts or resources God gives us to manage wisely.",
              answer: text([
                "time talents and money",
                "time money and creation",
              ]),
              finalAnswer:
                "Time, talents and money (and creation) are gifts God gives us to manage",
              steps: [
                [
                  "God gives us time to use wisely.",
                  "First gift.",
                  "B1",
                ],
                [
                  "God gives us talents and money to manage.",
                  "Other gifts.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-steward-08",
              "foundation",
              "A pupil finds KSh 50 on the school field. What should a Christian do?",
              mcq(
                [
                  "Keep the money silently",
                  "Give it to the school office or the owner",
                  "Spend it on sweets immediately",
                  "Hide it under a desk",
                ],
                1,
              ),
              "Give it to the school office or the owner",
              [
                "Christian ethics commands honesty — return what is not yours.",
                "Apply honesty to the situation.",
              ],
            ),
            q1(
              "cre5c-steward-09",
              "foundation",
              "Why does God call us 'stewards' rather than owners?",
              mcq(
                [
                  "Because we are too young to own things",
                  "Because everything belongs to God and we only manage it",
                  "Because the government owns everything",
                  "Because our parents own everything",
                ],
                1,
              ),
              "Because everything belongs to God and we only manage it",
              [
                "God owns everything; we are managers who must use His gifts wisely.",
                "Recall why we are called stewards.",
              ],
            ),
            q1(
              "cre5c-steward-10",
              "foundation",
              "What does the Bible teach about wasting water?",
              mcq(
                [
                  "Wasting water is fine because it is free",
                  "Christians should not waste water because God made it and provides it",
                  "Only farmers may use water",
                  "Water should never be used for washing",
                ],
                1,
              ),
              "Christians should not waste water because God made it and provides it",
              [
                "Water is God's gift; wasting it shows poor stewardship.",
                "Recall the teaching on water.",
              ],
            ),
            bq({
              key: "cre5c-steward-11",
              difficulty: "standard",
              prompt:
                "Explain the difference between an owner and a steward.",
              answer: text([
                "an owner keeps things for himself but a steward manages what belongs to another; christians are stewards because everything belongs to god",
                "a steward takes care of what belongs to god and uses it wisely for god's glory",
              ]),
              finalAnswer:
                "An owner keeps things for himself; a steward manages what belongs to God and uses it wisely",
              steps: [
                [
                  "An owner keeps what is his; a steward manages another's property.",
                  "Contrast the two roles.",
                  "M1",
                ],
                [
                  "Christians are stewards because everything belongs to God.",
                  "Apply to Christians.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre5c-steward-12",
              difficulty: "standard",
              prompt:
                "Describe how a Christian pupil should manage pocket money wisely.",
              answer: text([
                "save some give some to the church or charity buy useful things and avoid wasting money on foolish things",
                "save part of it give to the church and spend wisely on useful things",
              ]),
              finalAnswer:
                "Save part, give to the church, buy useful things and avoid waste",
              steps: [
                [
                  "Save some money for the future.",
                  "First step.",
                  "B1",
                ],
                [
                  "Give some to God's work and spend the rest wisely.",
                  "Second step.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-steward-13",
              "standard",
              "Why is it important for Christians to care for the environment?",
              mcq(
                [
                  "Because clean air makes church look nice",
                  "Because God made creation and commands us to care for it",
                  "Because trees give us fruit only",
                  "It is not important at all",
                ],
                1,
              ),
              "Because God made creation and commands us to care for it",
              [
                "Stewardship includes caring for the earth God created.",
                "Infer why creation care matters.",
              ],
            ),
            bq({
              key: "cre5c-steward-14",
              difficulty: "standard",
              prompt:
                "Explain what 'Christian ethics' means and give one example.",
              answer: text([
                "christian ethics is making right choices based on the bible's teachings; for example being honest by returning lost property or forgiving someone who wrongs you",
                "christian ethics is choosing right actions according to god's word such as honesty and forgiveness",
              ]),
              finalAnswer:
                "Christian ethics is making right choices according to the Bible, like honesty and forgiveness",
              steps: [
                [
                  "Christian ethics is about making right choices from the Bible.",
                  "Define the term.",
                  "M1",
                ],
                [
                  "Example: returning lost property or forgiving enemies.",
                  "Give an example.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-steward-15",
              "standard",
              "Read the passage. What does the parable of the talents teach about using our gifts?",
              mcq(
                [
                  "Use your talents only for yourself",
                  "God gives talents to be used and developed, not hidden away",
                  "Talents are only for the rich",
                  "Never use your abilities",
                ],
                1,
              ),
              "God gives talents to be used and developed, not hidden away",
              [
                "The servant who buried his talent was punished — we must use what God gives.",
                "Infer the lesson from the passage.",
              ],
              passage(
                "prose",
                [
                  "In a parable, a master gave his servants talents — bags of money — before travelling. Two servants used their talents well and earned more. The third servant was afraid and buried his talent in the ground.",
                  "When the master returned, he praised the faithful servants and rebuked the one who wasted his chance.",
                ],
                { title: "The parable of the talents" },
              ),
            ),
            bq({
              key: "cre5c-steward-16",
              difficulty: "standard",
              prompt:
                "Name two ways Christian ethics affects daily decisions.",
              answer: text([
                "it makes us honest when we find lost property and forgiving when others wrong us; it guides us to be kind and generous",
                "we tell the truth we forgive others and we help people in need",
              ]),
              finalAnswer:
                "It guides us to be honest, forgiving, kind and generous in daily choices",
              steps: [
                [
                  "Christian ethics makes us honest, e.g. returning lost property.",
                  "First example.",
                  "B1",
                ],
                [
                  "It makes us forgiving and kind, e.g. forgiving those who wrong us.",
                  "Second example.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre5c-steward-17",
              "standard",
              "A pupil is good at football but never plays for the school team. What does good stewardship suggest?",
              mcq(
                [
                  "Hide the talent completely",
                  "Develop the talent and use it to serve God and the school",
                  "Sell football boots to classmates",
                  "Stop playing football forever",
                ],
                1,
              ),
              "Develop the talent and use it to serve God and the school",
              [
                "God-given talents should be developed and used, not wasted.",
                "Apply stewardship to the situation.",
               ],
            ),
            bq({
              key: "cre5c-steward-18",
              difficulty: "advanced",
              prompt:
                "Evaluate why stewardship matters for the church and community, not just for individuals.",
              answer: text([
                "good stewardship helps the church fund its work like helping the poor and building schools; when whole communities manage god's gifts wisely everyone benefits",
                "stewardship matters for the community because shared resources like water forests and money are used well when everyone cares for them",
              ]),
              finalAnswer:
                "Good stewardship benefits the whole community — the church's work and shared resources thrive when God's gifts are used wisely",
              steps: [
                [
                  "Church resources like tithes support God's work in the community.",
                  "Explain the church benefit.",
                  "M1",
                ],
                [
                  "Shared gifts like water, forests and money benefit everyone when managed well.",
                  "Explain the community benefit.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre5c-steward-19",
              "advanced",
              "A student cheats in an exam because 'everyone does it'. Applying Christian ethics, why is this wrong even if nobody catches him?",
              mcq(
                [
                  "It is wrong only because cheating is against school rules",
                  "It is wrong because honesty is a command from God, not just a school rule",
                  "It is not wrong if nobody knows",
                  "Cheating is actually good for society",
                ],
                1,
              ),
              "It is wrong because honesty is a command from God, not just a school rule",
              [
                "Christian ethics grounds honesty in God's character, not merely in rules.",
                "Apply Christian ethics to the situation.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
