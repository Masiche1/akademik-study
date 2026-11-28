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

/* KICD Grade 6 Christian Religious Education — expansion strand.
 * Covers NEW topics not in the base strand: the sacraments in depth
 * (baptism and Holy Communion), the history of the church and its
 * denominations, the New Testament letters, and Christian stewardship
 * of God's creation. Question keys are prefixed "cre6a-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const baptismTable = table(
  ["Symbol or act", "What it means"],
  [
    ["Water", "Washing away sins and new life in Christ"],
    ["Going under water", "Dying to sin and rising to new life"],
    ["Coming out of water", "Rising with Christ to live a new life"],
    ["White garment", "Purity and being cleansed from sin"],
  ],
  "The symbols of baptism",
);

const communionTable = table(
  ["Element or act", "What it reminds us of"],
  [
    ["Bread", "Jesus' body broken for us"],
    ["Wine or grape juice", "Jesus' blood shed for the forgiveness of sins"],
    ["One loaf", "Christians united as one body in Christ"],
    ["Shared cup or cups", "Sharing in the new covenant"],
  ],
  "The elements of Holy Communion",
);

const timelineFlow = flow(
  "The spread of the church",
  [
    ["Pentecost", "The Holy Spirit came and the first church was born in Jerusalem"],
    ["Persecution", "Believers scattered and carried the gospel to new places"],
    ["Edict of Milan", "In AD 313 the Roman Empire allowed Christians to worship freely"],
    ["Reformation", "In 1517 Martin Luther protested church abuses and churches split"],
    ["Mission to Kenya", "From 1844 missionaries brought the gospel to East Africa"],
  ],
  { caption: "Key events in the history of the church" },
);

const lettersTable = table(
  ["Book of the New Testament", "Main theme"],
  [
    ["Romans", "Justification by faith in Jesus Christ"],
    ["1 Corinthians", "Unity, love and orderly worship in the church"],
    ["Galatians", "Freedom in Christ and the fruit of the Spirit"],
    ["James", "Faith must show itself in good works"],
  ],
  "New Testament letters and their themes",
);

const creationTable = table(
  ["Gift of creation", "How Christians care for it"],
  [
    ["Trees and forests", "Plant trees and stop cutting them down carelessly"],
    ["Rivers and water", "Avoid polluting rivers and save clean water"],
    ["Animals", "Treat animals kindly and protect their habitats"],
    ["Soil and land", "Stop erosion and avoid harmful farming"],
  ],
  "Caring for God's creation",
);

/* ------------------------------------------------------------------ */
/* Strand: Sacraments and Christian Heritage                           */
/* ------------------------------------------------------------------ */

export const cre6ExpandA: StrandSeed = {
  slug: "sacraments-and-christian-heritage",
  title: "Sacraments and Christian Heritage",
  subStrands: [
    {
      slug: "the-sacraments-in-depth",
      title: "The Sacraments in Depth",
      description:
        "Explore the meaning and practice of baptism and Holy Communion in the life of the church.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "baptism-in-depth",
          title: "Baptism in Depth",
          summary:
            "Explain the meaning, symbols and significance of baptism and how it joins a person to the church.",
          lesson: {
            objectives: [
              "Define baptism and its biblical origin",
              "Explain the symbols used in baptism",
              "Describe who should be baptised and what it means",
              "Relate baptism to becoming a member of the church",
            ],
            explanation: [
              "Baptism is a sacrament in which a person is baptised with water in the name of the Father, the Son and the Holy Spirit. It is the way Jesus commanded His followers to become His disciples. The word 'baptizo' in Greek means to dip or immerse in water.",
              "Water is the central symbol of baptism. Just as water washes away dirt, baptism symbolises the washing away of sin and the beginning of a new life in Christ. Going under the water pictures dying to sin, and coming up pictures rising with Christ to live a new life. Many churches also use a white garment to symbolise purity.",
              "Different churches have different views on who may be baptised. Some baptise babies and young children of Christian parents, believing baptism welcomes them into the Christian family from the start. Others baptise only those who are old enough to understand and personally confess faith in Jesus.",
              "Baptism is not only a ceremony — it is a commitment. Before or during baptism, the person (or their parents) renounce evil and evil powers, and promise to follow Christ, love and serve Him, and live as a member of the church. Baptism joins a person to the church, God's family on earth.",
            ],
            keyFacts: [
              {
                title: "Baptism",
                statement:
                  "A sacrament using water in the name of the Father, the Son and the Holy Spirit.",
              },
              {
                title: "Water",
                statement:
                  "Symbolises washing away sins and new life in Christ.",
              },
              {
                title: "John the Baptist",
                statement:
                  "The forerunner who baptised people in the River Jordan before Jesus' ministry.",
              },
              {
                title: "Going under water",
                statement:
                  "Pictures dying to sin; coming up pictures rising to new life.",
              },
            ],
            workedExample: {
              problem:
                "What does the water used in baptism symbolise, and what do the promises made at baptism commit a person to do?",
              steps: [
                "Water symbolises washing away sin and new life in Christ.",
                "The promises commit the person to renounce evil and follow Jesus.",
              ],
              answer:
                "Water symbolises new life in Christ; the promises commit the person to renounce evil and follow Jesus",
            },
            commonMistakes: [
              "Thinking baptism is only a tradition with no meaning",
              "Believing baptism alone saves a person without faith and repentance",
              "Thinking only adults can be baptised — many churches baptise children",
            ],
            realLifeLink:
              "In Kenyan churches such as ACK, PCEA, AIC and Catholic churches, baptism is a joyful celebration attended by families and friends, often followed by a party (a 'breakfast' or reception).",
            diagrams: [baptismTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Baptism",
              statement:
                "A sacrament in which water is used in the name of the Father, the Son and the Holy Spirit to welcome a person into the Christian family.",
            },
            {
              kind: "principle",
              title: "New life",
              statement:
                "Baptism marks the beginning of a new life in Christ — the old life of sin is left behind.",
            },
            {
              kind: "principle",
              title: "Commitment",
              statement:
                "Baptism is a promise to follow Jesus, love and serve Him, and live as His disciple.",
            },
          ],
          questions: [
            q1(
              "cre6a-baptism-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Washing away sins and new life in Christ",
                  "Keeping records of the church",
                  "Cooking the communion bread",
                  "Storing the baptismal candle",
                ],
                0,
              ),
              "Washing away sins and new life in Christ",
              [
                "Water in baptism symbolises washing away sins and new life.",
                "Recall the symbols of baptism.",
              ],
              table(
                ["Symbol or act", "What it means"],
                [
                  ["Water", "Washing away sins and new life in Christ"],
                  ["Going under water", "?"],
                  ["White garment", "Purity and being cleansed from sin"],
                ],
                "The symbols of baptism",
              ),
            ),
            q1(
              "cre6a-baptism-02",
              "foundation",
              "Which liquid is used in the sacrament of baptism?",
              mcq(["Milk", "Water", "Oil only", "Wine"], 1),
              "Water",
              [
                "Baptism uses water in the name of the Father, the Son and the Holy Spirit.",
                "Recall the element of baptism.",
              ],
            ),
            q1(
              "cre6a-baptism-03",
              "foundation",
              "What does the Greek word 'baptizo' mean?",
              mcq(
                ["To sing a hymn", "To dip or immerse in water", "To build a church", "To read the Bible"],
                1,
              ),
              "To dip or immerse in water",
              [
                "Baptizo means to dip or immerse in water.",
                "Recall the meaning of the word.",
              ],
            ),
            q1(
              "cre6a-baptism-04",
              "foundation",
              "Who baptised Jesus in the River Jordan?",
              mcq(
                ["The apostle Peter", "John the Baptist", "Paul the apostle", "The high priest"],
                1,
              ),
              "John the Baptist",
              [
                "John the Baptist baptised Jesus in the River Jordan.",
                "Recall who baptised Jesus.",
              ],
            ),
            q1(
              "cre6a-baptism-05",
              "foundation",
              "Into what does baptism welcome a person?",
              mcq(
                ["The school of the prophets", "The Christian family and the church", "A political party", "A sports club"],
                1,
              ),
              "The Christian family and the church",
              [
                "Baptism welcomes a person into the Christian family, the church.",
                "Recall what baptism joins a person to.",
              ],
            ),
            q1(
              "cre6a-baptism-06",
              "foundation",
              "Which of these is a symbol used in baptism?",
              mcq(
                ["A burning bush", "A white garment", "A golden crown", "A silver bell"],
                1,
              ),
              "A white garment",
              [
                "A white garment symbolises purity and being cleansed from sin.",
                "Recall the symbols of baptism.",
              ],
            ),
            q1(
              "cre6a-baptism-07",
              "foundation",
              "What does going under the water during baptism picture?",
              mcq(
                ["Swimming in the sea", "Dying to sin", "Climbing a mountain", "Crossing a river"],
                1,
              ),
              "Dying to sin",
              [
                "Going under water pictures dying to sin; coming up pictures new life.",
                "Recall the meaning of the act.",
              ],
            ),
            q1(
              "cre6a-baptism-08",
              "foundation",
              "In whose name is a person baptised?",
              mcq(
                ["The name of the minister", "The name of the Father, the Son and the Holy Spirit", "The name of the church", "The name of the parents"],
                1,
              ),
              "The name of the Father, the Son and the Holy Spirit",
              [
                "Jesus commanded baptism in the name of the Father, the Son and the Holy Spirit.",
                "Recall the baptismal formula.",
              ],
            ),
            q1(
              "cre6a-baptism-09",
              "foundation",
              "Which of these is true about who can be baptised?",
              mcq(
                [
                  "Only babies can be baptised",
                  "Only old people can be baptised",
                  "Different churches baptise babies, children or adults depending on their tradition",
                  "No one can be baptised",
                ],
                2,
              ),
              "Different churches baptise babies, children or adults depending on their tradition",
              [
                "Some churches baptise infants; others baptise those old enough to confess faith.",
                "Recall the different baptism traditions.",
              ],
            ),
            bq({
              key: "cre6a-baptism-10",
              difficulty: "foundation",
              prompt: "State two things that baptism symbolises.",
              answer: text([
                "washing away sins and new life in christ; dying to sin and rising with christ to live a new life",
                "washing away sins; new life in christ; purity",
              ]),
              finalAnswer:
                "Washing away sins and new life in Christ (dying to sin and rising to new life)",
              steps: [
                [
                  "Water symbolises washing away sins.",
                  "First meaning.",
                  "B1",
                ],
                [
                  "Going under and coming up symbolises dying to sin and rising to new life.",
                  "Second meaning.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-baptism-11",
              "foundation",
              "Who is the forerunner who baptised people in the River Jordan before Jesus began His ministry?",
              mcq(["King David", "John the Baptist", "The apostle Paul", "Moses"], 1),
              "John the Baptist",
              [
                "John the Baptist prepared the way and baptised people in the Jordan.",
                "Recall the forerunner.",
              ],
            ),
            bq({
              key: "cre6a-baptism-12",
              difficulty: "standard",
              prompt:
                "Explain the meaning of baptism and give two symbols used in the ceremony.",
              answer: text([
                "baptism is a sacrament where water is used in the name of the father, the son and the holy spirit; it welcomes a person into the christian family and symbolises washing away sins and new life",
                "a sacrament using water; symbols include water, going under water and the white garment",
              ]),
              finalAnswer:
                "Baptism is a sacrament using water in the name of the Trinity, symbolising new life in Christ; symbols include water and the white garment",
              steps: [
                [
                  "Define baptism as a sacrament with water in the name of the Trinity.",
                  "Definition.",
                  "M1",
                ],
                [
                  "Name two symbols such as water and the white garment.",
                  "Symbols.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre6a-baptism-13",
              difficulty: "standard",
              prompt:
                "Describe the difference between infant baptism and believer's baptism.",
              answer: text([
                "infant baptism welcomes babies into the christian family from birth; believer's baptism is for those old enough to personally confess faith in jesus christ",
                "some churches baptise babies of christian parents; others baptise only those who understand and confess faith",
              ]),
              finalAnswer:
                "Infant baptism welcomes babies into the church; believer's baptism is for those who can personally confess faith",
              steps: [
                [
                  "Infant baptism welcomes babies of Christian parents into the church.",
                  "One view.",
                  "B1",
                ],
                [
                  "Believer's baptism is for those old enough to confess faith personally.",
                  "Other view.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-baptism-14",
              "standard",
              "Why was John the Baptist important in preparing for Jesus' ministry?",
              mcq(
                [
                  "He built the first church",
                  "He called people to repent and baptised them in the Jordan, preparing the way for Jesus",
                  "He wrote the first book of the New Testament",
                  "He was the first Pope",
                ],
                1,
              ),
              "He called people to repent and baptised them in the Jordan, preparing the way for Jesus",
              [
                "John prepared the way by calling people to repentance and baptising them.",
                "Recall John's role.",
              ],
            ),
            q1(
              "cre6a-baptism-15",
              "standard",
              "What was significant about Jesus being baptised by John?",
              mcq(
                [
                  "It showed Jesus needed to be saved from sin",
                  "It showed Jesus identifying with sinners and beginning His public ministry",
                  "It was a mistake by John",
                  "It had no meaning",
                ],
                1,
              ),
              "It showed Jesus identifying with sinners and beginning His public ministry",
              [
                "Jesus was without sin but was baptised to identify with people and begin His ministry.",
                "Recall the significance of Jesus' baptism.",
              ],
            ),
            bq({
              key: "cre6a-baptism-16",
              difficulty: "standard",
              prompt:
                "State what Christians promise during baptism (the baptismal vows).",
              answer: text([
                "to renounce evil and evil powers, to follow christ, love and serve him, and to live as a member of the church",
                "turn from evil, follow jesus, love and serve him, and remain faithful",
              ]),
              finalAnswer:
                "To renounce evil, follow Christ, love and serve Him, and live as a member of the church",
              steps: [
                [
                  "Renounce evil and evil powers.",
                  "First promise.",
                  "B1",
                ],
                [
                  "Follow Christ, love and serve Him, and live as a church member.",
                  "Second promise.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-baptism-17",
              "standard",
              "What did Jesus command in the Great Commission regarding baptism?",
              mcq(
                [
                  "Never baptise anyone",
                  "Go and make disciples of all nations, baptising them in the name of the Father, the Son and the Holy Spirit",
                  "Only baptise adults",
                  "Baptise only in Jerusalem",
                ],
                1,
              ),
              "Go and make disciples of all nations, baptising them in the name of the Father, the Son and the Holy Spirit",
              [
                "Jesus commanded baptism in the name of the Trinity as part of making disciples.",
                "Recall the Great Commission.",
              ],
            ),
            q1(
              "cre6a-baptism-18",
              "standard",
              "Why do churches keep baptism registers (records of who has been baptised)?",
              mcq(
                [
                  "To charge fees for baptism",
                  "To remember who belongs to the church and to help ministers care for members",
                  "To sell the names to advertisers",
                  "To decide who can vote in elections",
                ],
                1,
              ),
              "To remember who belongs to the church and to help ministers care for members",
              [
                "Registers record membership so the church can care for and remember its members.",
                "Reason about the purpose of records.",
              ],
            ),
            q1(
              "cre6a-baptism-19",
              "standard",
              "How is baptism different from Holy Communion?",
              mcq(
                [
                  "They are exactly the same",
                  "Baptism uses water once to welcome a person into the church; communion uses bread and wine to remember Jesus' death",
                  "Baptism is for adults only while communion is for babies",
                  "Baptism happens every Sunday while communion happens once a year",
                ],
                1,
              ),
              "Baptism uses water once to welcome a person into the church; communion uses bread and wine to remember Jesus' death",
              [
                "Baptism welcomes into the church with water; communion remembers Christ's sacrifice with bread and wine.",
                "Compare the two sacraments.",
              ],
            ),
            q1(
              "cre6a-baptism-20",
              "standard",
              "Read the passage. Who baptised the Ethiopian official and what does this story show about baptism?",
              mcq(
                [
                  "Peter, in Jerusalem",
                  "Philip, as they travelled — showing baptism follows faith and understanding",
                  "Paul, in Rome",
                  "No one; the official baptised himself",
                ],
                1,
              ),
              "Philip, as they travelled — showing baptism follows faith and understanding",
              [
                "Philip baptised the Ethiopian after he believed and understood the gospel.",
                "Recall the story in Acts 8.",
              ],
              passage(
                "prose",
                [
                  "An Ethiopian official was reading the book of Isaiah as he travelled. Philip met him, explained that the passage was about Jesus, and the official believed. They came to some water, and Philip baptised him.",
                  "Baptism followed the man's faith and understanding of the gospel.",
                ],
                { title: "The baptism of the Ethiopian" },
              ),
            ),
            bq({
              key: "cre6a-baptism-21",
              difficulty: "standard",
              prompt:
                "Name the different ways water may be used in baptism and explain what each pictures.",
              answer: text([
                "immersion (going under water) pictures dying to sin and rising to new life; sprinkling or pouring pictures the holy spirit cleansing and renewing the person",
                "going under water pictures death to sin and new life; sprinkling pictures cleansing by the holy spirit",
              ]),
              finalAnswer:
                "Immersion pictures dying to sin and rising to new life; sprinkling or pouring pictures cleansing by the Holy Spirit",
              steps: [
                [
                  "Immersion pictures dying to sin and rising with Christ.",
                  "One mode.",
                  "B1",
                ],
                [
                  "Sprinkling or pouring pictures the Spirit cleansing and renewing.",
                  "Other modes.",
                  "B1",
                ],
              ],
            }),
            bq({
              key: "cre6a-baptism-22",
              difficulty: "standard",
              prompt:
                "Describe what happens during a typical baptism service in a Kenyan church.",
              answer: text([
                "the person is brought to the font or baptismal place, water is used in the name of the father, the son and the holy spirit, prayers and promises are made, and the person becomes a member of the church family",
                "prayers are said, promises are made, water is applied in the name of the trinity, and the person joins the church",
              ]),
              finalAnswer:
                "Prayers and vows are made, water is applied in the name of the Trinity, and the person is welcomed into the church",
              steps: [
                [
                  "Prayers and baptismal vows (promises) are made.",
                  "First part.",
                  "B1",
                ],
                [
                  "Water is applied in the name of the Trinity and the person joins the church.",
                  "Second part.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-baptism-23",
              "standard",
              "Which of the following is NOT part of the meaning of baptism?",
              mcq(
                [
                  "Washing away sins",
                  "Beginning a new life in Christ",
                  "Joining the church family",
                  "Making a person automatically perfect with no need to follow Jesus",
                ],
                3,
              ),
              "Making a person automatically perfect with no need to follow Jesus",
              [
                "Baptism begins new life but the person must still follow Jesus daily.",
                "Identify what baptism does not mean.",
              ],
            ),
            q1(
              "cre6a-baptism-24",
              "advanced",
              "Your friend asks, 'Why should I be baptised?' Give a Christian answer.",
              mcq(
                [
                  "Because your parents force you to",
                  "Because Jesus commanded it and it welcomes you into God's family with a new life in Christ",
                  "Because it makes you rich",
                  "Because it is only a tradition with no meaning",
                ],
                1,
              ),
              "Because Jesus commanded it and it welcomes you into God's family with a new life in Christ",
              [
                "Baptism is commanded by Jesus and joins a believer to the church with new life in Christ.",
                "Give a faithful answer.",
              ],
            ),
            q1(
              "cre6a-baptism-25",
              "advanced",
              "Evaluate the statement: 'Baptism alone saves a person, so it does not matter whether they believe or follow Jesus.'",
              mcq(
                [
                  "The statement is correct — baptism is magic",
                  "The statement is wrong — baptism is meaningful only together with faith, repentance and following Christ",
                  "The statement is wrong — baptism has no meaning at all",
                  "The statement is correct only for babies",
                ],
                1,
              ),
              "The statement is wrong — baptism is meaningful only together with faith, repentance and following Christ",
              [
                "Baptism is a sign of faith, not a substitute for it; believers must repent and follow Jesus.",
                "Evaluate the claim carefully.",
              ],
            ),
            bq({
              key: "cre6a-baptism-26",
              difficulty: "advanced",
              prompt:
                "Some churches compare baptism to circumcision in the Old Testament. Explain the similarity and one important difference.",
              answer: text([
                "both are signs of belonging to god's covenant people; circumcision was for the old covenant while baptism is for the new covenant in christ and is for all nations",
                "both mark membership in god's people, but baptism is for all who believe in christ, not only one nation",
              ]),
              finalAnswer:
                "Both are covenant signs of belonging to God's people, but baptism is for all believers in Christ, not one nation",
              steps: [
                [
                  "Both are covenant signs marking membership in God's people.",
                  "Similarity.",
                  "M1",
                ],
                [
                  "Baptism is for all nations who believe in Christ, unlike circumcision for Israel.",
                  "Difference.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre6a-baptism-27",
              difficulty: "advanced",
              prompt:
                "Using Romans 6 (dying and rising with Christ), explain how baptism pictures the Christian life.",
              answer: text([
                "baptism pictures dying to sin like christ died and rising to a new life like christ rose; the christian is called to live daily in that new life of holiness",
                "it pictures death to the old life of sin and resurrection to a new life in christ",
              ]),
              finalAnswer:
                "Baptism pictures dying to sin and rising to a new life in Christ, which the believer lives out daily",
              steps: [
                [
                  "Going under water pictures dying to sin with Christ.",
                  "Death to sin.",
                  "M1",
                ],
                [
                  "Coming up pictures rising to a new life the believer must live daily.",
                  "New life lived out.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "holy-communion-in-depth",
          title: "Holy Communion in Depth",
          summary:
            "Understand the meaning of Holy Communion, its elements, and how the church celebrates the Lord's Supper.",
          lesson: {
            objectives: [
              "Define Holy Communion and its origins at the Last Supper",
              "Explain the meaning of the bread and wine",
              "Describe how different churches understand communion",
              "Explain how communion should be prepared for and celebrated",
            ],
            explanation: [
              "Holy Communion (also called the Lord's Supper or Eucharist) is the sacrament in which Christians share bread and wine (or grape juice) in memory of Jesus Christ. Jesus instituted it at the Last Supper on the night before His death, saying 'Do this in remembrance of me.'",
              "The bread symbolises Jesus' body, which was broken for us. The wine (or grape juice) symbolises Jesus' blood, which was shed for the forgiveness of sins. When we take communion, we remember Jesus' death, celebrate His resurrection, and renew our commitment to follow Him.",
              "Different churches understand communion in different ways. Some believe Christ is really present in the elements (a view held by Catholics and some Anglicans). Others believe the elements are symbols or reminders of Christ's body and blood (a view held by many Protestant churches). All agree that communion is a holy act of remembrance and fellowship.",
              "Before taking communion, Christians are called to examine their lives, confess their sins and seek forgiveness — to come 'worthily'. The apostle Paul warned that those who take communion carelessly eat and drink judgment on themselves. Communion is meant to unite believers and strengthen their faith.",
            ],
            keyFacts: [
              {
                title: "Holy Communion",
                statement:
                  "A sacrament sharing bread and wine in memory of Jesus Christ, instituted at the Last Supper.",
              },
              {
                title: "Bread",
                statement: "Symbolises Jesus' body broken for us.",
              },
              {
                title: "Wine or grape juice",
                statement: "Symbolises Jesus' blood shed for the forgiveness of sins.",
              },
              {
                title: "Do this in remembrance",
                statement: "Jesus' command at the Last Supper to keep celebrating His sacrifice.",
              },
            ],
            workedExample: {
              problem:
                "What do the bread and wine represent in Holy Communion, and why should Christians prepare their hearts before taking it?",
              steps: [
                "Bread represents Jesus' body; wine represents His blood shed for forgiveness.",
                "Preparation is needed because Paul warns against taking it carelessly — we must examine ourselves and confess sin.",
              ],
              answer:
                "Bread is Jesus' body and wine is His blood; we prepare by examining ourselves and confessing sin",
            },
            commonMistakes: [
              "Thinking communion is just a snack or ritual with no meaning",
              "Taking communion without examining one's heart and confessing sin",
              "Thinking all churches understand the presence of Christ in the elements the same way",
            ],
            realLifeLink:
              "In Kenya, many churches celebrate Holy Communion on Sundays or special services. Some use one shared cup while others use individual cups for hygiene. Some churches allow children to take communion after instruction; others wait until confirmation or membership.",
            diagrams: [communionTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Holy Communion",
              statement:
                "The sacrament of sharing bread and wine in remembrance of Jesus Christ's death and resurrection.",
            },
            {
              kind: "principle",
              title: "Remembrance",
              statement:
                "Communion calls us to remember Jesus' sacrifice and renew our commitment to follow Him.",
            },
            {
              kind: "principle",
              title: "Worthy participation",
              statement:
                "We must examine our lives and confess our sins before taking communion.",
            },
          ],
          questions: [
            q1(
              "cre6a-communion-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Jesus' blood shed for the forgiveness of sins",
                  "The bread that feeds the poor",
                  "The wine drunk at weddings",
                  "A drink offered to ancestors",
                ],
                0,
              ),
              "Jesus' blood shed for the forgiveness of sins",
              [
                "Wine in communion symbolises Jesus' blood shed for forgiveness of sins.",
                "Recall the meaning of the elements.",
              ],
              table(
                ["Element or act", "What it reminds us of"],
                [
                  ["Bread", "Jesus' body broken for us"],
                  ["Wine or grape juice", "?"],
                  ["One loaf", "Christians united as one body in Christ"],
                ],
                "The elements of Holy Communion",
              ),
            ),
            q1(
              "cre6a-communion-02",
              "foundation",
              "What two elements are used in Holy Communion?",
              mcq(
                ["Rice and beans", "Bread and wine (or grape juice)", "Milk and honey", "Water and salt"],
                1,
              ),
              "Bread and wine (or grape juice)",
              [
                "Communion uses bread and wine or grape juice.",
                "Recall the elements.",
              ],
            ),
            q1(
              "cre6a-communion-03",
              "foundation",
              "At which event did Jesus institute Holy Communion?",
              mcq(
                ["His baptism in the Jordan", "The Last Supper before His death", "His birth in Bethlehem", "His resurrection"],
                1,
              ),
              "The Last Supper before His death",
              [
                "Jesus instituted communion at the Last Supper on the night before His death.",
                "Recall when communion began.",
              ],
            ),
            q1(
              "cre6a-communion-04",
              "foundation",
              "What did Jesus say we should do when we take bread and wine?",
              mcq(
                ["Forget about it", "Do this in remembrance of me", "Sell the wine", "Eat it every hour"],
                1,
              ),
              "Do this in remembrance of me",
              [
                "Jesus commanded, 'Do this in remembrance of me.'",
                "Recall Jesus' words.",
              ],
            ),
            q1(
              "cre6a-communion-05",
              "foundation",
              "What does the bread in communion symbolise?",
              mcq(
                ["Jesus' crown", "Jesus' body broken for us", "The harvest", "The church building"],
                1,
              ),
              "Jesus' body broken for us",
              [
                "The bread symbolises Jesus' body, broken for us.",
                "Recall the meaning of the bread.",
              ],
            ),
            q1(
              "cre6a-communion-06",
              "foundation",
              "What does the wine (or grape juice) in communion symbolise?",
              mcq(
                ["Jesus' water turned to wine", "Jesus' blood shed for the forgiveness of sins", "Celebration juice", "The colour of the church"],
                1,
              ),
              "Jesus' blood shed for the forgiveness of sins",
              [
                "The wine symbolises Jesus' blood shed for forgiveness of sins.",
                "Recall the meaning of the wine.",
              ],
            ),
            q1(
              "cre6a-communion-07",
              "foundation",
              "What is another name for Holy Communion?",
              mcq(
                ["The Lord's Supper or Eucharist", "The baptism", "The confirmation", "The ordination"],
                0,
              ),
              "The Lord's Supper or Eucharist",
              [
                "Holy Communion is also called the Lord's Supper or the Eucharist.",
                "Recall the other names.",
              ],
            ),
            bq({
              key: "cre6a-communion-08",
              difficulty: "foundation",
              prompt: "State two things that Holy Communion helps Christians remember.",
              answer: text([
                "jesus' death on the cross and his resurrection; jesus' body broken and blood shed for forgiveness",
                "jesus' sacrifice; his resurrection and return",
              ]),
              finalAnswer:
                "Jesus' death on the cross, His resurrection, and His body and blood given for us",
              steps: [
                [
                  "It remembers Jesus' death and resurrection.",
                  "First remembrance.",
                  "B1",
                ],
                [
                  "It remembers His body broken and blood shed for forgiveness.",
                  "Second remembrance.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-communion-09",
              "foundation",
              "What should Christians do before taking communion, according to the Bible?",
              mcq(
                [
                  "Eat a big meal first",
                  "Examine their lives, confess their sins and seek forgiveness",
                  "Buy new clothes",
                  "Sleep well the night before",
                ],
                1,
              ),
              "Examine their lives, confess their sins and seek forgiveness",
              [
                "Paul taught that we must examine ourselves and confess sin before communion.",
                "Recall the preparation required.",
              ],
            ),
            q1(
              "cre6a-communion-10",
              "foundation",
              "In many Kenyan churches, how is the wine or juice served during communion?",
              mcq(
                [
                  "Only the minister drinks it",
                  "In individual cups or sometimes one shared cup, depending on the church",
                  "It is poured on the floor",
                  "It is never served",
                ],
                1,
              ),
              "In individual cups or sometimes one shared cup, depending on the church",
              [
                "Practices vary: individual cups are common today for hygiene; some use one shared cup.",
                "Recall Kenyan practice.",
              ],
            ),
            q1(
              "cre6a-communion-11",
              "foundation",
              "What does the 'one loaf' or shared bread symbolise?",
              mcq(
                [
                  "The cost of bread in the market",
                  "Christians united as one body in Christ",
                  "The Last Supper only",
                  "A feast for the poor",
                ],
                1,
              ),
              "Christians united as one body in Christ",
              [
                "The one loaf symbolises Christians united as one body in Christ.",
                "Recall the symbolism.",
              ],
            ),
            bq({
              key: "cre6a-communion-12",
              difficulty: "standard",
              prompt:
                "Explain why Jesus called the bread His body and the wine His blood.",
              answer: text([
                "jesus' body was broken and his blood was shed on the cross for the forgiveness of sins; the bread and wine represent his sacrifice for us",
                "the bread and wine are symbols of jesus' body broken and blood shed for our salvation",
              ]),
              finalAnswer:
                "The bread and wine represent Jesus' body broken and blood shed on the cross for our salvation",
              steps: [
                [
                  "Jesus' body was broken and blood shed on the cross.",
                  "The sacrifice.",
                  "M1",
                ],
                [
                  "Bread and wine symbolise that sacrifice for forgiveness of sins.",
                  "The symbolism.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-communion-13",
              "standard",
              "What happened at the Last Supper that led to the sacrament of communion?",
              mcq(
                [
                  "Jesus was born",
                  "Jesus took bread and wine, gave thanks, and told His disciples to do the same in remembrance of Him",
                  "Jesus healed a sick man",
                  "Jesus fed five thousand people",
                ],
                1,
              ),
              "Jesus took bread and wine, gave thanks, and told His disciples to do the same in remembrance of Him",
              [
                "At the Last Supper Jesus blessed bread and wine and commanded His disciples to remember Him.",
                "Recall the institution narrative.",
              ],
            ),
            bq({
              key: "cre6a-communion-14",
              difficulty: "standard",
              prompt:
                "Describe two different ways churches understand Christ's presence in communion.",
              answer: text([
                "some churches believe christ is really present in the bread and wine; others believe the elements are symbols or reminders of christ's body and blood",
                "catholics and some anglicans believe in real presence; many protestant churches see the elements as symbols",
              ]),
              finalAnswer:
                "Some churches believe Christ is really present in the elements; others see them as symbols of His body and blood",
              steps: [
                [
                  "Some believe Christ is really present in the elements (real presence).",
                  "First view.",
                  "B1",
                ],
                [
                  "Others see the elements as symbols or reminders of Christ's sacrifice.",
                  "Second view.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-communion-15",
              "standard",
              "Why is it important to confess sins before taking communion?",
              mcq(
                [
                  "Because the minister will punish you otherwise",
                  "Because communion is holy and we must come with clean hearts, not carelessly",
                  "Because confession is only for Catholics",
                  "It is not important at all",
                ],
                1,
              ),
              "Because communion is holy and we must come with clean hearts, not carelessly",
              [
                "Paul warned against taking communion carelessly; we must examine ourselves and confess sin.",
                "Recall why preparation matters.",
              ],
            ),
            bq({
              key: "cre6a-communion-16",
              difficulty: "standard",
              prompt:
                "Explain how communion unites the church and strengthens faith.",
              answer: text([
                "when believers share the bread and wine together they remember christ's sacrifice and are united as one body; it strengthens faith by renewing commitment to jesus",
                "communion reminds believers of christ's sacrifice and unites them as one body in him, strengthening their faith",
              ]),
              finalAnswer:
                "Communion unites believers as one body in Christ and strengthens their faith by renewing their commitment to Him",
              steps: [
                [
                  "Sharing bread and wine unites believers as one body in Christ.",
                  "Unity.",
                  "M1",
                ],
                [
                  "Remembering Christ's sacrifice renews commitment and strengthens faith.",
                  "Strengthening.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-communion-17",
              "standard",
              "Read the passage. What warning does Paul give about taking communion?",
              mcq(
                [
                  "Take it as often as possible",
                  "Do not take it carelessly; examine yourself first, or you eat and drink judgment on yourself",
                  "Only the rich may take it",
                  "Take it without thinking",
                ],
                1,
              ),
              "Do not take it carelessly; examine yourself first, or you eat and drink judgment on yourself",
              [
                "Paul warns that taking communion without self-examination brings judgment.",
                "Recall 1 Corinthians 11.",
              ],
              passage(
                "prose",
                [
                  "Whoever eats the bread or drinks the cup of the Lord in an unworthy manner will be guilty of sinning against the body and blood of the Lord. Everyone ought to examine themselves before they eat the bread and drink from the cup.",
                  "This is why churches call believers to prepare their hearts before communion.",
                ],
                { title: "Taking communion worthily" },
              ),
            ),
            q1(
              "cre6a-communion-18",
              "standard",
              "How often do churches celebrate Holy Communion?",
              mcq(
                [
                  "Only once in a lifetime",
                  "Different churches celebrate at different times — some weekly, some monthly, some on special occasions",
                  "Only on Christmas",
                  "Never; it was only for the first disciples",
                ],
                1,
              ),
              "Different churches celebrate at different times — some weekly, some monthly, some on special occasions",
              [
                "Practice varies by church tradition: weekly, monthly, or on special days.",
                "Recall that frequency varies.",
              ],
            ),
            bq({
              key: "cre6a-communion-19",
              difficulty: "standard",
              prompt:
                "Describe what happens during a communion service in a church.",
              answer: text([
                "the minister blesses the bread and wine, the congregation confesses sin and prays, then the elements are distributed to the believers who remember christ's sacrifice",
                "prayers of confession, blessing of bread and wine, distribution to the congregation, and thanksgiving",
              ]),
              finalAnswer:
                "Confession and prayer, blessing of the elements, distribution, and thanksgiving",
              steps: [
                [
                  "The congregation confesses sin and prays.",
                  "Preparation.",
                  "B1",
                ],
                [
                  "The minister blesses and distributes bread and wine, and thanks is given.",
                  "Celebration.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-communion-20",
              "standard",
              "Which of these is NOT a correct understanding of communion?",
              mcq(
                [
                  "It remembers Jesus' sacrifice",
                  "It unites believers as one body",
                  "It is a holy sacrament",
                  "It is only a snack with no spiritual meaning",
                ],
                3,
              ),
              "It is only a snack with no spiritual meaning",
              [
                "Communion is far more than a snack — it is a holy act of remembrance and fellowship.",
                "Identify the wrong understanding.",
              ],
            ),
            q1(
              "cre6a-communion-21",
              "standard",
              "What does 'new covenant' mean in relation to communion?",
              mcq(
                [
                  "A promise only for the Old Testament",
                  "The new agreement God made through Jesus, sealed by His blood, which communion celebrates",
                  "A contract between churches",
                  "A new building for the church",
                ],
                1,
              ),
              "The new agreement God made through Jesus, sealed by His blood, which communion celebrates",
              [
                "At the Last Supper Jesus spoke of the new covenant in His blood.",
                "Recall the meaning of new covenant.",
              ],
            ),
            q1(
              "cre6a-communion-22",
              "advanced",
              "Evaluate the statement: 'Holy Communion is just a ritual — it has no real meaning for Christians today.'",
              mcq(
                [
                  "The statement is correct — it is only tradition",
                  "The statement is wrong — communion is a holy act that unites believers, renews faith and remembers Christ's sacrifice",
                  "The statement is wrong — communion is only for the Catholic church",
                  "The statement is correct only for adults",
                ],
                1,
              ),
              "The statement is wrong — communion is a holy act that unites believers, renews faith and remembers Christ's sacrifice",
              [
                "Communion has deep meaning: remembrance, unity, forgiveness and strengthened faith.",
                "Evaluate the claim.",
              ],
            ),
            bq({
              key: "cre6a-communion-23",
              difficulty: "advanced",
              prompt:
                "Discuss why different churches disagree about whether Christ is 'really present' in the communion elements, and what all churches agree on.",
              answer: text([
                "churches disagree on how christ is present — really in the elements or symbolically; all agree that communion is a holy remembrance of christ's body and blood given for us",
                "they disagree on real presence vs symbolism, but all agree communion remembers christ's sacrifice and unites believers",
              ]),
              finalAnswer:
                "Churches disagree on whether Christ is really present or symbolic, but all agree communion is a holy remembrance of His sacrifice",
              steps: [
                [
                  "They disagree on real presence versus symbolic remembrance.",
                  "The disagreement.",
                  "M1",
                ],
                [
                  "All agree it remembers Christ's sacrifice and unites believers.",
                  "The agreement.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-communion-24",
              "advanced",
              "A student says, 'I don't need to prepare my heart for communion; it is just bread and juice.' How would you respond using what you have learned?",
              mcq(
                [
                  "Agree — it is only bread and juice",
                  "Disagree — the bread and juice represent Christ's body and blood, and we must come with clean hearts after confessing sin",
                  "Agree — preparation is only for priests",
                  "Disagree — but only because the minister will be angry",
                ],
                1,
              ),
              "Disagree — the bread and juice represent Christ's body and blood, and we must come with clean hearts after confessing sin",
              [
                "Communion is holy; we must examine ourselves and confess sin before taking it.",
                "Give a faithful response.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "church-history-and-faith",
      title: "Church History and Faith",
      description:
        "Trace the history of the church, understand denominations, explore the New Testament letters, and learn to care for God's creation.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "church-history-and-denominations",
          title: "Church History and Denominations",
          summary:
            "Trace the spread of the church from Pentecost to Kenya and explain what denominations are.",
          lesson: {
            objectives: [
              "Recall key events in the history of the church",
              "Explain what a denomination is",
              "Describe the spread of Christianity to Kenya",
              "Appreciate the unity of the church despite differences",
            ],
            explanation: [
              "The church began at Pentecost, when the Holy Spirit came upon the disciples in Jerusalem and Peter preached the gospel. About 3,000 people believed and were baptised that day — the first church. Despite persecution, the gospel spread throughout the Roman Empire and beyond.",
              "Two major turning points shaped church history. In AD 313, the Edict of Milan allowed Christians to worship freely in the Roman Empire. In 1517, Martin Luther protested against abuses in the church by nailing his '95 Theses' to a church door, sparking the Protestant Reformation and the formation of many denominations.",
              "A denomination is a group of churches sharing the same name, beliefs and practices. Major denominations in Kenya include the Catholic Church, the Anglican Church (ACK), the Presbyterian Church of East Africa (PCEA), the Africa Inland Church (AIC), and many others. Each has its own history, traditions and way of worship.",
              "Christianity came to Kenya mainly through missionaries. The Anglican missionary Johann Ludwig Krapf arrived in 1844, followed by others. They built schools and churches, translated the Bible, and many Kenyans became Christians. Today the Kenyan church is large, diverse and growing — a sign of God's faithfulness to the Great Commission.",
            ],
            keyFacts: [
              {
                title: "Pentecost",
                statement:
                  "When the Holy Spirit came and the first church was born in Jerusalem (Acts 2).",
              },
              {
                title: "Edict of Milan",
                statement: "AD 313 — Roman Empire allowed Christians to worship freely.",
              },
              {
                title: "Reformation",
                statement:
                  "1517 — Martin Luther protested church abuses; many denominations formed.",
              },
              {
                title: "Denomination",
                statement:
                  "A group of churches sharing the same name, beliefs and practices.",
              },
            ],
            workedExample: {
              problem:
                "What is a denomination, and name two major denominations found in Kenya.",
              steps: [
                "A denomination is a group of churches sharing name, beliefs and practices.",
                "Kenyan examples: Catholic Church and Anglican Church (ACK).",
              ],
              answer:
                "A denomination is a group of churches sharing beliefs; examples in Kenya include the Catholic and Anglican churches",
            },
            commonMistakes: [
              "Thinking all churches are exactly the same",
              "Thinking denominations mean separate religions — they are all Christian",
              "Thinking Christianity began in Kenya — it began in Jerusalem at Pentecost",
            ],
            realLifeLink:
              "Kenya is one of the most Christian countries in Africa. Walk down any Kenyan street and you may see a Catholic church, an Anglican church, a PCEA church or an AIC church — all part of the one body of Christ.",
            diagrams: [timelineFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Denomination",
              statement:
                "A group of churches sharing the same name, beliefs and practices.",
            },
            {
              kind: "principle",
              title: "One church, many expressions",
              statement:
                "All denominations are part of the one body of Christ, even though they differ in practice.",
            },
            {
              kind: "principle",
              title: "Mission",
              statement:
                "The church grows because Christians obey Jesus' command to make disciples of all nations.",
            },
          ],
          questions: [
            q1(
              "cre6a-churchhistory-01",
              "foundation",
              "Where and when did the Christian church begin?",
              mcq(
                [
                  "In Rome in 1517",
                  "In Jerusalem at Pentecost, when the Holy Spirit came upon the disciples",
                  "In Nairobi in 1844",
                  "In Bethlehem at Jesus' birth",
                ],
                1,
              ),
              "In Jerusalem at Pentecost, when the Holy Spirit came upon the disciples",
              [
                "The church began at Pentecost in Jerusalem when the Spirit came (Acts 2).",
                "Recall the beginning of the church.",
              ],
            ),
            q1(
              "cre6a-churchhistory-02",
              "foundation",
              "Who preached the first sermon on the day of Pentecost?",
              mcq(["Paul", "Peter", "John the Baptist", "Luther"], 1),
              "Peter",
              [
                "Peter preached at Pentecost and about 3,000 people believed.",
                "Recall who preached.",
              ],
            ),
            q1(
              "cre6a-churchhistory-03",
              "foundation",
              "What happened at Pentecost that led to the birth of the church?",
              mcq(
                [
                  "Jesus was born",
                  "The Holy Spirit came upon the disciples and empowered them to preach",
                  "The Ten Commandments were given",
                  "The ark was built",
                ],
                1,
              ),
              "The Holy Spirit came upon the disciples and empowered them to preach",
              [
                "The Holy Spirit came at Pentecost, empowering the disciples to preach the gospel.",
                "Recall the event of Pentecost.",
              ],
            ),
            q1(
              "cre6a-churchhistory-04",
              "foundation",
              "What was the Edict of Milan (AD 313)?",
              mcq(
                [
                  "A law banning all churches",
                  "An order that allowed Christians to worship freely in the Roman Empire",
                  "The first Bible printed",
                  "A treaty between Israel and Egypt",
                ],
                1,
              ),
              "An order that allowed Christians to worship freely in the Roman Empire",
              [
                "The Edict of Milan ended persecution and allowed free Christian worship.",
                "Recall the Edict of Milan.",
              ],
            ),
            q1(
              "cre6a-churchhistory-05",
              "foundation",
              "Who started the Protestant Reformation in 1517?",
              mcq(["Martin Luther", "Pope Francis", "John Calvin only", "Nelson Mandela"], 0),
              "Martin Luther",
              [
                "Martin Luther nailed his 95 Theses in 1517, sparking the Reformation.",
                "Recall who began the Reformation.",
              ],
            ),
            q1(
              "cre6a-churchhistory-06",
              "foundation",
              "What is a denomination?",
              mcq(
                [
                  "A type of food",
                  "A group of churches sharing the same name, beliefs and practices",
                  "A foreign currency",
                  "A kind of school",
                ],
                1,
              ),
              "A group of churches sharing the same name, beliefs and practices",
              [
                "A denomination is a group of churches with shared name, beliefs and practices.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre6a-churchhistory-07",
              "foundation",
              "Which of these is a major Christian denomination in Kenya?",
              mcq(
                [
                  "The Catholic Church",
                  "The Anglican Church (ACK)",
                  "The Africa Inland Church (AIC)",
                  "All of the above",
                ],
                3,
              ),
              "All of the above",
              [
                "Catholic, Anglican (ACK) and AIC are all major denominations in Kenya.",
                "Identify Kenyan denominations.",
              ],
            ),
            q1(
              "cre6a-churchhistory-08",
              "foundation",
              "Which country did Christianity first reach through missionaries like Johann Ludwig Krapf?",
              mcq(
                [
                  "Tanzania first, then Kenya",
                  "Kenya, in 1844",
                  "Uganda first, then Kenya",
                  "Kenya in 1963",
                ],
                1,
              ),
              "Kenya, in 1844",
              [
                "Krapf and other missionaries brought Christianity to Kenya starting in 1844.",
                "Recall the mission to Kenya.",
              ],
            ),
            bq({
              key: "cre6a-churchhistory-09",
              difficulty: "foundation",
              prompt: "Name two major Christian denominations found in Kenya.",
              answer: text([
                "catholic church and anglican church (ack); presbyterian church of east africa (pcea) and africa inland church (aic)",
                "catholic, anglican, pcea, aic, pentecostal",
              ]),
              finalAnswer: "Any two: Catholic, Anglican (ACK), PCEA, AIC, Pentecostal",
              steps: [
                [
                  "Catholic Church and Anglican Church (ACK).",
                  "Two examples.",
                  "B1",
                ],
                [
                  "Also PCEA, AIC and others.",
                  "More examples accepted.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-churchhistory-10",
              "foundation",
              "What was Martin Luther's '95 Theses'?",
              mcq(
                [
                  "A list of 95 questions for a quiz",
                  "A document protesting abuses in the church, nailed to a church door in 1517",
                  "A book of psalms",
                  "A law passed by the government",
                ],
                1,
              ),
              "A document protesting abuses in the church, nailed to a church door in 1517",
              [
                "Luther's 95 Theses protested church abuses and began the Reformation.",
                "Recall the 95 Theses.",
              ],
            ),
            q1(
              "cre6a-churchhistory-11",
              "foundation",
              "How many people are believed to have been baptised on the day of Pentecost?",
              mcq(["About 12", "About 3,000", "About 100", "About 30"], 1),
              "About 3,000",
              [
                "About 3,000 people believed and were baptised at Pentecost.",
                "Recall the number.",
              ],
            ),
            bq({
              key: "cre6a-churchhistory-12",
              difficulty: "standard",
              prompt:
                "Explain why Christians were persecuted in the early centuries and how the church grew despite this.",
              answer: text([
                "early christians were persecuted because they refused to worship the roman emperor and gods; despite persecution the gospel spread as believers shared their faith and many became martyrs whose witness inspired others",
                "they were persecuted for refusing to worship roman gods; the church grew because believers bravely shared the gospel even under threat",
              ]),
              finalAnswer:
                "Persecution for refusing idolatry; the church grew through brave witness and martyrdom",
              steps: [
                [
                  "Early Christians were persecuted for refusing to worship Roman gods/emperor.",
                  "Reason for persecution.",
                  "M1",
                ],
                [
                  "The church grew through brave witness, even unto martyrdom.",
                  "How it grew.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-churchhistory-13",
              "standard",
              "What caused the Protestant Reformation?",
              mcq(
                [
                  "A war between countries",
                  "Protest against church abuses such as the selling of indulgences and practices Luther saw as wrong",
                  "A new king was crowned",
                  "The discovery of America",
                ],
                1,
              ),
              "Protest against church abuses such as the selling of indulgences and practices Luther saw as wrong",
              [
                "The Reformation began as a protest against abuses like indulgences and church practices.",
                "Recall the causes.",
              ],
            ),
            q1(
              "cre6a-churchhistory-14",
              "standard",
              "Why do different denominations exist if all are Christian?",
              mcq(
                [
                  "Because some churches are not really Christian",
                  "Because of historical disagreements over practices, beliefs and leadership, leading to separate groups",
                  "Because denominations are businesses",
                  "Because governments forced them to split",
                ],
                1,
              ),
              "Because of historical disagreements over practices, beliefs and leadership, leading to separate groups",
              [
                "Denominations formed from historical disagreements, yet all are part of Christ's body.",
                "Explain denominational differences.",
              ],
            ),
            bq({
              key: "cre6a-churchhistory-15",
              difficulty: "standard",
              prompt:
                "Name one difference you know between the Catholic Church and Protestant churches in Kenya.",
              answer: text([
                "catholics have a pope as head and use many rituals; protestants emphasise the bible alone and do not have a pope",
                "catholic church has the pope and sacraments like confession; protestant churches emphasise scripture and salvation by faith",
              ]),
              finalAnswer:
                "Catholics have the Pope and rich liturgy; Protestants emphasise Scripture and faith alone",
              steps: [
                [
                  "Catholics have a Pope and structured liturgy.",
                  "Catholic feature.",
                  "B1",
                ],
                [
                  "Protestants emphasise Scripture and faith, without a Pope.",
                  "Protestant feature.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-churchhistory-16",
              "standard",
              "What role did missionaries play in bringing Christianity to Kenya?",
              mcq(
                [
                  "They only built shops",
                  "They preached the gospel, built churches and schools, translated the Bible, and trained Kenyan church leaders",
                  "They came only to trade",
                  "They had no lasting impact",
                ],
                1,
              ),
              "They preached the gospel, built churches and schools, translated the Bible, and trained Kenyan church leaders",
              [
                "Missionaries preached, built churches and schools, and helped establish Kenyan churches.",
                "Recall the missionaries' role.",
              ],
            ),
            bq({
              key: "cre6a-churchhistory-17",
              difficulty: "standard",
              prompt:
                "Describe how the gospel spread from Jerusalem to the rest of the world in the early church.",
              answer: text([
                "after pentecost the disciples preached in jerusalem, then persecution scattered believers who carried the gospel to samaria, asia minor, europe and beyond; traders, soldiers and travellers spread it along roads and sea routes",
                "the gospel spread through preaching, persecution that scattered believers, and travellers carrying the message",
              ]),
              finalAnswer:
                "Through preaching, persecution scattering believers, and travellers spreading the gospel along trade and travel routes",
              steps: [
                [
                  "The gospel was preached in Jerusalem and Judea first.",
                  "First stage.",
                  "B1",
                ],
                [
                  "Persecution and travel spread it to Samaria, Asia, Europe and beyond.",
                  "Spread.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-churchhistory-18",
              "standard",
              "What is the 'East African Revival' that began in the 1930s?",
              mcq(
                [
                  "A political movement",
                  "A spiritual revival movement in East Africa that emphasised personal repentance, confession and the power of the Holy Spirit",
                  "A sports competition",
                  "A farming programme",
                ],
                1,
              ),
              "A spiritual revival movement in East Africa that emphasised personal repentance, confession and the power of the Holy Spirit",
              [
                "The East African Revival emphasised repentance, confession and the Holy Spirit's work.",
                "Recall the revival.",
              ],
            ),
            q1(
              "cre6a-churchhistory-19",
              "standard",
              "Study the flow of church history. Which event comes after Pentecost and before the Edict of Milan?",
              mcq(
                [
                  "The Reformation",
                  "Persecution of Christians and the spread of the gospel",
                  "The mission to Kenya",
                  "The printing of the Bible",
                ],
                1,
              ),
              "Persecution of Christians and the spread of the gospel",
              [
                "After Pentecost, persecution scattered believers who spread the gospel before Constantine's edict.",
                "Order the events.",
              ],
              flow(
                "The spread of the church",
                [
                  ["Pentecost", "The Holy Spirit came and the first church was born"],
                  ["?", "Christians were persecuted but the gospel spread"],
                  ["Edict of Milan", "Christians allowed to worship freely"],
                  ["Reformation", "Luther protested and denominations formed"],
                ],
                { caption: "Key events in church history" },
              ),
            ),
            bq({
              key: "cre6a-churchhistory-20",
              difficulty: "advanced",
              prompt:
                "Explain the relationship between 'the church' (one body) and 'denominations' (many groups).",
              answer: text([
                "the church is the one body of christ made up of all believers; denominations are groups within that body that share particular names, beliefs and practices",
                "all denominations together form the one church, the body of christ",
              ]),
              finalAnswer:
                "The church is the one body of Christ; denominations are groups within it sharing particular practices",
              steps: [
                [
                  "The church is the one body of Christ — all believers.",
                  "The unity.",
                  "M1",
                ],
                [
                  "Denominations are groups within that body with shared practices.",
                  "The diversity.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-churchhistory-21",
              "advanced",
              "Read the passage. What does the spread of the gospel teach us about God's plan for the world?",
              mcq(
                [
                  "God only cares about Jerusalem",
                  "God wants the gospel to reach every nation and people, as He promised Abraham",
                  "The gospel was meant only for Romans",
                  "Persecution stopped God's plan",
                ],
                1,
              ),
              "God wants the gospel to reach every nation and people, as He promised Abraham",
              [
                "The spread fulfils God's promise that all nations would be blessed through Abraham's seed.",
                "Infer the lesson.",
              ],
              passage(
                "prose",
                [
                  "After Pentecost, the gospel spread from Jerusalem to Judea, Samaria, and then to the Gentile world — to Europe, Africa and Asia. Despite persecution, the message of Jesus could not be stopped. By the time of the Edict of Milan in AD 313, Christianity had grown across the Roman Empire.",
                  "God's promise that all nations would be blessed was being fulfilled.",
                ],
                { title: "The gospel spreads" },
              ),
            ),
            q1(
              "cre6a-churchhistory-22",
              "standard",
              "Which Kenyan denomination has its roots in the Anglican missions, such as those of Johann Ludwig Krapf, that brought Christianity to Kenya?",
              mcq(
                [
                  "The Africa Inland Church only",
                  "The Anglican Church of Kenya (ACK)",
                  "A Pentecostal church",
                  "The Catholic Church only",
                ],
                1,
              ),
              "The Anglican Church of Kenya (ACK), with roots in Anglican missions like Krapf's",
              [
                "ACK has Anglican mission roots; Krapf was an Anglican missionary to Kenya.",
                "Recall Kenyan church history.",
              ],
            ),
            bq({
              key: "cre6a-churchhistory-23",
              difficulty: "advanced",
              prompt:
                "Evaluate the statement: 'Denominations divide the church, so all denominations are wrong.'",
              answer: text([
                "the statement is partly wrong — denominations arose from disagreements but all true christians belong to the one body of christ; differences in practice do not destroy the unity of the church",
                "denominations differ in practice but all are part of the one church of christ; unity is in christ, not in identical practices",
              ]),
              finalAnswer:
                "Denominations differ in practice but all are part of the one body of Christ; unity is found in Christ, not identical forms",
              steps: [
                [
                  "Denominations arose from historical disagreements over practice.",
                  "Why they exist.",
                  "M1",
                ],
                [
                  "All true believers belong to the one body of Christ regardless of denomination.",
                  "The unity that remains.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "cre6a-churchhistory-24",
              difficulty: "advanced",
              prompt:
                "How did the printing of the Bible and translation into local languages help the spread of Christianity in Africa and Kenya?",
              answer: text([
                "when the bible was translated into local languages people could read god's word themselves, leading to mass conversions and the growth of independent african churches; in kenya translations like lubukusu helped spread the gospel",
                "translation let ordinary people read the bible themselves, fuelling conversions and the growth of african-led churches",
              ]),
              finalAnswer:
                "Bible translation let people read God's word themselves, spreading Christianity and enabling African-led churches",
              steps: [
                [
                  "Translation made the Bible accessible to ordinary people.",
                  "Access.",
                  "M1",
                ],
                [
                  "This fuelled conversions and African-led church growth, including in Kenya.",
                  "Result.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "new-testament-letters",
          title: "New Testament Letters",
          summary:
            "Explore the letters (epistles) of the New Testament — who wrote them, to whom, and what they teach.",
          lesson: {
            objectives: [
              "Define what an epistle or letter is",
              "Identify major letters of the New Testament and their authors",
              "Explain the purposes of the letters",
              "Describe key themes in Paul's letters and the general epistles",
            ],
            explanation: [
              "The New Testament contains 27 books, of which 21 are letters or epistles — letters written to churches and individuals. Most were written by the apostle Paul, who was converted on the road to Damascus and became the 'apostle to the Gentiles'. Others were written by James, Peter, John and Jude.",
              "Paul wrote letters to churches he founded or cared for: Romans, 1 and 2 Corinthians, Galatians, Ephesians, Philippians, Colossians, 1 and 2 Thessalonians, and others. He also wrote to individuals like Timothy and Titus (his coworkers) and to Philemon about a runaway slave. Some letters, like Hebrews, have debated authorship.",
              "The letters had several purposes: to teach Christian doctrine, to correct errors and false teaching, to encourage believers facing persecution, to give practical advice for church life, and to greet and pray for the recipients. They are like pastoral letters from church leaders.",
              "Each letter has a theme. Romans explains justification by faith in Christ. 1 Corinthians deals with unity and love in the church. Galatians proclaims freedom in Christ and the fruit of the Spirit. James teaches that faith must show itself in good works. Hebrews (though possibly not by Paul) presents Jesus as the great high priest and final sacrifice. These letters still teach and guide Christians today.",
            ],
            keyFacts: [
              {
                title: "Epistle",
                statement: "A letter in the New Testament, written to churches or individuals.",
              },
              {
                title: "Paul",
                statement:
                  "Converted on the road to Damascus; wrote many New Testament letters.",
              },
              {
                title: "Romans",
                statement: "Explains justification by faith in Jesus Christ.",
              },
              {
                title: "General epistles",
                statement:
                  "Letters by James, Peter, John and Jude addressed to all believers.",
              },
            ],
            workedExample: {
              problem:
                "What is an epistle, and name two purposes the New Testament letters served.",
              steps: [
                "An epistle is a letter in the New Testament.",
                "Purposes: teaching doctrine, correcting errors, encouraging believers.",
              ],
              answer:
                "An epistle is a New Testament letter; purposes include teaching doctrine and correcting errors",
            },
            commonMistakes: [
              "Thinking the Gospels and letters are the same thing",
              "Thinking only Paul wrote New Testament letters",
              "Thinking the letters are irrelevant today — they still teach Christians",
            ],
            realLifeLink:
              "Kenyan churches read Paul's letters in Sunday services and Bible studies. Themes like 'the fruit of the Spirit' (Galatians 5) and 'love is patient' (1 Corinthians 13) are familiar to many Kenyan Christians.",
            diagrams: [lettersTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Epistle",
              statement:
                "A letter in the New Testament, written to churches or individuals to teach and encourage.",
            },
            {
              kind: "principle",
              title: "Scripture teaches",
              statement:
                "The letters teach doctrine, correct error and encourage believers — they remain God's word today.",
            },
            {
              kind: "principle",
              title: "Faith in action",
              statement:
                "James teaches that true faith shows itself in good works, not just words.",
            },
          ],
          questions: [
            q1(
              "cre6a-letters-01",
              "foundation",
              "What is an epistle?",
              mcq(
                [
                  "A type of bread",
                  "A letter in the New Testament written to churches or individuals",
                  "A hymn sung in church",
                  "A kind of prayer",
                ],
                1,
              ),
              "A letter in the New Testament written to churches or individuals",
              [
                "An epistle is a letter in the New Testament.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre6a-letters-02",
              "foundation",
              "How many books are in the New Testament?",
              mcq(["12", "21", "27", "39"], 2),
              "27",
              [
                "The New Testament has 27 books.",
                "Recall the number.",
              ],
            ),
            q1(
              "cre6a-letters-03",
              "foundation",
              "How many of the New Testament books are letters (epistles)?",
              mcq(["4", "10", "21", "27"], 2),
              "21",
              [
                "21 of the 27 New Testament books are epistles or letters.",
                "Recall the count.",
              ],
            ),
            q1(
              "cre6a-letters-04",
              "foundation",
              "Who wrote most of the New Testament letters?",
              mcq(["Peter", "Paul", "James", "Jude"], 1),
              "Paul",
              [
                "Paul wrote the majority of New Testament letters.",
                "Recall the main author.",
              ],
            ),
            q1(
              "cre6a-letters-05",
              "foundation",
              "Where was Paul converted to Christianity?",
              mcq(
                ["In Jerusalem",
                "On the road to Damascus",
                "In Rome",
                "On the road to Mombasa"],
                1,
              ),
              "On the road to Damascus",
              [
                "Paul was converted on the road to Damascus (Acts 9).",
                "Recall Paul's conversion.",
              ],
            ),
            q1(
              "cre6a-letters-06",
              "foundation",
              "Which of these is a letter Paul wrote to a whole church?",
              mcq(
                ["2 Timothy", "Romans", "Philemon", "Titus"],
                1,
              ),
              "Romans",
              [
                "Romans was written to the church in Rome; Timothy, Titus and Philemon were to individuals.",
                "Distinguish church letters from personal letters.",
              ],
            ),
            q1(
              "cre6a-letters-07",
              "foundation",
              "Which letter teaches that 'faith without works is dead'?",
              mcq(["Romans", "James", "Jude", "Hebrews"], 1),
              "James",
              [
                "James teaches that faith must show itself in good works.",
                "Recall the theme of James.",
              ],
            ),
            bq({
              key: "cre6a-letters-08",
              difficulty: "foundation",
              prompt: "Name two purposes of the New Testament letters.",
              answer: text([
                "to teach christian doctrine and to correct errors; to encourage believers and give practical advice for church life",
                "teaching doctrine, correcting errors, encouraging believers, giving advice",
              ]),
              finalAnswer:
                "To teach doctrine, correct errors, encourage believers and give practical advice",
              steps: [
                [
                  "To teach doctrine and correct errors.",
                  "Two purposes.",
                  "B1",
                ],
                [
                  "To encourage believers and give practical advice.",
                  "More purposes.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-letters-09",
              "foundation",
              "Who wrote the general epistles like James, 1 Peter, 1 John and Jude?",
              mcq(
                [
                  "Only Paul",
                  "James, Peter, John and Jude (not Paul)",
                  "Only Matthew",
                  "No one knows",
                ],
                1,
              ),
              "James, Peter, John and Jude (not Paul)",
              [
                "The general epistles were written by James, Peter, John and Jude.",
                "Recall the authors.",
              ],
            ),
            q1(
              "cre6a-letters-10",
              "foundation",
              "What is the main theme of the letter to the Romans?",
              mcq(
                [
                  "How to build boats",
                  "Justification by faith in Jesus Christ",
                  "The history of Israel only",
                  "How to farm",
                ],
                1,
              ),
              "Justification by faith in Jesus Christ",
              [
                "Romans explains that we are justified (made right with God) by faith in Christ.",
                "Recall the theme of Romans.",
              ],
            ),
            q1(
              "cre6a-letters-11",
              "foundation",
              "What is the main theme of the letter to the Galatians?",
              mcq(
                [
                  "Freedom in Christ and the fruit of the Spirit",
                  "How to sail ships",
                  "The law of Moses only",
                  "Cooking recipes",
                ],
                0,
              ),
              "Freedom in Christ and the fruit of the Spirit",
              [
                "Galatians proclaims freedom in Christ and lists the fruit of the Spirit.",
                "Recall the theme of Galatians.",
              ],
            ),
            bq({
              key: "cre6a-letters-12",
              difficulty: "standard",
              prompt:
                "Explain what 'justification by faith' means as taught in Romans.",
              answer: text([
                "justification by faith means we are made right with god not by our own good works but by trusting in jesus christ and his sacrifice",
                "we are declared righteous before god through faith in christ, not by earning it through works",
              ]),
              finalAnswer:
                "Justification by faith means we are made right with God through faith in Christ, not by our own works",
              steps: [
                [
                  "We cannot earn righteousness by our works.",
                  "The problem.",
                  "M1",
                ],
                [
                  "Faith in Christ makes us right with God.",
                  "The solution.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-letters-13",
              "standard",
              "What is the famous passage about love found in 1 Corinthians 13?",
              mcq(
                [
                  "The Ten Commandments",
                  "'Love is patient, love is kind...' — a description of true Christian love",
                  "The genealogy of Jesus",
                  "The story of creation",
                ],
                1,
              ),
              "'Love is patient, love is kind...' — a description of true Christian love",
              [
                "1 Corinthians 13 describes love as patient, kind, not envious or boastful.",
                "Recall the passage.",
              ],
            ),
            bq({
              key: "cre6a-letters-14",
              difficulty: "standard",
              prompt:
                "Describe Paul's conversion on the road to Damascus and its effect on his life.",
              answer: text([
                "paul was travelling to damascus to persecute christians when the risen jesus appeared to him; he was blinded, then healed, and became a follower of christ and a great missionary and writer of letters",
                "jesus appeared to paul on the road to damascus, paul believed and became the apostle to the gentiles",
              ]),
              finalAnswer:
                "Jesus appeared to Paul on the road to Damascus; Paul believed and became a missionary and letter-writer",
              steps: [
                [
                  "Paul met the risen Jesus on the road to Damascus and believed.",
                  "The conversion.",
                  "B1",
                ],
                [
                  "He became the apostle to the Gentiles and wrote many letters.",
                  "The result.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-letters-15",
              "standard",
              "How did Paul usually write his letters?",
              mcq(
                [
                  "He wrote them all himself with a pen",
                  "He often dictated them to a secretary (like Tertius in Romans 16:22)",
                  "He never wrote anything",
                  "He spoke them on the radio",
                ],
                1,
              ),
              "He often dictated them to a secretary (like Tertius in Romans 16:22)",
              [
                "Paul often dictated letters to secretaries, e.g., Tertius wrote Romans for him.",
                "Recall how the letters were written.",
              ],
            ),
            q1(
              "cre6a-letters-16",
              "advanced",
              "What is the difference between the Gospels and the epistles?",
              mcq(
                [
                  "There is no difference",
                  "The Gospels tell the story of Jesus' life; the epistles are letters teaching doctrine and encouraging believers",
                  "The Gospels are letters and the epistles are stories",
                  "The epistles are only in the Old Testament",
                ],
                1,
              ),
              "The Gospels tell the story of Jesus' life; the epistles are letters teaching doctrine and encouraging believers",
              [
                "Gospels narrate Jesus' life; epistles are letters teaching and encouraging.",
                "Distinguish the genres.",
              ],
            ),
            bq({
              key: "cre6a-letters-17",
              difficulty: "standard",
              prompt:
                "Explain why the New Testament letters are still important for Christians today.",
              answer: text([
                "the letters teach christian doctrine, correct errors, encourage believers and give practical guidance for church life; they are part of god's word and still guide christians",
                "they are god's word teaching doctrine, correcting error and encouraging believers in every age",
              ]),
              finalAnswer:
                "The letters are God's word that teaches doctrine, corrects error and guides believers today",
              steps: [
                [
                  "They teach doctrine and correct errors.",
                  "Teaching role.",
                  "B1",
                ],
                [
                  "They encourage and guide believers today as part of Scripture.",
                  "Guiding role.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-letters-18",
              "standard",
              "Study the table. Which letter teaches that faith must show itself in good works?",
              mcq(["Romans", "James", "Philippians", "Colossians"], 1),
              "James",
              [
                "James teaches that faith without works is dead.",
                "Recall the theme of James.",
              ],
              table(
                ["Book of the New Testament", "Main theme"],
                [
                  ["Romans", "Justification by faith in Jesus Christ"],
                  ["1 Corinthians", "Unity, love and orderly worship in the church"],
                  ["Galatians", "Freedom in Christ and the fruit of the Spirit"],
                  ["?", "Faith must show itself in good works"],
                ],
                "New Testament letters and their themes",
              ),
            ),
            q1(
              "cre6a-letters-19",
              "standard",
              "What does 'the fruit of the Spirit' listed in Galatians 5 include?",
              mcq(
                [
                  "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control",
                  "Apples, oranges and bananas",
                  "Money, houses and cars",
                  "Only 'love' and nothing else",
                ],
                0,
              ),
              "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control",
              [
                "The fruit of the Spirit includes love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control.",
                "Recall the fruit of the Spirit.",
              ],
            ),
            bq({
              key: "cre6a-letters-20",
              difficulty: "standard",
              prompt:
                "Explain the difference between epistles written to churches and those written to individuals.",
              answer: text([
                "epistles to churches like romans and corinthians address whole congregations; epistles to individuals like timothy, titus and philemon give personal pastoral advice to coworkers or members",
                "church letters teach whole congregations; personal letters like timothy and titus advise individuals",
              ]),
              finalAnswer:
                "Church epistles address congregations; personal epistles (Timothy, Titus, Philemon) advise individuals",
              steps: [
                [
                  "Church epistles (Romans, Corinthians) address whole churches.",
                  "One category.",
                  "B1",
                ],
                [
                  "Personal epistles (Timothy, Titus, Philemon) address individuals.",
                  "Other category.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-letters-21",
              "standard",
              "Read the passage. What does Paul call himself and why?",
              mcq(
                [
                  "A teacher of the law",
                  "A servant of Jesus Christ, called to be an apostle to the Gentiles",
                  "A Roman soldier",
                  "A fisherman",
                ],
                1,
              ),
              "A servant of Jesus Christ, called to be an apostle to the Gentiles",
              [
                "Paul calls himself a servant of Christ and apostle to the Gentiles.",
                "Recall Paul's self-description.",
              ],
              passage(
                "prose",
                [
                  "Paul, a servant of Christ Jesus, called to be an apostle, set apart for the gospel of God. He writes to the churches to explain the righteousness that comes through faith in Jesus Christ.",
                  "Paul saw himself as a servant and messenger of Christ.",
                ],
                { title: "Paul writes" },
              ),
            ),
            q1(
              "cre6a-letters-22",
              "standard",
              "Which of these is NOT a New Testament letter?",
              mcq(
                ["Romans", "Revelation", "James", "Hebrews"],
                1,
              ),
              "Revelation",
              [
                "Revelation is an apocalypse (prophecy), not a letter; Romans, James and Hebrews are letters.",
                "Identify the non-letter.",
              ],
            ),
            bq({
              key: "cre6a-letters-23",
              difficulty: "advanced",
              prompt:
                "Compare Paul's letters with the general epistles (James, Peter, John, Jude) in terms of authorship and audience.",
              answer: text([
                "paul's letters were written by paul to specific churches and individuals he founded or served; the general epistles were written by james, peter, john and jude to all believers everywhere",
                "paul wrote to specific churches; the general epistles by james, peter, john and jude addressed all believers",
              ]),
              finalAnswer:
                "Paul wrote to specific churches; the general epistles were by James, Peter, John and Jude to all believers",
              steps: [
                [
                  "Paul's letters went to specific churches and individuals.",
                  "Pauline letters.",
                  "M1",
                ],
                [
                  "General epistles by James, Peter, John and Jude addressed all believers.",
                  "General epistles.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-letters-24",
              "advanced",
              "A classmate says, 'The New Testament letters are old and do not apply to us today.' How would you respond?",
              mcq(
                [
                  "Agree — they are outdated",
                  "Disagree — they are part of God's word, teaching doctrine, correcting error and guiding believers in every age including ours",
                  "Agree — only the Gospels matter today",
                  "Disagree — but only because they are interesting stories",
                ],
                1,
              ),
              "Disagree — they are part of God's word, teaching doctrine, correcting error and guiding believers in every age including ours",
              [
                "The letters remain Scripture, teaching and guiding Christians today.",
                "Give a faithful answer.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "stewards-of-creation",
          title: "Stewards of God's Creation",
          summary:
            "Learn that humans are called to care for God's creation as responsible stewards.",
          lesson: {
            objectives: [
              "Recall that God created the world and called humans to care for it",
              "Define stewardship and dominion",
              "Identify ways Christians can care for creation",
              "Apply creation care in Kenyan context",
            ],
            explanation: [
              "Genesis 1-2 teaches that God created the heavens, the earth, all living things, and finally humans in His own image. He gave humans a special responsibility: 'The Lord God took the man and put him in the Garden of Eden to work it and take care of it' (Genesis 2:15). This is stewardship — caring for something that belongs to someone else.",
              "Humans have 'dominion' over creation, but this does not mean we can destroy or waste it. Dominion means responsible rule — caring for the earth, animals and resources as God's trustees. The earth belongs to the Lord (Psalm 24:1); we are caretakers, not owners.",
              "Sadly, humans often fail in this duty through pollution, deforestation, overfishing and waste. In Kenya, this affects forests (like the Mau Forest), rivers and lakes (like Lake Victoria), wildlife (like elephants and rhinos) and even water supplies in cities like Nairobi.",
              "Christians are called to be good stewards. This means planting trees, reducing waste, conserving water and energy, protecting animals, and teaching others to care for creation. Caring for God's world is an act of worship and obedience to the Creator.",
            ],
            keyFacts: [
              {
                title: "Stewardship",
                statement:
                  "Caring for something that belongs to God as His responsible trustee.",
              },
              {
                title: "Dominion",
                statement:
                  "Responsible rule over creation — caring for it, not destroying it.",
              },
              {
                title: "Image of God",
                statement: "Humans are made in God's image and called to represent Him in caring for creation.",
              },
              {
                title: "Psalm 24:1",
                statement: "'The earth is the Lord's, and everything in it.'",
              },
            ],
            workedExample: {
              problem:
                "What does it mean that humans are 'stewards' of God's creation, and give one practical way to show this.",
              steps: [
                "Stewards care for what belongs to God — we are trustees, not owners.",
                "Practical example: plant trees or reduce plastic waste.",
              ],
              answer:
                "Stewards care for God's creation as trustees; example: plant trees and reduce waste",
            },
            commonMistakes: [
              "Thinking dominion means we can use nature however we like",
              "Thinking only adults can care for creation — children can too",
              "Thinking caring for creation is optional, not part of discipleship",
            ],
            realLifeLink:
              "Many Kenyan churches now have 'creation care' or 'green church' programmes — planting trees on Sundays, cleaning rivers and teaching environmental stewardship. Schools also run 'green school' and tree-planting activities.",
            diagrams: [creationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Stewardship",
              statement:
                "Caring for God's creation as His responsible trustee, not as owner.",
            },
            {
              kind: "principle",
              title: "Creation belongs to God",
              statement:
                "The earth and all that is in it belong to the Lord — we are caretakers.",
            },
            {
              kind: "principle",
              title: "Worship through care",
              statement:
                "Caring for creation is an act of worship and obedience to the Creator.",
            },
          ],
          questions: [
            q1(
              "cre6a-stewardship-01",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Plant trees and stop cutting them down carelessly",
                  "Burn all the forests for firewood",
                  "Dump waste in rivers",
                  "Hunt all the animals",
                ],
                0,
              ),
              "Plant trees and stop cutting them down carelessly",
              [
                "Caring for trees means planting and protecting forests.",
                "Recall how to care for trees.",
              ],
              table(
                ["Gift of creation", "How Christians care for it"],
                [
                  ["Trees and forests", "Plant trees and stop cutting them down carelessly"],
                  ["Rivers and water", "?"],
                  ["Animals", "Treat animals kindly and protect their habitats"],
                ],
                "Caring for God's creation",
              ),
            ),
            q1(
              "cre6a-stewardship-02",
              "foundation",
              "According to Genesis, what did God command humans to do in the Garden of Eden?",
              mcq(
                [
                  "Destroy the garden",
                  "Work it and take care of it",
                  "Sell the garden",
                  "Ignore the garden",
                ],
                1,
              ),
              "Work it and take care of it",
              [
                "God put humans in Eden 'to work it and take care of it' (Genesis 2:15).",
                "Recall God's command.",
              ],
            ),
            q1(
              "cre6a-stewardship-03",
              "foundation",
              "In whose image did God create humans?",
              mcq(["In the image of animals", "In His own image", "In the image of angels only", "In no image"], 1),
              "In His own image",
              [
                "Humans are made in God's own image (Genesis 1:27).",
                "Recall the creation of humans.",
              ],
            ),
            q1(
              "cre6a-stewardship-04",
              "foundation",
              "What does 'dominion' over creation mean?",
              mcq(
                [
                  "We can destroy nature as we please",
                  "Responsible rule — caring for creation as God's trustees",
                  "We own the earth",
                  "We can ignore animals",
                ],
                1,
              ),
              "Responsible rule — caring for creation as God's trustees",
              [
                "Dominion means responsible rule, not destructive ownership.",
                "Recall the meaning of dominion.",
              ],
            ),
            q1(
              "cre6a-stewardship-05",
              "foundation",
              "What does Psalm 24:1 say about the earth?",
              mcq(
                [
                  "The earth belongs to humans",
                  "The earth is the Lord's, and everything in it",
                  "The earth is empty",
                  "The earth belongs to the government",
                ],
                1,
              ),
              "The earth is the Lord's, and everything in it",
              [
                "Psalm 24:1 declares that the earth and all in it belong to the Lord.",
                "Recall the verse.",
              ],
            ),
            q1(
              "cre6a-stewardship-06",
              "foundation",
              "What is stewardship?",
              mcq(
                [
                  "Owning property",
                  "Caring for something that belongs to God as His responsible trustee",
                  "A type of tax",
                  "A church position only",
                ],
                1,
              ),
              "Caring for something that belongs to God as His responsible trustee",
              [
                "Stewardship is caring for what belongs to God as His trustee.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre6a-stewardship-07",
              "foundation",
              "Which of these is an example of pollution harming creation?",
              mcq(
                [
                  "Planting trees",
                  "Dumping plastic waste into rivers and lakes",
                  "Saving water",
                  "Protecting animals",
                ],
                1,
              ),
              "Dumping plastic waste into rivers and lakes",
              [
                "Dumping waste pollutes water and harms animals and people.",
                "Identify pollution.",
              ],
            ),
            bq({
              key: "cre6a-stewardship-08",
              difficulty: "foundation",
              prompt: "State two ways Christians can care for God's creation.",
              answer: text([
                "planting trees and reducing waste; conserving water and protecting animals",
                "plant trees, stop pollution, save water, protect animals",
              ]),
              finalAnswer:
                "Planting trees, reducing waste, conserving water and protecting animals",
              steps: [
                [
                  "Plant trees and reduce waste/pollution.",
                  "Two ways.",
                  "B1",
                ],
                [
                  "Conserve water and protect animals.",
                  "More ways.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-stewardship-09",
              "foundation",
              "Why should Christians care for the environment?",
              mcq(
                [
                  "Because it is fashionable",
                  "Because creation belongs to God and caring for it is obedience and worship",
                  "Because the government forces them",
                  "Because it makes money",
                ],
                1,
              ),
              "Because creation belongs to God and caring for it is obedience and worship",
              [
                "Creation belongs to God; caring for it is worship and obedience.",
                "Recall the reason.",
              ],
            ),
            q1(
              "cre6a-stewardship-10",
              "foundation",
              "Which Kenyan natural feature is threatened by deforestation and pollution?",
              mcq(
                ["Only the city buildings",
                "The Mau Forest, Lake Victoria and wildlife like elephants",
                "Only the roads",
                "Only the schools",
                ],
                1,
              ),
              "The Mau Forest, Lake Victoria and wildlife like elephants",
              [
                "Kenyan forests, lakes and wildlife face threats from deforestation and pollution.",
                "Identify Kenyan environmental concerns.",
              ],
            ),
            q1(
              "cre6a-stewardship-11",
              "foundation",
              "What does 'image of God' mean for how humans treat creation?",
              mcq(
                [
                  "Humans can do whatever they want",
                  "Humans represent God and should care for creation as He would",
                  "Humans are more important than God",
                  "Humans should ignore creation",
                ],
                1,
              ),
              "Humans represent God and should care for creation as He would",
              [
                "Made in God's image, humans should reflect His care for creation.",
                "Recall the implication.",
              ],
            ),
            bq({
              key: "cre6a-stewardship-12",
              difficulty: "standard",
              prompt:
                "Explain what stewardship means and why humans are called to be stewards of creation.",
              answer: text([
                "stewardship means caring for something that belongs to someone else; humans are stewards because god created the world and gave us responsibility to care for it as his trustees",
                "we are stewards because the earth belongs to god and he appointed humans to care for it",
              ]),
              finalAnswer:
                "Stewardship is caring for God's creation as His trustees because the earth belongs to the Lord",
              steps: [
                [
                  "Stewardship means caring for what belongs to another (God).",
                  "Definition.",
                  "M1",
                ],
                [
                  "God created the world and gave humans responsibility to care for it.",
                  "Why we are stewards.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-stewardship-13",
              "standard",
              "Why is dominion over creation NOT a licence to destroy it?",
              mcq(
                [
                  "Because dominion means we can destroy nature",
                  "Because dominion means responsible rule as God's trustees, not ownership — we must care for it",
                  "Because nature is more important than humans",
                  "Because there are no rules",
                ],
                1,
              ),
              "Because dominion means responsible rule as God's trustees, not ownership — we must care for it",
              [
                "Dominion is responsible rule, not destructive ownership; we are accountable to God.",
                "Clarify dominion.",
              ],
            ),
            bq({
              key: "cre6a-stewardship-14",
              difficulty: "standard",
              prompt:
                "Describe two effects of pollution on the Kenyan environment.",
              answer: text([
                "pollution of rivers and lakes harms fish and people who drink the water; deforestation causes soil erosion, floods and loss of wildlife habitats; plastic waste clogs drains and harms animals",
                "polluted water harms health; deforestation causes erosion and floods; plastic harms animals",
              ]),
              finalAnswer:
                "Polluted water harms health; deforestation causes erosion and floods; plastic waste harms animals",
              steps: [
                [
                  "Pollution of water harms fish and human health.",
                  "One effect.",
                  "B1",
                ],
                [
                  "Deforestation causes erosion and floods; plastic harms animals.",
                  "Another effect.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-stewardship-15",
              "advanced",
              "How can a school show Christian stewardship of creation?",
              mcq(
                [
                  "By littering the compound",
                  "By planting trees, recycling waste, saving water and keeping the school clean",
                  "By burning rubbish openly",
                  "By wasting paper",
                ],
                1,
              ),
              "By planting trees, recycling waste, saving water and keeping the school clean",
              [
                "Schools can plant trees, recycle, save water and keep clean as stewardship.",
                "Give practical school actions.",
              ],
            ),
            bq({
              key: "cre6a-stewardship-16",
              difficulty: "standard",
              prompt:
                "Explain how caring for creation is an act of worship.",
              answer: text([
                "creation belongs to god and reflects his wisdom and beauty; caring for it shows love and obedience to the creator, just as we honour god in worship",
                "caring for god's creation honours him as creator and is part of worshipping him",
              ]),
              finalAnswer:
                "Caring for creation honours God as Creator and is an act of worship and obedience",
              steps: [
                [
                  "Creation belongs to God and reflects His wisdom.",
                  "Why it honours God.",
                  "M1",
                ],
                [
                  "Caring for it shows love and obedience to the Creator.",
                  "Worship aspect.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-stewardship-17",
              "standard",
              "Read the passage. What responsibility did God give humans at creation?",
              mcq(
                [
                  "To destroy the earth",
                  "To work the garden and take care of it — to be responsible stewards",
                  "To ignore the animals",
                  "To only eat and sleep",
                ],
                1,
              ),
              "To work the garden and take care of it — to be responsible stewards",
              [
                "God put humans in Eden to work it and take care of it.",
                "Recall the mandate.",
              ],
              passage(
                "prose",
                [
                  "The Lord God took the man and put him in the Garden of Eden to work it and take care of it. God gave humans responsibility over all the animals and the earth.",
                  "This responsibility is called stewardship.",
                ],
                { title: "Caring for the garden" },
              ),
            ),
            q1(
              "cre6a-stewardship-18",
              "standard",
              "Which of these is a harmful practice toward creation?",
              mcq(
                [
                  "Planting trees",
                  "Overfishing until fish disappear and cutting forests without replanting",
                  "Saving water",
                  "Protecting wildlife",
                ],
                1,
              ),
              "Overfishing until fish disappear and cutting forests without replanting",
              [
                "Overfishing and deforestation without replanting harm creation.",
                "Identify harmful practices.",
              ],
            ),
            bq({
              key: "cre6a-stewardship-19",
              difficulty: "standard",
              prompt:
                "Describe what 'green church' or 'creation care' programmes do in Kenyan churches.",
              answer: text([
                "they plant trees, clean rivers and environments, teach members about caring for creation, and organise activities like tree-planting on sundays",
                "planting trees, cleaning the environment, and teaching environmental stewardship",
              ]),
              finalAnswer:
                "Green church programmes plant trees, clean the environment and teach creation care",
              steps: [
                [
                  "They plant trees and clean the environment.",
                  "Actions.",
                  "B1",
                ],
                [
                  "They teach members about creation care and stewardship.",
                  "Teaching.",
                  "B1",
                ],
              ],
            }),
            q1(
              "cre6a-stewardship-20",
              "standard",
              "Why is it important to protect animals as part of stewardship?",
              mcq(
                [
                  "Because animals are more important than humans",
                  "Because animals are part of God's creation and we are responsible for their welfare and habitats",
                  "Because it is only for zoos",
                  "Because animals have no value",
                ],
                1,
              ),
              "Because animals are part of God's creation and we are responsible for their welfare and habitats",
              [
                "Animals are part of creation; we must protect their welfare and habitats.",
                "Recall the responsibility.",
              ],
            ),
            q1(
              "cre6a-stewardship-21",
              "standard",
              "Study the table. Which action best shows stewardship of rivers and water?",
              mcq(
                [
                  "Dumping waste into the river",
                  "Avoiding polluting rivers and saving clean water",
                  "Washing clothes in the river with chemicals",
                  "Ignoring water conservation",
                ],
                1,
              ),
              "Avoiding polluting rivers and saving clean water",
              [
                "Stewardship of water means not polluting and conserving it.",
                "Choose the right action.",
              ],
              table(
                ["Gift of creation", "How Christians care for it"],
                [
                  ["Trees and forests", "Plant trees and protect forests"],
                  ["Rivers and water", "?"],
                  ["Animals", "Treat animals kindly and protect habitats"],
                  ["Soil and land", "Stop erosion and farm carefully"],
                ],
                "Caring for God's creation",
              ),
            ),
            bq({
              key: "cre6a-stewardship-22",
              difficulty: "advanced",
              prompt:
                "Evaluate the statement: 'Since God gave humans dominion over creation, we may use its resources however we please.'",
              answer: text([
                "the statement is wrong — dominion means responsible rule as god's trustees, not unlimited ownership; we must care for creation and be accountable to god for how we treat it",
                "dominion is responsible care, not a licence to destroy; we are accountable to god",
              ]),
              finalAnswer:
                "Wrong — dominion means responsible stewardship, not a licence to destroy; we are accountable to God",
              steps: [
                [
                  "Dominion means responsible rule as God's trustees, not ownership.",
                  "Correct meaning.",
                  "M1",
                ],
                [
                  "We must care for creation and are accountable to God.",
                  "Accountability.",
                  "A1",
                ],
              ],
            }),
            q1(
              "cre6a-stewardship-23",
              "advanced",
              "Design a simple 'creation care' plan a class could carry out for one month.",
              mcq(
                [
                  "Do nothing",
                  "Plant trees on school grounds, start recycling paper and plastic, and save water by fixing leaks",
                  "Burn all rubbish",
                  "Only talk about it without acting",
                ],
                1,
              ),
              "Plant trees on school grounds, start recycling paper and plastic, and save water by fixing leaks",
              [
                "A good plan includes planting trees, recycling and conserving water.",
                "Choose practical actions.",
              ],
            ),
            bq({
              key: "cre6a-stewardship-24",
              difficulty: "advanced",
              prompt:
                "How does Christian stewardship of creation relate to the Christian value of 'love your neighbour'?",
              answer: text([
                "pollution and environmental damage harm neighbours — especially the poor who depend on clean water, fertile soil and healthy animals; caring for creation is therefore an act of love for our neighbours",
                "damaging creation harms neighbours who rely on clean water and land; caring for it is loving our neighbours",
              ]),
              finalAnswer:
                "Caring for creation protects neighbours who depend on clean water, soil and animals — it is loving our neighbour",
              steps: [
                [
                  "Environmental damage harms neighbours, especially the poor.",
                  "The link.",
                  "M1",
                ],
                [
                  "Caring for creation is therefore an act of neighbourly love.",
                  "Application.",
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
