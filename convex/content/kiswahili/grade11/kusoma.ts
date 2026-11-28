import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Kiswahili, additional strand: Kusoma. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const kusomaTable = table(
  ["Aina", "Lengo", "Mifano"],
  [
    ["Kusoma kwa ufasaha", "Kuelewa haraka", "Kusoma habari, matangazo"],
    ["Kusoma kwa ufahamu", "Kuelewa maana", "Kisomo cha kiada"],
    ["Ufupisho", "Kupunguza neno kwa maana", "Muhtasari wa kifungu"],
    ["Kusoma kwa mapana", "Kuchukua picha nzima", "Matini ndefu, riwaya"],
    ["Kusoma kwa kina", "Kuchunguza undani", "Uchambuzi wa fasihi"],
  ],
  "Aina za kusoma",
);

const ufupishoTable = table(
  ["Hatua", "Kazi"],
  [
    ["1. Soma", "Soma kifungu mara mbili ili uelewe."],
    ["2. Tafuta hoja", "Tambua hoja kuu na maelezo yanayosaidia."],
    ["3. Ondoa", "Futa mifano, marudio na maelezo ya pungufu."],
    ["4. Andika", "Andika upya kwa maneno yako bila kubadilisha maana."],
    ["5. Angalia", "Hakikisha ufupisho ni theluthi ya asili na una mantiki."],
  ],
  "Hatua za kuandika ufupisho",
);

export const kusoma: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-aina-na-ufupisho",
      title: "Kusoma kwa aina na ufupisho",
      description:
        "Chagua aina sahihi ya kusoma kwa kila nyenzo na andika ufupisho unaokamilisha masharti.",
      concepts: [
        makeConcept({
          slug: "aina-za-kusoma-kwa-kusoma",
          title: "Aina za kusoma",
          summary:
            "Tambua tofauti kati ya kusoma kwa ufasaha, ufahamu, mapana na kina, na chagua mbinu inayofaa.",
          lesson: {
            objectives: [
              "Tofautisha aina tano za kusoma",
              "Chagua aina inayofaa kwa kila nyenzo",
              "Eleza faida za kila aina",
            ],
            explanation: [
              "Kusoma ni zaidi ya kutambua maneno — ni kuelewa, kutathmini na kutumia habari unayopata. Kila aina ya kusoma ina lengo tofauti.",
              "Kusoma kwa ufasaha hutumika kwa habari, matangazo na maandishi ya haraka; lengo ni kunasa muundo na taarifa muhimu bila kusoma kila neno kwa kina.",
              "Kusoma kwa ufahamu inahusu kuelewa maana ya kifungu; kusoma kwa mapana kunachukua picha nzima ya matini ndefu; kusoma kwa kina hunufaulu uchambuzi wa fasihi.",
              "Ufupisho ni kuandika upya mawazo muhimu kwa maneno machache — kwa kawaida theluthi ya neno la asili — bila kupoteza maana au kuongeza maoni.",
            ],
            keyFacts: [
              {
                title: "Kusoma kwa ufasaha",
                statement: "Kuelewa haraka — habari, matangazo.",
              },
              {
                title: "Kusoma kwa ufahamu",
                statement: "Kuelewa maana ya kifungu.",
              },
              {
                title: "Ufupisho",
                statement: "Theluthi ya asili, bila kubadilisha maana.",
              },
              {
                title: "Kusoma kwa mapana",
                statement: "Picha nzima ya matini ndefu au riwaya.",
              },
              {
                title: "Kusoma kwa kina",
                statement: "Undani na uchambuzi wa fasihi.",
              },
            ],
            workedExample: {
              problem:
                "Mwanafunzi anataka kujua muhtasari wa kitabu cha riwaya ndefu. Aina gani ya kusoma anapaswa kutumia na kwa nini?",
              steps: [
                "Riwaya ni ndefu → kusoma kwa mapana.",
                "Kusoma sura kwa mpangilio na kuandika vidokezo.",
                "Hatua ya mwisho: ufupisho wa matukio muhimu.",
              ],
              answer:
                "Kusoma kwa mapana — kwa sababu riwaya ndefu inahitaji picha nzima kabla ya ufupisho",
            },
            commonMistakes: [
              "Kusoma kwa kina wakati unahitaji ufasaha tu",
              "Kuandika ufupisho kwa maneno ya mwandishi badala ya yako",
              "Kupitisha vidokezo muhimu katika matini ndefu",
            ],
            realLifeLink:
              "Wanafunzi wa KCSE hutahiniwa katika ufahamu na ufupisho — ujuzi huu hupata alama.",
            diagrams: [kusomaTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Kusoma",
              statement: "Kutambua, kuelewa na kutumia maandishi.",
            },
            {
              kind: "principle",
              title: "Chagua aina",
              statement: "Aina ya kusoma inategemea lengo na urefu wa nyenzo.",
            },
            {
              kind: "convention",
              title: "Ufupisho",
              statement: "Theluthi ya neno, maneno yako, maana ile ile.",
            },
          ],
          questions: [
            vq({
              key: "swa11-kusoma-1",
              difficulty: "foundation",
              prompt: "Nini kusoma kwa ufasaha?",
              answer: mcq(
                [
                  "Kusoma kwa undani sana",
                  "Kuelewa haraka bila kusoma kila neno",
                  "Kuandika upya kifungu",
                  "Kusoma kwa sauti",
                ],
                1,
              ),
              finalAnswer: "Kuelewa haraka bila kusoma kila neno",
              steps: [s("Kumbuka tafsiri", "Ufasaha = haraka.", "B1")],
            }),
            vq({
              key: "swa11-kusoma-2",
              difficulty: "foundation",
              prompt:
                "Unataka muhtasari wa tangazo la gazeti. Aina gani ya kusoma inafaa?",
              answer: mcq(["Kina", "Mapana", "Ufasaha", "Ufupisho"], 2),
              finalAnswer: "Ufasaha",
              steps: [s("Tangazo ni fupi na la haraka", "Chagua aina.", "B1")],
            }),
            vq({
              key: "swa11-kusoma-3",
              difficulty: "standard",
              prompt:
                "Tofautisha kusoma kwa mapana na kusoma kwa kina ukitumia mifano.",
              answer: text(
                "mapana = picha nzima ya matini ndefu; kina = undani wa fasihi, miundo na mtindo",
                "mapana ni muhtasari; kina ni uchambuzi",
              ),
              finalAnswer:
                "Mapana huchukua picha nzima; kina huchunguza undani wa kazi ya fasihi",
              steps: [
                s("Eleza mapana", "Picha nzima.", "M1"),
                s("Eleza kina", "Undani/uchambuzi.", "A1"),
              ],
            }),
            vq({
              key: "swa11-kusoma-4",
              difficulty: "standard",
              prompt: "Andika hatua tatu za kuandika ufupisho sahihi.",
              answer: text(
                "soma kifungu; ondoa mifano na marudio; andika upya kwa maneno yako kwa theluthi ya neno",
                "soma, chuja, andika upya",
              ),
              finalAnswer:
                "Soma, chuja hoja muhimu, andika upya kwa maneno yako",
              steps: [
                s("Hatua ya kwanza", "Soma.", "M1"),
                s("Hatua za pili", "Chuja na andika.", "A1"),
              ],
            }),
            vq({
              key: "swa11-kusoma-5",
              difficulty: "advanced",
              prompt:
                "Mwanafunzi anasema 'Ufupisho wangu ni neno ndefu kama asili.' Changanua kosa na urekebishe.",
              answer: text(
                "ufupisho lazima uwe theluthi ya neno la asili, bila maoni na kwa maneno ya mwanafunzi mwenyewe",
                "ufupisho ni theluthi ya neno",
              ),
              finalAnswer:
                "Ufupisho unapaswa kuwa theluthi ya neno la asili na bila maoni",
              steps: [
                s("Tambua kosa", "Urefu si sahihi.", "M1"),
                s("Kusahihisha", "Theluthi, maneno yako.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "ufahamu-wa-kisomo-na-maswali",
          title: "Ufahamu wa kisomo na majibu ya maswali",
          summary:
            "Jibu maswali ya ufahamu kwa ustadi, ukitumia ushahidi wa kifungu na kujiepusha na makosa ya kawaida.",
          lesson: {
            objectives: [
              "Jibu maswali ya ufahamu kwa ustadi",
              "Tumia ushahidi kutoka kwenye kifungu",
              "Tambua na kuepuka makosa ya kawaida",
            ],
            explanation: [
              "Ufahamu unauliza maswali muhimu: ni nani, alifanya nini, wapi, lini, kwa nini na vipi. Kila swali linahitaji ushahidi halisi kutoka kwenye kifungu.",
              "Maswali ya ufahamu hugawanywa: ya moja kwa moja (jibu lipo kwenye kifungu), ya ufahamu (lazima uelewe), na ya kutathmini (unahitaji maoni ya busara).",
              "Kusoma swali kwa makini ni hatua ya kwanza — alama nyingi hupotea kwa kujibu swali tofauti na lililoulizwa. Tumia maneno ya swali kutafuta jibu kwenye kifungu.",
              "Makosa ya kawaida ni: kunakili maneno bila kuelewa, kujibu kwa maoni binafsi, na kupiga overboard kwa muda — usimike maswali kwa haraka sana au polepole mno.",
            ],
            keyFacts: [
              {
                title: "Aina za maswali",
                statement: "Moja kwa moja, ufahamu, kutathmini.",
              },
              {
                title: "Ushahidi",
                statement:
                  "Jibu lazima litokee kwenye kifungu au kuhitimika kimantiki.",
              },
              {
                title: "Kusoma swali",
                statement: "Soma kwa makini kabla ya kutafuta jibu.",
              },
              {
                title: "Muda",
                statement: "Gawa muda sawasawa kwa kila swali.",
              },
            ],
            workedExample: {
              problem:
                "Kifungu kinaeleza kuwa 'Mkoa wa Turkana ulipata mvua kubwa mwaka jana na mazao yaliongezeka.' Swali: 'Kwa nini mazao yaliongezeka Turkana?' Jibu.",
              steps: [
                "Tafuta sababu kwenye kifungu: mvua kubwa.",
                "Unganisha: mvua → mimea ilistawi → mazao yaliongezeka.",
                "Jibu kwa sentensi kamili.",
              ],
              answer:
                "Mazao yaliongezeka kwa sababu mvua kubwa ilifanya mimea kustawi vizuri Turkana.",
            },
            commonMistakes: [
              "Kujibu kwa maoni ya kibinafsi badala ya ushahidi wa kifungu",
              "Kutotosoma swali kwa makini na kujibu swali tofauti",
              "Kunakili sentensi ndefu badala ya kujibu kwa ufupi",
              "Kupoteza alama kwa kuacha maswali bila kujaribu",
            ],
            realLifeLink:
              "Mtihani wa Kiswahili Paper 1 una sehemu ya ufahamu — mafanikio yanategemea mbinu hizi.",
            diagrams: [kusomaTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Ushahidi",
              statement:
                "Jibu linapaswa kutokana na kifungu, si mawazo ya kibinafsi.",
            },
            {
              kind: "convention",
              title: "Jibu kamili",
              statement:
                "Andika sentensi kamili, si neno moja, isipokuwa swali linahitaji neno.",
            },
            {
              kind: "principle",
              title: "Soma swali kwanza",
              statement: "Elewa ulivyoombwa kabla ya kutafuta jibu.",
            },
          ],
          questions: [
            vq({
              key: "swa11-kusoma-6",
              difficulty: "foundation",
              prompt:
                "Kifungu kinasema 'Shule ilifanya tamasha la sayansi jumamosi.' Swali: 'Tamasha lilifanywa lini?' Jibu sahihi ni:",
              answer: mcq(["Jumamosi", "Jumatatu", "Ijumaa", "Jumapili"], 0),
              finalAnswer: "Jumamosi",
              steps: [s("Tafuta neno la wakati", "Jumamosi.", "B1")],
            }),
            vq({
              key: "swa11-kusoma-7",
              difficulty: "foundation",
              prompt:
                "Ni aina gani ya swali iliyo na jibu linalotokana moja kwa moja kwenye kifungu?",
              answer: mcq(
                [
                  "Ya kutathmini",
                  "Ya moja kwa moja",
                  "Ya mapendekezo",
                  "Ya uongozi",
                ],
                1,
              ),
              finalAnswer: "Ya moja kwa moja",
              steps: [s("Kumbuka aina", "Jibu lipo kwenye kifungu.", "B1")],
            }),
            vq({
              key: "swa11-kusoma-8",
              difficulty: "standard",
              prompt:
                "Eleza kwa nini ni vibaya kujibu swali la ufahamu kwa maoni binafsi.",
              answer: text(
                "maoni hayatumiki kama ushahidi; jibu linapaswa kutokana na kifungu ili liwe sahihi na halali",
                "maoni si ushahidi wa kifungu",
              ),
              finalAnswer:
                "Maoni hayathibitishi kwa kifungu na yanaweza kuwa si sahihi",
              steps: [
                s("Sababu", "Sharti kiwe na ushahidi.", "M1"),
                s("Hitimisho", "Jibu liwe na msingi.", "A1"),
              ],
            }),
            vq({
              key: "swa11-kusoma-9",
              difficulty: "standard",
              prompt: "Andika kanuni mbili za kujibu swali la ufahamu vizuri.",
              answer: text(
                "soma swali kwa makini; tumia maneno ya swali kutafuta jibu; andika kwa sentensi kamili",
                "soma swali na tumia ushahidi wa kifungu",
              ),
              finalAnswer:
                "Soma swali kwa makini na tumia ushahidi kutoka kwenye kifungu",
              steps: [
                s("Kanuni ya kwanza", "Soma swali.", "B1"),
                s("Kanuni ya pili", "Ushahidi.", "B1"),
              ],
            }),
            vq({
              key: "swa11-kusoma-10",
              difficulty: "advanced",
              prompt:
                "Swali: 'Je, unafikiri mvua kubwa ilisaidia wakulima?' Eleza jinsi unavyopaswa kujibu kwa aina hii ya swali.",
              answer: text(
                "ni swali la kutathmini; jibu kwa mtazamo ulio na sababu zinazotokana na kifungu na uzoefu wako",
                "jibu kwa maoni yanayotokana na ushahidi",
              ),
              finalAnswer:
                "Ni swali la kutathmini — jibu kwa mtazamo unaotegemea ushahidi na mantiki",
              steps: [
                s("Tambua aina", "Kutathmini.", "M1"),
                s("Jibu", "Mtazamo na sababu.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "kusoma-kinyume-na-utafiti",
          title: "Kusoma kinyume na utafiti",
          summary:
            "Soma fasihi kwa kina na tafuta taarifa za utafiti kwa kutumia vyanzo na mbinu sahihi.",
          lesson: {
            objectives: [
              "Chambua shairi, tamthilia na riwaya kwa kina",
              "Tumia vyanzo mbalimbali kwa utafiti",
              "Andika taftari ya rejea na mishale sahihi",
            ],
            explanation: [
              "Kusoma kinyume au kwa kina kunahusu uchambuzi wa kazi za fasihi — shairi, tamthilia, riwaya na hadithi. Hii inahitaji kusoma kwa makini, kutambua muundo, mtindo, wahusika, mandhari na dhamira.",
              "Kila kazi ya fasihi ina vipengele: maudhui, dhamira, wahusika, mandhari, muundo na mtindo. Uchanganuzi mzuri hutambua vipengee hivi na kuhusisha na lengo la mwandishi.",
              "Utafiti katika fasihi na masomo mengine unahitaji vyanzo — vitabu, machapisho, wavuti na mahojiano. Kila chanzo lazima kirejelewe kwa jina, mwandishi, mwaka na mahali pa kuchapishwa.",
              "Mfano wa rejea: 'Ngũgĩ wa Thiong'o, W. (1964). Weep Not, Child. London: Heinemann.' Muundo huu unakuwezesha msomaji kupata chanzo chako kamili.",
            ],
            keyFacts: [
              {
                title: "Vipengee vya fasihi",
                statement:
                  "Maudhui, dhamira, wahusika, mandhari, muundo, mtindo.",
              },
              {
                title: "Uchanganuzi",
                statement: "Kuchunguza kazi kwa kina na kuhusisha vipengele.",
              },
              {
                title: "Vyanzo",
                statement:
                  "Vitabu, machapisho, wavuti — vyote lazima virejelewe.",
              },
              {
                title: "Rejea",
                statement: "Jina, mwandishi, mwaka, mahali pa kuchapishwa.",
              },
            ],
            workedExample: {
              problem:
                "Andika rejea sahihi ya kitabu 'Facing Mount Kenya' cha Jomo Kenyatta kilichochapishwa mwaka 1965 na Vintage.",
              steps: [
                "Mwandishi: Jomo Kenyatta.",
                "Mwaka: 1965.",
                "Mchapishaji: Vintage.",
              ],
              answer:
                "Kenyatta, J. (1965). Facing Mount Kenya. New York: Vintage Books.",
            },
            commonMistakes: [
              "Kuchanganya vipengee vya fasihi na kuandika muhtasari tu",
              "Kutorejelea vyanzo kwenye utafiti",
              "Kunyakua mawazo ya wengine bila kutaja",
              "Kusoma riwaya bila kutambua dhamira kuu",
            ],
            realLifeLink:
              "Uchambuzi wa fasihi na utafiti ni stadi muhimu za KCSE na chuo kikuu.",
            diagrams: [kusomaTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Rejea",
              statement:
                "Jina la mwandishi, mwaka, kichwa, mchapishaji, mahali.",
            },
            {
              kind: "principle",
              title: "Uchanganuzi wa fasihi",
              statement: "Tambua vipengee na uhusishe na lengo la mwandishi.",
            },
            {
              kind: "principle",
              title: "Uaminifu wa vyanzo",
              statement:
                "Taja kila chanzo ulichoza ili kuepuka wizi wa kiakili.",
            },
          ],
          questions: [
            vq({
              key: "swa11-kusoma-11",
              difficulty: "foundation",
              prompt:
                "Ni vipengee gani vitatu vya shairi unavyoweza kuchambua?",
              answer: mcq(
                [
                  "Jina, miji, nchi",
                  "Mizani, vina, maudhui",
                  "Mwaka, mchapishaji, idadi ya kurasa",
                  "Sauti, maelezo, matamshi",
                ],
                1,
              ),
              finalAnswer: "Mizani, vina na maudhui",
              steps: [
                s(
                  "Kumbuka vipengee vya shairi",
                  "Mizani, vina, maudhui.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "swa11-kusoma-12",
              difficulty: "foundation",
              prompt:
                "Ni vipengee gani vya fasihi vinavyohusishwa na mahali pa matukio?",
              answer: mcq(["Wahusika", "Mandhari", "Dhamira", "Muundo"], 1),
              finalAnswer: "Mandhari",
              steps: [s("Tambua تعريف", "Mandhari = mahali.", "B1")],
            }),
            vq({
              key: "swa11-kusoma-13",
              difficulty: "standard",
              prompt:
                "Taja vipengee vitatu vinavyohitajika katika rejea sahihi.",
              answer: text(
                "jina la mwandishi, mwaka wa kuchapishwa, jina la kazi",
                "mwandishi, mwaka, kichwa",
              ),
              finalAnswer:
                "Jina la mwandishi, mwaka, jina la kazi na mchapishaji",
              steps: [s("Toa vipengee", "Mwandishi, mwaka, kichwa.", "M1")],
            }),
            vq({
              key: "swa11-kusoma-14",
              difficulty: "standard",
              prompt: "Eleza faida mbili za kutaja vyanzo katika utafiti.",
              answer: text(
                "huonyesha uaminifu; humpa msomaji fursa ya kuthibitisha na kupata chanzo zaidi",
                "uaminifu na uwazi",
              ),
              finalAnswer:
                "Huonyesha uaminifu na humpa msomaji njia ya kuthibitisha",
              steps: [
                s("Faida ya kwanza", "Uaminifu.", "B1"),
                s("Faida ya pili", "Uthibitishaji.", "B1"),
              ],
            }),
            vq({
              key: "swa11-kusoma-15",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi: 'Riwaya ya 'Wicked Walk' na David Maillu inazungumzia ukoloni.' Tambua makosa mawili na urekebishe.",
              answer: text(
                "kosa: jina la kitabu liko ndani ya alama; rekebisha: Riwaya ya Wicked Walk na David Maillu inazungumzia ukoloni.",
                "ondoa alama za ndani na weka jina la kitabu vizuri",
              ),
              finalAnswer:
                "Andika jina la kitabu bila alama za ndani na weka mwandishi kwa usahihi",
              steps: [
                s("Tambua makosa", "Alama na mpangilio.", "M1"),
                s("Rekebisha", "Sentensi sahihi.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
