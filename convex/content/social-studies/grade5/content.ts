import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 5 Social Studies (Upper Primary).
 * Strand: My Family and School. */

const mcq = (options: string[], correctIndex: number): Answer => ({ type: "mcq", options, correctIndex });
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const familyTable = table(
  ["Family member", "Role"],
  [
    ["Father", "Provides for the family, makes decisions"],
    ["Mother", "Cares for children, manages the home"],
    ["Children", "Learn, help with chores, obey parents"],
    ["Grandparents", "Give advice, tell stories, help with childcare"],
  ],
  "Roles in a family",
);

const schoolFlow = flow(
  "A day at school",
  [
    ["Arrive early", "Come to school on time with books and uniform."],
    ["Assembly", "Pray and listen to announcements."],
    ["Lessons", "Learn reading, writing, maths and other subjects."],
    ["Break time", "Eat snacks and play with friends."],
    ["Go home", "Return home safely and do homework."],
  ],
);

export const familyAndSchool: StrandSeed = {
  slug: "family-and-school",
  title: "My Family and School",
  subStrands: [
    {
      slug: "family-roles-and-school-life",
      title: "Family Roles and School Life",
      description: "Describe family roles and responsibilities and daily school life.",
      concepts: [
        makeConcept({
          slug: "roles-in-the-family",
          title: "Roles in the family",
          summary: "Describe the roles of family members and why cooperation matters.",
          lesson: {
            objectives: [
              "Name family members and their roles",
              "Explain why families work together",
              "Describe responsibilities of children",
            ],
            explanation: [
              "A family is a group of people related by blood, marriage or adoption who live together. Each member has a role that helps the family function.",
              "Parents provide food, shelter, clothing and education. Fathers often provide income and make major decisions. Mothers care for children, manage the home and often work too. Children learn, help with chores and obey their parents.",
              "Grandparents and extended family members give advice, tell stories and help with childcare. In Kenya, the extended family is important — uncles, aunts and cousins often live nearby or help when needed.",
              "Families work best when everyone cooperates. Children should help with age-appropriate chores, respect parents and study hard. Parents should provide love, guidance and fair discipline. Cooperation makes the home peaceful.",
            ],
            keyFacts: [
              { title: "Family", statement: "People related by blood, marriage or adoption living together." },
              { title: "Parents' role", statement: "Provide food, shelter, education and guidance." },
              { title: "Children's role", statement: "Learn, help with chores and obey parents." },
              { title: "Cooperation", statement: "Working together makes the family strong." },
            ],
            workedExample: {
              problem: "What is the role of children in a family?",
              steps: [
                "Children learn at school.",
                "They help with simple chores and obey parents.",
              ],
              answer: "Children learn, help with chores and obey their parents",
            },
            commonMistakes: [
              "Thinking only parents work — children help too",
              "Believing families should not disagree — healthy families discuss and resolve issues",
              "Forgetting grandparents' role in giving advice",
            ],
            realLifeLink: "In many Kenyan homes, children help fetch water, wash dishes and care for younger siblings.",
            diagrams: [familyTable],
          },
          principles: [
            { kind: "definition", title: "Family", statement: "People related by blood, marriage or adoption living together." },
            { kind: "principle", title: "Cooperation", statement: "Families function best when all members contribute." },
          ],
          questions: [
            vq({
              key: "ss5-fam-1", difficulty: "foundation",
              prompt: "Study the table. Which family member gives advice and tells stories?",
              diagram: familyTable,
              answer: mcq(["Father", "Mother", "Grandparents", "Children"], 2),
              finalAnswer: "Grandparents",
              steps: [s("Grandparents give advice and tell stories", "Recall roles.", "B1")],
            }),
            vq({
              key: "ss5-fam-2", difficulty: "foundation",
              prompt: "A family is:",
              answer: mcq([
                "Any group of friends",
                "People related by blood, marriage or adoption living together",
                "Only parents and children",
                "People who work together",
              ], 1),
              finalAnswer: "People related by blood, marriage or adoption living together",
              steps: [s("Family = related people living together", "Recall definition.", "B1")],
            }),
            vq({
              key: "ss5-fam-3", difficulty: "standard",
              prompt: "State two responsibilities of children in a family.",
              answer: text(
                "help with chores and obey parents; also study hard and respect others",
                "chores and obedience",
              ),
              finalAnswer: "Help with chores and obey parents",
              steps: [
                s("Name one responsibility", "Chores or obedience.", "B1"),
                s("Name another", "Study or respect.", "B1"),
              ],
            }),
            vq({
              key: "ss5-fam-4", difficulty: "standard",
              prompt: "Why is cooperation important in a family?",
              answer: text(
                "when everyone helps, the family is stronger, happier and problems are solved easier",
                "makes family stronger and happier",
              ),
              finalAnswer: "Cooperation makes the family stronger, happier and better at solving problems",
              steps: [
                s("Identify benefit", "Stronger family.", "M1"),
                s("Explain further", "Happier, better problem-solving.", "A1"),
              ],
            }),
            vq({
              key: "ss5-fam-5", difficulty: "advanced",
              prompt: "Your younger sibling refuses to help with chores. Explain how you would handle this using family values.",
              answer: text(
                "remind them that everyone helps in a family; explain that chores teach responsibility; offer to help together",
                "explain responsibility and help together",
              ),
              finalAnswer: "Explain that chores teach responsibility and offer to help together",
              steps: [
                s("Identify the value", "Responsibility.", "M1"),
                s("Suggest approach", "Explain and cooperate.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "daily-life-at-school",
          title: "Daily Life at School",
          summary: "Describe the daily routine at school and the importance of school rules.",
          lesson: {
            objectives: [
              "Describe a typical school day",
              "Explain the importance of school rules",
              "State students' responsibilities at school",
            ],
            explanation: [
              "A typical school day starts with arriving early, wearing the correct uniform and bringing books. Students attend assembly for prayers and announcements, then have lessons in different subjects.",
              "During break time, students eat snacks and play games. After lessons, they have lunch and may do sports or club activities. Before going home, they check homework and ensure they have everything.",
              "School rules exist to keep everyone safe, healthy and focused on learning. Rules include wearing uniform, arriving on time, respecting teachers, not fighting and keeping the school clean.",
              "Students have responsibilities: attend school regularly, do homework, respect teachers and peers, and follow rules. Breaking rules leads to punishment and affects learning. Good students are punctual, respectful and hardworking.",
            ],
            keyFacts: [
              { title: "School day", statement: "Arrive early, assembly, lessons, break, go home." },
              { title: "School rules", statement: "Uniform, punctuality, respect, no fighting, cleanliness." },
              { title: "Student responsibilities", statement: "Attend regularly, do homework, respect others." },
              { title: "Uniform", statement: "Identifies students and promotes equality." },
            ],
            workedExample: {
              problem: "Why do schools have rules?",
              steps: [
                "Rules keep students safe and focused.",
                "They ensure everyone can learn well.",
              ],
              answer: "To keep students safe, healthy and focused on learning",
            },
            commonMistakes: [
              "Thinking rules are unfair — they protect everyone",
              "Believing homework is optional — it is essential for learning",
              "Forgetting that punctuality shows respect",
            ],
            realLifeLink: "Kenyan schools like Alliance High School and national schools have strict rules to maintain high standards.",
            diagrams: [schoolFlow],
          },
          principles: [
            { kind: "principle", title: "Rules", statement: "School rules protect safety and promote learning." },
            { kind: "principle", title: "Responsibilities", statement: "Students must attend, do homework and respect others." },
          ],
          questions: [
            vq({
              key: "ss5-school-1", difficulty: "foundation",
              prompt: "Study the flow. Which step comes after assembly?",
              diagram: schoolFlow,
              answer: mcq(["Arrive early", "Lessons", "Break time", "Go home"], 1),
              finalAnswer: "Lessons",
              steps: [s("After assembly comes lessons", "Recall the day.", "B1")],
            }),
            vq({
              key: "ss5-school-2", difficulty: "foundation",
              prompt: "Why do students wear uniforms?",
              answer: mcq([
                "They look nice only",
                "They identify students and promote equality",
                "They are required by law only",
                "They keep students warm",
              ], 1),
              finalAnswer: "Identifies students and promotes equality",
              steps: [s("Uniforms identify and unify students", "Recall purpose.", "B1")],
            }),
            vq({
              key: "ss5-school-3", difficulty: "standard",
              prompt: "State two school rules and why they are important.",
              answer: text(
                "wearing uniform — identifies students; arriving on time — shows respect and does not disrupt class",
                "uniform and punctuality",
              ),
              finalAnswer: "Uniform (identity) and punctuality (respect/learning)",
              steps: [
                s("Name one rule", "Uniform or punctuality.", "B1"),
                s("Explain why", "Identity or respect.", "A1"),
              ],
            }),
            vq({
              key: "ss5-school-4", difficulty: "standard",
              prompt: "Describe what students should do before going home from school.",
              answer: text(
                "check homework is done and ensure they have all books and belongings",
                "check homework and belongings",
              ),
              finalAnswer: "Check homework is done and collect all belongings",
              steps: [
                s("Identify the task", "Check homework.", "M1"),
                s("Name another", "Collect belongings.", "A1"),
              ],
            }),
            vq({
              key: "ss5-school-5", difficulty: "advanced",
              prompt: "A student is always late and misses the first lesson. Explain two consequences and suggest how to fix it.",
              answer: text(
                "misses learning and disturbs the class; fix by waking up earlier, preparing the night before and leaving home on time",
                "misses learning; wake early and prepare",
              ),
              finalAnswer: "Misses learning and disrupts class; wake early and prepare the night before",
              steps: [
                s("Identify consequences", "Missed learning, disruption.", "M1"),
                s("Suggest solution", "Wake early, prepare.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
