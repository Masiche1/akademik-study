import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 History and Citizenship, Strand 4: Themes in
 * Contemporary History and Citizenship. Sub-strands: Peace and Conflict
 * Transformations in Kenya; Digital Citizenship Technology; Equality
 * and Non-Discrimination. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const peaceFlow = flow(
  "From conflict to peace in Kenya",
  [
    [
      "Post-independence tensions",
      "Regional and ethnic inequalities breed competition and suspicion.",
    ],
    [
      "2007-08 post-election violence",
      "Disputed election results trigger widespread violence and displacement.",
    ],
    [
      "National accord 2008",
      "Kofi Annan-mediated agreement creates a coalition government.",
    ],
    [
      "2010 Constitution",
      "New constitution devolves power and strengthens rights and institutions.",
    ],
    [
      "Peacebuilding",
      "Truth, justice, reconciliation and devolved governance promote lasting peace.",
    ],
  ],
  {
    caption:
      "Kenya's journey from conflict to peace involved dialogue, reform and constitutional change.",
  },
);

const digitalTable = table(
  ["Digital right/duty", "What it means"],
  [
    ["Access", "Right to connect and use digital technologies"],
    ["Safety", "Protecting personal information and avoiding harmful content"],
    ["Responsibility", "Not spreading false information or hate speech"],
    ["Digital literacy", "Skills to find, evaluate and use information online"],
    ["Cybersecurity", "Protecting devices and data from theft or attack"],
  ],
  "Rights and responsibilities of digital citizenship",
);

const equalityTable = table(
  ["Principle", "Meaning"],
  [
    ["Equality", "All people have the same worth and opportunities"],
    [
      "Non-discrimination",
      "No one is treated unfairly because of who they are",
    ],
    ["Affirmative action", "Deliberate measures to correct past disadvantage"],
    ["Inclusion", "Making sure everyone can participate fully"],
  ],
  "Equality and non-discrimination",
);

/* ------------------------------------------------------------------ */
/* Strand: Themes in Contemporary History and Citizenship               */
/* ------------------------------------------------------------------ */

export const contemporaryHistory: StrandSeed = {
  slug: "themes-in-contemporary-history-and-citizenship",
  title: "Themes in Contemporary History and Citizenship",
  subStrands: [
    {
      slug: "peace-and-conflict-transformations-in-kenya",
      title: "Peace and Conflict Transformations in Kenya",
      description:
        "Study Kenya's journey from post-election violence to peace through dialogue, reform and devolution.",
      concepts: [
        makeConcept({
          slug: "peace-and-conflict-in-kenya",
          title: "Peace and conflict transformations in Kenya",
          summary:
            "Describe the causes of Kenya's post-2007 election violence and the peacebuilding measures that followed.",
          lesson: {
            objectives: [
              "Explain the causes of Kenya's post-2007 election violence",
              "Describe the peacebuilding measures that followed",
              "Evaluate the role of the 2010 Constitution in promoting peace",
            ],
            explanation: [
              "Kenya's independence in 1963 brought hope, but the new nation inherited deep inequalities. Land was concentrated among a few, regional development was uneven, and politics became tied to ethnic identity. These tensions simmered for decades, occasionally erupting in conflicts like the violence after the 1992 and 1997 elections.",
              "The crisis peaked after the disputed December 2007 election. When incumbent Mwai Kibaki was declared winner over Raila Odinga, violence erupted — over 1,000 people were killed and hundreds of thousands displaced, mostly along ethnic lines. The country faced its worst crisis since independence.",
              "Peace was restored through a combination of local and international efforts. Kofi Annan, former UN Secretary-General, mediated the National Accord of February 2008, creating a coalition government with Kibaki as president and Odinga as prime minister. The violence stopped, and Kenya began a process of reform.",
              "The deepest transformation came with the 2010 Constitution, approved by referendum. It devolved power to 47 counties, strengthened the bill of rights, created independent institutions and addressed land issues. Devolution gave previously marginalised regions resources and representation, reducing the zero-sum competition for central power that had fuelled conflict. Truth, justice and reconciliation efforts, including the Truth, Justice and Reconciliation Commission, also helped Kenyans confront the past.",
            ],
            keyFacts: [
              {
                title: "2007-08 violence",
                statement:
                  "Disputed election triggered ethnic violence; 1,000+ killed.",
              },
              {
                title: "National Accord 2008",
                statement: "Kofi Annan-mediated coalition ended the violence.",
              },
              {
                title: "2010 Constitution",
                statement:
                  "Devolved power to 47 counties; strengthened rights.",
              },
              {
                title: "Root causes",
                statement:
                  "Land inequality, regional marginalisation, ethnic politics.",
              },
            ],
            workedExample: {
              problem:
                "What was the National Accord of 2008, and how did it help restore peace in Kenya?",
              steps: [
                "Kofi Annan mediated negotiations between Kibaki and Odinga.",
                "It created a coalition government (Kibaki president, Odinga prime minister), ending the violence.",
              ],
              answer:
                "A power-sharing agreement that created a coalition government and ended the post-election violence.",
            },
            commonMistakes: [
              "Thinking the 2007 violence was caused only by the election result — deeper inequalities were the root cause",
              "Confusing the 2008 National Accord (power-sharing) with the 2010 Constitution (structural reform)",
              "Forgetting that devolution to 47 counties was a key peacebuilding measure",
              "Thinking peacebuilding is only about stopping violence — it includes justice and reconciliation",
            ],
            realLifeLink:
              "Kenya's 2010 Constitution is often called the 'peace constitution' because devolution addressed the marginalisation that fuelled conflict — counties now control their own budgets and development.",
            diagrams: [peaceFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "2007-08 crisis",
              statement:
                "Post-election violence killed over 1,000 and displaced hundreds of thousands.",
            },
            {
              kind: "convention",
              title: "National Accord",
              statement: "2008 power-sharing agreement ended the violence.",
            },
            {
              kind: "convention",
              title: "2010 Constitution",
              statement: "Devolved power to 47 counties; strengthened rights.",
            },
            {
              kind: "principle",
              title: "Root causes",
              statement:
                "Land inequality, regional marginalisation and ethnic politics fuelled conflict.",
            },
          ],
          questions: [
            vq({
              key: "hc10-peace-1",
              difficulty: "foundation",
              prompt:
                "What triggered the widespread violence in Kenya after the December 2007 election?",
              answer: mcq(
                [
                  "A natural disaster",
                  "The disputed election result declaring Kibaki the winner",
                  "A foreign invasion",
                  "A workers' strike",
                ],
                1,
              ),
              finalAnswer:
                "The disputed election result declaring Kibaki the winner",
              steps: [
                s(
                  "Disputed 2007 result triggered violence",
                  "Recall the cause.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-peace-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing step?",
              diagram: flow("From conflict to peace in Kenya", [
                ["Post-election violence", "2007-08 crisis."],
                ["?", "Kofi Annan-mediated agreement creates coalition."],
                ["2010 Constitution", "Devolution and rights reform."],
              ]),
              answer: mcq(
                [
                  "National Accord 2008",
                  "Independence 1963",
                  "Mau Mau",
                  "Berlin Conference",
                ],
                0,
              ),
              finalAnswer: "National Accord 2008",
              steps: [
                s(
                  "The coalition agreement was the 2008 National Accord",
                  "Recall the event.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-peace-3",
              difficulty: "standard",
              prompt:
                "State two root causes of Kenya's post-2007 election violence.",
              answer: text(
                "land inequality and concentration among a few; regional marginalisation and uneven development; ethnic politics and competition for central power",
                "land inequality; regional marginalisation; ethnic politics",
              ),
              finalAnswer:
                "Land inequality, regional marginalisation and ethnic politics",
              steps: [
                s("State one root cause", "Land or marginalisation.", "B1"),
                s(
                  "State a second root cause",
                  "Ethnic politics or development.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-peace-4",
              difficulty: "standard",
              prompt:
                "How did the 2010 Constitution contribute to peace in Kenya?",
              answer: text(
                "it devolved power to 47 counties giving marginalised regions resources and representation; it strengthened the bill of rights and created independent institutions; it reduced zero-sum competition for central power",
                "devolution to counties, stronger rights, reduced competition for central power",
              ),
              finalAnswer:
                "Devolution to 47 counties, stronger rights and institutions reduced conflict drivers",
              steps: [
                s("Explain devolution", "Power/resources to counties.", "M1"),
                s(
                  "Explain rights/institutions",
                  "Bill of rights, independent bodies.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "hc10-peace-5",
              difficulty: "advanced",
              prompt:
                "Evaluate whether Kenya's peacebuilding after 2008 has been successful, giving reasons.",
              answer: text(
                "largely successful: the violence stopped, the 2010 Constitution devolved power and a new constitution was peacefully adopted; however challenges remain — elections still carry tension, corruption and inequality persist, and devolution is still being implemented",
                "largely successful but challenges remain in elections, corruption and implementation",
              ),
              finalAnswer:
                "Largely successful — peace restored and reform enacted, though challenges remain",
              steps: [
                s(
                  "Give success evidence",
                  "Peace, constitution, devolution.",
                  "M1",
                ),
                s(
                  "Give remaining challenges",
                  "Election tension, corruption, implementation.",
                  "A1",
                ),
              ],
              notes: ["A balanced answer is required for full marks."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "digital-citizenship-technology",
      title: "Digital Citizenship Technology",
      description:
        "Understand digital citizenship — rights, responsibilities, safety and literacy in the digital age.",
      concepts: [
        makeConcept({
          slug: "digital-citizenship-and-technology",
          title: "Digital citizenship and technology",
          summary:
            "Describe digital rights and responsibilities, online safety, digital literacy and cybercrime awareness.",
          lesson: {
            objectives: [
              "Define digital citizenship",
              "Explain digital rights and responsibilities",
              "Describe online safety, digital literacy and cybercrime",
            ],
            explanation: [
              "Digital citizenship means being a responsible, ethical and safe participant in the digital world — using technology in ways that respect others' rights and contribute positively to society. As Kenya's internet access grows, digital citizenship has become essential for every citizen, especially young people who spend much of their lives online.",
              "Digital citizens have rights: access to digital technologies, freedom of expression online, privacy and protection of personal information. They also have responsibilities: not spreading false information or hate speech, respecting others' privacy and intellectual property, protecting personal data, and reporting harmful content. Digital rights come with digital duties.",
              "Online safety is a core skill. This includes creating strong passwords, being careful about sharing personal information, recognising phishing scams and fake news, and protecting devices with security software. Digital literacy — the ability to find, evaluate and use information online — is increasingly important: not everything on the internet is true or safe.",
              "Cybercrime is a growing threat. This includes hacking, identity theft, online fraud (like '419' scams), cyberbullying and the spread of harmful content. Kenya has laws against cybercrime, including the Computer Misuse and Cybercrimes Act. Digital citizens should protect themselves, report crimes and avoid participating in online exploitation — remembering that online actions have real-world consequences.",
            ],
            keyFacts: [
              {
                title: "Digital citizenship",
                statement:
                  "Responsible, ethical participation in the digital world.",
              },
              {
                title: "Rights",
                statement:
                  "Access, free expression, privacy, protection of information.",
              },
              {
                title: "Responsibilities",
                statement:
                  "No false info/hate speech, respect privacy, protect data.",
              },
              {
                title: "Cybercrime",
                statement:
                  "Hacking, fraud, identity theft, cyberbullying — illegal online.",
              },
            ],
            workedExample: {
              problem:
                "A student receives a message claiming to be from their bank asking for their PIN 'to verify their account.' What should they do?",
              steps: [
                "Banks never ask for PINs by message — this is a phishing scam.",
                "They should not share the PIN, delete the message and report it.",
              ],
              answer:
                "Do not share the PIN; it's a phishing scam — report it to the bank and authorities.",
            },
            commonMistakes: [
              "Thinking online actions have no consequences — they do, legally and socially",
              "Sharing personal information (PINs, passwords, location) publicly",
              "Believing everything online is true — digital literacy requires evaluation",
              "Participating in cyberbullying or spreading false information",
            ],
            realLifeLink:
              "Kenya's 'Digital Literacy Programme' in schools teaches students to use technology safely and wisely — recognising that digital citizenship is now part of basic education.",
            diagrams: [digitalTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Digital citizenship",
              statement:
                "Responsible, ethical participation in the digital world.",
            },
            {
              kind: "property",
              title: "Digital rights",
              statement:
                "Access, expression, privacy, protection of information.",
            },
            {
              kind: "property",
              title: "Digital responsibilities",
              statement:
                "No false info/hate speech, respect privacy, protect data.",
            },
            {
              kind: "law",
              title: "Cybercrime",
              statement:
                "Hacking, fraud, identity theft and cyberbullying are illegal.",
            },
          ],
          questions: [
            vq({
              key: "hc10-dig-1",
              difficulty: "foundation",
              prompt: "What is digital citizenship?",
              answer: mcq(
                [
                  "Owning a smartphone",
                  "Responsible, ethical participation in the digital world",
                  "Working in the tech industry",
                  "Having social media accounts",
                ],
                1,
              ),
              finalAnswer:
                "Responsible, ethical participation in the digital world",
              steps: [
                s(
                  "Digital citizenship = responsible online participation",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dig-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Digital right/duty", "Example"],
                [
                  ["Access", "Right to connect online"],
                  ["Safety", "?"],
                  ["Responsibility", "No hate speech"],
                ],
              ),
              answer: mcq(
                [
                  "Spreading any information",
                  "Protecting personal information and avoiding harmful content",
                  "Sharing passwords with friends",
                  "Posting anonymously always",
                ],
                1,
              ),
              finalAnswer:
                "Protecting personal information and avoiding harmful content",
              steps: [
                s(
                  "Safety means protecting info and avoiding harm",
                  "Recall the duty.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dig-3",
              difficulty: "standard",
              prompt: "State two responsibilities of a digital citizen.",
              answer: text(
                "not spreading false information or hate speech; respecting others' privacy and intellectual property; protecting personal data; reporting harmful content",
                "no false info/hate speech; respect privacy; protect data",
              ),
              finalAnswer:
                "Not spreading false info/hate speech and respecting privacy/protecting data",
              steps: [
                s(
                  "State one responsibility",
                  "No false info or privacy.",
                  "B1",
                ),
                s(
                  "State a second responsibility",
                  "Protect data or report harm.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dig-4",
              difficulty: "standard",
              prompt:
                "Give two examples of cybercrime and explain why they are harmful.",
              answer: text(
                "online fraud/identity theft steals money and identity; cyberbullying harms victims' mental health; hacking breaches privacy and security",
                "fraud/identity theft steals; cyberbullying harms; hacking breaches privacy",
              ),
              finalAnswer:
                "Two examples with harms, e.g. fraud steals money and cyberbullying harms victims",
              steps: [
                s(
                  "Name two cybercrimes",
                  "Fraud, hacking, cyberbullying.",
                  "B1",
                ),
                s(
                  "Explain the harm",
                  "Money loss, privacy breach, emotional harm.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-dig-5",
              difficulty: "advanced",
              prompt:
                "Evaluate the impact of social media on Kenyan society, giving one benefit and one challenge.",
              answer: text(
                "benefit: connects people, spreads information quickly, supports businesses and activism; challenge: spreads misinformation, enables cyberbullying and privacy violations, can deepen divisions",
                "benefit: connection/information/business; challenge: misinformation/cyberbullying/division",
              ),
              finalAnswer:
                "Social media connects and informs (benefit) but also spreads misinformation and enables harm (challenge)",
              steps: [
                s(
                  "Give a correct benefit",
                  "Connection, information, business.",
                  "M1",
                ),
                s(
                  "Give a correct challenge",
                  "Misinformation, bullying, division.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "equality-and-non-discrimination",
      title: "Equality and Non-Discrimination",
      description:
        "Understand equality, non-discrimination, affirmative action and inclusion in Kenyan society.",
      concepts: [
        makeConcept({
          slug: "equality-and-non-discrimination",
          title: "Equality and non-discrimination",
          summary:
            "Explain equality, non-discrimination, affirmative action and inclusion, and their place in the Kenyan Constitution.",
          lesson: {
            objectives: [
              "Define equality and non-discrimination",
              "Explain affirmative action and inclusion",
              "Describe how the Constitution promotes equality",
            ],
            explanation: [
              "Equality means that all people have the same worth and should have the same opportunities, regardless of who they are. Non-discrimination means that no one should be treated unfairly because of their ethnicity, gender, religion, disability, age or other characteristics. These are not just ideals — they are legal rights guaranteed by Kenya's Constitution.",
              "The Constitution of Kenya 2010 is explicit: Article 27 guarantees equality and freedom from discrimination. It prohibits discrimination in all spheres of life — employment, education, health, land, and public services. This was a significant advance: for the first time, Kenyan law named specific protected grounds and required the state to promote equality.",
              "However, formal equality does not always produce real equality. Some groups have faced historical disadvantage — women, persons with disabilities, marginalised communities. Affirmative action (also called positive discrimination) is a deliberate measure to correct past disadvantage — for example, the 'two-thirds gender rule' requiring no more than two-thirds of any elective body be of one gender, or reserved seats for marginalised groups. The goal is not unfair advantage but creating a level playing field.",
              "Inclusion means making sure everyone can participate fully in society — not just legally allowed but actually able to access education, jobs, services and opportunities. Promoting equality requires more than laws: it needs changed attitudes, accessible facilities, fair policies and active efforts by individuals and institutions. Kenya's journey toward equality continues, but the constitutional framework provides the foundation.",
            ],
            keyFacts: [
              {
                title: "Equality",
                statement: "All people have the same worth and opportunities.",
              },
              {
                title: "Non-discrimination",
                statement: "No unfair treatment based on who you are.",
              },
              {
                title: "Constitution",
                statement:
                  "Article 27 guarantees equality and freedom from discrimination.",
              },
              {
                title: "Affirmative action",
                statement: "Deliberate measures to correct past disadvantage.",
              },
            ],
            workedExample: {
              problem:
                "A company refuses to hire someone because of their ethnicity. Which constitutional right is violated, and what could be done?",
              steps: [
                "Refusing employment based on ethnicity is discrimination.",
                "Article 27 of the Constitution prohibits discrimination; the person could report to the commission or court.",
              ],
              answer:
                "Article 27's right to equality and freedom from discrimination; report to the relevant commission or court.",
            },
            commonMistakes: [
              "Confusing equality (same opportunities) with uniformity (everyone treated identically regardless of need)",
              "Thinking affirmative action is 'unfair' — it corrects historical disadvantage to create real equality",
              "Believing discrimination only happens in obvious ways — it can be subtle and systemic",
              "Forgetting that the Constitution legally guarantees equality — it is enforceable",
            ],
            realLifeLink:
              "Kenya's 'two-thirds gender rule' — requiring no more than two-thirds of elective bodies be one gender — is affirmative action in action, aiming to correct women's historical under-representation in politics.",
            diagrams: [equalityTable],
          },
          principles: [
            {
              kind: "law",
              title: "Article 27",
              statement: "Guarantees equality and freedom from discrimination.",
            },
            {
              kind: "definition",
              title: "Equality",
              statement: "Same worth and opportunities for all people.",
            },
            {
              kind: "definition",
              title: "Non-discrimination",
              statement: "No unfair treatment based on identity.",
            },
            {
              kind: "principle",
              title: "Affirmative action",
              statement: "Deliberate measures to correct past disadvantage.",
            },
          ],
          questions: [
            vq({
              key: "hc10-eq-1",
              difficulty: "foundation",
              prompt:
                "Which article of the Kenyan Constitution guarantees equality and freedom from discrimination?",
              answer: mcq(
                ["Article 10", "Article 27", "Article 50", "Article 95"],
                1,
              ),
              finalAnswer: "Article 27",
              steps: [
                s(
                  "Article 27 guarantees equality",
                  "Recall the article.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-eq-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Concept", "Meaning"],
                [
                  ["Equality", "Same worth and opportunities"],
                  ["?", "No unfair treatment based on identity"],
                  ["Inclusion", "Everyone can participate fully"],
                ],
              ),
              answer: mcq(
                [
                  "Equality",
                  "Non-discrimination",
                  "Affirmative action",
                  "Justice",
                ],
                1,
              ),
              finalAnswer: "Non-discrimination",
              steps: [
                s(
                  "No unfair treatment is non-discrimination",
                  "Match term to meaning.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-eq-3",
              difficulty: "standard",
              prompt: "Explain what affirmative action is and why it is used.",
              answer: text(
                "affirmative action is deliberate measures to correct past disadvantage for groups like women or marginalised communities; it is used because formal equality alone does not overcome historical barriers, so targeted measures create a level playing field",
                "deliberate measures to correct past disadvantage; creates level playing field",
              ),
              finalAnswer:
                "Affirmative action corrects past disadvantage to create real equality",
              steps: [
                s(
                  "Define affirmative action",
                  "Deliberate corrective measures.",
                  "M1",
                ),
                s("Explain why", "Overcomes historical barriers.", "A1"),
              ],
            }),
            vq({
              key: "hc10-eq-4",
              difficulty: "standard",
              prompt:
                "Give an example of discrimination in Kenya and explain how the Constitution addresses it.",
              answer: text(
                "e.g. denying a job or service because of ethnicity, gender or disability; Article 27 prohibits discrimination and the person can seek redress from the relevant commission or court",
                "e.g. job denial by ethnicity; Article 27 prohibits it; seek redress",
              ),
              finalAnswer:
                "Discrimination like job denial by ethnicity is prohibited by Article 27; victims can seek redress",
              steps: [
                s("Give a correct example", "Employment/service denial.", "B1"),
                s(
                  "Explain the constitutional remedy",
                  "Article 27; commissions/courts.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-eq-5",
              difficulty: "advanced",
              prompt:
                "Discuss the difference between formal equality and real equality, using Kenya's two-thirds gender rule as an example.",
              answer: text(
                "formal equality means laws treat everyone the same; real equality means outcomes are fair despite historical disadvantage; the two-thirds gender rule is affirmative action that goes beyond formal equality to ensure women are represented in elective bodies",
                "formal = same laws; real = fair outcomes; two-thirds rule corrects under-representation",
              ),
              finalAnswer:
                "Formal equality = same laws; real equality = fair outcomes — the gender rule uses affirmative action for real equality",
              steps: [
                s(
                  "Distinguish formal vs real equality",
                  "Same laws vs fair outcomes.",
                  "M1",
                ),
                s(
                  "Apply to the gender rule",
                  "Affirmative action for representation.",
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
