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

/* KICD Grade 4 Christian Religious Education — expansion strand 3.
 * Covers NEW topics not covered by the base strand, "Jesus Christ and
 * His Message" or "Bible Heroes and Christian Practice": more parables
 * and teachings of Jesus (the Sermon on the Mount), the church year and
 * major Christian festivals, and Christian family life.
 * Question keys are prefixed "cre4c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const parablesDeepTable = table(
  ["Parable", "What it teaches"],
  [
    ["Weeds among the wheat", "Let God's judgement decide, not impatient humans"],
    ["Mustard seed", "God's kingdom grows from a tiny beginning into something great"],
    ["Talents", "God gives gifts and expects us to use them well"],
    ["Ten virgins", "Be always ready for Jesus' return"],
    ["Widow's mite", "God is pleased by gifts given with a willing heart"],
    ["Two sons", "Obeying God is what matters, not words"],
  ],
  "More parables of Jesus",
);

const sermonFlow = flow(
  "The Sermon on the Mount",
  [
    ["On the mountain", "Jesus taught His disciples and crowds on a mountainside in Galilee"],
    ["The Beatitudes", "Jesus blessed the poor, the meek and those who hunger for righteousness"],
    ["Salt and light", "Jesus told His followers to be salt and light in the world"],
    ["The Lord's Prayer", "Jesus taught His disciples to pray to their Father in heaven"],
    ["Do good to enemies", "Jesus taught that we should love even our enemies"],
  ],
  { caption: "What Jesus taught in the Sermon on the Mount" },
);

const festivalsTable = table(
  ["Festival", "What Christians remember"],
  [
    ["Christmas", "The birth of Jesus Christ, God become human"],
    ["Lent", "The forty days of prayer, fasting and preparation before Easter"],
    ["Holy Week", "The week of Jesus' last days — palm branches, the Last Supper and the cross"],
    ["Easter", "Jesus' death and resurrection — the day He rose from the dead"],
    ["Ascension", "Forty days after Easter, Jesus returned to heaven"],
    ["Pentecost", "The Holy Spirit came on the disciples fifty days after Easter"],
  ],
  "Major Christian festivals",
);

const holyWeekFlow = flow(
  "Holy Week and Easter",
  [
    ["Palm Sunday", "Jesus entered Jerusalem while people waved palm branches"],
    ["Maundy Thursday", "Jesus shared the Last Supper with His disciples"],
    ["Good Friday", "Jesus died on the cross to save the world from sin"],
    ["Easter Sunday", "Jesus rose from the dead, showing He is Lord over death"],
  ],
  { caption: "The last week of Jesus' life and resurrection" },
);

const familyTable = table(
  ["Family practice", "Why it matters"],
  [
    ["Family prayers", "We pray together and thank God as a family"],
    ["Reading the Bible", "God's word guides how we live at home"],
    ["Worship together", "Church brings the family closer to God and each other"],
    ["Honesty and respect", "Christians speak truth and respect parents and elders"],
    ["Love and forgiveness", "A Christian family helps one another and forgives"],
  ],
  "Christian family life",
);

/* ------------------------------------------------------------------ */
/* Strand: Parables, Teachings and Christian Life                      */
/* ------------------------------------------------------------------ */

export const cre4ExpandC: StrandSeed = {
  slug: "parables-teachings-and-christian-life",
  title: "Parables, Teachings and Christian Life",
  subStrands: [
    {
      slug: "parables-and-teachings-of-jesus",
      title: "Parables and Teachings of Jesus",
      description:
        "Study more parables of Jesus and His great teaching — the Sermon on the Mount, the Beatitudes, the Lord's Prayer and the teachings of love.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "more-parables-of-jesus",
          title: "More Parables of Jesus",
          summary:
            "Explore deeper parables of Jesus — the weeds among the wheat, the talents, the ten virgins, the widow's mite and the two sons.",
          lesson: {
            objectives: [
              "Recall the main parables told by Jesus",
              "Explain the lesson each parable teaches",
              "Apply the lessons to daily life",
            ],
            explanation: [
              "Jesus often taught through stories called parables — simple stories with a deep spiritual meaning. In the parable of the weeds among the wheat, a farmer sowed good seed but an enemy sowed weeds. The farmer told his servants not to pull the weeds because they might damage the wheat; instead, the weeds would be gathered at harvest time. This teaches us to leave judgement to God, who knows every heart.",
              "In the parable of the talents, a master gave three servants different amounts of money before travelling. Two servants invested their money and doubled it, but the third buried his and returned it unchanged. The master praised the hardworking servants and said, 'Well done, good and faithful servant!' This teaches us that God gives us gifts and abilities and expects us to use them for His glory.",
              "In the parable of the ten virgins, five wise virgins brought extra oil for their lamps and five foolish ones did not. When the bridegroom came at midnight, only the wise virgins were ready. Jesus taught that we must always be ready for His return and the day of judgement. In the parable of the widow's mite, a poor widow gave two small coins — everything she had — while rich people gave large amounts. Jesus said she gave the most, because He looks at the heart, not the size of the gift.",
              "In the parable of the two sons, a father asked his two sons to work in the vineyard. The first said 'I will not' but later changed his mind and went; the second said 'I will' but did not go. Jesus taught that doing God's will is more important than words. Every parable shows God's love, truth and the way He wants us to live.",
            ],
            keyFacts: [
              {
                title: "Weeds among the wheat",
                statement: "We should not judge others; God will separate the good and evil at harvest.",
              },
              {
                title: "Talents",
                statement: "God gives us gifts and expects us to use them wisely.",
              },
              {
                title: "Ten virgins",
                statement: "Be always ready for the return of Jesus.",
              },
              {
                title: "Widow's mite",
                statement: "God is pleased by gifts given willingly, even if small.",
              },
              {
                title: "Two sons",
                statement: "Obeying God matters more than promising to obey.",
              },
            ],
            workedExample: {
              problem:
                "State the lesson of the parable of the talents in one sentence.",
              steps: [
                "The master gave each servant different amounts of money.",
                "The servants who used the money well were praised; the one who buried it was rebuked.",
              ],
              answer:
                "God gives us gifts and abilities and expects us to use them for Him",
            },
            commonMistakes: [
              "Thinking the weeds parable means Christians should pull weeds from fields — it is about leaving judgement to God",
              "Thinking the talents parable is about money only — 'talents' means all abilities God gives us",
              "Thinking God wants only big gifts — the widow's mite shows He looks at the heart",
            ],
            realLifeLink:
              "When Kenyan children use their talents — singing in church choirs, helping in Sunday school or doing well in school — they are like the good servants who used what God gave them.",
            diagrams: [parablesDeepTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Parable",
              statement:
                "A simple story Jesus told that teaches a deep spiritual truth.",
            },
            {
              kind: "principle",
              title: "Faithfulness",
              statement:
                "God expects us to be faithful with the gifts and abilities He has given us.",
            },
          ],
          questions: [
            q1(
              "cre4c-par-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jesus rose from the dead on Easter Sunday",
                  "God will gather the weeds at harvest time; judgement belongs to God",
                  "The wise virgins shared their oil with the foolish",
                  "The widow gave all her money to the temple",
                ],
                1,
              ),
              "God will gather the weeds at harvest time; judgement belongs to God",
              [
                "The farmer told his servants to leave the weeds until harvest.",
                "Recall the lesson of the weeds parable.",
              ],
              table(
                ["Parable", "What it teaches"],
                [
                  ["Weeds among the wheat", "?"],
                  ["Talents", "God gives gifts and expects us to use them well"],
                  ["Widow's mite", "God is pleased by gifts given with a willing heart"],
                ],
                "More parables of Jesus",
              ),
            ),
            q1(
              "cre4c-par-02",
              "foundation",
              "What is a parable?",
              mcq(
                [
                  "A long poem written by David",
                  "A simple story Jesus told that teaches a spiritual truth",
                  "A song sung in church on Sundays",
                  "A law given to Moses on Mount Sinai",
                ],
                1,
              ),
              "A simple story Jesus told that teaches a spiritual truth",
              [
                "Jesus often taught through parables — simple stories with deep meaning.",
                "Recall the definition of a parable.",
              ],
            ),
            q1(
              "cre4c-par-03",
              "foundation",
              "In the parable of the talents, what did the two good servants do with the money they were given?",
              mcq(
                [
                  "They buried it safely in the ground",
                  "They spent it all on themselves",
                  "They invested it and made more money",
                  "They gave it all to the poor",
                ],
                2,
              ),
              "They invested it and made more money",
              [
                "The two servants used the talents wisely and doubled them.",
                "Recall what the good servants did.",
              ],
            ),
            q1(
              "cre4c-par-04",
              "foundation",
              "Why did the foolish virgins fail to meet the bridegroom?",
              mcq(
                [
                  "They slept too long",
                  "They forgot the way to the wedding",
                  "They did not bring extra oil for their lamps",
                  "The bridegroom changed the wedding day",
                ],
                2,
              ),
              "They did not bring extra oil for their lamps",
              [
                "The foolish virgins' lamps went out because they had no extra oil.",
                "Recall why the foolish virgins were not ready.",
              ],
            ),
            q1(
              "cre4c-par-05",
              "foundation",
              "What did the poor widow give in the temple?",
              mcq(
                [
                  "A large bag of silver coins",
                  "Two small coins — all she had",
                  "A golden offering box",
                  "A lamb for sacrifice",
                ],
                1,
              ),
              "Two small coins — all she had",
              [
                "The widow gave two small coins, everything she had.",
                "Recall what the widow gave.",
              ],
            ),
            q1(
              "cre4c-par-06",
              "standard",
              "In the parable of the two sons, which son actually obeyed his father and worked in the vineyard?",
              mcq(
                [
                  "The first son, who first said 'I will not'",
                  "The second son, who said 'I will'",
                  "Both sons worked together",
                  "Neither son went to the vineyard",
                ],
                0,
              ),
              "The first son, who first said 'I will not'",
              [
                "The first son changed his mind and went; the second promised but did not go.",
                "Recall which son obeyed.",
              ],
            ),
            q1(
              "cre4c-par-07",
              "foundation",
              "Why did the farmer tell his servants not to pull out the weeds among the wheat?",
              mcq(
                [
                  "Because weeds were useful for fuel",
                  "Because pulling weeds would damage the wheat",
                  "Because the weeds were planted by God",
                  "Because there were too many weeds to pull",
                ],
                1,
              ),
              "Because pulling weeds would damage the wheat",
              [
                "The farmer said pulling weeds might damage the wheat; judgement belongs at harvest.",
                "Recall the farmer's reason.",
              ],
            ),
            q1(
              "cre4c-par-08",
              "foundation",
              "What did Jesus say the two faithful servants had done well in the parable of the talents?",
              mcq(
                [
                  "They hid the money in a safe place",
                  "They shared the money with the poor",
                  "They used their talents and made more for the master",
                  "They returned the money exactly as it was given",
                ],
                2,
              ),
              "They used their talents and made more for the master",
              [
                "The master praised servants who used their talents well.",
                "Recall what the faithful servants did.",
              ],
            ),
            bq({
              key: "cre4c-par-09",
              difficulty: "foundation",
              prompt:
                "Name two parables of Jesus that teach about being ready and using our gifts.",
              answer: text([
                "the parable of the ten virgins and the parable of the talents",
                "ten virgins and talents",
              ]),
              finalAnswer:
                "The parable of the ten virgins and the parable of the talents",
              steps: [
                [
                  "The ten virgins parable teaches us to be ready for Jesus' return.",
                  "First parable.",
                  "B1",
                ],
                [
                  "The talents parable teaches us to use the gifts God has given us.",
                  "Second parable.",
                  "B1",
                ],
              ],
              notes: [
                "Accept the parable of the weeds or the widow's mite if the reason matches.",
              ],
            }),
            q1(
              "cre4c-par-10",
              "standard",
              "What is the main lesson of the parable of the weeds among the wheat?",
              mcq(
                [
                  "Christians should remove all evil people from the church",
                  "We should leave judgement to God, who will separate good and evil at the end",
                  "Farmers should never plant wheat",
                  "Weeds are better than wheat",
                ],
                1,
              ),
              "We should leave judgement to God, who will separate good and evil at the end",
              [
                "The farmer waited until harvest; God judges each person's heart.",
                "Recall the lesson of the weeds parable.",
              ],
            ),
            q1(
              "cre4c-par-11",
              "standard",
              "Why did Jesus praise the widow who gave only two small coins?",
              mcq(
                [
                  "Because she was the richest person in the temple",
                  "Because she gave everything she had with a willing heart",
                  "Because she was a famous teacher",
                  "Because the coins were made of gold",
                ],
                1,
              ),
              "Because she gave everything she had with a willing heart",
              [
                "Jesus said she gave the most because she gave all she had.",
                "Recall why Jesus praised the widow.",
              ],
            ),
            q1(
              "cre4c-par-12",
              "standard",
              "What does 'talents' mean in the parable of the talents?",
              mcq(
                [
                  "Money only — nothing else",
                  "Abilities, gifts and resources God gives us to use for Him",
                  "Coins used only by rich people",
                  "Songs sung in church",
                ],
                1,
              ),
              "Abilities, gifts and resources God gives us to use for Him",
              [
                "Talents represent all the gifts God gives — not just money.",
                "Explain what talents means in the parable.",
              ],
            ),
            q1(
              "cre4c-par-13",
              "standard",
              "What is the lesson of the parable of the two sons?",
              mcq(
                [
                  "Children should always obey their parents without question",
                  "Doing God's will matters more than promising to do it",
                  "The first son was punished for changing his mind",
                  "Fathers should never ask their children to work",
                ],
                1,
              ),
              "Doing God's will matters more than promising to do it",
              [
                "The son who acted on his decision obeyed; words alone are not enough.",
                "Recall the lesson of the two sons.",
              ],
            ),
            q1(
              "cre4c-par-14",
              "advanced",
              "Read the passage. Why do you think Jesus told the story of the ten virgins?",
              mcq(
                [
                  "To teach people how to plan weddings",
                  "To warn people to be always ready for His return and the day of judgement",
                  "To tell people not to buy oil",
                  "To praise people who sleep well",
                ],
                1,
              ),
              "To warn people to be always ready for His return and the day of judgement",
              [
                "Only the prepared virgins were ready when the bridegroom came.",
                "Infer the purpose of the parable.",
              ],
              passage(
                "prose",
                [
                  "Then the kingdom of heaven will be like ten virgins who took their lamps and went out to meet the bridegroom. Five of them were foolish and five were wise. The foolish ones took their lamps but no oil. The wise ones took flasks of oil along with their lamps.",
                  "At midnight the bridegroom arrived. The foolish virgins found their lamps going out and begged the wise ones to share their oil, but there was not enough. While they went to buy oil, the bridegroom arrived and the door was shut.",
                ],
                { title: "The parable of the ten virgins" },
              ),
            ),
            bq({
              key: "cre4c-par-15",
              difficulty: "standard",
              prompt:
                "Explain the difference between the wise and foolish virgins in the parable.",
              answer: text([
                "the wise virgins brought extra oil for their lamps while the foolish virgins did not",
                "wise virgins were prepared with oil; foolish virgins had none",
              ]),
              finalAnswer:
                "The wise virgins brought extra oil and were ready; the foolish virgins had no extra oil",
              steps: [
                [
                  "The wise virgins took flasks of extra oil with their lamps.",
                  "What the wise virgins did.",
                  "M1",
                ],
                [
                  "The foolish virgins took lamps but no extra oil, so their lamps went out.",
                  "What the foolish virgins did.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4c-par-16",
              "advanced",
              "Why is the parable of the widow's mite important for Christians who have little money?",
              mcq(
                [
                  "Because God only cares about rich people",
                  "Because God looks at the heart and is pleased by willing gifts, however small",
                  "Because small gifts are worth nothing",
                  "Because widows must give all their money",
                ],
                1,
              ),
              "Because God looks at the heart and is pleased by willing gifts, however small",
              [
                "The widow gave everything she had and Jesus praised her.",
                "Explain the importance of the parable.",
              ],
            ),
            q1(
              "cre4c-par-17",
              "advanced",
              "A farmer in our village sees weeds growing among his wheat and pulls them all out, damaging the crop. Which parable warns against this kind of impatient judgement, and what does it teach?",
              mcq(
                [
                  "The parable of the good Samaritan — love your neighbour",
                  "The parable of the weeds among the wheat — leave final judgement to God",
                  "The parable of the mustard seed — faith grows small to great",
                  "The parable of the lost sheep — God seeks the lost",
                ],
                1,
              ),
              "The parable of the weeds among the wheat — leave final judgement to God",
              [
                "The weeds parable teaches that only God can judge hearts at the end.",
                "Link the situation to the correct parable.",
              ],
            ),
            bq({
              key: "cre4c-par-18",
              difficulty: "advanced",
              prompt:
                "Choose one parable from this lesson and explain how a Grade 4 pupil can apply its lesson in daily life.",
              answer: text([
                "talents: use the gifts god has given me well in school, church and at home",
                "widow's mite: give willingly and generously even if i have little",
                "ten virgins: always be ready and live a holy life waiting for jesus",
                "two sons: do what i promise to do and obey god, not just say i will",
              ]),
              finalAnswer:
                "e.g. In the talents parable, I should use the gifts God gave me — my singing, helping at church and doing my schoolwork well",
              steps: [
                [
                  "Identify the parable and its lesson correctly.",
                  "Understand the teaching.",
                  "M1",
                ],
                [
                  "Give a concrete example of applying it in daily life.",
                  "Apply the lesson.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any parable taught in this concept with a sensible application.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sermon-on-the-mount",
          title: "The Sermon on the Mount",
          summary:
            "Learn about Jesus' greatest teaching — the Beatitudes, being salt and light, the Lord's Prayer and the command to love our enemies.",
          lesson: {
            objectives: [
              "Describe where and when Jesus preached the Sermon on the Mount",
              "Explain the meaning of the Beatitudes and salt and light",
              "Recall the structure and meaning of the Lord's Prayer",
            ],
            explanation: [
              "After choosing His twelve disciples, Jesus went up a mountainside near the Sea of Galilee and taught large crowds of people. This great teaching is called the Sermon on the Mount because Jesus preached it from a mountain. It contains some of the most important lessons Jesus ever gave about how to live as God's people.",
              "The sermon begins with the Beatitudes — eight blessings. Jesus said, 'Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are the meek, for they will inherit the earth. Blessed are the merciful, for they will be shown mercy.' The Beatitudes describe the kind of people God blesses — those who are humble, gentle, pure in heart, peacemakers and those who hunger for righteousness.",
              "Jesus then told His followers, 'You are the salt of the earth' and 'You are the light of the world.' Salt preserves and flavours food; light guides people out of darkness. Christians should make a difference in the world by living good lives that point others to God. Jesus also taught us to pray — He gave His disciples the Lord's Prayer, which begins 'Our Father in heaven, hallowed be your name.' Finally, Jesus taught the hardest lesson of all: 'Love your enemies and pray for those who persecute you.'",
            ],
            keyFacts: [
              {
                title: "Sermon on the Mount",
                statement: "Jesus' great teaching given on a mountainside near Galilee.",
              },
              {
                title: "Beatitudes",
                statement: "Blessings Jesus gave to the humble, merciful, peacemakers and pure in heart.",
              },
              {
                title: "Salt and light",
                statement: "Christians should flavour and preserve the world and guide people to God.",
              },
              {
                title: "Lord's Prayer",
                statement: "The prayer Jesus taught His disciples, beginning 'Our Father in heaven'.",
              },
              {
                title: "Love your enemies",
                statement: "Jesus taught that we should love and pray for those who hate us.",
              },
            ],
            workedExample: {
              problem:
                "What does Jesus mean when He says, 'You are the light of the world'?",
              steps: [
                "Light guides people out of darkness.",
                "Christians should live good lives that show others the way to God.",
              ],
              answer:
                "Christians should live holy lives that point people to God",
            },
            commonMistakes: [
              "Thinking the Beatitudes are rules to obey perfectly — they describe the kind of people God blesses",
              "Thinking 'salt of the earth' means Christians should be salty in taste — it means preserving and flavouring the world",
              "Thinking the Lord's Prayer is only for priests — Jesus gave it to all His disciples",
            ],
            realLifeLink:
              "When Kenyan children share their lunch at school, help an old person cross the road, or forgive someone who wronged them, they are being salt and light in their community.",
            diagrams: [sermonFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Humility is blessed",
              statement:
                "God blesses those who are humble and depend on Him, not on their own strength.",
            },
            {
              kind: "principle",
              title: "Love without limits",
              statement:
                "Jesus taught that true love includes loving even our enemies.",
            },
          ],
          questions: [
            q1(
              "cre4c-ser-01",
              "foundation",
              "Where did Jesus preach the Sermon on the Mount?",
              mcq(
                [
                  "In the temple in Jerusalem",
                  "On a mountainside near the Sea of Galilee",
                  "In a boat on the Jordan River",
                  "In a cave near Bethlehem",
                ],
                1,
              ),
              "On a mountainside near the Sea of Galilee",
              [
                "Jesus preached the sermon from a mountain near Galilee.",
                "Recall where the sermon was preached.",
              ],
            ),
            q1(
              "cre4c-ser-02",
              "foundation",
              "What are the Beatitudes?",
              mcq(
                [
                  "Eight rules the Pharisees made",
                  "Eight blessings Jesus gave to those who are humble, merciful and pure in heart",
                  "Eight commands Moses gave on Sinai",
                  "Eight songs sung by the angels",
                ],
                1,
              ),
              "Eight blessings Jesus gave to those who are humble, merciful and pure in heart",
              [
                "The Beatitudes are the blessings at the start of the Sermon on the Mount.",
                "Recall what the Beatitudes are.",
              ],
            ),
            q1(
              "cre4c-ser-03",
              "foundation",
              "Which of the following people did Jesus say are 'blessed' in the Beatitudes?",
              mcq(
                [
                  "The rich and famous",
                  "The poor in spirit, the meek and the merciful",
                  "The strong and powerful",
                  "Those who hate their enemies",
                ],
                1,
              ),
              "The poor in spirit, the meek and the merciful",
              [
                "Jesus blessed the humble, gentle and merciful, not the proud.",
                "Recall who Jesus blessed.",
              ],
            ),
            q1(
              "cre4c-ser-04",
              "foundation",
              "What did Jesus call His followers in the Sermon on the Mount?",
              mcq(
                [
                  "The salt of the earth and the light of the world",
                  "The sons of thunder",
                  "The shepherds of Israel",
                  "The friends of Caesar",
                ],
                0,
              ),
              "The salt of the earth and the light of the world",
              [
                "Jesus said His followers are salt and light.",
                "Recall Jesus' description of His followers.",
              ],
            ),
            q1(
              "cre4c-ser-05",
              "foundation",
              "How did Jesus teach His disciples to begin their prayers?",
              mcq(
                [
                  "'O mighty Caesar, hear me'",
                  "'Our Father in heaven, hallowed be your name'",
                  "'Hail Mary, full of grace'",
                  "'Blessed are the poor'",
                ],
                1,
              ),
              "'Our Father in heaven, hallowed be your name'",
              [
                "The Lord's Prayer begins 'Our Father in heaven'.",
                "Recall the opening of the Lord's Prayer.",
              ],
            ),
            q1(
              "cre4c-ser-06",
              "foundation",
              "What did Jesus teach about loving our enemies?",
              mcq(
                [
                  "We should hate those who hate us",
                  "We should love our enemies and pray for those who persecute us",
                  "We should ignore our enemies completely",
                  "We should fight our enemies with weapons",
                ],
                1,
              ),
              "We should love our enemies and pray for those who persecute us",
              [
                "Jesus taught the hardest lesson — love even enemies.",
                "Recall Jesus' teaching on enemies.",
              ],
            ),
            q1(
              "cre4c-ser-07",
              "standard",
              "What does 'poor in spirit' mean in the first Beatitude?",
              mcq(
                [
                  "People who have no money",
                  "People who are humble and depend on God, not on themselves",
                  "People who are sick in body",
                  "People who never go to church",
                ],
                1,
              ),
              "People who are humble and depend on God, not on themselves",
              [
                "Poor in spirit means humble before God, not material poverty.",
                "Explain 'poor in spirit'.",
              ],
            ),
            q1(
              "cre4c-ser-08",
              "foundation",
              "Why did Jesus call His followers 'the light of the world'?",
              mcq(
                [
                  "Because they carried lamps to church",
                  "Because their good lives guide others out of darkness and towards God",
                  "Because they worked as lighthouse keepers",
                  "Because they were born in the daytime",
                ],
                1,
              ),
              "Because their good lives guide others out of darkness and towards God",
              [
                "Light guides people out of darkness; Christians point others to God.",
                "Recall why Jesus used 'light'.",
              ],
            ),
            bq({
              key: "cre4c-ser-09",
              difficulty: "foundation",
              prompt:
                "State two things Jesus taught in the Sermon on the Mount.",
              answer: text([
                "to love our enemies and to pray to our father in heaven",
                "the beatitudes and that we are salt and light",
                "to be merciful and to forgive others",
              ]),
              finalAnswer:
                "e.g. To love our enemies and to pray to our Father in heaven",
              steps: [
                [
                  "Any correct teaching, e.g. love enemies, pray the Lord's Prayer, be salt and light.",
                  "First teaching.",
                  "B1",
                ],
                [
                  "A second correct teaching from the sermon.",
                  "Second teaching.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4c-ser-10",
              "standard",
              "What is the meaning of 'salt of the earth'?",
              mcq(
                [
                  "Christians should be bitter and angry",
                  "Christians should preserve and flavour the world with goodness, just as salt preserves and flavours food",
                  "Christians should only eat salt",
                  "The earth is made of salt",
                ],
                1,
              ),
              "Christians should preserve and flavour the world with goodness, just as salt preserves and flavours food",
              [
                "Salt preserves and adds flavour; Christians make the world better.",
                "Explain the salt metaphor.",
              ],
            ),
            q1(
              "cre4c-ser-11",
              "standard",
              "What do the Beatitudes teach about the kind of people God blesses?",
              mcq(
                [
                  "God blesses only rich and powerful people",
                  "God blesses the humble, merciful, pure in heart and peacemakers",
                  "God blesses only priests and prophets",
                  "God blesses people who never make mistakes",
                ],
                1,
              ),
              "God blesses the humble, merciful, pure in heart and peacemakers",
              [
                "The Beatitudes describe humble, merciful and righteous people.",
                "Summarise the Beatitudes.",
              ],
            ),
            q1(
              "cre4c-ser-12",
              "standard",
              "What is the Lord's Prayer?",
              mcq(
                [
                  "A prayer only priests are allowed to say",
                  "The prayer Jesus taught His disciples, beginning 'Our Father in heaven'",
                  "A prayer written by King David",
                  "A song sung at funerals",
                ],
                1,
              ),
              "The prayer Jesus taught His disciples, beginning 'Our Father in heaven'",
              [
                "Jesus gave the Lord's Prayer to all His disciples.",
                "Recall what the Lord's Prayer is.",
              ],
            ),
            q1(
              "cre4c-ser-13",
              "advanced",
              "Why is Jesus' command to 'love your enemies' considered so difficult?",
              mcq(
                [
                  "Because enemies do not exist",
                  "Because it is hard to love people who hurt or hate us",
                  "Because Jesus never meant it literally",
                  "Because enemies are always wrong",
                ],
                1,
              ),
              "Because it is hard to love people who hurt or hate us",
              [
                "Loving enemies requires forgiveness and grace beyond human ability alone.",
                "Explain why this teaching is difficult.",
              ],
            ),
            q1(
              "cre4c-ser-14",
              "advanced",
              "Read the passage. What does 'light of the world' suggest about how Christians should behave at school?",
              mcq(
                [
                  "They should keep to themselves",
                  "They should live honestly and kindly so others see God's love through them",
                  "They should only study and ignore others",
                  "They should argue with those who disagree",
                ],
                1,
              ),
              "They should live honestly and kindly so others see God's love through them",
              [
                "Light is seen by others; good conduct points people to God.",
                "Apply the teaching to school life.",
              ],
              passage(
                "prose",
                [
                  "You are the salt of the earth. But if the salt loses its saltiness, how can it be made salty again? It is no longer good for anything, except to be thrown out and trampled underfoot.",
                  "You are the light of the world. A town built on a hill cannot be hidden. Neither do people light a lamp and put it under a bowl. Instead they put it on its stand, and it gives light to everyone in the house.",
                ],
                { title: "Salt and light" },
              ),
            ),
            q1(
              "cre4c-ser-15",
              "standard",
              "Name three groups of people whom Jesus blessed in the Beatitudes.",
              mcq(
                [
                  "The rich, the famous and the powerful",
                  "The poor in spirit, the meek and the merciful",
                  "The teachers, the traders and the soldiers",
                  "Those who pray the loudest",
                ],
                1,
              ),
              "The poor in spirit, the meek and the merciful",
              [
                "Jesus blessed the humble, gentle and merciful.",
                "Recall three blessed groups.",
              ],
            ),
            bq({
              key: "cre4c-ser-16",
              difficulty: "standard",
              prompt:
                "Explain what it means for Christians to be 'the light of the world'.",
              answer: text([
                "it means christians should live good lives that guide others to god like light guides people out of darkness",
                "our good deeds and holy living show others the way to god",
              ]),
              finalAnswer:
                "Christians should live holy lives that point people to God",
              steps: [
                [
                  "Light guides people out of darkness and shows the way.",
                  "What light does.",
                  "M1",
                ],
                [
                  "Christians' good lives should show others the way to God.",
                  "Apply the metaphor.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre4c-ser-17",
              "advanced",
              "A classmate keeps insulting you and spreading rumours about you. Using Jesus' teaching in the Sermon on the Mount, what should you do?",
              mcq(
                [
                  "Insult them back and spread rumours about them",
                  "Pray for them, forgive them and treat them with love",
                  "Ignore them completely and never speak to anyone again",
                  "Tell the whole school to avoid them",
                ],
                1,
              ),
              "Pray for them, forgive them and treat them with love",
              [
                "Jesus taught to love enemies and pray for those who persecute us.",
                "Apply Jesus' teaching to the situation.",
              ],
            ),
            bq({
              key: "cre4c-ser-18",
              difficulty: "advanced",
              prompt:
                "Compare two teachings from the Sermon on the Mount and explain how both help a Christian child live well.",
              answer: text([
                "love enemies teaches forgiveness while salt and light teaches good conduct",
                "the beatitudes teach humility and the lord's prayer teaches to pray to god",
              ]),
              finalAnswer:
                "e.g. Loving enemies teaches forgiveness, and being salt and light teaches us to live good lives that help others",
              steps: [
                [
                  "Name and explain the first teaching correctly.",
                  "First teaching.",
                  "M1",
                ],
                [
                  "Name and explain the second teaching correctly.",
                  "Second teaching.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any two correct teachings from the Sermon on the Mount.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "christian-festivals-and-family-life",
      title: "Christian Festivals and Family Life",
      description:
        "Learn about the church year — Christmas, Lent, Holy Week, Easter, Ascension and Pentecost — and how Christians live as families.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "christian-festivals",
          title: "Christian Festivals",
          summary:
            "Understand the main festivals of the Christian year — Christmas, Lent, Holy Week, Easter, Ascension and Pentecost.",
          lesson: {
            objectives: [
              "Name the major Christian festivals and what each remembers",
              "Explain the order of Lent, Holy Week and Easter",
              "Describe how Christians celebrate these festivals",
            ],
            explanation: [
              "The Christian year follows the story of Jesus' life. It begins with Advent — the four weeks of preparation before Christmas. At Christmas, Christians celebrate the birth of Jesus, God becoming human. In many Kenyan churches this is marked with carol services, nativity plays, Christmas meals and the exchange of gifts.",
              "After Christmas, the church year moves towards Easter — the most important festival of all, celebrating Jesus' death and resurrection. Before Easter there is Lent — forty days (not counting Sundays) of prayer, fasting and repentance, beginning on Ash Wednesday when ashes are marked on foreheads. Holy Week is the last week of Jesus' life: on Palm Sunday Jesus entered Jerusalem as people waved palm branches; on Maundy Thursday He shared the Last Supper with His disciples; on Good Friday He died on the cross; and on Easter Sunday He rose from the dead.",
              "Forty days after Easter, Christians celebrate Ascension — the day Jesus returned to heaven in a cloud while His disciples watched. Fifty days after Easter (or ten days after Ascension), Christians celebrate Pentecost — the day the Holy Spirit came upon the disciples in power, like tongues of fire, and they began to preach the gospel boldly. Each festival helps Christians remember what God has done and renew their faith.",
            ],
            keyFacts: [
              {
                title: "Christmas",
                statement: "Celebrates the birth of Jesus, God become human.",
              },
              {
                title: "Lent",
                statement: "Forty days of prayer and preparation before Easter, beginning on Ash Wednesday.",
              },
              {
                title: "Holy Week",
                statement: "The week of Jesus' last days — Palm Sunday, Maundy Thursday, Good Friday and Easter Sunday.",
              },
              {
                title: "Ascension",
                statement: "Jesus returned to heaven forty days after Easter.",
              },
              {
                title: "Pentecost",
                statement: "The Holy Spirit came upon the disciples fifty days after Easter.",
              },
            ],
            workedExample: {
              problem:
                "List the four main events of Holy Week in order.",
              steps: [
                "Palm Sunday — Jesus entered Jerusalem.",
                "Maundy Thursday — the Last Supper.",
                "Good Friday — Jesus died on the cross.",
                "Easter Sunday — Jesus rose from the dead.",
              ],
              answer:
                "Palm Sunday, Maundy Thursday, Good Friday, Easter Sunday",
            },
            commonMistakes: [
              "Thinking Lent lasts forty days including Sundays — Sundays are not counted in Lent",
              "Thinking Easter celebrates only a spring festival — it celebrates Jesus' resurrection",
              "Confusing Ascension and Pentecost — Ascension is Jesus going to heaven; Pentecost is the Holy Spirit coming",
            ],
            realLifeLink:
              "Kenyan Christians observe Lent by giving up favourite foods, praying more and giving to the poor, and they celebrate Easter with sunrise services, new clothes and family meals.",
            diagrams: [festivalsTable, holyWeekFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Remember and renew",
              statement:
                "Christian festivals help believers remember God's acts and renew their faith each year.",
            },
            {
              kind: "principle",
              title: "The church year follows Jesus' life",
              statement:
                "Christmas, Lent, Easter, Ascension and Pentecost follow the story of Jesus from birth to resurrection.",
            },
          ],
          questions: [
            q1(
              "cre4c-fes-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jesus was born in Bethlehem",
                  "Forty days after Easter, Jesus returned to heaven",
                  "The Holy Spirit came on the disciples",
                  "Jesus died on the cross for our sins",
                ],
                1,
              ),
              "Forty days after Easter, Jesus returned to heaven",
              [
                "Ascension is when Jesus returned to heaven after Easter.",
                "Recall what Ascension celebrates.",
              ],
              table(
                ["Festival", "What Christians remember"],
                [
                  ["Christmas", "The birth of Jesus Christ"],
                  ["Ascension", "?"],
                  ["Pentecost", "The Holy Spirit came on the disciples"],
                ],
                "Major Christian festivals",
              ),
            ),
            q1(
              "cre4c-fes-02",
              "foundation",
              "What do Christians celebrate at Christmas?",
              mcq(
                [
                  "Jesus' resurrection",
                  "The birth of Jesus Christ",
                  "The coming of the Holy Spirit",
                  "Jesus' return to heaven",
                ],
                1,
              ),
              "The birth of Jesus Christ",
              [
                "Christmas celebrates the birth of Jesus.",
                "Recall what Christmas celebrates.",
              ],
            ),
            q1(
              "cre4c-fes-03",
              "foundation",
              "What is Lent?",
              mcq(
                [
                  "A forty-day period of celebration before Christmas",
                  "A period of prayer, fasting and preparation before Easter",
                  "The week Jesus died",
                  "A harvest festival in July",
                ],
                1,
              ),
              "A period of prayer, fasting and preparation before Easter",
              [
                "Lent is forty days of preparation before Easter.",
                "Recall what Lent is.",
              ],
            ),
            q1(
              "cre4c-fes-04",
              "foundation",
              "On which day did Jesus die on the cross?",
              mcq(
                ["Palm Sunday", "Maundy Thursday", "Good Friday", "Easter Sunday"],
                2,
              ),
              "Good Friday",
              [
                "Jesus died on Good Friday; He rose on Easter Sunday.",
                "Recall the day of Jesus' death.",
              ],
            ),
            q1(
              "cre4c-fes-05",
              "foundation",
              "What do Christians celebrate on Easter Sunday?",
              mcq(
                [
                  "The birth of Jesus",
                  "Jesus' resurrection from the dead",
                  "The coming of the Holy Spirit",
                  "Jesus' baptism in the Jordan",
                ],
                1,
              ),
              "Jesus' resurrection from the dead",
              [
                "Easter celebrates Jesus rising from the dead.",
                "Recall what Easter celebrates.",
              ],
            ),
            q1(
              "cre4c-fes-06",
              "foundation",
              "What happened on the day of Pentecost?",
              mcq(
                [
                  "Jesus was born in Bethlehem",
                  "The Holy Spirit came upon the disciples like tongues of fire",
                  "Jesus died on the cross",
                  "Moses received the Ten Commandments",
                ],
                1,
              ),
              "The Holy Spirit came upon the disciples like tongues of fire",
              [
                "At Pentecost the Holy Spirit empowered the disciples to preach.",
                "Recall what happened at Pentecost.",
              ],
            ),
            q1(
              "cre4c-fes-07",
              "foundation",
              "What did people wave as Jesus entered Jerusalem on Palm Sunday?",
              mcq(["Flags", "Palm branches", "Umbrellas", "Scarves"], 1),
              "Palm branches",
              [
                "People waved palm branches to welcome Jesus as King.",
                "Recall what was waved on Palm Sunday.",
              ],
            ),
            q1(
              "cre4c-fes-08",
              "foundation",
              "How many days after Easter is Ascension celebrated?",
              mcq(["Ten days", "Twenty days", "Forty days", "Fifty days"], 2),
              "Forty days",
              [
                "Jesus ascended to heaven forty days after Easter.",
                "Recall the timing of Ascension.",
              ],
            ),
            bq({
              key: "cre4c-fes-09",
              difficulty: "foundation",
              prompt:
                "Name two festivals that come before Easter in the Christian year.",
              answer: text([
                "christmas and lent",
                "advent and lent",
                "christmas and holy week",
              ]),
              finalAnswer: "e.g. Christmas and Lent",
              steps: [
                [
                  "Christmas celebrates Jesus' birth earlier in the church year.",
                  "First festival.",
                  "B1",
                ],
                [
                  "Lent is the forty days of preparation right before Easter.",
                  "Second festival.",
                  "B1",
                ],
              ],
              notes: ["Accept Advent as a valid answer."],
            }),
            q1(
              "cre4c-fes-10",
              "standard",
              "What happens during Holy Week?",
              mcq(
                [
                  "Christians plant trees and harvest crops",
                  "Christians remember Jesus' last days — His entry into Jerusalem, the Last Supper, His death and resurrection",
                  "People travel to Bethlehem for a census",
                  "The disciples receive the Ten Commandments",
                ],
                1,
              ),
              "Christians remember Jesus' last days — His entry into Jerusalem, the Last Supper, His death and resurrection",
              [
                "Holy Week covers Palm Sunday to Easter Sunday.",
                "Recall what Holy Week commemorates.",
              ],
            ),
            q1(
              "cre4c-fes-11",
              "advanced",
              "What is the difference between Ascension and Pentecost?",
              mcq(
                [
                  "They are the same festival with two names",
                  "Ascension is Jesus returning to heaven; Pentecost is the Holy Spirit coming on the disciples",
                  "Ascension is in December; Pentecost is in April",
                  "Pentecost is when Jesus was born",
                ],
                1,
              ),
              "Ascension is Jesus returning to heaven; Pentecost is the Holy Spirit coming on the disciples",
              [
                "Ascension = Jesus to heaven; Pentecost = Spirit to the disciples.",
                "Distinguish Ascension from Pentecost.",
              ],
            ),
            q1(
              "cre4c-fes-12",
              "standard",
              "Why do Christians observe Lent?",
              mcq(
                [
                  "To prepare their gardens for planting",
                  "To prepare their hearts through prayer, fasting and repentance before celebrating Easter",
                  "Because schools close for a long holiday",
                  "To remember Moses in the wilderness",
                ],
                1,
              ),
              "To prepare their hearts through prayer, fasting and repentance before celebrating Easter",
              [
                "Lent prepares believers spiritually for Easter.",
                "Explain the purpose of Lent.",
              ],
            ),
            q1(
              "cre4c-fes-13",
              "standard",
              "In what order do Palm Sunday, Maundy Thursday, Good Friday and Easter Sunday occur?",
              mcq(
                [
                  "Good Friday, Palm Sunday, Easter Sunday, Maundy Thursday",
                  "Palm Sunday, Maundy Thursday, Good Friday, Easter Sunday",
                  "Maundy Thursday, Palm Sunday, Easter Sunday, Good Friday",
                  "Easter Sunday, Good Friday, Maundy Thursday, Palm Sunday",
                ],
                1,
              ),
              "Palm Sunday, Maundy Thursday, Good Friday, Easter Sunday",
              [
                "The week runs from Jesus' entry to His resurrection.",
                "Order the Holy Week events correctly.",
              ],
            ),
            q1(
              "cre4c-fes-14",
              "advanced",
              "Read the passage. Why do you think Christians mark ashes on their foreheads on Ash Wednesday?",
              mcq(
                [
                  "To look like warriors",
                  "To remember human mortality and the need to repent before Easter",
                  "Because ashes make skin soft",
                  "It is a birthday tradition",
                ],
                1,
              ),
              "To remember human mortality and the need to repent before Easter",
              [
                "Ashes symbolise repentance and that life is short.",
                "Infer the meaning of the ashes.",
              ],
              passage(
                "prose",
                [
                  "On Ash Wednesday, Christians gather for a special service. The pastor marks a cross of ashes on each person's forehead while saying, 'Remember that you are dust, and to dust you shall return.'",
                  "This marks the beginning of Lent — forty days of prayer, fasting and repentance before Easter.",
                ],
                { title: "Ash Wednesday" },
              ),
            ),
            q1(
              "cre4c-fes-15",
              "standard",
              "Why is Easter called the most important festival in the Christian year?",
              mcq(
                [
                  "Because it is celebrated with the most food",
                  "Because it celebrates Jesus' resurrection — the victory over sin and death",
                  "Because it lasts the longest",
                  "Because it is when Christmas presents are opened",
                ],
                1,
              ),
              "Because it celebrates Jesus' resurrection — the victory over sin and death",
              [
                "The resurrection is central to the Christian faith.",
                "Explain why Easter is most important.",
              ],
            ),
            bq({
              key: "cre4c-fes-16",
              difficulty: "standard",
              prompt:
                "Describe two ways Kenyan Christians celebrate Easter.",
              answer: text([
                "attending sunrise services and having family meals with new clothes",
                "church services, family gatherings and sharing meals",
                "praying at sunrise and decorating eggs",
              ]),
              finalAnswer:
                "e.g. Attending sunrise services and sharing a family meal",
              steps: [
                [
                  "Any correct way, e.g. sunrise service, church service, family meal.",
                  "First way.",
                  "B1",
                ],
                [
                  "A second correct way of celebrating Easter.",
                  "Second way.",
                  "B1",
                ],
              ],
              notes: ["Accept any two reasonable celebrations."],
            }),
            q1(
              "cre4c-fes-17",
              "advanced",
              "A church plans its yearly calendar. Which festival should come FIRST after Christmas — Lent, Ascension or Pentecost?",
              mcq(
                [
                  "Pentecost",
                  "Ascension",
                  "Lent",
                  "They all come at the same time",
                ],
                2,
              ),
              "Lent",
              [
                "Lent begins the preparation for Easter, which comes before Ascension and Pentecost.",
                "Order the festivals after Christmas correctly.",
              ],
            ),
            bq({
              key: "cre4c-fes-18",
              difficulty: "advanced",
              prompt:
                "Explain how the Christian festivals from Christmas to Pentecost follow the story of Jesus' life.",
              answer: text([
                "christmas remembers his birth, lent and holy week his death, easter his resurrection, ascension his return to heaven and pentecost the holy spirit",
                "the festivals follow jesus from birth to resurrection to heaven to the spirit",
              ]),
              finalAnswer:
                "Christmas (birth), Lent and Holy Week (death), Easter (resurrection), Ascension (to heaven), Pentecost (Holy Spirit)",
              steps: [
                [
                  "Christmas, Lent and Holy Week remember Jesus' birth and death.",
                  "Early part of the year.",
                  "M1",
                ],
                [
                  "Easter, Ascension and Pentecost remember resurrection, heaven and the Spirit.",
                  "Later part of the year.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "christian-family-life",
          title: "Christian Family Life",
          summary:
            "Learn how Christian families worship together, teach children God's word, practise honesty, love and forgiveness at home.",
          lesson: {
            objectives: [
              "Describe Christian practices within the family",
              "Explain how children can show Christian values at home",
              "Discuss the role of parents and children in a Christian family",
            ],
            explanation: [
              "The family is the first church — the first place where children learn about God. Christian families pray together, read the Bible together and worship God together at church. Many Kenyan families start the day with prayer, say grace before meals, and attend church on Sundays. These habits teach children that God is part of everyday life, not just on Sundays.",
              "Parents have a God-given responsibility to teach their children about God — to talk about Him when they sit at home and when they walk along the road, as God commanded Moses' people in Deuteronomy 6. Children honour God by obeying their parents, because the Bible says, 'Children, obey your parents in the Lord, for this is right.' Obedience to parents is one of the Ten Commandments.",
              "Christian family life means practising the values Jesus taught: love, honesty, forgiveness, humility and respect. Family members forgive one another when they wrong each other, speak truthfully, share household chores fairly and care for younger siblings and elderly relatives. When families live this way, the home becomes a place of peace where God's love is visible — just as Jesus' love was visible to everyone He met.",
            ],
            keyFacts: [
              {
                title: "Family worship",
                statement: "Praying, reading the Bible and attending church together.",
              },
              {
                title: "Parents' duty",
                statement: "To teach children about God and guide them in His ways.",
              },
              {
                title: "Children's duty",
                statement: "To obey parents, for this pleases God.",
              },
              {
                title: "Christian values at home",
                statement: "Love, honesty, forgiveness, humility and respect.",
              },
            ],
            workedExample: {
              problem:
                "Give two ways a child can show Christian values at home.",
              steps: [
                "Obey parents and help with household chores.",
                "Forgive siblings and speak the truth.",
              ],
              answer:
                "By obeying parents and by forgiving and being honest with family members",
            },
            commonMistakes: [
              "Thinking only the father is responsible for teaching faith — both parents share the duty",
              "Thinking obedience to parents is only for young children — the Bible commands it for children in general",
              "Thinking Christian values apply only at church — they apply at home every day",
            ],
            realLifeLink:
              "When a Kenyan family prays before meals, forgives a quarrel at supper or sends children to Sunday school, they are building a home where God's love is seen and taught.",
            diagrams: [familyTable],
          },
          principles: [
            {
              kind: "principle",
              title: "The home is a church",
              statement:
                "The family is where children first learn to worship and live for God.",
            },
            {
              kind: "principle",
              title: "Obedience honours God",
              statement:
                "Children honour God by obeying their parents, and parents honour God by teaching their children.",
            },
          ],
          questions: [
            q1(
              "cre4c-fam-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Parents give children money for school",
                  "We pray together and thank God as a family",
                  "Children learn to drive cars",
                  "Families plant crops together",
                ],
                1,
              ),
              "We pray together and thank God as a family",
              [
                "Family prayers bring the family closer to God.",
                "Recall what family prayers do.",
              ],
              table(
                ["Family practice", "Why it matters"],
                [
                  ["Reading the Bible", "God's word guides how we live at home"],
                  ["Family prayers", "?"],
                  ["Worship together", "Church brings the family closer to God"],
                ],
                "Christian family life",
              ),
            ),
            q1(
              "cre4c-fam-02",
              "foundation",
              "Why is the family called 'the first church'?",
              mcq(
                [
                  "Because families meet in church buildings",
                  "Because it is the first place children learn about God and worship",
                  "Because fathers are priests",
                  "Because families collect church money",
                ],
                1,
              ),
              "Because it is the first place children learn about God and worship",
              [
                "Children first learn faith at home before church.",
                "Explain 'the family is the first church'.",
              ],
            ),
            q1(
              "cre4c-fam-03",
              "foundation",
              "What should Christian families do together at home?",
              mcq(
                [
                  "Watch television all day",
                  "Pray, read the Bible and worship God together",
                  "Play football and ignore each other",
                  "Sleep at different times",
                ],
                1,
              ),
              "Pray, read the Bible and worship God together",
              [
                "Family worship keeps God at the centre of home life.",
                "Recall family worship practices.",
              ],
            ),
            q1(
              "cre4c-fam-04",
              "foundation",
              "What is one duty of parents in a Christian family?",
              mcq(
                [
                  "To give children everything they want",
                  "To teach children about God and guide them in His ways",
                  "To let children do whatever they like",
                  "To work and leave children alone",
                ],
                1,
              ),
              "To teach children about God and guide them in His ways",
              [
                "Parents must teach children God's ways.",
                "Recall a parent's duty.",
              ],
            ),
            q1(
              "cre4c-fam-05",
              "foundation",
              "What is one duty of children in a Christian family?",
              mcq(
                [
                  "To obey their parents",
                  "To earn all the family money",
                  "To cook for the family",
                  "To pray only on Sundays",
                ],
                0,
              ),
              "To obey their parents",
              [
                "The Bible commands children to obey their parents.",
                "Recall a child's duty.",
              ],
            ),
            q1(
              "cre4c-fam-06",
              "standard",
              "Which of these is a Christian value families should practise at home?",
              mcq(
                [
                  "Greed",
                  "Honesty and forgiveness",
                  "Jealousy",
                  "Pride",
                ],
                1,
              ),
              "Honesty and forgiveness",
              [
                "Christian families practise honesty, love and forgiveness.",
                "Recall a Christian value for the home.",
              ],
            ),
            q1(
              "cre4c-fam-07",
              "foundation",
              "What does 'saying grace' mean?",
              mcq(
                [
                  "Praying before meals to thank God for food",
                  "Asking for extra food",
                  "Giving food to neighbours",
                  "Washing hands before eating",
                ],
                0,
              ),
              "Praying before meals to thank God for food",
              [
                "Grace is a short prayer thanking God for the meal.",
                "Recall what saying grace means.",
              ],
            ),
            q1(
              "cre4c-fam-08",
              "foundation",
              "When should a Christian family attend church?",
              mcq(
                [
                  "Only at Christmas",
                  "Every Sunday for worship",
                  "Once a year at Easter",
                  "Never — church is for adults only",
                ],
                1,
              ),
              "Every Sunday for worship",
              [
                "Christian families worship together every Sunday.",
                "Recall when families attend church.",
              ],
            ),
            bq({
              key: "cre4c-fam-09",
              difficulty: "foundation",
              prompt:
                "Name two ways a child can show Christian values at home.",
              answer: text([
                "obeying parents and helping with chores",
                "being honest and forgiving siblings",
                "praying with family and reading the bible",
              ]),
              finalAnswer:
                "e.g. Obeying parents and being honest and forgiving with siblings",
              steps: [
                [
                  "Any correct way, e.g. obeying parents, helping with chores, praying together.",
                  "First way.",
                  "B1",
                ],
                [
                  "A second correct way of showing Christian values.",
                  "Second way.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4c-fam-10",
              "standard",
              "Why does God want parents to teach their children about Him?",
              mcq(
                [
                  "So children can become priests",
                  "So children grow up knowing and loving God, as Moses commanded in Deuteronomy 6",
                  "So parents can rest at home",
                  "So children learn to read books",
                ],
                1,
              ),
              "So children grow up knowing and loving God, as Moses commanded in Deuteronomy 6",
              [
                "God commands parents to teach children when they sit, walk and lie down.",
                "Recall why parents must teach children.",
               ],
            ),
            q1(
              "cre4c-fam-11",
              "standard",
              "What does the Bible say about children obeying parents?",
              mcq(
                [
                  "Children should obey only when they feel like it",
                  "Children should obey their parents in the Lord, for this is right and pleases God",
                  "Children should obey only teachers",
                  "Obedience is only for adults",
                ],
                1,
              ),
              "Children should obey their parents in the Lord, for this is right and pleases God",
              [
                "Ephesians 6 commands children to obey parents.",
                "Recall the Bible's teaching on obedience.",
               ],
            ),
            q1(
              "cre4c-fam-12",
              "standard",
              "Why is forgiveness important in a Christian family?",
              mcq(
                [
                  "Because family members never wrong each other",
                  "Because family members hurt each other and need to forgive as God forgives us",
                  "Because forgiveness means forgetting everything",
                  "Because parents demand it",
                ],
                1,
              ),
              "Because family members hurt each other and need to forgive as God forgives us",
              [
                "Families quarrel; forgiveness keeps love and peace.",
                "Explain why forgiveness matters at home.",
               ],
            ),
            q1(
              "cre4c-fam-13",
              "standard",
              "Read the passage. What is the best way for parents to teach children about God, according to Deuteronomy 6?",
              mcq(
                [
                  "By sending children to live with relatives",
                  "By talking about God when they sit at home, walk along the road and lie down",
                  "By giving children many toys",
                  "By letting children watch television all day",
                ],
                1,
              ),
              "By talking about God when they sit at home, walk along the road and lie down",
              [
                "Deuteronomy 6 says to teach God constantly in daily life.",
                "Recall how parents should teach children.",
               ],
              passage(
                "prose",
                [
                  "These commandments that I give you today are to be on your hearts. Impress them on your children. Talk about them when you sit at home and when you walk along the road, when you lie down and when you get up.",
                  "Tie them as symbols on your hands and bind them on your foreheads. Write them on the doorframes of your houses and on your gates.",
                ],
                { title: "Deuteronomy 6:6-9" },
              ),
            ),
            q1(
              "cre4c-fam-14",
              "advanced",
              "What should a Christian family do when two members quarrel or wrong each other?",
              mcq(
                [
                  "Shout louder than each other",
                  "Apologise, forgive and make peace, just as God forgives us",
                  "Stop speaking to each other forever",
                  "Ask the neighbours to take sides",
                ],
                1,
              ),
              "Apologise, forgive and make peace, just as God forgives us",
              [
                "Christian families forgive and restore peace.",
                "Apply Christian values to a family quarrel.",
               ],
            ),
            q1(
              "cre4c-fam-15",
              "standard",
              "Why is honesty important in a Christian family?",
              mcq(
                [
                  "Because God loves truth and honesty builds trust between family members",
                  "Because lies are funny",
                  "Because parents cannot check",
                  "Because honesty is only for school",
                ],
                0,
              ),
              "Because God loves truth and honesty builds trust between family members",
              [
                "Christians speak truth because God is truth.",
                "Explain the value of honesty at home.",
               ],
            ),
            bq({
              key: "cre4c-fam-16",
              difficulty: "standard",
              prompt:
                "Describe three Christian practices a family can do together at home.",
              answer: text([
                "family prayers, reading the bible together and saying grace before meals",
                "praying, bible reading and worship at church",
              ]),
              finalAnswer:
                "e.g. Praying together, reading the Bible together and saying grace before meals",
              steps: [
                [
                  "Any correct practice, e.g. family prayers, Bible reading, saying grace.",
                  "First practice.",
                  "B1",
                ],
                [
                  "A second correct practice.",
                  "Second practice.",
                  "B1",
                ],
                [
                  "A third correct practice, e.g. attending church together.",
                  "Third practice.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre4c-fam-17",
              "advanced",
              "Your younger sibling broke your toy and blamed the cat. Using Christian values, what should you do?",
              mcq(
                [
                  "Blame the cat back and refuse to speak to them",
                  "Tell the truth kindly, forgive them and help them say sorry",
                  "Break their toy in revenge",
                  "Tell everyone in the family so they are punished",
                ],
                1,
              ),
              "Tell the truth kindly, forgive them and help them say sorry",
              [
                "Christian values call for honesty, forgiveness and helping others.",
                "Apply Christian family values to the situation.",
               ],
            ),
            bq({
              key: "cre4c-fam-18",
              difficulty: "advanced",
              prompt:
                "Evaluate this statement: 'A child can be a Christian at church but need not practise Christian values at home.' Give reasons for your answer.",
              answer: text([
                "false because christian values apply everywhere and the family is the first church where children learn faith",
                "not true; christian life should be lived at home as well as in church",
              ]),
              finalAnswer:
                "False — Christian values must be practised at home because the family is the first church",
              steps: [
                [
                  "The statement is false because faith is lived, not just attended.",
                  "Evaluate the claim.",
                  "M1",
                ],
                [
                  "Reasons: the home is where children first learn faith; values like love, honesty and forgiveness belong at home too.",
                  "Give reasons.",
                  "A1",
                ],
              ],
              notes: ["Award the answer mark for at least one valid reason."],
            }),
          ],
        }),
      ],
    },
  ],
};
