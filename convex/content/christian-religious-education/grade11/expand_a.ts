import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 Christian Religious Education — expansion strand A.
 * Covers topics NOT in the base grade 11 strands: the apostle Paul and
 * his letters, justification by grace, eschatology (the last things),
 * Christian ethics and apologetics, and church history with Kenya's
 * socio-economic challenges. Question keys are prefixed "cre11a-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const paulTable = table(
  ["Event or fact", "Detail"],
  [
    ["Birth name", "Saul of Tarsus"],
    ["Birthplace", "Tarsus, a Roman city in modern-day Turkey"],
    ["Teacher", "Gamaliel, a respected Pharisee"],
    ["Before conversion", "Persecuted the early Christians"],
    ["Conversion", "Met the risen Jesus on the road to Damascus"],
    ["Craft", "Tentmaker"],
  ],
  "Key facts about the apostle Paul",
);

const journeysFlow = flow(
  "Paul's missionary journeys",
  [
    ["First journey", "Cyprus and southern Galatia with Barnabas"],
    ["Jerusalem Council", "Gentiles freed from circumcision requirements"],
    ["Second journey", "Asia Minor and Greece with Silas"],
    ["Third journey", "Ephesus and further travels, about three years"],
    ["Rome", "Prisoner under house arrest; preached to all who came"],
  ],
  { caption: "The spread of Paul's gospel ministry" },
);

const graceTable = table(
  ["Doctrine", "Meaning", "Key passage"],
  [
    ["Sin", "Falling short of God's standard", "Romans 3:23"],
    ["Grace", "God's unmerited favour", "Ephesians 2:8"],
    ["Faith", "Trusting God and believing in Christ", "Romans 5:1"],
    ["Justification", "Declared righteous through faith", "Romans 5:1"],
    ["Sanctification", "Growing in holiness after conversion", "1 Thessalonians 4:3"],
  ],
  "Salvation doctrines in Paul's letters",
);

const endTimesTable = table(
  ["Event", "What it means"],
  [
    ["Second Coming", "Jesus returns in glory to judge the world"],
    ["Rapture", "Believers caught up to meet the Lord in the air"],
    ["Great Tribulation", "Time of severe suffering before Christ's return"],
    ["Armageddon", "Final battle between good and evil"],
    ["New heaven and earth", "God renews all creation for eternity"],
  ],
  "Key events of the end times",
);

const historyTable = table(
  ["Event", "Year", "Significance"],
  [
    ["Pentecost", "c. AD 33", "Birth of the church"],
    ["Edict of Milan", "AD 313", "Christianity legalised in the Roman Empire"],
    ["Great Schism", "AD 1054", "Split between Eastern and Western churches"],
    ["Reformation", "AD 1517", "Protest against church abuses; denominations arise"],
    ["Mission to Kenya", "From AD 1844", "Protestant and Catholic missions arrive"],
  ],
  "Major events in church history",
);

/* ------------------------------------------------------------------ */
/* Strand: Pauline Epistles and Christian Hope                        */
/* ------------------------------------------------------------------ */

export const cre11ExpandA: StrandSeed = {
  slug: "pauline-epistles-and-christian-hope",
  title: "Pauline Epistles and Christian Hope",
  subStrands: [
    {
      slug: "paul-and-his-letters",
      title: "Paul and His Letters",
      description:
        "Study the life, conversion and missionary journeys of the apostle Paul and the message of his letters.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "life-and-mission-of-paul",
          title: "Life and Mission of Paul",
          summary:
            "Trace the life of Saul of Tarsus — his conversion on the Damascus road, his three missionary journeys and his writings.",
          lesson: {
            objectives: [
              "Describe Paul's background before his conversion",
              "Explain the events of Paul's conversion on the Damascus road",
              "Summarise Paul's three missionary journeys",
              "Explain why Paul is called the apostle to the Gentiles",
            ],
            explanation: [
              "Paul was born Saul of Tarsus, a Roman citizen and a Pharisee trained under the respected teacher Gamaliel. He was zealous for the Jewish law and initially persecuted the early Christian church, even consenting to the stoning of Stephen.",
              "On the road to Damascus, the risen Jesus appeared to Saul in a bright light and said, 'Saul, Saul, why do you persecute me?' Saul was blinded and led to Damascus, where Ananias prayed for him and he received his sight. Saul was baptised, took the name Paul and began preaching that Jesus is the Son of God.",
              "Paul made three great missionary journeys. On the first he travelled with Barnabas through Cyprus and southern Galatia. After the Jerusalem Council, he journeyed with Silas through Asia Minor and into Greece. On the third journey he spent about three years based at Ephesus. He was later arrested and taken to Rome, where he lived under house arrest yet continued to preach.",
              "Paul supported his ministry by tentmaking and wrote many of the New Testament letters — Romans, Corinthians, Galatians, Ephesians and others. Because he carried the gospel to non-Jews (Gentiles) across the Roman world, he is called the apostle to the Gentiles.",
            ],
            keyFacts: [
              {
                title: "Paul's birth name",
                statement: "Saul of Tarsus, a Roman citizen born in modern Turkey.",
              },
              {
                title: "Paul's teacher",
                statement: "Gamaliel, a respected Pharisee.",
              },
              {
                title: "Conversion",
                statement: "Met the risen Jesus on the road to Damascus; healed by Ananias.",
              },
              {
                title: "Craft",
                statement: "Tentmaker — Paul supported himself while preaching.",
              },
              {
                title: "Title",
                statement: "Apostle to the Gentiles.",
              },
            ],
            workedExample: {
              problem:
                "Describe what happened to Paul on the road to Damascus.",
              steps: [
                "A bright light flashed and the risen Jesus spoke to Saul.",
                "Saul was blinded and led to Damascus where Ananias healed him.",
                "He was baptised, renamed Paul and began preaching Christ.",
              ],
              answer:
                "Paul met the risen Jesus, was blinded, healed by Ananias and converted to preach the gospel",
            },
            commonMistakes: [
              "Confusing Paul with Peter — Peter was a fisherman; Paul was a tentmaker and former persecutor",
              "Thinking Paul was born a Christian — he first persecuted the church",
              "Believing Paul made only one journey — he made three major journeys",
            ],
            realLifeLink:
              "Kenyan Christians honour Paul as the greatest missionary; many churches are named after him and his letters are central to preaching.",
            diagrams: [paulTable, journeysFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Apostle to the Gentiles",
              statement:
                "Paul, called by Christ to take the gospel to non-Jewish people across the Roman world.",
            },
            {
              kind: "principle",
              title: "Conversion",
              statement:
                "God can transform even a fierce enemy of the church into its greatest preacher.",
            },
            {
              kind: "principle",
              title: "Self-support",
              statement:
                "Paul modelled hard work by tentmaking while serving the gospel.",
            },
          ],
          questions: [
            q1(
              "cre11a-paul-01",
              "foundation",
              "What was the apostle Paul's name before his conversion?",
              mcq(["Simon Peter", "Saul of Tarsus", "James the Just", "John Mark"], 1),
              "Saul of Tarsus",
              [
                "Paul was born Saul of Tarsus and renamed after conversion.",
                "Recall Paul's original name.",
              ],
            ),
            q1(
              "cre11a-paul-02",
              "foundation",
              "In which city was Paul born?",
              mcq(["Jerusalem", "Antioch", "Tarsus", "Ephesus"], 2),
              "Tarsus",
              [
                "Paul was born in Tarsus, a Roman city.",
                "Recall the birthplace.",
              ],
            ),
            q1(
              "cre11a-paul-03",
              "foundation",
              "Who was Paul's teacher in Jerusalem?",
              mcq(["Peter", "Gamaliel", "Stephen", "Barnabas"], 1),
              "Gamaliel",
              [
                "Paul studied under Gamaliel, a respected Pharisee.",
                "Recall his teacher.",
              ],
            ),
            q1(
              "cre11a-paul-04",
              "foundation",
              "What did Paul do before he became a Christian?",
              mcq(
                [
                  "He was a fisherman",
                  "He was a tentmaker only",
                  "He persecuted the early Christians",
                  "He was a Roman governor",
                ],
                2,
              ),
              "He persecuted the early Christians",
              [
                "Before conversion, Saul persecuted the church, even at Stephen's stoning.",
                "Recall his former activity.",
              ],
            ),
            q1(
              "cre11a-paul-05",
              "foundation",
              "On which road did the risen Jesus appear to Paul?",
              mcq(["Road to Jericho", "Road to Damascus", "Road to Rome", "Road to Ephesus"], 1),
              "Road to Damascus",
              [
                "Jesus appeared to Saul on the road to Damascus.",
                "Recall the conversion setting.",
              ],
            ),
            q1(
              "cre11a-paul-06",
              "foundation",
              "What happened to Paul immediately after meeting Jesus on the road?",
              mcq(
                ["He was healed at once", "He fell blind", "He began preaching", "He was arrested"],
                1,
              ),
              "He fell blind",
              [
                "Paul was struck blind and led to Damascus for healing.",
                "Recall the immediate result.",
              ],
            ),
            q1(
              "cre11a-paul-07",
              "foundation",
              "Who prayed for Paul and healed his blindness?",
              mcq(["Peter", "Stephen", "Ananias", "Barnabas"], 2),
              "Ananias",
              [
                "Ananias came to Paul and healed his sight.",
                "Recall who healed Paul.",
              ],
            ),
            q1(
              "cre11a-paul-08",
              "foundation",
              "What was Paul's trade or craft?",
              mcq(["Carpenter", "Tentmaker", "Fisherman", "Scribe"], 1),
              "Tentmaker",
              [
                "Paul worked as a tentmaker to support his ministry.",
                "Recall his occupation.",
              ],
            ),
            q1(
              "cre11a-paul-09",
              "foundation",
              "How many major missionary journeys did Paul make?",
              mcq(["One", "Two", "Three", "Five"], 2),
              "Three",
              [
                "Paul made three major missionary journeys.",
                "Recall the number of journeys.",
              ],
            ),
            q1(
              "cre11a-paul-10",
              "standard",
              "Who accompanied Paul on his first missionary journey?",
              mcq(["Silas", "Barnabas", "Timothy", "Luke"], 1),
              "Barnabas",
              [
                "Paul and Barnabas made the first journey together.",
                "Recall the companion.",
              ],
            ),
            q1(
              "cre11a-paul-11",
              "standard",
              "Which decision at the Jerusalem Council freed Gentiles from a requirement?",
              mcq(
                [
                  "Gentiles must keep all Jewish laws",
                  "Gentiles were not required to be circumcised",
                  "Gentiles could not be baptised",
                  "Gentiles had to live in Jerusalem",
                ],
                1,
              ),
              "Gentiles were not required to be circumcised",
              [
                "The Council ruled Gentile believers need not be circumcised.",
                "Recall the Council's decision.",
              ],
            ),
            q1(
              "cre11a-paul-12",
              "standard",
              "Who joined Paul on his second missionary journey?",
              mcq(["Barnabas", "Mark only", "Silas", "Apollos"], 2),
              "Silas",
              [
                "Silas accompanied Paul on the second journey.",
                "Recall the second-journey companion.",
              ],
            ),
            q1(
              "cre11a-paul-13",
              "standard",
              "About how long did Paul stay at Ephesus during his third journey?",
              mcq(["Three months", "About three years", "One week", "Ten days"], 1),
              "About three years",
              [
                "Paul was based at Ephesus for about three years.",
                "Recall the Ephesus stay.",
              ],
            ),
            q1(
              "cre11a-paul-14",
              "standard",
              "Why was Paul taken to Rome?",
              mcq(
                [
                  "He was invited to preach there",
                  "He was arrested and taken as a prisoner",
                  "He went to study medicine",
                  "He fled persecution in Jerusalem",
                ],
                1,
              ),
              "He was arrested and taken as a prisoner",
              [
                "Paul was arrested and brought to Rome as a prisoner.",
                "Recall why Paul went to Rome.",
              ],
            ),
            q1(
              "cre11a-paul-15",
              "standard",
              "What was Paul's main message to the Gentiles?",
              mcq(
                [
                  "They must obey all Jewish laws",
                  "Salvation comes through faith in Jesus Christ",
                  "They must be circumcised",
                  "They must return to Jerusalem",
                ],
                1,
              ),
              "Salvation comes through faith in Jesus Christ",
              [
                "Paul preached salvation through faith in Christ alone.",
                "Recall his central message.",
              ],
            ),
            q1(
              "cre11a-paul-16",
              "standard",
              "How did Paul support himself while preaching?",
              mcq(
                [
                  "He lived off church donations only",
                  "He worked as a tentmaker",
                  "He sold books",
                  "He begged in the streets",
                ],
                1,
              ),
              "He worked as a tentmaker",
              [
                "Paul tentmade to support his ministry.",
                "Recall his self-support.",
              ],
            ),
            q1(
              "cre11a-paul-17",
              "standard",
              "What is Paul best known for writing?",
              mcq(["The Gospels", "The Acts only", "Many New Testament letters", "The book of Genesis"], 2),
              "Many New Testament letters",
              [
                "Paul wrote Romans, Corinthians, Galatians and other letters.",
                "Recall his writings.",
              ],
            ),
            q1(
              "cre11a-paul-18",
              "standard",
              "What title is Paul given because of his mission to non-Jews?",
              mcq(
                ["Apostle to the Jews",
                "Apostle to the Gentiles",
                "Prophet of Israel",
                "King of the Romans"],
                1,
              ),
              "Apostle to the Gentiles",
              [
                "Paul is called the apostle to the Gentiles.",
                "Recall his title.",
              ],
            ),
            bq({
              key: "cre11a-paul-19",
              difficulty: "advanced",
              prompt:
                "Explain why Paul is called the apostle to the Gentiles.",
              answer: text([
                "Paul carried the gospel to non-Jewish people across the Roman world and taught that salvation is by faith, not by keeping Jewish laws",
                "he preached the gospel to Gentiles and freed them from Jewish ceremonial requirements",
              ]),
              finalAnswer:
                "Because he took the gospel to Gentiles across the Roman world and taught salvation by faith",
              steps: [
                ["Identify his mission", "Carried gospel to non-Jews.", "M1"],
                ["Explain significance", "Salvation by faith for all nations.", "A1"],
              ],
              notes: ["Accept any answer linking Paul to Gentile mission and faith."],
            }),
            bq({
              key: "cre11a-paul-20",
              difficulty: "advanced",
              prompt:
                "How did Paul's Roman citizenship help him during his trials?",
              answer: text([
                "as a Roman citizen he could appeal to Caesar and have his case heard by the emperor, which led him to Rome",
                "his citizenship protected his rights and allowed him to appeal to Caesar",
              ]),
              finalAnswer:
                "His citizenship let him appeal to Caesar, so his case went to Rome",
              steps: [
                ["Recall his status", "Paul was a Roman citizen.", "M1"],
                ["Explain the benefit", "Right to appeal to Caesar.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-paul-21",
              difficulty: "advanced",
              prompt:
                "Discuss how Paul's tentmaking relates to Christian teaching on work.",
              answer: text([
                "Paul modelled honest labour — he worked to support himself rather than depend entirely on others; Christians should value work as honourable and not be idle",
                "it shows work is honourable and Christians should support themselves honestly",
              ]),
              finalAnswer:
                "Paul modelled honest self-support through work, teaching that labour is honourable",
              steps: [
                ["State the example", "Paul worked as a tentmaker.", "M1"],
                ["Draw the lesson", "Work is honourable; do not be idle.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-paul-22",
              difficulty: "advanced",
              prompt:
                "Evaluate the significance of Paul's conversion for the spread of Christianity.",
              answer: text([
                "it transformed a persecutor into the greatest missionary; his letters and journeys carried the gospel across the Roman world and shaped Christian doctrine",
                "a persecutor became the chief apostle to Gentiles, spreading the gospel widely",
              ]),
              finalAnswer:
                "His conversion turned a persecutor into Christianity's greatest missionary and shaped the faith worldwide",
              steps: [
                ["Before conversion", "He persecuted the church.", "M1"],
                ["After conversion", "He spread the gospel widely and wrote key doctrine.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-paul-23",
              difficulty: "advanced",
              prompt:
                "How should modern Christians respond to critics who say Paul distorted the teachings of Jesus?",
              answer: text([
                "by studying Paul's letters alongside the Gospels, recognising that Paul applied Jesus' message to new contexts; genuine dialogue and careful reading show continuity, not distortion",
                "examine the evidence in Scripture and engage critics respectfully rather than dismiss them",
              ]),
              finalAnswer:
                "Study the evidence carefully, engage critics respectfully and show Paul's teaching continues Jesus' message",
              steps: [
                ["Acknowledge the question", "It is a serious claim needing study.", "M1"],
                ["Give the response", "Careful study shows continuity; engage respectfully.", "A1"],
              ],
              notes: ["Accept thoughtful, scripture-based answers."],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "justification-by-grace",
          title: "Justification by Grace",
          summary:
            "Explain the doctrines of sin, grace, faith and justification taught in Paul's letters.",
          lesson: {
            objectives: [
              "Define sin, grace, faith and justification",
              "Explain why salvation cannot be earned by works",
              "Distinguish justification from sanctification",
              "Apply Paul's teaching to daily Christian life",
            ],
            explanation: [
              "Paul teaches that all human beings have sinned and fall short of God's glory (Romans 3:23). Sin separates people from God, and no amount of good works can remove it. This is the bad news that makes the gospel necessary.",
              "The good news is grace — God's unmerited favour. Ephesians 2:8 says salvation is by grace through faith, and it is not a result of works, so that no one can boast. Faith means trusting God and believing that Jesus Christ died for our sins and rose again.",
              "Justification is God's declaration that a believer is righteous, not because of anything they have done, but because of what Christ has done. It is received by faith alone. After justification, the Holy Spirit works in the believer to produce sanctification — growth in holiness and good works as fruit, not as the basis of salvation.",
              "This doctrine frees believers from both pride and despair. No one can earn salvation, yet everyone who believes receives it freely. Good works follow as evidence of faith, showing gratitude to God rather than trying to purchase His favour.",
            ],
            keyFacts: [
              {
                title: "Sin",
                statement: "All have sinned and fall short of God's glory (Romans 3:23).",
              },
              {
                title: "Grace",
                statement: "God's unmerited favour given freely to sinners.",
              },
              {
                title: "Justification",
                statement: "Declared righteous before God through faith in Christ.",
              },
              {
                title: "Sanctification",
                statement: "The lifelong work of the Spirit making believers holy.",
              },
              {
                title: "Fruit of the Spirit",
                statement: "Love, joy, peace, patience and other virtues (Galatians 5:22).",
              },
            ],
            workedExample: {
              problem:
                "Explain the difference between justification and sanctification.",
              steps: [
                "Justification is God's instant declaration that a believer is righteous through faith.",
                "Sanctification is the lifelong process of growing in holiness through the Spirit.",
              ],
              answer:
                "Justification is being declared righteous by faith; sanctification is the ongoing growth in holiness",
            },
            commonMistakes: [
              "Thinking good works earn salvation — they are fruit of faith, not its basis",
              "Confusing justification with sanctification — one is declaration, the other is growth",
              "Believing only perfect people can be justified — justification is for sinners who believe",
            ],
            realLifeLink:
              "Kenyan churches preach justification by faith through Paul's letters; this doctrine comforts believers who feel they can never be good enough.",
            diagrams: [graceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Grace",
              statement: "God's unmerited favour given freely to sinners.",
            },
            {
              kind: "definition",
              title: "Justification",
              statement:
                "God's declaration that a believer is righteous through faith in Christ.",
            },
            {
              kind: "principle",
              title: "Faith alone",
              statement:
                "Salvation is received by faith, not earned by works, so no one can boast.",
            },
            {
              kind: "principle",
              title: "Good works follow",
              statement:
                "Good works are the fruit of genuine faith, not the price of salvation.",
            },
          ],
          questions: [
            q1(
              "cre11a-grace-01",
              "foundation",
              "What does the word 'grace' mean?",
              mcq(
                ["God's punishment for sin", "God's unmerited favour", "A church ceremony", "A religious law"],
                1,
              ),
              "God's unmerited favour",
              [
                "Grace is God's unmerited favour given freely.",
                "Recall the meaning of grace.",
              ],
            ),
            q1(
              "cre11a-grace-02",
              "foundation",
              "According to Romans 3:23, what has every human being done?",
              mcq(
                ["Earned salvation", "Sinned and fallen short of God's glory", "Been justified", "Kept the law perfectly"],
                1,
              ),
              "Sinned and fallen short of God's glory",
              [
                "Romans 3:23 says all have sinned.",
                "Recall the verse.",
              ],
            ),
            q1(
              "cre11a-grace-03",
              "foundation",
              "What does justification mean?",
              mcq(
                [
                  "Being made physically perfect",
                  "Being declared righteous before God through faith",
                  "Joining a church",
                  "Being forgiven of all future sins automatically",
                ],
                1,
              ),
              "Being declared righteous before God through faith",
              [
                "Justification is God's declaration of righteousness through faith.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre11a-grace-04",
              "foundation",
              "Faith, in Paul's teaching, means:",
              mcq(
                ["Doing many good works", "Trusting God and believing in Christ", "Keeping all the laws", "Being born into a church"],
                1,
              ),
              "Trusting God and believing in Christ",
              [
                "Faith is trusting God and believing in Jesus Christ.",
                "Recall the meaning of faith.",
              ],
            ),
            q1(
              "cre11a-grace-05",
              "foundation",
              "Which verse says salvation is by grace through faith?",
              mcq(["John 3:16", "Ephesians 2:8", "Genesis 1:1", "Psalm 23:1"], 1),
              "Ephesians 2:8",
              [
                "Ephesians 2:8 teaches salvation by grace through faith.",
                "Recall the key verse.",
              ],
            ),
            q1(
              "cre11a-grace-06",
              "foundation",
              "Who wrote most of the New Testament letters on justification?",
              mcq(["Peter", "John", "Paul", "James only"], 2),
              "Paul",
              [
                "Paul's letters (Romans, Galatians) teach justification.",
                "Recall the author.",
              ],
            ),
            q1(
              "cre11a-grace-07",
              "foundation",
              "Can good works earn a person salvation?",
              mcq(
                ["Yes, if enough are done", "No, salvation is by grace through faith", "Only for the rich", "Only for church leaders"],
                1,
              ),
              "No, salvation is by grace through faith",
              [
                "Works cannot earn salvation; it is by grace through faith.",
                "Recall the doctrine.",
              ],
            ),
            q1(
              "cre11a-grace-08",
              "foundation",
              "What is sanctification?",
              mcq(
                ["Being declared righteous instantly", "Growing in holiness after conversion", "Being forgiven once", "Joining the church"],
                1,
              ),
              "Growing in holiness after conversion",
              [
                "Sanctification is the lifelong growth in holiness.",
                "Recall the meaning.",
              ],
            ),
            q1(
              "cre11a-grace-09",
              "foundation",
              "The fruit of the Spirit listed in Galatians 5 includes:",
              mcq(
                ["Wealth and power", "Love, joy and peace", "Anger and envy", "Pride and greed"],
                1,
              ),
              "Love, joy and peace",
              [
                "Galatians 5:22 lists love, joy, peace and more.",
                "Recall the fruit.",
              ],
            ),
            q1(
              "cre11a-grace-10",
              "standard",
              "Explain what justification by faith means.",
              mcq(
                [
                  "God declares a believer righteous because of faith in Christ, not works",
                  "God makes a person perfect instantly",
                  "A person earns salvation by good deeds",
                  "A church ceremony makes a person saved",
                ],
                0,
              ),
              "God declares a believer righteous because of faith in Christ, not works",
              [
                "Justification is declaration of righteousness through faith in Christ.",
                "Recall and explain the doctrine.",
              ],
            ),
            q1(
              "cre11a-grace-11",
              "standard",
              "What is the difference between justification and sanctification?",
              mcq(
                [
                  "They mean the same thing",
                  "Justification is declaration of righteousness; sanctification is growth in holiness",
                  "Justification is for Jews only",
                  "Sanctification happens once at baptism",
                ],
                1,
              ),
              "Justification is declaration of righteousness; sanctification is growth in holiness",
              [
                "Justification is instant declaration; sanctification is lifelong growth.",
                "Compare the two doctrines.",
              ],
            ),
            q1(
              "cre11a-grace-12",
              "standard",
              "What does the 'body of Christ' metaphor in 1 Corinthians 12 teach?",
              mcq(
                [
                  "Christians are physically one body",
                  "All believers are members of one body with different gifts serving each other",
                  "Only apostles belong to Christ",
                  "The church is a building",
                ],
                1,
              ),
              "All believers are members of one body with different gifts serving each other",
              [
                "The church is one body; members have different gifts but serve together.",
                "Recall the metaphor.",
              ],
            ),
            q1(
              "cre11a-grace-13",
              "standard",
              "What does Romans 8:1 mean by 'no condemnation'?",
              mcq(
                [
                  "Christians are never judged",
                  "Believers in Christ are not condemned because He bore their punishment",
                  "No one will be punished for sin",
                  "Judgement was cancelled",
                ],
                1,
              ),
              "Believers in Christ are not condemned because He bore their punishment",
              [
                "Through Christ, believers face no condemnation.",
                "Explain the verse.",
              ],
            ),
            q1(
              "cre11a-grace-14",
              "standard",
              "What is the role of good works after justification?",
              mcq(
                [
                  "They earn salvation",
                  "They are the fruit of faith showing gratitude to God",
                  "They replace faith",
                  "They are optional and meaningless",
                ],
                1,
              ),
              "They are the fruit of faith showing gratitude to God",
              [
                "Good works follow faith as evidence and gratitude, not as payment.",
                "Recall the role of works.",
              ],
            ),
            q1(
              "cre11a-grace-15",
              "standard",
              "What does 'adoption' mean in Romans 8:15?",
              mcq(
                [
                  "Being taken into a family legally",
                  "Believers becoming children of God through the Spirit",
                  "Joining a denomination",
                  "Being baptised as an adult",
                ],
                1,
              ),
              "Believers becoming children of God through the Spirit",
              [
                "Adoption means believers become God's children through the Spirit.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-grace-16",
              "standard",
              "In Galatians, what freedom does Christ give believers?",
              mcq(
                [
                  "Freedom to sin without consequence",
                  "Freedom from the condemnation of the law through faith",
                  "Freedom from all responsibility",
                  "Freedom to ignore God",
                ],
                1,
              ),
              "Freedom from the condemnation of the law through faith",
              [
                "Christ frees believers from law's condemnation through faith.",
                "Recall the freedom in Christ.",
              ],
            ),
            q1(
              "cre11a-grace-17",
              "standard",
              "Who does Paul use as the example of justification by faith?",
              mcq(["Moses", "Abraham", "David", "Solomon"], 1),
              "Abraham",
              [
                "Paul cites Abraham in Romans 4 as justified by faith.",
                "Recall the example.",
              ],
            ),
            q1(
              "cre11a-grace-18",
              "standard",
              "What does Romans 6:11 mean by being 'dead to sin but alive to God'?",
              mcq(
                [
                  "Believers no longer sin at all",
                  "Believers are freed from sin's power and live for God",
                  "Believers die physically",
                  "Sin has no effect on anyone",
                ],
                1,
              ),
              "Believers are freed from sin's power and live for God",
              [
                "Union with Christ frees believers from sin's dominion.",
                "Explain the verse.",
              ],
            ),
            q1(
              "cre11a-grace-19",
              "advanced",
              "How does 1 Corinthians 13 relate to the doctrine of justification by grace?",
              mcq(
                [
                  "It teaches that love replaces faith",
                  "It shows that without love, even great faith is empty; love is the mark of genuine grace",
                  "It says works are more important than faith",
                  "It contradicts Paul's teaching",
                ],
                1,
              ),
              "It shows that without love, even great faith is empty; love is the mark of genuine grace",
              [
                "Paul teaches that love is the greatest evidence of true faith and grace.",
                "Relate love to grace.",
              ],
            ),
            bq({
              key: "cre11a-grace-20",
              difficulty: "advanced",
              prompt:
                "Explain how justification by grace counters both pride and despair.",
              answer: text([
                "it removes pride because salvation cannot be earned, and removes despair because it is freely given to all who believe regardless of past failures",
                "no one can boast since it is not earned, yet anyone can receive it by faith",
              ]),
              finalAnswer:
                "Grace removes pride (nothing to earn) and despair (freely given to all who believe)",
              steps: [
                ["Address pride", "Salvation cannot be earned, so no boasting.", "M1"],
                ["Address despair", "It is freely given to all who believe.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-grace-21",
              difficulty: "advanced",
              prompt:
                "How should a Christian who has committed a serious sin respond in light of justification by grace?",
              answer: text([
                "repent sincerely, believe that Christ's sacrifice covers the sin, receive forgiveness and restore relationship with God and others; do not wallow in despair nor think works can erase it",
                "repent, trust in Christ's forgiveness and seek reconciliation",
              ]),
              finalAnswer:
                "Repent, trust Christ's forgiveness, restore relationship with God and others",
              steps: [
                ["Repentance", "Turn from sin and confess.", "M1"],
                ["Faith and restoration", "Trust Christ's forgiveness and reconcile.", "A1"],
              ],
              notes: ["Accept answers combining repentance, faith and reconciliation."],
            }),
            bq({
              key: "cre11a-grace-22",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that 'faith without works is dead' (James 2:26) in relation to Paul's teaching on justification.",
              answer: text([
                "James and Paul are not contradictory: Paul teaches justification is by faith alone, while James shows genuine faith necessarily produces works as evidence; works demonstrate faith but do not earn salvation",
                "faith saves, but real faith shows itself in good works — the two complement each other",
              ]),
              finalAnswer:
                "Paul: salvation by faith alone; James: genuine faith produces works as proof — they complement each other",
              steps: [
                ["State Paul's view", "Justification by faith alone.", "M1"],
                ["State James's view and reconcile", "Works evidence genuine faith; they do not earn salvation.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-grace-23",
              difficulty: "advanced",
              prompt:
                "How does the doctrine of justification by grace shape a Christian's attitude toward success and failure?",
              answer: text([
                "success does not make one more accepted by God and failure does not remove God's love; identity rests in Christ's work, freeing believers from pride in achievement and shame in failure",
                "identity is in Christ, not performance — neither success nor failure changes God's acceptance",
              ]),
              finalAnswer:
                "Identity rests in Christ's finished work, freeing believers from pride and shame",
              steps: [
                ["Success", "Does not earn God's acceptance.", "M1"],
                ["Failure", "Does not remove God's love; identity is in Christ.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "eschatology",
      title: "Eschatology — The Last Things",
      description:
        "Study the Christian hope of Christ's return, the resurrection, judgement and eternal life.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "the-second-coming-and-end-times",
          title: "The Second Coming and End Times",
          summary:
            "Explain the signs of the end times, the Second Coming of Christ and Christian readiness.",
          lesson: {
            objectives: [
              "Define eschatology and the Second Coming",
              "Identify the signs of the end times",
              "Describe events associated with Christ's return",
              "Explain why Christians must be ready for the end times",
            ],
            explanation: [
              "Eschatology is the study of the last things — the final events of history when God completes His plan. Christians believe Jesus will return in glory, often called the Second Coming or Parousia, to judge the world and establish His eternal kingdom.",
              "Jesus Himself described signs of the end times in Matthew 24 and Mark 13: wars and rumours of wars, earthquakes, famines, persecution of believers, false prophets and the gospel preached to all nations. He warned that no one knows the day or hour, so believers must always be ready.",
              "Key events associated with the end times include the Great Tribulation (a time of severe suffering), the Second Coming of Christ in power and glory, the resurrection of the dead, the final judgement and the renewal of all creation. Some Christians also believe in a millennium — a thousand-year reign of Christ described in Revelation 20.",
              "Eschatology is not meant to frighten but to encourage. Believers are called to watchfulness, holy living, mission and hope. The Parable of the Ten Virgins and the Sheep and the Goats teach that readiness means living faithfully in the present.",
            ],
            keyFacts: [
              {
                title: "Eschatology",
                statement: "The study of the last things and final events of history.",
              },
              {
                title: "Second Coming",
                statement: "Jesus' return in glory to judge the world and establish His kingdom.",
              },
              {
                title: "Signs",
                statement: "Wars, earthquakes, famines, false prophets, gospel to all nations.",
              },
              {
                title: "No one knows",
                statement: "'Of that day and hour no one knows' (Matthew 24:36).",
              },
              {
                title: "Readiness",
                statement: "Watchfulness, holy living and mission until Christ returns.",
              },
            ],
            workedExample: {
              problem:
                "What does the Parable of the Ten Virgins teach about the end times?",
              steps: [
                "Five wise virgins had oil; five foolish did not.",
                "Only the prepared entered the wedding feast — readiness matters.",
              ],
              answer:
                "Christians must be spiritually prepared and live faithfully because no one knows when Christ will return",
            },
            commonMistakes: [
              "Setting dates for Christ's return — Jesus said no one knows the day or hour",
              "Thinking earthquakes and wars always mean the end is near — they are general signs",
              "Believing eschatology is only for the future — it should shape present living",
            ],
            realLifeLink:
              "Kenyan Christians look forward to Christ's return with hope; funeral services often comfort mourners with the promise of resurrection.",
            diagrams: [endTimesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Eschatology",
              statement: "The study of the last things — final events of history.",
            },
            {
              kind: "definition",
              title: "Second Coming",
              statement:
                "The return of Jesus Christ in glory to judge the world.",
            },
            {
              kind: "principle",
              title: "Readiness",
              statement:
                "Because no one knows the day or hour, believers must always be ready.",
            },
          ],
          questions: [
            q1(
              "cre11a-esch-01",
              "foundation",
              "What does 'eschatology' mean?",
              mcq(
                ["Study of angels", "Study of the last things", "Study of church history", "Study of prophecy only"],
                1,
              ),
              "Study of the last things",
              [
                "Eschatology is the study of the last things and final events.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre11a-esch-02",
              "foundation",
              "What is the Second Coming?",
              mcq(
                [
                  "Jesus' birth in Bethlehem",
                  "Jesus' return in glory to judge the world",
                  "The founding of the church",
                  "Paul's conversion",
                ],
                1,
              ),
              "Jesus' return in glory to judge the world",
              [
                "The Second Coming is Christ's glorious return.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-esch-03",
              "foundation",
              "Which of these is a sign of the end times mentioned by Jesus?",
              mcq(
                [
                  "New inventions every day",
                  "Wars, earthquakes and famines",
                  "Increased rainfall",
                  "More churches being built",
                ],
                1,
              ),
              "Wars, earthquakes and famines",
              [
                "Jesus listed wars, earthquakes and famines as signs.",
                "Recall the signs.",
              ],
            ),
            q1(
              "cre11a-esch-04",
              "foundation",
              "What is the millennium?",
              mcq(
                [
                  "A thousand-year reign of Christ described in Revelation 20",
                  "A period of one thousand days",
                  "A church building in Rome",
                  "A type of baptism",
                ],
                0,
              ),
              "A thousand-year reign of Christ described in Revelation 20",
              [
                "The millennium is a thousand-year reign in Revelation 20.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-esch-05",
              "foundation",
              "What is Armageddon?",
              mcq(
                [
                  "A mountain in Kenya",
                  "The final battle between good and evil",
                  "A type of prayer",
                  "The first church council",
                ],
                1,
              ),
              "The final battle between good and evil",
              [
                "Armageddon is the final battle described in Revelation.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-esch-06",
              "foundation",
              "What does the word 'rapture' refer to in Christian teaching?",
              mcq(
                [
                  "Being caught up to meet the Lord in the air",
                  "Being taken to heaven against one's will",
                  "A type of church service",
                  "The destruction of the earth",
                ],
                0,
              ),
              "Being caught up to meet the Lord in the air",
              [
                "The rapture refers to believers being caught up to meet Christ.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-esch-07",
              "foundation",
              "What did Jesus say about knowing the day or hour of His return?",
              mcq(
                [
                  "It will be announced in advance",
                  "No one knows the day or hour",
                  "Only apostles know",
                  "It is in the newspaper",
                ],
                1,
              ),
              "No one knows the day or hour",
              [
                "Matthew 24:36 says no one knows the day or hour.",
                "Recall the teaching.",
              ],
            ),
            q1(
              "cre11a-esch-08",
              "foundation",
              "The Parable of the Ten Virgins teaches that Christians should be:",
              mcq(["Rich", "Prepared and ready", "Famous", "Angry"], 1),
              "Prepared and ready",
              [
                "The parable teaches readiness for Christ's return.",
                "Recall the parable's lesson.",
              ],
            ),
            q1(
              "cre11a-esch-09",
              "foundation",
              "What is the Great Tribulation?",
              mcq(
                [
                  "A period of severe suffering before Christ's return",
                  "A type of baptism",
                  "The first missionary journey",
                  "A church building",
                ],
                0,
              ),
              "A period of severe suffering before Christ's return",
              [
                "The Great Tribulation is a time of severe suffering.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-esch-10",
              "standard",
              "Name two signs of the end times mentioned by Jesus.",
              mcq(
                [
                  "More rainfall and good harvests",
                  "Wars and earthquakes",
                  "New inventions and technology",
                  "Increased church attendance",
                ],
                1,
              ),
              "Wars and earthquakes",
              [
                "Wars and earthquakes are signs Jesus mentioned.",
                "Recall the signs.",
              ],
            ),
            q1(
              "cre11a-esch-11",
              "standard",
              "What does the Parable of the Sheep and the Goats teach about judgement?",
              mcq(
                [
                  "All people are treated the same",
                  "Christ judges people by how they treated the needy",
                  "Only sheep are saved",
                  "Judgement is only for animals",
                ],
                1,
              ),
              "Christ judges people by how they treated the needy",
              [
                "The parable shows judgement based on treatment of the needy.",
                "Recall the parable.",
              ],
            ),
            q1(
              "cre11a-esch-12",
              "standard",
              "What happens at the Second Coming according to Christian teaching?",
              mcq(
                [
                  "Only the dead are raised",
                  "Resurrection, judgement and renewal of creation",
                  "The church is destroyed",
                  "Nothing changes",
                ],
                1,
              ),
              "Resurrection, judgement and renewal of creation",
              [
                "At Christ's return: resurrection, judgement and new creation.",
                "Recall the events.",
              ],
            ),
            q1(
              "cre11a-esch-13",
              "standard",
              "What does 'watch therefore' mean in eschatology?",
              mcq(
                [
                  "Look out the window",
                  "Stay alert and live faithfully because Christ may return anytime",
                  "Watch television",
                  "Observe other people",
                ],
                1,
              ),
              "Stay alert and live faithfully because Christ may return anytime",
              [
                "Watchfulness means living ready for Christ's return.",
                "Explain the command.",
              ],
            ),
            q1(
              "cre11a-esch-14",
              "standard",
              "What is the role of the Holy Spirit in the end times?",
              mcq(
                [
                  "He causes wars",
                  "He convicts people of sin and guides believers",
                  "He replaces Jesus",
                  "He is inactive",
                ],
                1,
              ),
              "He convicts people of sin and guides believers",
              [
                "The Spirit convicts and guides in the end times.",
                "Recall the Spirit's role.",
              ],
            ),
            q1(
              "cre11a-esch-15",
              "standard",
              "What is the Antichrist?",
              mcq(
                [
                  "An angel of God",
                  "A deceptive opponent of Christ described in prophecy",
                  "A type of church leader",
                  "The Holy Spirit",
                ],
                1,
              ),
              "A deceptive opponent of Christ described in prophecy",
              [
                "The Antichrist is a deceptive opponent in prophecy.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-esch-16",
              "standard",
              "Why should Christians not set dates for Christ's return?",
              mcq(
                [
                  "Because they are forbidden by law",
                  "Because Jesus said no one knows the day or hour",
                  "Because dates change every year",
                  "Because it is impolite",
                ],
                1,
              ),
              "Because Jesus said no one knows the day or hour",
              [
                "Jesus said no one knows the day or hour.",
                "Recall the reason.",
              ],
            ),
            q1(
              "cre11a-esch-17",
              "standard",
              "What does 'the gospel must first be preached to all nations' mean for mission?",
              mcq(
                [
                  "Mission is optional",
                  "Christians must share the gospel with all peoples before the end",
                  "Only some nations need the gospel",
                  "Mission ended in the first century",
                ],
                1,
              ),
              "Christians must share the gospel with all peoples before the end",
              [
                "The gospel to all nations is a sign and a command.",
                "Explain the mission link.",
              ],
            ),
            q1(
              "cre11a-esch-18",
              "standard",
              "What does the 'new heaven and new earth' promise in Revelation 21 teach?",
              mcq(
                [
                  "The earth is destroyed forever",
                  "God will renew all creation and dwell with His people forever",
                  "Heaven is only for angels",
                  "Earth remains unchanged",
                ],
                1,
              ),
              "God will renew all creation and dwell with His people forever",
              [
                "God renews creation; He dwells with His people.",
                "Recall the promise.",
              ],
            ),
            bq({
              key: "cre11a-esch-19",
              difficulty: "advanced",
              prompt:
                "Compare the signs of the end times in Matthew 24 with the events in Revelation.",
              answer: text([
                "Matthew 24 lists general signs — wars, earthquakes, famines, false prophets — while Revelation gives symbolic detail about the tribulation, Antichrist, Armageddon and the final judgement; both point to Christ's return and the end of history",
                "Matthew gives general signs; Revelation gives symbolic detail of the final events",
              ]),
              finalAnswer:
                "Matthew lists general signs; Revelation symbolically details the tribulation, judgement and renewal",
              steps: [
                ["Matthew 24", "General signs: wars, earthquakes, false prophets.", "M1"],
                ["Revelation", "Symbolic detail: tribulation, Antichrist, Armageddon, new creation.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-esch-20",
              difficulty: "advanced",
              prompt:
                "Evaluate three different Christian views on the millennium (premillennial, amillennial, postmillennial).",
              answer: text([
                "premillennial: Christ returns before a literal thousand-year reign; amillennial: the millennium is symbolic of Christ's present reign; postmillennial: the gospel gradually triumphs and the millennium precedes Christ's return; all agree Christ will return and establish His kingdom",
                "premillennial = return before millennium; amillennial = symbolic reign; postmillennial = gospel triumphs first",
              ]),
              finalAnswer:
                "Premillennial: return before millennium; amillennial: symbolic reign now; postmillennial: gospel triumphs first — all await Christ's return",
              steps: [
                ["Premillennial", "Christ returns before a literal millennium.", "B1"],
                ["Amillennial", "Millennium is symbolic of Christ's present reign.", "B1"],
                ["Postmillennial", "Gospel triumphs and millennium precedes the return.", "B1"],
              ],
              notes: ["Award marks for each correctly described view."],
            }),
            bq({
              key: "cre11a-esch-21",
              difficulty: "advanced",
              prompt:
                "Should natural disasters like earthquakes be seen as definite signs that the end is near? Discuss.",
              answer: text([
                "Jesus mentioned earthquakes as signs, but He also said these are 'the beginning of birth pangs' — they remind believers to be ready rather than predict a date; disasters can also be calls to repentance and compassion",
                "they are signs reminding readiness, not proof of an imminent date",
              ]),
              finalAnswer:
                "They are reminders to be ready and repent, not proof of an exact date",
              steps: [
                ["What Jesus said", "Earthquakes are signs/birth pangs.", "M1"],
                ["Proper response", "Readiness and compassion, not date-setting.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-esch-22",
              difficulty: "advanced",
              prompt:
                "How should belief in Christ's return affect a Christian's daily decisions? Give two examples.",
              answer: text([
                "it motivates holy living — avoiding sin because Christ will judge; it motivates mission — sharing the gospel because time is short; it also gives hope in suffering",
                "holy living and urgent mission; hope in suffering",
              ]),
              finalAnswer:
                "It motivates holy living, urgent mission and hope in suffering",
              steps: [
                ["One effect", "Holy living / avoiding sin.", "M1"],
                ["Another effect", "Mission / hope in suffering.", "A1"],
              ],
              notes: ["Accept any two well-explained effects."],
            }),
            bq({
              key: "cre11a-esch-23",
              difficulty: "advanced",
              prompt:
                "Critically assess the practice of date-setting for the end times.",
              answer: text([
                "it contradicts Jesus' teaching that no one knows the day or hour; it has repeatedly failed historically, damaging the church's credibility; it distracts from readiness, holiness and mission which are the true marks of the end times",
                "unbiblical and harmful — Jesus said no one knows; it distracts from true readiness",
              ]),
              finalAnswer:
                "Date-setting contradicts Jesus' teaching, has failed historically and distracts from true readiness",
              steps: [
                ["Biblical problem", "No one knows the day or hour.", "M1"],
                ["Practical harm", "Failed predictions damage credibility and distract from readiness.", "A1"],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "resurrection-judgement-and-eternal-life",
          title: "Resurrection, Judgement and Eternal Life",
          summary:
            "Explain the Christian hope of resurrection, final judgement and life with God forever.",
          lesson: {
            objectives: [
              "Explain the significance of Jesus' resurrection",
              "Describe the resurrection of the dead and final judgement",
              "Explain the hope of eternal life",
              "Relate resurrection hope to facing death and suffering",
            ],
            explanation: [
              "Jesus' resurrection is the cornerstone of Christian faith. He died on the cross, was buried, and rose bodily on the third day. Mary Magdalene and others found the tomb empty, and Jesus appeared to many before ascending to heaven. His resurrection proves victory over sin and death.",
              "Christians believe in the resurrection of the dead — at Christ's return, the dead will be raised and all will stand before God for judgement. The righteous will enter eternal life; those who reject God face eternal punishment. The Book of Life contains the names of those saved.",
              "Eternal life is not merely living forever but knowing God and enjoying Him forever in the new heaven and new earth. It is a gift received by faith, not earned. Believers will have resurrection bodies — imperishable, glorious and powerful — and will reign with Christ.",
              "This hope transforms how Christians face death and suffering. Funeral services comfort mourners with the promise of reunion. Believers do not fear death because Christ has conquered it; they face suffering with patience knowing God will make all things right.",
            ],
            keyFacts: [
              {
                title: "Resurrection",
                statement: "Jesus rose bodily on the third day; the tomb was empty.",
              },
              {
                title: "Resurrection of the dead",
                statement: "All will be raised at Christ's return for judgement.",
              },
              {
                title: "Book of Life",
                statement: "Contains the names of those saved.",
              },
              {
                title: "Eternal life",
                statement: "Life with God forever in the new heaven and earth.",
              },
              {
                title: "Resurrection body",
                statement: "Imperishable, glorious and powerful (1 Corinthians 15).",
              },
            ],
            workedExample: {
              problem:
                "Why is Jesus' resurrection significant for Christians?",
              steps: [
                "It proves Jesus is the Son of God and defeated death.",
                "It guarantees believers' own resurrection and eternal life.",
              ],
              answer:
                "It proves victory over sin and death and guarantees believers' resurrection and eternal life",
            },
            commonMistakes: [
              "Thinking resurrection is only spiritual — it is bodily",
              "Believing eternal life is earned by works — it is a gift by faith",
              "Forgetting judgement is real — both salvation and condemnation are taught",
            ],
            realLifeLink:
              "At Kenyan funerals, Christians often read 1 Thessalonians 4:13-18 — 'we do not mourn as those who have no hope' — comforting the grieving with resurrection hope.",
            diagrams: [endTimesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Resurrection",
              statement:
                "Rising from death to new life; Jesus rose bodily on the third day.",
            },
            {
              kind: "definition",
              title: "Eternal life",
              statement:
                "Life with God forever in the new heaven and new earth.",
            },
            {
              kind: "principle",
              title: "Hope over death",
              statement:
                "Resurrection hope gives believers comfort in death and suffering.",
            },
          ],
          questions: [
            q1(
              "cre11a-res-01",
              "foundation",
              "On which day did Jesus rise from the dead?",
              mcq(["First day", "Third day", "Seventh day", "Fortieth day"], 1),
              "Third day",
              [
                "Jesus rose on the third day after His death.",
                "Recall the timing.",
              ],
            ),
            q1(
              "cre11a-res-02",
              "foundation",
              "Who first found Jesus' tomb empty?",
              mcq(["Peter", "Mary Magdalene", "John", "The Roman guard"], 1),
              "Mary Magdalene",
              [
                "Mary Magdalene came to the tomb early on the first day.",
                "Recall who found the tomb.",
              ],
            ),
            q1(
              "cre11a-res-03",
              "foundation",
              "What does Jesus' resurrection prove?",
              mcq(
                [
                  "Jesus was a good teacher only",
                  "Victory over sin and death",
                  "The law was abolished",
                  "Hell does not exist",
                ],
                1,
              ),
              "Victory over sin and death",
              [
                "Resurrection proves Christ conquered sin and death.",
                "Recall the significance.",
              ],
            ),
            q1(
              "cre11a-res-04",
              "foundation",
              "What is the Book of Life?",
              mcq(
                [
                  "A book of rules for Christians",
                  "The record of names of those saved",
                  "The first book of the Bible",
                  "A history of the church",
                ],
                1,
              ),
              "The record of names of those saved",
              [
                "The Book of Life contains names of the saved.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-res-05",
              "foundation",
              "What did Jesus promise the repentant thief on the cross?",
              mcq(
                [
                  "Wealth and health",
                  "That he would be with Him in paradise that day",
                  "A long life on earth",
                  "Release from prison",
                ],
                1,
              ),
              "That he would be with Him in paradise that day",
              [
                "Jesus promised the thief paradise that day.",
                "Recall the promise.",
              ],
            ),
            q1(
              "cre11a-res-06",
              "foundation",
              "What is the 'lake of fire' in Revelation?",
              mcq(
                [
                  "A place of purification for all",
                  "The place of final punishment for the wicked",
                  "A swimming pool in heaven",
                  "A symbol of the Holy Spirit",
                ],
                1,
              ),
              "The place of final punishment for the wicked",
              [
                "The lake of fire is final punishment in Revelation.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-res-07",
              "foundation",
              "What are resurrection bodies described as in 1 Corinthians 15?",
              mcq(
                [
                  "Weak and dying",
                  "Imperishable, glorious and powerful",
                  "Invisible only",
                  "Exactly like our current bodies",
                ],
                1,
              ),
              "Imperishable, glorious and powerful",
              [
                "Resurrection bodies are imperishable and glorious.",
                "Recall the description.",
              ],
            ),
            q1(
              "cre11a-res-08",
              "foundation",
              "What is eternal life?",
              mcq(
                [
                  "Living forever on earth",
                  "Life with God forever in the new heaven and earth",
                  "A long life of good health",
                  "Reincarnation",
                ],
                1,
              ),
              "Life with God forever in the new heaven and earth",
              [
                "Eternal life is life with God forever.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre11a-res-09",
              "foundation",
              "What does the empty tomb show?",
              mcq(
                [
                  "Jesus' body was stolen",
                  "Jesus rose from the dead",
                  "Nobody went to the tomb",
                  "The disciples were afraid",
                ],
                1,
              ),
              "Jesus rose from the dead",
              [
                "The empty tomb is evidence of resurrection.",
                "Recall the significance.",
              ],
            ),
            q1(
              "cre11a-res-10",
              "standard",
              "Explain the significance of Jesus' resurrection for Christians.",
              mcq(
                [
                  "It proves Jesus was wrong",
                  "It proves He is the Son of God and guarantees believers' resurrection",
                  "It means death does not matter",
                  "It cancels all judgement",
                ],
                1,
              ),
              "It proves He is the Son of God and guarantees believers' resurrection",
              [
                "Resurrection proves Christ's identity and guarantees our own.",
                "Explain the significance.",
              ],
            ),
            q1(
              "cre11a-res-11",
              "standard",
              "What happens at the resurrection of the dead?",
              mcq(
                [
                  "Only believers are raised",
                  "All are raised and stand before God for judgement",
                  "Nobody is raised",
                  "Only animals are raised",
                ],
                1,
              ),
              "All are raised and stand before God for judgement",
              [
                "All will be raised for judgement at Christ's return.",
                "Recall the event.",
              ],
            ),
            q1(
              "cre11a-res-12",
              "standard",
              "What is the difference between the first death and the second death?",
              mcq(
                [
                  "They are the same",
                  "First death is physical; second death is eternal separation from God",
                  "First death is for animals only",
                  "Second death is for believers",
                ],
                1,
              ),
              "First death is physical; second death is eternal separation from God",
              [
                "First death is physical; second death is eternal punishment.",
                "Compare the two.",
              ],
            ),
            q1(
              "cre11a-res-13",
              "standard",
              "How is the final judgement described in Matthew 25?",
              mcq(
                [
                  "By wealth and status",
                  "By how people treated the needy — the sheep and the goats",
                  "By church attendance only",
                  "By nationality",
                ],
                1,
              ),
              "By how people treated the needy — the sheep and the goats",
              [
                "Judgement is based on treatment of the needy.",
                "Recall the passage.",
              ],
            ),
            q1(
              "cre11a-res-14",
              "standard",
              "What is 'glorification'?",
              mcq(
                [
                  "Being made famous",
                  "The final state of believers fully conformed to Christ",
                  "A church ceremony",
                  "Earning salvation",
                ],
                1,
              ),
              "The final state of believers fully conformed to Christ",
              [
                "Glorification is the final transformation of believers.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-res-15",
              "standard",
              "How is eternal life received according to John 3:16?",
              mcq(
                [
                  "By works and achievements",
                  "By believing in Jesus Christ",
                  "By being born rich",
                  "By joining a denomination",
                ],
                1,
              ),
              "By believing in Jesus Christ",
              [
                "John 3:16 says eternal life is by believing in Christ.",
                "Recall the verse.",
              ],
            ),
            q1(
              "cre11a-res-16",
              "standard",
              "What does baptism symbolise regarding resurrection?",
              mcq(
                [
                  "Going under water and coming up pictures dying to sin and rising to new life",
                  "Being washed only",
                  "Joining a club",
                  "Earning forgiveness",
                ],
                0,
              ),
              "Going under water and coming up pictures dying to sin and rising to new life",
              [
                "Baptism pictures death to sin and resurrection to new life.",
                "Explain the symbolism.",
              ],
            ),
            q1(
              "cre11a-res-17",
              "standard",
              "How should Christians face death?",
              mcq(
                [
                  "With terror and despair",
                  "With hope, not as those who have no hope",
                  "By ignoring it",
                  "By fearing judgement only",
                ],
                1,
              ),
              "With hope, not as those who have no hope",
              [
                "Believers face death with resurrection hope.",
                "Recall the Christian attitude.",
              ],
            ),
            q1(
              "cre11a-res-18",
              "standard",
              "What does 'we do not mourn as those who have no hope' mean?",
              mcq(
                [
                  "Christians never cry",
                  "Believers grieve but with the hope of resurrection",
                  "Mourning is forbidden",
                  "Death is not real",
                ],
                1,
              ),
              "Believers grieve but with the hope of resurrection",
              [
                "This verse means grief with resurrection hope.",
                "Explain the verse.",
              ],
            ),
            bq({
              key: "cre11a-res-19",
              difficulty: "advanced",
              prompt:
                "Discuss the problem of evil and suffering in relation to belief in a good God and eternal life.",
              answer: text([
                "Christians believe God is good and will make all things right; suffering is not meaningless because God will judge evil and restore creation; eternal life gives hope that present suffering is temporary compared to glory",
                "God will judge evil and restore all; present suffering is temporary before eternal glory",
              ]),
              finalAnswer:
                "God will judge evil and restore all things; present suffering is temporary before eternal glory",
              steps: [
                ["Acknowledge the problem", "Evil and suffering seem incompatible with a good God.", "M1"],
                ["Christian response", "God will judge evil and restore; eternal life gives hope.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-res-20",
              difficulty: "advanced",
              prompt:
                "Evaluate the role of works at the final judgement in light of salvation by grace.",
              answer: text([
                "salvation is by grace through faith, but genuine faith produces works that evidence it; judgement reveals whether faith was real — works are the fruit, not the root, of salvation",
                "works evidence genuine faith at judgement; they do not earn salvation",
              ]),
              finalAnswer:
                "Works evidence genuine faith at judgement; they do not earn salvation",
              steps: [
                ["Salvation by grace", "Faith alone saves.", "M1"],
                ["Role of works", "Works reveal genuine faith, not earn salvation.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-res-21",
              difficulty: "advanced",
              prompt:
                "How does the Christian hope of resurrection differ from the idea of immortality of the soul?",
              answer: text([
                "Christianity teaches bodily resurrection — the whole person raised imperishable — rather than only the soul surviving; it affirms the body as good and destined for renewal, not escape from it",
                "Christianity teaches bodily resurrection of the whole person, not just the soul surviving",
              ]),
              finalAnswer:
                "Christianity teaches bodily resurrection of the whole person, not merely the soul's survival",
              steps: [
                ["Immortality view", "Only the soul survives death.", "M1"],
                ["Christian view", "Bodily resurrection of the whole person.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-res-22",
              difficulty: "advanced",
              prompt:
                "Explain how resurrection hope consoles Kenyan Christians facing poverty and sickness.",
              answer: text([
                "it assures them that present suffering is temporary and God will raise them to imperishable bodies in a renewed creation; it gives dignity to the sick and hope to the poor that God sees their suffering and will make all things right",
                "present suffering is temporary; God will raise them and restore all",
              ]),
              finalAnswer:
                "Resurrection hope assures them suffering is temporary and God will restore all things",
              steps: [
                ["The hope", "Resurrection and renewed creation.", "M1"],
                ["The comfort", "Present suffering is temporary; God sees and will restore.", "A1"],
              ],
              notes: ["Accept answers linking hope to dignity and God's justice."],
            }),
            bq({
              key: "cre11a-res-23",
              difficulty: "advanced",
              prompt:
                "Why is the resurrection of Jesus essential to Christian faith — what would be lost without it?",
              answer: text([
                "without it, Jesus would be only a teacher; His resurrection proves He is Lord, validates His claims, guarantees forgiveness and eternal life, and is the firstfruits of believers' own resurrection — remove it and Christianity collapses",
                "it proves Christ's lordship and guarantees our resurrection; without it faith is empty",
              ]),
              finalAnswer:
                "It proves Christ's lordship, validates His claims and guarantees believers' resurrection — essential to faith",
              steps: [
                ["What resurrection proves", "Christ is Lord; claims validated.", "M1"],
                ["What would be lost", "Forgiveness, eternal life, hope of resurrection.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "ethics-apologetics-and-church-history",
      title: "Ethics, Apologetics and Church History",
      description:
        "Explore Christian ethics, the defence of the faith, major events in church history and the church's response to social issues.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "christian-ethics-and-apologetics",
          title: "Christian Ethics and Apologetics",
          summary:
            "Explain Christian moral principles and the defence of the Christian faith.",
          lesson: {
            objectives: [
              "Define Christian ethics and apologetics",
              "Explain key ethical principles from Scripture",
              "Describe how Christians defend and explain their faith",
              "Apply Christian ethics to modern moral issues",
            ],
            explanation: [
              "Christian ethics is the study of right and wrong based on biblical principles. It teaches that morality is grounded in God's character and revealed in Scripture — not in personal preference or cultural trends. Key principles include the Ten Commandments, the Golden Rule ('do to others as you would have them do to you'), love of God and neighbour, and the fruit of the Spirit.",
              "Apologetics is the reasoned defence of the Christian faith. Christians are called to give an answer for their hope with gentleness and respect (1 Peter 3:15). Common arguments include the existence of God from creation and conscience, the historical reliability of Jesus' resurrection, and the transformed lives of believers.",
              "Christians face many ethical challenges: honesty in business and academics, sexual purity, care for the vulnerable, stewardship of wealth, and speaking truth in a culture that often rejects biblical standards. The Bible provides principles, but applying them requires wisdom, prayer and counsel.",
              "In Kenya, Christians are called to be salt and light in society — honest in public life, generous to the poor, peacemakers in conflict and witnesses to hope in a world marked by corruption, poverty and moral confusion.",
            ],
            keyFacts: [
              {
                title: "Christian ethics",
                statement: "Moral principles grounded in God's character and Scripture.",
              },
              {
                title: "Apologetics",
                statement: "The reasoned defence of the Christian faith.",
              },
              {
                title: "Golden Rule",
                statement: "Do to others as you would have them do to you (Matthew 7:12).",
              },
              {
                title: "1 Peter 3:15",
                statement: "Give an answer for your hope with gentleness and respect.",
              },
              {
                title: "Fruit of the Spirit",
                statement: "Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.",
              },
            ],
            workedExample: {
              problem:
                "A student finds money belonging to a classmate. Apply Christian ethics.",
              steps: [
                "Honesty requires returning the money or reporting it.",
                "The Golden Rule and commandment against stealing apply.",
              ],
              answer:
                "Return the money or report it to the teacher — honesty and love of neighbour require it",
            },
            commonMistakes: [
              "Thinking ethics is just personal opinion — it is grounded in Scripture",
              "Believing apologetics means attacking others — it means gentle, respectful witness",
              "Separating private faith from public moral choices",
            ],
            realLifeLink:
              "Kenyan Christians face daily ethical choices — honest business, clean elections, care for orphans — where biblical ethics must be lived out publicly.",
            diagrams: [graceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Christian ethics",
              statement:
                "Moral principles grounded in God's character and revealed in Scripture.",
            },
            {
              kind: "definition",
              title: "Apologetics",
              statement: "The reasoned and respectful defence of the Christian faith.",
            },
            {
              kind: "principle",
              title: "Golden Rule",
              statement: "Do to others as you would have them do to you.",
            },
            {
              kind: "principle",
              title: "Gentle witness",
              statement: "Give an answer for your hope with gentleness and respect.",
            },
          ],
          questions: [
            q1(
              "cre11a-eth-01",
              "foundation",
              "What is Christian ethics?",
              mcq(
                [
                  "A set of rules made by churches",
                  "Moral principles grounded in God's character and Scripture",
                  "Personal opinions about right and wrong",
                  "Cultural traditions",
                ],
                1,
              ),
              "Moral principles grounded in God's character and Scripture",
              [
                "Christian ethics is grounded in Scripture and God's character.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre11a-eth-02",
              "foundation",
              "What is apologetics?",
              mcq(
                [
                  "Apologising for sins",
                  "The reasoned defence of the Christian faith",
                  "A type of prayer",
                  "Church fundraising",
                ],
                1,
              ),
              "The reasoned defence of the Christian faith",
              [
                "Apologetics is defending the faith with reasons.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre11a-eth-03",
              "foundation",
              "What is the Golden Rule?",
              mcq(
                [
                  "Love your enemies only",
                  "Do to others as you would have them do to you",
                  "Give all your money away",
                  "Never judge anyone",
                ],
                1,
              ),
              "Do to others as you would have them do to you",
              [
                "The Golden Rule is Matthew 7:12.",
                "Recall the principle.",
              ],
            ),
            q1(
              "cre11a-eth-04",
              "foundation",
              "What does 1 Peter 3:15 command Christians to do?",
              mcq(
                [
                  "Hide their faith",
                  "Give an answer for their hope with gentleness and respect",
                  "Argue aggressively",
                  "Avoid difficult questions",
                ],
                1,
              ),
              "Give an answer for their hope with gentleness and respect",
              [
                "1 Peter 3:15 calls for gentle, respectful witness.",
                "Recall the verse.",
              ],
            ),
            q1(
              "cre11a-eth-05",
              "foundation",
              "What is the first of the Ten Commandments?",
              mcq(
                [
                  "Do not steal",
                  "You shall have no other gods before Me",
                  "Honour your father and mother",
                  "Do not murder",
                ],
                1,
              ),
              "You shall have no other gods before Me",
              [
                "The first commandment forbids other gods.",
                "Recall the commandment.",
              ],
            ),
            q1(
              "cre11a-eth-06",
              "foundation",
              "The fruit of the Spirit in Galatians 5 does NOT include:",
              mcq(
                ["Love", "Joy", "Wealth", "Self-control"],
                2,
              ),
              "Wealth",
              [
                "Wealth is not fruit of the Spirit; love and self-control are.",
                "Recall the list.",
              ],
            ),
            q1(
              "cre11a-eth-07",
              "foundation",
              "What does 'salt and light' mean in Matthew 5?",
              mcq(
                [
                  "Christians should season food",
                  "Christians should preserve goodness and reveal truth in society",
                  "Only apostles are light",
                  "The church should be hidden",
                ],
                1,
              ),
              "Christians should preserve goodness and reveal truth in society",
              [
                "Salt and light means influencing society positively.",
                "Explain the metaphor.",
              ],
            ),
            q1(
              "cre11a-eth-08",
              "foundation",
              "What is a moral issue?",
              mcq(
                [
                  "A question about money",
                  "A question about right and wrong behaviour",
                  "A church building project",
                  "A historical event",
                ],
                1,
              ),
              "A question about right and wrong behaviour",
              [
                "Moral issues concern right and wrong.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-eth-09",
              "foundation",
              "What is the Christian view on honesty in business?",
              mcq(
                [
                  "Cheating is acceptable if profitable",
                  "Honesty is required in all business dealings",
                  "Only church business must be honest",
                  "Honesty depends on the customer",
                ],
                1,
              ),
              "Honesty is required in all business dealings",
              [
                "Integrity requires honesty in all dealings.",
                "Recall the principle.",
              ],
            ),
            q1(
              "cre11a-eth-10",
              "standard",
              "How should Christians respond to corruption in society?",
              mcq(
                [
                  "Join in it for personal gain",
                  "Refuse to participate, expose it and work for accountability",
                  "Ignore it completely",
                  "Support it if it benefits the church",
                ],
                1,
              ),
              "Refuse to participate, expose it and work for accountability",
              [
                "Christians must oppose corruption and promote integrity.",
                "Recall the response.",
              ],
            ),
            q1(
              "cre11a-eth-11",
              "standard",
              "What is the Christian view on wealth?",
              mcq(
                [
                  "Wealth is always a sign of God's favour",
                  "Wealth is a trust to be used generously, not hoarded",
                  "Poor people are always sinful",
                  "Money should never be mentioned",
                ],
                1,
              ),
              "Wealth is a trust to be used generously, not hoarded",
              [
                "Wealth is stewardship — to be used generously.",
                "Recall the teaching.",
              ],
            ),
            q1(
              "cre11a-eth-12",
              "standard",
              "What argument for God's existence comes from creation?",
              mcq(
                [
                  "The universe made itself",
                  "The order and design of creation point to a Creator",
                  "Creation proves there is no God",
                  "Random chance explains everything",
                ],
                1,
              ),
              "The order and design of creation point to a Creator",
              [
                "Creation's order points to a Creator.",
                "Recall the argument.",
              ],
            ),
            q1(
              "cre11a-eth-13",
              "standard",
              "What is 'situational ethics' and how does it differ from biblical ethics?",
              mcq(
                [
                  "It is the same as biblical ethics",
                  "It says morality depends on the situation; biblical ethics is grounded in God's unchanging character",
                  "It rejects all moral rules",
                  "It is only for churches",
                ],
                1,
              ),
              "It says morality depends on the situation; biblical ethics is grounded in God's unchanging character",
              [
                "Situational ethics is flexible; biblical ethics is rooted in God's character.",
                "Compare the two.",
              ],
            ),
            q1(
              "cre11a-eth-14",
              "standard",
              "How should a Christian respond to 'science has disproved God'?",
              mcq(
                [
                  "Get angry and argue",
                  "Point out that science studies the natural world while faith addresses ultimate questions; many scientists are believers",
                  "Agree immediately",
                  "Change the subject and ignore it",
                ],
                1,
              ),
              "Point out that science studies the natural world while faith addresses ultimate questions; many scientists are believers",
              [
                "Science and faith address different questions; engage respectfully.",
                "Recall a good response.",
              ],
            ),
            q1(
              "cre11a-eth-15",
              "standard",
              "What does 'be in the world but not of it' mean?",
              mcq(
                [
                  "Christians should hide from society",
                  "Engage society positively while not adopting its sinful values",
                  "Christians should reject all culture",
                  "Only monks can be Christians",
                ],
                1,
              ),
              "Engage society positively while not adopting its sinful values",
              [
                "It means engaged but distinct witness.",
                "Explain the phrase.",
              ],
            ),
            q1(
              "cre11a-eth-16",
              "standard",
              "What is the role of conscience in Christian ethics?",
              mcq(
                [
                  "It is always wrong",
                  "It is an inner sense of right and wrong that can guide but must be tested against Scripture",
                  "It replaces the Bible",
                  "It is only for non-Christians",
                ],
                1,
              ),
              "It is an inner sense of right and wrong that can guide but must be tested against Scripture",
              [
                "Conscience guides but must align with Scripture.",
                "Recall the role.",
              ],
            ),
            q1(
              "cre11a-eth-17",
              "standard",
              "What is the Christian view on helping the poor?",
              mcq(
                [
                  "Helping the poor is optional",
                  "Christians must care for the poor as an expression of love",
                  "The poor should help themselves only",
                  "Only the government should help",
                ],
                1,
              ),
              "Christians must care for the poor as an expression of love",
              [
                "Love of neighbour requires care for the poor.",
                "Recall the teaching.",
              ],
            ),
            q1(
              "cre11a-eth-18",
              "standard",
              "How do Christians defend their faith against critics?",
              mcq(
                [
                  "By attacking critics",
                  "With gentleness, respect and reasoned answers",
                  "By ignoring questions",
                  "By quoting only emotion",
                ],
                1,
              ),
              "With gentleness, respect and reasoned answers",
              [
                "Apologetics is gentle, respectful defence.",
                "Recall the method.",
              ],
            ),
            bq({
              key: "cre11a-eth-19",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that 'morality is just personal opinion' from a Christian perspective.",
              answer: text([
                "it is not mere opinion because morality is grounded in God's unchanging character and revealed in Scripture; while applications vary, the moral law reflects God's nature and applies to all people",
                "morality is grounded in God's character and Scripture, not mere opinion",
              ]),
              finalAnswer:
                "Morality is grounded in God's unchanging character and Scripture, not mere personal opinion",
              steps: [
                ["State the claim", "Morality is personal opinion.", "M1"],
                ["Christian response", "Grounded in God's character and Scripture.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-eth-20",
              difficulty: "advanced",
              prompt:
                "How should a Christian respond when society's moral standards conflict with biblical teaching? Give two examples.",
              answer: text([
                "stand firm on biblical truth while showing love — e.g. refuse to participate in corruption but still serve honestly; e.g. uphold sexual purity while treating others with dignity rather than condemning them",
                "uphold biblical truth with love — honest despite corruption; pure yet compassionate",
              ]),
              finalAnswer:
                "Uphold biblical truth with love — honest in corruption, pure yet compassionate",
              steps: [
                ["First example", "Honesty despite corruption or similar.", "M1"],
                ["Second example", "Purity with compassion or similar.", "A1"],
              ],
              notes: ["Accept any two examples of holding truth with love."],
            }),
            bq({
              key: "cre11a-eth-21",
              difficulty: "advanced",
              prompt:
                "Critically assess the statement 'faith is blind — it requires no evidence'.",
              answer: text([
                "it misunderstands Christian faith — faith is trust based on reasons, not blind leap; Christians point to creation, conscience, prophecy and especially the resurrection as evidence; faith and reason work together",
                "Christian faith is reasonable trust, not blind; evidence includes creation, prophecy and resurrection",
              ]),
              finalAnswer:
                "Christian faith is reasonable trust supported by evidence, not blind belief",
              steps: [
                ["Clarify the claim", "Faith is not blind leap.", "M1"],
                ["Give evidence", "Creation, prophecy, resurrection, transformed lives.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-eth-22",
              difficulty: "advanced",
              prompt:
                "How do Christian ethics and apologetics work together to strengthen the church's witness in Kenya?",
              answer: text([
                "ethics shows the gospel produces good character and honest living, making the message credible; apologetics answers questions and removes objections; together they show Christianity is both true and good — attractive to a watching society",
                "ethics shows the gospel produces good living; apologetics answers questions — together they make Christianity credible",
              ]),
              finalAnswer:
                "Ethics shows the gospel produces good living; apologetics answers questions — together they strengthen witness",
              steps: [
                ["Ethics' role", "Credible character and good works.", "M1"],
                ["Apologetics' role", "Answers questions and removes objections.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-eth-23",
              difficulty: "advanced",
              prompt:
                "A Kenyan businessperson is offered a bribe to award a tender. Analyse the ethical dilemma and advise from a Christian perspective.",
              answer: text([
                "taking the bribe violates honesty, justice and love of neighbour; it harms the public and denies deserving businesses; the Christian response is to refuse, report the offer and act with integrity even at personal cost",
                "refuse the bribe — it violates honesty and justice; report and act with integrity",
              ]),
              finalAnswer:
                "Refuse the bribe, report it and act with integrity despite personal cost",
              steps: [
                ["Identify the violation", "Bribery violates honesty and justice.", "M1"],
                ["Christian response", "Refuse, report, act with integrity.", "A1"],
              ],
              notes: ["Accept answers citing integrity, justice and public good."],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "church-history-and-social-issues",
          title: "Church History and Social Issues",
          summary:
            "Trace major events in church history and explain the church's response to Kenya's socio-economic challenges.",
          lesson: {
            objectives: [
              "Describe major events in church history",
              "Explain the rise of denominations",
              "Identify social issues facing Kenya",
              "Explain the church's role in addressing social problems",
            ],
            explanation: [
              "Church history spans two thousand years. After Pentecost, Christianity spread across the Roman Empire despite persecution. In AD 313, Constantine's Edict of Milan legalised Christianity. In AD 1054, the Great Schism split the church into Eastern Orthodox and Roman Catholic traditions.",
              "In 1517, Martin Luther's protest against church abuses sparked the Reformation, leading to Protestant denominations. Missionaries brought Christianity to East Africa from the 1840s, establishing churches that became major Kenyan denominations — Anglican (ACK), Presbyterian (PCEA), Catholic, and African Independent Churches (AIC) like the Church of Christ was Africa or Roho churches.",
              "Kenya faces major social issues: poverty, unemployment, corruption, HIV/AIDS, ethnic conflict, drug abuse and poor governance. These are not merely political problems but moral and spiritual ones that the church is called to address.",
              "The church responds through mercy ministry — feeding programmes, orphan care, hospitals and schools — and through advocacy for justice, peace and accountability. Denominations also run income-generating projects. Christians are called to be salt and light, transforming society from within.",
            ],
            keyFacts: [
              {
                title: "Edict of Milan",
                statement: "AD 313 — Christianity legalised in the Roman Empire.",
              },
              {
                title: "Great Schism",
                statement: "AD 1054 — split between Eastern and Western churches.",
              },
              {
                title: "Reformation",
                statement: "AD 1517 — Martin Luther protested church abuses.",
              },
              {
                title: "AIC churches",
                statement: "African Independent Churches arose partly as African expressions of faith.",
              },
              {
                title: "Social issues",
                statement: "Poverty, corruption, HIV/AIDS, unemployment, ethnic conflict.",
              },
            ],
            workedExample: {
              problem:
                "How did the Reformation change the church?",
              steps: [
                "Luther protested abuses like selling indulgences.",
                "Protestant denominations arose, emphasising Scripture and faith.",
              ],
              answer:
                "The Reformation challenged church abuses and led to the rise of Protestant denominations",
            },
            commonMistakes: [
              "Thinking Christianity started with Constantine — it began at Pentecost",
              "Believing all churches are identical — denominations have different practices",
              "Thinking the church should only pray — it must also act for justice",
            ],
            realLifeLink:
              "Kenyan churches run feeding programmes, HIV/AIDS care, orphanages and advocacy campaigns — direct responses to national social issues.",
            diagrams: [historyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Reformation",
              statement:
                "The 16th-century protest against church abuses that led to Protestant denominations.",
            },
            {
              kind: "definition",
              title: "Denomination",
              statement:
                "A group of churches sharing common beliefs and practices within Christianity.",
            },
            {
              kind: "principle",
              title: "Mercy ministry",
              statement:
                "The church's practical response to poverty and suffering through service.",
            },
          ],
          questions: [
            q1(
              "cre11a-hist-01",
              "foundation",
              "What did the Edict of Milan (AD 313) do?",
              mcq(
                [
                  "Banned Christianity",
                  "Legalised Christianity in the Roman Empire",
                  "Started the Reformation",
                  "Founded the first church",
                ],
                1,
              ),
              "Legalised Christianity in the Roman Empire",
              [
                "The Edict of Milan legalised Christianity.",
                "Recall the event.",
              ],
            ),
            q1(
              "cre11a-hist-02",
              "foundation",
              "Who started the Protestant Reformation in 1517?",
              mcq(["John Calvin", "Martin Luther", "Henry VIII", "John Wesley"], 1),
              "Martin Luther",
              [
                "Martin Luther began the Reformation in 1517.",
                "Recall the figure.",
              ],
            ),
            q1(
              "cre11a-hist-03",
              "foundation",
              "What was the Great Schism of AD 1054?",
              mcq(
                [
                  "The split between Eastern Orthodox and Roman Catholic churches",
                  "The split between Jews and Christians",
                  "The founding of Islam",
                  "The birth of the church",
                ],
                0,
              ),
              "The split between Eastern Orthodox and Roman Catholic churches",
              [
                "The Great Schism split East and West churches.",
                "Recall the event.",
              ],
            ),
            q1(
              "cre11a-hist-04",
              "foundation",
              "What is a denomination?",
              mcq(
                [
                  "A type of prayer",
                  "A group of churches sharing common beliefs within Christianity",
                  "A missionary society only",
                  "A church building",
                ],
                1,
              ),
              "A group of churches sharing common beliefs within Christianity",
              [
                "Denominations are groups of churches with shared beliefs.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-hist-05",
              "foundation",
              "What are African Independent Churches (AIC)?",
              mcq(
                [
                  "Churches founded by Europeans only",
                  "Churches founded by Africans expressing faith in African ways",
                  "Denominations imported from America",
                  "Groups that reject Christianity",
                ],
                1,
              ),
              "Churches founded by Africans expressing faith in African ways",
              [
                "AICs are African-founded churches.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-hist-06",
              "foundation",
              "Which of these is a major social issue in Kenya?",
              mcq(
                [
                  "Too much rainfall",
                  "Poverty and unemployment",
                  "Overpopulation of churches",
                  "Too many hospitals",
                ],
                1,
              ),
              "Poverty and unemployment",
              [
                "Poverty and unemployment are major issues.",
                "Recall the issues.",
              ],
            ),
            q1(
              "cre11a-hist-07",
              "foundation",
              "What is corruption?",
              mcq(
                [
                  "Helping the poor",
                  "Misuse of power or position for personal gain",
                  "A type of worship",
                  "An act of kindness",
                ],
                1,
              ),
              "Misuse of power or position for personal gain",
              [
                "Corruption is misuse of power for gain.",
                "Recall the definition.",
              ],
            ),
            q1(
              "cre11a-hist-08",
              "foundation",
              "What is ecumenism?",
              mcq(
                [
                  "Working for unity among Christian churches",
                  "A type of baptism",
                  "A missionary journey",
                  "A church building project",
                ],
                0,
              ),
              "Working for unity among Christian churches",
              [
                "Ecumenism seeks unity among churches.",
                "Recall the term.",
              ],
            ),
            q1(
              "cre11a-hist-09",
              "foundation",
              "What caused the Reformation?",
              mcq(
                [
                  "A natural disaster",
                  "Protest against church abuses such as selling indulgences",
                  "A war between nations",
                  "A new Bible translation only",
                ],
                1,
              ),
              "Protest against church abuses such as selling indulgences",
              [
                "The Reformation protested church abuses.",
                "Recall the cause.",
              ],
            ),
            q1(
              "cre11a-hist-10",
              "standard",
              "Describe two major events in church history before AD 1500.",
              mcq(
                [
                  "The Edict of Milan and the Great Schism",
                  "The Reformation and Pentecost",
                  "The Edict of Milan and the Reformation",
                  "The Great Schism and the Reformation",
                ],
                0,
              ),
              "The Edict of Milan and the Great Schism",
              [
                "Before 1500: Edict of Milan (313) and Great Schism (1054).",
                "Recall pre-1500 events.",
              ],
            ),
            q1(
              "cre11a-hist-11",
              "standard",
              "How did the Reformation lead to denominations?",
              mcq(
                [
                  "It united all churches",
                  "Protesters formed new churches with different emphases, creating denominations",
                  "It banned all churches",
                  "It created only one new church",
                ],
                1,
              ),
              "Protesters formed new churches with different emphases, creating denominations",
              [
                "Reformers formed new churches, leading to denominations.",
                "Explain the link.",
              ],
            ),
            q1(
              "cre11a-hist-12",
              "standard",
              "How does the church address poverty in Kenya?",
              mcq(
                [
                  "By ignoring it",
                  "Through feeding programmes, orphan care, schools and income projects",
                  "By blaming the poor",
                  "Only through preaching",
                ],
                1,
              ),
              "Through feeding programmes, orphan care, schools and income projects",
              [
                "Mercy ministry addresses poverty practically.",
                "Recall the response.",
              ],
            ),
            q1(
              "cre11a-hist-13",
              "standard",
              "What is the Christian view on HIV/AIDS?",
              mcq(
                [
                  "Reject and isolate sufferers",
                  "Show compassion, care and support without stigma",
                  "Blame the sick",
                  "Ignore the issue",
                ],
                1,
              ),
              "Show compassion, care and support without stigma",
              [
                "Christians show compassion to HIV/AIDS sufferers.",
                "Recall the teaching.",
              ],
            ),
            q1(
              "cre11a-hist-14",
              "standard",
              "What civic responsibility do Christians have in elections?",
              mcq(
                [
                  "Not vote at all",
                  "Vote wisely, pray for leaders and reject corruption",
                  "Sell votes",
                  "Support only religious candidates",
                ],
                1,
              ),
              "Vote wisely, pray for leaders and reject corruption",
              [
                "Christians should vote responsibly and pray for leaders.",
                "Recall the responsibility.",
              ],
            ),
            q1(
              "cre11a-hist-15",
              "standard",
              "Why did African Independent Churches arise?",
              mcq(
                [
                  "To copy European churches exactly",
                  "To express Christian faith in African ways and contexts",
                  "To reject the Bible",
                  "To avoid all contact with missionaries",
                ],
                1,
              ),
              "To express Christian faith in African ways and contexts",
              [
                "AICs express faith in African contexts.",
                "Recall the reason.",
              ],
            ),
            q1(
              "cre11a-hist-16",
              "standard",
              "What does the church teach about wealth?",
              mcq(
                [
                  "Wealth is proof of salvation",
                  "Wealth is a trust to be used generously and justly",
                  "Wealth should be hidden",
                  "The rich are always wrong",
                ],
                1,
              ),
              "Wealth is a trust to be used generously and justly",
              [
                "Wealth is stewardship for generous use.",
                "Recall the teaching.",
              ],
            ),
            q1(
              "cre11a-hist-17",
              "standard",
              "What is the church's role in national development?",
              mcq(
                [
                  "Only spiritual matters",
                  "Education, healthcare, moral guidance and community development",
                  "Running the government",
                  "Replacing all social services",
                ],
                1,
              ),
              "Education, healthcare, moral guidance and community development",
              [
                "The church contributes to development broadly.",
                "Recall the role.",
              ],
            ),
            q1(
              "cre11a-hist-18",
              "standard",
              "What is ecumenical movement?",
              mcq(
                [
                  "A missionary to one nation",
                  "Movement seeking unity and cooperation among Christian churches",
                  "A type of baptism",
                  "A church building project",
                ],
                1,
              ),
              "Movement seeking unity and cooperation among Christian churches",
              [
                "Ecumenism seeks unity among churches.",
                "Recall the term.",
              ],
            ),
            bq({
              key: "cre11a-hist-19",
              difficulty: "advanced",
              prompt:
                "Evaluate the role of the church in politics — should churches engage in political issues or stay neutral?",
              answer: text([
                "churches should engage on moral issues like corruption and injustice but not become political parties; they should speak truth to power while remaining non-partisan and focused on the gospel",
                "engage on moral issues but remain non-partisan; speak truth to power",
              ]),
              finalAnswer:
                "Engage on moral issues but remain non-partisan; speak truth to power",
              steps: [
                ["Case for engagement", "Moral issues like corruption need church voice.", "M1"],
                ["Case for neutrality", "Church must not become political party; stay focused on gospel.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-hist-20",
              difficulty: "advanced",
              prompt:
                "How can Kenyan churches effectively combat corruption? Give three ways.",
              answer: text([
                "preach and teach integrity from pulpits; model transparency and accountability in church finances; partner with civic institutions and expose corruption courageously; raise a generation of honest leaders through discipleship",
                "teach integrity, model transparency, expose corruption, disciple honest leaders",
              ]),
              finalAnswer:
                "Teach integrity, model transparency, expose corruption and disciple honest leaders",
              steps: [
                ["Teaching", "Preach integrity and accountability.", "B1"],
                ["Modeling", "Transparent church finances and leadership.", "B1"],
                ["Action", "Expose corruption and disciple honest leaders.", "B1"],
              ],
              notes: ["Award marks for each valid way, max 3."],
            }),
            bq({
              key: "cre11a-hist-21",
              difficulty: "advanced",
              prompt:
                "Assess the benefits and challenges of church denominational diversity in Kenya.",
              answer: text([
                "benefits: different emphases reach different people, encourage spiritual gifts, allow cultural expression; challenges: division, competition for members, confusion for new believers; unity should be sought in essentials while respecting diversity",
                "benefits: reach different people and cultural expression; challenges: division and confusion; seek unity in essentials",
              ]),
              finalAnswer:
                "Denominational diversity reaches different people but risks division; seek unity in essentials",
              steps: [
                ["Benefits", "Different emphases, cultural expression, wider reach.", "M1"],
                ["Challenges and balance", "Division and confusion; unity in essentials.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-hist-22",
              difficulty: "advanced",
              prompt:
                "Discuss the church's role in addressing youth unemployment in Kenya.",
              answer: text([
                "churches can provide skills training, mentorship, job placement networks, microfinance support and entrepreneurship training; they should also address the moral/spiritual causes of hopelessness and instil a work ethic and dignity of labour",
                "skills training, mentorship, job networks, microfinance and work ethics",
              ]),
              finalAnswer:
                "Provide skills, mentorship, job networks and instil a work ethic for youth employment",
              steps: [
                ["Practical help", "Skills, mentorship, jobs, microfinance.", "M1"],
                ["Spiritual help", "Hope, work ethic, dignity of labour.", "A1"],
              ],
            }),
            bq({
              key: "cre11a-hist-23",
              difficulty: "advanced",
              prompt:
                "Trace how Christianity reached Kenya and evaluate its impact on Kenyan society.",
              answer: text([
                "Christianity came through European missionaries from the 1840s — Krapf, Rebmann, Erhardt — who established churches, schools and hospitals; impact: education and healthcare spread, moral values influenced society, but also association with colonialism and cultural disruption; today Kenyan churches are led by Africans and shape national life",
                "missionaries brought gospel, schools and hospitals; positive impact on education/health but complex colonial legacy",
              ]),
              finalAnswer:
                "Missionaries brought the gospel, education and healthcare; impact was positive but had a complex colonial legacy",
              steps: [
                ["Arrival", "European missionaries from 1840s established churches, schools, hospitals.", "M1"],
                ["Impact", "Education/health spread; complex colonial legacy; now African-led.", "A1"],
              ],
              notes: ["Accept answers noting both positive and negative impact."],
            }),
          ],
        }),
      ],
    },
  ],
};
