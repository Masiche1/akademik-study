import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 6 Social Studies (Upper Primary).
 * Strand: Our Country Kenya. */

const mcq = (options: string[], correctIndex: number): Answer => ({ type: "mcq", options, correctIndex });
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const kenyaTable = table(
  ["Feature", "Detail"],
  [
    ["Capital city", "Nairobi"],
    ["Official languages", "English and Kiswahili"],
    ["National symbols", "Flag, anthem, coat of arms, motto"],
    ["Currency", "Kenyan Shilling (KSh)"],
    ["Counties", "47 counties"],
    ["Neighbours", "Tanzania, Uganda, South Sudan, Ethiopia, Somalia"],
  ],
  "Key facts about Kenya",
);

const symbolsFlow = flow(
  "Kenya's national symbols",
  [
    ["Flag", "Black, red, green with white fimbriation and Maasai shield."],
    ["Anthem", "'Ee Mungu Nguvu Yetu' — sung at official events."],
    ["Coat of arms", "Two lions holding spears and shield."],
    ["Motto", "'Harambee' — meaning 'let's all pull together'."],
  ],
);

export const ourCountryKenya: StrandSeed = {
  slug: "our-country-kenya",
  title: "Our Country, Kenya",
  subStrands: [
    {
      slug: "kenya-facts-and-symbols",
      title: "Kenya Facts and Symbols",
      description: "Learn key facts about Kenya and its national symbols.",
      concepts: [
        makeConcept({
          slug: "facts-and-symbols-of-kenya",
          title: "Facts and symbols of Kenya",
          summary: "Describe Kenya's capital, languages, currency, counties and national symbols.",
          lesson: {
            objectives: [
              "State key facts about Kenya",
              "Identify Kenya's national symbols",
              "Explain the meaning of the national motto",
            ],
            explanation: [
              "Kenya is a country in East Africa. Its capital city is Nairobi. The official languages are English and Kiswahili. The currency is the Kenyan Shilling (KSh).",
              "Kenya is divided into 47 counties for administration. It borders Tanzania to the south, Uganda to the west, South Sudan and Ethiopia to the north, and Somalia to the northeast.",
              "Kenya's national symbols include the flag (black, red, green with white stripes and Maasai shield), the national anthem 'Ee Mungu Nguvu Yetu', the coat of arms with two lions, and the motto 'Harambee' meaning 'let's all pull together'.",
              "The national symbols unite Kenyans and represent the country's history, culture and values. The flag's colours represent the people, the blood shed for freedom, the land and hope. The anthem is sung at national events.",
            ],
            keyFacts: [
              { title: "Capital", statement: "Nairobi" },
              { title: "Languages", statement: "English and Kiswahili" },
              { title: "Currency", statement: "Kenyan Shilling (KSh)" },
              { title: "Counties", statement: "47 counties" },
              { title: "Motto", statement: "Harambee — let's all pull together" },
            ],
            workedExample: {
              problem: "What does Kenya's national motto 'Harambee' mean?",
              steps: [
                "Harambee is a Swahili word.",
                "It means 'let's all pull together' — working together for the community.",
              ],
              answer: "Let's all pull together",
            },
            commonMistakes: [
              "Confusing capital with largest city — Nairobi is the capital",
              "Forgetting Kenya has 47 counties",
              "Thinking the motto is in English — it is Kiswahili",
            ],
            realLifeLink: "Kenyan students sing the national anthem every Monday morning at school.",
            diagrams: [kenyaTable, symbolsFlow],
          },
          principles: [
            { kind: "definition", title: "Kenya", statement: "Country in East Africa with capital Nairobi." },
            { kind: "property", title: "National symbols", statement: "Flag, anthem, coat of arms and motto unite Kenyans." },
          ],
          questions: [
            vq({
              key: "ss6-kenya-1", difficulty: "foundation",
              prompt: "Study the table. Which is Kenya's capital city?",
              diagram: kenyaTable,
              answer: mcq(["Mombasa", "Nairobi", "Kisumu", "Nakuru"], 1),
              finalAnswer: "Nairobi",
              steps: [s("Nairobi is the capital", "Recall the fact.", "B1")],
            }),
            vq({
              key: "ss6-kenya-2", difficulty: "foundation",
              prompt: "What is Kenya's national motto?",
              answer: mcq([
                "Harambee",
                "Uhuru",
                "Kazi",
                "Amani",
              ], 0),
              finalAnswer: "Harambee",
              steps: [s("Harambee means let's all pull together", "Recall the motto.", "B1")],
            }),
            vq({
              key: "ss6-kenya-3", difficulty: "standard",
              prompt: "State two official languages of Kenya.",
              answer: text(
                "English and Kiswahili",
                "English na Kiswahili",
              ),
              finalAnswer: "English and Kiswahili",
              steps: [
                s("Name one language", "English.", "B1"),
                s("Name another", "Kiswahili.", "B1"),
              ],
            }),
            vq({
              key: "ss6-kenya-4", difficulty: "standard",
              prompt: "How many counties does Kenya have?",
              answer: num(47, "counties"), finalAnswer: "47",
              steps: [s("Kenya has 47 counties", "Recall the number.", "B1")],
            }),
            vq({
              key: "ss6-kenya-5", difficulty: "advanced",
              prompt: "Explain why national symbols are important to a country.",
              answer: text(
                "they unite citizens, represent history and values, and create a shared identity",
                "they unite and represent identity",
              ),
              finalAnswer: "They unite citizens, represent history/values and create shared identity",
              steps: [
                s("Identify purpose", "Unity and identity.", "M1"),
                s("Explain further", "Represents history and values.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "county-and-national-government",
          title: "County and National Government",
          summary: "Describe the roles of the national and county governments in Kenya.",
          lesson: {
            objectives: [
              "Explain what government does",
              "Distinguish national and county government functions",
              "Describe citizens' roles in government",
            ],
            explanation: [
              "Government is the system that runs a country — making laws, providing services and keeping order. Kenya has two levels: national government and county government.",
              "The national government, led by the President, handles matters affecting the whole country: defence, foreign affairs, national roads, currency and major policies. Parliament makes national laws.",
              "County governments, led by Governors, handle local services: health centres, county roads, markets, water and agriculture. Each county has an elected governor and Members of County Assembly (MCAs).",
              "Citizens participate by voting in elections, paying taxes and following laws. Voting helps choose leaders who make decisions. Taxes fund services like schools, hospitals and roads.",
            ],
            keyFacts: [
              { title: "National government", statement: "Handles defence, foreign affairs, national roads and major policies." },
              { title: "County government", statement: "Handles health, county roads, markets, water and agriculture." },
              { title: "Voting", statement: "Citizens choose leaders through elections." },
              { title: "Taxes", statement: "Money paid to fund public services." },
            ],
            workedExample: {
              problem: "Who is responsible for building a health centre in a county?",
              steps: [
                "Health services are a county function.",
                "The county government should build and manage it.",
              ],
              answer: "The county government",
            },
            commonMistakes: [
              "Thinking only the president makes all decisions — counties govern too",
              "Confusing national and county functions",
              "Believing voting is optional — it is a civic duty",
            ],
            realLifeLink: "Kenya's 47 governors each run their county's health, roads and markets.",
            diagrams: [kenyaTable],
          },
          principles: [
            { kind: "definition", title: "Government", statement: "System that runs a country: laws, services and order." },
            { kind: "property", title: "Devolution", statement: "Power shared between national and county governments." },
          ],
          questions: [
            vq({
              key: "ss6-gov-1", difficulty: "foundation",
              prompt: "Which level of government handles health services?",
              answer: mcq(["National", "County", "International", "None"], 1),
              finalAnswer: "County",
              steps: [s("Health is a county function", "Recall devolved functions.", "B1")],
            }),
            vq({
              key: "ss6-gov-2", difficulty: "foundation",
              prompt: "Who leads a county government?",
              answer: mcq(["President", "Governor", "MCA", "Chief"], 1),
              finalAnswer: "Governor",
              steps: [s("Governor leads the county", "Recall leadership.", "B1")],
            }),
            vq({
              key: "ss6-gov-3", difficulty: "standard",
              prompt: "State two functions of the national government.",
              answer: text(
                "defence and foreign affairs; also national roads and currency",
                "defence, foreign affairs, national roads",
              ),
              finalAnswer: "Defence and foreign affairs",
              steps: [
                s("Name one function", "Defence.", "B1"),
                s("Name another", "Foreign affairs.", "B1"),
              ],
            }),
            vq({
              key: "ss6-gov-4", difficulty: "standard",
              prompt: "State two functions of the county government.",
              answer: text(
                "health services and county roads; also markets, water and agriculture",
                "health, roads, markets, water",
              ),
              finalAnswer: "Health services and county roads",
              steps: [
                s("Name one function", "Health.", "B1"),
                s("Name another", "Roads or markets.", "B1"),
              ],
            }),
            vq({
              key: "ss6-gov-5", difficulty: "advanced",
              prompt: "Explain why citizens should vote in elections.",
              answer: text(
                "voting chooses leaders who make decisions for the country; it is a civic duty and right",
                "choosing leaders is a civic duty",
              ),
              finalAnswer: "Voting chooses leaders and is a civic duty",
              steps: [
                s("Identify purpose", "Choose leaders.", "M1"),
                s("Explain duty", "Civic responsibility.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
