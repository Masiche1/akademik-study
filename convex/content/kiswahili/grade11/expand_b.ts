import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 11 — expansion strand B.
 * Inashughulikia mada MPYA zisizojitokeza kwenye nyuzi tano zilizopo
 * (Fasihi — ushairi tu; Sarufi — nyakati na hali tu; Insha;
 * Kusikiliza na Kuzungumza; Kusoma):
 * uchambuzi wa riwaya na hadithi, tamthilia na fasihi simulizi,
 * vinyume/vivumishi/viongezi, kauli za vitenzi, uakifishaji na umbo
 * la herufi, na ufasaha wa lugha na msamiati.
 * Funguo za maswali zinaanza na "k11b-" ili ziwe za kipekee kabisa. */

/* ------------------------------------------------------------------ */
/* Sehemu za pamoja                                                   */
/* ------------------------------------------------------------------ */

const vipengeleRiwaya = table(
  ["Kipengele", "Maana", "Mfano"],
  [
    [
      "Wahusika",
      "Watu wanaosimuliwa",
      "Ngumi na mkewe katika Riwaya ya Kamusi",
    ],
    ["Ploti", "Mpangilio wa matukio", "Matukio ya kuvuna na kuuza nafaka"],
    [
      "Mandhari",
      "Mahali na wakati",
      "Kijiji cha Kenya wakati wa maafa ya njaa",
    ],
    ["Mtindo", "Lugha na mbinu za uandishi", "Lugha ya kishairi na mafumbo"],
    ["Maudhui/Dhamira", "Ujumbe wa mwandishi", "Umuhimu wa kujitegemea"],
  ],
  "Vipengele vya riwaya na hadithi",
);

const mtiririkoRiwaya = flow(
  "Mpangilio wa ploti ya riwaya",
  [
    ["Utangulizi", "Mandhari, wakati na wahusika huanzishwa.", "people"],
    [
      "Mgogoro",
      "Shida au mgogoro unapata izo; wahusika huanza kutatiza.",
      "warning",
    ],
    ["Kilele", "Mgogoro unapogeza kileleni; matokeo makubwa hutokea.", "cog"],
    ["Kusuluhishwa", "Matatizo husuluhishwa na hadithi inafungwa.", "check"],
  ],
  { caption: "Riwaya hufuata mpangilio huu wa ploti." },
);

const plotiMapema = passage(
  "prose",
  [
    "Kijiji cha Mwembemba kilipata mvua kubwa kama milele. Mkulima Mzee Juma aliamua kupanda mpunga mdomoni mwa mto. Alipovuna, mazao yalikuwa mengi mno. Juma alichanganya mpunga na makapi, akauza kwenye soko la kufuatilia bei.",
    "Juma alidumu kuhusika na kilimo cha mpunga. Baada ya miaka michache, kijiji chote kilijikita katika kilimo na uchumi uliongezeka. Watu walimkaribu Juma na kumtaja kama kiongozi wa kilimo.",
    "Hatimaye Juma alikufa, lakini kilimo cha mpunga kiliendelea kikimshukuru kijiji chote. Wazazi wake walimhimiza fundi wa kijiji aandike hadithi ya maisha yake ili kujifunza mambo.",
  ],
  { title: "Kifungu cha ufahamu: Kilimo cha mpunga", caption: "Riwaya fupi." },
);

const vipengeleTamthilia = table(
  ["Kipengele", "Maana", "Mfano"],
  [
    ["Mazungumzo", "Maneno ya wahusika", "Mwalimu: 'Fanya kazi kwa bidii.'"],
    ["Matukio", "Mpangilio wa kilichotokea", "Wanafunzi kutulia darasani"],
    ["Maelezo ya ishara", "Dalili za mwili na mandhari", "(Anainua mkono)"],
    ["Matokezi", "Hali ya mwisho", "Wanafunzi wakifieruka baadaye"],
  ],
  "Vipengele vya tamthilia",
);

const fasihiSimulizi = table(
  ["Aina", "Maana", "Mfano"],
  [
    ["Methali", "Maneno mafupi yenye hekima", "Haraka haraka haina baraka"],
    [
      "Vitendawili",
      "Maswali yanayochanganya fikra",
      "Na mjinga, na mjinga, huishi bure",
    ],
    ["Misemo", "Visehivyo vya maneno", "Kuwasha moto"],
    [
      "Hadithi za jadi",
      "Hadithi za kale za jamii",
      "Hadithi za mizimu na mababu",
    ],
  ],
  "Aina za fasihi simulizi",
);

const vinyumeTable = table(
  ["Kivumishi", "Umilikaji", "Mfano"],
  [
    ["-angu", "Kwanza mtu", "kitabu changu, mkono wangu"],
    ["-ako", "Mtu wa pili", "kitabu chako, mkono wako"],
    ["-ake", "Mtu wa tatu", "kitabu chake, mkono wake"],
    ["-etu", "Wetu (pl.)", "kitabu chetu, mkono wetu"],
    ["-enu", "Nyinyi", "kitabu chenu, mkono wenu"],
    ["-ao", "Wao", "kitabu chao, mkono wao"],
  ],
  "Vinyume vya umilikaji",
);

const vivumishiTable = table(
  ["Kivumishi", "Kazi", "Mfano"],
  [
    ["-a", "Umilikaji", "kitabu cha Juma, nguo ya miraa"],
    ["-i", "Umilikaji", "nguo ya kike, kitabu cha kike"],
    ["-u", "Umilikaji", "nguo ya kiume, kitabu cha kiume"],
    ["-o", "Umilikaji", "nguo ya kiatu, kitabu cha kiatu"],
    ["-e", "Umilikaji", "nguo ya kijiti, kitabu cha kijiti"],
  ],
  "Vivumishi vya umilikaji",
);

const kauliTable = table(
  ["Kauli", "Kiambishi", "Mfano", "Maana"],
  [
    ["Halisi", "-sh-", "Anasoma", "Mhusika anaifanya kitendo kwa hiari"],
    ["Tendeko", "-w-", "Anasomwa", "Mhusika anafanywa kitendo na mwingine"],
    [
      "Tendwa",
      "-w- + -i/-e-",
      "Alisomewa",
      "Kitendo kinamwagilia mhusika kwa faida yake",
    ],
    [
      "Kutendeka",
      "-k-e-a",
      "Kazi inafanyika",
      "Kitendo kinafanyika bila shinikizo",
    ],
    [
      "Kutendwa",
      "-isha/-esha",
      "Alimfanyisha",
      "Mhusika anamfanya mwingine afanye",
    ],
  ],
  "Kauli za vitenzi",
);

const uakifishajiTable = table(
  ["Alama", "Jina", "Matumizi"],
  [
    [".", "Nukta", "Mwisho wa sentensi"],
    [",", "Koma", "Kupumzisha au kutenganisha"],
    ["?", "Swali", "Mwisho wa swali"],
    ["!", "Mshangao", "Mwisho wa mshangao"],
    [":", "Nukta mawili", "Orodha au maelezo yanayofuata"],
    [";", "Nukta wakuu", "Kutenganisha sentensi zinazofungamana"],
    ['" "', "Alama za nukuu", "Maneno yaliyosemwa"],
    ["' '", "Alama ya herufi", "Ufupisho au umiliki"],
  ],
  "Alama kuu za uakifishaji",
);

const herufiTable = table(
  ["Kisorio", "Herufi Kubwa", "Herufi Ndogo", "Mfano"],
  [
    ["Mwanzo wa sentensi", "Ndiyo", "Ndiyo", "Wanafunzi wamesoma."],
    ["Jina la mtu", "Ndiyo", "Ndiyo", "Amina na Juma"],
    ["Jina la mahali", "Ndiyo", "Ndiyo", "Nairobi na Kisumu"],
    ["Baada ya nukta", "Ndiyo", "Ndiyo", "Zamani. Sasa"],
    ["Baada ya koma", "Hapana", "Hapana", "Alisoma, akafurahi"],
    ["Ndani ya sentensi", "Hapana", "Ndiyo", "Mwalimu alisoma kitabu"],
  ],
  "Matumizi ya herufi kubwa na ndogo",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Fasihi — Riwaya, Hadithi, Tamthilia, Fasihi Simulizi  */
/* ------------------------------------------------------------------ */

export const kiswahili11ExpandB: StrandSeed = {
  slug: "fasihi-maendelezo",
  title: "Fasihi na Matumizi ya Lugha — Maendelezo",
  subStrands: [
    {
      slug: "fasihi-riwaya-hadithi-tamthilia",
      title: "Riwaya, Hadithi, Tamthilia na Fasihi Simulizi",
      description:
        "Chambua vipengele vya riwaya, hadithi, tamthilia na fasihi simulizi kwa usahihi.",
      concepts: [
        makeConcept({
          slug: "uchambuzi-wa-riwaya-na-hadithi",
          title: "Uchambuzi wa riwaya na hadithi",
          summary:
            "Tambua vipengele vya riwaya na hadithi: wahusika, ploti, mandhari, mtindo na maudhui.",
          lesson: {
            objectives: [
              "Kueleza vipengele vya riwaya na hadithi",
              "Kuchambua ploti na wahusika wa riwaya",
              "Kutambua dhamira na mtindo wa riwaya",
            ],
            explanation: [
              "Riwaya na hadithi ni kazi za fasihi za simuli. Zina vipengele vikuu: wahusika, ploti, mandhari, mtindo na maudhui (au dhamira). Wahusika ni watu wanaosimuliwa; ploti ni mpangilio wa matukio unaosukuma hadithi; mandhari ni mahali na wakati.",
              "Ploti ya riwaya hupita kwa hatua: utangulizi (mwanzoni), msukumo wa ploti (matatizo huanza), kilele (matatizo makubwa) na kusuluhishwa (hitimisho). Riwaya ndefu hupiga hatua hizi kwa vipindi, ilhali hadithi fupi hupiga hatua kwa matukio machache.",
              "Mtindo wa riwaya ni lugha na mbinu za uandishi zinazotofautisha mwandishi. Baadhi hutumia metafora na hadithi za ndani; wengine hutumia lahaja na misemo ya kienyeji.",
              "Maudhui ni ujumbe mkuu unaotokana na riwaya — mathsomo? (mfano: ukoloni, uhuru, malezi, ukuaji). Uchambuzi mzuri hutambua vipengele hivi na kuhusisha na dhamira.",
            ],
            keyFacts: [
              {
                title: "Wahusika",
                statement: "Watu wanaosimuliwa katika riwaya.",
              },
              {
                title: "Ploti",
                statement: "Mpangilio wa matukio unaosukuma hadithi.",
              },
              { title: "Mandhari", statement: "Mahali na wakati ya matukio." },
              { title: "Dhamira", statement: "Ujumbe au lengo la mwandishi." },
              { title: "Mtindo", statement: "Lugha na mbinu za uandishi." },
            ],
            workedExample: {
              problem:
                "Riwaya ya 'Kamusi ya Kiswahili' ya Euphrase Kezilahabi inazungumzia nini? Tambua dhamira.",
              steps: [
                "Riwaya inaeleza maisha ya wahusika katika jamii ya Afrika.",
                "Wahusika wanakumbwa na ukoloni na ukombozi.",
                "Dhamira ni ukombozi wa kiakili na la kiroho.",
              ],
              answer: "Dhamira ni ukombozi wa kiakili na la kiroho",
            },
            commonMistakes: [
              "Kuchanganya riwaya na hadithi fupi",
              "Kusimulia hadithi badala ya kuchambua vipengele",
              "Kushindwa kutambua dhamira kuu",
              "Kusoma bila kutambua mtindo wa mwandishi",
            ],
            realLifeLink:
              "Riwaya za Kiswahili kama 'Ngaahika Ndeenda' na 'Ni Kweli Bwana Harusi' hufundisha maadili na kukabiliana na matatizo ya jamii.",
            diagrams: [vipengeleRiwaya, mtiririkoRiwaya, plotiMapema],
          },
          principles: [
            {
              kind: "definition",
              title: "Riwaya",
              statement:
                "Kazi ya fasihi ya simuli ndefu yenye ploti, wahusika na mandhari.",
            },
            {
              kind: "convention",
              title: "Uchambuzi",
              statement:
                "Uchambuzi unahusu vipengele, si kusimulia hadithi nzima.",
            },
          ],
          questions: [
            q1(
              "k11b-riwaya-01",
              "foundation",
              "Riwaya ni kazi gani ya fasihi?",
              mcq(
                [
                  "Kazi ya ushairi",
                  "Kazi ya simuli ndefu",
                  "Kazi ya barua",
                  "Kazi ya uigizaji",
                ],
                1,
              ),
              "Kazi ya simuli ndefu",
              ["Riwaya ni hadithi ndefu inayosomwa."],
            ),
            q1(
              "k11b-riwaya-02",
              "foundation",
              "Wahusika katika riwaya ni:",
              mcq(
                [
                  "Watu wanaosomwa riwaya",
                  "Watu wanaosimuliwa katika riwaya",
                  "Watu wanaoandika riwaya",
                  "Watu wanaohudhuria tamthilia",
                ],
                1,
              ),
              "Watu wanaosimuliwa katika riwaya",
              ["Wahusika ni watu kwenye riwaya."],
            ),
            q1(
              "k11b-riwaya-03",
              "foundation",
              "Ploti katika riwaya ni:",
              mcq(
                [
                  "Idadi ya sura",
                  "Mpangilio wa matukio",
                  "Jina la mwandishi",
                  "Mandhari ya riwaya",
                ],
                1,
              ),
              "Mpangilio wa matukio",
              ["Ploti ni mpangilio wa matukio."],
            ),
            q1(
              "k11b-riwaya-04",
              "foundation",
              "Mandhari katika riwaya ni:",
              mcq(
                [
                  "Wahusika na matukio",
                  "Mahali na wakati",
                  "Dhamira na ujumbe",
                  "Lugha na mtindo",
                ],
                1,
              ),
              "Mahali na wakati",
              ["Mandhari ni mahali na wakati."],
            ),
            q1(
              "k11b-riwaya-05",
              "foundation",
              "Dhamira ya riwaya ni:",
              mcq(
                [
                  "Ujumbe au lengo la mwandishi",
                  "Jumla ya wahusika",
                  "Mpangilio wa matukio",
                  "Idadi ya sura",
                ],
                0,
              ),
              "Ujumbe au lengo la mwandishi",
              ["Dhamira ni ujumbe wa mwandishi."],
            ),
            bq({
              key: "k11b-riwaya-06",
              difficulty: "foundation",
              prompt: "Taja vipengele vitatu vya riwaya.",
              answer: text([
                "wahusika",
                "ploti",
                "mandhari",
                "mtindo",
                "maudhui",
              ]),
              finalAnswer: "Wahusika, ploti na mandhari (au mtindo, maudhui)",
              steps: [
                [
                  "Wahusika ni watu wanaosimuliwa",
                  "Taja kipengele cha kwanza",
                  "A1",
                ],
                [
                  "Ploti ni mpangilio wa matukio",
                  "Taja kipengele cha pili",
                  "A1",
                ],
                [
                  "Mandhari ni mahali na wakati",
                  "Taja kipengele cha tatu",
                  "A1",
                ],
              ],
              notes: ["Vipengele vingine ni mtindo na maudhui."],
            }),
            q1(
              "k11b-riwaya-07",
              "foundation",
              "Mtindo wa riwaya unahusu:",
              mcq(
                [
                  "Lugha na mbinu za uandishi",
                  "Wahusika pekee",
                  "Idadi ya sura",
                  "Mandhari pekee",
                ],
                0,
              ),
              "Lugha na mbinu za uandishi",
              ["Mtindo ni lugha na mbinu za uandishi."],
            ),
            q1(
              "k11b-riwaya-08",
              "foundation",
              "Hatua ya kwanza ya ploti ya riwaya ni:",
              mcq(["Kilele", "Utangulizi", "Kusuluhishwa", "Msukumo"], 1),
              "Utangulizi",
              ["Riwaya huanza na utangulizi."],
            ),
            q1(
              "k11b-riwaya-09",
              "foundation",
              "Kilele cha ploti ni:",
              mcq(
                [
                  "Mwanzoni mwa riwaya",
                  "Mahali patakatifu pa matukio",
                  "Mwisho wa riwaya",
                  "Kipengele cha mtindo",
                ],
                1,
              ),
              "Mahali patakatifu pa matukio",
              ["Kilele ni sehemu kuu ya ploti."],
            ),
            q1(
              "k11b-riwaya-10",
              "standard",
              "Tofauti kati ya riwaya na hadithi fupi ni:",
              mcq(
                [
                  "Riwaya ni ndefu zaidi ya hadithi",
                  "Hadithi ni ndefu zaidi ya riwaya",
                  "Zote ni sawa",
                  "Riwaya haina ploti",
                ],
                0,
              ),
              "Riwaya ni ndefu zaidi ya hadithi",
              ["Riwaya ni ndefu; hadithi ni fupi."],
            ),
            q1(
              "k11b-riwaya-11",
              "standard",
              "Ngumi na mkewe katika Riwaya ya Kamusi ni:",
              mcq(
                [
                  "Wahusika wa riwaya",
                  "Wachambuzi wa riwaya",
                  "Wandiko wa riwaya",
                  "Wagonjwa wa riwaya",
                ],
                0,
              ),
              "Wahusika wa riwaya",
              ["Ngumi na mkewe ni wahusika wa Riwaya ya Kamusi."],
            ),
            bq({
              key: "k11b-riwaya-12",
              difficulty: "standard",
              prompt: "Eleza hatua mbili za ploti ya riwaya.",
              answer: text([
                "utangulizi na msukumo",
                "kifungu na kilele",
                "mwili na hitimisho",
              ]),
              finalAnswer: "Utangulizi na msukumo (au kilele, kusuluhishwa)",
              steps: [
                ["Utangulizi huanzisha mandhari", "Hatua ya kwanza", "B1"],
                ["Msukumo huleta matukio", "Hatua ya pili", "B1"],
              ],
              notes: ["Hatua nyingine ni kilele na kusuluhishwa."],
            }),
            bq({
              key: "k11b-riwaya-13",
              difficulty: "standard",
              prompt: "Eleza jukumu la mandhari katika riwaya.",
              answer: text([
                "huweka mahali na wakati",
                "huweka mahali na wakati ya matukio",
              ]),
              finalAnswer: "Mandhari huweka mahali na wakati ya matukio.",
              steps: [
                ["Mandhari ni mahali na wakati", "Eleza maana", "B1"],
                ["Mandhari husaidia fahamu", "Eleza jukumu", "A1"],
              ],
            }),
            q1(
              "k11b-riwaya-14",
              "standard",
              "Dhamira ya riwaya hupatikana vipi?",
              mcq(
                [
                  "Katika jina la riwaya",
                  "Kwa kuchambua vipengele vyake",
                  "Katika frontispiece",
                  "Katika jedwali la maudhui",
                ],
                1,
              ),
              "Kwa kuchambua vipengele vyake",
              ["Dhamira huonekana kupitia vipengele."],
            ),
            bq({
              key: "k11b-riwaya-15",
              difficulty: "standard",
              prompt: "Taja na eleza vipengele viwili vya riwaya.",
              answer: text([
                "wahusika",
                "ploti",
                "mandhari",
                "mtindo",
                "maudhui",
              ]),
              finalAnswer: "Wahusika na ploti (au mandhari, mtindo, maudhui)",
              steps: [
                ["Wahusika ni watu wanaosimuliwa", "Taja wahusika", "A1"],
                ["Ploti ni mpangilio wa matukio", "Taja ploti", "A1"],
              ],
            }),
            q1(
              "k11b-riwaya-16",
              "standard",
              "Hadi ya Jamali katika Riwaya ya Masala ni:",
              mcq(
                [
                  "Mhusika wa riwaya",
                  "Mwandishi wa riwaya",
                  "Mchapishaji wa riwaya",
                  "Mhusika wa hadithi fupi",
                ],
                0,
              ),
              "Mhusika wa riwaya",
              ["Hadi ni mhusika wa Riwaya ya Masala."],
            ),
            bq({
              key: "k11b-riwaya-17",
              difficulty: "standard",
              prompt:
                "Changanua kifungu: 'Juma alilima na kuvuna mazao mengi.' Je, ni kipengele gani cha riwaya?",
              answer: text(["ploti", "matukio", "wahusika"]),
              finalAnswer: "Matukio ya ploti",
              steps: [
                ["Kifungu kinaeleza matukio", "Tambua matukio", "M1"],
                ["Matukio ni sehemu ya ploti", "Toa jibu", "A1"],
              ],
            }),
            q1(
              "k11b-riwaya-18",
              "standard",
              "Riwaya ya 'Ngugi wa Thiong'o' inatumia lugha gani?",
              mcq(
                [
                  "Kiswahili tu",
                  "Kiingereza na Kiswahili",
                  "Kikuyu na Kiswahili",
                  "Kiingereza tu",
                ],
                1,
              ),
              "Kiingereza na Kiswahili",
              ["Ngugi anatumia Kiingereza na Kiswahili."],
            ),
            bq({
              key: "k11b-riwaya-19",
              difficulty: "standard",
              prompt:
                "Eleza tofauti kati ya riwaya na hadithi fupi kwa vipengele viwili.",
              answer: text([
                "riwaya ni ndefu; hadithi ni fupi",
                "riwaya ina ploti ndefu; hadithi ina ploti fupi",
              ]),
              finalAnswer:
                "Riwaya ni ndefu na ina ploti ndefu; hadithi ni fupi na ina ploti fupi.",
              steps: [
                ["Riwaya ni ndefu", "Eleza tofauti ya urefu", "A1"],
                ["Hadithi ni fupi", "Eleza tofauti ya ploti", "A1"],
              ],
            }),
            q1(
              "k11b-riwaya-20",
              "advanced",
              "Kwa nini uchambuzi wa riwaya unahitaji kielewa cha dhamira?",
              text([
                "kwa sababu dhamira huonyesha lengo la mwandishi",
                "kwa sababu dhamira huonyesha lengo la mwandishi na ujumbe",
              ]),
              "kwa sababu dhamira huonyesha lengo la mwandishi na ujumbe",
              ["Dhamira ni muhimu katika uchambuzi."],
            ),
            q1(
              "k11b-riwaya-21",
              "advanced",
              "Mtindo wa riwaya unatumika kuonyesha nini?",
              mcq(
                [
                  "Idadi ya wahusika",
                  "Lugha na mbinu za uandishi",
                  "Mandhari pekee",
                  "Mwaka wa kuandikwa",
                ],
                1,
              ),
              "Lugha na mbinu za uandishi",
              ["Mtindo ni lugha na mbinu za uandishi."],
            ),
            bq({
              key: "k11b-riwaya-22",
              difficulty: "advanced",
              prompt:
                "Changanua riwaya fupi na tofautisha na hadithi fupi kwa sifa mbili.",
              answer: text([
                "riwaya ni ndefu na ina ploti ndefu; hadithi ni fupi na ina ploti fupi",
                "riwaya ina mishipa; hadithi ina ploti fupi",
              ]),
              finalAnswer:
                "Riwaya ni ndefu na ina ploti ndefu; hadithi ni fupi na ina ploti fupi.",
              steps: [
                ["Riwaya ni ndefu", "Tambua sifa ya riwaya", "B1"],
                ["Hadithi ni fupi", "Tambua sifa ya hadithi", "A1"],
              ],
            }),
            bq({
              key: "k11b-riwaya-23",
              difficulty: "advanced",
              prompt: "Eleza mchango wa ploti katika riwaya. Tumia mifano.",
              answer: text([
                "ploti huendesha hadithi na kuleta hisia",
                "ploti huleta mwelekeo na kusukuma hadithi",
              ]),
              finalAnswer:
                "Ploti huendesha hadithi na kuleta hisia na mwelekeo.",
              steps: [
                ["Ploti huendesha hadithi", "Tambua kazi ya ploti", "B1"],
                ["Ploti huleta hisia", "Eleza mchango", "A1"],
              ],
            }),
            q1(
              "k11b-riwaya-24",
              "advanced",
              "Riwaya ya 'Kamusi ya Kiswahili' inatumia mtindo gani?",
              mcq(
                [
                  "Mtindo wa kisasa",
                  "Mtindo wa kihistoria",
                  "Mtindo wa kiimbo",
                  "Mtindo wa shairi",
                ],
                0,
              ),
              "Mtindo wa kisasa",
              ["Riwaya ya Kamusi inatumia mtindo wa kisasa."],
            ),
          ],
        }),
        makeConcept({
          slug: "tamthilia-na-fasihi-simulizi",
          title: "Tamthilia na fasihi simulizi",
          summary:
            "Chambua tamthilia na fasihi simulizi: methali, vitendawili, misemo na hadithi za jadi.",
          lesson: {
            objectives: [
              "Kueleza vipengele vya tamthilia",
              "Kueleza aina za fasihi simulizi",
              "Kutofautisha tamthilia na riwaya",
            ],
            explanation: [
              "Tamthilia ni kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira. Vipengele vyake ni mazungumzo, matukio, maelezo ya ishara na matokeo. Tofauti na riwaya inayosomwa kimya, tamthilia huonekana na kusikika.",
              "Mazungumzo ni maneno ya wahusika; matukio ni mpangilio wa matukio yanayotokea; maelezo ya ishara ni dalili za mwili na mandhari; matokeo ni hali ya mwisho.",
              "Fasihi simulizi ni fasihi inayosimuliwa na kuhadithiwa kwa mdomo, siandikwa. Aina zake ni methali, vitendawili, misemo na hadithi za jadi. Fasihi simulizi hutumia lugha ya meno na ishara za mwili.",
              "Methali ni maneno mafupi yenye hekima; vitendawili ni maswali yanayochanganya fikra; misemo ni visehivyo vya maneno; hadithi za jadi ni hadithi za kale za jamii.",
            ],
            keyFacts: [
              {
                title: "Tamthilia",
                statement: "Kazi inayosimuliwa kwa uigizaji.",
              },
              { title: "Mazungumzo", statement: "Maneno ya wahusika." },
              { title: "Matukio", statement: "Mpangilio wa matukio." },
              {
                title: "Fasihi simulizi",
                statement: "Fasihi inayosimuliwa na kuhadithiwa.",
              },
              { title: "Methali", statement: "Maneno mafupi yenye hekima." },
            ],
            workedExample: {
              problem:
                "Tamthilia ina:'Mwalimu: Ndugu wanafunzi, tufanye kazi kwa bidii.' Je, ni kipengele gani cha tamthilia?",
              steps: [
                "Maneno hayo ni ya mhusika.",
                "Huo ni kipengele cha mazungumzo.",
              ],
              answer: "Mazungumzo",
            },
            commonMistakes: [
              "Kuchanganya tamthilia na riwaya",
              "Kushauri methali bila kuelewa maana",
              "Kusahau muundo wa tamthilia",
              "Kushindwa kutofautisha misemo na methali",
            ],
            realLifeLink:
              "Tamthilia za shule na tamthilia za televisheni hufundisha maadili; methali na misemo hutumika katika mazungumzo ya kila siku.",
            diagrams: [vipengeleTamthilia, fasihiSimulizi],
          },
          principles: [
            {
              kind: "definition",
              title: "Tamthilia",
              statement:
                "Kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira.",
            },
            {
              kind: "convention",
              title: "Fasihi simulizi",
              statement: "Fasihi inayosimuliwa na kuhadithiwa kwa mdomo.",
            },
          ],
          questions: [
            q1(
              "k11b-tamthilia-01",
              "foundation",
              "Tamthilia ni kazi gani ya fasihi?",
              mcq(
                [
                  "Kazi ya kusomwa kimya",
                  "Kazi ya uigizaji mbele ya hadhira",
                  "Kazi ya kuandika barua",
                  "Kazi ya utengenezaji wa kamusi",
                ],
                1,
              ),
              "Kazi ya uigizaji mbele ya hadhira",
              ["Tamthilia huigizwa mbele ya hadhira."],
            ),
            q1(
              "k11b-tamthilia-02",
              "foundation",
              "Vipengele vya tamthilia ni:",
              text([
                "mazungumzo, matukio, maelezo ya ishara na matokeo",
                "mazungumzo, matukio na maelezo ya ishara",
                "vipengele vyote vitatu",
              ]),
              "mazungumzo, matukio, maelezo ya ishara na matokeo",
              ["Tamthilia ina vipengele hivi."],
            ),
            q1(
              "k11b-tamthilia-03",
              "foundation",
              "Mazungumzo katika tamthilia ni:",
              mcq(
                [
                  "Maneno ya wahusika",
                  "Maelezo ya mandhari",
                  "Vitendawili",
                  "Methali",
                ],
                0,
              ),
              "Maneno ya wahusika",
              ["Mazungumzo ni maneno ya wahusika."],
            ),
            q1(
              "k11b-tamthilia-04",
              "foundation",
              "Matukio katika tamthilia ni:",
              mcq(
                [
                  "Mpangilio wa matukio",
                  "Vitendawili",
                  "Methali",
                  "Maelezo ya ishara",
                ],
                0,
              ),
              "Mpangilio wa matukio",
              ["Matukio ni mpangilio wa matukio."],
            ),
            q1(
              "k11b-tamthilia-05",
              "foundation",
              "Fasihi simulizi ni:",
              mcq(
                [
                  "Fasihi ya kuandika",
                  "Fasihi inayosimuliwa na kuhadithiwa",
                  "Fasihi ya kutunga mashairi",
                  "Fasihi ya kuandika barua",
                ],
                1,
              ),
              "Fasihi inayosimuliwa na kuhadithiwa",
              ["Fasihi simulizi ni ya mdomo."],
            ),
            bq({
              key: "k11b-tamthilia-06",
              difficulty: "foundation",
              prompt: "Taja vipengele vitatu vya tamthilia.",
              answer: text([
                "mazungumzo",
                "matukio",
                "maelezo ya ishara",
                "matokeo",
              ]),
              finalAnswer: "Mazungumzo, matukio na maelezo ya ishara",
              steps: [
                ["Mazungumzo ni maneno ya wahusika", "Taja mazungumzo", "A1"],
                ["Matukio ni mpangilio wa matukio", "Taja matukio", "A1"],
                [
                  "Maelezo ya ishara ni dalili za mwili",
                  "Taja maelezo ya ishara",
                  "A1",
                ],
              ],
            }),
            q1(
              "k11b-tamthilia-07",
              "foundation",
              "Methali ni:",
              mcq(
                [
                  "Maswali yanayochanganya fikra",
                  "Maneno mafupi yenye hekima",
                  "Visehivyo vya maneno",
                  "Hadithi za kale",
                ],
                1,
              ),
              "Maneno mafupi yenye hekima",
              ["Methali ni maneno mafupi yenye hekima."],
            ),
            q1(
              "k11b-tamthilia-08",
              "foundation",
              "Vitendawili ni:",
              mcq(
                [
                  "Maneno mafupi yenye hekima",
                  "Maswali yanayochanganya fikra",
                  "Visehivyo vya maneno",
                  "Hadithi za kale",
                ],
                1,
              ),
              "Maswali yanayochanganya fikra",
              ["Vitendawili ni maswali yanayochanganya fikra."],
            ),
            q1(
              "k11b-tamthilia-09",
              "foundation",
              "Misemo ni:",
              mcq(
                [
                  "Maneno mafupi yenye hekima",
                  "Visehivyo vya maneno",
                  "Maswali yanayochanganya fikra",
                  "Hadithi za kale",
                ],
                1,
              ),
              "Visehivyo vya maneno",
              ["Misemo ni visehivyo vya maneno."],
            ),
            q1(
              "k11b-tamthilia-10",
              "standard",
              "Tofauti kati ya tamthilia na riwaya ni:",
              mcq(
                [
                  "Tamthilia huigizwa; riwaya husomwa",
                  "Tamthilia ni ndefu zaidi",
                  "Riwaya haina wahusika",
                  "Tamthilia haina ploti",
                ],
                0,
              ),
              "Tamthilia huigizwa; riwaya husomwa",
              ["Tamthilia ni ya uigizaji; riwaya ni ya kusomwa."],
            ),
            bq({
              key: "k11b-tamthilia-11",
              difficulty: "standard",
              prompt: "Taja aina nne za fasihi simulizi.",
              answer: text([
                "methali",
                "vitendawili",
                "misemo",
                "hadithi za jadi",
              ]),
              finalAnswer: "Methali, vitendawili, misemo na hadithi za jadi",
              steps: [
                ["Methali ni maneno mafupi yenye hekima", "Taja methali", "A1"],
                [
                  "Vitendawili ni maswali yanayochanganya fikra",
                  "Taja vitendawili",
                  "A1",
                ],
                ["Misemo ni visehivyo vya maneno", "Taja misemo", "A1"],
                [
                  "Hadithi za jadi ni hadithi za kale",
                  "Taja hadithi za jadi",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "k11b-tamthilia-12",
              difficulty: "standard",
              prompt: "Eleza jukumu la maelezo ya ishara katika tamthilia.",
              answer: text([
                "huonyesha hisia na tabia za wahusika",
                "huonyesha hisia na kufafanua tabia",
              ]),
              finalAnswer:
                "Maelezo ya ishara huonyesha hisia na tabia za wahusika.",
              steps: [
                ["Maelezo ya ishara ni dalili za mwili", "Tambua maana", "B1"],
                ["Hujumlisha hisia na tabia", "Eleza jukumu", "A1"],
              ],
            }),
            q1(
              "k11b-tamthilia-13",
              "standard",
              "Maelezo ya ishara katika tamthilia ni:",
              mcq(
                [
                  "Dalili za mwili na mandhari",
                  "Maneno ya wahusika",
                  "Matukio ya ploti",
                  "Jina la mwandishi",
                ],
                0,
              ),
              "Dalili za mwili na mandhari",
              ["Maelezo ya ishara ni dalili za mwili na mandhari."],
            ),
            bq({
              key: "k11b-tamthilia-14",
              difficulty: "standard",
              prompt: "Tofautisha methali na vitendawili kwa sifa moja.",
              answer: text([
                "methali ni hekima; vitendawili ni maswali",
                "methali ni maneno mafupi yenye hekima; vitendawili ni maswali yanayochanganya fikra",
              ]),
              finalAnswer:
                "Methali ni hekima; vitendawili ni maswali yanayochanganya fikra.",
              steps: [
                ["Methali ni hekima", "Eleza methali", "A1"],
                ["Vitendawili ni maswali", "Eleza vitendawili", "A1"],
              ],
            }),
            q1(
              "k11b-tamthilia-15",
              "standard",
              "Hadithi za jadi ni:",
              mcq(
                [
                  "Hadithi za kisasa",
                  "Hadithi za kale za jamii",
                  "Hadithi za riwaya",
                  "Hadithi za tamthilia",
                ],
                1,
              ),
              "Hadithi za kale za jamii",
              ["Hadithi za jadi ni za kale."],
            ),
            bq({
              key: "k11b-tamthilia-16",
              difficulty: "standard",
              prompt: "Eleza muundo wa tamthilia kwa vipengele vitatu.",
              answer: text([
                "mazungumzo, matukio, maelezo ya ishara",
                "mazungumzo, matukio, matokeo",
              ]),
              finalAnswer: "Mazungumzo, matukio na maelezo ya ishara",
              steps: [
                ["Mazungumzo ni maneno ya wahusika", "Taja mazungumzo", "A1"],
                ["Matukio ni mpangilio", "Taja matukio", "A1"],
              ],
            }),
            q1(
              "k11b-tamthilia-17",
              "standard",
              "Tamthilia hutoa fursa ya nini?",
              mcq(
                [
                  "Kuandika barua",
                  "Kujifunza maadili",
                  "Kusoma riwaya",
                  "Kuandika mashairi",
                ],
                1,
              ),
              "Kujifunza maadili",
              ["Tamthilia hufundisha maadili."],
            ),
            bq({
              key: "k11b-tamthilia-18",
              difficulty: "standard",
              prompt: "Toa mfano wa methali na eleza maana yake.",
              answer: text([
                "Haraka haraka haina baraka — kufanya haraka hufanya makosa",
                "Mfano wowote wa methali sahihi",
              ]),
              finalAnswer: "Mfano wowote wa methali sahihi na maana",
              steps: [
                ["Chagua methali sahihi", "Tambua methali", "B1"],
                ["Eleza maana", "Toa tafsiri", "A1"],
              ],
              notes: ["Kubali methali yoyote sahihi."],
            }),
            q1(
              "k11b-tamthilia-19",
              "advanced",
              "Kwa nini tamthilia inahitaji matukio?",
              text([
                "kwa sababu matukio huendesha ploti",
                "kwa sababu matukio huendesha ploti na kuleta hisia",
              ]),
              "kwa sababu matukio huendesha ploti na kuleta hisia",
              ["Matukio ni muhimu katika tamthilia."],
            ),
            q1(
              "k11b-tamthilia-20",
              "advanced",
              "Fasihi simulizi hutumia lugha gani?",
              mcq(
                [
                  "Lugha ya kisasa",
                  "Lugha ya meno na ishara za mwili",
                  "Lugha ya kuandika",
                  "Lugha ya kusoma",
                ],
                1,
              ),
              "Lugha ya meno na ishara za mwili",
              ["Fasihi simulizi hutumia lugha ya meno."],
            ),
            bq({
              key: "k11b-tamthilia-21",
              difficulty: "advanced",
              prompt:
                "Changanua tamthilia fupi: 'Mwalimu: Fanya kazi kwa bidii.' Je, ni kipengele gani?",
              answer: text(["mazungumzo", "maneno ya mhusika"]),
              finalAnswer: "Mazungumzo",
              steps: [
                ["Maneno ni ya mhusika", "Tambua mhusika", "B1"],
                ["Huo ni kipengele cha mazungumzo", "Toa jibu", "A1"],
              ],
            }),
            bq({
              key: "k11b-tamthilia-22",
              difficulty: "advanced",
              prompt: "Eleza mchango wa fasihi simulizi katika jamii.",
              answer: text([
                "hufundisha maadili na hekima",
                "hufundisha maadili na kuhifadhi utamaduni",
              ]),
              finalAnswer: "Hufundisha maadili na kuhifadhi utamaduni",
              steps: [
                [
                  "Fasihi simulizi hufundisha maadili",
                  "Tambua mchango wa kwanza",
                  "B1",
                ],
                ["Huhifadhi utamaduni", "Tambua mchango wa pili", "A1"],
              ],
            }),
            q1(
              "k11b-tamthilia-23",
              "advanced",
              "Methali 'Haraka haraka haina baraka' inamaanisha:",
              mcq(
                [
                  "Kufanya haraka ni vizuri",
                  "Kufanya haraka hufanya makosa",
                  "Kufanya polepole ni vibaya",
                  "Kufanya haraka ni lazima",
                ],
                1,
              ),
              "Kufanya haraka hufanya makosa",
              ["Methali hiyo inamaanisha haraka hufanya makosa."],
            ),
            q1(
              "k11b-tamthilia-24",
              "advanced",
              "Vitendawili vinatumika kuzoa nini?",
              mcq(
                ["Watu wazima", "Watoto na vijana", "Wazee pekee", "Watu wote"],
                1,
              ),
              "Watoto na vijana",
              ["Vitendawili hutumika kuzoa watoto."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "sarufi-vinyume-vivumishi-kauli",
      title: "Vinyume, Vivumishi, Viongezi na Kauli za Vitenzi",
      description:
        "Chambua vinyume, vivumishi, viongezi na kauli za vitenzi na matumizi yake.",
      concepts: [
        makeConcept({
          slug: "vinyume-vivumishi-viongezi",
          title: "Vinyume, vivumishi na viongezi",
          summary:
            "Eleza vinyume vya umilikaji, vivumishi vya umilikaji na viongezi katika Kiswahili.",
          lesson: {
            objectives: [
              "Kueleza vinyume vya umilikaji",
              "Kueleza vivumishi vya umilikaji",
              "Kueleza viongezi na matumizi yake",
            ],
            explanation: [
              "Vinyume ni vivumishi vya umilikaji vinavyoonyesha changu, chako, chake, chetu, chenu, chao. Vinyume ni pamoja na nomino: kitabu changu, mkono wangu, nywele zako.",
              "Vivumishi vya umilikaji ni -a, -i, -u, -o, -e vinavyoungana na nomino kuonyesha umiliki. Mfano: nguo ya kike (-i), nguo ya kiume (-u), nguo ya kiatu (-o).",
              "Viongezi ni viunganishi vinavyounganisha nomino na vitenzi au nomino nyingine. Viongezi ni: na, kwa, ya, la, katika, juu, chini, mbele, nyuma.",
              "Matumizi sahihi ya vinyume, vivumishi na viongezi ni muhimu katika Kiswahili sanifu. Kosa la kutumia -a badala ya -i hubadilisha maana.",
            ],
            keyFacts: [
              {
                title: "Vinyume",
                statement:
                  "Vivumishi vya umilikaji: -angu, -ako, -ake, -etu, -enu, -ao.",
              },
              {
                title: "Vivumishi",
                statement: "Vivumishi vya umilikaji: -a, -i, -u, -o, -e.",
              },
              {
                title: "Viongezi",
                statement: "Viunganishi kama na, kwa, ya, la.",
              },
              {
                title: "Matumizi",
                statement: "Vinyume na vivumishi huonyesha umiliki.",
              },
            ],
            workedExample: {
              problem:
                "Badilisha 'kitabu changu' kuwa umilikaji wa mtu wa pili.",
              steps: [
                "Vinyume -angu hubadilika kuwa -ako.",
                "Kitabu chako ni umilikaji wa mtu wa pili.",
              ],
              answer: "Kitabu chako",
            },
            commonMistakes: [
              "Kuchanganya vinyume na vivumishi",
              "Kusimulia vinyume visivyo sahihi",
              "Kusahau viongezi katika sentensi",
              "Kutumia -a badala ya -i",
            ],
            realLifeLink:
              "Vinyume na vivumishi hutumika katika mazungumzo ya kila siku na maandishi ya Kiswahili sanifu.",
            diagrams: [vinyumeTable, vivumishiTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Vinyume",
              statement:
                "Vivumishi vya umilikaji: -angu, -ako, -ake, -etu, -enu, -ao.",
            },
            {
              kind: "convention",
              title: "Vivumishi",
              statement: "Vivumishi vya umilikaji: -a, -i, -u, -o, -e.",
            },
            {
              kind: "principle",
              title: "Viongezi",
              statement: "Viunganishi vinavyounganisha nomino na vitenzi.",
            },
          ],
          questions: [
            q1(
              "k11b-vinyume-01",
              "foundation",
              "Vinyume ni:",
              mcq(
                [
                  "Vivumishi vya umilikaji",
                  "Vitenzi vya umiliki",
                  "Vivumishi vya wingi",
                  "Viunganishi",
                ],
                0,
              ),
              "Vivumishi vya umilikaji",
              ["Vinyume ni vivumishi vya umilikaji."],
            ),
            q1(
              "k11b-vinyume-02",
              "foundation",
              "Vinyume -angu inamaanisha:",
              mcq(["Wangu", "Yako", "Wake", "Wetu"], 0),
              "Wangu",
              ["-angu ni umilikaji wa kwanza."],
            ),
            q1(
              "k11b-vinyume-03",
              "foundation",
              "Vinyume -ako inamaanisha:",
              mcq(["Wangu", "Yako", "Wake", "Wetu"], 1),
              "Yako",
              ["-ako ni umilikaji wa pili."],
            ),
            q1(
              "k11b-vinyume-04",
              "foundation",
              "Vinyume -ake inamaanisha:",
              mcq(["Wangu", "Yako", "Wake", "Wetu"], 2),
              "Wake",
              ["-ake ni umilikaji wa tatu."],
            ),
            q1(
              "k11b-vinyume-05",
              "foundation",
              "Vinyume -etu inamaanisha:",
              mcq(["Wangu", "Yako", "Wake", "Wetu"], 3),
              "Wetu",
              ["-etu ni umilikaji wetu."],
            ),
            bq({
              key: "k11b-vinyume-06",
              difficulty: "foundation",
              prompt: "Taja vinyume vitatu vya umilikaji.",
              answer: text(["-angu", "-ako", "-ake", "-etu", "-enu", "-ao"]),
              finalAnswer: "-angu, -ako na -ake (au -etu, -enu, -ao)",
              steps: [
                ["Toa kinyume cha kwanza", "Mfano: -angu", "A1"],
                ["Toa kinyume cha pili", "Mfano: -ako", "A1"],
                ["Toa kinyume cha tatu", "Mfano: -ake", "A1"],
              ],
            }),
            q1(
              "k11b-vinyume-07",
              "foundation",
              "Vivumishi vya umilikaji ni:",
              mcq(
                [
                  "-a, -i, -u, -o, -e",
                  "-angu, -ako, -ake",
                  "-na, -la, -ya",
                  "-li, -ta, -na",
                ],
                0,
              ),
              "-a, -i, -u, -o, -e",
              ["Vivumishi vya umilikaji ni -a, -i, -u, -o, -e."],
            ),
            q1(
              "k11b-vinyume-08",
              "foundation",
              "Viongezi ni:",
              mcq(
                [
                  "Vivumishi vya umilikaji",
                  "Viunganishi vinavyounganisha nomino",
                  "Vinyume vya umilikaji",
                  "Vitenzi vya umiliki",
                ],
                1,
              ),
              "Viunganishi vinavyounganisha nomino",
              ["Viongezi ni viunganishi."],
            ),
            q1(
              "k11b-vinyume-09",
              "foundation",
              "Mfano wa vinyume ni:",
              mcq(["kitabu", "mkono", "kitabu changu", "mkono wake"], 2),
              "kitabu changu",
              ["Kitabu changu ni mfano wa vinyume."],
            ),
            q1(
              "k11b-vinyume-10",
              "standard",
              "Badilisha 'kitabu changu' kuwa umilikaji wa mtu wa pili.",
              text(["kitabu chako", "kitabu chako."]),
              "kitabu chako",
              ["-angu hubadilika kuwa -ako."],
            ),
            bq({
              key: "k11b-vinyume-11",
              difficulty: "standard",
              prompt: "Taja vinyume viwili vya umilikaji.",
              answer: text(["-angu", "-ako", "-ake", "-etu", "-enu", "-ao"]),
              finalAnswer: "-angu na -ako (au -ake, -etu, -enu, -ao)",
              steps: [
                ["-angu, -ako, -ake ni vinyume", "Tambua vinyume", "B1"],
                ["Jibu lolote viwili", "Toa vinyume viwili", "A1"],
              ],
            }),
            bq({
              key: "k11b-vinyume-12",
              difficulty: "standard",
              prompt: "Eleza tofauti kati ya vinyume na vivumishi.",
              answer: text([
                "vinyume ni -angu, -ako; vivumishi ni -a, -i, -u, -o, -e",
                "vinyume ni umilikaji; vivumishi ni -a, -i, -u, -o, -e",
              ]),
              finalAnswer:
                "Vinyume ni -angu, -ako, -ake; vivumishi ni -a, -i, -u, -o, -e.",
              steps: [
                ["Vinyume ni -angu, -ako, -ake", "Eleza vinyume", "A1"],
                ["Vivumishi ni -a, -i, -u, -o, -e", "Eleza vivumishi", "A1"],
              ],
            }),
            q1(
              "k11b-vinyume-13",
              "standard",
              "Ni kiongezi gani kinachounganisha 'Juma' na 'Amina' katika 'Juma na Amina'?",
              text(["na", "na."]),
              "na",
              ["'na' ni kiongezi kinachounganisha majina."],
            ),
            bq({
              key: "k11b-vinyume-14",
              difficulty: "standard",
              prompt: "Tofautisha vinyume na vivumishi kwa sifa moja.",
              answer: text([
                "vinyume ni -angu, -ako; vivumishi ni -a, -i, -u, -o, -e",
                "vinyume ni umilikaji; vivumishi ni -a, -i, -u, -o, -e",
              ]),
              finalAnswer:
                "Vinyume ni -angu, -ako; vivumishi ni -a, -i, -u, -o, -e.",
              steps: [
                ["Vinyume ni -angu, -ako", "Eleza vinyume", "A1"],
                ["Vivumishi ni -a, -i, -u, -o, -e", "Eleza vivumishi", "A1"],
              ],
            }),
            q1(
              "k11b-vinyume-15",
              "standard",
              "Vinyume -enu inamaanisha:",
              mcq(["Wangu", "Yako", "Wake", "Wenu"], 3),
              "Wenu",
              ["-enu ni umilikaji wenu."],
            ),
            bq({
              key: "k11b-vinyume-16",
              difficulty: "standard",
              prompt: "Eleza matumizi ya viongezi katika sentensi.",
              answer: text([
                "viongezi huunganisha nomino na vitenzi",
                "viongezi huunganisha nomino na vitenzi na nomino nyingine",
              ]),
              finalAnswer:
                "Viongezi huunganisha nomino na vitenzi na nomino nyingine.",
              steps: [
                ["Viongezi ni viunganishi", "Tambua viongezi", "B1"],
                ["Viongezi huunganisha nomino", "Eleza matumizi", "A1"],
              ],
            }),
            q1(
              "k11b-vinyume-17",
              "standard",
              "Mfano wa sentensi yenye viongezi ni:",
              mcq(
                ["Juma na Amina", "kitabu changu", "mkono wake", "nyumba yake"],
                0,
              ),
              "Juma na Amina",
              ["'na' ni kiongezi."],
            ),
            bq({
              key: "k11b-vinyume-18",
              difficulty: "standard",
              prompt: "Toa mfano wa sentensi inayotumia viongezi.",
              answer: text([
                "Juma na Amina walisoma kitabu",
                "Sentensi yoyote yenye viongezi sahihi",
              ]),
              finalAnswer: "Sentensi yoyote yenye viongezi sahihi",
              steps: [
                ["Chagua sentensi yenye viongezi", "Tambua viongezi", "B1"],
                ["Andika sentensi", "Toa mfano", "A1"],
              ],
              notes: ["Kubali sentensi yoyote sahihi."],
            }),
            q1(
              "k11b-vinyume-19",
              "advanced",
              "Kwa nini vinyume ni muhimu katika Kiswahili sanifu?",
              text([
                "kwa sababu huonyesha umiliki",
                "kwa sababu huonyesha umiliki na kurahisisha mawasiliano",
              ]),
              "kwa sababu huonyesha umiliki na kurahisisha mawasiliano",
              ["Vinyume ni muhimu kwa umiliki."],
            ),
            q1(
              "k11b-vinyume-20",
              "advanced",
              "Vivumishi vya umilikaji -a, -i, -u, -o, -e hutumika vipi?",
              mcq(
                [
                  "Kuonyesha umiliki",
                  "Kuonyesha wingi",
                  "Kuonyesha wakati",
                  "Kuonyesha mahali",
                ],
                0,
              ),
              "Kuonyesha umiliki",
              ["Vivumishi vya umilikaji huonyesha umiliki."],
            ),
            bq({
              key: "k11b-vinyume-21",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi 'kitabu cha Juma' na 'kitabu changu'.",
              answer: text([
                "'cha' ni vivumishi; 'changu' ni vinyume",
                "'cha' ni vivumishi; 'changu' ni vinyume",
              ]),
              finalAnswer: "'cha' ni vivumishi; 'changu' ni vinyume.",
              steps: [
                ["'cha' ni vivumishi", "Tambua vivumishi", "B1"],
                ["'changu' ni vinyume", "Tambua vinyume", "A1"],
              ],
            }),
            bq({
              key: "k11b-vinyume-22",
              difficulty: "advanced",
              prompt:
                "Eleza athari za makosa ya vinyume katika Kiswahili sanifu.",
              answer: text([
                "hubadilisha maana",
                "hubadilisha maana na kupoteza ufasaha",
              ]),
              finalAnswer: "Hubadilisha maana na kupoteza ufasaha.",
              steps: [
                ["Makosa hubadilisha maana", "Tambua athari", "B1"],
                ["Kupoteza ufasaha", "Ongeza athari", "A1"],
              ],
            }),
            q1(
              "k11b-vinyume-23",
              "advanced",
              "Vinyume -ao inamaanisha:",
              mcq(["Wangu", "Yako", "Wake", "Wao"], 3),
              "Wao",
              ["-ao ni umilikaji wao."],
            ),
            q1(
              "k11b-vinyume-24",
              "advanced",
              "Viongezi 'kwa' hutumika vipi?",
              mcq(
                [
                  "Kuonyesha mahali",
                  "Kuonyesha njia",
                  "Kuonyesha wakati",
                  "Kuonyesha wingi",
                ],
                1,
              ),
              "Kuonyesha njia",
              ["Viongezi 'kwa' huonyesha njia."],
            ),
          ],
        }),
        makeConcept({
          slug: "kauli-za-vitenzi",
          title: "Kauli za vitenzi",
          summary:
            "Eleza kauli halisi, tendeko, tendwa, kutendeka na kutendwa na viambishi vyake.",
          lesson: {
            objectives: [
              "Kueleza kauli za vitenzi",
              "Tambua viambishi vya kauli",
              "Tumia kauli sahihi katika sentensi",
            ],
            explanation: [
              "Kauli za vitenzi ni jinsi kitendo kinavyofanyika. Kuna kauli halisi (-sh-), kauli tendeko (-w-), kauli tendwa (-w- pamoja na -i- au -e-), kauli kutendeka (-k-e-a), na kauli kutendwa (-isha- au -esha-).",
              "Kauli halisi ni kitendo kinachofanywa na mtu kwa hiari: 'Anasoma'. Kauli tendeko ni kitendo kinachofanywa na mwingine: 'Anasomwa'. Kauli tendwa ni kitendo kinachomwagilia mhusika: 'Alisomewa'.",
              "Kauli kutendeka ni kitendo kinachofanyika bila shinikizo: 'Kazi inafanyika'. Kauli kutendwa ni kitendo kinachomfanya mhusika afanye: 'Alimfanyisha'.",
              "Viambishi vya kauli huunganishwa na mzizi wa kitenzi na kiambishi cha mtindo. Mfano: som + sh + a = anasoma.",
            ],
            keyFacts: [
              {
                title: "Kauli halisi",
                statement: "Kitendo kinachofanywa na mtu kwa hiari.",
              },
              {
                title: "Kauli tendeko",
                statement: "Kitendo kinachofanywa na mwingine.",
              },
              {
                title: "Kauli tendwa",
                statement: "Kitendo kinachomwagilia mhusika kwa faida.",
              },
              {
                title: "Kauli kutendeka",
                statement: "Kitendo kinachofanyika bila shinikizo.",
              },
              {
                title: "Kauli kutendwa",
                statement: "Kitendo kinachomfanya mhusika afanye.",
              },
            ],
            workedExample: {
              problem: "Badilisha 'Anasoma' kuwa kauli tendwa.",
              steps: [
                "Kauli tendwa ni kitendo kinachomwagilia mhusika.",
                "Alisomewa ni kauli tendwa.",
              ],
              answer: "Alisomewa",
            },
            commonMistakes: [
              "Kuchanganya kauli tendeko na tendwa",
              "Kusahau viambishi vya kauli",
              "Kusimulia kauli visivyo sahihi",
              "Kushindwa kutofautisha halisi na tendeko",
            ],
            realLifeLink:
              "Kauli za vitenzi hutumika katika maandishi ya Kiswahili sanifu na mazungumzo ya kila siku.",
            diagrams: [kauliTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Kauli halisi",
              statement: "Kitendo kinachofanywa na mtu kwa hiari.",
            },
            {
              kind: "convention",
              title: "Kauli tendeko",
              statement: "Kitendo kinachofanywa na mwingine.",
            },
            {
              kind: "principle",
              title: "Viambishi",
              statement:
                "Viambishi vya kauli: -sh-, -w-, -w- na -i/-e-, -k-e-a, -isha/-esha.",
            },
          ],
          questions: [
            q1(
              "k11b-kauli-01",
              "foundation",
              "Kauli halisi ni:",
              mcq(
                [
                  "Kitendo kinachofanywa na mtu kwa hiari",
                  "Kitendo kinachofanywa na mwingine",
                  "Kitendo kinachofanyika kwa makini",
                  "Kitendo kinachofanywa na mhusika",
                ],
                0,
              ),
              "Kitendo kinachofanywa na mtu kwa hiari",
              ["Kauli halisi ni kitendo cha hiari."],
            ),
            q1(
              "k11b-kauli-02",
              "foundation",
              "Kauli tendeko ni:",
              mcq(
                [
                  "Kitendo kinachofanywa na mtu kwa hiari",
                  "Kitendo kinachofanywa na mwingine",
                  "Kitendo kinachomwagilia mhusika",
                  "Kitendo kinachofanywa kwa mhusika",
                ],
                1,
              ),
              "Kitendo kinachofanywa na mwingine",
              ["Kauli tendeko ni kitendo cha mwingine."],
            ),
            q1(
              "k11b-kauli-03",
              "foundation",
              "Kauli tendwa ni:",
              mcq(
                [
                  "Kitendo kinachofanywa na mtu kwa hiari",
                  "Kitendo kinachofanywa na mwingine",
                  "Kitendo kinachomwagilia mhusika kwa faida",
                  "Kitendo kinachofanyika bila shinikizo",
                ],
                2,
              ),
              "Kitendo kinachomwagilia mhusika kwa faida",
              ["Kauli tendwa ni kitendo kinachomwagilia mhusika."],
            ),
            q1(
              "k11b-kauli-04",
              "foundation",
              "Kauli kutendeka ni:",
              mcq(
                [
                  "Kitendo kinachofanywa na mtu kwa hiari",
                  "Kitendo kinachofanyika bila shinikizo",
                  "Kitendo kinachofanywa kwa mhusika",
                  "Kitendo kinachofanywa na mwingine",
                ],
                1,
              ),
              "Kitendo kinachofanyika bila shinikizo",
              ["Kauli kutendeka ni kitendo kinachofanyika bila shinikizo."],
            ),
            q1(
              "k11b-kauli-05",
              "foundation",
              "Kauli kutendwa ni:",
              mcq(
                [
                  "Kitendo kinachofanywa na mtu kwa hiari",
                  "Kitendo kinachomfanya mhusika afanye",
                  "Kitendo kinachofanyika bila shinikizo",
                  "Kitendo kinachofanywa na mwingine",
                ],
                1,
              ),
              "Kitendo kinachomfanya mhusika afanye",
              ["Kauli kutendwa ni kitendo kinachomfanya mhusika afanye."],
            ),
            bq({
              key: "k11b-kauli-06",
              difficulty: "foundation",
              prompt: "Taja kauli tatu za vitenzi.",
              answer: text([
                "halisi",
                "tendeko",
                "tendwa",
                "kutendeka",
                "kutendwa",
              ]),
              finalAnswer: "Halisi, tendeko na tendwa (au kutendeka, kutendwa)",
              steps: [
                ["Toa kauli ya kwanza", "Mfano: halisi", "A1"],
                ["Toa kauli ya pili", "Mfano: tendeko", "A1"],
                ["Toa kauli ya tatu", "Mfano: tendwa", "A1"],
              ],
            }),
            q1(
              "k11b-kauli-07",
              "foundation",
              "Kiambishi cha kauli halisi ni:",
              mcq(["-w-", "-sh-", "-isha/-esha", "-k-e-a"], 1),
              "-sh-",
              ["Kauli halisi hutumia -sh-."],
            ),
            q1(
              "k11b-kauli-08",
              "foundation",
              "Kiambishi cha kauli tendeko ni:",
              mcq(["-sh-", "-w-", "-isha/-esha", "-k-e-a"], 1),
              "-w-",
              ["Kauli tendeko hutumia -w-."],
            ),
            q1(
              "k11b-kauli-09",
              "foundation",
              "Mfano wa kauli halisi ni:",
              mcq(
                ["Anasomwa", "Amesoma", "Anafanya kazi", "Anafanyiwa kazi"],
                1,
              ),
              "Amesoma",
              ["Amesoma ni kauli halisi."],
            ),
            q1(
              "k11b-kauli-10",
              "standard",
              "Badilisha 'Anasoma' kuwa kauli tendwa.",
              text(["Anasomewa", "anasomewa"]),
              "Anasomewa",
              ["Ongeza kiambishi cha tendwa (-e- na -w-)."],
            ),
            bq({
              key: "k11b-kauli-11",
              difficulty: "standard",
              prompt: "Taja kauli mbili za vitenzi.",
              answer: text([
                "halisi",
                "tendeko",
                "tendwa",
                "kutendeka",
                "kutendwa",
              ]),
              finalAnswer: "Halisi na tendeko (au tendwa, kutendeka, kutendwa)",
              steps: [
                ["Halisi, tendeko, tendwa ni kauli", "Tambua kauli", "B1"],
                ["Jibu lolote viwili", "Toa kauli viwili", "A1"],
              ],
            }),
            bq({
              key: "k11b-kauli-12",
              difficulty: "standard",
              prompt: "Eleza tofauti kati ya kauli halisi na kauli tendeko.",
              answer: text([
                "halisi ni kitendo cha mtu; tendeko ni kitendo cha mwingine",
                "halisi ni kitendo cha mtu; tendeko ni kitendo cha mwingine",
              ]),
              finalAnswer:
                "Halisi ni kitendo cha mtu; tendeko ni kitendo cha mwingine.",
              steps: [
                ["Halisi ni kitendo cha mtu", "Eleza halisi", "A1"],
                ["Tendeko ni kitendo cha mwingine", "Eleza tendeko", "A1"],
              ],
            }),
            q1(
              "k11b-kauli-13",
              "standard",
              "Kiambishi cha kauli tendwa ni:",
              mcq(["-sh-", "-w-", "-w- na -i/-e-", "-k-e-a"], 2),
              "-w- na -i/-e-",
              ["Kauli tendwa hutumia -w- pamoja na -i- au -e-."],
            ),
            bq({
              key: "k11b-kauli-14",
              difficulty: "standard",
              prompt: "Tofautisha kauli tendeko na tendwa kwa sifa moja.",
              answer: text([
                "tendeko ni kitendo cha mwingine; tendwa ni kitendo cha faida ya mhusika",
                "tendeko ni kitendo cha mwingine; tendwa ni kitendo cha faida ya mhusika",
              ]),
              finalAnswer:
                "Tendeko ni kitendo cha mwingine; tendwa ni kitendo cha faida ya mhusika.",
              steps: [
                ["Tendeko ni kitendo cha mwingine", "Eleza tendeko", "A1"],
                ["Tendwa ni kitendo cha faida", "Eleza tendwa", "A1"],
              ],
            }),
            q1(
              "k11b-kauli-15",
              "standard",
              "Mfano wa kauli tendwa ni:",
              mcq(
                ["Anasoma", "Anasomewa", "Anafanya kazi", "Anafanyiwa kazi"],
                1,
              ),
              "Anasomewa",
              ["Anasomewa ni kauli tendwa."],
            ),
            bq({
              key: "k11b-kauli-16",
              difficulty: "standard",
              prompt: "Eleza matumizi ya kauli kutendeka.",
              answer: text([
                "kitendo kinachofanyika bila shinikizo",
                "kitendo kinachofanyika bila shinikizo au kwa hiari",
              ]),
              finalAnswer: "Kitendo kinachofanyika bila shinikizo.",
              steps: [
                ["Kutendeka ni kitendo kinachofanyika", "Tambua maana", "B1"],
                ["Bila shinikizo", "Ongeza sifa", "A1"],
              ],
            }),
            q1(
              "k11b-kauli-17",
              "standard",
              "Kiambishi cha kauli kutendwa ni:",
              mcq(["-sh-", "-w-", "-w- na -i/-e-", "-isha/-esha"], 3),
              "-isha/-esha",
              ["Kauli kutendwa hutumia -isha- au -esha-."],
            ),
            bq({
              key: "k11b-kauli-18",
              difficulty: "standard",
              prompt: "Toa mfano wa sentensi ya kauli kutendwa.",
              answer: text([
                "Mwalimu alimfundisha mwanafunzi",
                "Sentensi yoyote ya kauli kutendwa sahihi",
              ]),
              finalAnswer: "Sentensi yoyote ya kauli kutendwa sahihi",
              steps: [
                ["Chagua sentensi ya kauli kutendwa", "Tambua kauli", "B1"],
                ["Andika sentensi", "Toa mfano", "A1"],
              ],
              notes: ["Kubali sentensi yoyote sahihi."],
            }),
            q1(
              "k11b-kauli-19",
              "advanced",
              "Kwa nini kauli za vitenzi ni muhimu katika Kiswahili sanifu?",
              text([
                "kwa sababu huonyesha jinsi kitendo kinavyofanyika",
                "kwa sababu huonyesha jinsi kitendo kinavyofanyika na kuongeza ufasaha",
              ]),
              "kwa sababu huonyesha jinsi kitendo kinavyofanyika na kuongeza ufasaha",
              ["Kauli ni muhimu kwa ufasaha."],
            ),
            q1(
              "k11b-kauli-20",
              "advanced",
              "Kauli tendwa na tendeko hutofautianaje?",
              mcq(
                [
                  "Tendwa ni kitendo cha faida ya mhusika; tendeko ni kitendo cha mwingine",
                  "Tendwa ni kitendo cha mwingine; tendeko ni kitendo cha faida ya mhusika",
                  "Zote ni sawa",
                  "Tendwa ni kitendo cha kutendeka; tendeko ni kitendo cha makini",
                ],
                0,
              ),
              "Tendwa ni kitendo cha faida ya mhusika; tendeko ni kitendo cha mwingine",
              [
                "Tendwa ni kitendo cha faida ya mhusika; tendeko ni kitendo cha mwingine.",
              ],
            ),
            bq({
              key: "k11b-kauli-21",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi 'Anasomewa kitabu' na 'Anasoma kitabu'.",
              answer: text([
                "'Anasomewa' ni kauli tendwa; 'Anasoma' ni kauli halisi",
                "'Anasomewa' ni kauli tendwa; 'Anasoma' ni kauli halisi",
              ]),
              finalAnswer:
                "'Anasomewa' ni kauli tendwa; 'Anasoma' ni kauli halisi.",
              steps: [
                ["'Anasomewa' ni kauli tendwa", "Tambua kauli ya kwanza", "B1"],
                ["'Anasoma' ni kauli halisi", "Tambua kauli ya pili", "A1"],
              ],
            }),
            bq({
              key: "k11b-kauli-22",
              difficulty: "advanced",
              prompt:
                "Eleza athari za makosa ya kauli katika Kiswahili sanifu.",
              answer: text([
                "hubadilisha maana",
                "hubadilisha maana na kupoteza ufasaha",
              ]),
              finalAnswer: "Hubadilisha maana na kupoteza ufasaha.",
              steps: [
                ["Makosa hubadilisha maana", "Tambua athari", "B1"],
                ["Kupoteza ufasaha", "Ongeza athari", "A1"],
              ],
            }),
            q1(
              "k11b-kauli-23",
              "advanced",
              "Kiambishi cha kauli kutendeka ni:",
              mcq(["-sh-", "-w-", "-isha/-esha", "-k-e-a"], 3),
              "-k-e-a",
              ["Kauli kutendeka hutumia -k-e-a."],
            ),
            q1(
              "k11b-kauli-24",
              "advanced",
              "Kauli tendwa na kutendwa hutofautianaje?",
              mcq(
                [
                  "Tendwa ni kitendo cha faida ya mhusika; kutendwa ni kitendo kinachomfanya mhusika afanye",
                  "Tendwa ni kitendo kinachomfanya mhusika afanye; kutendwa ni kitendo cha faida ya mhusika",
                  "Zote ni sawa",
                  "Tendwa ni kitendo cha tendeko; kutendwa ni kitendo cha kutendeka",
                ],
                0,
              ),
              "Tendwa ni kitendo cha faida ya mhusika; kutendwa ni kitendo kinachomfanya mhusika afanye",
              [
                "Tendwa ni kitendo cha faida ya mhusika; kutendwa ni kitendo kinachomfanya mhusika afanye.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "matumizi-ya-lugha",
      title: "Matumizi ya Lugha — Uakifishaji na Ufasaha",
      description:
        "Chambua uakifishaji, umbo la herufi, ufasaha wa lugha na msamiati.",
      concepts: [
        makeConcept({
          slug: "uakifishaji-na-umbo-la-herufi",
          title: "Uakifishaji na umbo la herufi",
          summary:
            "Eleza alama za uakifishaji, matukio ya herufi kubwa na ndogo, na umbo la herufi katika Kiswahili.",
          lesson: {
            objectives: [
              "Kueleza alama za uakifishaji",
              "Tambua matukio ya herufi kubwa na ndogo",
              "Tumia uakifishaji sahihi katika maandishi",
            ],
            explanation: [
              'Uakifishaji ni alama zinazoweka alama za sentensi, maneno na maneno yanayotengana. Alama kuu ni nukta (.), koma (,), swali (?), mshangao (!), nukta mawili (:), nukta wakuu (;), alama za nukuu (" "), na alama ya herufi (\').',
              "Herufi kubwa hutumika mwanzoni mwa sentensi, baada ya nukta, kwa jina la mtu, jina la mahali, na majina ya nchi na miji. Herufi ndogo hutumika ndani ya sentensi na kwa jina la kitu.",
              "Umbu la herufi ni matumizi sahihi ya herufi kubwa na ndogo. Kosa la herufi kubwa badala ya ndogo au kinyume chake hupoteza ufasaha.",
              "Uakifishaji sahihi husaidia msomaji kuelewa sentensi na maneno. Kosa la alama za nukuu hubadilisha maana ya maneno yaliyosemwa.",
            ],
            keyFacts: [
              { title: "Nukta", statement: "Mwisho wa sentensi kamili." },
              { title: "Koma", statement: "Kupumzisha au kutenganisha." },
              { title: "Swali", statement: "Mwisho wa swali." },
              { title: "Mshangao", statement: "Mwisho wa mshangao." },
              {
                title: "Herufi kubwa",
                statement: "Mwanzo wa sentensi na majina.",
              },
            ],
            workedExample: {
              problem:
                "Badilisha sentensi 'amina na juma walisoma kitabu.' kuwa na uakifishaji sahihi.",
              steps: [
                "Herufi kubwa kwa jina la mtu.",
                "Nukta mwishoni mwa sentensi.",
              ],
              answer: "Amina na Juma walisoma kitabu.",
            },
            commonMistakes: [
              "Kusahau herufi kubwa kwa majina ya watu",
              "Kutumia nukta badala ya swali",
              "Kusahau nukta mwishoni mwa sentensi",
              "Kuchanganya alama za nukuu na alama ya herufi",
            ],
            realLifeLink:
              "Uakifishaji sahihi ni muhimu katika maandishi ya KCSE, barua rasmi na ripoti.",
            diagrams: [uakifishajiTable, herufiTable],
          },
          principles: [
            {
              kind: "convention",
              title: "Uakifishaji",
              statement: "Alama za sentensi, maneno na maneno yanayotengana.",
            },
            {
              kind: "convention",
              title: "Herufi kubwa",
              statement: "Mwanzo wa sentensi na majina ya watu na mahali.",
            },
          ],
          questions: [
            q1(
              "k11b-uakifishaji-01",
              "foundation",
              "Nukta ni alama ya:",
              mcq(["Koma", "Mwisho wa sentensi", "Swali", "Mshangao"], 1),
              "Mwisho wa sentensi",
              ["Nukta ni alama ya mwisho wa sentensi."],
            ),
            q1(
              "k11b-uakifishaji-02",
              "foundation",
              "Koma ni alama ya:",
              mcq(["Mwisho wa sentensi", "Kupumzisha", "Swali", "Mshangao"], 1),
              "Kupumzisha",
              ["Koma ni alama ya kupumzisha."],
            ),
            q1(
              "k11b-uakifishaji-03",
              "foundation",
              "Swali ni alama ya:",
              mcq(["Mwisho wa sentensi", "Kupumzisha", "Swali", "Mshangao"], 2),
              "Swali",
              ["Swali ni alama ya swali."],
            ),
            q1(
              "k11b-uakifishaji-04",
              "foundation",
              "Mshangao ni alama ya:",
              mcq(["Mwisho wa sentensi", "Kupumzisha", "Swali", "Mshangao"], 3),
              "Mshangao",
              ["Mshangao ni alama ya mshangao."],
            ),
            q1(
              "k11b-uakifishaji-05",
              "foundation",
              "Herufi kubwa hutumika:",
              mcq(
                [
                  "Mwanzo wa sentensi",
                  "Ndani ya sentensi",
                  "Mwisho wa sentensi",
                  "Baada ya koma",
                ],
                0,
              ),
              "Mwanzo wa sentensi",
              ["Herufi kubwa hutumika mwanzoni mwa sentensi."],
            ),
            bq({
              key: "k11b-uakifishaji-06",
              difficulty: "foundation",
              prompt: "Taja alama tatu za uakifishaji.",
              answer: text([
                "nukta",
                "koma",
                "swali",
                "mshangao",
                "nukta mawili",
                "nukta wakuu",
              ]),
              finalAnswer:
                "Nukta, koma na swali (au mshangao, nukta mawili, nukta wakuu)",
              steps: [
                ["Toa alama ya kwanza", "Mfano: nukta", "A1"],
                ["Toa alama ya pili", "Mfano: koma", "A1"],
                ["Toa alama ya tatu", "Mfano: swali", "A1"],
              ],
            }),
            q1(
              "k11b-uakifishaji-07",
              "foundation",
              "Alama za nukuu hutumika:",
              mcq(
                [
                  "Mwisho wa sentensi",
                  "Maneno yaliyosemwa",
                  "Majina ya watu",
                  "Orodha",
                ],
                1,
              ),
              "Maneno yaliyosemwa",
              ["Alama za nukuu hutumika kwa maneno yaliyosemwa."],
            ),
            q1(
              "k11b-uakifishaji-08",
              "foundation",
              "Alama ya herufi hutumika:",
              mcq(
                [
                  "Ufupisho au umiliki",
                  "Mwisho wa sentensi",
                  "Maneno yaliyosemwa",
                  "Orodha",
                ],
                0,
              ),
              "Ufupisho au umiliki",
              ["Alama ya herufi hutumika kwa ufupisho na umiliki."],
            ),
            q1(
              "k11b-uakifishaji-09",
              "foundation",
              "Herufi kubwa hutumika kwa:",
              mcq(
                [
                  "Jina la mtu",
                  "Jina la kitu",
                  "Ndani ya sentensi",
                  "Baada ya koma",
                ],
                0,
              ),
              "Jina la mtu",
              ["Herufi kubwa hutumika kwa majina ya watu."],
            ),
            q1(
              "k11b-uakifishaji-10",
              "standard",
              "Badilisha 'amina na juma walisoma kitabu.' kuwa na uakifishaji sahihi.",
              text(["Amina na Juma walisoma kitabu."]),
              "Amina na Juma walisoma kitabu.",
              ["Herufi kubwa kwa majina; nukta mwishoni."],
            ),
            bq({
              key: "k11b-uakifishaji-11",
              difficulty: "standard",
              prompt: "Taja alama mbili za uakifishaji.",
              answer: text([
                "nukta",
                "koma",
                "swali",
                "mshangao",
                "nukta mawili",
                "nukta wakuu",
              ]),
              finalAnswer:
                "Nukta na koma (au swali, mshangao, nukta mawili, nukta wakuu)",
              steps: [
                ["Nukta, koma, swali ni alama", "Tambua alama", "B1"],
                ["Jibu lolote viwili", "Toa alama viwili", "A1"],
              ],
            }),
            bq({
              key: "k11b-uakifishaji-12",
              difficulty: "standard",
              prompt: "Eleza matukio ya herufi kubwa katika sentensi.",
              answer: text([
                "mwanzo wa sentensi na majina ya watu",
                "mwanzo wa sentensi, majina ya watu na mahali",
              ]),
              finalAnswer: "Mwanzo wa sentensi na majina ya watu na mahali.",
              steps: [
                ["Mwanzo wa sentensi", "Taja matukio ya kwanza", "B1"],
                ["Majina ya watu na mahali", "Taja matukio ya pili", "A1"],
              ],
            }),
            q1(
              "k11b-uakifishaji-13",
              "standard",
              "Herufi ndogo hutumika:",
              mcq(
                [
                  "Mwanzo wa sentensi",
                  "Ndani ya sentensi",
                  "Baada ya nukta",
                  "Kwa majina ya watu",
                ],
                1,
              ),
              "Ndani ya sentensi",
              ["Herufi ndogo hutumika ndani ya sentensi."],
            ),
            bq({
              key: "k11b-uakifishaji-14",
              difficulty: "standard",
              prompt: "Tofautisha herufi kubwa na herufi ndogo kwa sifa moja.",
              answer: text([
                "herufi kubwa ni mwanzo; herufi ndogo ni ndani",
                "herufi kubwa ni mwanzo na majina; herufi ndogo ni ndani",
              ]),
              finalAnswer:
                "Herufi kubwa ni mwanzo na majina; herufi ndogo ni ndani.",
              steps: [
                ["Herufi kubwa ni mwanzo", "Eleza herufi kubwa", "A1"],
                ["Herufi ndogo ni ndani", "Eleza herufi ndogo", "A1"],
              ],
            }),
            q1(
              "k11b-uakifishaji-15",
              "standard",
              "Alama ya herufi hutumika kwa:",
              mcq(
                [
                  "Ufupisho na umiliki",
                  "Mwisho wa sentensi",
                  "Maneno yaliyosemwa",
                  "Orodha",
                ],
                0,
              ),
              "Ufupisho na umiliki",
              ["Alama ya herufi hutumika kwa ufupisho."],
            ),
            bq({
              key: "k11b-uakifishaji-16",
              difficulty: "standard",
              prompt: "Eleza umuhimu wa uakifishaji katika maandishi.",
              answer: text([
                "huonyesha maana",
                "huonyesha maana na kurahisisha kusoma",
              ]),
              finalAnswer: "Huonyesha maana na kurahisisha kusoma.",
              steps: [
                ["Uakifishaji huonyesha maana", "Tambua umuhimu", "B1"],
                ["Kurahisisha kusoma", "Ongeza umuhimu", "A1"],
              ],
            }),
            q1(
              "k11b-uakifishaji-17",
              "standard",
              "Mfano wa uakifishaji sahihi ni:",
              mcq(
                [
                  "amina na juma walisoma.",
                  "Amina na Juma walisoma.",
                  "Amina na juma walisoma.",
                  "amina na Juma walisoma.",
                ],
                1,
              ),
              "Amina na Juma walisoma.",
              ["Herufi kubwa kwa majina; nukta mwishoni."],
            ),
            bq({
              key: "k11b-uakifishaji-18",
              difficulty: "standard",
              prompt: "Toa sentensi yenye uakifishaji sahihi.",
              answer: text([
                "Wanafunzi wamesoma kitabu.",
                "Sentensi yoyote yenye uakifishaji sahihi",
              ]),
              finalAnswer: "Sentensi yoyote yenye uakifishaji sahihi",
              steps: [
                ["Chagua sentensi sahihi", "Tambua uakifishaji", "B1"],
                ["Andika sentensi", "Toa mfano", "A1"],
              ],
              notes: ["Kubali sentensi yoyote sahihi."],
            }),
            q1(
              "k11b-uakifishaji-19",
              "advanced",
              "Kwa nini uakifishaji ni muhimu katika Kiswahili sanifu?",
              text([
                "kwa sababu huonyesha maana",
                "kwa sababu huonyesha maana na kurahisisha kusoma",
              ]),
              "kwa sababu huonyesha maana na kurahisisha kusoma",
              ["Uakifishaji ni muhimu kwa ufasaha."],
            ),
            q1(
              "k11b-uakifishaji-20",
              "advanced",
              "Kosa la herufi kubwa badala ya ndogo ni:",
              mcq(
                [
                  "Kosa la sarufi",
                  "Kosa la umbo la herufi",
                  "Kosa la matamshi",
                  "Kosa la mtindo",
                ],
                1,
              ),
              "Kosa la umbo la herufi",
              ["Kosa la umbo la herufi ni kosa la herufi kubwa/ndogo."],
            ),
            bq({
              key: "k11b-uakifishaji-21",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi 'Amina na Juma walisoma.' na 'amina na juma walisoma.'",
              answer: text([
                "ya kwanza ni sahihi; ya pili ina makosa ya herufi",
                "ya kwanza ni sahihi; ya pili ina makosa ya herufi",
              ]),
              finalAnswer: "Ya kwanza ni sahihi; ya pili ina makosa ya herufi.",
              steps: [
                ["Ya kwanza ni sahihi", "Tambua sentensi sahihi", "B1"],
                ["Ya pili ina makosa", "Tambua makosa", "A1"],
              ],
            }),
            bq({
              key: "k11b-uakifishaji-22",
              difficulty: "advanced",
              prompt: "Eleza athari za makosa ya uakifishaji katika maandishi.",
              answer: text([
                "hubadilisha maana",
                "hubadilisha maana na kupoteza ufasaha",
              ]),
              finalAnswer: "Hubadilisha maana na kupoteza ufasaha.",
              steps: [
                ["Makosa hubadilisha maana", "Tambua athari", "B1"],
                ["Kupoteza ufasaha", "Ongeza athari", "A1"],
              ],
            }),
            q1(
              "k11b-uakifishaji-23",
              "advanced",
              "Nukta mawili (:) hutumika:",
              mcq(
                [
                  "Mwisho wa sentensi",
                  "Orodha au maelezo yanayofuata",
                  "Maneno yaliyosemwa",
                  "Majina ya watu",
                ],
                1,
              ),
              "Orodha au maelezo yanayofuata",
              ["Nukta mawili hutumika kwa orodha."],
            ),
            q1(
              "k11b-uakifishaji-24",
              "advanced",
              "Nukta wakuu (;) hutumika:",
              mcq(
                [
                  "Mwisho wa sentensi",
                  "Kutenganisha sentensi zinazofungamana",
                  "Maneno yaliyosemwa",
                  "Orodha",
                ],
                1,
              ),
              "Kutenganisha sentensi zinazofungamana",
              ["Nukta wakuu hutumika kutenganisha sentensi."],
            ),
          ],
        }),
        makeConcept({
          slug: "ufasaha-wa-lugha-na-msamiati",
          title: "Ufasaha wa lugha na msamiati",
          summary:
            "Eleza ufasaha wa lugha, makosa ya lugha na matumizi sahihi ya msamiati.",
          lesson: {
            objectives: [
              "Kueleza ufasaha wa lugha",
              "Tambua makosa ya lugha",
              "Tumia msamiati sahihi",
            ],
            explanation: [
              "Ufasaha wa lugha ni matumizi sahihi ya lugha katika mawasiliano. Inahusu sarufi, uakifishaji, matamshi, umbo la herufi na msamiati.",
              "Makosa ya lugha ni makosa ya sarufi (kivunja sarufi), uakifishaji (alama zisizo sahihi), matamshi (sauti zisizo sahihi) na msamiati (maneno yasiyotumika sahihi).",
              "Msamiati ni maneno na vicheza vinavyotumika katika lugha. Msamiati sahihi ni muhimu kwa mawasiliano na kuonyesha ujuzi wa lugha.",
              "Ufasaha wa lugha ni muhimu katika maandishi ya KCSE, barua rasmi na ripoti. Kosa la ufasaha hupoteza alama na uaminifu.",
            ],
            keyFacts: [
              { title: "Ufasaha", statement: "Matumizi sahihi ya lugha." },
              { title: "Makosa ya sarufi", statement: "Kivunja sarufi." },
              {
                title: "Makosa ya uakifishaji",
                statement: "Alama zisizo sahihi.",
              },
              { title: "Msamiati", statement: "Maneno na vicheza vya lugha." },
              {
                title: "Matumizi sahihi",
                statement: "Kuhitaji ujuzi wa lugha.",
              },
            ],
            workedExample: {
              problem: "Badilisha 'anamfanya kazi' kuwa sentensi ya ufasaha.",
              steps: [
                "Anamfanya kazi ni sentensi sahihi.",
                "Ufasaha ni matumizi sahihi ya lugha.",
              ],
              answer: "Anamfanya kazi",
            },
            commonMistakes: [
              "Kushindwa kutambua makosa ya sarufi",
              "Kushindwa kutambua makosa ya uakifishaji",
              "Kushindwa kutambua makosa ya msamiati",
              "Kushindwa kutambua ufasaha",
            ],
            realLifeLink:
              "Ufasaha wa lugha ni muhimu katika KCSE, chuo kikuu na maisha ya kazi.",
            diagrams: [uakifishajiTable, herufiTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Ufasaha",
              statement: "Matumizi sahihi ya lugha katika mawasiliano.",
            },
            {
              kind: "convention",
              title: "Makosa ya lugha",
              statement: "Kosa la sarufi, uakifishaji, matamshi au msamiati.",
            },
          ],
          questions: [
            q1(
              "k11b-ufasaha-01",
              "foundation",
              "Ufasaha wa lugha ni:",
              mcq(
                [
                  "Matumizi sahihi ya lugha",
                  "Matumizi ya lugha",
                  "Matumizi ya maneno",
                  "Matumizi ya sauti",
                ],
                0,
              ),
              "Matumizi sahihi ya lugha",
              ["Ufasaha ni matumizi sahihi ya lugha."],
            ),
            q1(
              "k11b-ufasaha-02",
              "foundation",
              "Makosa ya sarufi ni:",
              mcq(
                [
                  "Kivunja sarufi",
                  "Kivunja uakifishaji",
                  "Kivunja matamshi",
                  "Kivunja msamiati",
                ],
                0,
              ),
              "Kivunja sarufi",
              ["Makosa ya sarufi ni kivunja sarufi."],
            ),
            q1(
              "k11b-ufasaha-03",
              "foundation",
              "Makosa ya uakifishaji ni:",
              mcq(
                [
                  "Alama zisizo sahihi",
                  "Kivunja sarufi",
                  "Kivunja matamshi",
                  "Kivunja msamiati",
                ],
                0,
              ),
              "Alama zisizo sahihi",
              ["Makosa ya uakifishaji ni alama zisizo sahihi."],
            ),
            q1(
              "k11b-ufasaha-04",
              "foundation",
              "Msamiati ni:",
              mcq(
                [
                  "Maneno na vicheza vya lugha",
                  "Matumizi ya lugha",
                  "Matumizi ya sauti",
                  "Matumizi ya maneno",
                ],
                0,
              ),
              "Maneno na vicheza vya lugha",
              ["Msamiati ni maneno na vicheza vya lugha."],
            ),
            q1(
              "k11b-ufasaha-05",
              "foundation",
              "Ufasaha wa lugha ni muhimu:",
              mcq(
                [
                  "Katika KCSE",
                  "Katika KCSE na chuo kikuu",
                  "Katika KCSE, chuo kikuu na maisha ya kazi",
                  "Katika KCSE pekee",
                ],
                2,
              ),
              "Katika KCSE, chuo kikuu na maisha ya kazi",
              ["Ufasaha ni muhimu katika KCSE, chuo kikuu na kazi."],
            ),
            bq({
              key: "k11b-ufasaha-06",
              difficulty: "foundation",
              prompt: "Taja makosa matatu ya lugha.",
              answer: text([
                "makosa ya sarufi",
                "makosa ya uakifishaji",
                "makosa ya msamiati",
                "makosa ya matamshi",
              ]),
              finalAnswer:
                "Makosa ya sarufi, uakifishaji na msamiati (au matamshi)",
              steps: [
                ["Toa kosa la kwanza", "Mfano: makosa ya sarufi", "A1"],
                ["Toa kosa la pili", "Mfano: makosa ya uakifishaji", "A1"],
                ["Toa kosa la tatu", "Mfano: makosa ya msamiati", "A1"],
              ],
            }),
            q1(
              "k11b-ufasaha-07",
              "foundation",
              "Ufasaha wa lugha ni:",
              mcq(
                [
                  "Matumizi sahihi ya lugha",
                  "Matumizi ya lugha",
                  "Matumizi ya maneno",
                  "Matumizi ya sauti",
                ],
                0,
              ),
              "Matumizi sahihi ya lugha",
              ["Ufasaha ni matumizi sahihi ya lugha."],
            ),
            q1(
              "k11b-ufasaha-08",
              "foundation",
              "Msamiati sahihi ni:",
              mcq(
                [
                  "Maneno yanayotumika sahihi",
                  "Maneno yasiyotumika sahihi",
                  "Maneno yasiyotumika",
                  "Maneno yasiyofaa kabisa",
                ],
                0,
              ),
              "Maneno yanayotumika sahihi",
              ["Msamiati sahihi ni maneno yanayotumika sahihi."],
            ),
            q1(
              "k11b-ufasaha-09",
              "foundation",
              "Makosa ya msamiati ni:",
              mcq(
                [
                  "Maneno yasiyotumika sahihi",
                  "Kivunja sarufi",
                  "Kivunja uakifishaji",
                  "Kivunja matamshi",
                ],
                0,
              ),
              "Maneno yasiyotumika sahihi",
              ["Makosa ya msamiati ni maneno yasiyotumika sahihi."],
            ),
            q1(
              "k11b-ufasaha-10",
              "standard",
              "Mfano wa ufasaha sahihi ni:",
              mcq(
                [
                  "Anamfanya kazi",
                  "Anafanya kazi",
                  "Anafanya kazi sana",
                  "Anafanya kazi sana sana",
                ],
                1,
              ),
              "Anafanya kazi",
              ["Anafanya kazi ni sentensi ya ufasaha."],
            ),
            bq({
              key: "k11b-ufasaha-11",
              difficulty: "standard",
              prompt: "Taja makosa matatu ya lugha.",
              answer: text([
                "makosa ya sarufi",
                "makosa ya uakifishaji",
                "makosa ya msamiati",
                "makosa ya matamshi",
              ]),
              finalAnswer:
                "Makosa ya sarufi, uakifishaji na msamiati (au matamshi)",
              steps: [
                ["Toa kosa la kwanza", "Mfano: makosa ya sarufi", "A1"],
                ["Toa kosa la pili", "Mfano: makosa ya uakifishaji", "A1"],
                ["Toa kosa la tatu", "Mfano: makosa ya msamiati", "A1"],
              ],
            }),
            bq({
              key: "k11b-ufasaha-12",
              difficulty: "standard",
              prompt: "Eleza umuhimu wa ufasaha wa lugha.",
              answer: text(["huonyesha ujuzi", "huonyesha ujuzi na uaminifu"]),
              finalAnswer: "Huonyesha ujuzi na uaminifu.",
              steps: [
                ["Ufasaha huonyesha ujuzi", "Tambua umuhimu", "B1"],
                ["Huonyesha uaminifu", "Ongeza umuhimu", "A1"],
              ],
            }),
            q1(
              "k11b-ufasaha-13",
              "standard",
              "Makosa ya sarufi ni:",
              mcq(
                [
                  "Kivunja sarufi",
                  "Kivunja uakifishaji",
                  "Kivunja matamshi",
                  "Kivunja msamiati",
                ],
                0,
              ),
              "Kivunja sarufi",
              ["Makosa ya sarufi ni kivunja sarufi."],
            ),
            bq({
              key: "k11b-ufasaha-14",
              difficulty: "standard",
              prompt: "Tofautisha makosa ya sarufi na makosa ya uakifishaji.",
              answer: text([
                "sarufi ni kivunja sarufi; uakifishaji ni alama zisizo sahihi",
                "sarufi ni kivunja sarufi; uakifishaji ni alama zisizo sahihi",
              ]),
              finalAnswer:
                "Sarufi ni kivunja sarufi; uakifishaji ni alama zisizo sahihi.",
              steps: [
                ["Sarufi ni kivunja sarufi", "Eleza makosa ya sarufi", "A1"],
                ["Uakifishaji ni alama", "Eleza makosa ya uakifishaji", "A1"],
              ],
            }),
            q1(
              "k11b-ufasaha-15",
              "standard",
              "Ni ipi sentensi yenye makosa ya msamiati?",
              mcq(
                [
                  "Mwalimu alimfundisha mwanafunzi vizuri",
                  "Mwalimu alimfanyisha mwanafunzi vizuri",
                  "Mwalimu alimfundisha mwanafunzi sana",
                  "Mwalimu alimfundisha mwanafunzi kwa bidii",
                ],
                1,
              ),
              "Mwalimu alimfanyisha mwanafunzi vizuri",
              ["'alimfanyisha' si neno sahihi; sahihi ni 'alimfundisha'."],
            ),
            bq({
              key: "k11b-ufasaha-16",
              difficulty: "standard",
              prompt: "Eleza ufafanuzi wa msamiati.",
              answer: text([
                "msamiati ni maneno na vicheza vya lugha",
                "msamiati ni maneno na vipimo vya lugha",
              ]),
              finalAnswer: "Msamiati ni maneno na vicheza vya lugha.",
              steps: [
                ["Msamiati ni maneno", "Tambua msamiati", "B1"],
                ["Vicheza vya lugha", "Eleza maana", "A1"],
              ],
            }),
            q1(
              "k11b-ufasaha-17",
              "standard",
              "Makosa ya matamshi ni:",
              mcq(
                [
                  "Sauti zisizo sahihi",
                  "Kivunja sarufi",
                  "Kivunja uakifishaji",
                  "Kivunja msamiati",
                ],
                0,
              ),
              "Sauti zisizo sahihi",
              ["Makosa ya matamshi ni sauti zisizo sahihi."],
            ),
            bq({
              key: "k11b-ufasaha-18",
              difficulty: "standard",
              prompt: "Toa sentensi ya ufasaha sahihi.",
              answer: text([
                "Wanafunzi wamesoma kitabu.",
                "Sentensi yoyote ya ufasaha sahihi",
              ]),
              finalAnswer: "Sentensi yoyote ya ufasaha sahihi",
              steps: [
                ["Chagua sentensi sahihi", "Tambua ufasaha", "B1"],
                ["Andika sentensi", "Toa mfano", "A1"],
              ],
              notes: ["Kubali sentensi yoyote sahihi."],
            }),
            q1(
              "k11b-ufasaha-19",
              "advanced",
              "Kwa nini ufasaha wa lugha ni muhimu katika KCSE?",
              text([
                "kwa sababu hupata alama",
                "kwa sababu hupata alama na kuonyesha ujuzi",
              ]),
              "kwa sababu hupata alama na kuonyesha ujuzi",
              ["Ufasaha ni muhimu kwa alama."],
            ),
            q1(
              "k11b-ufasaha-20",
              "advanced",
              "Makosa ya ufasaha ni:",
              mcq(
                [
                  "Makosa ya sarufi, uakifishaji, matamshi na msamiati",
                  "Makosa ya sarufi pekee",
                  "Makosa ya uakifishaji pekee",
                  "Makosa ya msamiati pekee",
                ],
                0,
              ),
              "Makosa ya sarufi, uakifishaji, matamshi na msamiati",
              ["Makosa ya ufasaha ni makosa yote."],
            ),
            bq({
              key: "k11b-ufasaha-21",
              difficulty: "advanced",
              prompt: "Changanua sentensi 'Anafanya kazi' na 'Anamfanya kazi'.",
              answer: text([
                "'Anafanya kazi' ni ufasaha; 'Anamfanya kazi' ni makosa ya sarufi",
                "'Anafanya kazi' ni ufasaha; 'Anamfanya kazi' ni makosa ya sarufi",
              ]),
              finalAnswer:
                "'Anafanya kazi' ni ufasaha; 'Anamfanya kazi' ni makosa ya sarufi.",
              steps: [
                ["'Anafanya kazi' ni ufasaha", "Tambua sentensi sahihi", "B1"],
                ["'Anamfanya kazi' ni makosa", "Tambua makosa", "A1"],
              ],
            }),
            bq({
              key: "k11b-ufasaha-22",
              difficulty: "advanced",
              prompt: "Eleza athari za makosa ya ufasaha katika maandishi.",
              answer: text([
                "hubadilisha maana",
                "hubadilisha maana na kupoteza alama",
              ]),
              finalAnswer: "Hubadilisha maana na kupoteza alama.",
              steps: [
                ["Makosa hubadilisha maana", "Tambua athari", "B1"],
                ["Kupoteza alama", "Ongeza athari", "A1"],
              ],
            }),
            q1(
              "k11b-ufasaha-23",
              "advanced",
              "Msamiati sahihi ni:",
              mcq(
                [
                  "Maneno yanayotumika sahihi",
                  "Maneno yasiyotumika sahihi",
                  "Maneno yasiyotumika",
                  "Maneno yasiyofaa kabisa",
                ],
                0,
              ),
              "Maneno yanayotumika sahihi",
              ["Msamiati sahihi ni maneno yanayotumika sahihi."],
            ),
            q1(
              "k11b-ufasaha-24",
              "advanced",
              "Ufasaha wa lugha ni muhimu:",
              mcq(
                [
                  "Katika KCSE pekee",
                  "Katika KCSE, chuo kikuu na maisha ya kazi",
                  "Katika KCSE na chuo kikuu",
                  "Katika KCSE, chuo kikuu na ripoti",
                ],
                1,
              ),
              "Katika KCSE, chuo kikuu na maisha ya kazi",
              ["Ufasaha ni muhimu katika KCSE, chuo kikuu na kazi."],
            ),
          ],
        }),
      ],
    },
  ],
};
