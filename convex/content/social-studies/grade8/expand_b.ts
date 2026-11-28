import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 8 Social Studies (Junior School), expansion strand B.
 * Strand: People Relationships and Governance. Covers family
 * structures and roles, community and peer relationships,
 * ethnic groups and cultures of Kenya, languages and
 * communication, rules and laws, and leadership and
 * citizenship. Existing strands "environment-and-development"
 * and "economic-activities-and-trade" are not repeated here.
 * Key prefix: ss8b-. */

const familyTable = table(
  ["Type of family", "Who is in it", "Example"],
  [
    ["Nuclear", "Father, mother and children", "A family of four in Nairobi"],
    [
      "Extended",
      "Nuclear family plus grandparents, uncles, aunts",
      "A home with three generations",
    ],
    [
      "Single-parent",
      "One parent raising the children",
      "A mother raising her two children",
    ],
    [
      "Blended",
      "Two families joined by marriage",
      "Step-parents and step-siblings",
    ],
  ],
  "Types of families in Kenya",
);

const conflictFlow = flow(
  "Steps for resolving a conflict peacefully",
  [
    ["Stay calm", "Do not shout or insult; control your anger."],
    ["Listen", "Hear the other person's side without interrupting."],
    ["Talk it over", "Explain your feelings honestly and respectfully."],
    ["Find a solution", "Agree on a fair way forward together."],
    ["Forgive and move on", "Shake hands and continue the friendship."],
  ],
  {
    caption:
      "Peaceful talk solves most quarrels between friends and neighbours.",
  },
);

const ethnicTable = table(
  ["Ethnic group", "Main region", "Known for"],
  [
    ["Kikuyu", "Central Kenya", "Farming and business"],
    ["Luo", "Western Kenya", "Fishing and farming"],
    ["Luhya", "Western Kenya", "Farming and trade"],
    ["Kalenjin", "Rift Valley", "Athletics and farming"],
    [
      "Maasai",
      "Rift Valley and southern Kenya",
      "Cattle herding and colourful dress",
    ],
    ["Kamba", "Eastern Kenya", "Crafts and trade"],
  ],
  "Some of Kenya's ethnic groups",
);

const languageTable = table(
  ["Language", "Status", "Where it is used"],
  [
    [
      "Kiswahili",
      "National language",
      "Everyday speech, markets, transport, media",
    ],
    [
      "English",
      "Official language",
      "Government, courts, schools, universities",
    ],
    ["Mother tongues", "Community languages", "Home, family and local events"],
  ],
  "Languages of Kenya",
);

const justiceFlow = flow(
  "How a case moves through the justice system",
  [
    ["Complaint", "A person reports a crime or dispute to the police."],
    ["Investigation", "Police gather evidence and question witnesses."],
    ["Charge", "The accused is taken to court."],
    ["Trial", "A judge hears both sides and decides the facts."],
    ["Judgment", "The court gives its decision and sentence if needed."],
  ],
  { caption: "The police investigate; the courts decide." },
);

const citizenshipRing = ring(
  "The cycle of good citizenship",
  [
    ["Obey the law", "Follow rules that keep everyone safe."],
    ["Participate", "Vote, join community work and help others."],
    ["Respect others", "Treat people fairly whatever their background."],
    ["Contribute", "Pay taxes, work hard and protect shared resources."],
  ],
  {
    centre: "Good citizen",
    caption: "Citizenship is a cycle of duty and respect, repeated every day.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: People Relationships and Governance                         */
/* ------------------------------------------------------------------ */

export const socialStudies8ExpandB: StrandSeed = {
  slug: "people-relationships-and-governance",
  title: "People Relationships and Governance",
  subStrands: [
    {
      slug: "people-and-relationships",
      title: "People and Relationships",
      description:
        "Describe family structures and roles and explain how community and peer relationships are built and maintained.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "family-structures-and-roles",
          title: "Family structures and roles",
          summary:
            "Identify types of families in Kenya and describe the roles of family members.",
          lesson: {
            objectives: [
              "Define a family and identify its types",
              "Describe the roles of family members",
              "Explain why the family is important to society",
            ],
            explanation: [
              "A family is a group of people related by blood, marriage or adoption who live together and care for one another. The family is the smallest unit of society and the first place where children learn values, language and behaviour.",
              "Families take different forms. A nuclear family has a father, mother and children. An extended family includes grandparents, uncles, aunts and cousins, often living together or nearby. A single-parent family has one parent raising the children, while a blended family joins two families through marriage. In Kenya all these forms exist and are respected.",
              "Every family member has a role. Parents provide food, shelter, education and guidance. Children help with chores and care for younger siblings. Grandparents pass on wisdom, stories and traditions. When each person does their role, the family stays strong and united.",
              "Families are important because they give children love, security and identity. They teach respect, responsibility and cooperation that children carry into school, work and community life. Strong families make strong communities and a strong nation.",
            ],
            keyFacts: [
              {
                title: "Family",
                statement:
                  "People related by blood, marriage or adoption who care for one another.",
              },
              {
                title: "Nuclear family",
                statement: "Father, mother and children living together.",
              },
              {
                title: "Extended family",
                statement:
                  "Nuclear family plus grandparents, uncles, aunts and cousins.",
              },
              {
                title: "Family roles",
                statement:
                  "Parents provide and guide; children help; grandparents teach tradition.",
              },
            ],
            workedExample: {
              problem:
                "Amina lives with her parents, two siblings and her grandmother. What type of family is this?",
              steps: [
                "The household includes parents, children and a grandparent.",
                "A family with more than the nuclear unit is an extended family.",
              ],
              answer: "Extended family",
            },
            commonMistakes: [
              "Thinking only a father, mother and children make a family — extended and single-parent families are families too",
              "Believing children have no role — helping at home is a real responsibility",
              "Assuming all families look the same — families differ in size and structure",
            ],
            realLifeLink:
              "In many Kenyan homes, grandparents raise grandchildren or uncles support nephews' school fees, showing how extended families share responsibilities.",
            diagrams: [familyTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Family",
              statement:
                "People related by blood, marriage or adoption who live together and care for one another.",
            },
            {
              kind: "property",
              title: "Types",
              statement:
                "Nuclear, extended, single-parent and blended families all exist in Kenya.",
            },
            {
              kind: "principle",
              title: "Roles",
              statement:
                "Each member has duties; when everyone contributes, the family thrives.",
            },
          ],
          questions: [
            q1(
              "ss8b-fam-01",
              "foundation",
              "A family is best described as:",
              mcq(
                [
                  "Any group of people living in one house",
                  "People related by blood, marriage or adoption who care for one another",
                  "Only a father and mother",
                  "A group of friends",
                ],
                1,
              ),
              "People related by blood, marriage or adoption who care for one another",
              ["Recall the definition of a family."],
            ),
            q1(
              "ss8b-fam-02",
              "foundation",
              "A nuclear family consists of:",
              mcq(
                [
                  "Father, mother, children and grandparents",
                  "Father, mother and their children",
                  "Only brothers and sisters",
                  "One parent and many relatives",
                ],
                1,
              ),
              "Father, mother and their children",
              ["Nuclear means the smallest family unit."],
            ),
            q1(
              "ss8b-fam-03",
              "foundation",
              "An extended family includes:",
              mcq(
                [
                  "Only parents and children",
                  "Grandparents, uncles, aunts and cousins in addition to the nuclear family",
                  "Neighbours and friends",
                  "Only brothers",
                ],
                1,
              ),
              "Grandparents, uncles, aunts and cousins in addition to the nuclear family",
              ["Extended means the wider family network."],
            ),
            q1(
              "ss8b-fam-04",
              "foundation",
              "A single-parent family is one where:",
              mcq(
                [
                  "The parents are divorced and angry",
                  "One parent raises the children",
                  "There are no children",
                  "The children live alone",
                ],
                1,
              ),
              "One parent raises the children",
              ["Single-parent means one parent heads the household."],
            ),
            q1(
              "ss8b-fam-05",
              "foundation",
              "A blended family is formed when:",
              mcq(
                [
                  "Two families join through marriage, bringing step-parents and step-siblings",
                  "A family adopts a child",
                  "Grandparents move in",
                  "A family moves to the city",
                ],
                0,
              ),
              "Two families join through marriage, bringing step-parents and step-siblings",
              ["Blended families combine two households through remarriage."],
            ),
            q1(
              "ss8b-fam-06",
              "foundation",
              "Which of the following is NOT a type of family?",
              mcq(
                [
                  "Extended family",
                  "Nuclear family",
                  "Community family",
                  "Single-parent family",
                ],
                2,
              ),
              "Community family",
              [
                "Community is not a family type; it is a wider group of neighbours.",
              ],
            ),
            q1(
              "ss8b-fam-07",
              "foundation",
              "Name two roles of parents in a family.",
              text([
                "provide food and shelter; guide and discipline children",
                "provide food, shelter and education; teach values",
                "give money and love; protect children",
              ]),
              "e.g. providing food and shelter, and guiding children",
              ["Any two parental roles.", "Recall family roles."],
            ),
            q1(
              "ss8b-fam-08",
              "foundation",
              "Children in a family should:",
              mcq(
                [
                  "Do nothing at home",
                  "Obey parents, help with chores and respect elders",
                  "Only play all day",
                  "Disobey grandparents",
                ],
                1,
              ),
              "Obey parents, help with chores and respect elders",
              ["Children have duties too."],
            ),
            q1(
              "ss8b-fam-09",
              "foundation",
              "Grandparents in a family mainly:",
              mcq(
                [
                  "Provide food and shelter",
                  "Pass on wisdom, stories and traditions",
                  "Pay school fees only",
                  "Cook every meal",
                ],
                1,
              ),
              "Pass on wisdom, stories and traditions",
              [
                "Grandparents are the family historians and teachers of tradition.",
              ],
            ),
            q1(
              "ss8b-fam-10",
              "foundation",
              "Why is the family called the smallest unit of society?",
              mcq(
                [
                  "Because it has few people",
                  "Because it is where individuals first learn values and behaviour",
                  "Because it lives in one house",
                  "Because it has no money",
                ],
                1,
              ),
              "Because it is where individuals first learn values and behaviour",
              ["The family is the first school of life."],
            ),
            q1(
              "ss8b-fam-11",
              "standard",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Parents, children, uncles and aunts",
                  "One parent and two children",
                  "Only grandparents",
                  "Father, mother and children only",
                ],
                0,
              ),
              "Parents, children, uncles and aunts",
              [
                "The table row is Extended; extended families include wider relatives.",
              ],
              familyTable,
            ),
            q1(
              "ss8b-fam-12",
              "standard",
              "Explain two ways the family is important to an individual.",
              text([
                "it gives love, security and a sense of identity; it teaches values, language and behaviour",
                "provides food and shelter; teaches respect and responsibility",
                "children learn first lessons there; family supports members in hard times",
              ]),
              "e.g. the family gives love and security and teaches values",
              ["Any two valid points.", "Explain, do not just list."],
            ),
            q1(
              "ss8b-fam-13",
              "standard",
              "What is the difference between a nuclear family and an extended family?",
              text([
                "nuclear is parents and children only; extended adds grandparents, uncles, aunts and cousins",
                "nuclear is small; extended is large with more relatives",
                "nuclear has two parents; extended has one parent",
              ]),
              "Nuclear = parents and children; extended = wider relatives included",
              ["Compare the two family types clearly."],
            ),
            q1(
              "ss8b-fam-14",
              "standard",
              "State two responsibilities of children at home.",
              text([
                "obeying parents; helping with household chores",
                "doing homework; respecting elders; caring for siblings",
                "cleaning, fetching water and listening to parents",
              ]),
              "e.g. obeying parents and helping with chores",
              ["Any two child responsibilities."],
            ),
            q1(
              "ss8b-fam-15",
              "standard",
              "How does an extended family help its members during hard times, such as a funeral or illness?",
              text([
                "relatives share food, money and labour; everyone contributes to support the affected member",
                "the whole family gathers, shares costs and helps with work and care",
                "extended family members donate money, food and time to help",
              ]),
              "Relatives share food, money and labour to support the family",
              ["Mutual support is the strength of extended families."],
            ),
            q1(
              "ss8b-fam-16",
              "standard",
              "A child was adopted by a couple who now raise him as their own son. What type of family relationship is this?",
              mcq(
                [
                  "No relationship — he is not related by blood",
                  "A family relationship created by adoption",
                  "Only a friendship",
                  "A neighbour relationship",
                ],
                1,
              ),
              "A family relationship created by adoption",
              ["Adoption creates a legal family bond."],
            ),
            q1(
              "ss8b-fam-17",
              "standard",
              "Explain why knowing your family history and relatives is valuable.",
              text([
                "it gives a sense of identity and belonging; you learn your roots and family values from elders",
                "you understand where you come from and build strong family ties",
                "family history teaches traditions and connects you to ancestors",
              ]),
              "It builds identity, belonging and preserves family traditions",
              ["Identity and tradition are the key ideas."],
            ),
            bq({
              key: "ss8b-fam-18",
              difficulty: "standard",
              prompt:
                "State three roles that family members play in keeping a family strong.",
              answer: text([
                "parents provide and guide; children obey and help; grandparents pass on traditions",
                "providing food and shelter, teaching values, sharing responsibilities",
                "love and care, discipline, cooperation in chores",
              ]),
              finalAnswer:
                "e.g. parents provide and guide, children help, grandparents teach tradition",
              steps: [
                [
                  "Identify the roles of different members.",
                  "Parents, children and grandparents each have duties.",
                  "B1",
                ],
                [
                  "Give three roles.",
                  "One mark per correct role, max 3.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid family roles."],
            }),
            q1(
              "ss8b-fam-19",
              "standard",
              "A family moves from a village to Nairobi. Explain one challenge and one benefit for family relationships.",
              text([
                "challenge: less time together as parents work far away; benefit: better schools and opportunities for children",
                "challenge: losing extended family support; benefit: access to services and jobs",
                "they may be busier but children get better education",
              ]),
              "Challenge: less family time/support; benefit: better services and opportunities",
              ["Consider both sides of urban migration."],
            ),
            q1(
              "ss8b-fam-20",
              "advanced",
              "Some people say children should obey all elders even when the elders are wrong. Discuss this view.",
              text([
                "respect is good but blind obedience is dangerous; children should listen respectfully and may question wrong actions politely",
                "obeying elders shows respect but blindly following wrong instructions can harm the family; wise children balance respect with honesty",
                "partly agree — respect elders, but wrongdoing should be questioned respectfully",
              ]),
              "Respect elders but question wrongdoing respectfully — blind obedience is not always right",
              ["Weigh respect against doing what is right."],
            ),
            q1(
              "ss8b-fam-21",
              "advanced",
              "Explain how the values taught in the family shape a person's character in later life.",
              text([
                "children copy what they see at home; honesty, hard work and respect learned early become habits used at school and work",
                "family teaches right from wrong; those lessons guide decisions and behaviour throughout life",
                "values like honesty and responsibility are internalised and carried into adulthood",
              ]),
              "Family values become lifelong habits that guide behaviour",
              ["Link early learning to adult character."],
            ),
            q1(
              "ss8b-fam-22",
              "advanced",
              "Compare the responsibilities of a father and a mother in a typical Kenyan family.",
              text([
                "both provide and care for children; the father may provide income and protection while the mother nurtures and manages the home — roles overlap",
                "each should provide for, protect and love the children; specific duties depend on the family",
                "roles vary by family but both parents share providing, guiding and loving",
              ]),
              "Both provide, protect and guide; specific duties vary by family",
              ["Avoid stereotypes; recognise shared and varied roles."],
            ),
            q1(
              "ss8b-fam-23",
              "advanced",
              "Why is the family considered the foundation of society and the nation?",
              text([
                "families produce and raise citizens; values, unity and cooperation learned at home build strong communities and nation",
                "society is made of families; if families are strong, communities and the nation are strong",
                "families teach respect, work and unity — the qualities that hold a nation together",
              ]),
              "Families raise citizens and transmit the values that hold society together",
              ["Think of society as built from families upward."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "community-and-peer-relationships",
          title: "Community and peer relationships",
          summary:
            "Describe the community, friendship and peer relationships and how to resolve conflicts peacefully.",
          lesson: {
            objectives: [
              "Define community, friendship and peer group",
              "Explain cooperation and peer pressure",
              "Describe steps for resolving conflicts peacefully",
            ],
            explanation: [
              "A community is a group of people living in the same area who share resources, rules and interests — a village, an estate or a school. Community members depend on one another for security, water, markets and support. A peer is a person of about the same age, and the peer group strongly influences how young people behave.",
              "Friendship is built on trust, respect, honesty and shared interests. Good friends support each other in good times and bad. Peer pressure is the influence friends have on each other — it can be positive, like encouraging study, or negative, like pressuring someone to cheat or try drugs.",
              "Cooperation means working together for a common goal. Communities cooperate through harambee projects, clean-ups, security patrols and helping neighbours. Cooperation makes tasks easier and builds strong bonds.",
              "Conflicts between friends, neighbours or community members are normal. They are resolved peacefully by staying calm, listening, talking honestly, finding a fair solution and forgiving. elders and leaders often help mediate when people cannot agree. Peaceful resolution keeps relationships and community harmony intact.",
            ],
            keyFacts: [
              {
                title: "Community",
                statement:
                  "People living in the same area who share resources and interests.",
              },
              { title: "Peer", statement: "A person of about the same age." },
              {
                title: "Peer pressure",
                statement:
                  "Influence friends have on each other's choices — can be positive or negative.",
              },
              {
                title: "Cooperation",
                statement: "Working together for a common goal.",
              },
            ],
            workedExample: {
              problem:
                "Two friends quarrel over a borrowed ball that was damaged. Outline how they can resolve the conflict.",
              steps: [
                "Both calm down and listen to each other's side.",
                "They agree the borrower will pay for repairs or replace the ball.",
                "They shake hands and remain friends.",
              ],
              answer: "Calm talk, fair agreement on repair cost, forgiveness",
            },
            commonMistakes: [
              "Thinking peer pressure is always bad — it can also encourage positive behaviour",
              "Believing conflicts should be fought with fists — talking resolves most disputes",
              "Ignoring community rules — they exist to protect everyone",
            ],
            realLifeLink:
              "Kenyan communities practise harambee — members contributing money or labour for projects like schools, clinics and water tanks.",
            diagrams: [conflictFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Community",
              statement:
                "People living in the same area who share resources and interests.",
            },
            {
              kind: "definition",
              title: "Peer pressure",
              statement:
                "The influence a peer group has on an individual's choices.",
            },
            {
              kind: "principle",
              title: "Peaceful resolution",
              statement:
                "Conflicts are best solved by calm talk, fairness and forgiveness.",
            },
          ],
          questions: [
            q1(
              "ss8b-com-01",
              "foundation",
              "A community is best described as:",
              mcq(
                [
                  "Only a group of family members",
                  "People living in the same area who share resources and interests",
                  "A group of strangers in a market",
                  "Only school children",
                ],
                1,
              ),
              "People living in the same area who share resources and interests",
              ["Recall the definition of community."],
            ),
            q1(
              "ss8b-com-02",
              "foundation",
              "A peer is:",
              mcq(
                [
                  "An older person in the community",
                  "A person of about the same age",
                  "A teacher",
                  "A parent",
                ],
                1,
              ),
              "A person of about the same age",
              ["Peer means someone in your age group."],
            ),
            q1(
              "ss8b-com-03",
              "foundation",
              "Friendship is mainly built on:",
              mcq(
                [
                  "Money and gifts",
                  "Trust, respect and shared interests",
                  "Physical strength",
                  "Being famous",
                ],
                1,
              ),
              "Trust, respect and shared interests",
              ["Trust and respect are the base of friendship."],
            ),
            q1(
              "ss8b-com-04",
              "foundation",
              "Peer pressure is:",
              mcq(
                [
                  "Pressure from teachers to study",
                  "The influence friends have on each other's choices",
                  "Pressure from parents",
                  "Pressure from police",
                ],
                1,
              ),
              "The influence friends have on each other's choices",
              ["Peers influence peers."],
            ),
            q1(
              "ss8b-com-05",
              "foundation",
              "Cooperation means:",
              mcq(
                [
                  "Competing against each other",
                  "Working together for a common goal",
                  "Working alone",
                  "Arguing over resources",
                ],
                1,
              ),
              "Working together for a common goal",
              ["Co-operation = working together."],
            ),
            q1(
              "ss8b-com-06",
              "foundation",
              "Which of the following is a good community activity?",
              mcq(
                [
                  "Blocking the road with garbage",
                  "A harambee to build a school or borehole",
                  "Stealing from neighbours",
                  "Refusing to help in emergencies",
                ],
                1,
              ),
              "A harambee to build a school or borehole",
              ["Harambee is community cooperation."],
            ),
            q1(
              "ss8b-com-07",
              "foundation",
              "A good friend should:",
              mcq(
                [
                  "Always agree with you even when you are wrong",
                  "Be honest, loyal and supportive",
                  "Share your secrets with everyone",
                  "Only be friends when it benefits them",
                ],
                1,
              ),
              "Be honest, loyal and supportive",
              ["Good friends tell the truth and support you."],
            ),
            q1(
              "ss8b-com-08",
              "foundation",
              "Peer pressure can be positive when friends encourage you to:",
              mcq(
                [
                  "Cheat in exams",
                  "Study hard and avoid bad company",
                  "Skip school",
                  "Steal",
                ],
                1,
              ),
              "Study hard and avoid bad company",
              ["Positive pressure pushes you toward good choices."],
            ),
            q1(
              "ss8b-com-09",
              "foundation",
              "Community members depend on one another for:",
              mcq(
                [
                  "Nothing — everyone is independent",
                  "Security, water, markets and support",
                  "Only entertainment",
                  "Only money",
                ],
                1,
              ),
              "Security, water, markets and support",
              ["Communities share resources and services."],
            ),
            q1(
              "ss8b-com-10",
              "standard",
              "Explain two benefits of cooperation in a community.",
              text([
                "tasks are finished faster and easier; people build trust and unity",
                "cooperation saves money and energy; it strengthens relationships",
                "shared work achieves more; community bonds grow stronger",
              ]),
              "e.g. work is easier and faster, and community unity grows",
              ["Any two valid benefits."],
            ),
            q1(
              "ss8b-com-11",
              "standard",
              "What is negative peer pressure? Give an example.",
              text([
                "friends pushing you to do something wrong, e.g. cheating, trying drugs or skipping school",
                "when peers force you into bad behaviour such as stealing or bullying",
                "influence to do harmful things like drugs or truancy",
              ]),
              "Pressure to do something wrong, e.g. drugs or cheating",
              ["Define and give an example."],
            ),
            q1(
              "ss8b-com-12",
              "standard",
              "How can a young person resist negative peer pressure?",
              text([
                "say no firmly; choose good friends; talk to a trusted adult",
                "walk away; avoid the situation; confide in parents or teachers",
                "be confident, refuse politely and seek help from adults",
              ]),
              "e.g. refuse firmly, choose good friends and talk to an adult",
              ["Any sensible resistance strategy."],
            ),
            q1(
              "ss8b-com-13",
              "standard",
              "A quarrel breaks out between two neighbours over a boundary. State the first three peaceful steps they should take.",
              text([
                "stay calm; listen to each other; talk honestly about the problem",
                "control anger, hear both sides and discuss calmly",
                "do not insult, listen, then talk it over",
              ]),
              "e.g. stay calm, listen to each other, talk honestly",
              ["Match the conflict-resolution steps."],
            ),
            q1(
              "ss8b-com-14",
              "standard",
              "What role do elders and community leaders play in resolving disputes?",
              text([
                "they listen to both sides and suggest fair solutions; they mediate so conflict does not grow",
                "they act as mediators and judges using wisdom and custom",
                "they hear complaints and help people reach agreement",
              ]),
              "They mediate disputes and suggest fair solutions",
              ["Elders bring experience and authority to mediation."],
            ),
            q1(
              "ss8b-com-15",
              "standard",
              "Explain why sharing and helping neighbours strengthens a community.",
              text([
                "when people share food, tools and labour, trust grows and nobody faces hardship alone",
                "helping others builds goodwill; shared resources make the community self-reliant",
                "mutual help creates safety nets for all members",
              ]),
              "Sharing builds trust and ensures no one faces hardship alone",
              ["Think of community as a support network."],
            ),
            q1(
              "ss8b-com-16",
              "standard",
              "What is the difference between a friend and an acquaintance?",
              text([
                "a friend is someone you trust and share secrets with; an acquaintance is someone you know casually",
                "friendship is deep and loyal; acquaintance is a surface-level relationship",
                "a friend is close and trusted; an acquaintance is just known by name",
              ]),
              "A friend is close and trusted; an acquaintance is known casually",
              ["Depth of relationship is the difference."],
            ),
            bq({
              key: "ss8b-com-17",
              difficulty: "standard",
              prompt:
                "State three ways a young person can be a good member of the community.",
              answer: text([
                "obey community rules; participate in community projects; respect elders and neighbours",
                "help in harambee, keep the environment clean and avoid breaking laws",
                "join clean-ups, respect bylaws and support neighbours",
              ]),
              finalAnswer:
                "e.g. obeying community rules, joining projects and respecting elders",
              steps: [
                [
                  "Identify ways of contributing to community life.",
                  "Rules, projects and respect are key.",
                  "B1",
                ],
                ["Give three ways.", "One mark per correct way, max 3.", "A1"],
              ],
              notes: [
                "Accept any three valid ways of community participation.",
              ],
            }),
            q1(
              "ss8b-com-18",
              "standard",
              "Why do community projects like harambee usually succeed when everyone contributes?",
              text([
                "shared contributions add up to a big result that one person could not achieve; unity makes the work easier",
                "when all give a little, the community raises enough money or labour for the project",
                "collective effort achieves goals no individual could afford alone",
              ]),
              "Shared contributions make big projects possible",
              ["Many small contributions equal one large result."],
            ),
            q1(
              "ss8b-com-19",
              "advanced",
              "Discuss how peer pressure can be both positive and negative, giving an example of each.",
              text([
                "positive pressure encourages good behaviour like studying or avoiding drugs; negative pressure pushes harmful acts like cheating or truancy",
                "peers can motivate each other to excel or to misbehave; friends influence in both directions",
                "positive: friends push you to study; negative: friends push you into drugs or fights",
              ]),
              "Positive pressure encourages good choices; negative pressure pushes harmful ones",
              ["Show both sides with examples."],
            ),
            q1(
              "ss8b-com-20",
              "advanced",
              "A classmate keeps pressuring you to cheat in exams. Explain what you should do and why.",
              text([
                "refuse firmly and report to a teacher if it continues; cheating is wrong, harms your education and could get you punished",
                "say no, avoid the pressure and inform a trusted adult; honesty protects your future",
                "decline the request, keep integrity and seek help from teachers or parents",
              ]),
              "Refuse, protect your integrity and tell a trusted adult",
              ["Integrity plus adult support is the safe response."],
            ),
            q1(
              "ss8b-com-21",
              "advanced",
              "Explain why resolving quarrels early is better for a community than letting them grow.",
              text([
                "unresolved quarrels breed hatred and can split families or communities; early talk prevents escalation into violence",
                "small disputes become big conflicts if ignored; early peaceful resolution preserves harmony",
                "letting anger build leads to revenge and division; early talk keeps peace",
              ]),
              "Early resolution prevents small quarrels becoming deep divisions",
              ["Link early talk to lasting peace."],
            ),
            q1(
              "ss8b-com-22",
              "advanced",
              "Evaluate the claim: 'Community rules and bylaws are unnecessary.' Do you agree? Give two reasons.",
              text([
                "disagree because rules prevent conflicts over water, grazing and noise; they protect everyone's rights",
                "rules are needed to organise shared resources and keep peace; without them disputes multiply",
                "bylaws maintain order in shared spaces like markets and water points",
              ]),
              "Disagree — rules organise shared resources and prevent conflict",
              ["Judge the claim with reasons about shared life."],
            ),
            q1(
              "ss8b-com-23",
              "advanced",
              "How can community members hold their leaders accountable for promises they make?",
              text([
                "attend meetings, ask questions, vote in elections and peacefully question leaders who fail to deliver",
                "participate in barazas, raise concerns publicly and use democratic processes",
                "engage through meetings and elections; peaceful pressure keeps leaders honest",
              ]),
              "e.g. attending meetings, voting and peacefully questioning leaders",
              ["Accountability comes through participation and democracy."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "unity-and-diversity",
      title: "Unity and Diversity",
      description:
        "Describe Kenya's ethnic groups, cultures and languages and explain how diversity unites the nation.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "ethnic-groups-and-cultures-of-kenya",
          title: "Ethnic groups and cultures of Kenya",
          summary:
            "Identify some ethnic groups of Kenya, their regions and how diversity enriches the nation.",
          lesson: {
            objectives: [
              "Define ethnic group and culture",
              "Name major ethnic groups and their regions",
              "Explain the benefits of diversity in Kenya",
            ],
            explanation: [
              "An ethnic group is a community of people who share a common language, history, customs and traditions. Kenya is home to over forty ethnic groups, making it one of the most diverse countries in Africa. The largest groups include the Kikuyu, Luhya, Luo, Kalenjin, Kamba and Kisii, each with its own language and way of life.",
              "Each ethnic group is mainly found in a particular region. The Kikuyu live mainly in Central Kenya, the Luo around Lake Victoria in the west, the Luhya also in western Kenya, the Kalenjin and Maasai in the Rift Valley, and the Kamba in the east. These regions shaped what each group does — fishing near lakes, herding in dry lands and farming in highlands.",
              "Culture includes the customs, dances, music, food, dress and ceremonies of a people. Kenya's cultures are rich: the Luo perform the tiptoe dance, the Kamba are known for woodcarving, the Maasai for colourful shuka cloth and beadwork, and many groups hold initiation ceremonies and harvest festivals.",
              "Kenya's diversity is a strength, not a weakness. Different groups bring different skills, foods, music and ideas. When Kenyans respect one another's cultures and see themselves first as Kenyans, diversity becomes unity. National events like Madaraka Day and Jamhuri Day celebrate the whole nation together.",
            ],
            keyFacts: [
              {
                title: "Ethnic group",
                statement:
                  "People sharing a common language, history, customs and traditions.",
              },
              {
                title: "Culture",
                statement:
                  "The customs, dances, music, food and ceremonies of a people.",
              },
              {
                title: "Diversity",
                statement:
                  "Kenya has over forty ethnic groups — a source of richness.",
              },
              {
                title: "Unity",
                statement:
                  "Respecting all cultures while identifying first as Kenyan.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru is a Maasai girl living in Nairobi. Explain how she can stay connected to her culture while belonging to the wider Kenyan community.",
              steps: [
                "She can learn and practise Maasai customs, language and dress at home.",
                "She can participate in Kenyan national events and speak Kiswahili with everyone.",
              ],
              answer:
                "Keep her Maasai culture at home and join the wider Kenyan community through national identity",
            },
            commonMistakes: [
              "Thinking one ethnic group is better than others — all cultures have value",
              "Believing diversity causes division — it is a strength when respected",
              "Forgetting that many Kenyans are of mixed heritage or live outside their ancestral region",
            ],
            realLifeLink:
              "Kenya's national museums, such as the Nairobi National Museum, display the artefacts, music and crafts of many ethnic groups for all to learn from.",
            diagrams: [ethnicTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Ethnic group",
              statement:
                "People sharing language, history, customs and traditions.",
            },
            {
              kind: "definition",
              title: "Culture",
              statement: "The customs, arts and way of life of a people.",
            },
            {
              kind: "principle",
              title: "Unity in diversity",
              statement:
                "Kenya's many cultures strengthen the nation when respected.",
            },
          ],
          questions: [
            q1(
              "ss8b-div-01",
              "foundation",
              "An ethnic group is:",
              mcq(
                [
                  "Any group of people in Kenya",
                  "People sharing a common language, history, customs and traditions",
                  "Only people who speak Kiswahili",
                  "A political party",
                ],
                1,
              ),
              "People sharing a common language, history, customs and traditions",
              ["Recall the definition."],
            ),
            q1(
              "ss8b-div-02",
              "foundation",
              "The largest ethnic group in Kenya is the:",
              mcq(["Luo", "Kikuyu", "Maasai", "Somali"], 1),
              "Kikuyu",
              [
                "The Kikuyu are the largest group, found mainly in Central Kenya.",
              ],
            ),
            q1(
              "ss8b-div-03",
              "foundation",
              "The Luo ethnic group is found mainly:",
              mcq(
                [
                  "In the Rift Valley",
                  "Around Lake Victoria in western Kenya",
                  "In the desert north",
                  "On the coast",
                ],
                1,
              ),
              "Around Lake Victoria in western Kenya",
              ["The Luo are associated with Lake Victoria."],
            ),
            q1(
              "ss8b-div-04",
              "foundation",
              "The Maasai are best known for:",
              mcq(
                [
                  "Office work",
                  "Cattle herding and colourful dress",
                  "Fishing",
                  "Gold mining",
                ],
                1,
              ),
              "Cattle herding and colourful dress",
              ["Maasai culture centres on cattle and distinctive clothing."],
            ),
            q1(
              "ss8b-div-05",
              "foundation",
              "Culture includes:",
              mcq(
                [
                  "Only money",
                  "Customs, language, dress, music and ceremonies",
                  "Only food",
                  "Only houses",
                ],
                1,
              ),
              "Customs, language, dress, music and ceremonies",
              ["Culture is the whole way of life of a people."],
            ),
            q1(
              "ss8b-div-06",
              "foundation",
              "Name two ethnic groups found in western Kenya.",
              text(["Luo and Luhya", "Luhya and Kisii", "Luo and Kisii"]),
              "e.g. Luo and Luhya",
              ["Any two groups from western Kenya."],
            ),
            q1(
              "ss8b-div-07",
              "foundation",
              "The Kalenjin are mainly found in:",
              mcq(
                ["The coast", "The Rift Valley", "Central Kenya", "Nairobi"],
                1,
              ),
              "The Rift Valley",
              ["Kalenjin communities live in the Rift Valley highlands."],
            ),
            q1(
              "ss8b-div-08",
              "foundation",
              "Which of the following is a Kenyan cultural practice?",
              mcq(
                [
                  "Building only skyscrapers",
                  "Traditional dances and initiation ceremonies",
                  "Eating only fast food",
                  "Speaking only English",
                ],
                1,
              ),
              "Traditional dances and initiation ceremonies",
              ["Dances and ceremonies are part of Kenyan cultures."],
            ),
            q1(
              "ss8b-div-09",
              "foundation",
              "Kenya is called a multi-ethnic country because:",
              mcq(
                [
                  "It has many cities",
                  "It is home to over forty different ethnic groups",
                  "It has many languages only",
                  "It borders many countries",
                ],
                1,
              ),
              "It is home to over forty different ethnic groups",
              ["Multi-ethnic means many ethnic groups."],
            ),
            q1(
              "ss8b-div-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Cattle herding and colourful dress",
                  "Fishing and farming",
                  "Farming and business",
                  "Office work and mining",
                ],
                0,
              ),
              "Cattle herding and colourful dress",
              ["The row is Maasai; Maasai are herders known for shuka cloth."],
              ethnicTable,
            ),
            q1(
              "ss8b-div-11",
              "standard",
              "Explain why Kenya's ethnic diversity is a strength rather than a weakness.",
              text([
                "different groups bring different skills, foods, music and ideas; unity grows when all are respected",
                "diversity gives Kenya rich culture and many talents; it is a strength when people work together",
                "many cultures mean more ideas and resources for national development",
              ]),
              "Diversity brings skills, culture and ideas when respected",
              ["Frame diversity as an asset."],
            ),
            q1(
              "ss8b-div-12",
              "standard",
              "How do different ethnic groups contribute to Kenya's national culture?",
              text([
                "each group adds its music, dances, foods and crafts, making Kenyan culture rich and varied",
                "through diverse traditions, languages and arts that together form national culture",
                "they contribute languages, dances, foods and crafts to the national heritage",
              ]),
              "Each group adds its music, food, crafts and traditions to national culture",
              ["National culture is the blend of all groups."],
            ),
            q1(
              "ss8b-div-13",
              "standard",
              "Why should Kenyans respect the cultures of other ethnic groups?",
              text([
                "respect builds national unity; it allows people to live and trade together peacefully",
                "every culture has value; respecting others prevents conflict and strengthens the nation",
                "tolerance keeps peace and lets all groups benefit from each other",
              ]),
              "Respect builds unity and prevents conflict",
              ["Tolerance is the basis of national cohesion."],
            ),
            q1(
              "ss8b-div-14",
              "standard",
              "Give two examples of how culture is expressed in Kenya.",
              text([
                "traditional dances like benga and isukuti; ceremonies and festivals; traditional dress and music",
                "music, dance, food, dress and initiation ceremonies",
                "dances, festivals, crafts and oral storytelling",
              ]),
              "e.g. traditional dances, ceremonies, dress and music",
              ["Any two forms of cultural expression."],
            ),
            bq({
              key: "ss8b-div-15",
              difficulty: "standard",
              prompt:
                "State three benefits of Kenya's ethnic and cultural diversity.",
              answer: text([
                "rich culture and arts; different skills and ideas; unity when respected",
                "variety in food, music and crafts; more talents for development; national pride",
                "cultural richness, diverse skills and stronger unity",
              ]),
              finalAnswer:
                "e.g. rich culture, diverse skills and unity through respect",
              steps: [
                [
                  "Think of what diversity adds to a nation.",
                  "Culture, skills and unity are key ideas.",
                  "B1",
                ],
                [
                  "Give three benefits.",
                  "One mark per correct benefit, max 3.",
                  "A1",
                ],
              ],
              notes: ["Accept any three valid benefits of diversity."],
            }),
            q1(
              "ss8b-div-16",
              "standard",
              "Why do ethnic groups tend to be concentrated in particular regions of Kenya?",
              text([
                "historical settlement patterns; geography suited their livelihoods like farming, herding or fishing",
                "groups settled where the land and climate supported their traditional activities",
                "migration and history placed each group in regions suited to their way of life",
              ]),
              "History and geography suited each group's traditional livelihood",
              ["Link settlement to environment and history."],
            ),
            q1(
              "ss8b-div-17",
              "standard",
              "How can students help promote unity among Kenya's different ethnic groups?",
              text([
                "make friends across ethnic lines; respect all cultures; speak Kiswahili and avoid ethnic insults",
                "treat everyone equally, learn about other cultures and avoid tribal stereotypes",
                "be friendly to all, celebrate national events and reject discrimination",
              ]),
              "e.g. friendship across groups, respect for cultures and use of Kiswahili",
              ["Any practical unity-building action."],
            ),
            q1(
              "ss8b-div-18",
              "standard",
              "Explain how ethnic groups trade and interact with one another in Kenya.",
              text([
                "people buy and sell goods at markets, intermarry and attend each other's events, mixing cultures",
                "through trade at markets, shared towns and cities, and social events",
                "markets, transport and cities bring groups together for trade and friendship",
              ]),
              "Markets, towns and cities bring groups together for trade and mixing",
              ["Economic life mixes the groups daily."],
            ),
            q1(
              "ss8b-div-19",
              "advanced",
              "Explain how ethnic diversity can sometimes lead to conflict and how Kenyans can prevent it.",
              text([
                "politicians may exploit ethnic differences; prevention comes through equal treatment, national identity and rejecting hate speech",
                "competition for resources and political manipulation can spark conflict; unity, fairness and laws against discrimination prevent it",
                "ethnic favouritism causes tension; education and equal opportunity reduce it",
              ]),
              "Manipulation can divide; equality and national identity prevent conflict",
              ["Name the risk and the remedy."],
            ),
            q1(
              "ss8b-div-20",
              "advanced",
              "Discuss the meaning of 'one Kenya, one people' and how it can be achieved.",
              text([
                "it means all Kenyans share one nation despite different origins; achieved through unity, equal rights and patriotism",
                "one Kenya means belonging to a single nation first; achieved by respecting diversity and working together",
                "it calls for shared identity, national symbols and equal treatment of all citizens",
              ]),
              "One nation, many cultures — unity through shared identity and equal rights",
              ["Explain unity without erasing diversity."],
            ),
            q1(
              "ss8b-div-21",
              "advanced",
              "Why are some counties dominated by one ethnic group while cities like Nairobi are mixed?",
              text([
                "historical settlement patterns placed groups in regions; cities attract people from everywhere for jobs",
                "ancestral lands were settled long ago; urban centres draw migrants from all groups",
                "rural areas kept traditional settlements while cities became melting pots",
              ]),
              "Historical settlement in regions; cities attract migrants from all groups",
              ["Contrast rural ancestry with urban mixing."],
            ),
            q1(
              "ss8b-div-22",
              "advanced",
              "Evaluate the claim: 'Ethnic identity is more important than Kenyan identity.' Do you agree? Give two reasons.",
              text([
                "disagree because ethnic identity can divide while Kenyan identity unites; a balanced person holds both but puts nation first",
                "both matter, but Kenyan identity should come first because it includes everyone",
                "ethnic pride is fine but national unity is greater; division harms the country",
              ]),
              "Kenyan identity should come first — ethnic pride is fine but must not divide",
              ["Weigh ethnic versus national identity."],
            ),
            q1(
              "ss8b-div-23",
              "advanced",
              "How can schools promote national unity among learners from different ethnic backgrounds?",
              text([
                "teach all cultures respectfully, use Kiswahili as common language and organise mixed activities and sports",
                "celebrate all cultures, discourage discrimination and encourage friendship across groups",
                "through inclusive teaching, shared activities and anti-discrimination rules",
              ]),
              "e.g. teaching all cultures, using Kiswahili and mixed activities",
              ["Schools are key agents of unity."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "languages-and-communication-in-kenya",
          title: "Languages and communication in Kenya",
          summary:
            "Describe the role of Kiswahili, English and mother tongues in Kenya and how languages unite and preserve culture.",
          lesson: {
            objectives: [
              "Identify Kenya's national and official languages",
              "Explain the role of mother tongues",
              "Explain how languages promote unity and preserve culture",
            ],
            explanation: [
              "Kenya is multilingual, with over sixty languages spoken. Kiswahili is the national language and the most widely spoken — it is the lingua franca that allows Kenyans from different ethnic groups to understand one another. English is an official language used in government, courts, universities and international business.",
              "A mother tongue is the first language a child learns at home from family. Mother tongues carry culture — proverbs, songs, stories and traditions that would be lost without them. Many Kenyan children grow up speaking their mother tongue at home, Kiswahili in the community and English at school.",
              "Languages promote unity because they let people communicate across ethnic lines. Kiswahili unites the nation; English connects Kenya to the world. At the same time, preserving mother tongues keeps each community's heritage alive, so Kenya's languages are both bridges and roots.",
              "Communication through language also carries values. Greetings, proverbs and polite speech build respect and harmony. Learning other people's languages shows respect for their culture. As Kenya develops, Kiswahili keeps growing in use while English remains important for official and global matters.",
            ],
            keyFacts: [
              {
                title: "National language",
                statement: "Kiswahili — the language that unites all Kenyans.",
              },
              {
                title: "Official languages",
                statement:
                  "English and Kiswahili are used in government and official matters.",
              },
              {
                title: "Lingua franca",
                statement:
                  "A common language used between people of different languages.",
              },
              {
                title: "Mother tongue",
                statement:
                  "The first language learned at home; preserves culture.",
              },
            ],
            workedExample: {
              problem:
                "A trader from Nairobi meets a farmer from Kisii at a market. Which language would they most likely use to communicate?",
              steps: [
                "The trader may speak Gikuyu and the farmer Dholuo or Ekegusii — different mother tongues.",
                "Kiswahili is the common national language both understand.",
              ],
              answer: "Kiswahili",
            },
            commonMistakes: [
              "Thinking English is Kenya's national language — Kiswahili is the national language",
              "Believing mother tongues are useless — they preserve culture and identity",
              "Forgetting that Kiswahili is also an official language alongside English",
            ],
            realLifeLink:
              "At Kenyan bus stations, markets and sports events, Kiswahili is the language everyone understands regardless of ethnic background.",
            diagrams: [languageTable],
          },
          principles: [
            {
              kind: "definition",
              title: "National language",
              statement:
                "The language chosen to unite all citizens — Kiswahili in Kenya.",
            },
            {
              kind: "definition",
              title: "Lingua franca",
              statement:
                "A common language used between speakers of different languages.",
            },
            {
              kind: "principle",
              title: "Cultural preservation",
              statement:
                "Mother tongues preserve the heritage of each community.",
            },
          ],
          questions: [
            q1(
              "ss8b-lang-01",
              "foundation",
              "The national language of Kenya is:",
              mcq(["English", "Kiswahili", "French", "Arabic"], 1),
              "Kiswahili",
              ["Kiswahili is the national language."],
            ),
            q1(
              "ss8b-lang-02",
              "foundation",
              "The official languages of Kenya are:",
              mcq(
                [
                  "Kiswahili only",
                  "English and Kiswahili",
                  "English only",
                  "All mother tongues",
                ],
                1,
              ),
              "English and Kiswahili",
              ["Both are official under the Constitution."],
            ),
            q1(
              "ss8b-lang-03",
              "foundation",
              "A mother tongue is:",
              mcq(
                [
                  "The language used in parliament",
                  "The first language a child learns at home",
                  "A foreign language",
                  "Only Kiswahili",
                ],
                1,
              ),
              "The first language a child learns at home",
              ["Mother tongue = first language of the home."],
            ),
            q1(
              "ss8b-lang-04",
              "foundation",
              "A lingua franca is:",
              mcq(
                [
                  "A language used only by kings",
                  "A common language used between people of different languages",
                  "A secret language",
                  "A dead language",
                ],
                1,
              ),
              "A common language used between people of different languages",
              ["Lingua franca = bridge language."],
            ),
            q1(
              "ss8b-lang-05",
              "foundation",
              "English is mainly used in Kenya for:",
              mcq(
                [
                  "Only market trade",
                  "Government, courts, schools and universities",
                  "Only farming",
                  "Only songs",
                ],
                1,
              ),
              "Government, courts, schools and universities",
              ["English is the official language of administration."],
            ),
            q1(
              "ss8b-lang-06",
              "foundation",
              "Name two ethnic (mother tongue) languages spoken in Kenya.",
              text([
                "Kikuyu and Dholuo",
                "Kikuyu and Ekegusii",
                "Kamba and Luya",
                "any two valid Kenyan languages",
              ]),
              "e.g. Kikuyu and Dholuo",
              ["Any two real Kenyan languages."],
            ),
            q1(
              "ss8b-lang-07",
              "foundation",
              "Kiswahili helps Kenyans by:",
              mcq(
                [
                  "Replacing all other languages",
                  "Allowing people of different ethnic groups to communicate",
                  "Being used only in schools",
                  "Making English unnecessary everywhere",
                ],
                1,
              ),
              "Allowing people of different ethnic groups to communicate",
              ["Kiswahili is the bridge between communities."],
            ),
            q1(
              "ss8b-lang-08",
              "foundation",
              "Which of the following is NOT an official language of Kenya?",
              mcq(["English", "Kiswahili", "French", "None of the above"], 2),
              "French",
              ["Only English and Kiswahili are official."],
            ),
            q1(
              "ss8b-lang-09",
              "foundation",
              "Why do children learn Kiswahili at school even if it is not their mother tongue?",
              mcq(
                [
                  "To replace their mother tongue",
                  "Because it is the national language everyone must know",
                  "Because it is easier than other languages",
                  "Only to pass exams",
                ],
                1,
              ),
              "Because it is the national language everyone must know",
              ["Kiswahili is taught for national unity."],
            ),
            q1(
              "ss8b-lang-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Official language for courts and universities",
                  "Mother tongue spoken only at home",
                  "A dead language",
                  "A language of only one county",
                ],
                0,
              ),
              "Official language for courts and universities",
              [
                "The row is English; English is official for government and courts.",
              ],
              languageTable,
            ),
            q1(
              "ss8b-lang-11",
              "standard",
              "Explain two roles Kiswahili plays in Kenya.",
              text([
                "it is the national language uniting all Kenyans; it is an official language used in courts and government",
                "it allows communication across ethnic groups and serves official functions",
                "it is the lingua franca of daily life and an official language",
              ]),
              "National unifier and official language",
              ["Any two valid roles."],
            ),
            q1(
              "ss8b-lang-12",
              "standard",
              "Compare the use of Kiswahili and English in Kenya.",
              text([
                "Kiswahili is the national language used daily by everyone; English is official, used in government, courts and universities",
                "Kiswahili is for everyday speech; English is for official and formal matters",
                "Kiswahili unites at home and markets; English serves administration and global links",
              ]),
              "Kiswahili = daily national language; English = official/formal language",
              ["Compare domains of use."],
            ),
            q1(
              "ss8b-lang-13",
              "standard",
              "How do mother tongues help preserve a community's culture?",
              text([
                "they carry proverbs, songs, stories and traditions that express the group's identity",
                "language holds the history, values and knowledge of the community",
                "through oral literature and customs passed down in the mother tongue",
              ]),
              "Mother tongues carry proverbs, songs and traditions that preserve culture",
              ["Language is the vessel of culture."],
            ),
            q1(
              "ss8b-lang-14",
              "standard",
              "Why is it important to preserve mother tongues even though Kiswahili and English are widely used?",
              text([
                "they keep each community's heritage alive; losing them would erase unique cultures",
                "mother tongues carry identity and history that cannot be replaced",
                "preserving them maintains cultural diversity alongside national unity",
              ]),
              "Mother tongues preserve unique cultural heritage",
              ["Heritage preservation is the key reason."],
            ),
            bq({
              key: "ss8b-lang-15",
              difficulty: "standard",
              prompt: "State two reasons why Kiswahili is important to Kenya.",
              answer: text([
                "it unites all ethnic groups as a common language; it is an official language of government and courts",
                "it is the national language and a lingua franca; it promotes national unity",
                "it allows Kenyans to communicate and serves official functions",
              ]),
              finalAnswer:
                "e.g. it unites Kenyans and serves as an official language",
              steps: [
                [
                  "Recall the roles of Kiswahili.",
                  "National language and official language.",
                  "B1",
                ],
                ["Give two reasons.", "One mark per reason, max 2.", "A1"],
              ],
              notes: ["Accept any two valid reasons."],
            }),
            q1(
              "ss8b-lang-16",
              "standard",
              "Where is Kiswahili commonly used in daily Kenyan life?",
              text([
                "in markets, transport, homes, songs and media",
                "at bus stops, markets, homes and on radio and television",
                "in everyday speech, trade and entertainment",
              ]),
              "e.g. markets, transport, homes and media",
              ["Any common domains of use."],
            ),
            q1(
              "ss8b-lang-17",
              "standard",
              "What challenges does a multilingual country like Kenya face?",
              text([
                "some languages may be lost as Kiswahili and English spread; communication barriers between groups",
                "risk of minority languages dying out; need to balance national and local languages",
                "preserving many languages while maintaining a common national language",
              ]),
              "Balancing national unity with preservation of many local languages",
              ["Think about loss and communication."],
            ),
            q1(
              "ss8b-lang-18",
              "standard",
              "How can students help promote the use of Kiswahili?",
              text([
                "speak it at school and home, avoid mixing too much English, and encourage friends to use it",
                "use it in conversations, read Kiswahili books and correct others gently",
                "practise speaking it proudly and teaching younger children",
              ]),
              "e.g. speaking Kiswahili regularly and encouraging others",
              ["Any practical promotion action."],
            ),
            q1(
              "ss8b-lang-19",
              "advanced",
              "Discuss whether English should remain an official language of Kenya.",
              text([
                "yes — it connects Kenya to global business, science and education; but Kiswahili should grow as the national language",
                "it is useful for international links and higher education, though Kiswahili serves daily life",
                "keeping English helps access world knowledge while Kiswahili unites Kenyans",
              ]),
              "English is useful for global matters; Kiswahili serves national unity",
              ["Weigh practical benefits of keeping English."],
            ),
            q1(
              "ss8b-lang-20",
              "advanced",
              "Explain how language is connected to personal and group identity in Kenya.",
              text([
                "mother tongue expresses who you and your community are; Kiswahili expresses Kenyan identity",
                "language carries culture and history, shaping how people see themselves",
                "each language holds values and stories that form identity at home and nation",
              ]),
              "Language carries culture, so it shapes identity",
              ["Link language to identity through culture."],
            ),
            q1(
              "ss8b-lang-21",
              "advanced",
              "A Kenyan trader meets a Tanzanian businessman in Mombasa. Which language would they most likely share? Explain.",
              text([
                "Kiswahili — it is the lingua franca of East Africa understood across borders",
                "Kiswahili, because it is a shared national/regional language of the EAC",
                "they would use Kiswahili as the common East African language",
              ]),
              "Kiswahili — the shared East African lingua franca",
              ["Apply lingua franca concept to regional context."],
            ),
            q1(
              "ss8b-lang-22",
              "advanced",
              "Evaluate the claim: 'Every Kenyan should speak only Kiswahili.' Do you agree? Give two reasons.",
              text([
                "disagree because mother tongues preserve culture; a Kenyan needs Kiswahili for unity but also English and mother tongue",
                "Kiswahili should be promoted but 'only' is wrong — other languages carry heritage and global links",
                "speaking all three roles serves different needs; banning mother tongues harms culture",
              ]),
              "Disagree — Kiswahili should be promoted, but mother tongues and English also serve purposes",
              ["Weigh unity against cultural preservation."],
            ),
            q1(
              "ss8b-lang-23",
              "advanced",
              "How do languages change over time, and what does this mean for Kenya's languages?",
              text([
                "languages borrow words, simplify grammar and spread through media; Kiswahili keeps growing while some mother tongues shrink",
                "languages evolve through borrowing and use; global languages rise while small languages may decline",
                "contact changes languages — Kiswahili absorbs words while some mother tongues risk being lost",
              ]),
              "Languages evolve through borrowing and use — Kiswahili grows, some mother tongues risk loss",
              ["Language change is natural; watch for loss."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "rules-laws-and-leadership",
      title: "Rules, Laws and Leadership",
      description:
        "Explain rules, laws and authority in Kenya and describe the qualities and roles of leaders and citizens.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "rules-laws-and-authority",
          title: "Rules, laws and authority",
          summary:
            "Distinguish rules from laws and describe the roles of police, courts and community authorities.",
          lesson: {
            objectives: [
              "Distinguish rules from laws",
              "Describe different levels of rules in Kenya",
              "Explain the roles of police, courts and community authorities",
            ],
            explanation: [
              "A rule is an instruction that tells people how to behave — in class, at home or on the playground. A law is a rule made by the government that applies to everyone in the country and can be enforced by the state. Laws are made by Parliament and must be obeyed by all citizens.",
              "Rules exist at every level. At home, parents set rules like doing chores and being home early. At school, rules cover uniforms, punctuality and respect. In the community, by-laws govern things like market days, grazing areas and water points. At national level, laws cover theft, traffic and safety.",
              "Authority is the recognised right to give orders and make decisions. Parents have authority at home, teachers at school, chiefs and assistant chiefs in villages, police in law enforcement, and the President and governors at national and county level. Authority is respected because it keeps order.",
              "The police enforce laws by investigating crimes and arresting suspects. Courts hear cases and decide whether someone is guilty, then give sentences. Prisons hold convicted offenders. Community elders settle minor disputes using custom. This system protects citizens' rights and keeps society orderly.",
            ],
            keyFacts: [
              {
                title: "Rule",
                statement:
                  "An instruction telling people how to behave in a setting.",
              },
              {
                title: "Law",
                statement:
                  "A rule made by government that applies to all citizens.",
              },
              {
                title: "Authority",
                statement:
                  "The recognised right to give orders and make decisions.",
              },
              {
                title: "Justice system",
                statement:
                  "Police investigate, courts decide, prisons hold offenders.",
              },
            ],
            workedExample: {
              problem:
                "Wearing a school uniform is a school rule; stealing a phone is a crime against the law. Explain the difference.",
              steps: [
                "The uniform rule applies only within the school and is enforced by teachers.",
                "The law against theft applies to everyone in Kenya and is enforced by police and courts.",
              ],
              answer:
                "School rules apply in one setting; laws apply to the whole country and are enforced by the state",
            },
            commonMistakes: [
              "Thinking rules and laws are the same — laws are made by government and apply nationwide",
              "Believing only police enforce order — teachers, parents, chiefs and elders also hold authority",
              "Assuming young people are above the law — laws apply to everyone",
            ],
            realLifeLink:
              "Kenya's Traffic Act requires all drivers and passengers to wear seatbelts — breaking it leads to a police fine, unlike breaking a school rule which only brings school punishment.",
            diagrams: [justiceFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Rule",
              statement:
                "An instruction guiding behaviour in a specific setting.",
            },
            {
              kind: "definition",
              title: "Law",
              statement: "A rule made by government applying to all citizens.",
            },
            {
              kind: "principle",
              title: "Authority",
              statement:
                "Recognised leaders guide behaviour at every level of society.",
            },
          ],
          questions: [
            q1(
              "ss8b-law-01",
              "foundation",
              "A rule is best described as:",
              mcq(
                [
                  "A suggestion",
                  "An instruction that tells people how to behave",
                  "A punishment",
                  "A reward",
                ],
                1,
              ),
              "An instruction that tells people how to behave",
              ["Recall the definition of a rule."],
            ),
            q1(
              "ss8b-law-02",
              "foundation",
              "A law is:",
              mcq(
                [
                  "A rule for one classroom only",
                  "A rule made by government that applies to all citizens",
                  "A custom of one village",
                  "A school instruction",
                ],
                1,
              ),
              "A rule made by government that applies to all citizens",
              ["Laws are national and state-enforced."],
            ),
            q1(
              "ss8b-law-03",
              "foundation",
              "Which of the following is a school rule?",
              mcq(
                [
                  "Not stealing",
                  "Wearing the correct school uniform",
                  "Paying taxes",
                  "Driving on the left",
                ],
                1,
              ),
              "Wearing the correct school uniform",
              ["Uniform is a school-level rule."],
            ),
            q1(
              "ss8b-law-04",
              "foundation",
              "Which of the following is a national law?",
              mcq(
                [
                  "Being quiet in class",
                  "Not stealing other people's property",
                  "Cleaning your room",
                  "Greeting elders",
                ],
                1,
              ),
              "Not stealing other people's property",
              ["Theft is a crime under national law."],
            ),
            q1(
              "ss8b-law-05",
              "foundation",
              "Authority means:",
              mcq(
                [
                  "Physical strength only",
                  "The recognised right to give orders and make decisions",
                  "Being rich",
                  "Being older only",
                ],
                1,
              ),
              "The recognised right to give orders and make decisions",
              ["Authority is recognised leadership."],
            ),
            q1(
              "ss8b-law-06",
              "foundation",
              "The police are mainly responsible for:",
              mcq(
                [
                  "Making laws",
                  "Enforcing laws and investigating crimes",
                  "Teaching children",
                  "Running markets",
                ],
                1,
              ),
              "Enforcing laws and investigating crimes",
              ["Police enforce; Parliament makes laws."],
            ),
            q1(
              "ss8b-law-07",
              "foundation",
              "Courts in Kenya:",
              mcq(
                [
                  "Make the laws",
                  "Hear cases and decide whether someone is guilty",
                  "Arrest criminals only",
                  "Collect taxes",
                ],
                1,
              ),
              "Hear cases and decide whether someone is guilty",
              ["Courts are the justice decision-makers."],
            ),
            q1(
              "ss8b-law-08",
              "foundation",
              "Who makes laws in Kenya?",
              mcq(
                [
                  "The police",
                  "Parliament (the National Assembly)",
                  "The chief",
                  "The school principal",
                ],
                1,
              ),
              "Parliament (the National Assembly)",
              ["Laws are made by Parliament."],
            ),
            q1(
              "ss8b-law-09",
              "foundation",
              "Breaking a law can lead to:",
              mcq(
                [
                  "Nothing ever",
                  "Punishment such as fines or imprisonment",
                  "A reward",
                  "Moving to another country",
                ],
                1,
              ),
              "Punishment such as fines or imprisonment",
              ["Laws carry legal consequences."],
            ),
            q1(
              "ss8b-law-10",
              "standard",
              "Explain two reasons why laws are necessary in society.",
              text([
                "they protect people's rights and safety; they keep order so people can live and work peacefully",
                "laws prevent crime and protect property; they ensure fairness and justice",
                "they maintain peace and protect citizens from harm",
              ]),
              "e.g. laws protect rights and maintain order",
              ["Any two valid reasons."],
            ),
            q1(
              "ss8b-law-11",
              "standard",
              "Describe the levels of rules from home to national level.",
              text([
                "home rules set by parents; school rules by teachers; community by-laws by leaders; national laws by Parliament",
                "family rules, school rules, community bylaws and national laws",
                "rules exist at home, school, community and national level",
              ]),
              "Home, school, community and national levels",
              ["List the four levels."],
            ),
            q1(
              "ss8b-law-12",
              "standard",
              "What are by-laws? Give one example.",
              text([
                "rules made by local authorities for a county or community, e.g. rules on market days or waste disposal",
                "local rules made by county or community leaders, e.g. grazing or market rules",
                "community rules, e.g. bylaws on water use or livestock",
              ]),
              "Local rules made by county/community authorities, e.g. market or waste rules",
              ["Define and exemplify by-laws."],
            ),
            q1(
              "ss8b-law-13",
              "standard",
              "What is the difference between the roles of the police and the courts?",
              text([
                "police investigate crimes and arrest suspects; courts hear the case and decide guilt and sentence",
                "police enforce the law and gather evidence; courts decide cases in trials",
                "police catch offenders; courts judge them",
              ]),
              "Police investigate and arrest; courts hear and decide",
              ["Investigation vs judgment is the key difference."],
            ),
            q1(
              "ss8b-law-14",
              "standard",
              "Explain how community elders and chiefs help maintain order.",
              text([
                "they settle minor disputes using custom and wisdom; they know community rules and mediate conflicts",
                "they act as local authorities resolving quarrels and enforcing community norms",
                "they mediate disputes and keep peace using traditional authority",
              ]),
              "They mediate disputes and enforce community norms",
              ["Traditional authority complements formal law."],
            ),
            bq({
              key: "ss8b-law-15",
              difficulty: "standard",
              prompt: "State three reasons why citizens should obey the law.",
              answer: text([
                "laws protect rights and safety; obeying keeps order and peace; breaking laws leads to punishment",
                "to stay safe, to protect others and to avoid punishment",
                "laws ensure fairness, prevent harm and maintain harmony",
              ]),
              finalAnswer:
                "e.g. to protect rights, keep order and avoid punishment",
              steps: [
                [
                  "Think of what laws provide society.",
                  "Protection, order and consequences.",
                  "B1",
                ],
                ["Give three reasons.", "One mark per reason, max 3.", "A1"],
              ],
              notes: ["Accept any three valid reasons."],
            }),
            q1(
              "ss8b-law-16",
              "standard",
              "What is the difference in consequence between breaking a school rule and breaking a national law?",
              text([
                "school rule breaking brings school punishment like detention; breaking a national law can lead to fines or imprisonment",
                "school punishment is minor and internal; law breaking has legal consequences by the state",
                "school rules are enforced by teachers; laws by police and courts",
              ]),
              "School rules → school punishment; laws → legal punishment by the state",
              ["Compare enforcement and severity."],
            ),
            q1(
              "ss8b-law-17",
              "standard",
              "Describe the journey of a criminal case through the justice system.",
              text([
                "police investigate and arrest; the accused is charged in court; the court tries the case and gives judgment",
                "complaint, police investigation, charge, trial and judgment",
                "police gather evidence, courts hear the case and decide",
              ]),
              "Police investigate → court charges → trial → judgment",
              ["Use the justice process order."],
            ),
            q1(
              "ss8b-law-18",
              "standard",
              "Why do parents, teachers and chiefs all hold authority even though none of them makes national laws?",
              text([
                "authority exists at every level; each guides behaviour within their sphere — home, school, village",
                "society needs leaders at all levels to keep order in different settings",
                "each level has its own rules and leaders who maintain order",
              ]),
              "Authority exists at every level to maintain order in different settings",
              ["Authority is layered across society."],
            ),
            q1(
              "ss8b-law-19",
              "advanced",
              "Discuss whether laws limit people's freedom. Give arguments on both sides.",
              text([
                "laws limit some freedom (e.g. speed limits) but protect greater freedoms like safety and property rights",
                "they restrict actions but create security and fairness that free people need",
                "laws balance individual freedom with the common good",
              ]),
              "Laws limit some freedom but protect greater freedoms and the common good",
              ["Weigh freedom against order."],
            ),
            q1(
              "ss8b-law-20",
              "advanced",
              "Explain the difference between making laws and enforcing laws in Kenya.",
              text([
                "Parliament makes laws; police and courts enforce them; the separation prevents any one body having total power",
                "legislature makes laws; executive/police enforce; judiciary judges — checks and balances",
                "laws are created by Parliament and applied by police, courts and prisons",
              ]),
              "Parliament makes laws; police and courts enforce — separation of powers",
              ["Distinguish maker from enforcer."],
            ),
            q1(
              "ss8b-law-21",
              "advanced",
              "You witness someone stealing a phone in a market. What should you do and why?",
              text([
                "report to security guards or police with details; reporting helps law enforcement and deters crime",
                "inform the market security or police so the thief can be caught; your evidence matters",
                "alert authorities rather than confront the thief yourself; safety first",
              ]),
              "Report to security or police with details — do not confront alone",
              ["Citizen cooperation supports law enforcement."],
            ),
            q1(
              "ss8b-law-22",
              "advanced",
              "Evaluate the claim: 'Young people are too young to obey laws.' Do you agree? Give two reasons.",
              text([
                "disagree because laws apply to everyone; even children can commit crimes and should learn responsibility early",
                "laws bind all citizens regardless of age; teaching respect for law starts young",
                "a 16-year-old can be tried for serious crimes — the law applies to minors too",
              ]),
              "Disagree — laws apply to everyone; young people should learn responsibility",
              ["Laws have no age exemption for serious offences."],
            ),
            q1(
              "ss8b-law-23",
              "advanced",
              "How does the rule of law protect ordinary citizens in Kenya?",
              text([
                "no one is above the law; citizens can report crimes, access courts and expect fair treatment",
                "it ensures equal treatment, protects rights and gives citizens legal recourse against abuse",
                "everyone including leaders must obey laws, protecting citizens from arbitrary power",
              ]),
              "The rule of law ensures equality before the law and protects citizens' rights",
              ["Think of protection from abuse of power."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "leadership-and-citizenship",
          title: "Leadership and citizenship",
          summary:
            "Describe the qualities of a good leader, the roles of citizens and how to demonstrate civic responsibility.",
          lesson: {
            objectives: [
              "Identify qualities of a good leader",
              "Describe the roles and responsibilities of citizens",
              "Explain how students can demonstrate leadership and good citizenship",
            ],
            explanation: [
              "A leader is a person who guides, influences and serves others toward a common goal. Leaders exist at every level — a class monitor, a chief, a governor and the President. Good leadership is not about power but about service, integrity and responsibility.",
              "Qualities of a good leader include honesty, integrity, responsibility, humility, good communication, vision and fairness. Honest leaders keep promises; responsible leaders serve the people; humble leaders listen to others. Bad leadership shows as corruption, favouritism and broken promises.",
              "A citizen is a person who belongs to and owes allegiance to a country. Citizens have rights like education, health and voting, and responsibilities like obeying laws, paying taxes, protecting the environment and participating in community life. Good citizenship means enjoying rights while fulfilling duties.",
              "Citizenship is a cycle: obey laws, participate in community, respect others and contribute. Students can demonstrate leadership by helping classmates, being honest in class duties and speaking up for what is right. Citizens hold leaders accountable by voting, attending meetings and questioning leaders peacefully.",
            ],
            keyFacts: [
              {
                title: "Leader",
                statement:
                  "A person who guides and serves others toward a goal.",
              },
              {
                title: "Good leadership qualities",
                statement:
                  "Honesty, integrity, responsibility, humility, vision, fairness.",
              },
              {
                title: "Citizen",
                statement:
                  "A person who belongs to a country and owes it allegiance.",
              },
              {
                title: "Civic responsibility",
                statement:
                  "Obeying laws, paying taxes, protecting the environment and participating.",
              },
            ],
            workedExample: {
              problem:
                "Baraka was elected class monitor. List three ways he can demonstrate good leadership.",
              steps: [
                "He can be honest and fair to all classmates.",
                "He can take his duties seriously and help solve class problems.",
                "He can listen to others and lead by example.",
              ],
              answer:
                "Honesty and fairness, responsibility in duties, listening and leading by example",
            },
            commonMistakes: [
              "Thinking leadership means bossing people — good leaders serve and inspire",
              "Believing citizenship is only about rights — it includes responsibilities",
              "Assuming only adults can lead — students can be leaders at school",
            ],
            realLifeLink:
              "Kenyan community leaders like chiefs and governors are accountable to citizens who vote and attend public meetings (barazas) to question their performance.",
            diagrams: [citizenshipRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Leader",
              statement: "A person who guides and serves others toward a goal.",
            },
            {
              kind: "definition",
              title: "Citizen",
              statement:
                "A member of a country with rights and responsibilities.",
            },
            {
              kind: "principle",
              title: "Service",
              statement:
                "Good leadership means serving people, not ruling them.",
            },
          ],
          questions: [
            q1(
              "ss8b-lead-01",
              "foundation",
              "A leader is best described as:",
              mcq(
                [
                  "A person who orders others around",
                  "A person who guides and serves others toward a goal",
                  "The richest person",
                  "The oldest person",
                ],
                1,
              ),
              "A person who guides and serves others toward a goal",
              ["Leadership is guidance and service."],
            ),
            q1(
              "ss8b-lead-02",
              "foundation",
              "Which of these is a quality of a good leader?",
              mcq(
                [
                  "Being dishonest",
                  "Honesty and responsibility",
                  "Favouritism",
                  "Breaking promises",
                ],
                1,
              ),
              "Honesty and responsibility",
              ["Integrity and duty define good leaders."],
            ),
            q1(
              "ss8b-lead-03",
              "foundation",
              "The President of Kenya is the leader of:",
              mcq(
                [
                  "One county",
                  "The whole country (national government)",
                  "One school",
                  "One village",
                ],
                1,
              ),
              "The whole country (national government)",
              ["The President leads the nation."],
            ),
            q1(
              "ss8b-lead-04",
              "foundation",
              "A governor leads:",
              mcq(
                [
                  "The whole country",
                  "A county",
                  "A single school",
                  "The police",
                ],
                1,
              ),
              "A county",
              ["Governors head county governments."],
            ),
            q1(
              "ss8b-lead-05",
              "foundation",
              "A chief is a leader at:",
              mcq(
                [
                  "National level",
                  "Local/village level",
                  "School level only",
                  "International level",
                ],
                1,
              ),
              "Local/village level",
              ["Chiefs lead at the local level."],
            ),
            q1(
              "ss8b-lead-06",
              "foundation",
              "A citizen is:",
              mcq(
                [
                  "Any visitor to Kenya",
                  "A person who belongs to and owes allegiance to a country",
                  "Only a voter",
                  "Only a taxpayer",
                ],
                1,
              ),
              "A person who belongs to and owes allegiance to a country",
              ["Citizenship means belonging to a nation."],
            ),
            q1(
              "ss8b-lead-07",
              "foundation",
              "Name two responsibilities of a good citizen.",
              text([
                "obeying laws; paying taxes",
                "obeying laws and voting; protecting the environment",
                "paying taxes and participating in community work",
              ]),
              "e.g. obeying laws and paying taxes",
              ["Any two citizen responsibilities."],
            ),
            q1(
              "ss8b-lead-08",
              "foundation",
              "Voting in elections is:",
              mcq(
                [
                  "A punishment",
                  "A right and responsibility of citizens",
                  "Only for adults over 50",
                  "Optional and meaningless",
                ],
                1,
              ),
              "A right and responsibility of citizens",
              ["Voting is both a right and a civic duty."],
            ),
            q1(
              "ss8b-lead-09",
              "foundation",
              "Respecting elders shows:",
              mcq(
                [
                  "Fear",
                  "Good upbringing and Kenyan cultural values",
                  "Weakness",
                  "Nothing important",
                ],
                1,
              ),
              "Good upbringing and Kenyan cultural values",
              ["Respect for elders is a cultural value."],
            ),
            q1(
              "ss8b-lead-10",
              "standard",
              "Explain three qualities that make a good leader.",
              text([
                "honesty and integrity; responsibility and service; humility and good communication",
                "honest, responsible, humble, fair and visionary",
                "integrity, duty to serve, listening and fairness",
              ]),
              "e.g. honesty, responsibility and humility",
              ["Any three valid qualities."],
            ),
            q1(
              "ss8b-lead-11",
              "standard",
              "What are the main roles of a citizen?",
              text([
                "enjoy rights like education and voting; fulfil duties like obeying laws, paying taxes and community service",
                "rights: education, health, voting; duties: laws, taxes, participation",
                "citizens have rights and responsibilities to the nation",
              ]),
              "Enjoy rights and fulfil responsibilities",
              ["Balance rights and duties."],
            ),
            q1(
              "ss8b-lead-12",
              "standard",
              "How can a student demonstrate leadership at school?",
              text([
                "by being honest, helping classmates, taking class duties seriously and speaking up for what is right",
                "leading by example, helping others and being responsible in assigned roles",
                "being a good role model, assisting teachers and peers and acting honestly",
              ]),
              "e.g. honesty, helping others and doing duties responsibly",
              ["Any practical school leadership action."],
            ),
            q1(
              "ss8b-lead-13",
              "standard",
              "Why is integrity especially important for leaders?",
              text([
                "leaders set the example; if they are corrupt or dishonest, the whole community loses trust",
                "people follow leaders who are honest; integrity builds confidence and stability",
                "honest leaders keep promises and serve fairly, earning public trust",
              ]),
              "Integrity earns trust and sets the standard for others",
              ["Leaders model behaviour for followers."],
            ),
            bq({
              key: "ss8b-lead-14",
              difficulty: "standard",
              prompt:
                "State three ways a citizen can be responsible and active.",
              answer: text([
                "obey laws; pay taxes; participate in community projects and voting",
                "obeying laws, voting in elections and joining community work",
                "respecting others, protecting the environment and paying taxes",
              ]),
              finalAnswer:
                "e.g. obeying laws, voting and joining community projects",
              steps: [
                [
                  "Think of civic duties.",
                  "Laws, taxes, voting and participation.",
                  "B1",
                ],
                ["Give three ways.", "One mark per way, max 3.", "A1"],
              ],
              notes: ["Accept any three valid civic responsibilities."],
            }),
            q1(
              "ss8b-lead-15",
              "standard",
              "What is civic responsibility? Give two examples.",
              text([
                "the duties citizens owe their country, e.g. obeying laws and protecting the environment",
                "duties like obeying laws, paying taxes, voting and community service",
                "citizens' obligations such as law-abiding, tax-paying and participation",
              ]),
              "e.g. obeying laws and paying taxes",
              ["Define and give examples."],
            ),
            q1(
              "ss8b-lead-16",
              "standard",
              "How can citizens hold their leaders accountable?",
              text([
                "by voting in elections, attending public meetings and peacefully questioning leaders who break promises",
                "through elections, barazas and peaceful pressure on leaders",
                "voting, asking questions at meetings and demanding delivery",
              ]),
              "Voting, public meetings and peaceful questioning",
              ["Democratic participation enables accountability."],
            ),
            q1(
              "ss8b-lead-17",
              "standard",
              "Why is good leadership important for national development?",
              text([
                "good leaders make wise decisions, serve the people and manage resources honestly, leading to development",
                "honest and visionary leadership creates jobs, services and stability",
                "development depends on leaders who serve rather than exploit",
              ]),
              "Good leadership creates services, jobs and stability",
              ["Connect leadership quality to development."],
            ),
            q1(
              "ss8b-lead-18",
              "standard",
              "Explain the difference between a good leader and a bad leader.",
              text([
                "a good leader is honest, serves and listens; a bad leader is corrupt, self-serving and ignores the people",
                "good leaders have integrity and serve; bad leaders pursue personal gain and power",
                "good leadership = service and fairness; bad = corruption and favouritism",
              ]),
              "Good leaders serve with integrity; bad leaders pursue self-interest",
              ["Contrast service versus self-interest."],
            ),
            q1(
              "ss8b-lead-19",
              "advanced",
              "Evaluate the claim: 'Leadership is only for adults.' Do you agree? Give two reasons.",
              text([
                "disagree because students can lead classes and projects; leadership is about service, not age",
                "anyone can demonstrate leadership qualities; young people lead school clubs and youth groups",
                "age does not determine leadership — responsibility and character do",
              ]),
              "Disagree — leadership depends on character, not age",
              ["Leadership is about service and character."],
            ),
            q1(
              "ss8b-lead-20",
              "advanced",
              "Discuss two challenges a community leader faces and how they can overcome them.",
              text([
                "challenge: limited resources; solution: prioritise and mobilise community contributions. Challenge: resistance to change; solution: educate and involve people",
                "scarce funds and reluctant members; overcome by planning, communication and participation",
                "resource limits and public resistance; solved through prioritisation and engagement",
              ]),
              "e.g. scarce resources and resistance — solved by planning and communication",
              ["Name challenge plus strategy pairs."],
            ),
            q1(
              "ss8b-lead-21",
              "advanced",
              "A leader you elected fails to keep major promises. What should citizens do?",
              text([
                "ask questions publicly, attend meetings, vote them out in the next election or peacefully protest",
                "use democratic channels — meetings, media and elections — to demand accountability",
                "pressure through peaceful means and replace them at the ballot box if needed",
              ]),
              "Demand accountability through meetings, media and elections",
              ["Democratic recourse is the answer."],
            ),
            q1(
              "ss8b-lead-22",
              "advanced",
              "Explain how good leadership contributes to peace and development in a community.",
              text([
                "good leaders resolve disputes fairly, manage resources honestly and inspire cooperation, creating stability and progress",
                "fair leadership prevents conflict and directs resources to schools, water and jobs",
                "honest leaders build trust, mediate conflicts and deliver services",
              ]),
              "Good leadership brings fair dispute resolution, honest management and development",
              ["Link leadership to peace and progress."],
            ),
            q1(
              "ss8b-lead-23",
              "advanced",
              "'A good citizen obeys laws even when no one is watching.' Discuss this statement.",
              text([
                "agree because integrity means doing right without supervision; self-discipline builds a law-abiding society",
                "true citizenship is internalised — obeying because it is right, not just to avoid punishment",
                "agree — laws protect everyone, so obedience should not depend on being watched",
              ]),
              "Agree — integrity means obeying laws regardless of observation",
              ["Discuss internal vs external motivation."],
            ),
          ],
        }),
      ],
    },
  ],
};
