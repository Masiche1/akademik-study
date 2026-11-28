import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Islamic Religious Education — expansion.
 * Covers: Islamic history detail, contemporary issues,
 * ethics in depth, and comparative religion. */

const islamicHistory = makeConcept({
  slug: "islamic-history-detail",
  title: "Islamic history in detail",
  summary:
    "Study Islamic history — Rashidun, Umayyad, Abbasid, Ottoman and colonial periods.",
  lesson: {
    objectives: [
      "Describe the Rashidun caliphate",
      "Compare Umayyad and Abbasid golden ages",
      "Analyse Ottoman decline and colonialism",
    ],
    explanation: [
      "Rashidun caliphate (632-661): 'rightly guided' caliphs — Abu Bakr (first caliph — preserved unity, ridda wars, compiled Quran); Umar (expanded empire — Syria, Egypt, Persia, Iraq — organised administration, diwan system, calendar); Uthman (compiled standard Quran — Uthmanic codex; assassinated); Ali (fourth caliph — moved capital to Kufa; first fitna — civil war with Muawiya; assassinated 661). Expansion — within 30 years Islam reached Spain to Central Asia.",
      "Umayyad (661-750): capital Damascus — Muawiya first hereditary caliph; expansion — North Africa, Spain (711 — Tariq ibn Ziyad), Sindh (712), Transoxiana; governance — Arab aristocracy, mawali system (non-Arab Muslims second-class); culture — Arabic official language, coinage; decline — internal corruption, mawali resentment, Shia opposition (Karbala 680 — Husayn martyrdom); ended by Abbasid revolution 750. Abbasid (750-1258): capital Baghdad — 'golden age' — translation movement (Greek, Persian, Indian knowledge), House of Wisdom (Bayt al-Hikma), scholars — al-Khwarizmi (algebra, algorithms), Ibn Sina (medicine — Canon), al-Razi (medical encyclopedia), al-Biruni (astronomy, India studies); science advances — hospitals, universities (al-Qarawiyyin — world's oldest); decline — Mongol sack of Baghdad 1258 (Hulagu), Seljuk Turks control, fragmentation.",
      "Ottoman Empire (1299-1922): capital Istanbul (Constantinople conquered 1453 — Mehmed II); height — Suleiman the Magnificent (1520-1566 — law code, architecture — Sinan, expanded to Hungary, North Africa); decline — slow over centuries — corruption, military defeats (Vienna 1683), economic competition with Europe; Tanzimat reforms (1839-76 — modernisation, European-style law); Young Turks (1908 — constitutional revolution); collapse — WWI sided with Germany — lost; Treaty of Sevres 1920 (partitioned); Turkish War of Independence — Ataturk founded Republic 1923. Colonialism: European powers colonised Muslim lands — Britain (India, Egypt, Iraq, Palestine), France (North Africa, Levant), Netherlands (Indonesia), Italy (Libya), Russia (Central Asia); resistance — jihad movements, Mahdist Sudan 1881-98, Sanusiyya Libya, Aceh Indonesia; consequences — artificial borders (Sykes-Picot), secularisation, Zionism (Israel 1948 — Palestinian displacement), modernisation debates.",
    ],
    keyFacts: [
      {
        title: "Rashidun",
        statement: "632-661 — four rightly guided caliphs.",
      },
      { title: "Abbasid", statement: "750-1258 — golden age of science." },
      { title: "Ottoman", statement: "1299-1922 — ended after WWI." },
    ],
    workedExample: {
      problem: "What caused the Abbasid golden age's decline?",
      steps: [
        "Internal fragmentation and corruption.",
        "Mongol sack of Baghdad 1258 — devastating blow.",
      ],
      answer:
        "Decline from internal decay plus Mongol destruction of Baghdad in 1258.",
    },
    commonMistakes: [
      "Confusing Umayyad (Damascus) and Abbasid (Baghdad) capitals",
      "Thinking Islamic golden age ended suddenly — gradual decline",
    ],
    realLifeLink:
      "Al-Qarawiyyin University (Fez, Morocco) — founded 859 — world's oldest continuously operating university.",
  },
  principles: [
    {
      kind: "definition",
      title: "Caliphate",
      statement: "Political-religious leadership after Prophet's death.",
    },
    {
      kind: "principle",
      title: "Golden age",
      statement: "Period of scientific and cultural flourishing.",
    },
  ],
  questions: [
    q1(
      "kcir-f4-x1-01",
      "foundation",
      "The Rashidun caliphs ruled for approximately:",
      mcq(["100 years", "30 years", "200 years", "500 years"], 1),
      "30 years",
      ["632-661 — four caliphs.", "Match duration."],
    ),
    q1(
      "kcir-f4-x1-02",
      "foundation",
      "The Abbasid golden age was centred in:",
      mcq(["Damascus", "Baghdad", "Cordoba", "Cairo"], 1),
      "Baghdad",
      ["House of Wisdom, scholars flourished.", "Match city."],
    ),
    q1(
      "kcir-f4-x1-03",
      "standard",
      "Name two Abbasid-era scholars.",
      text([
        "Al-Khwarizmi — algebra",
        "Ibn Sina — medicine",
        "Al-Razi — medical encyclopedia",
        "Al-Biruni — astronomy",
        "Ibn Rushd — philosophy",
      ]),
      "Any two.",
      ["Scientific contributions defined era.", "List scholars."],
    ),
    q1(
      "kcir-f4-x1-04",
      "standard",
      "The Ottoman Empire ended in:",
      mcq(["1453", "1683", "1922", "1918"], 2),
      "1922",
      ["Turkish Republic founded 1923 by Ataturk.", "Match year."],
    ),
    q1(
      "kcir-f4-x1-05",
      "standard",
      "The Sykes-Picot agreement:",
      mcq(
        [
          "Ended WWI",
          "Divided Middle East between Britain and France",
          "Created Israel",
          "Ended Ottoman rule",
        ],
        1,
      ),
      "Divided Middle East between Britain and France",
      ["Artificial borders shaped modern Middle East.", "Match agreement."],
    ),
  ],
});

const contemporaryIssues = makeConcept({
  slug: "contemporary-issues-depth",
  title: "Contemporary issues in Islam",
  summary:
    "Analyse contemporary issues — extremism, women in Islam, halal economy, and Islamic finance.",
  lesson: {
    objectives: [
      "Discuss extremism and its causes",
      "Explain women's rights in Islamic perspective",
      "Describe Islamic finance principles",
    ],
    explanation: [
      "Extremism and terrorism: causes — political grievances (occupation, authoritarianism), economic deprivation, ideological manipulation, identity crisis, foreign intervention, social media radicalisation; groups — al-Qaeda, ISIS/ISIL, al-Shabaab, Boko Haram; Islamic response — majority condemn terrorism ('whoever kills a soul...' Quran 5:32); scholars' fatwas against extremism; deradicalisation programmes; community resilience; challenge — distinguishing political violence from Islam itself — 'Islam is religion of peace' mainstream view.",
      "Women in Islam: rights — education ('seek knowledge' hadith — for men and women), property ownership (independent wealth — mahr, inheritance shares), marriage consent, divorce rights (khula), testimony in court, work outside home (with conditions); hijab debate — modesty (haya') interpretation varies — some see as obligation, others cultural; historical — women scholars (Aisha — transmitted thousands of hadiths), political rulers (Razia Sultana — Delhi), warriors (Khadija — Prophet's first wife, businesswoman); contemporary debates — polygamy limits (max 4 with justice condition — Quran 4:3), inheritance (fixed shares but gender ratios debated — son 2:1 rationale: maintenance responsibility), gender roles in modern society; feminist Islamic scholarship — reinterpreting texts for gender equity.",
      "Islamic finance: principles — prohibition of riba (interest/usury — Quran 2:275-279), gharar (excessive uncertainty/speculation — gambling prohibited — maisir), maysir (gambling), investment only in halal (permissible) activities — no alcohol, pork, weapons; instruments — murabaha (cost-plus sale — bank buys asset, sells to customer at markup), ijara (leasing — bank owns asset, rents to customer), musharaka (profit-sharing partnership), mudaraba (profit-sharing investment — one provides capital, other expertise), sukuk (Islamic bonds — asset-backed); growth — global Islamic banking ~USD 3 trillion, expanding in Malaysia, Gulf, Africa ( Kenya's Islamic windows, Takaful insurance); challenges — standardisation, regulation, public perception (conservative vs modern interpretations).",
    ],
    keyFacts: [
      {
        title: "Extremism",
        statement: "Political/economic causes — mainstream Islam condemns.",
      },
      {
        title: "Women",
        statement:
          "Rights to education, property, work — interpretations vary.",
      },
      {
        title: "Islamic finance",
        statement: "No riba — profit-sharing, asset-backed.",
      },
    ],
    workedExample: {
      problem: "How does murabaha differ from conventional loan?",
      steps: [
        "Bank buys asset, sells to customer at cost+profit.",
        "Sale not loan — profit from markup not interest.",
      ],
      answer:
        "Murabaha is cost-plus sale — bank owns asset first, profit from markup, not interest.",
    },
    commonMistakes: [
      "Thinking Islam oppresses women — historical and textual evidence of rights",
      "Confusing Islamic finance with conventional — different principles",
    ],
    realLifeLink:
      "Kenya's Islamic banking windows (Family Bank, Gulf African Bank) — growing halal finance sector.",
  },
  principles: [
    {
      kind: "definition",
      title: "Riba",
      statement: "Interest/usury — prohibited in Islamic finance.",
    },
    {
      kind: "principle",
      title: "Mudaraba",
      statement: "Profit-sharing investment partnership.",
    },
  ],
  questions: [
    q1(
      "kcir-f4-x1-06",
      "foundation",
      "Riba in Islamic finance refers to:",
      mcq(
        ["Charity", "Interest/usury — prohibited", "Savings", "Loans for poor"],
        1,
      ),
      "Interest/usury — prohibited",
      ["Quran prohibits usury.", "Match term."],
    ),
    q1(
      "kcir-f4-x1-07",
      "foundation",
      "Murabaha is:",
      mcq(
        [
          "A loan with interest",
          "Cost-plus sale — bank buys and resells asset",
          "A gift",
          "A tax",
        ],
        1,
      ),
      "Cost-plus sale — bank buys and resells asset",
      ["Profit from markup not interest.", "Match instrument."],
    ),
    q1(
      "kcir-f4-x1-08",
      "standard",
      "Name two causes of extremism.",
      text([
        "Political grievances",
        "Economic deprivation",
        "Ideological manipulation",
        "Foreign intervention",
        "Identity crisis",
        "Social media radicalisation",
      ]),
      "Any two.",
      ["Multiple factors drive radicalisation.", "List causes."],
    ),
    q1(
      "kcir-f4-x1-09",
      "standard",
      "Women's rights in Islam include:",
      mcq(
        [
          "No education",
          "Education, property ownership, marriage consent, work",
          "No property rights",
          "No divorce rights",
        ],
        1,
      ),
      "Education, property ownership, marriage consent, work",
      ["Quran and hadith establish rights.", "Match rights."],
    ),
    q1(
      "kcir-f4-x1-10",
      "standard",
      "Sukuk are:",
      mcq(
        [
          "Islamic stocks",
          "Islamic bonds — asset-backed securities",
          "Crypto coins",
          "Savings accounts",
        ],
        1,
      ),
      "Islamic bonds — asset-backed securities",
      ["Sharia-compliant alternative to bonds.", "Match instrument."],
    ),
  ],
});

const comparativeReligion = makeConcept({
  slug: "comparative-religion",
  title: "Comparative religion",
  summary:
    "Compare Islam with other religions — Christianity, Judaism, Hinduism and indigenous beliefs.",
  lesson: {
    objectives: [
      "Compare Islam and Christianity core beliefs",
      "Compare Islam and Judaism shared heritage",
      "Analyse Islam's relations with other faiths",
    ],
    explanation: [
      "Islam and Christianity: shared — monotheism (one God), Abrahamic lineage (Abraham, Moses, Jesus — prophets in both), sacred texts (Bible/Quran — both revere Jesus as prophet), moral teachings (love, justice, charity); differences — Trinity vs strict monotheism (Quran 4:171 — 'not three'), Jesus' divinity (Islam: prophet not son of God — Quran 19:35), crucifixion (Islam: Jesus not crucified — raised to heaven), original sin (Islam: no inherited sin — each responsible for own deeds — Quran 6:164), salvation (Islam: faith + deeds; Christianity: grace through Christ — debates), afterlife (similar — heaven/hell but different criteria).",
      "Islam and Judaism: shared — Abraham (patriarch of both — Muslims call Ibrahim), Moses (prophet in both — Torah/Tawrat), strict monotheism, dietary laws (halal/kosher — similar restrictions), circumcision practice, prayer times (Islam 5 daily; Judaism 3 daily), Sabbath (Friday Jumu'ah vs Saturday Shabbat), holy cities (Jerusalem/Al-Quds sacred to both), prophets (Abraham, Moses, David, Solomon, Isaiah, John the Baptist — all in Quran); differences — Jesus (Islam: prophet; Judaism: not accepted as Messiah), final prophet (Muhammad vs Jewish expectation of Messiah), scriptures (Quran vs Torah — Quran final revelation), covenant (Israelite covenant vs universal ummah).",
      "Islam and other faiths: Hinduism — different monotheism concept (Brahman — impersonal ultimate reality), karma/reincarnation (Islam: linear life — no rebirth), cow sacred (Islam: halal consumption); Buddhism — no creator God (Islam: Allah creator), nirvana vs paradise, meditation practices vs salah; indigenous African religions — ancestor veneration, animism, traditional rituals — Islam's relationship: syncretism debates, cultural integration, tensions (e.g., Kenya's coastal Swahili culture — Islamic + African); relations — Quran 49:13 'O mankind, We created you from male and female... most honoured is most righteous' — religious pluralism; historical coexistence — Cordoba Spain (convivencia — Muslims, Jews, Christians), Ottoman millet system (religious communities autonomy); contemporary — interfaith dialogue (Amman Message 2004 — Muslim scholars condemning terrorism, affirming diversity).",
    ],
    keyFacts: [
      {
        title: "Abrahamic",
        statement: "Islam, Christianity, Judaism — shared lineage.",
      },
      {
        title: "Differences",
        statement: "Trinity, Jesus' role, original sin.",
      },
      { title: "Pluralism", statement: "Quran affirms religious diversity." },
    ],
    workedExample: {
      problem: "How do Islam and Judaism share heritage?",
      steps: [
        "Both Abrahamic — Abraham, Moses central.",
        "Shared monotheism, prophets, dietary laws.",
      ],
      answer:
        "Both trace to Abraham — shared prophets, monotheism, practices — diverge on final revelation.",
    },
    commonMistakes: [
      "Thinking Islam is entirely separate — shares Abrahamic roots",
      "Confusing Hindu concepts with Islamic — different frameworks",
    ],
    realLifeLink:
      "Swahili coast shows Islam-Africa synthesis — Lamu, Zanzibar blend cultures.",
  },
  principles: [
    {
      kind: "definition",
      title: "Abrahamic religions",
      statement: "Faiths tracing to Abraham — Islam, Christianity, Judaism.",
    },
    {
      kind: "principle",
      title: "Religious pluralism",
      statement: "Quran affirms diversity of peoples and faiths.",
    },
  ],
  questions: [
    q1(
      "kcir-f4-x1-11",
      "foundation",
      "Islam, Christianity and Judaism are called:",
      mcq(
        [
          "Eastern religions",
          "Abrahamic religions",
          "Indo-European",
          "African religions",
        ],
        1,
      ),
      "Abrahamic religions",
      ["Trace lineage to Abraham.", "Match term."],
    ),
    q1(
      "kcir-f4-x1-12",
      "foundation",
      "In Islam, Jesus is considered:",
      mcq(["Son of God", "A prophet", "The Messiah", "Not mentioned"], 1),
      "A prophet",
      [
        "Born of virgin Mary, performed miracles — but not divine.",
        "Match status.",
      ],
    ),
    q1(
      "kcir-f4-x1-13",
      "standard",
      "Name two similarities between Islam and Christianity.",
      text([
        "Monotheism",
        "Abrahamic lineage",
        "Jesus as prophet/central figure",
        "Moral teachings — love, justice",
        "Sacred texts",
        "Charity practices",
      ]),
      "Any two.",
      ["Shared Abrahamic heritage.", "List similarities."],
    ),
    q1(
      "kcir-f4-x1-14",
      "standard",
      "Islam differs from Christianity on:",
      mcq(
        ["Monotheism", "Trinity and Jesus' divinity", "Prayer", "Charity"],
        1,
      ),
      "Trinity and Jesus' divinity",
      ["Islam strictly monotheistic — no Trinity.", "Match difference."],
    ),
    q1(
      "kcir-f4-x1-15",
      "standard",
      "The Amman Message (2004) was:",
      mcq(
        [
          "A war declaration",
          "Muslim scholars condemning terrorism and affirming religious diversity",
          "A trade agreement",
          "A Quranic verse",
        ],
        1,
      ),
      "Muslim scholars condemning terrorism and affirming religious diversity",
      ["Interfaith dialogue initiative.", "Match event."],
    ),
  ],
});

export const kcseIreF4Extra: StrandSeed[] = [
  {
    slug: "extra-ire-f4",
    title: "Extra IRE F4",
    subStrands: [
      {
        slug: "islamic-history",
        title: "Islamic history",
        description: "Caliphates, golden age, Ottoman, colonialism.",
        concepts: [islamicHistory],
      },
      {
        slug: "contemporary-issues",
        title: "Contemporary issues",
        description: "Extremism, women, Islamic finance.",
        concepts: [contemporaryIssues],
      },
      {
        slug: "comparative-religion",
        title: "Comparative religion",
        description: "Islam vs Christianity, Judaism, other faiths.",
        concepts: [comparativeReligion],
      },
    ],
  },
];
