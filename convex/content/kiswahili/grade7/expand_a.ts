import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 7 — expansion strand.
 * Covers NEW topics not in the existing four strands
 * (kusikiliza, kusoma, sarufi, kuandika): hotuba na
 * muundo wake, aina za hotuba, kanuni za kushiriki
 * mjadala, na lugha ya mjadala.
 * Question keys are prefixed "k7a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const muundoHotubaJedwali = table(
  ["Sehemu", "Kazi", "Mfano"],
  [
    [
      "Utangulizi",
      "Kusisimua hadhira na kutangaza mada",
      "Habari za asubuhi sote",
    ],
    ["Mwili", "Hoja, mifano na ushahidi", "Madhara ya ukosefu wa mitaa"],
    [
      "Hitimisho",
      "Muhtasari, shukrani na ombi la ushiriki",
      "Nakushukuru kwa usikilizaji",
    ],
  ],
  "Muundo wa hotuba",
);

const hatuaHotuba = flow(
  "Kutayarisha na kuwasilisha hotuba",
  [
    ["Chagua mada", "Weka mada inayovutia na unaeleweka.", "check"],
    [
      "Andika muhtasari",
      "Tengeneza orodha ya hoja za utangulizi, mwili na hitimisho.",
      "search",
    ],
    ["Fanya mazoezi", "Sema jukwaani na urekebishe toni na mwili.", "people"],
    [
      "Wasilisha hotuba",
      "Angalia hadhira, tumia sauti na mwili kwa ushiriki.",
      "check",
    ],
  ],
  { caption: "Hatua za kutayarisha hotuba." },
);

const ainaHotubaJedwali = table(
  ["Aina", "Mara", "Mfano"],
  [
    [
      "Za sherehe",
      "Sherehe za shule, karamu, sherehe za kitaifa",
      "Hotuba ya afisa mkuu siku ya kitaifa",
    ],
    [
      "Za hadhara",
      "Mkutano mkuu, mbio za uchaguzi, kongamano",
      "Hotuba ya mgombea wa uchaguzi",
    ],
    [
      "Za kazini",
      "Mkutano wa wakala, mkutano wa uudhabi",
      "Hotuba ya mkurugenzi katika mkutano",
    ],
    [
      "Za kanisa na ibada",
      "Ibada, mahafali, masomo ya biblia",
      "Hotuba ya kasisi Jumapili",
    ],
  ],
  "Aina za hotuba",
);

const mjadalaJedwali = table(
  ["Tamko", "Kazi", "Mfano"],
  [
    ["Hoja", "Kueleza wazo kuu", "Ninadhani"],
    ["Pingamizi", "Kukuza hoja kwa ushahidi", "Lakini…"],
    ["Shoi / ushahidi", "Kutoa ushahidi", "Kwa mfano…"],
    ["Makubaliano", "Kubaliana au kukubaliana", "Tunakubaliana kwamba…"],
    ["Kusitisha", "Kuongoza mjadala", "Nimechukua muda…"],
  ],
  "Lugha ya mjadala",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Hotuba                                               */
/* ------------------------------------------------------------------ */

const muundoHotuba = makeConcept({
  slug: "muundo-wa-hotuba",
  title: "Muundo wa hotuba",
  summary:
    "Hotuba ni maandishi au maneno yanayowasilishwa hadhira kwa mpangilio. Ina utangulizi, mwili na hitimisho.",
  lesson: {
    objectives: [
      "Kueleza hotuba ni nini",
      "Kutaja sehemu tatu za hotuba",
      "Kueleza kazi ya kila sehemu",
      "Kutoa mifano ya vifungu vya hotuba",
    ],
    explanation: [
      "Hotuba ni hotuba unayotoa kwa hadhira kwa lengo la kusisitiza wazo fulani. Huwa na hadhira inayokusikiliza, msanidi hotuba, na mada. Hotuba hutumika shuleni, kwenye sherehe, kwenye mikutano na kwenye matangazo ya hadhara.",
      "Muundo wa hotuba una sehemu tatu. Kwanza ni utangulizi: huanza kwa salamu, kujitambulisha na kusisitiza hadhira kwa swali, hadithi fupi au mzaha. Hatua hii inawavutia hadhira.",
      "Mwili ni sehemu kuu ya hotuba. Hapa msanidi hotuba hutoa hoja zake kwa mpangilio: hoja moja baada ya nyingine, ikifuatiwa na mifano, takwimu au ushahidi. Mwili unatakiwa kuwa na hoja zinazoiunga mkono.",
      "Hitimisho hutayarisha hitimisho: msanidi hotuba hurudia hoja kuu kwa ufupi, hutuma shukrani kwa usikilizaji na kuomba hadhira ijibu kwa tendo fulani. Mchoro wa mtiririko unaonyesha hatua za kutayarisha na kuwasilisha hotuba.",
    ],
    keyFacts: [
      {
        title: "Hotuba",
        statement: "Maneno yanayowasilishwa kwa hadhira kwa lengo maalum.",
      },
      {
        title: "Utangulizi",
        statement: "Kusisimua hadhira: salamu, kujiingiza, swali au hadithi.",
      },
      { title: "Mwili", statement: "Hoja, mifano na ushahidi kwa mpangilio." },
      {
        title: "Hitimisho",
        statement: "Muhtasari, shukrani na ombi la ushiriki.",
      },
    ],
    workedExample: {
      problem:
        "Tambua sehemu za hotuba: 'Habari za asubuhi kila mtu. Leo nataka kuzungumza kuhusu ugonjwa wa malta.'",
      diagram: muundoHotubaJedwali,
      steps: [
        "'Habari za asubuhi kila mtu' ni salamu ya hadhira — sehemu ya utangulizi.",
        "'Leo nataka kuzungumza kuhusu ugonjwa wa malta' hutangaza mada — bado ni utangulizi.",
        "Hitimisho la hotuba hutajwa baadaye, baada ya mwili wa hoja.",
      ],
      answer: "Sentensi hiyo ni sehemu ya utangulizi wa hotuba.",
    },
    commonMistakes: [
      "Kuandika mwili wa hotuba kabla ya utangulizi",
      "Kusahau hitimisho na kuishia kwa hoja tu",
      "Kutumia maneno magumu ambayo hadhira haiwaelewi",
      "Kusomea hotuba yote bila kutazama hadhira",
    ],
    realLifeLink:
      "Unahudhuria hotuba shuleni, kwenye sherehe za kitaifa au kwenye mikutano ya hadhara — ujuzi wa muundo unakuwezesha kusikiliza na kuelewa.",
    diagrams: [muundoHotubaJedwali, hatuaHotuba],
  },
  principles: [
    {
      kind: "definition",
      title: "Hotuba",
      statement:
        "Hotuba ni maneno yanayowasilishwa kwa hadhira kwa lengo maalum.",
    },
    {
      kind: "convention",
      title: "Sehemu za hotuba",
      statement: "Hotuba ina utangulizi, mwili na hitimisho kwa mpangilio huo.",
    },
    {
      kind: "convention",
      title: "Utangulizi",
      statement:
        "Utangulizi huanza kwa salamu na kusisitiza hadhira kwa swali, hadithi au mzaha.",
    },
    {
      kind: "convention",
      title: "Hitimisho",
      statement:
        "Hitimisho hurudia hoja kuu, hutoa shukrani na kuomba ushiriki.",
    },
  ],
  questions: [
    q1(
      "k7a-muundo-01",
      "foundation",
      "Hotuba ni nini?",
      mcq(
        [
          "Maandishi ya barua",
          "Maneno yanayowasilishwa kwa hadhira kwa lengo maalum",
          "Shairi la kuimbwa",
          "Kitabu cha hadithi",
        ],
        1,
      ),
      "Maneno yanayowasilishwa kwa hadhira kwa lengo maalum",
      ["Hotuba ni maneno yanayowasilishwa kwa hadhira kwa lengo maalum."],
      passage(
        "prose",
        [
          "Utangulizi: Habari kwa wote. Asante kwa kuja.",
          "Mwili: Nini ni chanzo cha usafi mdogo shuleni?",
          "Hoja 1: Taka isiyochukuliwa. Hoja 2: Wanafunzi wasiojitahidi.",
          "Hitimisho: Tuweke shule safi. Asante.",
        ],
        { title: "Mfano wa muundo wa hotuba" },
      ),
    ),
    q1(
      "k7a-muundo-02",
      "foundation",
      "Sehemu ngapi kuu hotuba huwa nayo?",
      mcq(["Mbili", "Nne", "Tatu", "Sita"], 2),
      "Tatu",
      ["Hotuba ina utangulizi, mwili na hitimisho."],
    ),
    q1(
      "k7a-muundo-03",
      "foundation",
      "Utangulizi wa hotuba hufanya nini?",
      mcq(
        [
          "Kutoa hitimisho",
          "Kusisimua hadhira na kutangaza mada",
          "Kutoa ushahidi",
          "Kutoa shukrani",
        ],
        1,
      ),
      "Kusisimua hadhira na kutangaza mada",
      ["Utangulizi huanza kwa salamu na kusisitiza hadhira."],
    ),
    q1(
      "k7a-muundo-04",
      "foundation",
      "Mwili wa hotuba huwekwa wapi?",
      mcq(["Mwanzoni", "Mwishoni", "Katikati", "Juu kabisa"], 2),
      "Katikati",
      ["Mwili ni sehemu kuu ya hotuba, baada ya utangulizi."],
    ),
    q1(
      "k7a-muundo-05",
      "foundation",
      "Kazi ya mwili wa hotuba ni nini?",
      mcq(
        [
          "Kutoa salamu",
          "Kutoa hoja, mifano na ushahidi",
          "Kutoa shukrani",
          "Kutoa anwani",
        ],
        1,
      ),
      "Kutoa hoja, mifano na ushahidi",
      ["Mwili hutoa hoja kwa mpangilio."],
      muundoHotubaJedwali,
    ),
    q1(
      "k7a-muundo-06",
      "foundation",
      "Hitimisho la hotuba huwa na nini?",
      mcq(
        [
          "Salamu za mwanzo",
          "Muhtasari, shukrani na ombi la ushiriki",
          "Mifano mipya",
          "Hoja mpya",
        ],
        1,
      ),
      "Muhtasari, shukrani na ombi la ushiriki",
      ["Hitimisho hurudia hoja, hutoa shukrani na kuomba ushiriki."],
    ),
    q1(
      "k7a-muundo-07",
      "foundation",
      "Maneno 'Habari za asubuhi sote' ni sehemu gani ya hotuba?",
      mcq(["Hitimisho", "Mwili", "Utangulizi", "Hitimisho tu"], 2),
      "Utangulizi",
      ["Salamu ya hadhira ni sehemu ya utangulizi."],
    ),
    q1(
      "k7a-muundo-08",
      "foundation",
      "Mtengo wa hadhira unajulikana kwa jina gani?",
      mcq(["Wasikilizaji", "Hadhira", "Msanidi", "Mhusika"], 1),
      "Hadhira",
      ["Hadhira ni watu wanaosikiliza hotuba."],
    ),
    q1(
      "k7a-muundo-09",
      "foundation",
      "Mtu anayewasilisha hotuba huitwa nani?",
      mcq(["Msikilizaji", "Mtafiti", "Msanidi hotuba", "Mwandishi barua"], 2),
      "Msanidi hotuba",
      ["Msanidi hotuba ni mtu anayetoa hotuba."],
    ),
    q1(
      "k7a-muundo-10",
      "foundation",
      "Hoja ya kwanza ya mwili wa hotuba inapaswa kuwa ipi?",
      mcq(
        [
          "Hoja yenye ushahidi",
          "Hoja kuu ya mada",
          "Hoja ya mwisho",
          "Hoja ya shukrani",
        ],
        1,
      ),
      "Hoja kuu ya mada",
      ["Mwili huanza na hoja kuu na kuendelea na hoja zinazoiunga mkono."],
    ),
    q1(
      "k7a-muundo-11",
      "standard",
      "Tazama kifungu. Sehemu gani ya hotuba imetajwa?",
      mcq(
        [
          "Hotuba kamili",
          "Utangulizi wa hotuba tu",
          "Hitimisho la hotuba",
          "Mwili wa hotuba",
        ],
        0,
      ),
      "Hotuba kamili",
      ["Kifungu kina utangulizi na mada — ni sehemu ya hotuba."],
      passage(
        "prose",
        [
          "Jumamosi ijayo tutafanya sherehe ya kalamu. Tunakaribia mwisho wa muhula.",
        ],
        { title: "Tangazo la sherehe" },
      ),
    ),
    q1(
      "k7a-muundo-12",
      "standard",
      "Ni sentensi ipi si sehemu ya mwili wa hotuba?",
      mcq(
        [
          "Hoja ya kwanza ni…",
          "Kwa mfano, takwimu zinaonyesha…",
          "Habari za asubuhi sote",
          "Ushahidi wetu ni…",
        ],
        2,
      ),
      "Habari za asubuhi sote",
      ["Salamu ni sehemu ya utangulizi, si mwili."],
    ),
    q1(
      "k7a-muundo-13",
      "standard",
      "Msaidizi wa hotuba hutumia nini kuboresha mwili?",
      mcq(
        [
          "Maneno magumu sana",
          "Mifano na ushahidi",
          "Maneno mafupi tu",
          "Kelele",
        ],
        1,
      ),
      "Mifano na ushahidi",
      ["Mwili hutumia mifano na ushahidi kuunga mkono hoja."],
    ),
    q1(
      "k7a-muundo-14",
      "standard",
      "Msanidi hotuba anamalizia kwa nini?",
      mcq(
        ["Hoja mpya", "Salamu", "Shukrani na ombi la ushiriki", "Mada mpya"],
        2,
      ),
      "Shukrani na ombi la ushiriki",
      ["Hitimisho hutoa shukrani na kuomba hadhira kuchukua hatua."],
    ),
    q1(
      "k7a-muundo-15",
      "standard",
      "Andika sehemu ya hotuba inayosalia: '______ na _____.'",
      text([
        "utangulizi na mwili",
        "mwili na hitimisho",
        "mwili na utangulizi",
      ]),
      "utangulizi na mwili",
      ["Sehemu kuu za hotuba ni utangulizi, mwili na hitimisho."],
    ),
    q1(
      "k7a-muundo-16",
      "standard",
      "Ni sentensi ipi ni utangulizi sahihi wa hotuba?",
      mcq(
        [
          "Hoja ya kwanza ni…",
          "Shukrani kwa usikilizaji",
          "Habari, leo nataka kuzungumza kuhusu usafi",
          "Hitimisho: Tuweke shule safi",
        ],
        2,
      ),
      "Habari, leo nataka kuzungumza kuhusu usafi",
      ["Utangulizi huanza kwa salamu na kutangaza mada."],
    ),
    q1(
      "k7a-muundo-17",
      "standard",
      "Kwa nini hotuba inahitaji hadhira?",
      mcq(
        [
          "Kwa sababu hotuba ni barua",
          "Kwa sababu hotuba inalenga kusikilizwa",
          "Kwa sababu hotuba ni shairi",
          "Kwa sababu hotuba ni kitabu",
        ],
        1,
      ),
      "Kwa sababu hotuba inalenga kusikilizwa",
      ["Hotuba ni mawasiliano ya mdomo yanayolenga hadhira."],
    ),
    q1(
      "k7a-muundo-18",
      "standard",
      "Tazama jedwali. Sehemu gani hutoa 'Habari za asubuhi'?",
      mcq(["Hitimisho", "Utangulizi", "Mwili", "Shukrani"], 1),
      "Utangulizi",
      ["Utangulizi huanza kwa salamu."],
      muundoHotubaJedwali,
    ),
    q1(
      "k7a-muundo-19",
      "standard",
      "Hotuba ya sherehe ya shule inapaswa kuwa na nini zaidi ya maneno?",
      mcq(
        [
          "Kituo cha muziki",
          "Maandalizi na utendaji",
          "Kapu za sherehe",
          "Nguo za sherehe",
        ],
        1,
      ),
      "Maandalizi na utendaji",
      ["Hotuba inahitaji sauti, mwili na mawakazi sawia."],
    ),
    q1(
      "k7a-muundo-20",
      "advanced",
      "Tume hotuba: 'Leo tutasherehekea ushindi wa timu yetu.' Ni sehemu gani?",
      mcq(
        [
          "Mwili wa hotuba",
          "Hitimisho la hotuba",
          "Utangulizi wa hotuba",
          "Hoja ya kimabavu",
        ],
        2,
      ),
      "Utangulizi wa hotuba",
      ["'Leo tutasherehekea…' ni utangulizi unaotangaza mada."],
      passage("prose", ["Habari kwa wote, tunakaribia mwisho wa muhula."], {
        title: "Siku ya hitimisho",
      }),
    ),
    q1(
      "k7a-muundo-21",
      "advanced",
      "Kwa nini hitimisho la hotuba hutoa shukrani kwa hadhira?",
      mcq(
        [
          "Kwa sababu shukrani ni kanuni ya hotuba",
          "Kwa sababu hotuba inahitaji kamusi",
          "Kwa sababu hadhira walilipa",
          "Kwa sababu hotuba ni kitabu",
        ],
        0,
      ),
      "Kwa sababu shukrani ni kanuni ya hotuba",
      ["Hitimisho la hotuba hupendelea shukrani kwa usikilizaji."],
    ),
    q1(
      "k7a-muundo-22",
      "advanced",
      "Ni sentensi ipi ni hitimisho sahihi la hotuba?",
      mcq(
        [
          "Habari za asubuhi",
          "Nataka kuzungumza kuhusu usafi",
          "Nakushukuru kwa usikilizaji. Tuweke shule safi",
          "Hoja ya kwanza ni…",
        ],
        2,
      ),
      "Nakushukuru kwa usikilizaji. Tuweke shule safi",
      ["Hitimisho hutoa shukrani na ombi la ushiriki."],
    ),
    q1(
      "k7a-muundo-23",
      "advanced",
      "Nini tofauti kati ya utangulizi na mwili wa hotuba?",
      mcq(
        [
          "Utangulizi hutoa hoja; mwili hutoa salamu",
          "Utangulizi hutoa salamu; mwili hutoa hoja na ushahidi",
          "Zote mbili hutoa shukrani",
          "Zote mbili hutoa hitimisho",
        ],
        1,
      ),
      "Utangulizi hutoa salamu; mwili hutoa hoja na ushahidi",
      ["Utangulizi huanza hotuba; mwili hutoa hoja."],
    ),
    q1(
      "k7a-muundo-24",
      "advanced",
      "Hotuba iliyotayarishwa vizuri inapaswa kuwa na nini zaidi ya maneno?",
      mcq(
        [
          "Maneno marefu tu",
          "Mada ya sherehe",
          "Imani ya hadhira na mawasiliano",
          "Kama ya barua",
        ],
        2,
      ),
      "Imani ya hadhira na mawasiliano",
      ["Hotuba ni mawasiliano na hadhira, si maandishi tu."],
    ),
    q1(
      "k7a-muundo-25",
      "advanced",
      "Ni sentensi ipi inafaa kuwa mwili wa hotuba kuhusu usafi?",
      mcq(
        [
          "Habari za asubuhi sote",
          "Sasa nataka kuzungumza kuhusu usafi",
          "Hoja 1: Taka isiyochukuliwa. Hoja 2: Wanafunzi wasiojitahidi.",
          "Nakushukuru kwa usikilizaji",
        ],
        2,
      ),
      "Hoja 1: Taka isiyochukuliwa. Hoja 2: Wanafunzi wasiojitahidi.",
      ["Mwili hutoa hoja kwa mpangilio."],
    ),
    q1(
      "k7a-muundo-26",
      "advanced",
      "Kwa nini hotuba hutoa hitimisho?",
      mcq(
        [
          "Kwa sababu hotuba ni barua",
          "Kwa sababu hitimisho hupunguza idadi ya maneno",
          "Kwa sababu hitimisho huunganisha hoja na matendo",
          "Kwa sababu hitimisho ni shairi",
        ],
        2,
      ),
      "Kwa sababu hitimisho huunganisha hoja na matendo",
      ["Hitimisho hurudia hoja na kuomba hadhira kuchukua hatua."],
    ),
    q1(
      "k7a-muundo-27",
      "advanced",
      "Andika sentensi sahihi ya hitimisho la hotuba.",
      text(["nakushukuru kwa usikilizaji", "shukrani kwa usikilizaji"]),
      "Nakushukuru kwa usikilizaji",
      ["Hitimisho la hotuba hutoa shukrani."],
      sentenceSim(["Nakushukuru", "kwa", "usikilizaji"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k7a-muundo-28",
      "foundation",
      "Hotuba hutumika wapi?",
      mcq(
        [
          "Shuleni na mikutano",
          "Ndani ya kitabu tu",
          "Kwenye barua",
          "Kwenye shairi",
        ],
        0,
      ),
      "Shuleni na mikutano",
      ["Hotuba hutumika shuleni, kwenye sherehe na mikutano."],
    ),
    q1(
      "k7a-muundo-29",
      "standard",
      "Ni sentensi ipi ni mwili wa hotuba?",
      mcq(
        [
          "Habari za asubuhi sote",
          "Nataka kuzungumza kuhusu usafi",
          "Hoja 1: Taka isiyochukuliwa",
          "Nakushukuru kwa usikilizaji",
        ],
        2,
      ),
      "Hoja 1: Taka isiyochukuliwa",
      ["Mwili hutoa hoja."],
    ),
    q1(
      "k7a-muundo-30",
      "advanced",
      "Kwa nini hotuba inahitaji utangulizi?",
      mcq(
        [
          "Kwa sababu utangulizi ni kanuni",
          "Kwa sababu utangulizi huvutia hadhira na kutangaza mada",
          "Kwa sababu utangulizi ni hitimisho",
          "Kwa sababu utangulizi ni mwili",
        ],
        1,
      ),
      "Kwa sababu utangulizi huvutia hadhira na kutangaza mada",
      ["Utangulizi huanza hotuba na kusisimua hadhira."],
    ),
    bq({
      key: "k7a-muundo-31",
      difficulty: "advanced",
      prompt: "Taja sehemu tatu za hotuba na kazi ya kila moja.",
      answer: text(["utangulizi mwili hitimisho"]),
      finalAnswer:
        "Utangulizi (kutangaza mada), mwili (hoja na ushahidi), hitimisho (muhtasari na shukrani).",
      steps: [
        [
          "Utangulizi: kusisimua hadhira na kutangaza mada.",
          "Sehemu ya kwanza ya hotuba.",
          "B1",
        ],
        [
          "Mwili: kutoa hoja, mifano na ushahidi.",
          "Sehemu kuu ya hotuba.",
          "B1",
        ],
        [
          "Hitimisho: muhtasari, shukrani na ombi la ushiriki.",
          "Sehemu ya mwisho ya hotuba.",
          "B1",
        ],
      ],
      notes: ["Sehemu zote tatu lazima zitajwe kwa mpangilio."],
      diagram: muundoHotubaJedwali,
    }),
  ],
});

const ainaHotuba = makeConcept({
  slug: "aina-za-hotuba",
  title: "Aina za hotuba na utendaji",
  summary:
    "Hotuba za aina tofauti hutumika kwenye matukio tofauti: sherehe, hadhara, kazini na ibada. Utendaji mzuri unahitaji sauti, mwili na mawakazi sawia.",
  lesson: {
    objectives: [
      "Kueleza aina kuu za hotuba",
      "Kutoa mifano ya matukio ya hotuba",
      "Kutaja sifa za hotuba bora",
      "Kueleza adaabu ya hadhira ya hotuba",
    ],
    explanation: [
      "Hotuba za sherehe hufanywa kwenye sherehe za shule, karamu, sherehe za kitaifa na sherehe za kikaano. Mfano ni hotuba ya afisa mkuu siku ya kitaifa. Hotuba za hadhara hufanywa kwenye mikutano mikubwa, kama mkutano wa uchaguzi au kongamano la umma.",
      "Hotuba za kazini hufanywa kwenye mikutano ya wakala, mikutano ya uudhabi na mikutano ya maths. Mfano ni hotuba ya mkurugenzi katika mkutano wa shule. Hotuba za kanisa na ibada hufanywa kwenye ibada, mahafali na masomo ya biblia.",
      "Utendaji wa hotuba unahitaji mawasiliano sawia: sauti, mwili, jicho na toni. Sauti inapaswa kuwa ya kutosha kusikika na hadhira; mwili unapaswa kuwa wa ushiriki; jicho inapaswa kuangalia hadhira; na toni inapaswa kubadilika kulingana na tukio.",
      "Adaabu ya hadhira ya hotuba ni kusikiliza kwa makini, kutorudi hadhira, kukata maneno na kusikiliza kwa heshima. Hadhira inapaswa kuepuka kelele, kulenga simu na kukatiza hotuba. Jedwali lifuatalo linaonyesha aina za hotuba.",
    ],
    keyFacts: [
      {
        title: "Aina za hotuba",
        statement: "Za sherehe, za hadhara, za kazini na za ibada.",
      },
      {
        title: "Utendaji",
        statement: "Sauti, mwili, jicho na toni kwa ushiriki.",
      },
      {
        title: "Adaabu ya hadhira",
        statement: "Kusikiliza, kutorudi hadhira, kukata maneno.",
      },
      {
        title: "Mawasiliano sawia",
        statement: "Hotuba bora inahitaji sauti na mwili sawia.",
      },
    ],
    workedExample: {
      problem:
        "Chagua aina sahihi: 'Hotuba ya mgombea wa uchaguzi katika mkutano wa hadhara.'",
      diagram: ainaHotubaJedwali,
      steps: [
        "Hotuba inafanywa kwenye hadhara — si sherehe au kazini.",
        "Mkutano wa uchaguzi ni matukio ya hadhara.",
        "Kwa hiyo hotuba ni za hadhara.",
      ],
      answer: "Hotuba za hadhara.",
    },
    commonMistakes: [
      "Kuchanganya hotuba za sherehe na za hadhara",
      "Kusahau udhibiti wa sauti na mwili",
      "Kutotumiza jicho — kuangalia mahali tu",
      "Kusikiliza hotuba bila makini",
    ],
    realLifeLink:
      "Unahudhuria hotuba za sherehe za shule, hotuba za kitaifa na hotuba za hadhara — ujuzi wa utendaji na adaabu unakuwezesha kushiriki kikamilifu.",
    diagrams: [
      ainaHotubaJedwali,
      img(
        LANG_IMG.debate,
        "Mjadala na hotuba",
        "Hotuba ni mawasiliano ya mdomo na hadhira.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Hotuba",
      statement:
        "Hotuba ni maneno yanayowasilishwa kwa hadhira kwa lengo maalum.",
    },
    {
      kind: "convention",
      title: "Utendaji",
      statement: "Hotuba bora inahitaji sauti, mwili, jicho na toni sawia.",
    },
    {
      kind: "convention",
      title: "Adaabu ya hadhira",
      statement:
        "Hadhira inapaswa kusikiliza, kutorudi hadhira na kukata maneno.",
    },
    {
      kind: "convention",
      title: "Aina",
      statement:
        "Hotuba za sherehe, hadhara, kazini na ibada zina mipango tofauti.",
    },
  ],
  questions: [
    q1(
      "k7a-aina-01",
      "foundation",
      "Hotuba ya sherehe hutumika wapi?",
      mcq(
        [
          "Mkutano wa uchaguzi",
          "Sherehe za shule na karamu",
          "Ibada ya kanisa",
          "Mkutano wa uudhabi",
        ],
        1,
      ),
      "Sherehe za shule na karamu",
      ["Hotuba za sherehe hufanywa kwenye sherehe."],
      ainaHotubaJedwali,
    ),
    q1(
      "k7a-aina-02",
      "foundation",
      "Hotuba ya hadhara hufanywa wapi?",
      mcq(
        [
          "Ndani ya chumba",
          "Mkutano mikubwa na kongamano",
          "Shule ndogo",
          "Nyumbani",
        ],
        1,
      ),
      "Mkutano mikubwa na kongamano",
      ["Hotuba za hadhara hufanywa kwenye mikutano mikubwa."],
    ),
    q1(
      "k7a-aina-03",
      "foundation",
      "Hotuba ya kazini ni hotuba ya aina gani?",
      mcq(["Za sherehe", "Za hadhara", "Za kazini", "Za ibada"], 2),
      "Za kazini",
      ["Hotuba za kazini hufanywa kwenye mikutano ya kazini."],
    ),
    q1(
      "k7a-aina-04",
      "foundation",
      "Utendaji mzuri wa hotuba unahitaji nini?",
      mcq(
        [
          "Maneno marefu",
          "Sauti, mwili na jicho sawia",
          "Kapu za sherehe",
          "Nguo za sherehe",
        ],
        1,
      ),
      "Sauti, mwili na jicho sawia",
      ["Hotuba bora inahitaji mawasiliano sawia."],
    ),
    q1(
      "k7a-aina-05",
      "foundation",
      "Adaabu ya hadhira ni nini?",
      mcq(
        [
          "Kusikiliza kwa makini na kukata maneno",
          "Kusikiliza na kulenga simu",
          "Kusikiliza na kukatiza",
          "Kusikiliza na kulia",
        ],
        0,
      ),
      "Kusikiliza kwa makini na kukata maneno",
      ["Hadhira inapaswa kusikiliza na kuepuka kelele."],
    ),
    q1(
      "k7a-aina-06",
      "foundation",
      "Mkutano wa uchaguzi ni matukio ya aina gani ya hotuba?",
      mcq(["Sherehe", "Ibada", "Hadhara", "Kazini"], 2),
      "Hadhara",
      ["Mkutano wa uchaguzi ni matukio ya hadhara."],
    ),
    q1(
      "k7a-aina-07",
      "foundation",
      "Hotuba ya kasisi Jumapili ni hotuba ya aina gani?",
      mcq(["Sherehe", "Hadhara", "Ibada", "Kazini"], 2),
      "Ibada",
      ["Hotuba za ibada hufanywa kwenye ibada."],
    ),
    q1(
      "k7a-aina-08",
      "foundation",
      "Sauti ya hotuba inapaswa kuwa ipi?",
      mcq(
        [
          "Ya chini",
          "Ya kutosha kusikika na hadhira",
          "Ya juu sana",
          "Ya kimya",
        ],
        1,
      ),
      "Ya kutosha kusikika na hadhira",
      ["Sauti inapaswa kuwa ya kutosha kusikika."],
    ),
    q1(
      "k7a-aina-09",
      "foundation",
      "Jicho la msanidi hotuba inapaswa kuangalia nini?",
      mcq(["Paa", "Hadhira", "Kiti", "Dirisha"], 1),
      "Hadhira",
      ["Jicho inapaswa kuangalia hadhira kwa ushiriki."],
    ),
    q1(
      "k7a-aina-10",
      "foundation",
      "Toni ya hotuba inapaswa kubadilika vipi?",
      mcq(
        [
          "Kwa kila sentensi",
          "Kwa mtiririko wa hotuba",
          "Kwa herufi",
          "Kwa sauti ya chini",
        ],
        1,
      ),
      "Kwa mtiririko wa hotuba",
      ["Toni inapaswa kubadilika kulingana na tukio."],
    ),
    q1(
      "k7a-aina-11",
      "standard",
      "Tazama kifungu. Aina gani ya hotuba imeonyeshwa?",
      mcq(
        [
          "Hotuba ya hadhara",
          "Hotuba ya sherehe",
          "Hotuba ya ibada",
          "Hotuba ya kazini",
        ],
        1,
      ),
      "Hotuba ya sherehe",
      ["Hotuba imetolewa kwenye sherehe."],
      passage(
        "prose",
        [
          "Sherehe ya siku ya kitaifa ilianza na hotuba ya afisa mkuu.",
          "Hadhira ilisikiliza kwa makini na kujibu kwa maboko.",
        ],
        { title: "Sherehe ya kitaifa" },
      ),
    ),
    q1(
      "k7a-aina-12",
      "standard",
      "Ni sentensi ipi ni hotuba ya hadhara?",
      mcq(
        [
          "Hotuba ya afisa mkuu siku ya kitaifa",
          "Hotuba ya mgombea wa uchaguzi",
          "Hotuba ya kasisi Jumapili",
          "Hotuba ya mkurugenzi katika mkutano",
        ],
        1,
      ),
      "Hotuba ya mgombea wa uchaguzi",
      ["Mkutano wa uchaguzi ni matukio ya hadhara."],
    ),
    q1(
      "k7a-aina-13",
      "standard",
      "Ni sifa ipi si ya hotuba bora?",
      mcq(
        [
          "Sauti ya kutosha",
          "Mwili wa ushiriki",
          "Jicho la hadhira",
          "Maneno magumu kupita kiasi",
        ],
        3,
      ),
      "Maneno magumu kupita kiasi",
      ["Maneno magumu hufanya hadhira kushindwa kuelewa."],
    ),
    q1(
      "k7a-aina-14",
      "standard",
      "Kwa nini hadhira inapaswa kutorudi hadhira wakati wa hotuba?",
      mcq(
        [
          "Kwa sababu hotuba ni shairi",
          "Kwa sababu hotuba ni barua",
          "Kwa sababu hotuba ni mawasiliano ya mdomo",
          "Kwa sababu hotuba ni kitabu",
        ],
        2,
      ),
      "Kwa sababu hotuba ni mawasiliano ya mdomo",
      ["Hotuba ni mawasiliano na hadhira — makini na kutorudi."],
    ),
    q1(
      "k7a-aina-15",
      "standard",
      "Ni sentensi ipi ni adaabu ya hadhira?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kulenga simu",
          "Kukatiza hotuba",
          "Kulia kwa sauti",
        ],
        0,
      ),
      "Kusikiliza kwa makini",
      ["Kusikiliza kwa makini ni adaabu ya hadhira."],
    ),
    q1(
      "k7a-aina-16",
      "standard",
      "Mkutano wa uudhabi ni matukio ya aina gani ya hotuba?",
      mcq(["Sherehe", "Hadhara", "Kazini", "Ibada"], 2),
      "Kazini",
      ["Mikutano ya kazini ni hotuba za kazini."],
    ),
    q1(
      "k7a-aina-17",
      "standard",
      "Ni kipengele kipi si sehemu ya utendaji wa hotuba?",
      mcq(["Sauti", "Mwili", "Jicho", "Kapu"], 3),
      "Kapu",
      ["Utendaji unahitaji sauti, mwili na jicho, si kapu."],
    ),
    q1(
      "k7a-aina-18",
      "standard",
      "Hotuba ya kasisi Jumapili hutumikia wapi?",
      mcq(
        [
          "Mkutano wa uchaguzi",
          "Ibada ya kanisa",
          "Sherehe ya shule",
          "Mkutano wa uudhabi",
        ],
        1,
      ),
      "Ibada ya kanisa",
      ["Hotuba za ibada hufanywa kwenye ibada."],
    ),
    q1(
      "k7a-aina-19",
      "standard",
      "Na nini hotuba ya hadhara tofauti na ya sherehe?",
      mcq(
        [
          "Hadhara inahitaji sauti; sherehe haidai",
          "Hadhara ni kwa kitaifa; sherehe ni ya kibinafsi",
          "Hadhara ni kwenye mikutano mikubwa; sherehe ni kwenye sherehe",
          "Hadhara ni ya fasihi; sherehe ni ya burudani",
        ],
        2,
      ),
      "Hadhara ni kwenye mikutano mikubwa; sherehe ni kwenye sherehe",
      ["Aina za hotuba hutegemea matukio."],
    ),
    q1(
      "k7a-aina-20",
      "advanced",
      "Ni sentensi ipi inafaa kuwa utangulizi wa hotuba ya sherehe?",
      mcq(
        [
          "Habari, leo ni siku ya kitaifa",
          "Nakushukuru kwa usikilizaji",
          "Hoja ya kwanza ni…",
          "Hitimisho: Tuweke shule safi",
        ],
        0,
      ),
      "Habari, leo ni siku ya kitaifa",
      ["Utangulizi huanza kwa salamu na kutangaza tukio."],
    ),
    q1(
      "k7a-aina-21",
      "advanced",
      "Kwa nini hotuba ya hadhara inahitaji sauti ya kutosha?",
      mcq(
        [
          "Kwa sababu hadhira ni kubwa",
          "Kwa sababu hotuba ni barua",
          "Kwa sababu hotuba ni shairi",
          "Kwa sababu hotuba ni kitabu",
        ],
        0,
      ),
      "Kwa sababu hadhira ni kubwa",
      ["Sauti inapaswa kusikika na hadhira kubwa."],
    ),
    q1(
      "k7a-aina-22",
      "standard",
      "Ni sentensi ipi si adaabu ya hadhira?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kukatiza hotuba",
          "Kutorudi hadhira",
          "Kukata maneno",
        ],
        1,
      ),
      "Kukatiza hotuba",
      ["Kukatiza hotuba si adaabu."],
    ),
    q1(
      "k7a-aina-23",
      "standard",
      "Kwa nini msanidi hotuba anatumia mwili?",
      mcq(
        [
          "Kwa sababu mwili ni sehemu ya mawasiliano",
          "Kwa sababu mwili ni kitabu",
          "Kwa sababu mwili ni shairi",
          "Kwa sababu mwili ni barua",
        ],
        0,
      ),
      "Kwa sababu mwili ni sehemu ya mawasiliano",
      ["Mwili ni sehemu ya mawasiliano ya mdomo."],
    ),
    q1(
      "k7a-aina-24",
      "standard",
      "Ni sentensi ipi ni hotuba ya ibada?",
      mcq(
        [
          "Hotuba ya afisa mkuu siku ya kitaifa",
          "Hotuba ya mgombea wa uchaguzi",
          "Hotuba ya kasisi Jumapili",
          "Hotuba ya mkurugenzi katika mkutano",
        ],
        2,
      ),
      "Hotuba ya kasisi Jumapili",
      ["Hotuba ya ibada hufanywa kwenye ibada."],
    ),
    q1(
      "k7a-aina-25",
      "standard",
      "Kwa nini hotuba ya hadhara inahitaji mawakazi sawia?",
      mcq(
        [
          "Kwa sababu hadhira ni kubwa",
          "Kwa sababu hotuba ni barua",
          "Kwa sababu hotuba ni shairi",
          "Kwa sababu hotuba ni kitabu",
        ],
        0,
      ),
      "Kwa sababu hadhira ni kubwa",
      ["Mawakazi sawia husaidia hadhira kubwa kusikiliza."],
    ),
    q1(
      "k7a-aina-26",
      "standard",
      "Ni sentensi ipi ni hotuba ya kazini?",
      mcq(
        [
          "Hotuba ya afisa mkuu siku ya kitaifa",
          "Hotuba ya mgombea wa uchaguzi",
          "Hotuba ya kasisi Jumapili",
          "Hotuba ya mkurugenzi katika mkutano",
        ],
        3,
      ),
      "Hotuba ya mkurugenzi katika mkutano",
      ["Hotuba za kazini hufanywa kwenye mikutano ya kazini."],
    ),
    q1(
      "k7a-aina-27",
      "advanced",
      "Andika sentensi sahihi ya adaabu ya hadhira.",
      text(["kusikiliza kwa makini", "kutorudi hadhira"]),
      "Kusikiliza kwa makini",
      ["Adaabu ya hadhira ni kusikiliza kwa makini."],
      sentenceSim(["Kusikiliza", "kwa", "makini"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k7a-aina-28",
      "foundation",
      "Hotuba ya sherehe ya shule ni ya aina gani?",
      mcq(["Hadhara", "Sherehe", "Ibada", "Kazini"], 1),
      "Sherehe",
      ["Hotuba za sherehe hufanywa kwenye sherehe."],
    ),
    q1(
      "k7a-aina-29",
      "standard",
      "Ni kipengele kipi si sehemu ya utendaji wa hotuba?",
      mcq(["Sauti", "Mwili", "Jicho", "Nguo"], 3),
      "Nguo",
      ["Utendaji unahitaji sauti, mwili na jicho, si nguo."],
    ),
    q1(
      "k7a-aina-30",
      "advanced",
      "Kwa nini hotuba ya hadhara inahitaji toni ya ubadiliko?",
      mcq(
        [
          "Kwa sababu hadhira ni kubwa",
          "Kwa sababu hotuba ni barua",
          "Kwa sababu hotuba ni shairi",
          "Kwa sababu hotuba ni kitabu",
        ],
        0,
      ),
      "Kwa sababu hadhira ni kubwa",
      ["Toni inapaswa kubadilika kulingana na tukio."],
    ),
    bq({
      key: "k7a-aina-31",
      difficulty: "advanced",
      prompt: "Taja aina mbili za hotuba na utoe mfano wa kila moja.",
      answer: text(["sherehe hadhara kazini ibada"]),
      finalAnswer:
        "Mfano: Hotuba ya sherehe (sherehe ya shule) na hotuba ya hadhara (mkutano wa uchaguzi).",
      steps: [
        [
          "Hotuba ya sherehe: sherehe za shule, karamu.",
          "Mara ya sherehe.",
          "B1",
        ],
        ["Hotuba ya hadhara: mkutano mikubwa.", "Mara ya hadhara.", "B1"],
      ],
      notes: ["Zoezi lolote la aina mbili na mifano sahihi."],
      diagram: ainaHotubaJedwali,
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Mjadala                                              */
/* ------------------------------------------------------------------ */

const kanuniMjadala = makeConcept({
  slug: "kanuni-za-mjadala",
  title: "Kanuni za kushiriki mjadala",
  summary:
    "Mjadala ni mazungumzo ya hoja kwa mpinzani na hadhira. Kushiriki kunahitaji kusikiliza, heshima, hoja kwa mantiki na kukubali tofauti.",
  lesson: {
    objectives: [
      "Kueleza mjadala ni nini",
      "Kutoa kanuni za kushiriki mjadala",
      "Kueleza tofauti kati ya mpinzani na msadikishi",
      "Kutoa mifano ya kanuni za mjadala",
    ],
    explanation: [
      "Mjadala ni mazungumzo ya hoja kwa mpinzani na hadhira. Mjadala huwa na mada, mpinzani, msadikishi na hadhira inayosikiliza. Mjadala hutumika shuleni, kwenye mikutano na kwenye majumba ya bunge.",
      "Kanuni za kushiriki mjadala ni kusikiliza kwa makini, kuheshimu mpinzani, kutoa hoja kwa mantiki, kukubali tofauti na kushiriki kwa usawa. Msadikishi anatakiwa kutoa ushahidi na hoja, si kelele.",
      "Mpinzani ni mtu anayepinga hoja; msadikishi ni mtu anayounga mkono. Kwa hiyo msadikishi anatakiwa kutoa ushahidi na hoja, si kelele. Hadhira inapaswa kusikiliza kwa makini na kujifunza kutoka kwa hoja zote.",
      "Mjadala mzuri unahitaji mipangilio: muda wa kuzungumza, njia ya kusimamia majibu na njia ya kumaliza. Kanuni hizi husaidia mjadala uwe wa heshima na wa manufaa.",
    ],
    keyFacts: [
      {
        title: "Mjadala",
        statement: "Mazungumzo ya hoja kwa mpinzani na hadhira.",
      },
      { title: "Mpinzani", statement: "Mtu anayepinga hoja." },
      { title: "Msadikishi", statement: "Mtu anayounga mkono hoja." },
      {
        title: "Kanuni",
        statement: "Kusikiliza, heshima, mantiki na kukubali tofauti.",
      },
    ],
    workedExample: {
      problem:
        "Ni nani mpinzani na nani msadikishi katika mjadala kuhusu usafi shuleni?",
      steps: [
        "Mpinzani ni mtu anayepinga usafi — kwa mfano 'usafi si muhimu'.",
        "Msadikishi ni mtu anayounga mkono usafi — kwa mfano 'usafi ni muhimu'.",
        "Hadhira inasikiliza hoja zote mbili.",
      ],
      answer: "Mpinzani anapinga; msadikishi anaunga mkono.",
    },
    commonMistakes: [
      "Kuchanganya mpinzani na msadikishi",
      "Kutoa kelele badala ya hoja",
      "Kusikiliza bila makini",
      "Kukataa tofauti za maoni",
    ],
    realLifeLink:
      "Unashiriki mijadala shuleni, kwenye mikutano ya jamii na kwenye majumba ya bunge — kanuni hizi hukusaidia kushiriki kwa heshima.",
    diagrams: [
      img(
        LANG_IMG.debate,
        "Mjadala na wasikilizaji",
        "Mjadala ni mazungumzo ya hoja kwa heshima.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mjadala",
      statement: "Mjadala ni mazungumzo ya hoja kwa mpinzani na hadhira.",
    },
    {
      kind: "definition",
      title: "Mpinzani",
      statement: "Mpinzani ni mtu anayepinga hoja.",
    },
    {
      kind: "definition",
      title: "Msadikishi",
      statement: "Msadikishi ni mtu anayounga mkono hoja.",
    },
    {
      kind: "convention",
      title: "Kanuni",
      statement: "Kusikiliza, heshima, mantiki na kukubali tofauti.",
    },
  ],
  questions: [
    q1(
      "k7a-kanuni-01",
      "foundation",
      "Mjadala ni nini?",
      mcq(
        [
          "Barua ya kirafiki",
          "Mazungumzo ya hoja kwa mpinzani na hadhira",
          "Shairi la kuimbwa",
          "Hadithi ya kusoma",
        ],
        1,
      ),
      "Mazungumzo ya hoja kwa mpinzani na hadhira",
      ["Mjadala ni mazungumzo ya hoja kwa mpinzani na hadhira."],
      passage(
        "dialogue",
        [
          "Mwalimu: Leo tuna mjadala kuhusu usafi shuleni.",
          "Mpinzani: Nadhani usafi si muhimu kwa wanafunzi.",
          "Msadikishi: Lakini usafi ni muhimu kwa afya.",
          "Mwalimu: Asante kwa hoja zote mbili.",
        ],
        { title: "Mjadala mfupi shuleni" },
      ),
    ),
    q1(
      "k7a-kanuni-02",
      "foundation",
      "Mpinzani ni nani?",
      mcq(
        [
          "Mtu anayounga mkono",
          "Mtu anayepinga",
          "Mtu anayesikiliza",
          "Mtu anayetoa hotuba",
        ],
        1,
      ),
      "Mtu anayepinga",
      ["Mpinzani ni mtu anayepinga hoja."],
    ),
    q1(
      "k7a-kanuni-03",
      "foundation",
      "Msadikishi ni nani?",
      mcq(
        [
          "Mtu anayepinga",
          "Mtu anayounga mkono",
          "Mtu anayesikiliza",
          "Mtu anayetoa hotuba",
        ],
        1,
      ),
      "Mtu anayounga mkono",
      ["Msadikishi ni mtu anayounga mkono hoja."],
    ),
    q1(
      "k7a-kanuni-04",
      "foundation",
      "Kanuni ya kwanza ya kushiriki mjadala ni nini?",
      mcq(["Kutoa kelele", "Kusikiliza kwa makini", "Kukatiza", "Kulia"], 1),
      "Kusikiliza kwa makini",
      ["Kusikiliza kwa makini ni kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-05",
      "foundation",
      "Kanuni ya pili ya kushiriki mjadala ni nini?",
      mcq(
        [
          "Kuheshimu mpinzani",
          "Kukataa mpinzani",
          "Kusikiliza bila makini",
          "Kutoa kelele",
        ],
        0,
      ),
      "Kuheshimu mpinzani",
      ["Kuheshimu mpinzani ni kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-06",
      "foundation",
      "Msadikishi anatakiwa kutoa nini?",
      mcq(["Kelele", "Ushahidi na hoja", "Maneno magumu", "Shangwe"], 1),
      "Ushahidi na hoja",
      ["Msadikishi anatakiwa kutoa ushahidi na hoja."],
    ),
    q1(
      "k7a-kanuni-07",
      "foundation",
      "Mjadala hutumika wapi?",
      mcq(
        [
          "Shuleni na mikutano",
          "Ndani ya kitabu",
          "Kwenye barua",
          "Kwenye shairi",
        ],
        0,
      ),
      "Shuleni na mikutano",
      ["Mjadala hutumika shuleni na kwenye mikutano."],
    ),
    q1(
      "k7a-kanuni-08",
      "foundation",
      "Hadhira ya mjadala inapaswa kufanya nini?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kusikiliza na kulenga simu",
          "Kusikiliza na kukatiza",
          "Kusikiliza na kulia",
        ],
        0,
      ),
      "Kusikiliza kwa makini",
      ["Hadhira inapaswa kusikiliza kwa makini."],
    ),
    q1(
      "k7a-kanuni-09",
      "foundation",
      "Mjadala mzuri unahitaji nini zaidi ya maneno?",
      mcq(
        [
          "Mipangilio na heshima",
          "Kelele na kelele",
          "Maneno magumu",
          "Wakati mrefu",
        ],
        0,
      ),
      "Mipangilio na heshima",
      ["Mjadala mzuri unahitaji mipangilio na heshima."],
    ),
    q1(
      "k7a-kanuni-10",
      "foundation",
      "Ni nani anayetoa hotuba katika mjadala?",
      mcq(["Mpinzani", "Msadikishi", "Msimamizi", "Hadhira"], 2),
      "Msimamizi",
      ["Msimamizi huongoza mjadala."],
    ),
    q1(
      "k7a-kanuni-11",
      "standard",
      "Tazama mazungumzo. Ni nani mpinzani?",
      mcq(["Mwalimu", "Mpinzani", "Msadikishi", "Hadhira"], 1),
      "Mpinzani",
      ["Mpinzani anapinga hoja — 'usafi si muhimu'."],
      passage(
        "dialogue",
        [
          "Mwalimu: Leo tuna mjadala kuhusu usafi shuleni.",
          "Mpinzani: Nadhani usafi si muhimu kwa wanafunzi.",
          "Msadikishi: Lakini usafi ni muhimu kwa afya.",
        ],
        { title: "Mjadala mfupi" },
      ),
    ),
    q1(
      "k7a-kanuni-12",
      "standard",
      "Ni sentensi ipi ni hoja ya msadikishi?",
      mcq(
        [
          "Nadhani usafi si muhimu",
          "Lakini usafi ni muhimu kwa afya",
          "Nakushukuru kwa usikilizaji",
          "Habari za asubuhi",
        ],
        1,
      ),
      "Lakini usafi ni muhimu kwa afya",
      ["Msadikishi anaunga mkono hoja kwa ushahidi."],
    ),
    q1(
      "k7a-kanuni-13",
      "standard",
      "Ni kitendo kipi si kanuni ya mjadala?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kuheshimu mpinzani",
          "Kutoa kelele",
          "Kukubali tofauti",
        ],
        2,
      ),
      "Kutoa kelele",
      ["Kelele si kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-14",
      "standard",
      "Kwa nini mpinzani anatakiwa kutoa ushahidi?",
      mcq(
        [
          "Kwa sababu ushahidi ni kanuni",
          "Kwa sababu ushahidi ni shairi",
          "Kwa sababu ushahidi ni barua",
          "Kwa sababu ushahidi ni kitabu",
        ],
        0,
      ),
      "Kwa sababu ushahidi ni kanuni",
      ["Ushahidi huimarisha hoja."],
    ),
    q1(
      "k7a-kanuni-15",
      "standard",
      "Ni sentensi ipi ni kanuni ya mjadala?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kusikiliza na kulenga simu",
          "Kusikiliza na kukatiza",
          "Kusikiliza na kulia",
        ],
        0,
      ),
      "Kusikiliza kwa makini",
      ["Kusikiliza kwa makini ni kanuni."],
    ),
    q1(
      "k7a-kanuni-16",
      "standard",
      "Mjadala wa usafi shuleni una mpinzani na msadikishi. Ni nani anayepinga?",
      mcq(["Msadikishi", "Mpinzani", "Msimamizi", "Hadhira"], 1),
      "Mpinzani",
      ["Mpinzani anapinga hoja."],
      passage("prose", ["Mpinzani: Usafi si muhimu kwa wanafunzi."], {
        title: "Hoja ya mpinzani",
      }),
    ),
    q1(
      "k7a-kanuni-17",
      "standard",
      "Ni sentensi ipi ni hoja ya msadikishi?",
      mcq(
        [
          "Nadhani usafi si muhimu",
          "Lakini usafi ni muhimu kwa afya",
          "Nakushukuru kwa usikilizaji",
          "Habari za asubuhi",
        ],
        1,
      ),
      "Lakini usafi ni muhimu kwa afya",
      ["Msadikishi anaunga mkono hoja."],
    ),
    q1(
      "k7a-kanuni-18",
      "standard",
      "Msimamizi wa mjadala hufanya nini?",
      mcq(
        [
          "Kutoa hotuba",
          "Kuongoza mjadala na kusimamia muda",
          "Kutoa ushahidi",
          "Kutoa shukrani",
        ],
        1,
      ),
      "Kuongoza mjadala na kusimamia muda",
      ["Msimamizi huongoza mjadala."],
    ),
    q1(
      "k7a-kanuni-19",
      "standard",
      "Ni sentensi ipi si kanuni ya mjadala?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kuheshimu mpinzani",
          "Kukatiza",
          "Kukubali tofauti",
        ],
        2,
      ),
      "Kukatiza",
      ["Kukatiza si kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-20",
      "advanced",
      "Kwa nini mjadala unahitaji msimamizi?",
      mcq(
        [
          "Kwa sababu mjadala ni barua",
          "Kwa sababu mjadala ni shairi",
          "Kwa sababu mjadala ni kitabu",
          "Kwa sababu msimamizi huongoza na kusimamia muda",
        ],
        3,
      ),
      "Kwa sababu msimamizi huongoza na kusimamia muda",
      ["Msimamizi huongoza mjadala."],
    ),
    q1(
      "k7a-kanuni-21",
      "standard",
      "Ni sentensi ipi ni hoja ya mpinzani?",
      mcq(
        [
          "Nadhani usafi si muhimu",
          "Lakini usafi ni muhimu kwa afya",
          "Nakushukuru kwa usikilizaji",
          "Habari za asubuhi",
        ],
        0,
      ),
      "Nadhani usafi si muhimu",
      ["Mpinzani anapinga hoja."],
    ),
    q1(
      "k7a-kanuni-22",
      "standard",
      "Kwa nini mjadala unahitaji heshima?",
      mcq(
        [
          "Kwa sababu mjadala ni barua",
          "Kwa sababu mjadala ni shairi",
          "Kwa sababu mjadala ni kitabu",
          "Kwa sababu heshima husaidia hoja kupatikana",
        ],
        3,
      ),
      "Kwa sababu heshima husaidia hoja kupatikana",
      ["Heshima ni kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-23",
      "standard",
      "Ni sentensi ipi ni kanuni ya mjadala?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kusikiliza na kulenga simu",
          "Kusikiliza na kukatiza",
          "Kusikiliza na kulia",
        ],
        0,
      ),
      "Kusikiliza kwa makini",
      ["Kusikiliza kwa makini ni kanuni."],
    ),
    q1(
      "k7a-kanuni-24",
      "standard",
      "Kwa nini hadhira ya mjadala inasikiliza kwa makini?",
      mcq(
        [
          "Kwa sababu mjadala ni barua",
          "Kwa sababu mjadala ni shairi",
          "Kwa sababu mjadala ni kitabu",
          "Kwa sababu hadhira inajifunza kutoka kwa hoja",
        ],
        3,
      ),
      "Kwa sababu hadhira inajifunza kutoka kwa hoja",
      ["Hadhira inasikiliza kwa makini ili kujifunza."],
    ),
    q1(
      "k7a-kanuni-25",
      "standard",
      "Ni sentensi ipi ni hoja ya msadikishi?",
      mcq(
        [
          "Nadhani usafi si muhimu",
          "Lakini usafi ni muhimu kwa afya",
          "Nakushukuru kwa usikilizaji",
          "Habari za asubuhi",
        ],
        1,
      ),
      "Lakini usafi ni muhimu kwa afya",
      ["Msadikishi anaunga mkono hoja."],
    ),
    q1(
      "k7a-kanuni-26",
      "advanced",
      "Kwa nini mjadala unahitaji kukubali tofauti?",
      mcq(
        [
          "Kwa sababu mjadala ni barua",
          "Kwa sababu mjadala ni shairi",
          "Kwa sababu mjadala ni kitabu",
          "Kwa sababu kukubali tofauti kunasaidia hoja kupatikana",
        ],
        3,
      ),
      "Kwa sababu kukubali tofauti kunasaidia hoja kupatikana",
      ["Kukubali tofauti ni kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-27",
      "advanced",
      "Andika sentensi sahihi ya kanuni ya mjadala.",
      text(["kusikiliza kwa makini", "kuheshimu mpinzani"]),
      "Kusikiliza kwa makini",
      ["Kusikiliza kwa makini ni kanuni ya mjadala."],
      sentenceSim(["Kusikiliza", "kwa", "makini"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k7a-kanuni-28",
      "foundation",
      "Mjadala wa usafi shuleni una mpinzani na msadikishi. Ni nani anayounga mkono?",
      mcq(["Mpinzani", "Msadikishi", "Msimamizi", "Hadhira"], 1),
      "Msadikishi",
      ["Msadikishi anaunga mkono hoja."],
      passage(
        "dialogue",
        [
          "Mpinzani: Usafi si muhimu.",
          "Msadikishi: Lakini usafi ni muhimu kwa afya.",
        ],
        { title: "Mjadala mfupi" },
      ),
    ),
    q1(
      "k7a-kanuni-29",
      "standard",
      "Ni sentensi ipi si kanuni ya mjadala?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kuheshimu mpinzani",
          "Kukatiza",
          "Kukubali tofauti",
        ],
        2,
      ),
      "Kukatiza",
      ["Kukatiza si kanuni ya mjadala."],
    ),
    q1(
      "k7a-kanuni-30",
      "advanced",
      "Kwa nini mjadala unahitaji kushiriki kwa usawa?",
      mcq(
        [
          "Kwa sababu mjadala ni barua",
          "Kwa sababu mjadala ni shairi",
          "Kwa sababu mjadala ni kitabu",
          "Kwa sababu usawa husaidia hoja zote kupatikana",
        ],
        3,
      ),
      "Kwa sababu usawa husaidia hoja zote kupatikana",
      ["Shiriki kwa usawa ni kanuni ya mjadala."],
    ),
    bq({
      key: "k7a-kanuni-31",
      difficulty: "advanced",
      prompt: "Taja kanuni mbili za kushiriki mjadala na maelezo yake.",
      answer: text(["kusikiliza heshima mantiki"]),
      finalAnswer:
        "Mfano: Kusikiliza kwa makini (kuelewa hoja) na kuheshimu mpinzani (kuepuka mgogoro).",
      steps: [
        [
          "Kusikiliza kwa makini: kuelewa hoja ya mpinzani.",
          "Kanuni ya kwanza.",
          "B1",
        ],
        ["Kuheshimu mpinzani: kuepuka mgogoro.", "Kanuni ya pili.", "B1"],
      ],
      notes: ["Zoezi lolote la kanuni mbili na maelezo sahihi."],
      diagram: passage(
        "dialogue",
        [
          "Mpinzani: Nadhani usafi si muhimu.",
          "Msadikishi: Lakini usafi ni muhimu kwa afya.",
        ],
        { title: "Mjadala mfupi" },
      ),
    }),
  ],
});

const lughaMjadala = makeConcept({
  slug: "lugha-ya-mjadala",
  title: "Lugha ya mjadala",
  summary:
    "Lugha ya mjadala ni maneno na tamko vinavyotumika kuwasilisha hoja, pingamizi, ushahidi, makubaliano na kusitisha.",
  lesson: {
    objectives: [
      "Kueleza lugha ya mjadala ni nini",
      "Kutoa mifano ya tamko za mjadala",
      "Kueleza tofauti kati ya hoja na pingamizi",
      "Kutoa mifano ya makubaliano na kusitisha",
    ],
    explanation: [
      "Lugha ya mjadala ni maneno na tamko vinavyotumika kuwasilisha hoja, pingamizi, ushahidi, makubaliano na kusitisha. Tamko hizi husaidia mshiriki wa mjadala kueleza wazo lake kwa usahihi.",
      "Tamko za hoja ni 'Ninadhani', 'Hoja yangu ni' na 'Miongoni mwa hoja'. Tamko za pingamizi ni 'Lakini', 'Sijathibitishwa' na 'Shahidi'. Tamko za ushahidi ni 'Kwa mfano' na 'Kwa mujibu wa'.",
      "Tamko za makubaliano ni 'Tunakubaliana kwamba' na 'Zina ukweli'. Tamko za kusitisha ni 'Nimechukua muda' na 'Hebu tuangalie tena'. Tazama jedwali la lugha ya mjadala.",
      "Lugha ya mjadala ni muhimu kwa sababu husaidia mshiriki wa mjadala kueleza wazo lake kwa usahihi. Kwa hiyo unapaswa kujifunza tamko hizi na kuzitumia katika mazungumzo yako.",
    ],
    keyFacts: [
      {
        title: "Hoja",
        statement: "'Ninadhani', 'Hoja yangu ni' — kielezo cha wazo kuu.",
      },
      {
        title: "Pingamizi",
        statement: "'Lakini', 'Sijathibitishwa' — hoja ya kuipinga.",
      },
      {
        title: "Makubaliano",
        statement: "'Tunakubaliana kwamba' — kukubaliana.",
      },
      {
        title: "Kusitisha",
        statement: "'Nimechukua muda' — kuongoza mjadala.",
      },
    ],
    workedExample: {
      problem: "Tambua tamko: 'Lakini nadhani hiyo si sahihi.'",
      diagram: mjadalaJedwali,
      steps: [
        "'Lakini' ni tamko la pingamizi.",
        "Hoja inafuatia baada ya pingamizi.",
        "Kwa hiyo tamko ni pingamizi.",
      ],
      answer: "Tamko ni pingamizi.",
    },
    commonMistakes: [
      "Kuchanganya hoja na pingamizi",
      "Kusahau kutumia tamko sahihi",
      "Kutoa kelele badala ya tamko",
      "Kukataa tofauti za maoni",
    ],
    realLifeLink:
      "Unatumia lugha ya mjadala shuleni, kwenye mikutano na kwenye majumba ya bunge — ujuzi huu hukusaidia kushiriki kwa heshima.",
    diagrams: [mjadalaJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "Lugha ya mjadala",
      statement:
        "Lugha ya mjadala ni maneno na tamko vinavyotumika kuwasilisha hoja.",
    },
    {
      kind: "convention",
      title: "Tamko za hoja",
      statement: "'Ninadhani', 'Hoja yangu ni' — kielezo cha wazo kuu.",
    },
    {
      kind: "convention",
      title: "Tamko za pingamizi",
      statement: "'Lakini', 'Sijathibitishwa' — hoja ya kuipinga.",
    },
    {
      kind: "convention",
      title: "Tamko za makubaliano",
      statement: "'Tunakubaliana kwamba' — kukubaliana.",
    },
  ],
  questions: [
    q1(
      "k7a-lugha-01",
      "foundation",
      "Lugha ya mjadala ni nini?",
      mcq(
        [
          "Maneno ya barua",
          "Maneno na tamko vya kuwasilisha hoja",
          "Maneno ya shairi",
          "Maneno ya kitabu",
        ],
        1,
      ),
      "Maneno na tamko vya kuwasilisha hoja",
      ["Lugha ya mjadala ni maneno na tamko vya kuwasilisha hoja."],
      passage(
        "dialogue",
        [
          "Mpinzani: Ninadhani usafi si muhimu.",
          "Msadikishi: Lakini kwa mfano, takwimu zinaonyesha…",
          "Msimamizi: Nimechukua muda — hebu tuangalie tena.",
          "Mpinzani: Tunakubaliana kwamba usafi ni muhimu.",
        ],
        { title: "Mfano wa lugha ya mjadala" },
      ),
    ),
    q1(
      "k7a-lugha-02",
      "foundation",
      "Tamko 'Ninadhani' ni tamko la aina gani?",
      mcq(["Pingamizi", "Hoja", "Makubaliano", "Kusitisha"], 1),
      "Hoja",
      ["'Ninadhani' ni tamko la hoja."],
    ),
    q1(
      "k7a-lugha-03",
      "foundation",
      "Tamko 'Lakini' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Makubaliano", "Kusitisha"], 1),
      "Pingamizi",
      ["'Lakini' ni tamko la pingamizi."],
    ),
    q1(
      "k7a-lugha-04",
      "foundation",
      "Tamko 'Tunakubaliana kwamba' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Makubaliano", "Kusitisha"], 2),
      "Makubaliano",
      ["'Tunakubaliana kwamba' ni tamko la makubaliano."],
    ),
    q1(
      "k7a-lugha-05",
      "foundation",
      "Tamko 'Nimechukua muda' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Makubaliano", "Kusitisha"], 3),
      "Kusitisha",
      ["'Nimechukua muda' ni tamko la kusitisha."],
    ),
    q1(
      "k7a-lugha-06",
      "foundation",
      "Tamko 'Hoja yangu ni' ni tamko la aina gani?",
      mcq(["Pingamizi", "Hoja", "Makubaliano", "Kusitisha"], 1),
      "Hoja",
      ["'Hoja yangu ni' ni tamko la hoja."],
    ),
    q1(
      "k7a-lugha-07",
      "foundation",
      "Tamko 'Sijathibitishwa' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Makubaliano", "Kusitisha"], 1),
      "Pingamizi",
      ["'Sijathibitishwa' ni tamko la pingamizi."],
    ),
    q1(
      "k7a-lugha-08",
      "foundation",
      "Tamko 'Kwa mfano' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Ushahidi", "Kusitisha"], 2),
      "Ushahidi",
      ["'Kwa mfano' ni tamko la ushahidi."],
    ),
    q1(
      "k7a-lugha-09",
      "foundation",
      "Tamko 'Hebu tuangalie tena' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Makubaliano", "Kusitisha"], 3),
      "Kusitisha",
      ["'Hebu tuangalie tena' ni tamko la kusitisha."],
    ),
    q1(
      "k7a-lugha-10",
      "foundation",
      "Tamko 'Zina ukweli' ni tamko la aina gani?",
      mcq(["Hoja", "Pingamizi", "Makubaliano", "Kusitisha"], 2),
      "Makubaliano",
      ["'Zina ukweli' ni tamko la makubaliano."],
    ),
    q1(
      "k7a-lugha-11",
      "standard",
      "Tazama mazungumzo. Ni tamko gani la pingamizi?",
      mcq(
        [
          "Ninadhani usafi si muhimu",
          "Lakini kwa mfano, takwimu zinaonyesha",
          "Nakushukuru kwa usikilizaji",
          "Habari za asubuhi",
        ],
        1,
      ),
      "Lakini kwa mfano, takwimu zinaonyesha",
      ["'Lakini' ni tamko la pingamizi."],
      passage(
        "dialogue",
        [
          "Mpinzani: Ninadhani usafi si muhimu.",
          "Msadikishi: Lakini kwa mfano, takwimu zinaonyesha…",
        ],
        { title: "Mjadala mfupi" },
      ),
    ),
    q1(
      "k7a-lugha-12",
      "standard",
      "Ni tamko gani la ushahidi?",
      mcq(["Ninadhani", "Lakini", "Kwa mfano", "Tunakubaliana kwamba"], 2),
      "Kwa mfano",
      ["'Kwa mfano' ni tamko la ushahidi."],
    ),
    q1(
      "k7a-lugha-13",
      "standard",
      "Ni tamko gani la makubaliano?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        3,
      ),
      "Tunakubaliana kwamba",
      ["'Tunakubaliana kwamba' ni tamko la makubaliano."],
    ),
    q1(
      "k7a-lugha-14",
      "standard",
      "Ni tamko gani la kusitisha?",
      mcq(["Ninadhani", "Lakini", "Sijathibitishwa", "Nimechukua muda"], 3),
      "Nimechukua muda",
      ["'Nimechukua muda' ni tamko la kusitisha."],
    ),
    q1(
      "k7a-lugha-15",
      "standard",
      "Ni tamko gani la hoja?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        0,
      ),
      "Ninadhani",
      ["'Ninadhani' ni tamko la hoja."],
    ),
    q1(
      "k7a-lugha-16",
      "standard",
      "Ni tamko gani la pingamizi?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        1,
      ),
      "Lakini",
      ["'Lakini' ni tamko la pingamizi."],
    ),
    q1(
      "k7a-lugha-17",
      "standard",
      "Ni tamko gani la ushahidi?",
      mcq(["Ninadhani", "Lakini", "Kwa mfano", "Tunakubaliana kwamba"], 2),
      "Kwa mfano",
      ["'Kwa mfano' ni tamko la ushahidi."],
    ),
    q1(
      "k7a-lugha-18",
      "standard",
      "Ni tamko gani la makubaliano?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        3,
      ),
      "Tunakubaliana kwamba",
      ["'Tunakubaliana kwamba' ni tamko la makubaliano."],
    ),
    q1(
      "k7a-lugha-19",
      "standard",
      "Ni tamko gani la kusitisha?",
      mcq(["Ninadhani", "Lakini", "Sijathibitishwa", "Nimechukua muda"], 3),
      "Nimechukua muda",
      ["'Nimechukua muda' ni tamko la kusitisha."],
    ),
    q1(
      "k7a-lugha-20",
      "foundation",
      "Ni tamko gani la hoja?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        0,
      ),
      "Ninadhani",
      ["'Ninadhani' ni tamko la hoja."],
    ),
    q1(
      "k7a-lugha-21",
      "foundation",
      "Ni tamko gani la pingamizi?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        1,
      ),
      "Lakini",
      ["'Lakini' ni tamko la pingamizi."],
    ),
    q1(
      "k7a-lugha-22",
      "foundation",
      "Ni tamko gani la ushahidi?",
      mcq(["Ninadhani", "Lakini", "Kwa mfano", "Tunakubaliana kwamba"], 2),
      "Kwa mfano",
      ["'Kwa mfano' ni tamko la ushahidi."],
    ),
    q1(
      "k7a-lugha-23",
      "foundation",
      "Ni tamko gani la makubaliano?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        3,
      ),
      "Tunakubaliana kwamba",
      ["'Tunakubaliana kwamba' ni tamko la makubaliano."],
    ),
    q1(
      "k7a-lugha-24",
      "foundation",
      "Ni tamko gani la kusitisha?",
      mcq(["Ninadhani", "Lakini", "Sijathibitishwa", "Nimechukua muda"], 3),
      "Nimechukua muda",
      ["'Nimechukua muda' ni tamko la kusitisha."],
    ),
    q1(
      "k7a-lugha-25",
      "advanced",
      "Ni tamko gani la hoja?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        0,
      ),
      "Ninadhani",
      ["'Ninadhani' ni tamko la hoja."],
    ),
    q1(
      "k7a-lugha-26",
      "advanced",
      "Ni tamko gani la pingamizi?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        1,
      ),
      "Lakini",
      ["Tamko la pingamizi hutumiwa kuipinga hoja."],
    ),
    q1(
      "k7a-lugha-27",
      "advanced",
      "Andika tamko sahihi la makubaliano.",
      text(["tunakubaliana kwamba", "tunabalianana"]),
      "Tunakubaliana kwamba",
      ["'Tunakubaliana kwamba' ni tamko la makubaliano."],
      sentenceSim(["Tunakubaliana", "kwamba", "hii", "ni", "kweli"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k7a-lugha-28",
      "foundation",
      "Tamko 'Miongoni mwa hoja' ni tamko la aina gani?",
      mcq(["Pingamizi", "Hoja", "Makubaliano", "Kusitisha"], 1),
      "Hoja",
      ["'Miongoni mwa hoja' ni tamko la hoja."],
    ),
    q1(
      "k7a-lugha-29",
      "standard",
      "Ni tamko gani la pingamizi?",
      mcq(
        ["Ninadhani", "Lakini", "Sijathibitishwa", "Tunakubaliana kwamba"],
        1,
      ),
      "Tamko ni pingamizi",
      ["Tamko la pingamizi hutumiwa kuipinga hoja."],
    ),
    q1(
      "k7a-lugha-30",
      "advanced",
      "Kwa nini lugha ya mjadala ni muhimu?",
      mcq(
        [
          "Kwa sababu mjadala ni barua",
          "Kwa sababu mjadala ni shairi",
          "Kwa sababu mjadala ni kitabu",
          "Kwa sababu lugha husaidia mshiriki kueleza wazo lake",
        ],
        3,
      ),
      "Kwa sababu lugha husaidia mshiriki kueleza wazo lake",
      ["Lugha ya mjadala husaidia mshiriki kueleza wazo lake."],
    ),
    bq({
      key: "k7a-lugha-31",
      difficulty: "advanced",
      prompt: "Taja tamko mbili za mjadala na maelezo yake.",
      answer: text(["Ninadhani", "hoja", "pingamizi"]),
      finalAnswer:
        "Mfano: tamko la hoja ni 'Ninadhani', na tamko la pingamizi ni neno linalokataa.",
      steps: [
        ["'Ninadhani' ni tamko la hoja.", "Tamko la kwanza.", "B1"],
        ["Tamko la pingamizi hutumiwa kuipinga hoja.", "Tamko la pili.", "B1"],
      ],
      notes: ["Zoezi lolote la tamko mbili na maelezo sahihi."],
      diagram: mjadalaJedwali,
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili7ExpandA: StrandSeed = {
  slug: "kuzungumza",
  title: "Kuzungumza",
  subStrands: [
    {
      slug: "hotuba",
      title: "Hotuba",
      description:
        "Muundo wa hotuba, aina za hotuba na utendaji wa hotuba bora.",
      concepts: [muundoHotuba, ainaHotuba],
    },
    {
      slug: "mjadala",
      title: "Mjadala",
      description: "Kanuni za kushiriki mjadala na lugha ya mjadala.",
      concepts: [kanuniMjadala, lughaMjadala],
    },
  ],
};
