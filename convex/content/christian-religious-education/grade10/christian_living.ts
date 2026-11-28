import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Christian Religious Education, Strand 4: Christian
 * Living Today. Sub-strands: Christian Ethics and Morality; Human
 * Rights (Gender Based Violence); Marriage and Family. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const ethicsTable = table(
  ["Value", "Christian meaning", "Example"],
  [
    [
      "Love",
      "Selfless concern for others",
      "Helping a neighbour without expecting reward",
    ],
    [
      "Honesty",
      "Truthfulness in word and deed",
      "Returning extra change; admitting mistakes",
    ],
    [
      "Integrity",
      "Consistency between belief and action",
      "Keeping promises even when costly",
    ],
    [
      "Forgiveness",
      "Releasing resentment and seeking reconciliation",
      "Forgiving someone who wronged you",
    ],
    [
      "Stewardship",
      "Caring for God's creation and resources",
      "Using water and electricity wisely",
    ],
  ],
  "Core Christian values",
);

const gbvFlow = flow(
  "Understanding and responding to gender-based violence",
  [
    [
      "What is GBV?",
      "Violence directed at a person because of their gender — physical, sexual, emotional or economic.",
    ],
    [
      "Why it happens",
      "Harmful gender norms, power imbalance, poverty and weak enforcement.",
    ],
    [
      "Its effects",
      "Physical and psychological harm; broken families; cycles of violence.",
    ],
    [
      "How to respond",
      "Report to authorities or trusted adults; support survivors; challenge harmful norms.",
    ],
  ],
  {
    caption:
      "GBV violates human dignity and must be resisted by individuals and communities.",
  },
);

const familyTable = table(
  ["Role", "Christian understanding"],
  [
    [
      "Marriage",
      "A covenant between a man and a woman, reflecting Christ's love for the church",
    ],
    [
      "Husband's role",
      "To love his wife sacrificially, as Christ loved the church",
    ],
    [
      "Wife's role",
      "To respect and support her husband, as the church respects Christ",
    ],
    ["Children", "A gift from God to be nurtured in love and truth"],
    ["Parents' duty", "To teach children God's ways and provide for them"],
  ],
  "Christian understanding of marriage and family",
);

/* ------------------------------------------------------------------ */
/* Strand: Christian Living Today                                       */
/* ------------------------------------------------------------------ */

export const christianLiving: StrandSeed = {
  slug: "christian-living-today",
  title: "Christian Living Today",
  subStrands: [
    {
      slug: "christian-ethics-and-morality",
      title: "Christian Ethics and Morality",
      description:
        "Study Christian values — love, honesty, integrity, forgiveness and stewardship — and how they guide daily life.",
      concepts: [
        makeConcept({
          slug: "christian-ethics-and-morality",
          title: "Christian ethics and morality",
          summary:
            "Describe core Christian values and explain how they shape moral decision-making in daily life.",
          lesson: {
            objectives: [
              "Identify core Christian values",
              "Explain how Christian ethics guide decisions",
              "Apply Christian morality to real-life situations",
            ],
            explanation: [
              "Christian ethics are the moral principles by which believers live, grounded in God's character and revealed in Scripture. At the centre is love — Jesus called it the greatest commandment: 'Love the Lord your God with all your heart' and 'love your neighbour as yourself.' Christian morality flows from this love, expressed through honesty, integrity, forgiveness, justice and stewardship.",
              "Honesty means speaking truth and acting truthfully — not cheating, lying or deceiving. Integrity means consistency between what you believe and how you live — keeping promises, admitting mistakes and refusing to compromise principles for gain. These values build trust in families, schools and communities.",
              "Forgiveness is a distinctive Christian virtue — releasing resentment and seeking reconciliation even when wronged. Jesus forgave his executioners and taught that we must forgive others as God forgave us. Forgiveness does not mean ignoring wrongs but choosing not to be destroyed by them; it opens the way to healing and restored relationships.",
              "Stewardship means recognising that everything belongs to God and we are managers, not owners — of our time, talents, bodies and the environment. Christian ethics also address social issues: caring for the poor, defending the vulnerable, protecting human dignity and working for justice. Moral decisions require wisdom, prayer and sometimes difficult choices — but the goal is always to reflect Christ's character.",
            ],
            keyFacts: [
              {
                title: "Love",
                statement: "Greatest commandment — love God and neighbour.",
              },
              { title: "Honesty", statement: "Truthfulness in word and deed." },
              {
                title: "Integrity",
                statement: "Consistency between belief and action.",
              },
              {
                title: "Forgiveness",
                statement: "Releasing resentment; seeking reconciliation.",
              },
            ],
            workedExample: {
              problem:
                "A student finds KSh 500 on the school field and no one claims it. What would Christian ethics suggest they do?",
              steps: [
                "Honesty means not keeping what isn't yours.",
                "The student could hand it to the teacher or authorities to return to its owner.",
              ],
              answer:
                "Hand it in — honesty and integrity mean not keeping what isn't yours.",
            },
            commonMistakes: [
              "Thinking ethics are just rules — they flow from love and relationship with God",
              "Confusing forgiveness with forgetting or condoning wrong — it means releasing resentment",
              "Believing small choices don't matter — ethics apply to daily decisions",
              "Thinking morality is only for 'religious' matters — it shapes all of life",
            ],
            realLifeLink:
              "Kenyan businesses that practice honesty and fairness — like Equity Bank's commitment to integrity — build trust that attracts customers and investors, showing ethics is good business too.",
            diagrams: [ethicsTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Love",
              statement: "Greatest commandment — love God and neighbour.",
            },
            {
              kind: "principle",
              title: "Honesty",
              statement: "Truthfulness in word and deed.",
            },
            {
              kind: "principle",
              title: "Integrity",
              statement: "Consistency between belief and action.",
            },
            {
              kind: "principle",
              title: "Forgiveness",
              statement: "Release resentment; seek reconciliation.",
            },
          ],
          questions: [
            vq({
              key: "cre10-eth-1",
              difficulty: "foundation",
              prompt: "According to Jesus, what is the greatest commandment?",
              answer: mcq(
                [
                  "Keep the Sabbath",
                  "Love God and love your neighbour",
                  "Give tithes",
                  "Pray always",
                ],
                1,
              ),
              finalAnswer: "Love God and love your neighbour",
              steps: [
                s(
                  "Jesus called love the greatest commandment",
                  "Recall the teaching.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-eth-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Value", "Meaning"],
                [
                  ["Honesty", "Truthfulness in word and deed"],
                  ["?", "Consistency between belief and action"],
                  ["Forgiveness", "Releasing resentment"],
                ],
              ),
              answer: mcq(["Honesty", "Integrity", "Love", "Justice"], 1),
              finalAnswer: "Integrity",
              steps: [
                s(
                  "Consistency between belief and action is integrity",
                  "Match value to meaning.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-eth-3",
              difficulty: "standard",
              prompt:
                "Explain the difference between honesty and integrity, giving an example of each.",
              answer: text(
                "honesty is truthfulness in what you say and do — e.g. admitting you broke something; integrity is consistency between belief and action over time — e.g. keeping a promise even when it costs you",
                "honesty = truthfulness; integrity = consistency over time",
              ),
              finalAnswer:
                "Honesty is truthfulness; integrity is consistency between belief and action",
              steps: [
                s("Define honesty", "Truthfulness.", "M1"),
                s(
                  "Define integrity and give example",
                  "Consistency over time.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "cre10-eth-4",
              difficulty: "standard",
              prompt:
                "Why is forgiveness important in Christian ethics? Explain with an example.",
              answer: text(
                "forgiveness releases resentment and seeks reconciliation, reflecting God's forgiveness of us; e.g. forgiving a friend who wronged you opens the way to restored relationship and personal peace",
                "forgiveness releases resentment and reflects God's forgiveness; restores relationships",
              ),
              finalAnswer:
                "Forgiveness releases resentment and reflects God's forgiveness, restoring relationships",
              steps: [
                s(
                  "Explain why forgiveness matters",
                  "Releases resentment, reflects God.",
                  "M1",
                ),
                s("Give an example", "Forgiving a wronged friend.", "A1"),
              ],
            }),
            vq({
              key: "cre10-eth-5",
              difficulty: "advanced",
              prompt:
                "Discuss how stewardship applies to a Kenyan student's daily life.",
              answer: text(
                "stewardship means managing God's resources wisely — using water and electricity carefully, not wasting food, taking care of school property, using time and talents well; it recognises everything belongs to God and we are accountable managers",
                "managing water, energy, food, time and talents wisely as God's managers",
              ),
              finalAnswer:
                "Stewardship means wisely managing water, energy, food, time and talents as accountable managers of God's resources",
              steps: [
                s("Explain the concept", "We are managers, not owners.", "M1"),
                s(
                  "Give student examples",
                  "Water, energy, food, time, talents.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "human-rights-gender-based-violence",
      title: "Human Rights (Gender Based Violence)",
      description:
        "Understand human rights, gender-based violence, its causes, effects and how Christians should respond.",
      concepts: [
        makeConcept({
          slug: "human-rights-and-gender-based-violence",
          title: "Human rights and gender-based violence",
          summary:
            "Describe human rights, explain gender-based violence and its causes, and discuss Christian responses.",
          lesson: {
            objectives: [
              "Define human rights and their basis",
              "Explain what gender-based violence is and its causes",
              "Describe its effects and how to respond",
            ],
            explanation: [
              "Human rights are the basic rights and freedoms every person has simply because they are human — rights to life, dignity, equality, education, health and freedom from violence. Christians believe human rights reflect the image of God in every person: because every human bears God's image, every human has inherent dignity and worth.",
              "Gender-based violence (GBV) is violence directed at a person because of their gender — physical, sexual, emotional, psychological or economic harm. It includes domestic violence, rape, female genital mutilation, child marriage, sexual harassment and harmful cultural practices. GBV violates fundamental human rights and human dignity.",
              "GBV has deep causes: harmful gender norms that devalue women and girls, power imbalances, poverty and economic dependence, weak law enforcement, and cultural practices that tolerate violence. Its effects are devastating — physical injury, psychological trauma, broken families, school dropout, and cycles of violence passed to the next generation.",
              "Christians are called to respond to GBV with compassion and courage. This means supporting survivors, reporting abuse to authorities or trusted adults, challenging harmful cultural practices, teaching respect and equality, and advocating for just laws. Kenya has laws against GBV including the Protection Against Domestic Violence Act and the Sexual Offences Act. Silence and tolerance make GBV worse; faithful response makes a difference.",
            ],
            keyFacts: [
              {
                title: "Human rights",
                statement: "Basic rights every person has as a human being.",
              },
              {
                title: "GBV",
                statement:
                  "Violence directed at a person because of their gender.",
              },
              {
                title: "Forms",
                statement:
                  "Physical, sexual, emotional, psychological, economic.",
              },
              {
                title: "Response",
                statement:
                  "Support survivors, report abuse, challenge harmful norms.",
              },
            ],
            workedExample: {
              problem:
                "A neighbour beats his wife regularly. What should a Christian do, and why?",
              steps: [
                "This is domestic violence — a form of GBV violating her human rights.",
                "Report to authorities or a trusted adult; support the survivor; do not stay silent.",
              ],
              answer:
                "Report the abuse and support the wife — silence tolerates violence that violates human dignity.",
            },
            commonMistakes: [
              "Thinking GBV is only physical — it includes sexual, emotional, economic and psychological harm",
              "Believing culture justifies violence — harmful practices violate human dignity",
              "Staying silent to 'keep peace' — silence enables abuse",
              "Thinking GBV only affects women — men and boys can also be victims",
            ],
            realLifeLink:
              "Kenya's 'Nairobi Women's Hospital' and organisations like FIDA Kenya provide legal and medical support to GBV survivors — Christians often volunteer with such groups.",
            diagrams: [gbvFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Human rights",
              statement: "Basic rights every person has as a human being.",
            },
            {
              kind: "definition",
              title: "GBV",
              statement:
                "Violence directed at a person because of their gender.",
            },
            {
              kind: "principle",
              title: "Image of God",
              statement: "Every human has inherent dignity and worth.",
            },
            {
              kind: "law",
              title: "Kenya's laws",
              statement:
                "Protection Against Domestic Violence and Sexual Offences Acts criminalise GBV.",
            },
          ],
          questions: [
            vq({
              key: "cre10-gbv-1",
              difficulty: "foundation",
              prompt: "What does GBV stand for?",
              answer: mcq(
                [
                  "Gender-Based Violence",
                  "General Benefit Welfare",
                  "Government Bureau of Works",
                  "Global Business Ventures",
                ],
                0,
              ),
              finalAnswer: "Gender-Based Violence",
              steps: [
                s("GBV = Gender-Based Violence", "Recall the term.", "B1"),
              ],
            }),
            vq({
              key: "cre10-gbv-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing definition?",
              diagram: flow("Understanding GBV", [
                ["What is GBV?", "?"],
                ["Why it happens", "Harmful norms, power imbalance, poverty."],
                [
                  "How to respond",
                  "Report, support survivors, challenge norms.",
                ],
              ]),
              answer: mcq(
                [
                  "Violence against children only",
                  "Violence directed at a person because of their gender",
                  "Any kind of violence",
                  "Violence in the workplace only",
                ],
                1,
              ),
              finalAnswer:
                "Violence directed at a person because of their gender",
              steps: [
                s(
                  "GBV = violence because of gender",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gbv-3",
              difficulty: "standard",
              prompt: "Name two forms of gender-based violence.",
              answer: text(
                "physical violence (beating), sexual violence (rape, harassment), emotional/psychological abuse, economic abuse, harmful practices like FGM or forced marriage",
                "physical, sexual, emotional, economic or harmful practices",
              ),
              finalAnswer:
                "Two forms, e.g. physical violence and sexual violence",
              steps: [
                s("Give one correct form", "Physical or sexual.", "B1"),
                s(
                  "Give a second correct form",
                  "Emotional/economic/harmful practice.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-gbv-4",
              difficulty: "standard",
              prompt:
                "Explain two causes of gender-based violence in Kenyan society.",
              answer: text(
                "harmful gender norms that devalue women and girls; power imbalances between men and women; poverty and economic dependence; weak law enforcement; cultural practices that tolerate violence",
                "harmful norms, power imbalance, poverty, weak enforcement, culture",
              ),
              finalAnswer:
                "Two causes, e.g. harmful gender norms and power imbalance",
              steps: [
                s("Give one cause", "Norms or power or poverty.", "B1"),
                s("Give a second cause", "Enforcement or culture.", "B1"),
              ],
            }),
            vq({
              key: "cre10-gbv-5",
              difficulty: "advanced",
              prompt:
                "Discuss how Christians should respond to gender-based violence in their communities.",
              answer: text(
                "support survivors with compassion and practical help; report abuse to authorities; challenge harmful cultural practices and gender norms; teach respect and equality; advocate for just laws; pray for victims and perpetrators; refuse silence that enables violence",
                "support survivors, report, challenge norms, teach equality, advocate laws",
              ),
              finalAnswer:
                "Christians should support survivors, report abuse, challenge harmful norms and advocate for justice",
              steps: [
                s(
                  "Describe practical responses",
                  "Support, report, challenge.",
                  "M1",
                ),
                s(
                  "Describe attitudinal response",
                  "Teach equality, reject silence.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "marriage-and-family",
      title: "Marriage and Family",
      description:
        "Understand the Christian view of marriage, family roles and responsibilities, and challenges facing families today.",
      concepts: [
        makeConcept({
          slug: "marriage-and-family",
          title: "Marriage and family",
          summary:
            "Describe the Christian understanding of marriage, family roles, and challenges facing families today.",
          lesson: {
            objectives: [
              "Explain the Christian view of marriage",
              "Describe roles and responsibilities within the family",
              "Discuss challenges facing families today",
            ],
            explanation: [
              "Christianity views marriage as a sacred covenant — not just a contract but a lifelong commitment before God between a man and a woman. Paul describes marriage as reflecting Christ's love for the church: husbands are called to love their wives sacrificially, as Christ loved the church and gave himself for it; wives are called to respect and support their husbands. Marriage is meant to be a partnership of love, faith and mutual service.",
              "The family is God's design for raising children and building community. Parents have the primary responsibility to nurture children — providing for their physical needs, teaching them God's ways, modelling faith and character, and preparing them for life. Children are described as a gift from God, to be welcomed and raised in 'the training and instruction of the Lord.'",
              "Family roles are complementary, not about superiority. The husband's leadership is servant leadership — putting his family's needs first, as Christ did. The wife's support is valued partnership — her wisdom and contribution are essential. Both are called to submit to one another out of reverence for Christ, with love as the governing principle.",
              "Families today face challenges: economic pressure, urbanisation breaking extended family networks, single-parent households, domestic violence, infidelity, substance abuse and the influence of media. Christians respond by strengthening marriage through commitment, communication, forgiveness and shared faith; supporting families through community and church; and teaching young people healthy views of relationships grounded in biblical values.",
            ],
            keyFacts: [
              {
                title: "Marriage",
                statement: "Sacred covenant between man and woman before God.",
              },
              {
                title: "Husband",
                statement:
                  "Servant leadership — loves sacrificially as Christ loved.",
              },
              {
                title: "Wife",
                statement: "Respect and support — valued partnership.",
              },
              {
                title: "Parents' duty",
                statement: "Nurture children in love, truth and God's ways.",
              },
            ],
            workedExample: {
              problem:
                "A husband comes home exhausted and snaps at his wife. How should Christian values guide his response?",
              steps: [
                "Christ-like love means sacrificial care, not harshness.",
                "He should apologise, address the root stress, and treat his wife with respect.",
              ],
              answer:
                "He should apologise and respond with patience and respect — love means serving, not snapping.",
            },
            commonMistakes: [
              "Thinking husband's leadership means dominance — it is servant leadership",
              "Believing wife's role is inferior — it is valued partnership",
              "Thinking marriage is just a contract — it is a covenant before God",
              "Forgetting parents' duty to teach children God's ways, not just provide",
            ],
            realLifeLink:
              "Many Kenyan churches run marriage seminars and family counselling — recognising that strong families are the foundation of strong communities and nations.",
            diagrams: [familyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Marriage",
              statement: "Sacred covenant between man and woman before God.",
            },
            {
              kind: "principle",
              title: "Servant leadership",
              statement: "Husband leads by serving, as Christ served.",
            },
            {
              kind: "principle",
              title: "Partnership",
              statement: "Wife's support is valued, not inferior.",
            },
            {
              kind: "principle",
              title: "Parental duty",
              statement: "Nurture children in love, truth and God's ways.",
            },
          ],
          questions: [
            vq({
              key: "cre10-fam-1",
              difficulty: "foundation",
              prompt:
                "According to Christian teaching, marriage is best described as:",
              answer: mcq(
                [
                  "A business contract",
                  "A sacred covenant before God",
                  "A social arrangement",
                  "A temporary union",
                ],
                1,
              ),
              finalAnswer: "A sacred covenant before God",
              steps: [
                s(
                  "Marriage is a covenant before God",
                  "Recall the view.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-fam-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Role", "Christian understanding"],
                [
                  ["Marriage", "Covenant before God"],
                  ["Husband's role", "?"],
                  ["Wife's role", "Respect and support"],
                ],
              ),
              answer: mcq(
                ["Dominance", "Servant leadership", "Silence", "Provider only"],
                1,
              ),
              finalAnswer: "Servant leadership",
              steps: [
                s(
                  "Husband's role is servant leadership",
                  "Recall the role.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-fam-3",
              difficulty: "standard",
              prompt:
                "Explain what 'servant leadership' means in a Christian marriage.",
              answer: text(
                "the husband leads by serving his family — putting their needs first, loving sacrificially as Christ loved the church — not by dominating or controlling",
                "lead by serving family, love sacrificially, not dominate",
              ),
              finalAnswer:
                "Servant leadership means leading by serving and loving sacrificially, not dominating",
              steps: [
                s(
                  "Define servant leadership",
                  "Serve family, love sacrificially.",
                  "M1",
                ),
                s(
                  "Contrast with dominance",
                  "Not controlling or dominating.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "cre10-fam-4",
              difficulty: "standard",
              prompt: "Name two challenges facing families in Kenya today.",
              answer: text(
                "economic pressure and unemployment; urbanisation weakening extended families; domestic violence; infidelity; substance abuse; media influence",
                "economic pressure, urbanisation, domestic violence, infidelity, substance abuse",
              ),
              finalAnswer:
                "Two challenges, e.g. economic pressure and domestic violence",
              steps: [
                s("Give one challenge", "Economic or urban or violence.", "B1"),
                s(
                  "Give a second challenge",
                  "Infidelity or substance or media.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "cre10-fam-5",
              difficulty: "advanced",
              prompt:
                "Discuss the role of parents in nurturing children according to Christian teaching.",
              answer: text(
                "parents are called to provide for children's physical needs, teach them God's ways and values, model faith and character, pray for them, and prepare them for life — children are a gift from God to be raised 'in the training and instruction of the Lord'",
                "provide, teach God's ways, model faith, pray, prepare for life",
              ),
              finalAnswer:
                "Parents provide, teach God's ways, model faith and prepare children for life",
              steps: [
                s("Describe the duties", "Provide, teach, model, pray.", "M1"),
                s(
                  "Connect to biblical basis",
                  "Children as God's gift; train in the Lord.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
