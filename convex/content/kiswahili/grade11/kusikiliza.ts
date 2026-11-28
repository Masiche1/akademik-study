import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Kiswahili, additional strand: Kusikiliza na Kuzungumza. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const sautiTable = table(
  ["Sauti", "Mifano", "Maelezo"],
  [
    ["/chw/", "chwema, chacha", "Mchanganyiko wa /ch/ na /w/"],
    ["/shw/", "shwari, shwa", "Mchanganyiko wa /sh/ na /w/"],
    ["/jw/", "jwala, jwe", "Mchanganyiko wa /j/ na /w/"],
    ["/njw/", "njwe, enjwe", "Mchanganyiko wa /nj/ na /w/"],
  ],
  "Sautichangamano (compound sounds) za Kiswahili",
);

const kusikilizaTable = table(
  ["Aina", "Lengo", "Mfano"],
  [
    ["Kusikiliza kwa kina", "Kuelewa maana yote", "Somo la darasani"],
    ["Kusikiliza kwa makini", "Kupata taarifa muhimu", "Taarifa za habari"],
    ["Kusikiliza kwa mapana", "Kuchukua picha nzima", "Hotuba ndefu"],
    ["Kusikiliza kwa haraka", "Kuchukua maelezo muhimu", "Mjadala"],
  ],
  "Aina za kusikiliza",
);

export const kusikilizaNaKuzungumza: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "matamshi-sauti-na-uzungumzaji",
      title: "Matamshi, Sauti na Uzungumzaji",
      description:
        "Tumia matamshi sahihi, tofautisha sautichangamano na zungumza kwa ufasaha katika miktadha mbalimbali.",
      concepts: [
        makeConcept({
          slug: "matamshi-sahihi-sauti-na-sauti-changamano",
          title: "Matamshi sahihi, sauti na sauti changamano",
          summary:
            "Toa sauti kwa usahihi, elewa tofauti za sauti na utamke sauti changamano kama /chw/, /shw/, /jw/ na /njw/.",
          lesson: {
            objectives: [
              "Toa sauti za Kiswahili kwa usahihi",
              "Tofautisha sauti zinazofanana kama /ch/ na /sh/",
              "Tamka sauti changamano kwa ufasaha",
            ],
            explanation: [
              "Matamshi ni sexy za maneno unapotamka. Kiswahili kina sauti za konsonanti na vokali; konsonanti zinazofanana kama /ch/ na /sh/, /j/ na /y/ ni lazima zitofautishwe ili maana isibadilike.",
              "Sauti changamano ni muunganisho wa sauti mbili zinazotamkwa pamoja kama moja, kwa mfano /chw/ katika 'chwema', /shw/ katika 'shwari', /jw/ katika 'jwema' na /njw/ katika 'njema'.",
              "Matamshi bora huhusisha ulimi, midomo, meno na koo kwa usahihi. Mazoezi ya kurudia maneno kama 'chachu shwari' husaidia mdomo kufahamu tofauti.",
              "Matamshi sahihi huongeza ufasaha wa msikilizaji na huzuia kutoeleweka. Katika mazungumzo rasmi, matamshi sahihi huonyesha heshima na ujuzi.",
            ],
            keyFacts: [
              {
                title: "Sauti",
                statement:
                  "Matokeo ya utomvu wa hewa kupitia mdomo, meno na koo.",
              },
              {
                title: "Sauti changamano",
                statement:
                  "Muunganisho wa sauti mbili zinazotamkwa pamoja, k.m. /chw/, /shw/, /jw/, /njw/.",
              },
              {
                title: "Matamshi",
                statement: "Njia sahihi ya kutoa sauti za maneno.",
              },
              {
                title: "Tofauti muhimu",
                statement:
                  "/ch/ ni kali, /sh/ ni ya kutia mkono — tofauti hubadilisha maana.",
              },
            ],
            workedExample: {
              problem:
                "Tofautisha matamshi ya 'chacha' na 'shaka' kwa_student_ wa darasa la 11.",
              steps: [
                "'Cha' hutoka kwa kutia ulimi juu na meno na kutoa hewa — /ch/.",
                "'Sha' hutoka kwa kuweka ulimi nyuma na kutoa hewa taratibu — /sh/.",
                "Fanya mazoezi ya kurudia: chacha, shaka, chwema, shwari.",
              ],
              answer:
                "/ch/ ni sauti kali inayohusisha ulimi mbele; /sh/ ni taratibu na ulimi nyuma",
            },
            commonMistakes: [
              "Kuchanganya /ch/ na /sh/ — hubadilisha maana ya maneno",
              "Kukatiza sauti changamano, k.m. kusema 'cwa' badala ya 'chwa'",
              "Kutamka haraka mno bila kufungua midomo vizuri",
            ],
            realLifeLink:
              "Waandishi wa habari na waongozaji mijadala hutangazwa kwa matamshi sahihi — sauti mbaya hupunguza uaminifu.",
            diagrams: [sautiTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Sauti",
              statement: "Matokeo ya utomvu wa hewa kupitia ala za matamshi.",
            },
            {
              kind: "convention",
              title: "Sauti changamano",
              statement: "Sauti mbili zinazounganishwa kutamkwa kama moja.",
            },
            {
              kind: "principle",
              title: "Matamshi sahihi",
              statement:
                "Toa kila sauti kwa njia unayostahili ili maana ibaki sahihi.",
            },
          ],
          questions: [
            vq({
              key: "swa11-sikiliza-1",
              difficulty: "foundation",
              prompt: "Nini sauti changamano? Toa mfano mmoja.",
              answer: mcq(
                [
                  "Sauti moja ya konsonanti",
                  "Muunganisho wa sauti mbili zinazotamkwa pamoja",
                  "Sauti ya vokali ndefu",
                  "Kivumishi cha sifa",
                ],
                1,
              ),
              finalAnswer:
                "Muunganisho wa sauti mbili zinazotamkwa pamoja, k.m. /chw/",
              steps: [
                s(
                  "Kumbuka ufafanuzi wa sauti changamano",
                  "Msingi wa dhana.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "swa11-sikiliza-2",
              difficulty: "foundation",
              prompt: "Neno gani lina sauti changamano /shw/?",
              answer: mcq(["chacha", "shwari", "jua", "njia"], 1),
              finalAnswer: "shwari",
              steps: [
                s("Tafuta neno lenye /shw/", "Chagua jibu sahihi.", "B1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-3",
              difficulty: "standard",
              prompt: "Eleza tofauti kati ya /ch/ na /sh/ ukitumia mifano.",
              answer: text(
                "/ch/ ni sauti kali na ulimi mbele kama 'chama'; /sh/ ni taratibu na ulimi nyuma kama 'shamba'",
                "ch ni kali, sh ni taratibu",
              ),
              finalAnswer:
                "/ch/ ni kali na /sh/ ni taratibu; zinatofautisha maana",
              steps: [
                s("Eleza /ch/", "Sauti kali.", "M1"),
                s("Eleza /sh/", "Sauti taratibu.", "A1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-4",
              difficulty: "standard",
              prompt:
                "Toa hoja mbili za muhimu za matamshi sahihi katika mazungumzo rasmi.",
              answer: text(
                "huonyesha ujuzi na heshima; huzuia kutoeleweka na hufafanua maana",
                "huongeza ufasaha na huzuia kutoeleweka",
              ),
              finalAnswer:
                "Huongeza ufasaha, huzuia kutoeleweka na huonyesha heshima",
              steps: [
                s("Hoja ya kwanza", "Ufasaha/heshima.", "B1"),
                s("Hoja ya pili", "Kueleweka.", "B1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-5",
              difficulty: "advanced",
              prompt:
                "Mwanafunzi anasema 'njema' akitamka 'nema'. Changanua athari na urekebishe.",
              answer: text(
                "inatoboa maana na sauti; sahihi ni 'njema' kwa sauti changamano /njw/",
                "inahitaji sauti /njw/ kamili",
              ),
              finalAnswer:
                "Inapoteza sauti changamano /njw/ na kubadilisha matamshi ya neno",
              steps: [
                s("Tambua kosa", "Sauti imekatizwa.", "M1"),
                s("Toa marekebisho", "Tamka /njw/ kikamilifu.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "kusikiliza-kwa-aina-na-mazoezi",
          title: "Aina za kusikiliza na mazoezi",
          summary:
            "Tambua aina za kusikiliza na tumia mbinu sahihi za kufuatilia ujumbe katika miktadha tofauti.",
          lesson: {
            objectives: [
              "Tambua aina nne za kusikiliza",
              "Chagua mbinu sahihi kwa kila muktadha",
              "Fuatilia ujumbe kwa makini bila kukosa mambo muhimu",
            ],
            explanation: [
              "Kusikiliza ni zaidi ya kusikia — ni kupokea, kuelewa na kutathmini ujumbe. Aina kuu ni: kusikiliza kwa kina (kuelewa maana yote), kwa makini (kuchukua taarifa muhimu), kwa mapana (picha nzima) na kwa haraka (maelezo muhimu tu).",
              "Kila muktadha unahitaji aina tofauti. Katika somo la darasani unahitaji kusikiliza kwa kina; katika taarifa za habari unahitaji kusikiliza kwa makini; katika hotuba ndefu unahitaji kusikiliza kwa mapana.",
              "Mizesa ya kufuatilia ujumbe ni: makini bila kukata tamaa, kuandika kumbukumbu fupi, kuuliza maswali ya ufafanuzi, na kutathmini mantiki ya mzungumzaji.",
              "Kusikiliza pia kunajumuisha kusikiliza ishara zisizo za maneno — toni ya sauti, uso na ishara za mkono husaidia kuelewa hisia na kusudi la mzungumzaji.",
            ],
            keyFacts: [
              {
                title: "Kusikiliza kwa kina",
                statement: "Kuelewa maana yote ya ujumbe.",
              },
              {
                title: "Kusikiliza kwa makini",
                statement: "Kuchukua taarifa muhimu kwa haraka.",
              },
              {
                title: "Kusikiliza kwa mapana",
                statement: "Kuchukua picha nzima ya hotuba au somo.",
              },
              {
                title: "Ishara zisizo za maneno",
                statement: "Toni, uso na ishara ya mkono.",
              },
            ],
            workedExample: {
              problem:
                "Mwalimu anatoa hotuba ndefu kuhusu utunzaji wa mazingira. Aina gani ya kusikiliza inafaa zaidi? Kwa nini?",
              steps: [
                "Hotuba ndefu → kusikiliza kwa mapana.",
                "Lengo ni picha nzima ya hoja, si taarifa moja.",
                "Andika vidokezo vya hoja kuu kila kipindi.",
              ],
              answer:
                "Kusikiliza kwa mapana — kwa sababu hotuba ndefu inahitaji uelewa wa hoja zote, si undani wa kila nukta",
            },
            commonMistakes: [
              "Kusikiliza kwa mapana wakati unahitaji maelezo ya haraka",
              "Kutokuandika vidokezo na kusahau hoja muhimu",
              "Kujiingiza katika mjadala wa ndani badala ya kusikiliza",
            ],
            realLifeLink:
              "Katika mikutano ya shule na balozi za utawala, kusikiliza kwa makini hukupa taarifa sahihi za uamuzi.",
            diagrams: [kusikilizaTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Kusikiliza",
              statement:
                "Kupokea, kuelewa na kutathmini ujumbe wa mzungumzaji.",
            },
            {
              kind: "principle",
              title: "Aina ya kusikiliza",
              statement: "Chagua aina inayolingana na muktadha na lengo.",
            },
            {
              kind: "principle",
              title: "Ishara zisizo za maneno",
              statement:
                "Sikiliza sauti na ishara pamoja ili uelewe kikamilifu.",
            },
          ],
          questions: [
            vq({
              key: "swa11-sikiliza-6",
              difficulty: "foundation",
              prompt: "Taja aina nne za kusikiliza unazojua.",
              answer: mcq(
                [
                  "Sikio, macho, pua, mdomo",
                  "Kina, makini, mapana, haraka",
                  "Darasani, nyumbani, shuleni, sokoni",
                  "Sauti, maandishi, ishara, hisia",
                ],
                1,
              ),
              finalAnswer: "Kina, makini, mapana na haraka (kwa mtiririko)",
              steps: [s("Kumbuka orodha", "Aina za kusikiliza.", "B1")],
            }),
            vq({
              key: "swa11-sikiliza-7",
              difficulty: "foundation",
              prompt:
                "Unasikiliza taarifa za habari za saa sita. Aina gani ya kusikiliza inafaa?",
              answer: mcq(["Kina", "Makini", "Mapana", "Haraka"], 1),
              finalAnswer: "Makini",
              steps: [
                s("Taarifa za habari → taarifa muhimu", "Chagua aina.", "B1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-8",
              difficulty: "standard",
              prompt:
                "Eleza hatua mbili za kufuatilia hotuba ndefu kwa ufanisi.",
              answer: text(
                "andika vidokezo vya hoja kuu; uliza maswali ya ufafanuzi mwishoni au wakati wa mapumziko",
                "andika vidokezo na uliza maswali",
              ),
              finalAnswer:
                "Andika vidokezo vya hoja kuu na uliza maswali ya ufafanuzi",
              steps: [
                s("Hatua ya kwanza", "Vidokezo.", "M1"),
                s("Hatua ya pili", "Maswali.", "A1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-9",
              difficulty: "standard",
              prompt:
                "Kwa nini kusikiliza ishara zisizo za maneno ni muhimu? Toa mfano mmoja.",
              answer: text(
                "huonyesha hisia na kusudi; k.m. toni ya hasira au tabasamu hufafanua maana ya maneno",
                "huonyesha hisia; mf. toni ya sauti",
              ),
              finalAnswer:
                "Huonyesha hisia na kusudi la mzungumzaji; k.m. toni au uso",
              steps: [
                s("Sababu", "Hisia/kusudi.", "M1"),
                s("Mfano", "Toni au uso.", "A1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-10",
              difficulty: "advanced",
              prompt:
                "Mwanafunzi anasema 'Nilikuwa nasikiliza lakini sikuelewa.' Changanua dhana na toa ushauri wa vitendo.",
              answer: text(
                "kusikiliza kunahitaji makini na kufuatilia; andika vidokezo, toa alama za maswali, rudia kwa sauti na usome baadae",
                "fanya bidii: vidokezo, maswali, urudia",
              ),
              finalAnswer:
                "Kusikiliza kwa makini kunahitaji maandalizi na kurudia; tumia vidokezo na maswali",
              steps: [
                s("Tambua tatizo", "Kusikiliza si passive.", "M1"),
                s("Toa suluhisho", "Vidokezo, maswali, urudia.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "uzungumzaji-mjadala-na-hotuba",
          title: "Uzungumzaji, mjadala na hotuba",
          summary:
            "Zungumza kwa ufasaha katika mjadala na hotuba, kwa kutumia lugha sahihi na ishara za mwili.",
          lesson: {
            objectives: [
              "Shiriki mjadala kwa heshima na hoja zenye mantiki",
              "Toa hotuba fupi kwa mpangilio sahihi",
              "Tumia ishara za mwili na toni ya sauti ipasavyo",
            ],
            explanation: [
              "Uzungumzaji ni uelekezaji wa mawazo kwa mdomo kwa mpangilio, lugha na toni inayofaa. Katika mjadala, kila mshiriki anapaswa kusikiliza wengine, kutoa hoja na kuzingatia-counter hoja kwa heshima.",
              "Mjadala bora unaanzishwa na utangulizi mfupi wa mada, kisha hoja za kuunga na kuupinga. Mwisho hukamilishwa kwa hitimisho linalochukua upande wa ushahidi, si wa hasira.",
              "Hotuba ni toleo la kuzungumza kwa hadhira; inahitaji utangulizi wa kuvutia, mwili wenye hoja na hitimisho la kukumbusha. Tumia mifano, sauti ya kutosha na jopo la macho.",
              "Ishara za mwili — mikono, uso, msimamo — husaidia au kuangamiza ujumbe. Mikono mikali na macho ya kutazama chini hupunguza uaminifu; jopo la macho la kudumu huongeza.",
            ],
            keyFacts: [
              {
                title: "Mjadala",
                statement:
                  "Majadiliano yenye hoja za kuunga na kuupinga kwa heshima.",
              },
              {
                title: "Hotuba",
                statement: "Kuzungumza kwa hadhira kwa mpangilio na kusudi.",
              },
              {
                title: "Ishara za mwili",
                statement:
                  "Mikono, uso na msimamo huongeza au kupunguza uaminifu.",
              },
              {
                title: "Jopo la macho",
                statement:
                  "Kutazama walengwa hupunguza wasiwasi na huongeza uunganishaji.",
              },
            ],
            workedExample: {
              problem:
                "Andaa hitimisho la mjadala kuhusu 'Mitandao ya kijamii inapaswa kudhibitiwa shuleni'.",
              steps: [
                "Toa hoja kuu za pande zote mbili.",
                "Chagua upande unaotegemea ushahidi.",
                "Funga kwa pendekezo halisi.",
              ],
              answer:
                "'Ingawa mitandao huongeza maarifa, udhibiti wa wakati na maudhui unahitajika ili kulinda afya ya akili ya wanafunzi.'",
            },
            commonMistakes: [
              "Kukatisha wengine wakati wa mjadala",
              "Kutoa hoja bila ushahidi",
              "Kusoma hotuba kwa sauti ndogo au bila jopo la macho",
              "Kuhitimisha kwa hasira badala ya hoja",
            ],
            realLifeLink:
              "Bunge, mikutano ya PTA na mijadala ya shule yanahitaji ufasaha wa kuzungumza kwa hadhira.",
            diagrams: [kusikilizaTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Heshima katika mjadala",
              statement:
                "Sikiliza, toa hoja na shughulikia counter-hoja kwa adabu.",
            },
            {
              kind: "convention",
              title: "Muundo wa hotuba",
              statement: "Utangulizi, mwili wa hoja, hitimisho.",
            },
            {
              kind: "principle",
              title: "Uaminifu",
              statement:
                "Toni, jopo la macho na ishara za mwili huonyesha imani.",
            },
          ],
          questions: [
            vq({
              key: "swa11-sikiliza-11",
              difficulty: "foundation",
              prompt: "Ni zipi sehemu tatu za hotuba fupi?",
              answer: mcq(
                [
                  "Utangulizi, mwili, hitimisho",
                  "Jina, anwani, sahihi",
                  "Hoja, ushahidi, maoni",
                  "Maswali, majibu, hitimisho",
                ],
                0,
              ),
              finalAnswer: "Utangulizi, mwili na hitimisho",
              steps: [s("Kumbuka muundo", "Sehemu tatu.", "B1")],
            }),
            vq({
              key: "swa11-sikiliza-12",
              difficulty: "foundation",
              prompt:
                "Ni ishara gani ya mwili hupunguza uaminifu katika hotuba?",
              answer: mcq(
                [
                  "Jopo la macho la kudumu",
                  "Kusoma kwa sauti ndogo",
                  "Kusimama wima",
                  "Kutoa mifano",
                ],
                1,
              ),
              finalAnswer: "Kusoma kwa sauti ndogo",
              steps: [s("Chagua ishara mbaya", "Sauti ndogo.", "B1")],
            }),
            vq({
              key: "swa11-sikiliza-13",
              difficulty: "standard",
              prompt: "Eleza jukumu la ushahidi katika mjadala.",
              answer: text(
                "huimarisha hoja na kuifanya iwe na nguvu; hoja bila ushahidi hupoteza uaminifu",
                "huifanya hoja kuwa na nguvu",
              ),
              finalAnswer: "Ushahidi huimarisha hoja na kuifanya iwe na nguvu",
              steps: [
                s("Jukumu", "Kuimarisha hoja.", "M1"),
                s("Athari", "Bila ushahidi hoja ni dhaifu.", "A1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-14",
              difficulty: "standard",
              prompt:
                "Taja mbinu mbili za kushughulikia counter-hoja kwa heshima.",
              answer: text(
                "sikiliza bila kukata; jibu kwa hoja na ushahidi badala ya hasira",
                "sikiliza na jibu kwa ushahidi",
              ),
              finalAnswer:
                "Sikiliza counter-hoja na jibu kwa hoja na ushahidi bila hasira",
              steps: [
                s("Mbinu ya kwanza", "Sikiliza.", "B1"),
                s("Mbinu ya pili", "Jibu kwa ushahidi.", "B1"),
              ],
            }),
            vq({
              key: "swa11-sikiliza-15",
              difficulty: "advanced",
              prompt:
                "Andika sentensi moja ya hitimisho la hotuba kuhusu haja ya kusoma.",
              answer: text(
                "'Kwa hiyo, kusoma si tu nyenzo ya maarifa bali ni ufunguo wa mustakabali wetu wote.'",
                "sentensi inayokumbusha thamani ya kusoma",
              ),
              finalAnswer:
                "Sentensi ya kukumbusha thamani ya kusoma na mustakabali",
              steps: [
                s("Chagua mtazamo", "Thamani ya kusoma.", "M1"),
                s("Andika sentensi", "Kumbusha msikilizaji.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
