import { describe, expect, it } from "vitest";
import { extendVerb, ingForm, isRegularVerb, ngeliAgreement, scramble, tenseSentence, thirdPerson, verbPhrase } from "./language.ts";

const eat = { base: "eat", past: "ate", participle: "eaten" };
const play = { base: "play", past: "played", participle: "played" };

describe("English verb forms", () => {
  it("adds -s, -es or -ies for he, she and it", () => {
    expect(thirdPerson("play")).toBe("plays");
    expect(thirdPerson("watch")).toBe("watches");
    expect(thirdPerson("go")).toBe("goes");
    expect(thirdPerson("carry")).toBe("carries");
    expect(thirdPerson("have")).toBe("has");
  });

  it("builds -ing forms with the spelling rules", () => {
    expect(ingForm("run")).toBe("running");
    expect(ingForm("write")).toBe("writing");
    expect(ingForm("lie")).toBe("lying");
    expect(ingForm("read")).toBe("reading");
    expect(ingForm("see")).toBe("seeing");
    expect(ingForm("play")).toBe("playing");
  });

  it("agrees the verb with the subject in each tense", () => {
    expect(verbPhrase(eat, "simplePresent", "Amina")).toBe("eats");
    expect(verbPhrase(eat, "simplePresent", "they")).toBe("eat");
    expect(verbPhrase(eat, "presentContinuous", "I")).toBe("am eating");
    expect(verbPhrase(eat, "presentContinuous", "we")).toBe("are eating");
    expect(verbPhrase(eat, "presentPerfect", "she")).toBe("has eaten");
    expect(verbPhrase(eat, "presentPerfect", "The boys", { plural: true })).toBe("have eaten");
    expect(verbPhrase(eat, "simplePast", "he")).toBe("ate");
    expect(verbPhrase(eat, "pastContinuous", "you")).toBe("were eating");
    expect(verbPhrase(eat, "pastContinuous", "I")).toBe("was eating");
    expect(verbPhrase(eat, "pastPerfect", "they")).toBe("had eaten");
    expect(verbPhrase(eat, "simpleFuture", "Juma")).toBe("will eat");
  });

  it("forms negatives with do, does and did", () => {
    expect(verbPhrase(play, "simplePresent", "Otieno", { negative: true })).toBe("does not play");
    expect(verbPhrase(play, "simplePresent", "we", { negative: true })).toBe("do not play");
    expect(verbPhrase(play, "simplePast", "she", { negative: true })).toBe("did not play");
    expect(verbPhrase(play, "presentPerfect", "I", { negative: true })).toBe("have not played");
  });

  it("writes a full sentence", () => {
    expect(tenseSentence(play, "pastContinuous", "the girls", "football", { plural: true })).toBe("The girls were playing football.");
  });
});

describe("Kiswahili ngeli", () => {
  it("agrees every word with the noun class", () => {
    expect(ngeliAgreement("A-WA", "umoja").sentence).toBe("Mtoto wangu mzuri amefika.");
    expect(ngeliAgreement("KI-VI", "wingi").sentence).toBe("Viti vyangu vizuri vimeanguka.");
    expect(ngeliAgreement("LI-YA", "umoja").sentence).toBe("Tunda langu zuri limeanguka.");
    expect(ngeliAgreement("U-I", "wingi").sentence).toBe("Miti yangu mizuri imeanguka.");
    expect(ngeliAgreement("I-ZI", "wingi").sentence).toBe("Nyumba zangu nzuri zimeanguka.");
    expect(ngeliAgreement("U-ZI", "umoja").sentence).toBe("Ukuta wangu mzuri umeanguka.");
    expect(ngeliAgreement("YA-YA", "umoja").sentence).toBe("Maji yangu mazuri yamemwagika.");
  });

  it("uses the right demonstrative and accepts another noun", () => {
    expect(ngeliAgreement("KI-VI", "umoja").demoSentence).toBe("Kiti hiki ni kizuri.");
    expect(ngeliAgreement("KI-VI", "umoja", "kitabu").sentence).toBe("Kitabu changu kizuri kimeanguka.");
  });
});

describe("Kiswahili mnyambuliko", () => {
  it("follows vowel harmony in the applied forms", () => {
    expect(extendVerb("pika", "tendea").word).toBe("pikia");
    expect(extendVerb("soma", "tendea").word).toBe("somea");
    expect(extendVerb("cheza", "tendeka").word).toBe("chezeka");
    expect(extendVerb("andika", "tendeka").word).toBe("andikika");
  });

  it("builds every kauli for a regular verb", () => {
    expect(extendVerb("pika", "tendwa").word).toBe("pikwa");
    expect(extendVerb("pika", "tendana").word).toBe("pikana");
    expect(extendVerb("pika", "tendesha").word).toBe("pikisha");
    expect(extendVerb("soma", "tendesha").word).toBe("somesha");
    expect(extendVerb("pika", "tendewa").word).toBe("pikiwa");
    expect(extendVerb("pika", "tendeana").word).toBe("pikiana");
    expect(extendVerb("pika", "tendatenda").word).toBe("pikapika");
    expect(extendVerb("pika", "tenda")).toMatchObject({ root: "pik", extension: "", word: "pika" });
  });

  it("recognises regular verbs", () => {
    expect(isRegularVerb("pika")).toBe(true);
    expect(isRegularVerb("andika")).toBe(true);
    expect(isRegularVerb("nywa")).toBe(false);
    expect(isRegularVerb("jibu")).toBe(false);
  });
});

describe("scramble", () => {
  it("never returns the words in the original order", () => {
    for (let n = 2; n <= 12; n++) {
      const words = Array.from({ length: n }, (_, i) => `w${i}`);
      const out = scramble(words);
      expect(out).not.toEqual(words);
      expect([...out].sort()).toEqual([...words].sort());
    }
  });
});
