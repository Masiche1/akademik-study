import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 History and Citizenship, Strand 3: Themes in World
 * History and Citizenship. Sub-strands: Enlightenment Ideas and the
 * American Revolution; International Organisations (Commonwealth of
 * Nations); Modern Slavery and Servitude. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const enlightenmentTable = table(
  ["Thinker", "Key idea"],
  [
    [
      "John Locke",
      "Government by consent; natural rights to life, liberty and property",
    ],
    ["Jean-Jacques Rousseau", "The social contract; people are born free"],
    [
      "Voltaire",
      "Freedom of speech and religion; opposed religious intolerance",
    ],
    ["Montesquieu", "Separation of powers: legislature, executive, judiciary"],
    ["Isaac Newton", "Reason and science could explain the natural world"],
  ],
  "Enlightenment thinkers and their ideas",
);

const revolutionFlow = flow(
  "Causes of the American Revolution",
  [
    [
      "Enlightenment ideas spread",
      "Colonists absorbed ideas of natural rights and consent of the governed.",
    ],
    [
      "British taxes imposed",
      "Stamp Act, Townshend Acts and Tea Act taxed colonists without representation.",
    ],
    [
      "'No taxation without representation'",
      "Colonists demanded a voice in decisions about their taxes.",
    ],
    [
      "War of Independence 1775-83",
      "Colonists fought Britain and declared independence in 1776.",
    ],
    [
      "New nation",
      "The United States of America was born with a constitution protecting rights.",
    ],
  ],
  {
    caption:
      "Enlightenment ideas inspired colonists to fight for independence and rights.",
  },
);

const orgsTable = table(
  ["Organisation", "Founded", "Purpose"],
  [
    [
      "League of Nations",
      "1920",
      "First attempt at world peace organisation after WWI",
    ],
    [
      "United Nations",
      "1945",
      "Maintain international peace and security; promote cooperation",
    ],
    [
      "Commonwealth of Nations",
      "1926 (modern form)",
      "Voluntary association of mostly former British territories",
    ],
    ["African Union", "2002", "Promote unity and development in Africa"],
  ],
  "Major international organisations",
);

const slaveryTable = table(
  ["Form", "Description"],
  [
    [
      "Transatlantic slave trade",
      "Millions of Africans captured and sold to the Americas (16th-19th centuries)",
    ],
    [
      "Chattel slavery",
      "People owned as property and forced to work without pay",
    ],
    [
      "Indentured labour",
      "Workers bound by contract for a fixed period, often under harsh conditions",
    ],
    [
      "Modern slavery",
      "Human trafficking, forced labour and child labour today",
    ],
  ],
  "Forms of slavery and servitude",
);

/* ------------------------------------------------------------------ */
/* Strand: Themes in World History and Citizenship                      */
/* ------------------------------------------------------------------ */

export const worldHistory: StrandSeed = {
  slug: "themes-in-world-history-and-citizenship",
  title: "Themes in World History and Citizenship",
  subStrands: [
    {
      slug: "enlightenment-and-american-revolution",
      title: "Enlightenment Ideas and the American Revolution",
      description:
        "Study the Enlightenment thinkers, their ideas, and how they inspired the American Revolution.",
      concepts: [
        makeConcept({
          slug: "enlightenment-ideas-and-the-american-revolution",
          title: "Enlightenment ideas and the American Revolution",
          summary:
            "Describe the key Enlightenment thinkers and ideas, and explain how they led to the American Revolution.",
          lesson: {
            objectives: [
              "Identify key Enlightenment thinkers and their ideas",
              "Explain the causes of the American Revolution",
              "Describe the outcomes of the American Revolution",
            ],
            explanation: [
              "The Enlightenment was an 18th-century European movement that emphasised reason, science and individual rights over tradition and authority. Thinkers like John Locke argued that government derives its power from the consent of the governed and that people have natural rights to life, liberty and property. Montesquieu proposed separation of powers; Voltaire championed freedom of speech and religion; Rousseau wrote of the social contract.",
              "These ideas spread to the American colonies, where colonists increasingly resented British rule. Britain imposed taxes — the Stamp Act, Townshend Acts and Tea Act — without giving colonists representation in Parliament. The colonists' cry 'No taxation without representation' captured their demand for a voice in decisions affecting them.",
              "The American Revolution (1775-83) began with clashes like Lexington and Concord and ended with British defeat at Yorktown. In 1776 the colonies declared independence, and in 1787 adopted a constitution creating a republic with separated powers and a Bill of Rights protecting individual freedoms. The revolution proved that people could overthrow unjust government and build a nation based on consent and rights.",
              "The American Revolution inspired later revolutions — the French Revolution of 1789, Latin American independence movements, and anti-colonial struggles in Africa and Asia. Its ideas — natural rights, democracy, constitutional government — remain foundations of modern political thought and Kenya's own constitutional tradition.",
            ],
            keyFacts: [
              {
                title: "Locke",
                statement:
                  "Government by consent; natural rights to life, liberty, property.",
              },
              {
                title: "Montesquieu",
                statement:
                  "Separation of powers: legislature, executive, judiciary.",
              },
              {
                title: "American Revolution",
                statement:
                  "1775-83; independence declared 1776; constitution 1787.",
              },
              {
                title: "Legacy",
                statement:
                  "Inspired later revolutions and foundations of democracy.",
              },
            ],
            workedExample: {
              problem:
                "Which Enlightenment idea most directly challenged the British government's authority over the American colonies?",
              steps: [
                "Locke argued government power comes from the consent of the governed.",
                "Colonists argued they never consented to British rule, so Britain had no right to tax them.",
              ],
              answer:
                "The idea of government by consent — colonists had not consented to British rule.",
            },
            commonMistakes: [
              "Confusing the American Revolution (1775-83) with the French Revolution (1789)",
              "Thinking colonists objected to all government — they objected to taxation without representation",
              "Forgetting that the constitution and Bill of Rights came after independence",
              "Thinking Enlightenment ideas were anti-religion — they emphasised reason alongside faith",
            ],
            realLifeLink:
              "Kenya's 2010 Constitution echoes the American idea that government power comes from the people — the preamble begins 'We the people of Kenya' just as America's begins 'We the People.'",
            diagrams: [enlightenmentTable, revolutionFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Consent of the governed",
              statement:
                "Government power derives from the people's consent (Locke).",
            },
            {
              kind: "principle",
              title: "Natural rights",
              statement:
                "Rights to life, liberty and property exist before government.",
            },
            {
              kind: "property",
              title: "Separation of powers",
              statement:
                "Legislature, executive and judiciary should be separate (Montesquieu).",
            },
            {
              kind: "convention",
              title: "American Revolution",
              statement: "1775-83; independence 1776; constitution 1787.",
            },
          ],
          questions: [
            vq({
              key: "hc10-world-1",
              difficulty: "foundation",
              prompt:
                "Which Enlightenment thinker argued that people have natural rights to life, liberty and property?",
              answer: mcq(["Voltaire", "Rousseau", "John Locke", "Newton"], 2),
              finalAnswer: "John Locke",
              steps: [
                s(
                  "Locke argued for natural rights",
                  "Recall the thinkers.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-world-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Idea", "Thinker"],
                [
                  ["Separation of powers", "Montesquieu"],
                  ["?", "Voltaire"],
                  ["Social contract", "Rousseau"],
                ],
              ),
              answer: mcq(
                [
                  "Natural rights",
                  "Freedom of speech and religion",
                  "Consent of the governed",
                  "Reason and science",
                ],
                1,
              ),
              finalAnswer: "Freedom of speech and religion",
              steps: [
                s(
                  "Voltaire championed freedom of speech and religion",
                  "Recall the thinkers.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-world-3",
              difficulty: "standard",
              prompt:
                "State two reasons why the American colonists revolted against Britain.",
              answer: text(
                "Britain imposed taxes (Stamp Act, Tea Act) without giving colonists representation in Parliament; colonists believed in natural rights and self-government inspired by Enlightenment ideas",
                "taxation without representation; Enlightenment ideas of rights and consent",
              ),
              finalAnswer:
                "Taxation without representation and Enlightenment ideas of natural rights and consent",
              steps: [
                s(
                  "State the taxation grievance",
                  "No representation in Parliament.",
                  "B1",
                ),
                s(
                  "State the ideological cause",
                  "Enlightenment rights and consent.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-world-4",
              difficulty: "standard",
              prompt: "What were two outcomes of the American Revolution?",
              answer: text(
                "the thirteen colonies gained independence as the United States of America; a constitution was adopted in 1787 with a Bill of Rights protecting individual freedoms",
                "independence of the USA; constitution and Bill of Rights",
              ),
              finalAnswer:
                "US independence and a constitution with a Bill of Rights",
              steps: [
                s("State independence", "USA formed.", "B1"),
                s(
                  "State constitutional outcome",
                  "Constitution 1787, Bill of Rights.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-world-5",
              difficulty: "advanced",
              prompt:
                "Discuss how the American Revolution influenced later struggles for freedom around the world.",
              answer: text(
                "it proved that people could overthrow unjust government and build republics based on consent and rights; its ideas inspired the French Revolution, Latin American independence and later anti-colonial movements in Africa and Asia",
                "proved people could overthrow unjust rule; inspired French and later independence movements",
              ),
              finalAnswer:
                "It proved people could overthrow unjust government and inspired later revolutions worldwide",
              steps: [
                s("Explain the precedent", "Overthrowing unjust rule.", "M1"),
                s(
                  "Give later influences",
                  "French, Latin American, African/Asian movements.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "international-organisations-commonwealth",
      title: "International Organisations (Commonwealth of Nations)",
      description:
        "Study the League of Nations, the United Nations, the Commonwealth and their role in world peace.",
      concepts: [
        makeConcept({
          slug: "international-organisations",
          title: "International organisations for peace",
          summary:
            "Describe the League of Nations, the United Nations, the Commonwealth and the African Union and their purposes.",
          lesson: {
            objectives: [
              "Describe the League of Nations and why it failed",
              "Explain the United Nations' structure and purposes",
              "Describe the Commonwealth of Nations and its membership",
            ],
            explanation: [
              "After the First World War, world leaders created the League of Nations (1920) — the first organisation dedicated to maintaining world peace. It aimed to prevent war through negotiation and collective security, but it failed because major powers like the USA never joined, and it could not stop aggression in the 1930s that led to the Second World War.",
              "The United Nations (UN) was founded in 1945 after WWII as a stronger replacement. Its main purposes are to maintain international peace and security, develop friendly relations among nations, and promote social progress and human rights. Its main organs include the General Assembly (all member states), the Security Council (responsible for peace and security, with five permanent members — USA, UK, Russia, China, France), and the International Court of Justice.",
              "The Commonwealth of Nations is a voluntary association of 56 countries, mostly former British territories, including Kenya. Members cooperate on trade, education, health, democracy and development. The Commonwealth Games and the Commonwealth Heads of Government Meetings are its best-known activities. Unlike the UN, it has no binding power — cooperation is voluntary.",
              "These organisations matter because global problems — wars, pandemics, climate change, trade — cross borders and cannot be solved by single countries. Kenya participates actively: it is a UN member, a Commonwealth member, and hosts UN offices. Understanding international organisations helps citizens see how Kenya connects to and depends on the wider world.",
            ],
            keyFacts: [
              {
                title: "League of Nations",
                statement:
                  "1920; first peace organisation; failed to stop WWII.",
              },
              {
                title: "United Nations",
                statement:
                  "1945; maintains peace, develops cooperation, promotes rights.",
              },
              {
                title: "Commonwealth",
                statement:
                  "Voluntary association of 56 mostly former British territories.",
              },
              {
                title: "Kenya's role",
                statement: "Member of UN, Commonwealth and African Union.",
              },
            ],
            workedExample: {
              problem:
                "Why did the League of Nations fail to prevent the Second World War?",
              steps: [
                "The USA, the world's emerging power, never joined the League.",
                "The League had no army and could not stop determined aggressors like Germany and Japan.",
              ],
              answer:
                "Key powers didn't join and it lacked enforcement power to stop aggression.",
            },
            commonMistakes: [
              "Confusing the League of Nations (1920) with the United Nations (1945)",
              "Thinking the Commonwealth is part of the UK government — it is a voluntary association of independent countries",
              "Forgetting that the UN Security Council has five permanent members with veto power",
              "Thinking international organisations can force countries to act — they depend on cooperation",
            ],
            realLifeLink:
              "Kenya hosts UN offices in Nairobi — the UN Environment Programme and UN-Habitat — making the city a hub for international cooperation on environment and urban development.",
            diagrams: [orgsTable],
          },
          principles: [
            {
              kind: "convention",
              title: "League of Nations",
              statement: "Founded 1920; failed to prevent WWII.",
            },
            {
              kind: "convention",
              title: "United Nations",
              statement: "Founded 1945; peace, cooperation, human rights.",
            },
            {
              kind: "definition",
              title: "Commonwealth",
              statement:
                "Voluntary association of 56 mostly former British territories.",
            },
            {
              kind: "property",
              title: "Security Council",
              statement:
                "Five permanent members: USA, UK, Russia, China, France.",
            },
          ],
          questions: [
            vq({
              key: "hc10-org-1",
              difficulty: "foundation",
              prompt:
                "Which organisation was founded in 1945 to maintain international peace after WWII?",
              answer: mcq(
                [
                  "League of Nations",
                  "United Nations",
                  "Commonwealth",
                  "African Union",
                ],
                1,
              ),
              finalAnswer: "United Nations",
              steps: [
                s("UN founded 1945 after WWII", "Recall the dates.", "B1"),
              ],
            }),
            vq({
              key: "hc10-org-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Organisation", "Founded"],
                [
                  ["League of Nations", "1920"],
                  ["United Nations", "?"],
                  ["Commonwealth", "1926 (modern form)"],
                ],
              ),
              answer: mcq(["1919", "1945", "2002", "1963"], 1),
              finalAnswer: "1945",
              steps: [s("UN founded in 1945", "Recall the date.", "B1")],
            }),
            vq({
              key: "hc10-org-3",
              difficulty: "standard",
              prompt: "State two purposes of the United Nations.",
              answer: text(
                "maintain international peace and security; develop friendly relations among nations and promote social progress and human rights",
                "maintain peace/security; friendly relations and human rights",
              ),
              finalAnswer:
                "Maintain international peace and security; promote friendly relations and human rights",
              steps: [
                s("State the peace purpose", "Peace and security.", "B1"),
                s(
                  "State the cooperation purpose",
                  "Friendly relations, rights.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-org-4",
              difficulty: "standard",
              prompt:
                "Explain why the Commonwealth of Nations is different from the United Nations.",
              answer: text(
                "the Commonwealth is a voluntary association of mostly former British territories that cooperate on trade, education and development; the UN is a global body with binding Security Council decisions including peace enforcement",
                "Commonwealth = voluntary association of former British territories; UN = global with binding decisions",
              ),
              finalAnswer:
                "Commonwealth is a voluntary association of former British territories; the UN is global with binding powers",
              steps: [
                s(
                  "Describe the Commonwealth",
                  "Voluntary, former British territories.",
                  "M1",
                ),
                s(
                  "Contrast with the UN",
                  "Global, binding Security Council.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "hc10-org-5",
              difficulty: "advanced",
              prompt:
                "Evaluate the role of international organisations in solving global problems, using two examples.",
              answer: text(
                "they coordinate responses beyond any single nation's capacity — e.g. the UN coordinates peacekeeping and health responses like vaccination campaigns; the Commonwealth supports development and democracy among members; their limits include dependence on member cooperation and funding",
                "they coordinate global responses (peacekeeping, health, development) but depend on cooperation",
              ),
              finalAnswer:
                "They coordinate responses to global problems like peacekeeping and health, though they depend on member cooperation",
              steps: [
                s(
                  "Give two correct examples",
                  "UN peacekeeping/health; Commonwealth development.",
                  "M1",
                ),
                s(
                  "State a limitation",
                  "Dependence on cooperation/funding.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "modern-slavery-and-servitude",
      title: "Modern Slavery and Servitude",
      description:
        "Study the history of slavery, its abolition, and the persistence of modern slavery and human trafficking.",
      concepts: [
        makeConcept({
          slug: "modern-slavery-and-servitude",
          title: "Modern slavery and servitude",
          summary:
            "Describe the transatlantic slave trade, its abolition, and the forms of modern slavery and human trafficking today.",
          lesson: {
            objectives: [
              "Describe the transatlantic slave trade and its effects",
              "Explain how and when slavery was abolished",
              "Identify forms of modern slavery and human trafficking",
            ],
            explanation: [
              "From the 16th to 19th centuries, European powers ran the transatlantic slave trade, capturing and selling millions of Africans to work on plantations in the Americas. Enslaved people were treated as property — bought, sold, branded and forced to work without pay. The trade devastated African societies: populations fell, wars increased as communities raided each other for captives, and African economies were distorted.",
              "The trade was eventually abolished through a combination of African resistance, European moral campaigns and economic change. Britain abolished the slave trade in 1807 and slavery itself in 1833; other powers followed over the 19th century. Abolition did not end exploitation — formerly enslaved people often became indentured labourers under similarly harsh conditions, and colonial systems continued to extract cheap labour.",
              "Modern slavery persists in new forms. Human trafficking — the illegal transport and exploitation of people — forces victims into forced labour, sexual exploitation, domestic servitude and child labour. The International Labour Organization estimates millions are trapped in modern slavery worldwide. Kenya is both a source and destination for trafficking, with victims exploited in domestic work, agriculture, fishing and commercial sex.",
              "The fight against slavery continues through law and awareness. Kenya's Constitution prohibits slavery and servitude, and laws criminalise human trafficking. International bodies like the UN and ILO work to eliminate it. As citizens, we can recognise the signs of trafficking, support victims, and refuse to participate in exploitative practices — remembering that freedom and dignity are fundamental human rights.",
            ],
            keyFacts: [
              {
                title: "Transatlantic trade",
                statement:
                  "Millions of Africans sold to the Americas, 16th-19th centuries.",
              },
              {
                title: "Abolition",
                statement:
                  "Britain abolished trade 1807, slavery 1833; others followed.",
              },
              {
                title: "Modern slavery",
                statement:
                  "Human trafficking, forced labour, child labour today.",
              },
              {
                title: "Kenya's law",
                statement:
                  "Constitution prohibits slavery and servitude; trafficking is criminal.",
              },
            ],
            workedExample: {
              problem:
                "A person is promised a job in the city but on arrival has their passport taken and is forced to work without pay. What form of exploitation is this?",
              steps: [
                "Taking documents and forcing unpaid work is forced labour / human trafficking.",
                "This is modern slavery — the person is not free.",
              ],
              answer:
                "Human trafficking leading to forced labour — a form of modern slavery.",
            },
            commonMistakes: [
              "Thinking slavery ended completely in the 19th century — it persists in modern forms",
              "Confusing indentured labour (contract-bound) with slavery (owned property)",
              "Believing trafficking only happens across borders — it can happen within countries",
              "Forgetting that Kenya's constitution prohibits slavery — it is illegal",
            ],
            realLifeLink:
              "In 2021 Kenya enacted a comprehensive anti-trafficking law, and organisations like the Counter Trafficking in Persons Advisory Committee work to rescue victims and prosecute traffickers.",
            diagrams: [slaveryTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Transatlantic slave trade",
              statement:
                "Millions of Africans sold to the Americas, 16th-19th centuries.",
            },
            {
              kind: "definition",
              title: "Human trafficking",
              statement:
                "Illegal transport and exploitation of people for profit.",
            },
            {
              kind: "law",
              title: "Kenya's Constitution",
              statement: "Prohibits slavery, servitude and trafficking.",
            },
            {
              kind: "principle",
              title: "Freedom and dignity",
              statement: "Fundamental human rights that slavery violates.",
            },
          ],
          questions: [
            vq({
              key: "hc10-slav-1",
              difficulty: "foundation",
              prompt:
                "In which centuries did the transatlantic slave trade operate?",
              answer: mcq(
                ["10th-12th", "16th-19th", "20th only", "5th-7th"],
                1,
              ),
              finalAnswer: "16th-19th centuries",
              steps: [
                s(
                  "Transatlantic slave trade was 16th-19th centuries",
                  "Recall the period.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-slav-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Form", "Description"],
                [
                  [
                    "Transatlantic slave trade",
                    "Africans sold to the Americas",
                  ],
                  ["?", "People transported and exploited illegally today"],
                  ["Indentured labour", "Contract-bound workers"],
                ],
              ),
              answer: mcq(
                [
                  "Chattel slavery",
                  "Human trafficking",
                  "Serfdom",
                  "Corvée labour",
                ],
                1,
              ),
              finalAnswer: "Human trafficking",
              steps: [
                s(
                  "Illegal transport and exploitation today is trafficking",
                  "Recall the forms.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-slav-3",
              difficulty: "standard",
              prompt:
                "Name two effects of the transatlantic slave trade on Africa.",
              answer: text(
                "millions of people were taken, reducing populations; African economies were distorted as communities raided each other for captives and lost labour",
                "population loss; economic distortion and increased warfare",
              ),
              finalAnswer:
                "Population loss and economic distortion (including increased warfare)",
              steps: [
                s("State a demographic effect", "Millions taken.", "B1"),
                s(
                  "State an economic/social effect",
                  "Distorted economies, warfare.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-slav-4",
              difficulty: "standard",
              prompt:
                "Give two examples of modern slavery or human trafficking.",
              answer: text(
                "forced labour in factories or farms; sexual exploitation; domestic servitude; child labour in mines or on farms",
                "forced labour, sexual exploitation, domestic servitude or child labour",
              ),
              finalAnswer:
                "Two forms, e.g. forced labour and sexual exploitation",
              steps: [
                s(
                  "Give one correct form",
                  "Forced labour or trafficking.",
                  "B1",
                ),
                s(
                  "Give a second correct form",
                  "Sexual exploitation/domestic/child labour.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-slav-5",
              difficulty: "advanced",
              prompt:
                "Discuss why slavery persists today despite being abolished legally.",
              answer: text(
                "poverty and desperation make people vulnerable to deceptive recruitment; weak law enforcement and corruption allow traffickers to operate; demand for cheap labour and exploitation creates profit; victims often cannot escape due to fear, debt bondage or lack of documents",
                "poverty, weak enforcement, profit motive and victims' vulnerability",
              ),
              finalAnswer:
                "Poverty, weak enforcement, profit motive and victim vulnerability keep slavery alive",
              steps: [
                s("Explain the supply side", "Poverty and deception.", "M1"),
                s(
                  "Explain the demand/enforcement side",
                  "Profit motive, weak laws, trapped victims.",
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
