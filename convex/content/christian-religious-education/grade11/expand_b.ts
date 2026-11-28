import type { StrandSeed } from "../../types.ts";
import { bq, q1, mcq, text, table, makeConcept } from "../../_bulk.ts";

/* KICD Grade 11 CRE expansion strand B.
 * Covers: worship and sacraments; denominations and church organisation;
 * prophets of Israel; wisdom literature; the Gospels; the epistles and Revelation. */

export const cre11ExpandB: StrandSeed = {
  slug: "church-worship-and-scriptures",
  title: "The Church, Worship and the Scriptures",
  subStrands: [
    /* ================================================================== */
    {
      slug: "church-and-worship",
      title: "The Church and Worship",
      description:
        "Study Christian worship, the sacraments and the organisation of the Church.",
      concepts: [
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "worship-and-the-sacraments",
          title: "Worship and the sacraments",
          summary:
            "Describe Christian worship and explain the meaning and practice of the sacraments.",
          lesson: {
            objectives: [
              "Define worship and identify its elements",
              "Explain the meaning of baptism and Holy Communion",
              "Describe other sacraments and their significance",
            ],
            explanation: [
              "Worship is the honour and adoration given to God by believers. It includes praise, prayer, singing of hymns, reading and preaching of Scripture, giving of offerings and the administration of the sacraments. Worship may be corporate (in church) or personal (in daily life).",
              "A sacrament is a sacred rite instituted by Christ as a visible sign of inward grace. The two universally recognised sacraments are baptism and Holy Communion (the Eucharist or Lord's Supper). Baptism symbolises cleansing from sin, new birth and incorporation into the Church; it may be by sprinkling, pouring or immersion.",
              "Holy Communion is a memorial of Christ's death — believers share bread and wine (or juice) in remembrance of him. Other rites recognised by many churches include confirmation, marriage, ordination and anointing of the sick. Roman Catholic and Orthodox churches recognise seven sacraments; most Protestant churches recognise two.",
              "Worship in Kenya happens mainly on Sundays, though many churches also hold midweek services, vigils and prayer meetings. Hymns, choirs, offering and the sermon are central features. Sacraments mark key moments of Christian life and strengthen the believer's relationship with God.",
            ],
            keyFacts: [
              {
                title: "Worship",
                statement:
                  "Honour and adoration given to God through praise, prayer, Scripture and sacraments.",
              },
              {
                title: "Sacrament",
                statement:
                  "Sacred rite instituted by Christ as a sign of inward grace.",
              },
              {
                title: "Baptism",
                statement:
                  "Symbolises cleansing from sin, new birth and entry into the Church.",
              },
              {
                title: "Holy Communion",
                statement:
                  "Memorial of Christ's death; sharing bread and wine in remembrance of him.",
              },
            ],
            workedExample: {
              problem:
                "Explain the meaning of baptism to a new Christian.",
              steps: [
                "Baptism is a sacrament instituted by Christ.",
                "It symbolises washing away of sin, new life in Christ and joining the Church.",
              ],
              answer:
                "Baptism is a visible sign of cleansing from sin, new birth and membership of the Church",
            },
            commonMistakes: [
              "Thinking worship is only singing — it includes prayer, Scripture, giving and sacraments",
              "Confusing baptism with communion — baptism is entry into the Church; communion is a memorial meal",
              "Believing sacraments save people automatically — they are signs of grace received by faith",
            ],
            realLifeLink:
              "Kenyan churches baptise babies and adults, celebrate Holy Communion monthly or weekly, and hold confirmation classes for youth.",
            diagrams: [
              table(
                ["Sacrament", "Meaning", "Sign"],
                [
                  ["Baptism", "Cleansing from sin, new birth", "Water"],
                  [
                    "Holy Communion",
                    "Memorial of Christ's death",
                    "Bread and wine",
                  ],
                  [
                    "Confirmation",
                    "Strengthening of faith",
                    "Laying on of hands",
                  ],
                  [
                    "Marriage",
                    "Union of two believers",
                    "Vows before God",
                  ],
                ],
                "The sacraments and their meanings",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Worship",
              statement:
                "The honour and adoration given to God by believers.",
            },
            {
              kind: "definition",
              title: "Sacrament",
              statement:
                "A sacred rite instituted by Christ as a visible sign of inward grace.",
            },
            {
              kind: "principle",
              title: "Means of grace",
              statement:
                "Sacraments are outward signs through which believers receive God's grace.",
            },
          ],
          questions: [
            q1(
              "cre11b-worship-01",
              "foundation",
              "Worship is best defined as:",
              mcq(
                [
                  "Giving money to the church only",
                  "The honour and adoration given to God by believers",
                  "A Sunday meeting only",
                  "Reciting prayers without meaning",
                ],
                1,
              ),
              "The honour and adoration given to God by believers",
              ["Recall the definition of worship."],
            ),
            q1(
              "cre11b-worship-02",
              "foundation",
              "Which of the following is NOT an element of Christian worship?",
              mcq(
                ["Praise and prayer", "Reading and preaching of Scripture", "Giving of offerings", "Divination and fortune-telling"],
                3,
              ),
              "Divination and fortune-telling",
              ["Divination is not part of Christian worship."],
            ),
            q1(
              "cre11b-worship-03",
              "foundation",
              "A sacrament is:",
              mcq(
                [
                  "A church building",
                  "A sacred rite instituted by Christ as a sign of inward grace",
                  "A type of hymn",
                  "A church leader",
                ],
                1,
              ),
              "A sacred rite instituted by Christ as a sign of inward grace",
              ["Recall the definition of a sacrament."],
            ),
            q1(
              "cre11b-worship-04",
              "foundation",
              "The two sacraments recognised by most Protestant churches are:",
              mcq(
                ["Baptism and Holy Communion", "Confirmation and marriage", "Ordination and anointing", "Baptism and confirmation"],
                0,
              ),
              "Baptism and Holy Communion",
              ["Recall the two Protestant sacraments."],
            ),
            q1(
              "cre11b-worship-05",
              "foundation",
              "Baptism symbolises:",
              mcq(
                [
                  "Punishment for sin",
                  "Cleansing from sin, new birth and entry into the Church",
                  "Joining a denomination",
                  "Receiving the Holy Spirit only",
                ],
                1,
              ),
              "Cleansing from sin, new birth and entry into the Church",
              ["Recall the meaning of baptism."],
            ),
            q1(
              "cre11b-worship-06",
              "foundation",
              "Holy Communion is described as a memorial of:",
              mcq(
                ["The creation of the world", "Christ's death and resurrection", "The giving of the Law", "The day of Pentecost"],
                1,
              ),
              "Christ's death and resurrection",
              ["Communion remembers Christ's sacrifice."],
            ),
            q1(
              "cre11b-worship-07",
              "foundation",
              "Which elements are used in Holy Communion?",
              mcq(
                ["Oil and water", "Bread and wine", "Milk and honey", "Salt and light"],
                1,
              ),
              "Bread and wine",
              ["Recall the elements of communion."],
            ),
            q1(
              "cre11b-worship-08",
              "foundation",
              "Baptism may be administered by:",
              mcq(
                ["Sprinkling, pouring or immersion", "Only immersion", "Only sprinkling", "Burning"],
                0,
              ),
              "Sprinkling, pouring or immersion",
              ["Different churches use different modes of baptism."],
            ),
            q1(
              "cre11b-worship-09",
              "foundation",
              "Liturgy is best defined as:",
              mcq(
                ["A church leader", "The prescribed form or order of public worship", "A collection of hymns", "A type of offering"],
                1,
              ),
              "The prescribed form or order of public worship",
              ["Liturgy is the ordered form of worship."],
            ),
            q1(
              "cre11b-worship-10",
              "foundation",
              "In many Kenyan churches the main day of corporate worship is:",
              mcq(["Monday", "Wednesday", "Sunday", "Friday"], 2),
              "Sunday",
              ["Most churches worship on Sunday."],
            ),
            bq({
              key: "cre11b-worship-11",
              difficulty: "standard",
              prompt: "State two elements of Christian worship.",
              answer: text([
                "praise and prayer; reading and preaching of Scripture; giving of offerings; administration of sacraments",
                "any two: praise, prayer, scripture, offering, sacraments",
              ]),
              finalAnswer:
                "Any two: praise, prayer, Scripture reading/preaching, offerings, sacraments",
              steps: [
                ["Recall the elements of worship.", "Praise, prayer, Scripture, offering, sacraments.", "M1"],
                ["Give any two correctly.", "Award 1 mark each, max 2.", "A1"],
              ],
              notes: ["Accept any two elements of worship."],
            }),
            bq({
              key: "cre11b-worship-12",
              difficulty: "standard",
              prompt: "Explain the meaning of baptism.",
              answer: text([
                "a sacrament symbolising cleansing from sin, new birth in Christ and membership of the Church",
                "cleansing from sin and entry into the church",
              ]),
              finalAnswer:
                "Baptism is a sacrament symbolising cleansing from sin, new birth and entry into the Church",
              steps: [
                ["Define baptism as a sacrament.", "Sacred rite instituted by Christ.", "M1"],
                ["State its meanings.", "Cleansing, new birth, Church membership.", "A1"],
              ],
            }),
            q1(
              "cre11b-worship-13",
              "standard",
              "What is the main symbol used in Holy Communion?",
              mcq(
                ["Water", "Bread and wine", "Oil", "Incense"],
                1,
              ),
              "Bread and wine",
              ["Bread and wine symbolise Christ's body and blood."],
            ),
            bq({
              key: "cre11b-worship-14",
              difficulty: "standard",
              prompt:
                "Distinguish between baptism and Holy Communion.",
              answer: text([
                "baptism is entry into the Church and cleansing from sin; communion is a memorial meal of Christ's death",
                "baptism: entry; communion: memorial meal",
              ]),
              finalAnswer:
                "Baptism marks entry into the Church; communion is a memorial of Christ's death",
              steps: [
                ["Describe baptism.", "Entry into Church, cleansing from sin.", "M1"],
                ["Describe communion.", "Memorial meal of Christ's death.", "A1"],
              ],
            }),
            q1(
              "cre11b-worship-15",
              "standard",
              "Confirmation is a sacrament in which:",
              mcq(
                [
                  "A baby is baptised",
                  "A believer publicly affirms faith and is strengthened by the laying on of hands",
                  "A couple is married",
                  "A minister is ordained",
                ],
                1,
              ),
              "A believer publicly affirms faith and is strengthened by the laying on of hands",
              ["Confirmation strengthens and affirms faith."],
            ),
            bq({
              key: "cre11b-worship-16",
              difficulty: "standard",
              prompt:
                "Explain why sacraments are called 'means of grace'.",
              answer: text([
                "they are outward signs through which believers receive God's inward grace and blessing",
                "outward signs of inward grace received by faith",
              ]),
              finalAnswer:
                "Sacraments are outward signs through which believers receive God's inward grace",
              steps: [
                ["Define 'means of grace'.", "Channels of God's grace.", "M1"],
                ["Link to sacraments.", "Outward signs of inward grace.", "A1"],
              ],
            }),
            q1(
              "cre11b-worship-17",
              "standard",
              "How many sacraments do Roman Catholic and Orthodox churches recognise?",
              mcq(["Two", "Three", "Five", "Seven"], 3),
              "Seven",
              ["Catholic and Orthodox churches recognise seven sacraments."],
            ),
            bq({
              key: "cre11b-worship-18",
              difficulty: "standard",
              prompt:
                "Describe two roles of the minister during a worship service.",
              answer: text([
                "leading worship and preaching the word; administering sacraments such as communion and baptism; praying for the congregation",
                "preaching, administering sacraments, leading prayer",
              ]),
              finalAnswer:
                "Leading worship, preaching, administering sacraments and praying for the congregation",
              steps: [
                ["Name one role.", "Preaching or administering sacraments.", "B1"],
                ["Name another.", "Leading worship or praying.", "B1"],
              ],
            }),
            q1(
              "cre11b-worship-19",
              "standard",
              "The anointing of the sick is a sacrament that:",
              mcq(
                [
                  "Cures illness always",
                  "Prays for God's healing and strength for the sick",
                  "Is only for babies",
                  "Replaces medical treatment entirely",
                ],
                1,
              ),
              "Prays for God's healing and strength for the sick",
              ["Anointing seeks God's healing and comfort."],
            ),
            bq({
              key: "cre11b-worship-20",
              difficulty: "standard",
              prompt:
                "Give two reasons why Christians gather for corporate worship.",
              answer: text([
                "to honour and worship God together; to receive instruction from the Word; to fellowship and encourage one another; to celebrate the sacraments",
                "worship God, learn the word, fellowship",
              ]),
              finalAnswer:
                "To worship God together, receive instruction, fellowship and celebrate the sacraments",
              steps: [
                ["Reason 1.", "Worship God / hear the Word.", "B1"],
                ["Reason 2.", "Fellowship / sacraments.", "B1"],
              ],
            }),
            bq({
              key: "cre11b-worship-21",
              difficulty: "advanced",
              prompt:
                "Some churches do not practise sacraments at all. Evaluate this position.",
              answer: text([
                "it may be argued that sacraments are not essential to salvation and faith is what matters; however, most Christians see sacraments as Christ's appointed means of grace and visible signs of faith",
                "debate: not essential vs means of grace",
              ]),
              finalAnswer:
                "Sacraments may be seen as optional by some, but most Christians value them as Christ's appointed means of grace",
              steps: [
                ["State one argument for.", "Sacraments are Christ's means of grace.", "M1"],
                ["State the opposing view.", "Faith alone matters; sacraments optional.", "A1"],
              ],
              notes: ["Award for balanced evaluation of both views."],
            }),
            bq({
              key: "cre11b-worship-22",
              difficulty: "advanced",
              prompt:
                "Compare the practice of baptism in Catholic, Orthodox and Protestant churches.",
              answer: text([
                "Catholics and Orthodox usually baptise infants by sprinkling or pouring; Protestants vary — some baptise infants, others only believers by immersion",
                "infant baptism vs believer baptism",
              ]),
              finalAnswer:
                "Catholic/Orthodox: infant baptism; Protestants vary between infant and believer's baptism",
              steps: [
                ["Catholic/Orthodox practice.", "Infant baptism.", "M1"],
                ["Protestant practice.", "Varies — infant or believer's baptism.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-worship-23",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of Holy Communion for the life of a Christian.",
              answer: text([
                "it is a memorial of Christ's death and resurrection; it strengthens faith, promotes unity and reminds believers of Christ's sacrifice and soon return",
                "memorial, strengthens faith, unity, hope",
              ]),
              finalAnswer:
                "Communion is a memorial of Christ's sacrifice that strengthens faith, unity and hope",
              steps: [
                ["Memorial aspect.", "Remembers Christ's death.", "M1"],
                ["Spiritual benefits.", "Strengthens faith, unity, hope.", "A1"],
              ],
            }),
            q1(
              "cre11b-worship-24",
              "advanced",
              "A church member says: 'Baptism saves me automatically.' The best Christian response is:",
              mcq(
                [
                  "Agree — sacraments save automatically",
                  "Disagree — sacraments are signs of grace received by faith, not automatic salvation",
                  "Baptism is meaningless",
                  "Only communion matters",
                ],
                1,
              ),
              "Disagree — sacraments are signs of grace received by faith, not automatic salvation",
              ["Sacraments are outward signs; salvation is by grace through faith."],
            ),
          ],
        }),
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "denominations-and-church-organisation",
          title: "Denominations and church organisation",
          summary:
            "Describe the major Christian denominations, church government and the mission of the Church.",
          lesson: {
            objectives: [
              "Identify major Christian denominations in Kenya",
              "Explain forms of church government",
              "Describe the mission of the Church",
            ],
            explanation: [
              "A denomination is a group of churches sharing similar beliefs, practices and organisation. In Kenya the major denominations include Roman Catholic, Anglican (Church of the Province of Kenya), Presbyterian (PCEA), Methodist, Baptist, Pentecostal (e.g. Nairobi Pentecostal Church) and African Instituted Churches such as the African Gospel Church and the Legio Maria.",
              "Churches are organised in different ways. Episcopal government is led by bishops (Anglican, Catholic). Presbyterian government is led by elders and assemblies. Congregational government gives authority to the local congregation (Baptist, many Pentecostal churches). Some Pentecostal churches are led by a senior pastor with little denominational structure.",
              "All churches share the Great Commission — to preach the gospel, make disciples and baptise them (Matthew 28:19-20). The Church's mission includes worship, fellowship, teaching, service to the poor and witness to Christ. Kenyan churches also run schools, hospitals and development programmes.",
              "Denominations differ on matters like sacraments, church government, worship style and social issues, but all profess faith in the Trinity, Jesus Christ as Lord and Saviour, and the authority of the Bible.",
            ],
            keyFacts: [
              {
                title: "Denomination",
                statement:
                  "A group of churches sharing similar beliefs and organisation.",
              },
              {
                title: "Major Kenyan denominations",
                statement:
                  "Catholic, Anglican, Presbyterian, Methodist, Baptist, Pentecostal, African Instituted.",
              },
              {
                title: "Episcopal",
                statement: "Church led by bishops.",
              },
              {
                title: "Great Commission",
                statement: "Go and make disciples of all nations.",
              },
            ],
            workedExample: {
              problem: "Identify the form of church government in an Anglican church.",
              steps: [
                "Anglican churches have bishops.",
                "Bishops give oversight to clergy and congregations.",
              ],
              answer:
                "Episcopal government — the church is led by bishops",
            },
            commonMistakes: [
              "Thinking all churches are the same — denominations differ in government and practice",
              "Confusing denomination with sect — a denomination is a recognised church group",
              "Believing only one denomination is true — Christians disagree but share core faith",
            ],
            realLifeLink:
              "Kenya's 'denominational landscape' means a village may have Catholic, Anglican, PCEA and Pentecostal churches within a short distance.",
            diagrams: [
              table(
                ["Denomination", "Government", "Example"],
                [
                  ["Roman Catholic", "Papal/episcopal", "Parish under a bishop"],
                  ["Anglican", "Episcopal", "Diocese led by a bishop"],
                  ["Presbyterian", "Elder-led assemblies", "PCEA synods"],
                  ["Baptist", "Congregational", "Local church autonomy"],
                  ["Pentecostal", "Senior pastor", "Nairobi Pentecostal Church"],
                ],
                "Denominations and church government",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Denomination",
              statement:
                "A group of churches sharing similar beliefs, practices and organisation.",
            },
            {
              kind: "definition",
              title: "Episcopal government",
              statement: "Church government led by bishops.",
            },
            {
              kind: "principle",
              title: "Great Commission",
              statement:
                "The Church is called to preach the gospel and make disciples of all nations.",
            },
          ],
          questions: [
            q1(
              "cre11b-denom-01",
              "foundation",
              "A denomination is:",
              mcq(
                [
                  "A single church building",
                  "A group of churches sharing similar beliefs and organisation",
                  "A type of hymn",
                  "A church leader only",
                ],
                1,
              ),
              "A group of churches sharing similar beliefs and organisation",
              ["Recall the definition of a denomination."],
            ),
            q1(
              "cre11b-denom-02",
              "foundation",
              "Which is the first Catholic missionary denomination tradition in Kenya?",
              mcq(["Anglican", "Roman Catholic", "Baptist", "Methodist"], 1),
              "Roman Catholic",
              ["The Catholic Church was introduced by Jacob Erhardt."],
            ),
            q1(
              "cre11b-denom-03",
              "foundation",
              "PCEA stands for:",
              mcq(
                [
                  "Presbyterian Church of East Africa",
                  "Pentecostal Church of East Africa",
                  "Protestant Church of England in Africa",
                  "People's Christian Evangelical Association",
                ],
                0,
              ),
              "Presbyterian Church of East Africa",
              ["PCEA is the Presbyterian Church of East Africa."],
            ),
            q1(
              "cre11b-denom-04",
              "foundation",
              "African Instituted Churches (AICs) are:",
              mcq(
                [
                  "Churches founded and led by Africans",
                  "Churches planted only by Europeans",
                  "A type of mosque",
                  "New religious movements without Christianity",
                ],
                0,
              ),
              "Churches founded and led by Africans",
              ["AICs are indigenous African churches."],
            ),
            q1(
              "cre11b-denom-05",
              "foundation",
              "Church government led by bishops is called:",
              mcq(["Presbyterian", "Congregational", "Episcopal", "Democratic"], 2),
              "Episcopal",
              ["Episcopal = bishop-led government."],
            ),
            q1(
              "cre11b-denom-06",
              "foundation",
              "In congregational government, authority rests mainly with:",
              mcq(
                ["The Pope", "The local congregation", "A board of bishops", "The government"],
                1,
              ),
              "The local congregation",
              ["Congregational churches are locally autonomous."],
            ),
            q1(
              "cre11b-denom-07",
              "foundation",
              "The Great Commission is found in:",
              mcq(
                ["Genesis 1:1", "Matthew 28:19-20", "Psalms 23", "Revelation 22:21 only"],
                1,
              ),
              "Matthew 28:19-20",
              ["The Great Commission is in Matthew 28."],
            ),
            q1(
              "cre11b-denom-08",
              "foundation",
              "The Anglican Church in Kenya is part of:",
              mcq(
                [
                  "The Church of England",
                  "The Church of the Province of Kenya",
                  "The Vatican",
                  "The World Council of Churches only",
                ],
                1,
              ),
              "The Church of the Province of Kenya",
              ["Anglicans in Kenya belong to CPK."],
            ),
            q1(
              "cre11b-denom-09",
              "foundation",
              "Pentecostal churches are known for emphasis on:",
              mcq(
                ["The Holy Spirit and spiritual gifts", "Only liturgical worship", "Rejecting the Bible", "No preaching"],
                0,
              ),
              "The Holy Spirit and spiritual gifts",
              ["Pentecostals emphasise the Holy Spirit."],
            ),
            q1(
              "cre11b-denom-10",
              "foundation",
              "An example of an African Instituted Church in Kenya is:",
              mcq(["Nairobi Hospital", "African Gospel Church", "KCB Bank", "Kenya Airways"], 1),
              "African Gospel Church",
              ["AGC is an African Instituted Church."],
            ),
            bq({
              key: "cre11b-denom-11",
              difficulty: "standard",
              prompt: "Name two major Christian denominations in Kenya.",
              answer: text([
                "Catholic, Anglican, Presbyterian, Methodist, Baptist, Pentecostal, African Instituted",
                "any two denominations",
              ]),
              finalAnswer: "Any two, e.g. Roman Catholic and Anglican",
              steps: [
                ["Recall Kenyan denominations.", "Catholic, Anglican, PCEA, etc.", "M1"],
                ["Give any two.", "Award 1 mark each, max 2.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-denom-12",
              difficulty: "standard",
              prompt: "Explain the difference between episcopal and congregational church government.",
              answer: text([
                "episcopal: bishops lead the church; congregational: the local congregation governs itself",
                "bishops vs local autonomy",
              ]),
              finalAnswer:
                "Episcopal government is led by bishops; congregational government rests with the local congregation",
              steps: [
                ["Describe episcopal.", "Bishops lead.", "M1"],
                ["Describe congregational.", "Local congregation governs.", "A1"],
              ],
            }),
            q1(
              "cre11b-denom-13",
              "standard",
              "The Roman Catholic Church believes the Pope is:",
              mcq(
                ["A political leader only", "The successor of Peter and head of the Church", "A prophet", "A king"],
                1,
              ),
              "The successor of Peter and head of the Church",
              ["The Pope leads the Catholic Church."],
            ),
            bq({
              key: "cre11b-denom-14",
              difficulty: "standard",
              prompt:
                "State two ways in which denominations may differ from one another.",
              answer: text([
                "number of sacraments; church government; worship style; beliefs on social issues",
                "sacraments, government, worship style",
              ]),
              finalAnswer:
                "Differences include sacraments, church government, worship style and social teaching",
              steps: [
                ["Difference 1.", "Sacraments or government.", "B1"],
                ["Difference 2.", "Worship style or social issues.", "B1"],
              ],
            }),
            q1(
              "cre11b-denom-15",
              "standard",
              "The mission of the Church includes all EXCEPT:",
              mcq(
                ["Preaching the gospel", "Making disciples", "Baptising new believers", "Accumulating wealth for leaders"],
                3,
              ),
              "Accumulating wealth for leaders",
              ["The mission is gospel, discipleship and baptism — not wealth."],
            ),
            bq({
              key: "cre11b-denom-16",
              difficulty: "standard",
              prompt:
                "Explain the Great Commission and its relevance to Kenyan churches.",
              answer: text([
                "Jesus commanded believers to go and make disciples of all nations, teaching and baptising them; Kenyan churches fulfil this through evangelism, missions and community outreach",
                "make disciples of all nations; Kenyan churches evangelise and serve",
              ]),
              finalAnswer:
                "The Great Commission calls Christians to make disciples of all nations, which Kenyan churches fulfil through evangelism and service",
              steps: [
                ["State the command.", "Make disciples of all nations.", "M1"],
                ["Apply to Kenya.", "Evangelism, missions, outreach.", "A1"],
              ],
            }),
            q1(
              "cre11b-denom-17",
              "standard",
              "Presbyterian church government is led by:",
              mcq(["Bishops only", "Elders and assemblies", "The Pope", "The president"], 1),
              "Elders and assemblies",
              ["Presbyterians are governed by elders."],
            ),
            bq({
              key: "cre11b-denom-18",
              difficulty: "standard",
              prompt:
                "Describe two contributions of the Church to Kenyan society.",
              answer: text([
                "running schools and hospitals; providing social services to the poor; promoting peace and reconciliation; development programmes",
                "education, healthcare, social services",
              ]),
              finalAnswer:
                "The Church contributes through education, healthcare and social services to the poor",
              steps: [
                ["Contribution 1.", "Schools or hospitals.", "B1"],
                ["Contribution 2.", "Social services or peace work.", "B1"],
              ],
            }),
            q1(
              "cre11b-denom-19",
              "standard",
              "Which statement about denominations is correct?",
              mcq(
                [
                  "All denominations have identical practices",
                  "Denominations share core Christian faith but differ in practice and government",
                  "Only one denomination is true Christianity",
                  "Denominations reject the Bible",
                ],
                1,
              ),
              "Denominations share core Christian faith but differ in practice and government",
              ["Core faith is shared; practices differ."],
            ),
            bq({
              key: "cre11b-denom-20",
              difficulty: "standard",
              prompt:
                "Explain why unity among denominations matters for the Church's mission.",
              answer: text([
                "unity strengthens witness to Christ; division weakens the Church's testimony; Christians are called to love one another across denominational lines",
                "unity strengthens witness; division weakens testimony",
              ]),
              finalAnswer:
                "Unity strengthens the Church's witness; division weakens its testimony to Christ",
              steps: [
                ["Effect of unity.", "Strong witness.", "M1"],
                ["Effect of division.", "Weakened testimony.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-denom-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that 'there is only one true church'.",
              answer: text(
              [
                "Catholics claim the Church of Rome is the one true church; most Protestants believe the true church is the invisible community of all believers; in practice, all denominations claim biblical faith — the claim is debated",
                "debated: one visible church vs invisible church",
              ],
              ),
              finalAnswer:
                "The claim is debated — Catholics claim Rome; Protestants often see the true church as the invisible community of believers",
              steps: [
                ["Catholic view.", "Church of Rome is the one true church.", "M1"],
                ["Protestant view.", "Invisible church of all believers.", "A1"],
              ],
              notes: ["Award for understanding both positions."],
            }),
            bq({
              key: "cre11b-denom-22",
              difficulty: "advanced",
              prompt:
                "Discuss the challenges facing denominations in modern Kenya.",
              answer: text([
                "competition for members; prosperity gospel; tribalism; need for unity; adapting to modern life while staying faithful to Scripture",
                "competition, prosperity gospel, tribalism, unity",
              ]),
              finalAnswer:
                "Denominations face challenges of competition, prosperity gospel, tribalism and the need for unity",
              steps: [
                ["Identify a challenge.", "Competition or prosperity gospel.", "M1"],
                ["Identify another.", "Tribalism or unity.", "A1"],
              ],
            }),
            q1(
              "cre11b-denom-23",
              "advanced",
              "An African Instituted Church differs from missionary-founded churches mainly in that it:",
              mcq(
                [
                  "Was founded by Africans and reflects African culture",
                  "Was founded by Europeans only",
                  "Rejects Christianity",
                  "Has no worship",
                ],
                0,
              ),
              "Was founded by Africans and reflects African culture",
              ["AICs are indigenous and culturally rooted."],
            ),
            bq({
              key: "cre11b-denom-24",
              difficulty: "advanced",
              prompt:
                "How should a Christian respond when denominations disagree on non-essential matters?",
              answer: text([
                "maintain Christian love and unity; agree to disagree on secondary issues; focus on core gospel truths; avoid unnecessary division",
                "love, unity, agree to disagree on secondary issues",
              ]),
              finalAnswer:
                "Christians should show love and unity, agree to disagree on secondary issues and focus on core truths",
              steps: [
                ["Attitude.", "Love and unity.", "M1"],
                ["Approach.", "Agree to disagree on secondary matters.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    /* ================================================================== */
    {
      slug: "the-old-testament",
      title: "The Old Testament",
      description:
        "Study the prophets of Israel and the wisdom literature of the Old Testament.",
      concepts: [
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "prophets-of-israel",
          title: "The prophets of Israel",
          summary:
            "Describe the role of prophets, the major prophets and their messages.",
          lesson: {
            objectives: [
              "Define a prophet and his role",
              "Identify major prophets and their messages",
              "Explain the significance of prophecy",
            ],
            explanation: [
              "A prophet is a person called by God to speak His word to the people — often calling them to repentance, warning of judgement and announcing hope. Prophets were God's messengers, sometimes called 'seers' because they saw and reported divine messages.",
              "Major prophets include Isaiah, Jeremiah and Ezekiel; minor prophets include Hosea, Amos, Jonah and Micah. Isaiah prophesied about the coming Messiah and called Israel to justice; Jeremiah warned of Judah's fall to Babylon; Ezekiel saw visions of God's glory and the future restoration.",
              "Amos and Micah condemned social injustice; Hosea used his own marriage to illustrate Israel's unfaithfulness to God; Jonah was sent to Nineveh but tried to flee — a story of God's mercy to repentant sinners. The prophet's task was not only to predict the future but to call people back to covenant faithfulness.",
              "Prophecy pointed forward to Jesus Christ — Isaiah's 'suffering servant' and Micah's Bethlehem prophecy were fulfilled in him. For Christians, the prophets show God's justice, mercy and faithfulness, and their messages remain relevant to social and moral life today.",
            ],
            keyFacts: [
              {
                title: "Prophet",
                statement:
                  "A person called by God to speak His word to the people.",
              },
              {
                title: "Isaiah",
                statement:
                  "Prophesied the Messiah; called Israel to justice.",
              },
              {
                title: "Jeremiah",
                statement:
                  "Warned of Judah's fall to Babylon; 'weeping prophet'.",
              },
              {
                title: "Jonah",
                statement:
                  "Sent to Nineveh; story of God's mercy.",
              },
            ],
            workedExample: {
              problem: "Why did God send Jonah to Nineveh?",
              steps: [
                "Nineveh was a wicked city.",
                "God wanted to warn them and offer mercy if they repented.",
              ],
              answer:
                "To call Nineveh to repentance and show God's mercy to sinners who turn to Him",
            },
            commonMistakes: [
              "Thinking prophets only predicted the future — they mainly called people to repentance",
              "Confusing major and minor prophets — 'major' refers to book length, not importance",
              "Ignoring that prophecy pointed forward to Jesus Christ",
            ],
            realLifeLink:
              "Kenyan preachers often draw on the prophets to challenge corruption and injustice in society.",
            diagrams: [
              table(
                ["Prophet", "Message", "Key theme"],
                [
                  ["Isaiah", "Coming Messiah; justice", "Hope and judgement"],
                  ["Jeremiah", "Judah will fall", "Repentance"],
                  ["Amos", "Social injustice condemned", "Justice for the poor"],
                  ["Jonah", "Mercy to Nineveh", "God's mercy"],
                  ["Micah", "Messiah from Bethlehem", "Hope"],
                ],
                "Major prophets and their messages",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Prophet",
              statement:
                "A person called by God to speak His word to the people.",
            },
            {
              kind: "principle",
              title: "Call to repentance",
              statement:
                "Prophets called God's people back to covenant faithfulness.",
            },
            {
              kind: "principle",
              title: "Fulfilled in Christ",
              statement:
                "Old Testament prophecy points forward to Jesus Christ.",
            },
          ],
          questions: [
            q1(
              "cre11b-prophet-01",
              "foundation",
              "A prophet is best defined as:",
              mcq(
                [
                  "A king of Israel",
                  "A person called by God to speak His word to the people",
                  "A temple priest only",
                  "A writer of laws",
                ],
                1,
              ),
              "A person called by God to speak His word to the people",
              ["Recall the definition of a prophet."],
            ),
            q1(
              "cre11b-prophet-02",
              "foundation",
              "Which prophet was sent to Nineveh?",
              mcq(["Isaiah", "Jeremiah", "Jonah", "Amos"], 2),
              "Jonah",
              ["Jonah was sent to Nineveh."],
            ),
            q1(
              "cre11b-prophet-03",
              "foundation",
              "The prophet known as the 'weeping prophet' is:",
              mcq(["Isaiah", "Jeremiah", "Hosea", "Malachi"], 1),
              "Jeremiah",
              ["Jeremiah is called the weeping prophet."],
            ),
            q1(
              "cre11b-prophet-04",
              "foundation",
              "Isaiah prophesied about the coming:",
              mcq(["King David", "Messiah", "Temple", "Exodus"], 1),
              "Messiah",
              ["Isaiah foretold the Messiah."],
            ),
            q1(
              "cre11b-prophet-05",
              "foundation",
              "Amos is known for condemning:",
              mcq(
                ["Worship ceremonies", "Social injustice", "Foreign gods only", "Temple building"],
                1,
              ),
              "Social injustice",
              ["Amos condemned injustice to the poor."],
            ),
            q1(
              "cre11b-prophet-06",
              "foundation",
              "The main task of a prophet was to:",
              mcq(
                ["Collect taxes", "Call people to repentance and speak God's word", "Build temples", "Lead armies"],
                1,
              ),
              "Call people to repentance and speak God's word",
              ["Prophets spoke God's word and called to repentance."],
            ),
            q1(
              "cre11b-prophet-07",
              "foundation",
              "Major prophets are called 'major' because:",
              mcq(
                ["They were more important than minor prophets", "Their books are longer", "They were kings", "They wrote the Law"],
                1,
              ),
              "Their books are longer",
              ["Major/minor refers to book length, not importance."],
            ),
            q1(
              "cre11b-prophet-08",
              "foundation",
              "Micah prophesied that the Messiah would be born in:",
              mcq(["Jerusalem", "Bethlehem", "Nazareth", "Egypt"], 1),
              "Bethlehem",
              ["Micah 5:2 foretold Bethlehem."],
            ),
            q1(
              "cre11b-prophet-09",
              "foundation",
              "Hosea's marriage was used to illustrate:",
              mcq(
                ["God's love for Israel despite unfaithfulness", "Political alliances", "Temple worship", "The Exodus"],
                0,
              ),
              "God's love for Israel despite unfaithfulness",
              ["Hosea's marriage symbolised Israel's unfaithfulness."],
            ),
            q1(
              "cre11b-prophet-10",
              "foundation",
              "Ezekiel is famous for his visions of:",
              mcq(
                ["The creation", "God's glory and the valley of dry bones", "The flood", "The Ten Commandments"],
                1,
              ),
              "God's glory and the valley of dry bones",
              ["Ezekiel saw visions of God's glory."],
            ),
            bq({
              key: "cre11b-prophet-11",
              difficulty: "standard",
              prompt: "State two roles of an Old Testament prophet.",
              answer: text([
                "speaking God's word to the people; calling them to repentance; warning of judgement; announcing hope",
                "speaking God's word and calling to repentance",
              ]),
              finalAnswer:
                "Speaking God's word and calling the people to repentance",
              steps: [
                ["Role 1.", "Speak God's word.", "B1"],
                ["Role 2.", "Call to repentance / warn / announce hope.", "B1"],
              ],
            }),
            q1(
              "cre11b-prophet-12",
              "standard",
              "Which prophet condemned social injustice against the poor?",
              mcq(["Jonah", "Amos", "Obadiah", "Nahum"], 1),
              "Amos",
              ["Amos preached justice for the poor."],
            ),
            bq({
              key: "cre11b-prophet-13",
              difficulty: "standard",
              prompt: "Explain why God sent Jonah to Nineveh.",
              answer: text([
                "to warn the wicked city and offer mercy if they repented; Nineveh repented and was spared",
                "to call Nineveh to repentance",
              ]),
              finalAnswer:
                "God sent Jonah to call Nineveh to repentance and show His mercy",
              steps: [
                ["Reason for sending.", "Warn of judgement, offer mercy.", "M1"],
                ["Outcome.", "Nineveh repented and was spared.", "A1"],
              ],
            }),
            q1(
              "cre11b-prophet-14",
              "standard",
              "Isaiah is often called the 'prophet of':",
              mcq(["Judgement only", "Hope and the Messiah", "War", "Psalms"], 1),
              "Hope and the Messiah",
              ["Isaiah prophesied hope and the coming Messiah."],
            ),
            bq({
              key: "cre11b-prophet-15",
              difficulty: "standard",
              prompt:
                "Describe how Hosea's marriage illustrates God's relationship with Israel.",
              answer: text([
                "Hosea married an unfaithful wife (Gomer) as God married unfaithful Israel; his love for her showed God's faithful, forgiving love",
                "unfaithful wife = unfaithful Israel; God's faithful love",
              ]),
              finalAnswer:
                "Hosea's unfaithful wife illustrated Israel's unfaithfulness; his love showed God's faithful love",
              steps: [
                ["The marriage.", "Hosea married unfaithful Gomer.", "M1"],
                ["The meaning.", "God's faithful love for unfaithful Israel.", "A1"],
              ],
            }),
            q1(
              "cre11b-prophet-16",
              "standard",
              "The 'valley of dry bones' vision belongs to:",
              mcq(["Isaiah", "Ezekiel", "Daniel", "Zechariah"], 1),
              "Ezekiel",
              ["Ezekiel saw the valley of dry bones."],
            ),
            bq({
              key: "cre11b-prophet-17",
              difficulty: "standard",
              prompt: "Give two reasons why prophecy is significant for Christians.",
              answer: text([
                "it points forward to Jesus Christ; it reveals God's justice, mercy and faithfulness; its messages still challenge social and moral life",
                "fulfilled in Christ; reveals God's character",
              ]),
              finalAnswer:
                "Prophecy points to Christ and reveals God's justice, mercy and faithfulness",
              steps: [
                ["Reason 1.", "Points to Christ.", "B1"],
                ["Reason 2.", "Reveals God's character / challenges today.", "B1"],
              ],
            }),
            q1(
              "cre11b-prophet-18",
              "standard",
              "Jeremiah warned Judah about:",
              mcq(
                ["Coming prosperity", "Judah's fall to Babylon if they did not repent", "A new king", "The Exodus"],
                1,
              ),
              "Judah's fall to Babylon if they did not repent",
              ["Jeremiah warned of Babylonian exile."],
            ),
            bq({
              key: "cre11b-prophet-19",
              difficulty: "standard",
              prompt:
                "Explain what it means that prophecy was 'fulfilled in Christ'.",
              answer: text([
                "Old Testament prophecies about the Messiah were fulfilled in Jesus — e.g. born in Bethlehem, suffering servant, resurrection",
                "prophecies about Messiah fulfilled in Jesus",
              ]),
              finalAnswer:
                "Old Testament prophecies about the Messiah were fulfilled in Jesus Christ",
              steps: [
                ["Identify prophecies.", "Messianic prophecies.", "M1"],
                ["Fulfilment.", "Born in Bethlehem, suffering, resurrection.", "A1"],
              ],
            }),
            q1(
              "cre11b-prophet-20",
              "standard",
              "Which is NOT a major prophet?",
              mcq(["Isaiah", "Jeremiah", "Jonah", "Ezekiel"], 2),
              "Jonah",
              ["Jonah is a minor prophet; Isaiah, Jeremiah, Ezekiel are major."],
            ),
            bq({
              key: "cre11b-prophet-21",
              difficulty: "advanced",
              prompt:
                "Compare the messages of Amos and Isaiah.",
              answer: text([
                "Amos focused on social justice for the poor; Isaiah focused on the coming Messiah and hope alongside judgement",
                "Amos: justice; Isaiah: Messiah and hope",
              ]),
              finalAnswer:
                "Amos condemned injustice to the poor; Isaiah announced the Messiah and hope",
              steps: [
                ["Amos.", "Social justice.", "M1"],
                ["Isaiah.", "Messiah and hope.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-prophet-22",
              difficulty: "advanced",
              prompt:
                "Evaluate the relevance of the prophets' messages to modern Kenyan society.",
              answer: text(
              [
                "their calls to justice, mercy and repentance remain relevant — condemning corruption, inequality and injustice; they challenge Christians to speak for the voiceless",
                "relevant: justice, mercy, speak against injustice",
              ],
              ),
              finalAnswer:
                "The prophets' messages on justice and repentance remain relevant to modern Kenyan society",
              steps: [
                ["Identify themes.", "Justice, mercy, repentance.", "M1"],
                ["Apply today.", "Condemn corruption and injustice.", "A1"],
              ],
            }),
            q1(
              "cre11b-prophet-23",
              "advanced",
              "Jonah initially responded to God's call by:",
              mcq(
                ["Obeying immediately", "Fleeing to Tarshish", "Praying only", "Building a boat"],
                1,
              ),
              "Fleeing to Tarshish",
              ["Jonah tried to flee from God's call."],
            ),
            bq({
              key: "cre11b-prophet-24",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the 'suffering servant' prophecies in Isaiah for Christian belief.",
              answer: text(
              [
                "Isaiah described a servant who would bear the sins of many; Christians believe this was fulfilled in Jesus' death on the cross — the atonement for sin",
                "suffering servant = Jesus' atoning death",
              ],
              ),
              finalAnswer:
                "Isaiah's suffering servant prophecies were fulfilled in Jesus' sacrificial death for sin",
              steps: [
                ["Describe the prophecy.", "Servant bears sins of many.", "M1"],
                ["Christian fulfilment.", "Jesus' atoning death.", "A1"],
              ],
            }),
          ],
        }),
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "wisdom-literature",
          title: "Wisdom literature of the Old Testament",
          summary:
            "Explore the books of Psalms, Proverbs, Job and Ecclesiastes and their teachings on godly living.",
          lesson: {
            objectives: [
              "Identify the books of wisdom literature",
              "Describe key themes of Psalms and Proverbs",
              "Explain the teachings of Job and Ecclesiastes",
            ],
            explanation: [
              "Wisdom literature comprises Psalms, Proverbs, Job and Ecclesiastes. These books teach how to live wisely before God — through worship, honest speech, diligence, fear of the Lord and trust in God's sovereignty.",
              "Psalms is the hymnbook of Israel — 150 poems of praise, prayer, lament and thanksgiving. Famous psalms include Psalm 23 ('The Lord is my shepherd') and Psalm 23's comfort in trouble; Psalm 1 describes the blessed man who delights in God's law.",
              "Proverbs offers practical wisdom for daily life — diligence, honesty, humility, control of speech and the fear of the Lord as the beginning of wisdom. 'Train up a child in the way he should go' teaches early moral formation.",
              "Job explores suffering — a righteous man loses everything yet refuses to curse God. God answers from the whirlwind, showing His wisdom and sovereignty surpass human understanding. Ecclesiastes reflects on the meaning of life — 'vanity of vanities' without God; the conclusion is to fear God and keep His commandments.",
            ],
            keyFacts: [
              {
                title: "Wisdom books",
                statement: "Psalms, Proverbs, Job, Ecclesiastes.",
              },
              {
                title: "Psalm 23",
                statement:
                  "The Lord is my shepherd; I shall not want.",
              },
              {
                title: "Proverbs",
                statement:
                  "Fear of the Lord is the beginning of wisdom.",
              },
              {
                title: "Ecclesiastes",
                statement:
                  "Vanity of vanities; fear God and keep His commandments.",
              },
            ],
            workedExample: {
              problem:
                "What is the main teaching of Proverbs about wisdom?",
              steps: [
                "Proverbs teaches that the fear of the Lord is the beginning of wisdom.",
                "Wisdom is shown in honesty, diligence and humility.",
              ],
              answer:
                "The fear of the Lord is the beginning of wisdom, expressed in honest, diligent and humble living",
            },
            commonMistakes: [
              "Thinking wisdom literature is only poetry — Proverbs is practical instruction",
              "Reading Job as a story of punishment — it explores innocent suffering",
              "Ignoring Ecclesiastes' conclusion — life without God is meaningless",
            ],
            realLifeLink:
              "Kenyan Christians use Psalms in worship and draw on Proverbs for guidance in family and work.",
            diagrams: [
              table(
                ["Book", "Genre", "Key theme"],
                [
                  ["Psalms", "Poetry/hymns", "Praise, prayer, lament"],
                  ["Proverbs", "Wisdom sayings", "Practical godly living"],
                  ["Job", "Narrative", "Suffering and God's sovereignty"],
                  ["Ecclesiastes", "Reflection", "Meaning of life under God"],
                ],
                "Books of wisdom literature",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Wisdom literature",
              statement:
                "Biblical books (Psalms, Proverbs, Job, Ecclesiastes) teaching godly living.",
            },
            {
              kind: "principle",
              title: "Fear of the Lord",
              statement:
                "The beginning of wisdom is reverence for God.",
            },
            {
              kind: "principle",
              title: "Sovereignty of God",
              statement:
                "God's wisdom and control surpass human understanding, even in suffering.",
            },
          ],
          questions: [
            q1(
              "cre11b-wisdom-01",
              "foundation",
              "The books of wisdom literature are:",
              mcq(
                ["Genesis, Exodus, Leviticus", "Psalms, Proverbs, Job, Ecclesiastes", "Matthew, Mark, Luke, John", "Isaiah, Jeremiah, Ezekiel"],
                1,
              ),
              "Psalms, Proverbs, Job, Ecclesiastes",
              ["Recall the wisdom books."],
            ),
            q1(
              "cre11b-wisdom-02",
              "foundation",
              "Psalm 23 begins with the words:",
              mcq(
                ["The heavens declare the glory of God", "The Lord is my shepherd", "Blessed is the man", "Vanity of vanities"],
                1,
              ),
              "The Lord is my shepherd",
              ["Psalm 23 — the Lord is my shepherd."],
            ),
            q1(
              "cre11b-wisdom-03",
              "foundation",
              "How many psalms are there in the book of Psalms?",
              mcq(["100", "120", "150", "200"], 2),
              "150",
              ["There are 150 psalms."],
            ),
            q1(
              "cre11b-wisdom-04",
              "foundation",
              "Proverbs teaches that the beginning of wisdom is:",
              mcq(
                ["Reading many books", "The fear of the Lord", "Being rich", "Living long"],
                1,
              ),
              "The fear of the Lord",
              ["Fear of the Lord = reverence for God."],
            ),
            q1(
              "cre11b-wisdom-05",
              "foundation",
              "Job is famous for exploring the theme of:",
              mcq(
                ["Political leadership", "Innocent suffering and God's sovereignty", "Temple building", "Genealogy"],
                1,
              ),
              "Innocent suffering and God's sovereignty",
              ["Job explores suffering."],
            ),
            q1(
              "cre11b-wisdom-06",
              "foundation",
              "Ecclesiastes repeatedly uses the phrase:",
              mcq(
                ["The Lord is my shepherd", "Vanity of vanities", "Train up a child", "Fear the Lord"],
                1,
              ),
              "Vanity of vanities",
              ["Ecclesiastes — vanity of vanities."],
            ),
            q1(
              "cre11b-wisdom-07",
              "foundation",
              "Psalms is best described as:",
              mcq(
                ["A history book", "The hymnbook of Israel", "A law code", "A gospel"],
                1,
              ),
              "The hymnbook of Israel",
              ["Psalms is Israel's hymnbook."],
            ),
            q1(
              "cre11b-wisdom-08",
              "foundation",
              "Proverbs gives practical advice on:",
              mcq(
                ["Only worship ceremonies", "Diligence, honesty, humility and speech", "Only temple rituals", "Only prophecy"],
                1,
              ),
              "Diligence, honesty, humility and speech",
              ["Proverbs covers daily life wisdom."],
            ),
            q1(
              "cre11b-wisdom-09",
              "foundation",
              "The conclusion of Ecclesiastes is to:",
              mcq(
                ["Give up hope", "Fear God and keep His commandments", "Seek wealth", "Reject worship"],
                1,
              ),
              "Fear God and keep His commandments",
              ["Ecclesiastes ends with fearing God."],
            ),
            q1(
              "cre11b-wisdom-10",
              "foundation",
              "A 'lament' in the Psalms is:",
              mcq(
                ["A song of praise only", "A prayer expressing sorrow or complaint to God", "A law", "A prophecy"],
                1,
              ),
              "A prayer expressing sorrow or complaint to God",
              ["Laments express sorrow to God."],
            ),
            bq({
              key: "cre11b-wisdom-11",
              difficulty: "standard",
              prompt: "State two themes found in the book of Psalms.",
              answer: text([
                "praise and thanksgiving; lament and complaint; trust in God; prayer",
                "praise, lament, trust, prayer",
              ]),
              finalAnswer: "Praise, lament, trust and prayer",
              steps: [
                ["Theme 1.", "Praise or lament.", "B1"],
                ["Theme 2.", "Trust or prayer.", "B1"],
              ],
            }),
            q1(
              "cre11b-wisdom-12",
              "standard",
              "Psalm 1 describes the 'blessed man' as one who:",
              mcq(
                ["Is rich", "Delights in the law of the Lord and meditates on it", "Is famous", "Builds temples"],
                1,
              ),
              "Delights in the law of the Lord and meditates on it",
              ["The blessed man delights in God's word."],
            ),
            bq({
              key: "cre11b-wisdom-13",
              difficulty: "standard",
              prompt: "Explain the meaning of 'the fear of the Lord' in Proverbs.",
              answer: text(
              [
                "it means reverence and respect for God — not terror — and is the foundation of true wisdom",
                "reverence for God as foundation of wisdom",
              ],
              ),
              finalAnswer:
                "The fear of the Lord means reverence and respect for God, the foundation of wisdom",
              steps: [
                ["Define.", "Reverence/respect for God.", "M1"],
                ["Significance.", "Foundation of wisdom.", "A1"],
              ],
            }),
            q1(
              "cre11b-wisdom-14",
              "standard",
              "In Job, Job's friends wrongly assumed that suffering was always:",
              mcq(
                ["A gift", "A punishment for sin", "An illusion", "A test of wealth"],
                1,
              ),
              "A punishment for sin",
              ["Job's friends wrongly blamed his suffering on sin."],
            ),
            bq({
              key: "cre11b-wisdom-15",
              difficulty: "standard",
              prompt:
                "What does Job teach about suffering and God's character?",
              answer: text(
              [
                "the righteous may suffer without sinning; God's ways are beyond human understanding; trust in God amid suffering",
                "righteous can suffer; trust God in suffering",
              ],
              ),
              finalAnswer:
                "Job teaches that the righteous may suffer and that God's wisdom surpasses human understanding",
              steps: [
                ["Job's situation.", "Righteous man suffers.", "M1"],
                ["Lesson.", "Trust God's sovereignty.", "A1"],
              ],
            }),
            q1(
              "cre11b-wisdom-16",
              "standard",
              "Ecclesiastes observes that life 'under the sun' without God is:",
              mcq(
                ["Always meaningful", "Meaningless — vanity of vanities", "Always joyful", "Always profitable"],
                1,
              ),
              "Meaningless — vanity of vanities",
              ["Life without God is vanity."],
            ),
            bq({
              key: "cre11b-wisdom-17",
              difficulty: "standard",
              prompt:
                "Give two practical teachings of Proverbs for daily life.",
              answer: text(
              [
                "work diligently; speak honestly; control your tongue; help the poor; avoid pride",
                "diligence, honesty, speech control, generosity",
              ],
              ),
              finalAnswer:
                "Proverbs teaches diligence, honesty, control of speech and care for the poor",
              steps: [
                ["Teaching 1.", "Diligence or honesty.", "B1"],
                ["Teaching 2.", "Speech control or generosity.", "B1"],
              ],
            }),
            q1(
              "cre11b-wisdom-18",
              "standard",
              "Which book contains the verse 'The Lord is my shepherd, I shall not want'?",
              mcq(["Proverbs", "Psalms", "Job", "Ecclesiastes"], 1),
              "Psalms",
              ["Psalm 23 is in Psalms."],
            ),
            bq({
              key: "cre11b-wisdom-19",
              difficulty: "standard",
              prompt:
                "Explain how the wisdom books differ from the historical books of the Old Testament.",
              answer: text(
              [
                "wisdom books teach principles for godly living through poetry, sayings and reflection; historical books narrate events in Israel's history",
                "wisdom: principles for living; history: events",
              ],
              ),
              finalAnswer:
                "Wisdom books teach principles for godly living; historical books narrate events",
              steps: [
                ["Wisdom books.", "Teach principles for living.", "M1"],
                ["Historical books.", "Narrate events.", "A1"],
              ],
            }),
            q1(
              "cre11b-wisdom-20",
              "standard",
              "'Train up a child in the way he should go' is a teaching from:",
              mcq(["Psalms", "Proverbs", "Job", "Ecclesiastes"], 1),
              "Proverbs",
              ["This saying is from Proverbs."],
            ),
            bq({
              key: "cre11b-wisdom-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that 'all is vanity' means life has no meaning.",
              answer: text(
              [
                "Ecclesiastes shows life without God is vanity, but meaning is found in fearing God and keeping His commandments; the book does not deny meaning — it locates it in God",
                "vanity without God; meaning found in God",
              ],
              ),
              finalAnswer:
                "Life is vanity without God, but meaning is found in fearing God and keeping His commandments",
              steps: [
                ["Without God.", "Vanity.", "M1"],
                ["With God.", "Meaning in fearing God.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-wisdom-22",
              difficulty: "advanced",
              prompt:
                "Discuss how Job's story challenges the idea that suffering is always punishment for sin.",
              answer: text(
              [
                "Job was righteous yet suffered; his friends wrongly blamed him; God affirmed Job's integrity — suffering is not always punishment",
                "Job righteous yet suffered; suffering not always punishment",
              ],
              ),
              finalAnswer:
                "Job's innocent suffering challenges the idea that suffering is always punishment for sin",
              steps: [
                ["Job's innocence.", "Righteous yet suffered.", "M1"],
                ["Challenge.", "Suffering not always punishment.", "A1"],
              ],
            }),
            q1(
              "cre11b-wisdom-23",
              "advanced",
              "The Psalms contain all of the following EXCEPT:",
              mcq(
                ["Praise", "Lament", "Prophecy about the Messiah only", "Thanksgiving"],
                2,
              ),
              "Prophecy about the Messiah only",
              ["Psalms are praise, lament and thanksgiving — not prophecy."],
            ),
            bq({
              key: "cre11b-wisdom-24",
              difficulty: "advanced",
              prompt:
                "How can Christians apply the wisdom literature to daily life? Give two examples.",
              answer: text(
              [
                "use Proverbs for honest work and speech; pray Psalms in worship and trouble; trust God's sovereignty like Job; find meaning in God like Ecclesiastes",
                "apply Proverbs, pray Psalms, trust God, find meaning in God",
              ],
              ),
              finalAnswer:
                "Christians apply wisdom literature through honest living, prayer from the Psalms and trust in God's sovereignty",
              steps: [
                ["Application 1.", "Proverbs for honest living.", "M1"],
                ["Application 2.", "Psalms for prayer / Job for trust.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    /* ================================================================== */
    {
      slug: "the-new-testament",
      title: "The New Testament",
      description:
        "Study the Gospels and the apostolic letters and Revelation.",
      concepts: [
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "the-gospels",
          title: "The Gospels",
          summary:
            "Describe the four Gospels, the life of Jesus and the significance of his miracles and resurrection.",
          lesson: {
            objectives: [
              "Identify the four Gospels and their authors",
              "Describe key events in Jesus' life",
              "Explain the significance of Jesus' miracles and resurrection",
            ],
            explanation: [
              "The Gospels — Matthew, Mark, Luke and John — are the four accounts of Jesus' life, ministry, death and resurrection. Matthew presents Jesus as the King and Messiah; Mark as the Servant; Luke as the Son of Man who came for all people; John as the divine Son of God.",
              "Jesus was born in Bethlehem, grew up in Nazareth, began his ministry at about age 30 after baptism by John the Baptist. He preached the Kingdom of God, healed the sick, cast out demons, fed the five thousand and taught through parables. He had twelve disciples and three close companions — Peter, James and John.",
              "Jesus' miracles demonstrated his divine power and compassion — healing the blind, raising the dead (Lazarus), calming storms and forgiving sins. His miracles were 'signs' pointing to who he was — the Son of God.",
              "Jesus was crucified under Pontius Pilate, died and was buried, then rose from the dead on the third day — the resurrection is the foundation of Christian faith. He ascended to heaven and promised the Holy Spirit would come at Pentecost.",
            ],
            keyFacts: [
              {
                title: "Four Gospels",
                statement: "Matthew, Mark, Luke and John.",
              },
              {
                title: "Jesus' birth",
                statement: "Born in Bethlehem; grew up in Nazareth.",
              },
              {
                title: "Baptism",
                statement: "By John the Baptist; ministry began at about age 30.",
              },
              {
                title: "Resurrection",
                statement: "Rose from the dead on the third day — foundation of faith.",
              },
            ],
            workedExample: {
              problem:
                "What is the significance of Jesus' resurrection?",
              steps: [
                "The resurrection proves Jesus is the Son of God.",
                "It defeats death and guarantees eternal life for believers.",
              ],
              answer:
                "The resurrection proves Jesus' divinity, defeats death and guarantees eternal life",
            },
            commonMistakes: [
              "Thinking the Gospels are identical — each has a different emphasis",
              "Believing Jesus' miracles were only magic — they were signs of his divinity",
              "Forgetting that the resurrection is the foundation of Christian faith",
            ],
            realLifeLink:
              "Kenyan Christians celebrate Easter as the most important feast — commemorating Jesus' death and resurrection.",
            diagrams: [
              table(
                ["Gospel", "Emphasis", "Key image"],
                [
                  ["Matthew", "Jesus as King/Messiah", "Kingdom of heaven"],
                  ["Mark", "Jesus as Servant", "Action-packed narrative"],
                  ["Luke", "Jesus as Son of Man", "Compassion for all"],
                  ["John", "Jesus as divine Son", "I am statements"],
                ],
                "The four Gospels",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Gospel",
              statement:
                "Good news — the account of Jesus' life, death and resurrection.",
            },
            {
              kind: "principle",
              title: "Resurrection",
              statement:
                "Jesus' resurrection is the foundation of Christian faith.",
            },
            {
              kind: "principle",
              title: "Signs",
              statement:
                "Jesus' miracles were signs pointing to his divine identity.",
            },
          ],
          questions: [
            q1(
              "cre11b-gospel-01",
              "foundation",
              "The four Gospels are:",
              mcq(
                ["Genesis, Exodus, Leviticus, Numbers", "Matthew, Mark, Luke, John", "Acts, Romans, Corinthians, Galatians", "Psalms, Proverbs, Isaiah, Jeremiah"],
                1,
              ),
              "Matthew, Mark, Luke and John",
              ["Recall the four Gospels."],
            ),
            q1(
              "cre11b-gospel-02",
              "foundation",
              "Jesus was born in:",
              mcq(["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], 1),
              "Bethlehem",
              ["Jesus was born in Bethlehem."],
            ),
            q1(
              "cre11b-gospel-03",
              "foundation",
              "Jesus grew up in:",
              mcq(["Bethlehem", "Nazareth", "Jerusalem", "Egypt"], 1),
              "Nazareth",
              ["Jesus grew up in Nazareth."],
            ),
            q1(
              "cre11b-gospel-04",
              "foundation",
              "Who baptised Jesus?",
              mcq(["Peter", "John the Baptist", "Paul", "Andrew"], 1),
              "John the Baptist",
              ["John the Baptist baptised Jesus."],
            ),
            q1(
              "cre11b-gospel-05",
              "foundation",
              "Jesus began his public ministry at about age:",
              mcq(["12", "20", "30", "40"], 2),
              "30",
              ["Jesus began ministry at about 30."],
            ),
            q1(
              "cre11b-gospel-06",
              "foundation",
              "Jesus had how many disciples?",
              mcq(["Seven", "Ten", "Twelve", "Seventy"], 2),
              "Twelve",
              ["Jesus had twelve disciples."],
            ),
            q1(
              "cre11b-gospel-07",
              "foundation",
              "The Gospel of Matthew presents Jesus primarily as:",
              mcq(["The Servant", "The King and Messiah", "The Son of Man only", "A prophet"], 1),
              "The King and Messiah",
              ["Matthew — Jesus as King."],
            ),
            q1(
              "cre11b-gospel-08",
              "foundation",
              "Jesus rose from the dead on the:",
              mcq(["First day", "Third day", "Seventh day", "Fortieth day"], 1),
              "Third day",
              ["Resurrection on the third day."],
            ),
            q1(
              "cre11b-gospel-09",
              "foundation",
              "Jesus was crucified under the Roman governor:",
              mcq(["Caesar Augustus", "Pontius Pilate", "Herod Antipas", "Nero"], 1),
              "Pontius Pilate",
              ["Pilate ordered the crucifixion."],
            ),
            q1(
              "cre11b-gospel-10",
              "foundation",
              "The Gospel of John emphasises Jesus as:",
              mcq(
                ["A mere teacher", "The divine Son of God", "A political leader", "A king only"],
                1,
              ),
              "The divine Son of God",
              ["John — Jesus as divine."],
            ),
            bq({
              key: "cre11b-gospel-11",
              difficulty: "standard",
              prompt:
                "Name the four Gospels and state the emphasis of one of them.",
              answer: text(
              [
                "Matthew, Mark, Luke, John; e.g. Matthew presents Jesus as King/Messiah",
                "Matthew Mark Luke John; any emphasis",
              ],
              ),
              finalAnswer:
                "Matthew, Mark, Luke and John — e.g. Matthew presents Jesus as King and Messiah",
              steps: [
                ["Name the four.", "Matthew, Mark, Luke, John.", "B1"],
                ["State an emphasis.", "Matthew=King; Mark=Servant; Luke=Son of Man; John=divine.", "A1"],
              ],
            }),
            q1(
              "cre11b-gospel-12",
              "standard",
              "Jesus' miracles are called 'signs' because they:",
              mcq(
                ["Were only illusions", "Pointed to who Jesus was — the Son of God", "Were done for money", "Were secret"],
                1,
              ),
              "Pointed to who Jesus was — the Son of God",
              ["Miracles were signs of Jesus' identity."],
            ),
            bq({
              key: "cre11b-gospel-13",
              difficulty: "standard",
              prompt: "Describe two key events in Jesus' life before his ministry.",
              answer: text(
              [
                "born in Bethlehem; grew up in Nazareth; circumcised on the eighth day; visited the temple at age 12",
                "birth in Bethlehem; upbringing in Nazareth",
              ],
              ),
              finalAnswer:
                "Jesus was born in Bethlehem and grew up in Nazareth",
              steps: [
                ["Event 1.", "Birth in Bethlehem.", "B1"],
                ["Event 2.", "Grew up in Nazareth / temple visit.", "B1"],
              ],
            }),
            q1(
              "cre11b-gospel-14",
              "standard",
              "The transfiguration is the event when:",
              mcq(
                ["Jesus fed the five thousand", "Jesus' appearance was changed and Moses and Elijah appeared with him", "Jesus was born", "Jesus was baptised"],
                1,
              ),
              "Jesus' appearance was changed and Moses and Elijah appeared with him",
              ["Transfiguration — Jesus' glory revealed."],
            ),
            bq({
              key: "cre11b-gospel-15",
              difficulty: "standard",
              prompt:
                "Explain the significance of the crucifixion for Christians.",
              answer: text(
              [
                "Jesus died on the cross to atone for human sin; his death was the sacrifice that reconciles humans to God",
                "death on cross atones for sin",
              ],
              ),
              finalAnswer:
                "Jesus' crucifixion was the sacrificial atonement for human sin",
              steps: [
                ["What happened.", "Jesus died on the cross.", "M1"],
                ["Significance.", "Atonement for sin.", "A1"],
              ],
            }),
            q1(
              "cre11b-gospel-16",
              "standard",
              "Jesus' closest three disciples were:",
              mcq(
                ["Andrew, Philip, Thomas", "Peter, James and John", "Matthew, Mark, Luke", "Judas, Peter, Andrew"],
                1,
              ),
              "Peter, James and John",
              ["Peter, James and John were closest."],
            ),
            bq({
              key: "cre11b-gospel-17",
              difficulty: "standard",
              prompt:
                "Describe two miracles of Jesus and what they showed about him.",
              answer: text(
              [
                "healing the blind/sick, raising Lazarus, calming storms — showed his divine power and compassion",
                "any two miracles; showed divinity and compassion",
              ],
              ),
              finalAnswer:
                "Jesus' miracles (healing, raising Lazarus, calming storms) showed his divine power and compassion",
              steps: [
                ["Miracle 1.", "Healing or raising Lazarus.", "B1"],
                ["What it showed.", "Divine power and compassion.", "A1"],
              ],
            }),
            q1(
              "cre11b-gospel-18",
              "standard",
              "The parables of Jesus were used to:",
              mcq(
                ["Entertain crowds", "Teach spiritual truths through everyday stories", "Record history only", "Predict weather"],
                1,
              ),
              "Teach spiritual truths through everyday stories",
              ["Parables teach through stories."],
            ),
            bq({
              key: "cre11b-gospel-19",
              difficulty: "standard",
              prompt:
                "Explain why the resurrection is called the foundation of Christian faith.",
              answer: text(
              [
                "without the resurrection, Jesus' claims would be false; the resurrection proves his divinity and guarantees believers' eternal life (1 Corinthians 15:14, 17)",
                "proves divinity; guarantees eternal life",
              ],
              ),
              finalAnswer:
                "The resurrection proves Jesus' divinity and guarantees eternal life — without it, faith is vain",
              steps: [
                ["Proof.", "Resurrection proves divinity.", "M1"],
                ["Guarantee.", "Eternal life for believers.", "A1"],
              ],
            }),
            q1(
              "cre11b-gospel-20",
              "standard",
              "The Gospel of Luke emphasises Jesus as:",
              mcq(
                ["The King", "The Son of Man who came for all people", "A warrior", "Only a teacher"],
                1,
              ),
              "The Son of Man who came for all people",
              ["Luke — Jesus for all people."],
            ),
            bq({
              key: "cre11b-gospel-21",
              difficulty: "advanced",
              prompt:
                "Compare the emphases of the four Gospels.",
              answer: text(
              [
                "Matthew: King/Messiah; Mark: Servant; Luke: Son of Man for all; John: divine Son of God — same Jesus, different portraits",
                "Matthew King; Mark Servant; Luke Son of Man; John divine",
              ],
              ),
              finalAnswer:
                "Matthew=King, Mark=Servant, Luke=Son of Man, John=divine Son — different portraits of the same Jesus",
              steps: [
                ["Matthew and Mark.", "King / Servant.", "M1"],
                ["Luke and John.", "Son of Man / divine.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-gospel-22",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that Jesus' miracles were merely 'good moral teachings' with no divine significance.",
              answer: text(
              [
                "the Gospels present miracles as signs of Jesus' divine authority — healing, raising the dead, forgiving sins; they were not mere teachings but demonstrations of his identity as Son of God",
                "miracles were signs of divinity, not mere teachings",
              ],
              ),
              finalAnswer:
                "Jesus' miracles were signs of his divine authority, not merely moral teachings",
              steps: [
                ["Claim.", "Miracles were only teachings.", "M1"],
                ["Evaluation.", "They were signs of divinity.", "A1"],
              ],
            }),
            q1(
              "cre11b-gospel-23",
              "advanced",
              "Jesus ascended to heaven:",
              mcq(
                [
                  "Immediately after birth",
                  "Forty days after the resurrection",
                  "On the day of Pentecost",
                  "Before his crucifixion",
                ],
                1,
              ),
              "Forty days after the resurrection",
              ["Recall the ascension.", "Forty days after the resurrection."],
            ),
            bq({
              key: "cre11b-gospel-24",
              difficulty: "advanced",
              prompt:
                "Discuss the significance of the crucifixion and resurrection together for Christian belief.",
              answer: text(
              [
                "the crucifixion atones for sin; the resurrection defeats death and proves Jesus' divinity; together they are the heart of the gospel — Christ died for sins and rose again",
                "crucifixion atones; resurrection defeats death and proves divinity",
              ],
              ),
              finalAnswer:
                "Crucifixion atones for sin; resurrection defeats death — together they are the heart of the gospel",
              steps: [
                ["Crucifixion.", "Atonement for sin.", "M1"],
                ["Resurrection.", "Defeats death, proves divinity.", "A1"],
              ],
            }),
          ],
        }),
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "the-epistles-and-revelation",
          title: "The epistles and Revelation",
          summary:
            "Describe the apostolic letters, especially Paul's epistles, and the book of Revelation.",
          lesson: {
            objectives: [
              "Identify the major epistles and their authors",
              "Describe key teachings of Paul's letters",
              "Explain the message and purpose of Revelation",
            ],
            explanation: [
              "The epistles (letters) form the largest part of the New Testament. Paul wrote thirteen letters — Romans, Corinthians, Galatians, Ephesians, Philippians, Colossians, Thessalonians, Timothy, Titus, Philemon and Hebrews (debated). Peter, James, John and Jude also wrote letters.",
              "Paul's letters teach core Christian doctrine — justification by faith (Romans, Galatians), the body of Christ (1 Corinthians), spiritual gifts, love (1 Corinthians 13), and Christian living (Philippians — 'rejoice in the Lord always'). Romans is Paul's most systematic letter on salvation by grace through faith.",
              "Other epistles include James (faith and works), Peter (hope in suffering), John (love and truth), Jude (contend for the faith) and Hebrews (Christ's superiority). These letters guided early churches and remain authoritative teaching for Christians today.",
              "Revelation is the last book — an apocalyptic vision of the end times, written by John on Patmos. It depicts Christ's return, judgement on evil, the new heaven and new earth, and the victory of the Lamb over Satan. Its purpose is to encourage believers to persevere in faith amid persecution.",
            ],
            keyFacts: [
              {
                title: "Paul's epistles",
                statement:
                  "Thirteen letters; Romans teaches justification by faith.",
              },
              {
                title: "1 Corinthians 13",
                statement: "The love chapter — love is the greatest virtue.",
              },
              {
                title: "Revelation",
                statement:
                  "Apocalyptic vision of Christ's return and final victory.",
              },
              {
                title: "Other authors",
                statement:
                  "Peter, James, John and Jude wrote general epistles.",
              },
            ],
            workedExample: {
              problem:
                "What is the main theme of Paul's letter to the Romans?",
              steps: [
                "Romans is Paul's most systematic letter.",
                "It teaches justification by grace through faith in Christ.",
              ],
              answer:
                "Justification by grace through faith in Jesus Christ",
            },
            commonMistakes: [
              "Thinking Revelation is only about predicting dates — it is about perseverance and hope",
              "Confusing justification (declared righteous) with sanctification (growing in holiness)",
              "Ignoring that the epistles were written to real churches facing real problems",
            ],
            realLifeLink:
              "Kenyan churches study Paul's letters for guidance on marriage, wealth, forgiveness and church unity.",
            diagrams: [
              table(
                ["Book", "Author", "Main theme"],
                [
                  ["Romans", "Paul", "Justification by faith"],
                  ["1 Corinthians", "Paul", "Church unity and love"],
                  ["Galatians", "Paul", "Freedom in Christ"],
                  ["Philippians", "Paul", "Joy in the Lord"],
                  ["Revelation", "John", "Christ's return and victory"],
                ],
                "Key epistles and Revelation",
              ),
            ],
          },
          principles: [
            {
              kind: "definition",
              title: "Epistle",
              statement: "A letter — most of the New Testament consists of apostolic letters.",
            },
            {
              kind: "definition",
              title: "Justification by faith",
              statement:
                "Declared righteous before God through faith in Christ, not by works.",
            },
            {
              kind: "principle",
              title: "Perseverance",
              statement:
                "Revelation encourages believers to persevere in faith to the end.",
            },
          ],
          questions: [
            q1(
              "cre11b-epistle-01",
              "foundation",
              "An epistle is:",
              mcq(
                ["A gospel", "A letter", "A prophecy", "A psalm"],
                1,
              ),
              "A letter",
              ["Epistles are letters."],
            ),
            q1(
              "cre11b-epistle-02",
              "foundation",
              "Paul wrote how many epistles?",
              mcq(["Seven", "Nine", "Thirteen", "Twenty-one"], 2),
              "Thirteen",
              ["Paul wrote thirteen epistles."],
            ),
            q1(
              "cre11b-epistle-03",
              "foundation",
              "Romans is best known for teaching:",
              mcq(
                ["The Ten Commandments", "Justification by grace through faith", "The end times only", "How to build temples"],
                1,
              ),
              "Justification by grace through faith",
              ["Romans — justification by faith."],
            ),
            q1(
              "cre11b-epistle-04",
              "foundation",
              "1 Corinthians 13 is called the 'love chapter' because it teaches that:",
              mcq(
                ["Love is optional", "Love is the greatest virtue", "Love is only romantic", "Love replaces faith"],
                1,
              ),
              "Love is the greatest virtue",
              ["1 Cor 13 — love is greatest."],
            ),
            q1(
              "cre11b-epistle-05",
              "foundation",
              "The book of Revelation was written by:",
              mcq(["Paul", "Peter", "John", "James"], 2),
              "John",
              ["John wrote Revelation on Patmos."],
            ),
            q1(
              "cre11b-epistle-06",
              "foundation",
              "Revelation is described as:",
              mcq(
                ["A gospel", "Apocalyptic literature — visions of the end times", "A letter to one church only", "A history book"],
                1,
              ),
              "Apocalyptic literature — visions of the end times",
              ["Revelation is apocalyptic."],
            ),
            q1(
              "cre11b-epistle-07",
              "foundation",
              "Galatians teaches that Christians are:",
              mcq(
                ["Saved by keeping the law", "Free in Christ — justified by faith", "Required to be circumcised", "Saved by good works"],
                1,
              ),
              "Free in Christ — justified by faith",
              ["Galatians — freedom in Christ."],
            ),
            q1(
              "cre11b-epistle-08",
              "foundation",
              "Philippians encourages believers to:",
              mcq(
                ["Be anxious", "Rejoice in the Lord always", "Give up hope", "Follow the law strictly"],
                1,
              ),
              "Rejoice in the Lord always",
              ["Philippians 4:4 — rejoice always."],
            ),
            q1(
              "cre11b-epistle-09",
              "foundation",
              "James teaches that faith without works is:",
              mcq(
                ["Perfect", "Dead", "Enough for salvation automatically", "Better than works"],
                1,
              ),
              "Dead",
              ["James — faith without works is dead."],
            ),
            q1(
              "cre11b-epistle-10",
              "foundation",
              "Revelation ends with the hope of:",
              mcq(
                ["A new heaven and new earth", "The end of all hope", "The destruction of God", "No future"],
                0,
              ),
              "A new heaven and new earth",
              ["Revelation — new heaven and earth."],
            ),
            bq({
              key: "cre11b-epistle-11",
              difficulty: "standard",
              prompt: "State two key teachings of Paul's letter to the Romans.",
              answer: text(
              [
                "justification by grace through faith; all have sinned; wrath of God; righteousness from God",
                "justification by faith; all have sinned",
              ],
              ),
              finalAnswer:
                "Romans teaches justification by grace through faith and that all have sinned",
              steps: [
                ["Teaching 1.", "Justification by faith.", "B1"],
                ["Teaching 2.", "All have sinned / righteousness from God.", "B1"],
              ],
            }),
            q1(
              "cre11b-epistle-12",
              "standard",
              "Justification by faith means:",
              mcq(
                [
                  "Being made perfect instantly",
                  "Being declared righteous before God through faith in Christ",
                  "Earning salvation by works",
                  "Being forgiven without repentance",
                ],
                1,
              ),
              "Being declared righteous before God through faith in Christ",
              ["Justification = declared righteous by faith."],
            ),
            bq({
              key: "cre11b-epistle-13",
              difficulty: "standard",
              prompt: "Explain the difference between justification and sanctification.",
              answer: text(
              [
                "justification is being declared righteous through faith (once, at conversion); sanctification is the ongoing process of being made holy",
                "justification: declared righteous once; sanctification: ongoing holiness",
              ],
              ),
              finalAnswer:
                "Justification is being declared righteous through faith; sanctification is the ongoing process of holiness",
              steps: [
                ["Justification.", "Declared righteous once.", "M1"],
                ["Sanctification.", "Ongoing growth in holiness.", "A1"],
              ],
            }),
            q1(
              "cre11b-epistle-14",
              "standard",
              "1 Corinthians was written to a church struggling with:",
              mcq(
                ["Nothing", "Division, immorality and misuse of spiritual gifts", "Only poverty", "Only persecution"],
                1,
              ),
              "Division, immorality and misuse of spiritual gifts",
              ["1 Cor — division and immorality."],
            ),
            bq({
              key: "cre11b-epistle-15",
              difficulty: "standard",
              prompt:
                "Describe the purpose of the book of Revelation.",
              answer: text(
              [
                "to encourage persecuted believers to persevere in faith; to reveal Christ's ultimate victory over evil; to give hope of the new heaven and earth",
                "perseverance, hope, Christ's victory",
              ],
              ),
              finalAnswer:
                "Revelation encourages believers to persevere and reveals Christ's ultimate victory",
              steps: [
                ["Purpose 1.", "Encourage perseverance.", "M1"],
                ["Purpose 2.", "Reveal Christ's victory / hope.", "A1"],
              ],
            }),
            q1(
              "cre11b-epistle-16",
              "standard",
              "Hebrews emphasizes the superiority of:",
              mcq(
                ["Angels", "Christ over angels, prophets and the old covenant", "The law over grace", "Moses over Jesus"],
                1,
              ),
              "Christ over angels, prophets and the old covenant",
              ["Hebrews — Christ's superiority."],
            ),
            bq({
              key: "cre11b-epistle-17",
              difficulty: "standard",
              prompt:
                "Name two non-Pauline epistles and their authors.",
              answer: text(
              [
                "James (James), 1-2 Peter (Peter), 1-3 John (John), Jude (Jude), Hebrews (debated — possibly Paul or Apollos)",
                "James, Peter, John, Jude",
              ],
              ),
              finalAnswer:
                "James, Peter, John and Jude (Hebrews author is debated)",
              steps: [
                ["Name 1.", "James or Peter.", "B1"],
                ["Name 2.", "John or Jude.", "B1"],
              ],
            }),
            q1(
              "cre11b-epistle-18",
              "standard",
              "In Revelation, the 'Lamb' represents:",
              mcq(
                ["A literal animal", "Jesus Christ who was slain and rose again", "Satan", "The church only"],
                1,
              ),
              "Jesus Christ who was slain and rose again",
              ["The Lamb = Jesus."],
            ),
            bq({
              key: "cre11b-epistle-19",
              difficulty: "standard",
              prompt:
                "Explain what 'grace through faith' means in Paul's teaching.",
              answer: text(
              [
                "salvation is God's unmerited gift received by faith in Christ, not earned by good works or law-keeping",
                "salvation is gift by faith, not works",
              ],
              ),
              finalAnswer:
                "Grace through faith means salvation is God's unmerited gift received by faith, not earned by works",
              steps: [
                ["Grace.", "Unmerited gift.", "M1"],
                ["Faith.", "Received by faith, not works.", "A1"],
              ],
            }),
            q1(
              "cre11b-epistle-20",
              "standard",
              "The general epistles include all EXCEPT:",
              mcq(
                ["James", "1 Peter", "Romans", "Jude"],
                2,
              ),
              "Romans",
              ["Romans is Pauline; James, Peter, Jude are general epistles."],
            ),
            bq({
              key: "cre11b-epistle-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim that Revelation is only about predicting future dates.",
              answer: text(
              [
                "Revelation is apocalyptic literature aimed at encouraging persecuted believers — its purpose is perseverance, hope and worship of Christ, not date-setting; it uses symbols, not a timetable",
                "not date-setting; encourages perseverance and hope",
              ],
              ),
              finalAnswer:
                "Revelation is about encouraging perseverance and hope, not predicting dates",
              steps: [
                ["True purpose.", "Encourage persecuted believers.", "M1"],
                ["Not about.", "Date-setting / timetable.", "A1"],
              ],
            }),
            bq({
              key: "cre11b-epistle-22",
              difficulty: "advanced",
              prompt:
                "Discuss how Paul's doctrine of justification by faith might be misunderstood.",
              answer: text(
              [
                "some misunderstand it as 'faith without works' — Paul teaches faith produces good works (James clarifies); justification is not a licence for sin but freedom to live for God",
                "misunderstood as faith without works; faith produces works",
              ],
              ),
              finalAnswer:
                "Justification by faith is sometimes misunderstood as licence for sin — true faith produces good works",
              steps: [
                ["Misunderstanding.", "Faith without works.", "M1"],
                ["Correction.", "True faith produces works.", "A1"],
              ],
            }),
            q1(
              "cre11b-epistle-23",
              "advanced",
              "The 'new heaven and new earth' in Revelation represents:",
              mcq(
                ["A literal rebuilding only", "The final state of God's redeemed creation — eternity with God", "The end of all existence", "A temporary state"],
                1,
              ),
              "The final state of God's redeemed creation — eternity with God",
              ["New heaven and earth = eternal state with God."],
            ),
            bq({
              key: "cre11b-epistle-24",
              difficulty: "advanced",
              prompt:
                "How do the epistles guide Christian living today? Give two examples.",
              answer: text(
              [
                "Romans guides understanding of salvation; 1 Corinthians guides church unity and love; Philippians guides joy and contentment; James guides practical faith",
                "guidance on salvation, unity, love, joy, practical faith",
              ],
              ),
              finalAnswer:
                "The epistles guide believers on salvation, church unity, love, joy and practical Christian living",
              steps: [
                ["Example 1.", "Romans on salvation.", "M1"],
                ["Example 2.", "1 Cor on unity / Philippians on joy.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
