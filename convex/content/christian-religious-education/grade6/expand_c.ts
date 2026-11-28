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

/* KICD Grade 6 Christian Religious Education — expansion strand C.
 * Covers NEW topics not in the base strand, expand_a or expand_b:
 * the life and ministry of Jesus (birth, teaching, miracles), His
 * death, resurrection and ascension; the Old Testament prophets;
 * and wisdom literature such as Proverbs and Job. Question keys are
 * prefixed "cre6c-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const gospelTable = table(
  ["Book", "Who it follows", "Special focus"],
  [
    [
      "Matthew",
      "Jesus as the promised Messiah",
      "Fulfilment of Old Testament promises",
    ],
    [
      "Mark",
      "Jesus' actions and miracles",
      "A fast-moving account of ministry",
    ],
    ["Luke", "Jesus' compassion and prayer", "Care for the poor and outcasts"],
    ["John", "Jesus as the Son of God", "Seven 'I am' sayings and signs"],
  ],
  "The four Gospels tell Jesus' story from different angles",
);

const miraclesFlow = flow(
  "Miracles of Jesus",
  [
    ["Jesus heals", "The blind man, the leper, the paralysed man"],
    ["Jesus feeds", "Five loaves and two fish feed five thousand"],
    ["Jesus calms", "Storms and demons obey His command"],
    ["Jesus raises", "Jairus' daughter and Lazarus from death"],
  ],
  { caption: "Jesus' miracles showed that God's kingdom had come near" },
);

const prophetsTable = table(
  ["Prophet", "Main message"],
  [
    ["Elijah", "Called the people back to worship the one true God"],
    ["Elisha", "Continued Elijah's work and performed miracles"],
    ["Isaiah", "Prophesied the coming of the Messiah"],
    ["Jonah", "Warned Nineveh to repent or be judged"],
  ],
  "Prophets of the Old Testament",
);

const gospelOrderFlow = flow(
  "From birth to resurrection",
  [
    ["Birth", "Jesus born in Bethlehem to Mary and Joseph"],
    ["Ministry", "Baptised, tempted, taught and healed"],
    ["Passion", "Arrested, tried and crucified at Golgotha"],
    ["Victory", "Resurrected on the third day and ascended to heaven"],
  ],
  { caption: "The great story of Jesus in the Gospels" },
);

/* ------------------------------------------------------------------ */
/* Strand: The Gospels and God's Message                               */
/* ------------------------------------------------------------------ */

export const cre6ExpandC: StrandSeed = {
  slug: "gospels-and-gods-message",
  title: "The Gospels and God's Message",
  subStrands: [
    {
      slug: "life-of-jesus",
      title: "The Life and Ministry of Jesus",
      description:
        "Learn about Jesus' birth, His teaching and miracles, and the four Gospel accounts.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "birth-ministry-jesus",
          title: "The Birth and Ministry of Jesus",
          summary:
            "Describe how Jesus was born, how He began His ministry, and the main miracles and teachings of His early work.",
          lesson: {
            objectives: [
              "Tell the story of Jesus' birth in Bethlehem",
              "Explain why Jesus came to earth",
              "Describe the beginning of Jesus' public ministry",
              "Identify some of Jesus' miracles and their meaning",
            ],
            explanation: [
              "Jesus was born in Bethlehem in Judea, fulfilling the Old Testament prophecy that the Messiah would be born there. He was born to Mary, a virgin, through the power of the Holy Spirit, and Joseph was His earthly father. Angels announced His birth to shepherds, who were the first to worship Him. Wise men from the East followed a star to find the child and offered Him gifts of gold, frankincense and myrrh.",
              "Jesus came to earth because God loved the world so much that He sent His only Son to save those who believe in Him. He is fully God and fully man — He knows what it is like to be human, yet He is without sin. John the Baptist prepared the way for Jesus by calling people to repent and be baptised.",
              "Jesus began His public ministry when He was about thirty years old. He was baptised by John in the River Jordan, and the heavens opened as the Holy Spirit descended on Him like a dove and the voice of God the Father declared, 'This is my beloved Son, in whom I am well pleased.' Jesus then went into the wilderness for forty days, where He was tempted by the devil but remained without sin. He began preaching that the kingdom of God had come near and calling people to repent and believe the good news.",
              "Jesus' miracles showed that God's power was at work through Him and that the kingdom of God had arrived. He healed the sick, fed thousands with a few loaves and fish, calmed storms, cast out demons and even raised the dead. He taught in parables and gave the Sermon on the Mount, calling His followers to love God and love their neighbours.",
            ],
            keyFacts: [
              {
                title: "Birth of Jesus",
                statement:
                  "Jesus was born in Bethlehem to Mary and Joseph; angels and wise men announced and worshipped Him.",
              },
              {
                title: "Why Jesus came",
                statement:
                  "God sent His Son to save the world; Jesus is fully God and fully man, without sin.",
              },
              {
                title: "Baptism of Jesus",
                statement:
                  "John baptised Jesus in the Jordan; the Spirit descended and the Father declared Him His beloved Son.",
              },
              {
                title: "Miracles",
                statement:
                  "Jesus healed, fed crowds, calmed storms and raised the dead, showing God's kingdom had come.",
              },
            ],
            workedExample: {
              problem:
                "Explain two reasons why Jesus came to earth, as taught in the New Testament.",
              steps: [
                "The Bible says God loved the world and sent His Son to save those who believe.",
                "Jesus came to fulfil God's promises and to show people what God is like.",
              ],
              answer:
                "To save sinners through His death and resurrection, and to reveal the Father to the world",
            },
            commonMistakes: [
              "Thinking Jesus was only a prophet — He claimed to be the Son of God and the Messiah",
              "Thinking Jesus' miracles were just magic tricks — they were signs of God's kingdom coming",
              "Thinking the wise men visited Jesus the baby — they visited the young child, possibly months or up to two years later",
            ],
            realLifeLink:
              "Kenyan Christians celebrate Christmas on 25 December with carols and plays about Jesus' birth. Many churches also hold 'Jumamosi' retreats and vigils at Christmas, remembering that God came near to us in Bethlehem.",
            diagrams: [gospelOrderFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Incarnation",
              statement:
                "God becoming human in the person of Jesus Christ — fully God and fully man.",
            },
            {
              kind: "principle",
              title: "Repentance",
              statement:
                "Turning away from sin and turning towards God — the first call of both John the Baptist and Jesus.",
            },
            {
              kind: "principle",
              title: "Signs and wonders",
              statement:
                "Miracles are not ends in themselves; they point to Jesus as the Son of God and the coming kingdom.",
            },
          ],
          questions: [
            q1(
              "cre6c-jesus-life-01",
              "foundation",
              "In which town was Jesus born?",
              mcq(["Nazareth", "Bethlehem", "Capernaum", "Jerusalem"], 1),
              "Bethlehem",
              [
                "Jesus was born in Bethlehem, fulfilling the prophecy of Micah 5:2.",
                "Recall where Jesus was born.",
              ],
            ),
            q1(
              "cre6c-jesus-life-02",
              "foundation",
              "Who announced the birth of Jesus to the shepherds?",
              mcq(
                [
                  "The wise men",
                  "An angel of the Lord",
                  "John the Baptist",
                  "The prophet Elijah",
                ],
                1,
              ),
              "An angel of the Lord",
              [
                "Angels appeared to shepherds in the fields and announced 'good news of great joy'.",
                "Recall who first heard the announcement.",
              ],
            ),
            q1(
              "cre6c-jesus-life-03",
              "foundation",
              "Who were the first people to worship the baby Jesus according to the Gospels?",
              mcq(
                [
                  "The shepherds and the wise men",
                  "The priests in the temple",
                  "The Roman soldiers",
                  "The disciples",
                ],
                0,
              ),
              "The shepherds and the wise men",
              [
                "Shepherds came immediately; wise men followed the star later to worship Him.",
                "Recall the first worshippers of Jesus.",
              ],
            ),
            q1(
              "cre6c-jesus-life-04",
              "foundation",
              "What gifts did the wise men bring to Jesus?",
              mcq(
                [
                  "Gold, frankincense and myrrh",
                  "Silver, spices and honey",
                  "Incense, figs and bread",
                  "Coins, oil and dates",
                ],
                0,
              ),
              "Gold, frankincense and myrrh",
              [
                "The wise men offered gold, frankincense and myrrh — gifts fit for a king.",
                "Recall the gifts of the wise men.",
              ],
            ),
            bq({
              key: "cre6c-jesus-life-05",
              difficulty: "foundation",
              prompt: "Why did God send Jesus into the world?",
              answer: text([
                "to save the world / to save sinners; because god loved the world; to reveal god to people; jesus is the messiah promised in the old testament",
                "to save people from sin and to show them what god is like",
              ]),
              finalAnswer:
                "God sent Jesus to save the world from sin and to reveal what God is like",
              steps: [
                [
                  "God loved the world and sent His Son to save those who believe.",
                  "Main reason from John 3:16.",
                  "B1",
                ],
                [
                  "Jesus is the promised Messiah who reveals the Father and forgives sins.",
                  "Second reason.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-jesus-life-06",
              "foundation",
              "Who baptised Jesus in the River Jordan?",
              mcq(
                ["Peter", "John the Baptist", "The Apostle Paul", "Nicodemus"],
                1,
              ),
              "John the Baptist",
              [
                "John the Baptist baptised Jesus; he had been preparing the way for the Messiah.",
                "Recall who baptised Jesus.",
              ],
            ),
            q1(
              "cre6c-jesus-life-07",
              "foundation",
              "What happened when Jesus was baptised?",
              mcq(
                [
                  "The Holy Spirit descended like a dove and the Father called Him His beloved Son",
                  "Angels carried Him to heaven immediately",
                  "The Temple doors opened by themselves",
                  "John refused to baptise Him",
                ],
                0,
              ),
              "The Holy Spirit descended like a dove and the Father called Him His beloved Son",
              [
                "The Spirit descended like a dove and the voice of the Father affirmed Jesus.",
                "Recall the events at Jesus' baptism.",
              ],
            ),
            q1(
              "cre6c-jesus-life-08",
              "standard",
              "Why did Jesus spend forty days in the wilderness after His baptism?",
              mcq(
                [
                  "To hide from Herod's soldiers",
                  "To fast and pray and be tested by the devil, proving His obedience to God",
                  "To learn carpentry from Joseph",
                  "To visit His cousins in Galilee",
                ],
                1,
              ),
              "To fast and pray and be tested by the devil, proving His obedience to God",
              [
                "Jesus was led by the Spirit into the wilderness and tempted by Satan; He resisted every temptation.",
                "Recall the purpose of the wilderness time.",
              ],
            ),
            bq({
              key: "cre6c-jesus-life-09",
              difficulty: "standard",
              prompt:
                "Name two miracles performed by Jesus and explain what each one showed about Him.",
              answer: text([
                "healed the sick / gave sight to the blind / fed the five thousand / calmed the storm / raised lazarus; each showed that god's power was present in jesus and that the kingdom of god had come near",
                "any two miracles with the point that they revealed jesus' divine power and the coming of god's kingdom",
              ]),
              finalAnswer:
                "Any two miracles — e.g. healing the sick and feeding the five thousand — showing that God's power and kingdom were present in Jesus",
              steps: [
                [
                  "Name two miracles: healing, feeding the crowd, calming the storm, raising the dead.",
                  "Examples.",
                  "A1",
                ],
                [
                  "Miracles showed God's power working through Jesus and that His kingdom had come near.",
                  "Meaning of the miracles.",
                  "M1",
                ],
              ],
              notes: [
                "Award one mark for two correct miracle examples and one mark for the correct meaning.",
              ],
            }),
            q1(
              "cre6c-jesus-life-10",
              "standard",
              "What was the main message Jesus preached when He began His public ministry?",
              mcq(
                [
                  "Build bigger synagogues and observe more festivals",
                  "Repent, for the kingdom of God is near, and believe the good news",
                  "Pay more taxes to Caesar",
                  "Fight the Roman army to free Israel",
                ],
                1,
              ),
              "Repent, for the kingdom of God is near, and believe the good news",
              [
                "Mark 1:15 records Jesus' first preaching: 'The time has come, the kingdom of God has come near. Repent and believe the good news.'",
                "Recall Jesus' main message.",
              ],
            ),
            q1(
              "cre6c-jesus-life-11",
              "standard",
              "Read the passage. What does this miracle teach us about Jesus?",
              mcq(
                [
                  "That Jesus was afraid of storms",
                  "That Jesus has power over nature and cares deeply for His followers",
                  "That boats are unsafe in Galilee",
                  "That the disciples could not fish",
                ],
                1,
              ),
              "That Jesus has power over nature and cares deeply for His followers",
              [
                "When the storm threatened the boat, Jesus calmed the wind and waves with a word, showing divine power and care for His disciples.",
                "Interpret the calming of the storm.",
              ],
              passage(
                "prose",
                [
                  "One day Jesus and His disciples crossed the Sea of Galilee in a boat. A great windstorm arose and the waves filled the boat, but Jesus was asleep. The disciples woke Him in fear. Jesus stood up, rebuked the wind and said to the waves, 'Quiet! Be still!' And the wind died down and it became completely calm.",
                ],
                { title: "Jesus calms the storm" },
              ),
            ),
            q1(
              "cre6c-jesus-life-12",
              "standard",
              "Why did Jesus often teach using parables?",
              mcq(
                [
                  "Because He could not speak clearly",
                  "To reveal truth to those who were seeking God and to challenge the proud",
                  "To confuse His enemies",
                  "Because parables were shorter than speeches",
                ],
                1,
              ),
              "To reveal truth to those who were seeking God and to challenge the proud",
              [
                "Parables used everyday stories to make deep truths about God's kingdom understandable — and to test the hearers' hearts.",
                "Recall the purpose of parables.",
              ],
            ),
            bq({
              key: "cre6c-jesus-life-13",
              difficulty: "standard",
              prompt:
                "Describe two ways in which Jesus showed that He was both fully God and fully man.",
              answer: text([
                "fully man: he was born of mary, grew tired, wept, ate and slept / tempted like us yet without sin; fully god: he forgave sins, performed miracles, claimed to be the son of god and was worshipped",
                "he experienced human life like us yet showed divine power and authority",
              ]),
              finalAnswer:
                "He lived a real human life yet exercised divine power — fully man and fully God",
              steps: [
                [
                  "Fully man: born of Mary, grew hungry, tired and wept like ordinary people.",
                  "Human side.",
                  "B1",
                ],
                [
                  "Fully God: forgave sins, healed, calmed storms and claimed to be the Son of God.",
                  "Divine side.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-jesus-life-14",
              "standard",
              "Which of the following groups did Jesus especially reach out to during His ministry?",
              mcq(
                [
                  "Wealthy merchants and Roman officials",
                  "Sinners, tax collectors, the sick and those rejected by society",
                  "Only the priests and teachers of the law",
                  "Kings and army commanders",
                ],
                1,
              ),
              "Sinners, tax collectors, the sick and those rejected by society",
              [
                "Jesus ate with sinners, healed the sick and welcomed children — showing God's love for the outcast.",
                "Recall who Jesus reached out to.",
              ],
            ),
            q1(
              "cre6c-jesus-life-15",
              "advanced",
              "Study the table. Which book of the Gospels is described by the completed row?",
              mcq(["Matthew", "Mark", "Luke", "John"], 3),
              "John",
              [
                "John's Gospel focuses on Jesus' 'I am' sayings and signs, presenting Him as the divine Son of God.",
                "Match the description to the Gospel.",
              ],
              table(
                ["Book", "Who it follows", "Special focus"],
                [
                  [
                    "Matthew",
                    "Jesus as the promised Messiah",
                    "Fulfilment of Old Testament promises",
                  ],
                  [
                    "Mark",
                    "Jesus' actions and miracles",
                    "A fast-moving account of ministry",
                  ],
                  [
                    "Luke",
                    "Jesus' compassion and prayer",
                    "Care for the poor and outcasts",
                  ],
                  [
                    "?",
                    "Jesus as the Son of God",
                    "Seven 'I am' sayings and signs",
                  ],
                ],
                "The four Gospels tell Jesus' story from different angles",
              ),
            ),
            q1(
              "cre6c-jesus-life-16",
              "advanced",
              "How did Jesus' birth fulfil Old Testament prophecy?",
              mcq(
                [
                  "It proved that prophecy was only guesswork",
                  "Micah prophesied the Messiah would be born in Bethlehem, and Jesus was born there",
                  "Isaiah prophesied Jesus would rule Rome",
                  "It showed the prophets were wrong about everything",
                ],
                1,
              ),
              "Micah prophesied the Messiah would be born in Bethlehem, and Jesus was born there",
              [
                "Micah 5:2 said Bethlehem would be the birthplace of the ruler of Israel; Jesus' birth there fulfilled it.",
                "Recall the Bethlehem prophecy.",
              ],
            ),
            bq({
              key: "cre6c-jesus-life-17",
              difficulty: "advanced",
              prompt:
                "Explain the difference between the 'kingdom of God' as Jesus taught it and what many people expected the Messiah to be.",
              answer: text([
                "many expected a political/military messiah who would overthrow rome; jesus taught that god's kingdom is spiritual — repentance, faith, love and service, already breaking into the world through his ministry",
                "people expected a war-leader; jesus brought a spiritual kingdom of repentance, mercy and love",
              ]),
              finalAnswer:
                "The people expected a political liberator, but Jesus taught a spiritual kingdom entered through repentance and lived through love and service",
              steps: [
                [
                  "Many expected a Messiah who would free Israel from Rome by force.",
                  "Popular expectation.",
                  "M1",
                ],
                [
                  "Jesus' kingdom is spiritual: repentance, faith, mercy and loving service, already near and growing.",
                  "Jesus' teaching.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6c-jesus-life-18",
              "advanced",
              "Why is the baptism of Jesus significant for Christians today?",
              mcq(
                [
                  "It shows that only prophets should be baptised",
                  "It identifies Jesus as God's Son, inaugurates His ministry, and shows the pattern of water baptism for believers",
                  "It proves John the Baptist was greater than Jesus",
                  "It means Christians need no baptism",
                ],
                1,
              ),
              "It identifies Jesus as God's Son, inaugurates His ministry, and shows the pattern of water baptism for believers",
              [
                "The Father, Son and Spirit were all present at the baptism — a pattern Christians follow in baptism today.",
                "Evaluate the significance of Jesus' baptism.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "the-four-gospels",
          title: "The Four Gospels",
          summary:
            "Compare the four Gospel accounts and explain what they reveal about Jesus and the Christian faith.",
          lesson: {
            objectives: [
              "Name the four Gospels and their traditional authors",
              "Describe the shared core and distinctive emphases of each Gospel",
              "Explain why the Gospels are trustworthy and relevant today",
            ],
            explanation: [
              "The four Gospels — Matthew, Mark, Luke and John — tell the story of Jesus' life, death and resurrection from different angles. Matthew presents Jesus as the promised Messiah, Mark as the powerful Son of God, Luke as the compassionate Saviour who cares for the poor, and John as the divine Word made flesh.",
              "Matthew, Mark and Luke are called the Synoptic Gospels because they share similar material and can be 'seen together'. John's Gospel is different: it focuses on Jesus' 'I am' sayings, signs and extended teachings to show His divinity.",
              "The Gospels were written by eyewitnesses or their close associates, so they are reliable testimony about Jesus. They are not just history; they invite readers to meet Jesus, believe in Him and follow Him today.",
            ],
            keyFacts: [
              {
                title: "Synoptic Gospels",
                statement:
                  "Matthew, Mark and Luke share similar material and can be studied 'syn-optically'.",
              },
              {
                title: "John's emphasis",
                statement:
                  "John highlights Jesus' deity through 'I am' sayings, signs and long discourses.",
              },
            ],
            workedExample: {
              problem:
                "Why is the Gospel of John different from Matthew, Mark and Luke?",
              steps: [
                "Matthew, Mark and Luke share similar stories and can be compared directly — they are the Synoptic Gospels.",
                "John emphasises different material: 'I am' sayings, signs and extended teachings about Jesus' divine identity.",
                "So John complements the Synoptics rather than repeating them.",
              ],
              answer:
                "John focuses on Jesus' deity and 'I am' sayings, while the Synoptics share similar narrative material.",
            },
            commonMistakes: [
              "Thinking the Gospels contradict each other — differences are complementary perspectives",
              "Believing only the Synoptic Gospels are inspired",
              "Reading the Gospels as mere stories rather than testimony to Jesus",
            ],
            realLifeLink:
              "The Gospels call every reader to respond to Jesus with faith, repentance and obedience.",
          },
          principles: [
            {
              kind: "definition",
              title: "Gospel",
              statement:
                "The Gospels are the first four books of the New Testament, telling the good news of Jesus Christ.",
            },
            {
              kind: "convention",
              title: "Synoptic Gospels",
              statement:
                "Matthew, Mark and Luke are called Synoptic because they share similar material and can be viewed together.",
            },
          ],
          questions: [
            q1(
              "cre6c-gospels-10",
              "standard",
              "Which event is common to ALL four Gospels?",
              mcq(
                [
                  "Jesus' birth in Bethlehem",
                  "Jesus' baptism by John",
                  "Jesus' death and resurrection",
                  "Jesus' temptation in the wilderness",
                ],
                2,
              ),
              "Jesus' death and resurrection",
              [
                "All four Gospels record the Passion — arrest, trial, crucifixion — and the resurrection, though details vary.",
                "Recall the shared core of the Gospels.",
              ],
            ),
            q1(
              "cre6c-gospels-11",
              "standard",
              "Who was traditionally believed to have written the Gospel of Luke, and what was his profession?",
              mcq(
                [
                  "Peter — a fisherman",
                  "Luke — a doctor",
                  "James — a carpenter",
                  "Judas — a tax collector",
                ],
                1,
              ),
              "Luke — a doctor",
              [
                "Luke was a physician (Colossians 4:14) and a careful investigator of eyewitness accounts.",
                "Recall Luke's identity.",
              ],
            ),
            q1(
              "cre6c-gospels-12",
              "standard",
              "What is the special style of John's Gospel compared to the other three (synoptic) Gospels?",
              mcq(
                [
                  "It is written in rhyming poetry",
                  "It is more reflective and theological, focusing on Jesus' divine identity and 'I am' sayings",
                  "It contains only parables",
                  "It was written before Jesus was born",
                ],
                1,
              ),
              "It is more reflective and theological, focusing on Jesus' divine identity and 'I am' sayings",
              [
                "John's Gospel is deeply theological, presenting Jesus as the eternal Word and recording extended teachings.",
                "Compare John's style to the synoptics.",
              ],
            ),
            bq({
              key: "cre6c-gospels-13",
              difficulty: "standard",
              prompt:
                "Match each Gospel to its emphasis: (a) Matthew, (b) Mark, (c) Luke, (d) John.",
              answer: text([
                "matthew - promised messiah/prophecy fulfilled; mark - servant and miracles; luke - compassion for the outcast; john - divine son of god with 'i am' sayings",
              ]),
              finalAnswer:
                "Matthew — Messiah and prophecy; Mark — servant and miracles; Luke — compassion; John — divine Son",
              steps: [
                [
                  "Matthew: Jesus as the promised Messiah fulfilling prophecy.",
                  "First match.",
                  "B1",
                ],
                [
                  "Mark: servant-hearted actions; Luke: compassion for outcasts; John: divine Son with 'I am' sayings.",
                  "Remaining matches.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-gospels-14",
              "standard",
              "Why do differences in details between the Gospels not mean the Gospels contradict each other?",
              mcq(
                [
                  "Because the Gospels were written by the same author",
                  "Because each author had a different purpose, audience and selected events to highlight that truth",
                  "Because no one read them carefully",
                  "Because the events never happened",
                ],
                1,
              ),
              "Because each author had a different purpose, audience and selected events to highlight that truth",
              [
                "Like witnesses describing one event differently, each Gospel selects and emphasises what best shows its portrait of Jesus.",
                "Evaluate apparent differences.",
              ],
            ),
            q1(
              "cre6c-gospels-15",
              "advanced",
              "Which statement best describes the 'synoptic Gospels'?",
              mcq(
                [
                  "Only the Gospels written by apostles",
                  "Matthew, Mark and Luke — the three Gospels that share similar material and can be 'seen together'",
                  "The Gospels that record only miracles",
                  "The shortest Gospels of the Bible",
                ],
                1,
              ),
              "Matthew, Mark and Luke — the three Gospels that share similar material and can be 'seen together'",
              [
                "'Synoptic' means 'seen together'; Matthew, Mark and Luke share much material, unlike John's distinct Gospel.",
                "Define the synoptic Gospels.",
              ],
            ),
            q1(
              "cre6c-gospels-16",
              "advanced",
              "How should Christians use the four Gospels in their daily faith?",
              mcq(
                [
                  "Choose only the Gospel they like best and ignore the others",
                  "Read all four to know Jesus more completely and to be shaped by His teaching, death and resurrection",
                  "Use them only as history textbooks",
                  "Memorise them without understanding",
                ],
                1,
              ),
              "Read all four to know Jesus more completely and to be shaped by His teaching, death and resurrection",
              [
                "The Gospels are not just history — they invite us to meet Jesus and follow Him today.",
                "Apply the Gospels to Christian life.",
              ],
            ),
            bq({
              key: "cre6c-gospels-17",
              difficulty: "advanced",
              prompt:
                "A student says, 'Matthew, Mark and Luke tell the same story, so John must be wrong.' Evaluate this claim.",
              answer: text([
                "the claim is wrong; the synoptic gospels share material but john's gospel has a different purpose — to show jesus' divinity through 'i am' sayings, signs and extended teachings; all four are inspired scripture and complement each other",
                "john is not wrong; his gospel has a different purpose and reveals jesus as the divine son of god",
              ]),
              finalAnswer:
                "The claim is wrong — John's Gospel has a distinct purpose (revealing Jesus' divinity) and complements, rather than contradicts, the synoptics",
              steps: [
                [
                  "Matthew, Mark and Luke share material ('synoptic'), but John writes differently on purpose.",
                  "Fact about the Gospels.",
                  "M1",
                ],
                [
                  "John's aim is to show Jesus as the divine Son of God; all four are inspired and complementary.",
                  "Evaluation.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6c-gospels-18",
              "advanced",
              "What do the Gospels reveal most fully about Jesus that the Old Testament only hinted at?",
              mcq(
                [
                  "That God exists",
                  "That Jesus is the incarnate Son of God who forgives sins, conquers death and brings new life",
                  "That Moses was the greatest prophet",
                  "That animals should not be eaten",
                ],
                1,
              ),
              "That Jesus is the incarnate Son of God who forgives sins, conquers death and brings new life",
              [
                "The Gospels present the climax of God's story — God Himself come to save and restore.",
                "Evaluate what the Gospels reveal.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "death-resurrection-jesus",
      title: "The Death, Resurrection and Ascension of Jesus",
      description:
        "Study the Passion of Christ, the resurrection, the ascension and what they mean for believers.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "passion-and-resurrection",
          title: "The Passion and Resurrection",
          summary:
            "Explain Jesus' arrest, trial, crucifixion, burial and resurrection, and why they matter.",
          lesson: {
            objectives: [
              "Describe the events of Holy Week from Palm Sunday to Easter",
              "Explain why Jesus had to die",
              "Describe Jesus' resurrection and what it proves",
              "Explain the meaning of the resurrection for Christians",
            ],
            explanation: [
              "The Passion of Christ begins with Jesus' triumphal entry into Jerusalem on what we call Palm Sunday, when crowds welcomed Him with palm branches and shouts of 'Hosanna'. He taught in the temple, predicted His death, and shared the Last Supper with His disciples — the Passover meal at which He took bread and wine and commanded them to do this in remembrance of Him.",
              "Jesus had to die because humanity's sin required a perfect sacrifice to restore our relationship with God. He was betrayed by Judas Iscariot, arrested, tried before the religious leaders and Pilate, and crucified on a cross at Golgotha — dying the death of a criminal. On the cross, Jesus prayed for His enemies, forgave the penitent thief, and finally cried out 'It is finished!' and 'Father, into your hands I commit my spirit.' His body was placed in a tomb owned by Joseph of Arimathea.",
              "On the third day — the first Easter — some women came to the tomb and found it empty except for the folded grave clothes. An angel announced that Jesus had risen, just as He said He would. Jesus appeared alive to His disciples over forty days, eating with them, teaching them and proving He had conquered death. He then ascended into heaven, and the disciples were told by angels to wait for the Holy Spirit.",
              "The resurrection is the cornerstone of the Christian faith. It proves Jesus is who He claimed to be — the Son of God — and that His sacrifice was accepted by the Father. Because Jesus lives, Christians have forgiveness of sins, victory over death, and the promise of new life. Easter is the greatest celebration in the church calendar because it announces that death does not have the final word.",
            ],
            keyFacts: [
              {
                title: "Last Supper",
                statement:
                  "At Passover, Jesus shared bread and wine with the disciples, commanding them to remember Him.",
              },
              {
                title: "Crucifixion",
                statement:
                  "Jesus died on the cross at Golgotha for the sins of the world, forgiving even His enemies.",
              },
              {
                title: "Resurrection",
                statement:
                  "On the third day the tomb was empty; Jesus appeared alive to His disciples, proving He conquered death.",
              },
              {
                title: "Ascension",
                statement:
                  "After forty days Jesus ascended to heaven; the disciples were told to wait for the Holy Spirit.",
              },
            ],
            workedExample: {
              problem:
                "Why did Jesus have to die, according to Christian teaching?",
              steps: [
                "Sin separates humanity from God and requires a perfect sacrifice.",
                "Jesus, being sinless, offered Himself to pay for sin and restore relationship with God.",
              ],
              answer:
                "Jesus died as the perfect sacrifice for sin, so that believers could be forgiven and reconciled to God",
            },
            commonMistakes: [
              "Thinking Jesus died only because the Jews rejected Him — His death was God's plan to save the world",
              "Thinking the resurrection was just a symbol — the Gospels record real appearances of the risen Jesus",
              "Thinking Easter is only about eggs and new clothes — it celebrates Jesus' victory over death",
            ],
            realLifeLink:
              "Kenyan Christians celebrate Easter with church vigils on 'Jumamosi Kuu' (Holy Saturday), sunrise services on Easter Sunday, and special meals. Many families attend 'Services ya Pasaka' where the resurrection is proclaimed.",
            diagrams: [gospelOrderFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Atonement",
              statement:
                "Jesus' death on the cross paid the price for sin, making atonement (reconciliation) between God and humanity possible.",
            },
            {
              kind: "principle",
              title: "Resurrection as proof",
              statement:
                "The resurrection proves Jesus' divinity, validates His teaching, and guarantees believers' own resurrection.",
            },
          ],
          questions: [
            q1(
              "cre6c-passion-01",
              "foundation",
              "On which day did Jesus enter Jerusalem to cheering crowds waving palm branches?",
              mcq(
                ["Easter Sunday", "Palm Sunday", "Christmas Day", "Pentecost"],
                1,
              ),
              "Palm Sunday",
              [
                "The triumphal entry into Jerusalem is remembered on Palm Sunday, a week before Easter.",
                "Recall the day of Jesus' entry.",
              ],
            ),
            q1(
              "cre6c-passion-02",
              "foundation",
              "What did Jesus do at the Last Supper with His disciples?",
              mcq(
                [
                  "He predicted His resurrection",
                  "He took bread and wine and told them to do this in remembrance of Him",
                  "He washed the disciples' feet and then left",
                  "He appointed Peter as Pope",
                ],
                1,
              ),
              "He took bread and wine and told them to do this in remembrance of Him",
              [
                "At the Last Supper Jesus instituted what we now call Holy Communion or the Lord's Supper.",
                "Recall what happened at the Last Supper.",
              ],
            ),
            q1(
              "cre6c-passion-03",
              "foundation",
              "Who betrayed Jesus to the religious leaders for thirty pieces of silver?",
              mcq(["Peter", "Judas Iscariot", "Thomas", "Barabbas"], 1),
              "Judas Iscariot",
              [
                "Judas, one of the twelve disciples, betrayed Jesus with a kiss for silver.",
                "Recall who betrayed Jesus.",
              ],
            ),
            q1(
              "cre6c-passion-04",
              "foundation",
              "Where was Jesus crucified?",
              mcq(
                [
                  "Bethlehem",
                  "Golgotha",
                  "Mount Sinai",
                  "The Garden of Gethsemane",
                ],
                1,
              ),
              "Golgotha",
              [
                "Golgotha (meaning 'place of the skull') was the hill outside Jerusalem where Jesus was crucified.",
                "Recall the place of crucifixion.",
              ],
            ),
            bq({
              key: "cre6c-passion-05",
              difficulty: "foundation",
              prompt: "Explain why Jesus had to die on the cross.",
              answer: text([
                "to save the world / to pay for sin; because sin separates humans from god and required a perfect sacrifice; jesus was sinless so he could be that sacrifice; through his death believers are forgiven",
                "jesus died to pay for our sins and restore our relationship with god",
              ]),
              finalAnswer:
                "Jesus died on the cross as the perfect sacrifice for sin, so that believers could be forgiven and reconciled to God",
              steps: [
                [
                  "Sin separates humanity from God and requires a perfect sacrifice.",
                  "Reason for the sacrifice.",
                  "B1",
                ],
                [
                  "Jesus, being without sin, offered Himself to pay for sin and restore relationship.",
                  "Why Jesus specifically.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-passion-06",
              "foundation",
              "On what day did Jesus rise from the dead?",
              mcq(
                [
                  "The first day of the week",
                  "The seventh day",
                  "The fortieth day",
                  "The same day He died",
                ],
                0,
              ),
              "The first day of the week",
              [
                "Jesus rose on the third day after His death — the first Easter Sunday.",
                "Recall the day of resurrection.",
              ],
            ),
            q1(
              "cre6c-passion-07",
              "foundation",
              "What did the women find when they went to Jesus' tomb on the morning of the first Easter?",
              mcq(
                [
                  "The tomb was empty and an angel announced that Jesus had risen",
                  "Jesus was still in the tomb",
                  "The tomb had been robbed of all its contents",
                  "Only the grave clothes remained and no message",
                ],
                0,
              ),
              "The tomb was empty and an angel announced that Jesus had risen",
              [
                "The women found the stone rolled away and an angel announcing 'He is not here; He has risen.'",
                "Recall the discovery at the tomb.",
              ],
            ),
            q1(
              "cre6c-passion-08",
              "standard",
              "What is 'Golgotha' and what does its name mean?",
              mcq(
                [
                  "The garden where Jesus prayed — meaning 'place of prayer'",
                  "The hill where Jesus was crucified — meaning 'place of the skull'",
                  "The temple mount — meaning 'mountain of God'",
                  "The tomb of Joseph — meaning 'garden tomb'",
                ],
                1,
              ),
              "The hill where Jesus was crucified — meaning 'place of the skull'",
              [
                "Golgotha means 'place of the skull', the crucifixion site outside Jerusalem.",
                "Recall the meaning of Golgotha.",
              ],
            ),
            q1(
              "cre6c-passion-09",
              "standard",
              "What did Jesus cry out on the cross just before He died?",
              mcq(
                [
                  "'Father, save me!'",
                  "'It is finished!' and 'Into your hands I commit my spirit'",
                  "'Why have You forsaken me?'",
                  "'I am the resurrection and the life'",
                ],
                1,
              ),
              "'It is finished!' and 'Into your hands I commit my spirit'",
              [
                "Jesus' final words included 'It is finished' (His work of salvation complete) and committing His spirit to the Father.",
                "Recall Jesus' last words.",
              ],
            ),
            bq({
              key: "cre6c-passion-10",
              difficulty: "standard",
              prompt:
                "Describe two ways in which the resurrection changes things for Christians.",
              answer: text([
                "forgiveness of sins / victory over sin's power; certainty that jesus is god's son and that death is defeated; promise of new life / believers will rise like jesus; hope in the face of death",
                "the resurrection proves jesus is lord and gives believers forgiveness and the hope of new life",
              ]),
              finalAnswer:
                "The resurrection proves Jesus is Lord, forgives sin, defeats death and guarantees believers' new life",
              steps: [
                [
                  "It proves Jesus is the Son of God and that His sacrifice was accepted.",
                  "First meaning.",
                  "B1",
                ],
                [
                  "It defeats death and guarantees believers' resurrection and new life.",
                  "Second meaning.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-passion-11",
              "standard",
              "How long did the risen Jesus appear to His disciples before ascending to heaven?",
              mcq(["Three days", "Forty days", "Fifty days", "One year"], 1),
              "Forty days",
              [
                "The risen Jesus appeared to His disciples over a period of forty days before ascending (Acts 1:3).",
                "Recall the length of appearances.",
              ],
            ),
            q1(
              "cre6c-passion-12",
              "standard",
              "What did the angels tell the disciples after Jesus ascended?",
              mcq(
                [
                  "To build a new temple",
                  "That Jesus would return the same way and they should wait for the Holy Spirit",
                  "To forget about Jesus",
                  "To start a new religion",
                ],
                1,
              ),
              "That Jesus would return the same way and they should wait for the Holy Spirit",
              [
                "Acts 1 records the angels promising Jesus' return and instructing the disciples to wait for the Spirit at Pentecost.",
                "Recall the angels' message.",
              ],
            ),
            q1(
              "cre6c-passion-13",
              "standard",
              "Read the passage. What does this show about the importance of the resurrection?",
              mcq(
                [
                  "It shows that miracles are impossible",
                  "It shows that without the resurrection, Christian faith is empty — the resurrection is the foundation of the gospel",
                  "It shows that Paul doubted Jesus",
                  "It shows that the disciples made it all up",
                ],
                1,
              ),
              "It shows that without the resurrection, Christian faith is empty — the resurrection is the foundation of the gospel",
              [
                "Paul says if Christ has not been raised, faith is futile; the resurrection is essential to the Christian message.",
                "Interpret 1 Corinthians 15.",
              ],
              passage(
                "prose",
                [
                  "If Christ has not been raised, our preaching is useless and so is your faith. And if Christ has not been raised, your faith is futile; you are still in your sins. But Christ has indeed been raised from the dead, the firstfruits of those who have fallen asleep.",
                  "For since death came through a man, the resurrection of the dead comes also through a man. For as in Adam all die, so in Christ all will be made alive.",
                ],
                { title: "The importance of the resurrection" },
              ),
            ),
            bq({
              key: "cre6c-passion-14",
              difficulty: "standard",
              prompt:
                "Outline the main events of Holy Week in order, from Jesus' entry into Jerusalem to His ascension.",
              answer: text([
                "palm sunday entry; last supper and arrest in garden of gethsemane; trial and crucifixion on good friday; resurrection on easter sunday; appearances and ascension forty days later",
                "entry, last supper, arrest, trial, crucifixion, resurrection, appearances, ascension",
              ]),
              finalAnswer:
                "Palm Sunday entry → Last Supper → arrest and trial → crucifixion → resurrection → appearances → ascension",
              steps: [
                [
                  "Entry into Jerusalem (Palm Sunday), Last Supper, arrest and trial.",
                  "First events.",
                  "B1",
                ],
                [
                  "Crucifixion (Good Friday), resurrection (Easter), appearances, ascension.",
                  "Final events.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-passion-15",
              "standard",
              "Why is Easter called the most important celebration in the Christian calendar?",
              mcq(
                [
                  "Because it is the only time churches serve special food",
                  "Because it celebrates Jesus' resurrection — the victory over sin and death that is the foundation of the Christian faith",
                  "Because it is a public holiday in Kenya",
                  "Because it is when people exchange new clothes",
                ],
                1,
              ),
              "Because it celebrates Jesus' resurrection — the victory over sin and death that is the foundation of the Christian faith",
              [
                "Christmas celebrates the incarnation, but Easter celebrates the resurrection — the climax of God's saving work.",
                "Evaluate Easter's importance.",
              ],
            ),
            q1(
              "cre6c-passion-16",
              "advanced",
              "Explain the connection between Jesus' death and the forgiveness of sins.",
              mcq(
                [
                  "Jesus died to show that suffering is meaningless",
                  "Jesus' death was the perfect sacrifice that paid the penalty for sin, so that those who believe are forgiven and reconciled to God",
                  "Jesus died to prove He was weak",
                  "Jesus died only for the sins of the disciples",
                ],
                1,
              ),
              "Jesus' death was the perfect sacrifice that paid the penalty for sin, so that those who believe are forgiven and reconciled to God",
              [
                "The cross is the centre of atonement: Jesus bore the penalty for sin so believers could be forgiven.",
                "Explain the atonement.",
              ],
            ),
            q1(
              "cre6c-passion-17",
              "advanced",
              "What evidence from the Gospels supports the claim that Jesus really rose bodily from the dead?",
              mcq(
                [
                  "The disciples had visions of Him",
                  "He appeared alive to many witnesses over forty days, ate with them and invited them to touch Him",
                  "The tomb was simply lost",
                  "Only Mary Magdalene saw Him",
                ],
                1,
              ),
              "He appeared alive to many witnesses over forty days, ate with them and invited them to touch Him",
              [
                "Multiple appearances, eating, teaching and touching provide strong evidence of a real bodily resurrection.",
                "Evaluate the evidence for resurrection.",
              ],
            ),
            bq({
              key: "cre6c-passion-18",
              difficulty: "advanced",
              prompt:
                "A classmate says, 'Jesus' death was a tragedy but not necessary — He could have just taught people to be good.' Respond to this view using Christian teaching.",
              answer: text([
                "the view misses the point; jesus' death was necessary because sin required a perfect sacrifice; his resurrection proves the sacrifice was accepted; good teaching alone cannot remove sin's penalty or defeat death",
                "jesus had to die to pay for sin and rise to defeat death; teaching alone cannot accomplish salvation",
              ]),
              finalAnswer:
                "Jesus' death was necessary as the perfect sacrifice for sin — teaching alone could not remove sin's penalty or defeat death",
              steps: [
                [
                  "Sin separates humanity from God and carries a penalty that human effort cannot pay.",
                  "Why a sacrifice was needed.",
                  "M1",
                ],
                [
                  "Jesus' death and resurrection alone accomplish salvation; good teaching cannot replace the cross.",
                  "Response to the claim.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6c-passion-19",
              "advanced",
              "How does the resurrection give Christians hope in the face of death?",
              mcq(
                [
                  "It proves death does not exist",
                  "It shows that Jesus conquered death and promises that believers will also rise to new life",
                  "It means Christians never get sick",
                  "It removes the need for faith",
                ],
                1,
              ),
              "It shows that Jesus conquered death and promises that believers will also rise to new life",
              [
                "The resurrection is the guarantee that death is not the end — believers share in Christ's victory.",
                "Explain resurrection hope.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "old-testament-prophets",
          title: "The Prophets of the Old Testament",
          summary:
            "Learn about Elijah, Elisha, Isaiah and Jonah and how the prophets spoke God's message.",
          lesson: {
            objectives: [
              "Explain what a prophet is",
              "Describe the ministry of Elijah and Elisha",
              "Explain Isaiah's prophecy about the Messiah",
              "Tell the story of Jonah and its lesson",
            ],
            explanation: [
              "A prophet was a person called by God to speak His message to the people. Prophets often warned Israel when they turned away from God to worship idols, called them to repentance, and sometimes predicted future events. Prophets were not always popular — many were rejected, imprisoned or even killed because their messages challenged the powerful.",
              "Elijah was a great prophet who challenged King Ahab and Queen Jezebel when they led Israel into Baal worship. He prayed and God sent fire from heaven, and later God sent drought and then rain through Elijah's prayer. When Elijah was taken up to heaven in a whirlwind, his servant Elisha received a double portion of his spirit and continued his miracles — healing Naaman of leprosy and raising the dead.",
              "Isaiah was a prophet who ministered during a time of great crisis for Judah. He is famous for his prophecies about the coming Messiah — the suffering servant who would be pierced for our transgressions and bear the sins of many. Isaiah's words are quoted many times in the New Testament to show how Jesus fulfilled them, including 'the virgin will conceive and bear a son' and 'by His wounds we are healed.'",
              "Jonah was called to preach against the wicked city of Nineveh, but he ran away in the opposite direction and was swallowed by a great fish. Inside the fish, Jonah repented and prayed, and God commanded the fish to spit him out. Jonah then preached in Nineveh, the people repented, and God spared the city — teaching that God's mercy extends even to enemies and that He desires all people to repent.",
            ],
            keyFacts: [
              {
                title: "Prophet",
                statement:
                  "A person called by God to speak His message — often warning of judgment and calling to repentance.",
              },
              {
                title: "Elijah and Elisha",
                statement:
                  "Elijah confronted Baal worship and was taken to heaven; Elisha continued his miracles.",
              },
              {
                title: "Isaiah",
                statement:
                  "Prophesied the coming Messiah — the suffering servant who would bear our sins.",
              },
              {
                title: "Jonah",
                statement:
                  "Ran from God's call, was swallowed by a fish, repented, and saw Nineveh spared through repentance.",
              },
            ],
            workedExample: {
              problem:
                "What lesson does the story of Jonah teach about God's character?",
              steps: [
                "God commands Jonah to warn Nineveh, but Jonah runs away.",
                "God shows mercy by sparing Nineveh when the people repent — showing His compassion extends to all.",
              ],
              answer:
                "God is merciful and desires all people — even enemies — to repent and be saved",
            },
            commonMistakes: [
              "Thinking prophets only predicted the future — they mainly called people back to God",
              "Thinking Jonah was swallowed because he was evil — he ran from God's call, and the fish was part of God's discipline and mercy",
              "Thinking the Messiah prophecies were only about a distant future — Christians believe Jesus fulfilled them",
            ],
            realLifeLink:
              "Kenyan Christians often read prophetic books during Lent and Advent. Many churches display banners with Isaiah 9:6 ('For to us a child is born') during Christmas, connecting the prophets to Jesus.",
            diagrams: [prophetsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Prophet",
              statement:
                "A person specially called by God to speak His word to the people, often warning of judgment and calling to repentance.",
            },
            {
              kind: "principle",
              title: "Prophetic warning",
              statement:
                "Prophets warned Israel that turning from God to idols would bring judgment — a call still relevant to all people.",
            },
            {
              kind: "principle",
              title: "Messianic prophecy",
              statement:
                "God spoke through prophets centuries before Jesus, preparing the way for the Messiah.",
            },
          ],
          questions: [
            q1(
              "cre6c-prophets-01",
              "foundation",
              "What is a prophet?",
              mcq(
                [
                  "A person who tells fortunes",
                  "A person called by God to speak His message to the people",
                  "A king's advisor who collects taxes",
                  "A priest who only performs sacrifices",
                ],
                1,
              ),
              "A person called by God to speak His message to the people",
              [
                "Prophets were God's messengers, often warning the people to turn back to Him.",
                "Define prophet.",
              ],
            ),
            q1(
              "cre6c-prophets-02",
              "foundation",
              "Which prophet famously confronted King Ahab and called down fire from heaven?",
              mcq(["Jonah", "Elijah", "Isaiah", "Elisha"], 1),
              "Elijah",
              [
                "Elijah challenged the prophets of Baal and God sent fire from heaven to consume his sacrifice.",
                "Recall Elijah's famous miracle.",
              ],
            ),
            q1(
              "cre6c-prophets-03",
              "foundation",
              "Which prophet was swallowed by a great fish after running away from God's command?",
              mcq(["Elijah", "Isaiah", "Jonah", "Elisha"], 2),
              "Jonah",
              [
                "Jonah ran from God's call to preach to Nineveh and was swallowed by a great fish.",
                "Recall Jonah's story.",
              ],
            ),
            q1(
              "cre6c-prophets-04",
              "foundation",
              "Which prophet prophesied about the coming Messiah — the suffering servant?",
              mcq(["Elijah", "Isaiah", "Jonah", "Jeremiah"], 1),
              "Isaiah",
              [
                "Isaiah's prophecies about the suffering servant are fulfilled in Jesus Christ.",
                "Recall Isaiah's messianic prophecy.",
              ],
            ),
            bq({
              key: "cre6c-prophets-05",
              difficulty: "foundation",
              prompt: "What was the main job of the Old Testament prophets?",
              answer: text([
                "to speak god's message to the people; to warn them when they turned away from god; to call them to repentance; sometimes to predict future events such as the coming messiah",
                "prophets spoke god's word, warned of judgment and called people to repent",
              ]),
              finalAnswer:
                "Prophets spoke God's message, warned of judgment and called people to repent",
              steps: [
                [
                  "Prophets were called by God to deliver His word to the people.",
                  "Main role.",
                  "B1",
                ],
                [
                  "They warned against sin and idolatry and called the people to repentance; some predicted the Messiah.",
                  "Specific functions.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-prophets-06",
              "standard",
              "What did Elijah do when he confronted the prophets of Baal on Mount Carmel?",
              mcq(
                [
                  "He ran away to Egypt",
                  "He offered a sacrifice and God sent fire from heaven to consume it, proving He is the true God",
                  "He built a bigger altar",
                  "He called for rain immediately",
                ],
                1,
              ),
              "He offered a sacrifice and God sent fire from heaven to consume it, proving He is the true God",
              [
                "Elijah's sacrifice was consumed by fire while the Baal prophets failed — demonstrating God's power.",
                "Recall the Mount Carmel contest.",
              ],
            ),
            q1(
              "cre6c-prophets-07",
              "standard",
              "Who was Elisha and what did he inherit from Elijah?",
              mcq(
                [
                  "Elisha was Elijah's enemy — he inherited his kingdom",
                  "Elisha was Elijah's servant who received a double portion of his spirit and continued his ministry of miracles",
                  "Elisha was a king who replaced Ahab",
                  "Elisha was a prophet who prophesied about Nineveh",
                ],
                1,
              ),
              "Elisha was Elijah's servant who received a double portion of his spirit and continued his ministry of miracles",
              [
                "Elisha succeeded Elijah and performed greater miracles, including healing Naaman and raising the dead.",
                "Recall Elisha's succession.",
              ],
            ),
            q1(
              "cre6c-prophets-08",
              "standard",
              "Why did Jonah initially refuse to go to Nineveh?",
              mcq(
                [
                  "He was afraid of the great fish",
                  "He did not want to preach mercy to a wicked enemy city — he feared they might repent and be spared",
                  "He was too busy fishing",
                  "God told him not to go",
                ],
                1,
              ),
              "He did not want to preach mercy to a wicked enemy city — he feared they might repent and be spared",
              [
                "Jonah knew God is gracious; he ran because he did not want Nineveh (Israel's enemy) to be spared.",
                "Recall Jonah's motivation.",
              ],
            ),
            bq({
              key: "cre6c-prophets-09",
              difficulty: "standard",
              prompt:
                "Explain what happened to Jonah and how he responded inside the fish.",
              answer: text([
                "jonah ran from god's call and was swallowed by a great fish; inside he repented and prayed to god; god commanded the fish to spit him out on dry land",
                "jonah was swallowed by a fish, repented and prayed, and was vomited onto dry land",
              ]),
              finalAnswer:
                "Jonah ran from God, was swallowed by a fish, repented inside it, and was delivered onto dry land",
              steps: [
                [
                  "Jonah refused to preach to Nineveh and was swallowed by a great fish.",
                  "What happened.",
                  "B1",
                ],
                [
                  "Inside the fish Jonah repented and prayed; God caused the fish to spit him out.",
                  "His response and deliverance.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-prophets-10",
              "standard",
              "What was the result of Jonah's preaching in Nineveh?",
              mcq(
                [
                  "The city was destroyed immediately",
                  "The people repented, and God spared the city",
                  "The king arrested Jonah",
                  "Nothing — the people ignored him",
                ],
                1,
              ),
              "The people repented, and God spared the city",
              [
                "From the king to the animals, Nineveh repented, and God showed mercy by not destroying it.",
                "Recall the outcome at Nineveh.",
              ],
            ),
            q1(
              "cre6c-prophets-11",
              "standard",
              "Read the passage. Which prophet's ministry does this passage most likely describe?",
              mcq(
                [
                  "Elijah — because of the fire",
                  "Isaiah — because of the prophecy about the Messiah born of a virgin",
                  "Jonah — because of the fish",
                  "Elisha — because of Naaman",
                ],
                1,
              ),
              "Isaiah — because of the prophecy about the Messiah born of a virgin",
              [
                "Isaiah 7:14 prophesies 'the virgin will conceive and bear a son, and will call Him Immanuel' — fulfilled in Jesus.",
                "Identify the prophecy's source.",
              ],
              passage(
                "prose",
                [
                  "Therefore the Lord Himself will give you a sign: The virgin will conceive and bear a son, and will call Him Immanuel. He will be eating curds and honey when He knows enough to reject the wrong and choose the right.",
                ],
                { title: "A sign of the coming Messiah" },
              ),
            ),
            bq({
              key: "cre6c-prophets-12",
              difficulty: "standard",
              prompt:
                "State two reasons why the prophets were often unpopular with the kings and people of Israel.",
              answer: text([
                "their messages condemned sin and idolatry; they challenged the powerful, including kings like ahab; they called for repentance which people resisted; some predicted judgment",
                "prophets confronted sin and idolatry, which made them unpopular with rulers and people",
              ]),
              finalAnswer:
                "Prophets condemned sin and challenged the powerful, making their messages unpopular",
              steps: [
                [
                  "They condemned idolatry and sin, which threatened the popular rulers and priests.",
                  "First reason.",
                  "B1",
                ],
                [
                  "They called for repentance and sometimes announced judgment, which people resisted.",
                  "Second reason.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-prophets-13",
              "standard",
              "How did God show mercy to Jonah after he ran away?",
              mcq(
                [
                  "God destroyed Nineveh immediately",
                  "God provided a great fish to rescue Jonah, then a vine for shade, and finally showed mercy to Nineveh when they repented",
                  "God sent a flood",
                  "God ignored Jonah completely",
                ],
                1,
              ),
              "God provided a great fish to rescue Jonah, then a vine for shade, and finally showed mercy to Nineveh when they repented",
              [
                "God disciplined Jonah through the fish but also showed him mercy and spared Nineveh when they repented.",
                "Recall God's mercy to Jonah.",
              ],
            ),
            q1(
              "cre6c-prophets-14",
              "standard",
              "What does the story of Jonah teach us about God?",
              mcq(
                [
                  "God only loves the Israelites",
                  "God is merciful, patient and desires all people — even enemies — to repent and be saved",
                  "God never forgives sin",
                  "God only speaks through dreams",
                ],
                1,
              ),
              "God is merciful, patient and desires all people — even enemies — to repent and be saved",
              [
                "Jonah's story shows God's mercy extends beyond Israel to all nations.",
                "Extract the lesson of Jonah.",
              ],
            ),
            q1(
              "cre6c-prophets-15",
              "advanced",
              "How did the prophets prepare the way for Jesus Christ?",
              mcq(
                [
                  "They told stories about animals",
                  "They called people to repentance, warned of coming judgment, and predicted the Messiah who would save God's people",
                  "They only performed miracles",
                  "They wrote the four Gospels",
                ],
                1,
              ),
              "They called people to repentance, warned of coming judgment, and predicted the Messiah who would save God's people",
              [
                "Centuries of prophetic warning and messianic prophecy prepared Israel for Jesus' coming.",
                "Explain the prophets' role in salvation history.",
              ],
            ),
            bq({
              key: "cre6c-prophets-16",
              difficulty: "advanced",
              prompt:
                "Compare Elijah and Jonah: in what ways were their responses to God's call different, and what does this teach us?",
              answer: text([
                "elijah obeyed god's call and confronted idolatry boldly; jonah ran from his call in fear and reluctance; both were imperfect humans, but god used them anyway; obedience matters but god's mercy and persistence bring people back",
                "elijah obeyed boldly while jonah ran away; god used both despite their flaws",
              ]),
              finalAnswer:
                "Elijah obeyed boldly while Jonah ran away — showing that God uses imperfect people but calls us to faithful obedience",
              steps: [
                [
                  "Elijah obeyed and confronted Baal worship; Jonah ran from Nineveh in fear.",
                  "Different responses.",
                  "M1",
                ],
                [
                  "Both were imperfect yet used by God; the contrast teaches obedience and God's persistent mercy.",
                  "Lesson drawn.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6c-prophets-17",
              "advanced",
              "Why is Isaiah called the 'Messianic prophet' more than any other?",
              mcq(
                [
                  "Because he wrote the most chapters",
                  "Because his prophecies about the suffering servant and the virgin birth are fulfilled most clearly in Jesus",
                  "Because he was the only prophet",
                  "Because he prophesied about Nineveh",
                ],
                1,
              ),
              "Because his prophecies about the suffering servant and the virgin birth are fulfilled most clearly in Jesus",
              [
                "Isaiah's detailed prophecies of the Messiah's birth, suffering and exaltation find their fulfilment in Jesus.",
                "Evaluate Isaiah's messianic role.",
              ],
            ),
            q1(
              "cre6c-prophets-18",
              "advanced",
              "What does the failure of the Baal prophets on Mount Carmel teach about the true God?",
              mcq(
                [
                  "That Baal was more powerful than God",
                  "That the true God is the only God who answers prayer and is worthy of worship",
                  "That fire is the only proof of God",
                  "That prophets should not offer sacrifices",
                ],
                1,
              ),
              "That the true God is the only God who answers prayer and is worthy of worship",
              [
                "The contest proved that Yahweh alone is God; idols cannot answer prayer or do mighty acts.",
                "Evaluate the Mount Carmel lesson.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "wisdom-literature",
          title: "Wisdom Literature",
          summary:
            "Explore Proverbs and Job — how the Bible teaches godly wisdom for daily life.",
          lesson: {
            objectives: [
              "Explain what wisdom literature is",
              "Describe the book of Proverbs and its main themes",
              "Summarise the story and message of Job",
              "Explain how wisdom literature applies to daily life",
            ],
            explanation: [
              "Wisdom literature in the Bible includes Proverbs, Job, Ecclesiastes and Song of Songs. These books teach how to live well under God's rule — not just what to believe, but how to act. Proverbs is a collection of short sayings attributed largely to Solomon, offering practical guidance for children, work, speech, money and relationships.",
              "The book of Proverbs begins with 'the fear of the Lord is the beginning of wisdom'. This does not mean terror, but reverent trust and obedience to God — recognising that He is the source of all true wisdom. Proverbs teaches that wisdom is better than riches, that a good name is better than great wealth, that the tongue has power for good and evil, and that laziness leads to poverty while diligence leads to plenty.",
              "Job is different: it is a profound story about suffering. Job was a righteous man who lost his wealth, children and health through no fault of his own. His friends wrongly assumed suffering always means sin, but God revealed that His ways are higher than ours and that He is sovereign over all. Job repented of questioning God, and God restored him — teaching that God is good even when we cannot understand our suffering.",
              "Wisdom literature speaks directly to daily choices: how to speak, work, handle money, treat others and respond to suffering. It teaches that true wisdom begins with fearing the Lord, that folly (foolishness) is choosing our own way instead of God's, and that in all circumstances we can trust God's character. These books remain practical guides for Christians today.",
            ],
            keyFacts: [
              {
                title: "Wisdom literature",
                statement:
                  "Books like Proverbs and Job that teach godly living and practical wisdom.",
              },
              {
                title: "Proverbs",
                statement:
                  "Collection of practical sayings: 'The fear of the Lord is the beginning of wisdom.'",
              },
              {
                title: "Job",
                statement:
                  "Righteous man who suffered loss yet remained faithful; teaches God's sovereignty in suffering.",
              },
              {
                title: "Application",
                statement:
                  "Wisdom guides speech, work, money, relationships and response to suffering.",
              },
            ],
            workedExample: {
              problem:
                "According to Proverbs, what is 'the beginning of wisdom'?",
              steps: [
                "Proverbs 9:10 says 'the fear of the Lord is the beginning of wisdom'.",
                "This means reverent trust and obedience to God, not terror.",
              ],
              answer:
                "The fear of the Lord — reverent trust and obedience to God",
            },
            commonMistakes: [
              "Thinking 'fear of the Lord' means being afraid of God — it means reverent respect and trust",
              "Thinking Job suffered because he sinned — he was righteous; suffering is not always punishment",
              "Thinking Proverbs are just nice sayings — they are God's practical guidance for life",
            ],
            realLifeLink:
              "Kenyan schools and churches often use Proverbs in guidance and counselling. Many students memorise verses like 'Trust in the Lord with all your heart' (Proverbs 3:5) for exams and life decisions.",
            diagrams: [prophetsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Wisdom",
              statement:
                "The skill of living well under God's rule — practical, godly knowledge applied to daily choices.",
            },
            {
              kind: "principle",
              title: "Fear of the Lord",
              statement:
                "The foundation of wisdom: reverent trust and obedience to God, recognising Him as the source of all true knowledge.",
            },
            {
              kind: "principle",
              title: "Suffering and sovereignty",
              statement:
                "God is sovereign even in suffering; we may not understand why, but we can trust His character.",
            },
          ],
          questions: [
            q1(
              "cre6c-wisdom-01",
              "foundation",
              "Which books of the Bible are called 'wisdom literature'?",
              mcq(
                [
                  "Genesis and Exodus",
                  "Proverbs, Job, Ecclesiastes and Song of Songs",
                  "Matthew and John",
                  "Isaiah and Jeremiah",
                ],
                1,
              ),
              "Proverbs, Job, Ecclesiastes and Song of Songs",
              [
                "These Old Testament books teach practical wisdom for godly living.",
                "Name the wisdom books.",
              ],
            ),
            q1(
              "cre6c-wisdom-02",
              "foundation",
              "According to Proverbs, what is 'the beginning of wisdom'?",
              mcq(
                [
                  "Reading many books",
                  "The fear of the Lord",
                  "Being very rich",
                  "Going to school",
                ],
                1,
              ),
              "The fear of the Lord",
              [
                "Proverbs 9:10: 'The fear of the Lord is the beginning of wisdom.'",
                "Recall the proverb.",
              ],
            ),
            q1(
              "cre6c-wisdom-03",
              "foundation",
              "Who is traditionally believed to have written most of the book of Proverbs?",
              mcq(["Moses", "David", "Solomon", "Jonah"], 2),
              "Solomon",
              [
                "Proverbs is largely attributed to Solomon, who asked God for wisdom to govern.",
                "Recall Proverbs' author.",
              ],
            ),
            q1(
              "cre6c-wisdom-04",
              "foundation",
              "Who was Job in the Bible?",
              mcq(
                [
                  "A prophet who preached to Nineveh",
                  "A righteous man who lost his wealth, children and health through suffering yet remained faithful to God",
                  "A king of Israel",
                  "One of Jesus' twelve disciples",
                ],
                1,
              ),
              "A righteous man who lost his wealth, children and health through suffering yet remained faithful to God",
              [
                "Job was blameless and upright, yet suffered terribly — and ultimately God restored him.",
                "Recall who Job was.",
              ],
            ),
            bq({
              key: "cre6c-wisdom-05",
              difficulty: "foundation",
              prompt: "Explain what 'the fear of the Lord' means in Proverbs.",
              answer: text([
                "it does not mean being afraid of god; it means reverent trust, respect and obedience to god; recognising him as the source of all true wisdom",
                "reverent respect and obedience to god, not terror",
              ]),
              finalAnswer:
                "The fear of the Lord means reverent trust and obedience to God — not being afraid of Him",
              steps: [
                [
                  "It is not terror or being afraid of God.",
                  "What it is not.",
                  "B1",
                ],
                [
                  "It means reverent respect, trust and obedience — acknowledging God as the source of wisdom.",
                  "What it means.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-wisdom-06",
              "standard",
              "What did Job's friends wrongly assume about his suffering?",
              mcq(
                [
                  "That God had abandoned him forever",
                  "That Job must have sinned to deserve his suffering",
                  "That he should have been richer",
                  "That suffering is always good",
                ],
                1,
              ),
              "That Job must have sinned to deserve his suffering",
              [
                "Job's friends assumed suffering always means hidden sin — but Job was righteous and God later proved them wrong.",
                "Recall the friends' error.",
              ],
            ),
            q1(
              "cre6c-wisdom-07",
              "standard",
              "What did God teach Job (and readers) about suffering through the book of Job?",
              mcq(
                [
                  "That suffering is always punishment for sin",
                  "That God's ways are higher than ours and He is sovereign even when we cannot understand our suffering",
                  "That we should never ask questions",
                  "That only bad people suffer",
                ],
                1,
              ),
              "That God's ways are higher than ours and He is sovereign even when we cannot understand our suffering",
              [
                "God answered Job out of the whirlwind, showing His wisdom and sovereignty exceed human understanding.",
                "Extract Job's lesson.",
              ],
            ),
            q1(
              "cre6c-wisdom-08",
              "standard",
              "Name two practical topics on which Proverbs gives guidance.",
              mcq(
                [
                  "Astronomy and chemistry",
                  "Speech/tongue and work/diligence",
                  "Military strategy and trade",
                  "Cooking and farming only",
                ],
                1,
              ),
              "Speech/tongue and work/diligence",
              [
                "Proverbs covers many topics: the tongue (15:1), diligence vs laziness (6:6-11), money, parents and friends.",
                "Recall Proverbs' practical scope.",
              ],
            ),
            bq({
              key: "cre6c-wisdom-09",
              difficulty: "standard",
              prompt:
                "State two ways in which wisdom literature helps Christians in daily life.",
              answer: text([
                "it teaches how to speak, work and handle money wisely; it helps us respond to suffering and trouble with faith; it guides relationships with family and friends; it points us to fear god as the start of wisdom",
                "wisdom literature guides daily choices about speech, work, money, relationships and suffering",
              ]),
              finalAnswer:
                "Wisdom literature guides daily choices — speech, work, money, relationships and response to suffering",
              steps: [
                [
                  "It gives practical guidance for speech, work, money and relationships.",
                  "First area.",
                  "B1",
                ],
                [
                  "It helps us respond to suffering with faith and trust in God's sovereignty.",
                  "Second area.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6c-wisdom-10",
              "standard",
              "Read the passage. Which book of the Bible is this proverb from, and what does it teach?",
              mcq(
                [
                  "Psalms — that God is our shepherd",
                  "Proverbs — that trusting God with all your heart leads to guidance",
                  "Job — that suffering proves sin",
                  "Ecclesiastes — that life is meaningless",
                ],
                1,
              ),
              "Proverbs — that trusting God with all your heart leads to guidance",
              [
                "This is Proverbs 3:5-6, teaching that trusting God leads to Him making our paths straight.",
                "Identify the source and lesson.",
              ],
              passage(
                "prose",
                [
                  "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to Him, and He will make your paths straight. Do not be wise in your own eyes; fear the Lord and shun evil.",
                ],
                { title: "A word from Proverbs" },
              ),
            ),
            q1(
              "cre6c-wisdom-11",
              "standard",
              "What is 'folly' as described in wisdom literature?",
              mcq(
                [
                  "Being very rich",
                  "Foolishness — choosing our own way instead of God's wisdom",
                  "Being poor",
                  "Reading too many books",
                ],
                1,
              ),
              "Foolishness — choosing our own way instead of God's wisdom",
              [
                "Folly is the opposite of wisdom — living by our own understanding rather than fearing the Lord.",
                "Define folly.",
              ],
            ),
            bq({
              key: "cre6c-wisdom-12",
              difficulty: "standard",
              prompt:
                "Compare the teachings of Proverbs and Job on the relationship between righteousness and prosperity.",
              answer: text([
                "proverbs generally teaches that wisdom and righteousness lead to blessing while folly brings trouble; job shows a righteous man can suffer terribly for reasons beyond human understanding; together they teach that god is good and sovereign even when life does not follow simple rules",
                "proverbs links wisdom to blessing but job shows the righteous can also suffer; god's ways are deeper than simple formulas",
              ]),
              finalAnswer:
                "Proverbs generally links wisdom to blessing, but Job shows the righteous can suffer — God's ways are deeper than simple formulas",
              steps: [
                [
                  "Proverbs generally presents wisdom leading to blessing and folly to trouble.",
                  "Proverbs' view.",
                  "M1",
                ],
                [
                  "Job complicates this: the righteous suffer without obvious cause; God's sovereignty and goodness exceed simple formulas.",
                  "Job's contribution.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6c-wisdom-13",
              "advanced",
              "How should a Christian respond to suffering, according to the book of Job?",
              mcq(
                [
                  "Assume they must have sinned",
                  "Trust that God is sovereign and good even when suffering cannot be explained, and hold on to faith",
                  "Give up on God",
                  "Blame everyone else",
                ],
                1,
              ),
              "Trust that God is sovereign and good even when suffering cannot be explained, and hold on to faith",
              [
                "Job shows that suffering is not always punishment; God remains good and worthy of trust in mystery.",
                "Apply Job's teaching.",
              ],
            ),
            q1(
              "cre6c-wisdom-14",
              "advanced",
              "Why is 'the fear of the Lord' called the *beginning* of wisdom rather than the whole of wisdom?",
              mcq(
                [
                  "Because it is optional",
                  "Because it is the foundation — once we rightly fear and trust God, true wisdom for daily life can grow from that relationship",
                  "Because it is only for old people",
                  "Because it has nothing to do with wisdom",
                ],
                1,
              ),
              "Because it is the foundation — once we rightly fear and trust God, true wisdom for daily life can grow from that relationship",
              [
                "The fear of the Lord is the starting point; all other wisdom flows from that right relationship with God.",
                "Evaluate 'beginning of wisdom'.",
              ],
            ),
            bq({
              key: "cre6c-wisdom-15",
              difficulty: "advanced",
              prompt:
                "A student argues, 'If God is good, why does He allow good people to suffer?' Use the book of Job to respond.",
              answer: text([
                "job shows that the righteous can suffer for reasons humans cannot fully understand; god is sovereign and his ways are higher than ours; job teaches us to trust god's character even when we cannot see the reason; god restored job in the end",
                "job teaches that suffering can come to the righteous without simple explanation; we trust god's goodness and sovereignty",
              ]),
              finalAnswer:
                "Job teaches that the righteous can suffer for reasons beyond human understanding, yet God remains good, sovereign and worthy of trust",
              steps: [
                [
                  "Job was righteous yet suffered terribly — suffering is not always punishment for sin.",
                  "The problem stated.",
                  "M1",
                ],
                [
                  "God revealed His sovereignty and wisdom; Job repented of questioning and God restored him — we trust God's character.",
                  "Job's answer.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6c-wisdom-16",
              "advanced",
              "How does wisdom literature differ from narrative books like Genesis or the Gospels?",
              mcq(
                [
                  "Wisdom books tell no stories at all",
                  "Wisdom literature focuses on practical teaching and principles for godly living rather than narrating salvation history",
                  "Wisdom books are only about future prophecy",
                  "There is no difference",
                ],
                1,
              ),
              "Wisdom literature focuses on practical teaching and principles for godly living rather than narrating salvation history",
              [
                "Proverbs and Job teach how to live; Genesis and the Gospels tell the story of God's saving acts.",
                "Compare literary genres.",
              ],
            ),
            q1(
              "cre6c-wisdom-17",
              "advanced",
              "What does the book of Proverbs say is better than riches, and why?",
              mcq(
                [
                  "A big house",
                  "A good name / wisdom — because it brings lasting honour and life, while riches cannot buy true wisdom or a good reputation",
                  "A fast car",
                  "Many friends only",
                ],
                1,
              ),
              "A good name / wisdom — because it brings lasting honour and life, while riches cannot buy true wisdom or a good reputation",
              [
                "Proverbs 22:1: 'A good name is more desirable than great riches.'",
                "Recall the proverb about name and riches.",
              ],
            ),
            q1(
              "cre6c-wisdom-18",
              "advanced",
              "In what sense is wisdom literature still relevant to a Grade 6 Christian student today?",
              mcq(
                [
                  "It is only relevant to adults",
                  "It teaches practical godly principles for speech, study, work, money and relationships that students face daily",
                  "It has been replaced by science",
                  "It only applies to exam preparation",
                ],
                1,
              ),
              "It teaches practical godly principles for speech, study, work, money and relationships that students face daily",
              [
                "Proverbs' advice on diligence, speech and choices applies directly to school and home life.",
                "Apply wisdom literature to modern life.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
