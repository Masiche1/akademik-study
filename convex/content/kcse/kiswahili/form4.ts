import type { GradeSeed } from "../../types.ts";
import { q1, bq, num, text, mcq, makeConcept } from "../../_bulk.ts";

/* KCSE Form 4 Kiswahili — old 8-4-4 syllabus.
 * Covers: fasihi ya kina (riwaya, tamthilia, mashairi), sarufi
 * ya kina, ufahamu na maandishi ya KCSE. */

const kcseKiswahiliForm4: GradeSeed = {
  subject: "kcse-kiswahili",
  grade: 4,
  strands: [
    {
      slug: "fasihi-ya-kina",
      title: "Fasihi ya Kina",
      subStrands: [
        {
          slug: "riwaya-na-utamaduni",
          title: "Riwaya na Utamaduni",
          description:
            "Uchambuzi wa riwaya za KCSE — maudhui, wahusika, mtindo na maumbo.",
          concepts: [
            makeConcept({
              slug: "riwaya-analysis",
              title: "Uchambuzi wa Riwaya",
              summary:
                "Kuelewa maudhui, wahusika, mtindo na maumbo katika riwaya za fasihi.",
              lesson: {
                objectives: [
                  "Kutambua maudhui makuu ya riwaya",
                  "Kuchambua wahusika na mienendo yao",
                  "Kuelewa mitindo na maumbo ya riwaya",
                ],
                explanation: [
                  "Riwaya ni tanzu ndefu ya fasihi simulizi au andishi inayosimulia matukio ya maisha ya wahusika kwa mpangilio maalum. Maudhui yake huwa ya kijamii, kisiasa, kiuchumi au kiutamaduni — yanayotokana na mazingira ya mwandishi.",
                  "Wahusika katika riwaya huendelezwa kupitia mienendo, maneno na vitendo. Mhusika mkuu ( protagonisti) hukabiliana na migogoro inayomfanya aonyeshe tabia zake. Wahusika wasaidizi husaidia au kuzuia maendeleo ya mhusika mkuu.",
                  "Mtindo wa riwaya hujumuisha lugha, maumbo (fungu, sentensi, aya), na mbinu za kusimulia kama udadisi, vishawishi na mabadiliko ya wakati. Riwaya ya KCSE huhitajika kuchambuliwa kwa undani ili kuelewa ujumbe wake.",
                ],
                keyFacts: [
                  {
                    title: "Maudhui",
                    statement:
                      "Mada kuu ya riwaya — kijamii, kisiasa, kiuchumi.",
                  },
                  {
                    title: "Wahusika",
                    statement:
                      "Wahusika hugawanywa kuwa mhusika mkuu na wasaidizi.",
                  },
                  {
                    title: "Mtindo",
                    statement: "Lugha, maumbo na mbinu za kusimulia.",
                  },
                  {
                    title: "Migogoro",
                    statement:
                      "Migogoro huendeleza ploti na kuonyesha tabia za wahusika.",
                  },
                ],
                workedExample: {
                  problem:
                    "Ni maudhui gani yanayojitokeza katika riwaya za fasihi za KCSE?",
                  steps: [
                    "Maudhui ya kijamii — tabia za jamii, mila na desturi.",
                    "Maudhui ya kisiasa — mambo ya utawala na haki.",
                    "Maudhui ya kiuchumi — umaskini, utajiri na uhaba.",
                  ],
                  answer:
                    "Maudhui ya kijamii, kisiasa na kiuchumi yanayoakisi maisha ya jamii.",
                },
                commonMistakes: [
                  "Kuchanganya riwaya na hadithi fupi",
                  "Kusimulia ploti badala ya kuchambua",
                  "Kupuuzia mchango wa mtindo wa mwandishi",
                ],
                realLifeLink:
                  "Riwaya hufundisha kuhusu maisha ya jamii na tabia za binadamu.",
              },
              principles: [
                {
                  kind: "definition",
                  title: "Riwaya",
                  statement:
                    "Tanzu ndefu ya fasihi inayosimulia matukio ya wahusika kwa mpangilio.",
                },
                {
                  kind: "principle",
                  title: "Uchambuzi wa riwaya",
                  statement:
                    "Kuchunguza maudhui, wahusika, mtindo na maumbo kwa undani.",
                },
              ],
              questions: [
                bq({
                  key: "kckis-f4-riw-01",
                  difficulty: "foundation",
                  prompt: "Nini maana ya riwaya katika fasihi?",
                  answer: text([
                    "Tanzu ndefu ya fasihi inayosimulia matukio ya wahusika",
                    "Hadithi ndefu ya kubuni",
                    "Simulizi ya matukio ya maisha",
                  ]),
                  finalAnswer:
                    "Riwaya ni tanzu ndefu ya fasihi inayosimulia matukio ya wahusika kwa mpangilio maalum.",
                  steps: [
                    ["Tanzu ndefu", "B1"],
                    ["Inayosimulia wahusika", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-riw-02",
                  difficulty: "foundation",
                  prompt:
                    "Ni maudhui gani yanayojitokeza katika riwaya za fasihi?",
                  answer: mcq(
                    [
                      "Kijamii, kisiasa na kiuchumi",
                      "Kiumbe na kihewa tu",
                      "Kimatibabu na kisayansi",
                      "Kibiashara na kiuchumi",
                    ],
                    0,
                  ),
                  finalAnswer: "Maudhui ya kijamii, kisiasa na kiuchumi.",
                  steps: [["Maudhui", "B1"]],
                }),
                bq({
                  key: "kckis-f4-riw-03",
                  difficulty: "standard",
                  prompt:
                    "Eleza tofauti kati ya mhusika mkuu na mhusika msaidizi katika riwaya.",
                  answer: text([
                    "Mhusika mkuu ni aliyebuniwa vizuri na ana jukumu kuu; msaidizi ana jukumu la kusaidia au kuzuia",
                    "Mhusika mkuu ni mwingine; msaidizi ni muhimu",
                    "Mhusika mkuu ni mbaya; msaidizi ni mzuri",
                  ]),
                  finalAnswer:
                    "Mhusika mkuu ana jukumu kuu; msaidizi husaidia au kuzuia maendeleo yake.",
                  steps: [
                    ["Mhusika mkuu", "M1"],
                    ["Mhusika msaidizi", "A1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-riw-04",
                  difficulty: "standard",
                  prompt: "Taja vipengele vitatu vya mtindo wa riwaya.",
                  answer: text([
                    "Lugha, maumbo na mbinu za kusimulia",
                    "Maneno, sentensi na aya",
                    "Kipengele cha fasihi na mtindo",
                  ]),
                  finalAnswer:
                    "Mtindo wa riwaya unajumuisha lugha, maumbo na mbinu za kusimulia.",
                  steps: [
                    ["Lugha", "B1"],
                    ["Maumbo", "B1"],
                    ["Mbinu", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-riw-05",
                  difficulty: "advanced",
                  prompt: "Chambua jinsi wahusika huendelezwa katika riwaya.",
                  answer: text([
                    "Wahusika huendelezwa kupitia mienendo, maneno na vitendo vyao",
                    "Wahusika huja na tabia zao",
                    "Wahusika wana majukumu yao",
                  ]),
                  finalAnswer:
                    "Wahusika huendelezwa kupitia mienendo, maneno na vitendo vyao.",
                  steps: [
                    ["Mienendo", "M1"],
                    ["Maneno", "A1"],
                    ["Vitendo", "A1"],
                  ],
                }),
              ],
            }),
          ],
        },
        {
          slug: "tamthilia-na-mashairi",
          title: "Tamthilia na Mashairi",
          description:
            "Uchambuzi wa tamthilia na mashairi — vipengele vya kimtindo, maumbo na maudhui.",
          concepts: [
            makeConcept({
              slug: "tamthilia-mashairi-analysis",
              title: "Uchambuzi wa Tamthilia na Mashairi",
              summary:
                "Kuelewa vipengele vya kimtindo, maumbo na maudhui ya tamthilia na mashairi.",
              lesson: {
                objectives: [
                  "Kutambua vipengele vya tamthilia",
                  "Kuchambua mbinu za mashairi",
                  "Kuelewa maudhui ya tamthilia na mashairi",
                ],
                explanation: [
                  "Tamthilia ni tanzu ya fasihi inayotumia mazungumzo na vitendo kuendeleza ploti. Vipengele vyake ni wahusika, matukio, mazungumzo, mwongozo wa mwandishi na matukio ya majukwaani. Tamthilia hutumia lugha ya kimabango na vitendo vya kuigiza.",
                  "Mashairi ni tanzu ya fasihi inayotumia kufunga na kupiga mizani. Mipangilio yake ni mishororo, mishororo, na mishororo iliyopangwa kwa mpangilio maalum. Mashairi hutumia misamiati, misemo na vitendawili.",
                  "Maudhui ya tamthilia na mashairi hujumuisha mambo ya kijamii, kisiasa na kiutamaduni. Uchambuzi wa kimtindo unahitaji kutambua mbinu kama uzuri, mkazo na mapambo.",
                ],
                keyFacts: [
                  {
                    title: "Tamthilia",
                    statement: "Tanzu inayotumia mazungumzo na vitendo.",
                  },
                  {
                    title: "Mashairi",
                    statement: "Tanzu inayotumia kufunga na mizani.",
                  },
                  {
                    title: "Vipengele",
                    statement: "Wahusika, matukio, mazungumzo na ploti.",
                  },
                  {
                    title: "Mbinu",
                    statement: "Misamiati, misemo na vitendawili.",
                  },
                ],
                workedExample: {
                  problem: "Ni vipengele gani vya tamthilia?",
                  steps: [
                    "Wahusika — wanaoendesha ploti.",
                    "Mazungumzo — kuendeleza matukio.",
                    "Vitendo — kuonyesha matukio ya majukwaani.",
                  ],
                  answer: "Wahusika, mazungumzo, vitendo na ploti.",
                },
                commonMistakes: [
                  "Kuchanganya tamthilia na riwaya",
                  "Kupuuzia mbinu za mashairi",
                  "Kusimulia ploti badala ya kuchambua",
                ],
                realLifeLink:
                  "Tamthilia na mashairi hufundisha kuhusu utamaduni na tabia za jamii.",
              },
              principles: [
                {
                  kind: "definition",
                  title: "Tamthilia",
                  statement:
                    "Tanzu ya fasihi inayotumia mazungumzo na vitendo kuendeleza ploti.",
                },
                {
                  kind: "definition",
                  title: "Mashairi",
                  statement:
                    "Tanzu ya fasihi inayotumia kufunga na kupiga mizani.",
                },
              ],
              questions: [
                bq({
                  key: "kckis-f4-tam-01",
                  difficulty: "foundation",
                  prompt: "Nini maana ya tamthilia?",
                  answer: mcq(
                    [
                      "Tanzu inayotumia mazungumzo na vitendo",
                      "Hadithi ya kusimuliwa",
                      "Shairi la kuimbwa",
                      "Riwaya ya kusomwa",
                    ],
                    0,
                  ),
                  finalAnswer:
                    "Tamthilia ni tanzu inayotumia mazungumzo na vitendo kuendeleza ploti.",
                  steps: [
                    ["Mazungumzo", "B1"],
                    ["Vitendo", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-tam-02",
                  difficulty: "foundation",
                  prompt: "Ni vipengele gani vya tamthilia?",
                  answer: text([
                    "Wahusika, matukio, mazungumzo na ploti",
                    "Maneno, sentensi na aya",
                    "Kipengele cha fasihi na mtindo",
                  ]),
                  finalAnswer:
                    "Vipengele vya tamthilia ni wahusika, matukio, mazungumzo na ploti.",
                  steps: [
                    ["Wahusika", "B1"],
                    ["Mazungumzo", "B1"],
                    ["Vitendo", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-tam-03",
                  difficulty: "standard",
                  prompt: "Eleza tofauti kati ya tamthilia na riwaya.",
                  answer: text([
                    "Tamthilia hutumia mazungumzo na vitendo; riwaya hutumia hadithi ndefu",
                    "Tamthilia ni fupi; riwaya ni ndefu",
                    "Tamthilia ni ya kuigiza; riwaya ni ya kusoma",
                  ]),
                  finalAnswer:
                    "Tamthilia hutumia mazungumzo na vitendo; riwaya hutumia hadithi ndefu.",
                  steps: [
                    ["Tamthilia", "M1"],
                    ["Riwaya", "A1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-tam-04",
                  difficulty: "standard",
                  prompt: "Taja mbinu mbili za mashairi.",
                  answer: text([
                    "Misamiati na misemo",
                    "Vitendawili na methali",
                    "Mapambo na urari",
                  ]),
                  finalAnswer:
                    "Mbinu za mashairi ni misamiati, misemo, vitendawili na methali.",
                  steps: [
                    ["Misamiati", "B1"],
                    ["Misemo", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-tam-05",
                  difficulty: "advanced",
                  prompt:
                    "Chambua jinsi maudhui hujidhihirishwa katika tamthilia.",
                  answer: text([
                    "Maudhui hujidhihirishwa kupitia mazungumzo, vitendo na mienendo ya wahusika",
                    "Maudhui huja na wahusika",
                    "Maudhui huja na ploti",
                  ]),
                  finalAnswer:
                    "Maudhui hujidhihirishwa kupitia mazungumzo, vitendo na mienendo ya wahusika.",
                  steps: [
                    ["Mazungumzo", "M1"],
                    ["Vitendo", "A1"],
                    ["Mienendo", "A1"],
                  ],
                }),
              ],
            }),
          ],
        },
      ],
    },
    {
      slug: "sarufi-ya-kina",
      title: "Sarufi ya Kina",
      subStrands: [
        {
          slug: "sarufi-ya-kina",
          title: "Sarufi ya Kina",
          description:
            "Kielezo cha kina cha sarufi — mbinu za lugha, utengenezaji wa sentensi na misamiati.",
          concepts: [
            makeConcept({
              slug: "sarufi-kina",
              title: "Sarufi ya Kina",
              summary:
                "Kuelewa mbinu za lugha, utengenezaji wa sentensi na misamiati ya fasihi.",
              lesson: {
                objectives: [
                  "Kuelewa mbinu za lugha",
                  "Kujenga sentensi kwa mpangilio sahihi",
                  "Kuelewa misamiati ya fasihi",
                ],
                explanation: [
                  "Sarufi ya kina inahusu mbinu za lugha zinazotumiwa katika fasihi — misamiati, misemo, vitendawili, methali na vitendawili. Mbinu hizi huongeza uzuri na kina cha lugha.",
                  "Utengenezaji wa sentensi unahitaji mpangilio sahihi wa maneno — kiarifa, kisemezi, kitenzi na viunganishi. Sentensi bora huonyesha maana kwa uwazi na usahihi.",
                  "Misamiati ya fasihi ni maneno yanayotumiwa kwa madhumuni maalum — kuzua hisia, kuonyesha tabia, au kuandika mashairi. Misamiati ya kifasihi hutofautiana na misamiati ya kawaida.",
                ],
                keyFacts: [
                  {
                    title: "Mbinu za lugha",
                    statement: "Misamiati, misemo na vitendawili.",
                  },
                  {
                    title: "Utengenezaji wa sentensi",
                    statement: "Mpangilio sahihi wa maneno.",
                  },
                  {
                    title: "Misamiati ya fasihi",
                    statement: "Maneno yanayotumiwa kwa madhumuni maalum.",
                  },
                  {
                    title: "Misemo",
                    statement: "Misemo mitawali inayotumiwa kwa usahihi.",
                  },
                ],
                workedExample: {
                  problem: "Nini maana ya misamiati ya fasihi?",
                  steps: [
                    "Misamiati ni maneno yanayotumiwa kwa madhumuni maalum.",
                    "Misamiati ya fasihi hutumika kuandika mashairi na riwaya.",
                  ],
                  answer:
                    "Misamiati ya fasihi ni maneno yanayotumiwa kwa madhumuni maalum ya fasihi.",
                },
                commonMistakes: [
                  "Kuchanganya misamiati na misemo",
                  "Kupuuzia mpangilio wa sentensi",
                  "Kusimulia hadithi badala ya kuchambua",
                ],
                realLifeLink:
                  "Sarufi ya kina husaidia kuandika na kusoma fasihi kwa ufahamu.",
              },
              principles: [
                {
                  kind: "definition",
                  title: "Misamiati",
                  statement:
                    "Maneno yanayotumiwa kwa madhumuni maalum ya fasihi.",
                },
                {
                  kind: "principle",
                  title: "Utengenezaji wa sentensi",
                  statement: "Mpangilio sahihi wa maneno ili kuonyesha maana.",
                },
              ],
              questions: [
                bq({
                  key: "kckis-f4-sar-01",
                  difficulty: "foundation",
                  prompt: "Nini maana ya misamiati?",
                  answer: text([
                    "Maneno yanayotumiwa kwa madhumuni maalum",
                    "Maneno ya kawaida",
                    "Maneno ya kisiasa",
                  ]),
                  finalAnswer:
                    "Misamiati ni maneno yanayotumiwa kwa madhumuni maalum.",
                  steps: [
                    ["Maneno", "B1"],
                    ["Madhumuni maalum", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-sar-02",
                  difficulty: "foundation",
                  prompt: "Ni vipengele gani vya sentensi?",
                  answer: mcq(
                    [
                      "Kiarifa, kisemezi, kitenzi na viunganishi",
                      "Maneno, sentensi na aya",
                      "Kipengele cha fasihi na mtindo",
                      "Msingi na mwisho",
                    ],
                    0,
                  ),
                  finalAnswer:
                    "Vipengele vya sentensi ni kiarifa, kisemezi, kitenzi na viunganishi.",
                  steps: [
                    ["Kiarifa", "B1"],
                    ["Kitenzi", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-sar-03",
                  difficulty: "standard",
                  prompt: "Eleza tofauti kati ya misamiati na misemo.",
                  answer: text([
                    "Misamiati ni maneno; misemo ni misemo mitawali",
                    "Misamiati ni mafumbo; misemo ni misemo",
                    "Misamiati ni maneno; misemo ni vitendawili",
                  ]),
                  finalAnswer:
                    "Misamiati ni maneno; misemo ni misemo mitawali inayotumiwa kwa usahihi.",
                  steps: [
                    ["Misamiati", "M1"],
                    ["Misemo", "A1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-sar-04",
                  difficulty: "standard",
                  prompt: "Taja vipengele vitatu vya utengenezaji wa sentensi.",
                  answer: text([
                    "Kiarifa, kisemezi na kitenzi",
                    "Maneno, sentensi na aya",
                    "Msingi, kati na mwisho",
                  ]),
                  finalAnswer:
                    "Vipengele vya utengenezaji wa sentensi ni kiarifa, kisemezi na kitenzi.",
                  steps: [
                    ["Kiarifa", "B1"],
                    ["Kisemezi", "B1"],
                    ["Kitenzi", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-sar-05",
                  difficulty: "advanced",
                  prompt: "Chambua jinsi misamiati huongeza uzuri wa fasihi.",
                  answer: text([
                    "Misamiati huongeza uzuri na kina cha lugha",
                    "Misamiati huongeza maana",
                    "Misamiati huongeza usahihi",
                  ]),
                  finalAnswer: "Misamiati huongeza uzuri na kina cha lugha.",
                  steps: [
                    ["Uzuri", "M1"],
                    ["Kina", "A1"],
                  ],
                }),
              ],
            }),
          ],
        },
      ],
    },
    {
      slug: "ufahamu-na-maandishi",
      title: "Ufahamu na Maandishi",
      subStrands: [
        {
          slug: "ufahamu-maandishi",
          title: "Ufahamu na Maandishi",
          description:
            "Kusoma, kuandika na kuchambua maandishi ya KCSE — ufahamu, insha na barua rasmi.",
          concepts: [
            makeConcept({
              slug: "ufahamu-maandishi-kina",
              title: "Ufahamu na Maandishi ya KCSE",
              summary:
                "Kuelewa kusoma, kuandika na kuchambua maandishi ya KCSE.",
              lesson: {
                objectives: [
                  "Kusoma na kuelewa maandishi ya KCSE",
                  "Kuandika insha na barua rasmi",
                  "Kuchambua maandishi kwa undani",
                ],
                explanation: [
                  "Ufahamu wa KCSE unahitaji kusoma kwa makini na kuelewa maana ya maandishi. Mwanafunzi anapaswa kutambua mawazo makuu, mawazo yanayojitokeza na mawazo yanayojitokeza.",
                  "Kuandika insha ya KCSE unahitaji mpangilio sahihi — utangulizi, mwili na hitimisho. Insha lazima iwe na hoja, ushahidi na hitimisho.",
                  "Barua rasmi ya KCSE lazima iwe na sehemu zote — anwani, salamu, mwili, hitimisho na saini. Lugha lazima iwe rasmi na sahihi.",
                ],
                keyFacts: [
                  {
                    title: "Ufahamu",
                    statement: "Kusoma na kuelewa maandishi ya KCSE.",
                  },
                  {
                    title: "Insha",
                    statement: "Kuandika kwa mpangilio sahihi.",
                  },
                  {
                    title: "Barua rasmi",
                    statement: "Lazima iwe na sehemu zote.",
                  },
                  {
                    title: "Lugha",
                    statement: "Lazima iwe rasmi na sahihi.",
                  },
                ],
                workedExample: {
                  problem: "Ni sehemu gani za barua rasmi?",
                  steps: [
                    "Anwani — anwani ya mtumaji na mpokeaji.",
                    "Salamu — salamu za heshima.",
                    "Mwili — maelezo ya mada.",
                    "Hitimisho — hitimisho na saini.",
                  ],
                  answer: "Anwani, salamu, mwili, hitimisho na saini.",
                },
                commonMistakes: [
                  "Kupuuzia mpangilio wa insha",
                  "Kuchanganya barua rasmi na barua ya kirafiki",
                  "Kusimulia hadithi badala ya kuchambua",
                ],
                realLifeLink:
                  "Ufahamu na maandishi ni muhimu katika masomo na kazi za baadaye.",
              },
              principles: [
                {
                  kind: "principle",
                  title: "Ufahamu",
                  statement: "Kusoma na kuelewa maandishi kwa makini.",
                },
                {
                  kind: "principle",
                  title: "Maandishi",
                  statement: "Kuandika kwa mpangilio na lugha sahihi.",
                },
              ],
              questions: [
                bq({
                  key: "kckis-f4-ufa-01",
                  difficulty: "foundation",
                  prompt: "Nini maana ya ufahamu?",
                  answer: mcq(
                    [
                      "Kusoma na kuelewa maandishi",
                      "Kuandika hadithi",
                      "Kusoma vitabu",
                      "Kujifunza sarufi",
                    ],
                    0,
                  ),
                  finalAnswer:
                    "Ufahamu ni kusoma na kuelewa maandishi kwa makini.",
                  steps: [
                    ["Kusoma", "B1"],
                    ["Kuelewa", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-ufa-02",
                  difficulty: "foundation",
                  prompt: "Ni sehemu gani za barua rasmi?",
                  answer: text([
                    "Anwani, salamu, mwili, hitimisho na saini",
                    "Anwani na salamu tu",
                    "Mwili na hitimisho tu",
                    "Salamu na saini tu",
                  ]),
                  finalAnswer:
                    "Sehemu za barua rasmi ni anwani, salamu, mwili, hitimisho na saini.",
                  steps: [
                    ["Anwani", "B1"],
                    ["Salamu", "B1"],
                    ["Mwili", "B1"],
                    ["Hitimisho", "B1"],
                    ["Saini", "B1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-ufa-03",
                  difficulty: "standard",
                  prompt: "Eleza mpangilio wa insha ya KCSE.",
                  answer: text([
                    "Utangulizi, mwili na hitimisho",
                    "Mwili, utangulizi na hitimisho",
                    "Hitimisho, mwili na utangulizi",
                    "Utangulizi, hitimisho na mwili",
                  ]),
                  finalAnswer:
                    "Mpangilio wa insha ni utangulizi, mwili na hitimisho.",
                  steps: [
                    ["Utangulizi", "M1"],
                    ["Mwili", "A1"],
                    ["Hitimisho", "A1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-ufa-04",
                  difficulty: "standard",
                  prompt:
                    "Ni tofauti gani kati ya barua rasmi na barua ya kirafiki?",
                  answer: text([
                    "Barua rasmi ni ya kikazi; kirafiki ni ya kirafiki",
                    "Barua rasmi ni ya heshima; kirafiki ni ya kirafiki",
                    "Barua rasmi ni ya kikazi; kirafiki ni ya kirafiki",
                  ]),
                  finalAnswer:
                    "Barua rasmi ni ya kikazi na heshima; barua ya kirafiki ni ya kirafiki.",
                  steps: [
                    ["Barua rasmi", "M1"],
                    ["Barua ya kirafiki", "A1"],
                  ],
                }),
                bq({
                  key: "kckis-f4-ufa-05",
                  difficulty: "advanced",
                  prompt:
                    "Chambua jinsi ufahamu unavyosaidia katika masomo ya KCSE.",
                  answer: text([
                    "Ufahamu husaidia kuelewa na kuchambua maandishi",
                    "Ufahamu husaidia kusoma vitabu",
                    "Ufahamu husaidia kuandika insha",
                  ]),
                  finalAnswer:
                    "Ufahamu husaidia kuelewa na kuchambua maandishi kwa undani.",
                  steps: [
                    ["Kuelewa", "M1"],
                    ["Kuchambua", "A1"],
                  ],
                }),
              ],
            }),
          ],
        },
      ],
    },
  ],
};

export { kcseKiswahiliForm4 };
export default kcseKiswahiliForm4;
