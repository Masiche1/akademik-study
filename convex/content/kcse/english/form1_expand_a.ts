import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, passage, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 English — expansion A.
 * Covers the remaining Form 1 grammar topics (nouns/pronouns,
 * verbs/modals, adjectives/adverbs, prepositions/conjunctions,
 * sentence types, advanced punctuation, perfect and continuous
 * tenses), deeper comprehension skills, report writing and
 * word skills (synonyms, antonyms, homophones, spelling). */

const nounsPronouns = makeConcept({
  slug: "nouns-pronouns-and-determiners",
  title: "Nouns, pronouns and determiners",
  summary:
    "Classify nouns, form plurals correctly, and choose the right pronoun and determiner for each context.",
  lesson: {
    objectives: [
      "Classify nouns as proper, common, collective or abstract",
      "Form regular and irregular plurals correctly",
      "Choose correct pronouns (personal, possessive, reflexive, demonstrative, indefinite)",
    ],
    explanation: [
      "Nouns name people, places, things or ideas. Proper nouns name specific things and take capitals (Nairobi, Mount Kenya); common nouns are general (city, mountain). Collective nouns name a group acting as one (team, flock, committee); abstract nouns name ideas or qualities we cannot touch (honesty, courage, freedom).",
      "Most nouns form plurals with -s or -es (book/books, box/boxes), but watch the spelling rules: consonant + y changes to -ies (baby/babies), -f/-fe often becomes -ves (knife/knives, wife/wives), and some are irregular (child/children, ox/oxen, mouse/mice). Uncountable nouns like rice, water and information have no plural.",
      "Pronouns replace nouns so we avoid repetition. Personal pronouns change with case: subject (I, he, she, they) and object (me, him, her, them). Possessive pronouns show ownership without a noun after them (mine, yours, hers, theirs); possessive determiners need a noun (my, your, her). Reflexive pronouns end in -self/-selves and refer back to the subject (himself, themselves). Demonstratives (this, that, these, those) point out things; indefinites (everyone, somebody, each) refer to non-specific people or things.",
    ],
    keyFacts: [
      {
        title: "Plural rules",
        statement:
          "-s/-es normally; consonant + y → -ies; -f/-fe → -ves; irregulars: child/children, ox/oxen, mouse/mice.",
      },
      {
        title: "Pronoun case",
        statement:
          "Subject pronouns do the action; object pronouns receive it. Possessives show ownership.",
      },
      {
        title: "Collective nouns",
        statement:
          "A collective noun names a group treated as a unit — a team, a flock, a committee.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct word: 'The children fed ___ (they/theirselves/them) at the river.'",
      steps: [
        "The pronoun refers back to the subject 'the children' doing the action to themselves.",
        "A reflexive pronoun is needed because the subject and object are the same.",
        "The plural reflexive is 'themselves', so the sentence reads 'The children fed themselves at the river.'",
      ],
      answer: "themselves",
    },
    commonMistakes: [
      "Writing 'childs' or 'oxs' instead of 'children' and 'oxen'",
      "Using 'theirselves' — the correct form is 'themselves'",
      "Confusing possessive determiners with possessive pronouns: 'her bag' but 'the bag is hers'",
      "Using 'me' as a subject: 'Me and John went' should be 'John and I went'",
    ],
    realLifeLink:
      "Correct pronoun use avoids confusion in instructions and letters; plural rules matter when writing quantities, shopping lists and reports.",
  },
  principles: [
    {
      kind: "convention",
      title: "Plural formation",
      statement:
        "Regular plurals add -s/-es; apply y→ies, f/fe→ves and learn the irregular plurals.",
    },
    {
      kind: "convention",
      title: "Pronoun agreement",
      statement:
        "A pronoun must agree with its antecedent in number, person and gender, and take the correct case.",
    },
  ],
  questions: [
    q1(
      "kceng-a-nouns-01",
      "foundation",
      "What is the correct plural of 'ox'?",
      mcq(["oxes", "oxen", "oxs", "oxies"], 1),
      "oxen",
      ["'Ox' is an irregular noun; its plural is 'oxen'."],
    ),
    q1(
      "kceng-a-nouns-02",
      "foundation",
      "Which of the following is a collective noun?",
      mcq(["teacher", "flock", "honesty", "Nairobi"], 1),
      "flock",
      [
        "A collective noun names a group — a flock of birds, a team of players.",
      ],
    ),
    q1(
      "kceng-a-nouns-03",
      "foundation",
      "Which word is a proper noun?",
      mcq(["city", "mountain", "Mount Kenya", "river"], 2),
      "Mount Kenya",
      [
        "Proper nouns name specific people, places or things and take capitals.",
      ],
    ),
    q1(
      "kceng-a-nouns-04",
      "foundation",
      "Which noun is uncountable?",
      mcq(["egg", "rice", "banana", "chair"], 1),
      "rice",
      ["'Rice' cannot be counted one by one and has no plural form."],
    ),
    q1(
      "kceng-a-nouns-05",
      "foundation",
      "In the sentence 'She gave him the letter', which word is a pronoun?",
      mcq(["She", "gave", "letter", "the"], 0),
      "She",
      ["'She' replaces the name of a person, so it is a pronoun."],
    ),
    q1(
      "kceng-a-nouns-06",
      "foundation",
      "Choose the correct possessive pronoun: 'This pen is ___. Do not take it.'",
      mcq(["my", "mine", "me", "I"], 1),
      "mine",
      ["A possessive pronoun stands alone without a noun after it — 'mine'."],
    ),
    q1(
      "kceng-a-nouns-07",
      "standard",
      "What is the correct plural of 'baby'?",
      mcq(["babys", "babyes", "babies", "babie"], 2),
      "babies",
      ["Consonant + y changes to -ies: baby → babies."],
    ),
    q1(
      "kceng-a-nouns-08",
      "standard",
      "Which sentence uses pronouns correctly?",
      mcq(
        [
          "Me and Wanjiru went to the market.",
          "Wanjiru and I went to the market.",
          "Wanjiru and me went to the market.",
          "I and Wanjiru went to the market.",
        ],
        1,
      ),
      "Wanjiru and I went to the market.",
      [
        "The subject of the sentence needs subject pronouns: 'Wanjiru and I'. 'Me' is an object pronoun.",
      ],
    ),
    q1(
      "kceng-a-nouns-09",
      "standard",
      "Which word is a demonstrative pronoun?",
      mcq(["everyone", "this", "herself", "quickly"], 1),
      "this",
      ["Demonstratives point out things: this, that, these, those."],
    ),
    bq({
      key: "kceng-a-nouns-10",
      difficulty: "standard",
      prompt:
        "Identify the type of noun in each underlined word: 'The committee (a) discussed the honesty (b) of the chief (c).'",
      answer: text([
        "committee = collective noun, honesty = abstract noun, chief = common noun",
        "collective, abstract, common",
      ]),
      finalAnswer:
        "committee = collective, honesty = abstract, chief = common noun.",
      steps: [
        [
          "'Committee' names a group acting as one → collective noun.",
          "Collective nouns name groups.",
          "B1",
        ],
        [
          "'Honesty' names a quality or idea → abstract noun; 'chief' is a general person noun → common noun.",
          "Abstract nouns name ideas; common nouns are general.",
          "A1",
        ],
      ],
      notes: ["Accept 'group noun' for collective noun."],
    }),
    q1(
      "kceng-a-nouns-11",
      "standard",
      "Choose the correct pronoun: 'Everyone in the class brought ___ own book.'",
      mcq(["their", "his or her", "its", "them"], 1),
      "his or her",
      [
        "'Everyone' is singular, so the possessive determiner must be singular: 'his or her'.",
      ],
    ),
    q1(
      "kceng-a-nouns-12",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "Neither of the boys has brought their ball.",
          "Neither of the boys have brought his ball.",
          "Neither of the boys has brought his ball.",
          "Neither of the boys has brought him ball.",
        ],
        2,
      ),
      "Neither of the boys has brought his ball.",
      [
        "'Neither' is singular, so the verb 'has' and the singular pronoun 'his' are required.",
      ],
    ),
    q1(
      "kceng-a-nouns-13",
      "standard",
      "Which noun has an irregular plural that does NOT follow the usual rules?",
      mcq(["box", "church", "child", "day"], 2),
      "child",
      ["'Child' → 'children'; the others simply add -es or -s."],
    ),
    bq({
      key: "kceng-a-nouns-14",
      difficulty: "advanced",
      prompt:
        "Rewrite the sentence replacing the repeated noun with suitable pronouns: 'Mary took Mary's bag and Mary put Mary's bag on the chair.'",
      answer: text([
        "Mary took her bag and she put it on the chair.",
        "She took her bag and put it on the chair.",
      ]),
      finalAnswer: "Mary took her bag and she put it on the chair.",
      steps: [
        [
          "Replace 'Mary's' (possessive determiner) with 'her' before 'bag'.",
          "A possessive determiner needs a noun after it.",
          "M1",
        ],
        [
          "Replace the second 'Mary' with subject pronoun 'she' and the second 'Mary's bag' with object pronoun 'it'.",
          "Pronouns must agree in number, person and case with what they replace.",
          "A1",
        ],
      ],
      notes: [
        "Accept any version that removes the repetition with correct pronouns.",
      ],
    }),
    q1(
      "kceng-a-nouns-15",
      "foundation",
      "Which word is an indefinite pronoun?",
      mcq(["she", "those", "somebody", "myself"], 2),
      "somebody",
      [
        "Indefinite pronouns refer to non-specific people or things: somebody, everyone, anything.",
      ],
    ),
  ],
});

const verbsModals = makeConcept({
  slug: "verbs-auxiliaries-and-modals",
  title: "Verbs, auxiliaries and modals",
  summary:
    "Use auxiliaries and modal verbs correctly to express ability, obligation, permission and probability.",
  lesson: {
    objectives: [
      "Distinguish main verbs from auxiliary verbs",
      "Use modals to express ability, obligation, permission and probability",
      "Recognise correct past participle forms",
    ],
    explanation: [
      "An auxiliary (helping) verb works with a main verb to show tense, voice or mood — 'is' in 'She is running', 'have' in 'They have finished', 'will' in 'We will go'. The main verb carries the core meaning.",
      "Modal verbs express the speaker's attitude: ability (can, could), obligation (must, have to), advice (should, ought to), permission (may, can, could) and probability (may, might, must). Modals are always followed by the base form of the verb — 'She can swim', never 'She can to swim'.",
      "Past participles are used with perfect tenses and the passive. Regular verbs add -ed (walked, played); irregular ones must be learnt: write/wrote/written, swim/swam/swum, break/broke/broken, buy/bought/bought, see/saw/seen.",
    ],
    keyFacts: [
      {
        title: "Modal + base verb",
        statement:
          "After a modal use the bare verb: 'must go', 'should study'.",
      },
      {
        title: "Modal meanings",
        statement:
          "can = ability; must = strong obligation or deduction; should = advice; may/might = permission or possibility.",
      },
      {
        title: "Irregular participles",
        statement: "written, swum, broken, bought, seen, eaten, taken, gone.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct modal: 'You look very tired. You ___ go to bed early.'",
      steps: [
        "The speaker is giving advice, not stating a rule or permission.",
        "The modal for advice is 'should'.",
        "Result: 'You should go to bed early.'",
      ],
      answer: "should",
    },
    commonMistakes: [
      "Adding 'to' after a modal: 'must to finish' should be 'must finish'",
      "Using 'must' for advice when 'should' is meant",
      "Confusing past participles: 'I have went' should be 'I have gone'",
    ],
    realLifeLink:
      "Modals shape polite requests and rules — 'Could you help me?', 'You must wear a uniform' — and appear constantly in instructions and notices.",
  },
  principles: [
    {
      kind: "convention",
      title: "Modal + base form",
      statement:
        "A modal verb is always followed by the base (uninflected) form of the main verb.",
    },
    {
      kind: "definition",
      title: "Modal verb",
      statement:
        "A modal is an auxiliary verb expressing ability, obligation, permission, advice or probability.",
    },
  ],
  questions: [
    q1(
      "kceng-a-verbs-01",
      "foundation",
      "Which modal expresses ability?",
      mcq(["must", "can", "should", "may"], 1),
      "can",
      ["'Can' expresses ability: 'She can swim.'"],
    ),
    q1(
      "kceng-a-verbs-02",
      "foundation",
      "'Must' is used to express:",
      mcq(
        ["possibility", "strong obligation", "past habit", "polite request"],
        1,
      ),
      "strong obligation",
      ["'Must' shows strong obligation or a firm rule."],
    ),
    q1(
      "kceng-a-verbs-03",
      "foundation",
      "In 'She is reading a book', which word is the auxiliary verb?",
      mcq(["She", "is", "reading", "book"], 1),
      "is",
      ["'Is' helps 'reading' form the present continuous tense."],
    ),
    q1(
      "kceng-a-verbs-04",
      "foundation",
      "What is the past participle of 'write'?",
      mcq(["writed", "wrote", "written", "writing"], 2),
      "written",
      ["'Write' is irregular: write / wrote / written."],
    ),
    q1(
      "kceng-a-verbs-05",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "You must to finish your homework.",
          "You must finishing your homework.",
          "You must finish your homework.",
          "You must finished your homework.",
        ],
        2,
      ),
      "You must finish your homework.",
      ["A modal is followed by the base form of the verb, with no 'to'."],
    ),
    q1(
      "kceng-a-verbs-06",
      "standard",
      "'You ___ smoke here. It is against the rules.' Choose the best modal.",
      mcq(["may", "might", "must not", "could"], 2),
      "must not",
      ["A rule forbidding something calls for 'must not' (prohibition)."],
    ),
    q1(
      "kceng-a-verbs-07",
      "standard",
      "'It ___ rain this afternoon; the sky is very cloudy.' Choose the best modal.",
      mcq(["must", "might", "shall", "ought"], 1),
      "might",
      ["Uncertainty about the future is expressed with 'might' or 'may'."],
    ),
    q1(
      "kceng-a-verbs-08",
      "standard",
      "Which is the correct past participle? 'She has ___ the race.'",
      mcq(["swim", "swam", "swum", "swumed"], 2),
      "swum",
      ["'Swim' is irregular: swim / swam / swum."],
    ),
    q1(
      "kceng-a-verbs-09",
      "standard",
      "Which sentence uses a modal to give advice?",
      mcq(
        [
          "You must wear a helmet when cycling.",
          "You should see a doctor about that cough.",
          "You can swim very well.",
          "You may leave now.",
        ],
        1,
      ),
      "You should see a doctor about that cough.",
      [
        "'Should' gives advice; the others state rules, ability and permission.",
      ],
    ),
    q1(
      "kceng-a-verbs-10",
      "advanced",
      "Choose the best modal for a confident deduction: 'That noise outside — it ___ be the neighbour's dog.'",
      mcq(["must", "might", "may", "could"], 0),
      "must",
      [
        "'Must' expresses a confident deduction: strong evidence makes it almost certain.",
      ],
    ),
    bq({
      key: "kceng-a-verbs-11",
      difficulty: "advanced",
      prompt:
        "Rewrite the sentence using the correct modal: 'It is necessary for you to submit the form by Friday.' Use one modal verb.",
      answer: text([
        "You must submit the form by Friday.",
        "You have to submit the form by Friday.",
      ]),
      finalAnswer: "You must submit the form by Friday.",
      steps: [
        [
          "'It is necessary' expresses obligation.",
          "Obligation is expressed by 'must' or 'have to'.",
          "M1",
        ],
        [
          "Follow the modal with the base verb 'submit', keeping 'by Friday'.",
          "Modal + base verb; keep the time expression.",
          "A1",
        ],
      ],
      notes: ["Accept 'have to' as equivalent to 'must' here."],
    }),
    q1(
      "kceng-a-verbs-12",
      "foundation",
      "Which modal best completes: '___ I borrow your pen for a moment?' (polite request)",
      mcq(["Must", "May", "Shall", "Would to"], 1),
      "May",
      ["'May' is the polite modal for asking permission."],
    ),
    q1(
      "kceng-a-verbs-13",
      "advanced",
      "'When I was young, we ___ visit our grandmother every Sunday.' Choose the best word.",
      mcq(["use to", "used to", "are used to", "using to"], 1),
      "used to",
      ["'Used to' describes a past habit that no longer happens."],
    ),
    q1(
      "kceng-a-verbs-14",
      "foundation",
      "What is the past participle of 'break'?",
      mcq(["breaked", "broke", "broken", "breaking"], 2),
      "broken",
      ["'Break' is irregular: break / broke / broken."],
    ),
    q1(
      "kceng-a-verbs-15",
      "foundation",
      "In 'They have finished the work', the main verb is:",
      mcq(["They", "have", "finished", "work"], 2),
      "finished",
      ["'Finished' carries the core meaning; 'have' is the auxiliary."],
    ),
  ],
});

const adjectivesAdverbs = makeConcept({
  slug: "adjectives-adverbs-and-comparison",
  title: "Adjectives, adverbs and comparison",
  summary:
    "Choose adjectives and adverbs correctly and form comparatives and superlatives.",
  lesson: {
    objectives: [
      "Distinguish adjectives from adverbs and use them correctly",
      "Form comparative and superlative degrees",
      "Choose the correct degree for comparison contexts",
    ],
    explanation: [
      "Adjectives describe nouns: 'a tall boy', 'red soil'. Adverbs describe verbs, adjectives or other adverbs, often ending in -ly: 'ran quickly', 'very tall'. A common test: if the word describes a noun, it is an adjective; if it describes how an action happened, it is an adverb.",
      "The comparative compares two things (taller, more careful); the superlative compares three or more (tallest, most careful). Short adjectives add -er/-est (big/bigger/biggest); longer ones use more/most (beautiful/more beautiful/most beautiful). Irregular forms must be memorised: good/better/best, bad/worse/worst, far/farther/farthest, little/less/least, many/more/most.",
      "Beware the tricky pairs: 'good' is an adjective but 'well' is the adverb ('She sings well', not 'She sings good'); 'bad' → 'badly' as an adverb. Use 'fewer' for countable nouns and 'less' for uncountable ones: 'fewer students', 'less water'.",
    ],
    keyFacts: [
      {
        title: "Adjective vs adverb",
        statement:
          "Adjective describes a noun; adverb describes a verb/adjective and often ends in -ly.",
      },
      {
        title: "Comparison forms",
        statement:
          "Short words: -er/-est; long words: more/most; irregulars: good/better/best, bad/worse/worst.",
      },
      {
        title: "good vs well",
        statement:
          "'Good' describes nouns; 'well' describes actions: 'a good singer', 'sings well'.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct word: 'This is the ___ (interesting) book I have ever read.'",
      steps: [
        "The phrase 'I have ever read' implies comparison with many books — the superlative is needed.",
        "'Interesting' is a long adjective, so the superlative uses 'most'.",
        "Result: 'This is the most interesting book I have ever read.'",
      ],
      answer: "most interesting",
    },
    commonMistakes: [
      "Using an adjective where an adverb is needed: 'She sings good' should be 'She sings well'",
      "Saying 'more taller' — never combine 'more' with -er",
      "Using 'bad' as an adverb: 'He played bad' should be 'He played badly'",
    ],
    realLifeLink:
      "Comparison appears in reviews, advertisements and reports — 'the fastest route', 'the best school' — and choosing the right degree makes writing precise.",
  },
  principles: [
    {
      kind: "convention",
      title: "Comparison formation",
      statement:
        "Comparative/superlative: short adjectives take -er/-est; long adjectives take more/most; learn the irregulars.",
    },
    {
      kind: "principle",
      title: "Adjective position",
      statement:
        "Adjectives usually come before the noun they describe or after linking verbs like 'is' and 'seems'.",
    },
  ],
  questions: [
    q1(
      "kceng-a-adj-01",
      "foundation",
      "An adjective describes:",
      mcq(["a verb", "a noun", "another adverb only", "a preposition"], 1),
      "a noun",
      ["Adjectives give information about nouns."],
    ),
    q1(
      "kceng-a-adj-02",
      "foundation",
      "In 'The quick fox jumped', which word is the adjective?",
      mcq(["The", "quick", "fox", "jumped"], 1),
      "quick",
      ["'Quick' describes the noun 'fox'."],
    ),
    q1(
      "kceng-a-adj-03",
      "foundation",
      "What is the comparative of 'big'?",
      mcq(["biggest", "biger", "more big", "bigger"], 3),
      "bigger",
      ["Short adjectives form the comparative with -er: big → bigger."],
    ),
    q1(
      "kceng-a-adj-04",
      "foundation",
      "What is the superlative of 'good'?",
      mcq(["goodest", "better", "best", "most good"], 2),
      "best",
      ["'Good' is irregular: good / better / best."],
    ),
    q1(
      "kceng-a-adj-05",
      "standard",
      "Choose the correct adverb form: 'She sings ___.'",
      mcq(["beautiful", "beautifully", "beauty", "beautifuly"], 1),
      "beautifully",
      ["The adverb describing 'sings' is 'beautifully'."],
    ),
    q1(
      "kceng-a-adj-06",
      "standard",
      "Choose the correct comparative: 'This road is ___ than that one.'",
      mcq(["bad", "worse", "worst", "more bad"], 1),
      "worse",
      ["'Bad' is irregular: bad / worse / worst."],
    ),
    q1(
      "kceng-a-adj-07",
      "standard",
      "For a long adjective like 'expensive', the superlative is formed with:",
      mcq(["-est", "more", "most", "-er"], 2),
      "most",
      ["Long adjectives use 'most' for the superlative: most expensive."],
    ),
    q1(
      "kceng-a-adj-08",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "She sings good.",
          "She sings well.",
          "She sings best.",
          "She sings goodness.",
        ],
        1,
      ),
      "She sings well.",
      ["An adverb describes the verb 'sings'; the adverb of 'good' is 'well'."],
    ),
    q1(
      "kceng-a-adj-09",
      "standard",
      "Which is the correct order of adjectives? 'She bought a ___ bag.'",
      mcq(
        [
          "red beautiful small",
          "beautiful small red",
          "small red beautiful",
          "red small beautiful",
        ],
        1,
      ),
      "beautiful small red",
      [
        "The usual order is opinion → size → colour: a beautiful (opinion) small (size) red (colour) bag.",
      ],
    ),
    bq({
      key: "kceng-a-adj-10",
      difficulty: "standard",
      prompt:
        "Rewrite the sentence correctly: 'He played the match very bad and the crowd clapped loud.'",
      answer: text([
        "He played the match very badly and the crowd clapped loudly.",
        "He played badly and the crowd clapped loudly.",
      ]),
      finalAnswer:
        "He played the match very badly and the crowd clapped loudly.",
      steps: [
        [
          "'Played' and 'clapped' are verbs, so they need adverbs: 'badly' and 'loudly'.",
          "Adverbs describe how an action is done.",
          "M1",
        ],
        [
          "'Badly' is the adverb of 'bad'; 'loudly' is the adverb of 'loud'.",
          "Adverbs often end in -ly, but 'badly' is irregular in form choice.",
          "A1",
        ],
      ],
      notes: ["Accept dropping 'very' as long as adverbs are correct."],
    }),
    q1(
      "kceng-a-adj-11",
      "advanced",
      "Choose the correct word: '___ students attended the meeting than last term.'",
      mcq(["Less", "Fewer", "Little", "Much"], 1),
      "Fewer",
      [
        "'Students' is countable, so use 'fewer'; 'less' goes with uncountable nouns.",
      ],
    ),
    q1(
      "kceng-a-adj-12",
      "advanced",
      "Which sentence is correct?",
      mcq(
        [
          "This is the most high building in town.",
          "This is the highest building in town.",
          "This is the most highest building in town.",
          "This is the higher building in town.",
        ],
        1,
      ),
      "This is the highest building in town.",
      [
        "'High' is short, so its superlative is 'highest'; never combine 'most' with -est.",
      ],
    ),
    q1(
      "kceng-a-adj-13",
      "foundation",
      "The adverb of 'careful' is:",
      mcq(["careful", "carefuller", "carefully", "carefulness"], 2),
      "carefully",
      ["Add -ly to the adjective 'careful' to form the adverb."],
    ),
    q1(
      "kceng-a-adj-14",
      "advanced",
      "Choose the correct comparison: 'My score was ___ than yours.'",
      mcq(["good", "better", "best", "more good"], 1),
      "better",
      [
        "Comparing two scores needs the comparative of 'good', which is 'better'.",
      ],
    ),
    q1(
      "kceng-a-adj-15",
      "foundation",
      "An adverb usually ends in:",
      mcq(["-ing", "-ed", "-ly", "-tion"], 2),
      "-ly",
      ["Many adverbs are formed by adding -ly to an adjective."],
    ),
  ],
});

const prepositionsConjunctions = makeConcept({
  slug: "prepositions-and-conjunctions",
  title: "Prepositions and conjunctions",
  summary:
    "Use prepositions of place and time correctly and join ideas with the right conjunctions.",
  lesson: {
    objectives: [
      "Identify prepositions and choose the correct one for place, time and other relations",
      "Distinguish coordinating, subordinating and correlative conjunctions",
      "Combine sentences correctly using conjunctions",
    ],
    explanation: [
      "A preposition links a noun or pronoun to another word and shows relation — place (on, under, between, behind), time (at, on, in, since, for, before, after) or other ideas (of, about, with, for). Each verb or adjective often takes a fixed preposition: 'arrive at school', 'depend on you', 'interested in music', 'listen to the teacher', 'married to'.",
      "Conjunctions join words, phrases or clauses. Coordinating conjunctions (FANBOYS: for, and, nor, but, or, yet, so) join equals. Subordinating conjunctions (because, although, if, when, while, since) make one clause depend on another. Correlative conjunctions work in pairs: either...or, neither...nor, both...and, not only...but also.",
      "Prepositions are easy to confuse with conjunctions: a preposition is followed by a noun ('in the house'), a conjunction joins clauses ('because it rained'). Common errors: 'discuss about' (discuss takes no preposition), 'married with' (should be 'married to'), 'listen music' (should be 'listen to music').",
    ],
    keyFacts: [
      {
        title: "Fixed prepositions",
        statement:
          "arrive at/in, depend on, interested in, listen to, married to, good at, afraid of.",
      },
      {
        title: "Coordinating conjunctions",
        statement: "FANBOYS: for, and, nor, but, or, yet, so.",
      },
      {
        title: "Subordinating conjunctions",
        statement:
          "because, although, if, when, while, since, unless, until — they introduce dependent clauses.",
      },
    ],
    workedExample: {
      problem:
        "Fill in the gap: 'She is very good ___ mathematics and listens ___ the teacher carefully.'",
      steps: [
        "'Good' takes the fixed preposition 'at': good at mathematics.",
        "'Listen' takes 'to' before the object: listens to the teacher.",
        "Result: 'She is very good at mathematics and listens to the teacher carefully.'",
      ],
      answer: "at; to",
    },
    commonMistakes: [
      "'Discuss about' — 'discuss' already means talk about, so no preposition follows",
      "'Married with' — the correct form is 'married to'",
      "Using 'because' and 'so' together: 'Because it rained, so we stayed' is wrong — use one or the other",
    ],
    realLifeLink:
      "Fixed prepositions appear in every formal letter and report ('interested in the post', 'good at English'); conjunctions organise arguments in essays.",
  },
  principles: [
    {
      kind: "convention",
      title: "Fixed verb-preposition pairs",
      statement:
        "Many verbs and adjectives take set prepositions that must be memorised: depend on, listen to, good at, married to.",
    },
    {
      kind: "definition",
      title: "Conjunction",
      statement:
        "A conjunction is a word that joins words, phrases or clauses; prepositions link nouns to other words.",
    },
  ],
  questions: [
    q1(
      "kceng-a-conn-01",
      "foundation",
      "Which word is a preposition?",
      mcq(["and", "under", "quickly", "she"], 1),
      "under",
      ["'Under' links a noun to another word and shows position."],
    ),
    q1(
      "kceng-a-conn-02",
      "foundation",
      "Choose the correct preposition: 'The cat is hiding ___ the bed.'",
      mcq(["on", "under", "of", "to"], 1),
      "under",
      ["'Under' shows position beneath something."],
    ),
    q1(
      "kceng-a-conn-03",
      "foundation",
      "'For' in 'We have lived here ___ ten years' shows:",
      mcq(["place", "a duration of time", "direction", "manner"], 1),
      "a duration of time",
      ["'For' is used with a period of time: for ten years, for a week."],
    ),
    q1(
      "kceng-a-conn-04",
      "foundation",
      "Which is a coordinating conjunction?",
      mcq(["because", "although", "but", "if"], 2),
      "but",
      ["'But' joins two equal clauses — it is one of FANBOYS."],
    ),
    q1(
      "kceng-a-conn-05",
      "standard",
      "Choose the correct preposition: 'The train arrives ___ Nairobi at six o'clock.'",
      mcq(["to", "in", "at", "on"], 2),
      "at",
      ["'Arrive at' is used for a specific place like a town or station."],
    ),
    q1(
      "kceng-a-conn-06",
      "standard",
      "Choose the correct preposition: 'Success depends ___ hard work.'",
      mcq(["of", "on", "in", "at"], 1),
      "on",
      ["'Depend on' is a fixed verb-preposition pair."],
    ),
    q1(
      "kceng-a-conn-07",
      "standard",
      "Choose the correct preposition: 'She is interested ___ music.'",
      mcq(["on", "at", "with", "in"], 3),
      "in",
      ["'Interested in' is the fixed combination."],
    ),
    q1(
      "kceng-a-conn-08",
      "standard",
      "Choose the correct conjunction: 'It was raining, ___ we decided to stay indoors.'",
      mcq(["because", "so", "although", "unless"], 1),
      "so",
      ["'So' shows the result: the rain caused the decision to stay indoors."],
    ),
    q1(
      "kceng-a-conn-09",
      "standard",
      "Which pair correctly completes: '___ you study hard, you will pass.'",
      mcq(["Unless", "If", "Although", "Because"], 1),
      "If",
      ["'If' introduces the condition for passing."],
    ),
    q1(
      "kceng-a-conn-10",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "I want to discuss about the problem.",
          "I want to discuss the problem.",
          "I want to discuss on the problem.",
          "I want to discuss for the problem.",
        ],
        1,
      ),
      "I want to discuss the problem.",
      ["'Discuss' takes a direct object and no preposition."],
    ),
    q1(
      "kceng-a-conn-11",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "She is married with a doctor.",
          "She is married to a doctor.",
          "She is married for a doctor.",
          "She is married by a doctor.",
        ],
        1,
      ),
      "She is married to a doctor.",
      ["The correct phrase is 'married to'."],
    ),
    bq({
      key: "kceng-a-conn-12",
      difficulty: "standard",
      prompt:
        "Join the two sentences using 'because': 'We stayed at home. It was raining.'",
      answer: text([
        "We stayed at home because it was raining.",
        "Because it was raining, we stayed at home.",
      ]),
      finalAnswer: "We stayed at home because it was raining.",
      steps: [
        [
          "Identify which clause gives the reason: 'It was raining'.",
          "The reason clause is joined with 'because'.",
          "M1",
        ],
        [
          "Place the reason clause after 'because' and keep the main clause first (or front it with a comma).",
          "Check that only one conjunction is used and the meaning is unchanged.",
          "A1",
        ],
      ],
      notes: [
        "Accept the reversed order with a comma after the introductory clause.",
      ],
    }),
    q1(
      "kceng-a-conn-13",
      "foundation",
      "'Neither...nor' and 'either...or' are examples of:",
      mcq(
        [
          "coordinating conjunctions",
          "subordinating conjunctions",
          "correlative conjunctions",
          "prepositions",
        ],
        2,
      ),
      "correlative conjunctions",
      ["Conjunction pairs that work together are correlative conjunctions."],
    ),
    q1(
      "kceng-a-conn-14",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "Because it rained, so we stayed at home.",
          "Because it rained, we stayed at home.",
          "It rained because, so we stayed at home.",
          "We stayed at home because it rained, so we left early.",
        ],
        1,
      ),
      "Because it rained, we stayed at home.",
      [
        "Never use 'because' and 'so' together — they express the same relationship twice.",
      ],
    ),
    q1(
      "kceng-a-conn-15",
      "foundation",
      "Which conjunction introduces a clause showing contrast?",
      mcq(["because", "although", "if", "when"], 1),
      "although",
      [
        "'Although' introduces a concession or contrast: 'Although it rained, we played.'",
      ],
    ),
  ],
});

const sentenceTypes = makeConcept({
  slug: "sentence-types-and-clauses",
  title: "Sentence types and clauses",
  summary:
    "Identify and write simple, compound and complex sentences and use the four sentence types correctly.",
  lesson: {
    objectives: [
      "Name the four sentence types by purpose: declarative, interrogative, imperative, exclamatory",
      "Distinguish simple, compound and complex sentences",
      "Combine and transform sentences accurately",
    ],
    explanation: [
      "By purpose, sentences are declarative (statements ending with a full stop: 'The bell rang.'), interrogative (questions ending with ?: 'Did the bell ring?'), imperative (commands or requests: 'Close the door.') and exclamatory (strong feeling ending with !: 'What a goal!').",
      "By structure: a simple sentence has one independent clause ('The farmer planted maize.'). A compound sentence joins two independent clauses with a coordinating conjunction or semicolon ('The rain stopped, and we went out.'). A complex sentence has one independent clause and at least one dependent clause beginning with a subordinating conjunction ('Although it rained, we played.').",
      "A clause is a group of words with its own subject and verb. An independent clause can stand alone; a dependent clause cannot ('because it rained' needs a main clause). Avoid fragments — groups of words that look like sentences but lack a subject or complete verb, e.g. 'Running through the field.'",
    ],
    keyFacts: [
      {
        title: "Four purposes",
        statement:
          "Declarative = statement; interrogative = question; imperative = command; exclamatory = strong feeling.",
      },
      {
        title: "Simple / compound / complex",
        statement:
          "One clause / two independent clauses joined / independent + dependent clause.",
      },
      {
        title: "Fragments",
        statement:
          "A fragment is an incomplete group of words presented as a sentence — always wrong in formal writing.",
      },
    ],
    workedExample: {
      problem:
        "Identify the type: 'When the teacher arrived, the students stood up.'",
      steps: [
        "The sentence has an independent clause 'the students stood up' and a dependent clause 'When the teacher arrived'.",
        "One independent + one dependent clause makes it complex.",
        "It is declarative in purpose because it makes a statement.",
      ],
      answer: "Complex declarative sentence",
    },
    commonMistakes: [
      "Writing a question without a question mark or a question mark on a statement",
      "Confusing compound and complex: compound joins two full sentences; complex has a dependent clause",
      "Starting sentences with 'And' or 'But' in formal writing — join the ideas instead",
    ],
    realLifeLink:
      "Variety in sentence structure keeps essays interesting; examiners reward correct sentence types and well-joined clauses in Paper 1.",
  },
  principles: [
    {
      kind: "definition",
      title: "Clause",
      statement:
        "A clause is a group of words containing a subject and a verb; independent clauses stand alone, dependent clauses do not.",
    },
    {
      kind: "convention",
      title: "Sentence structure",
      statement:
        "Simple = one clause; compound = coordinated clauses; complex = subordinated clauses.",
    },
  ],
  questions: [
    q1(
      "kceng-a-sent-01",
      "foundation",
      "Which of these is an interrogative sentence?",
      mcq(
        [
          "The match starts at four.",
          "What time does the match start?",
          "How exciting the match was!",
          "Start the match now.",
        ],
        1,
      ),
      "What time does the match start?",
      [
        "An interrogative sentence asks a question and ends with a question mark.",
      ],
    ),
    q1(
      "kceng-a-sent-02",
      "foundation",
      "An imperative sentence is used to:",
      mcq(
        [
          "make a statement",
          "ask a question",
          "give a command",
          "show surprise",
        ],
        2,
      ),
      "give a command",
      ["Imperatives give commands or requests: 'Open your books.'"],
    ),
    q1(
      "kceng-a-sent-03",
      "foundation",
      "A simple sentence contains:",
      mcq(
        [
          "two independent clauses",
          "one independent clause",
          "one dependent clause only",
          "three clauses",
        ],
        1,
      ),
      "one independent clause",
      ["A simple sentence has exactly one independent clause."],
    ),
    q1(
      "kceng-a-sent-04",
      "standard",
      "Which sentence is compound?",
      mcq(
        [
          "The bell rang.",
          "The bell rang, and the students rushed out.",
          "When the bell rang, the students rushed out.",
          "Ringing loudly.",
        ],
        1,
      ),
      "The bell rang, and the students rushed out.",
      ["Two independent clauses joined by 'and' make a compound sentence."],
    ),
    q1(
      "kceng-a-sent-05",
      "standard",
      "Which sentence is complex?",
      mcq(
        [
          "She studied hard and passed the exam.",
          "Although it was difficult, she passed the exam.",
          "She studied hard.",
          "Passing the exam was her goal.",
        ],
        1,
      ),
      "Although it was difficult, she passed the exam.",
      [
        "'Although it was difficult' is a dependent clause joined to an independent clause — complex.",
      ],
    ),
    q1(
      "kceng-a-sent-06",
      "standard",
      "Which of these is a sentence fragment?",
      mcq(
        [
          "The dog barked at the postman.",
          "Running through the field.",
          "She opened the door.",
          "We will leave tomorrow.",
        ],
        1,
      ),
      "Running through the field.",
      ["A fragment lacks a subject and complete verb — it cannot stand alone."],
    ),
    q1(
      "kceng-a-sent-07",
      "standard",
      "Change to a question: 'She is coming to the party.'",
      mcq(
        [
          "She is coming to the party?",
          "Is she coming to the party?",
          "Coming to the party she is?",
          "To the party is she coming?",
        ],
        1,
      ),
      "Is she coming to the party?",
      ["An interrogative inverts the auxiliary and subject: 'Is she...?'"],
    ),
    q1(
      "kceng-a-sent-08",
      "advanced",
      "Combine into one complex sentence: 'It was late. We still watched the match.'",
      mcq(
        [
          "It was late, but we still watched the match.",
          "Although it was late, we still watched the match.",
          "It was late and we still watched the match.",
          "Late it was, we watched the match.",
        ],
        1,
      ),
      "Although it was late, we still watched the match.",
      [
        "A complex sentence uses a subordinating conjunction like 'although' to join a dependent clause.",
      ],
    ),
    q1(
      "kceng-a-sent-09",
      "advanced",
      "Which sentence correctly combines two ideas into a compound sentence?",
      mcq(
        [
          "Because she was tired, she slept early.",
          "She was tired, so she slept early.",
          "Tired, she slept early.",
          "She was tired; sleeping early.",
        ],
        1,
      ),
      "She was tired, so she slept early.",
      [
        "Two independent clauses joined by 'so' form a compound sentence; the others are complex or fragments.",
      ],
    ),
    bq({
      key: "kceng-a-sent-10",
      difficulty: "standard",
      prompt:
        "Rewrite 'The rain stopped.' as (a) an exclamatory sentence and (b) a question.",
      answer: text([
        "What a relief the rain stopped! / How welcome the end of rain! ; Did the rain stop?",
        "The rain stopped! / Has the rain stopped?",
      ]),
      finalAnswer:
        "(a) Exclamatory e.g. 'The rain has stopped!' or 'What relief — the rain stopped!'; (b) 'Has the rain stopped?' or 'Did the rain stop?'",
      steps: [
        [
          "For the exclamatory, add a strong feeling word or structure like 'What a...!' or an exclamation mark.",
          "Exclamatory sentences express emotion and end with '!'.",
          "M1",
        ],
        [
          "For the question, invert the auxiliary and subject and end with '?'.",
          "Interrogatives ask and end with a question mark.",
          "A1",
        ],
      ],
      notes: ["Accept any reasonable exclamatory and interrogative versions."],
    }),
    q1(
      "kceng-a-sent-11",
      "foundation",
      "Which punctuation mark ends an exclamatory sentence?",
      mcq(["full stop", "question mark", "exclamation mark", "comma"], 2),
      "exclamation mark",
      ["Exclamatory sentences end with '!'."],
    ),
    q1(
      "kceng-a-sent-12",
      "standard",
      "A dependent clause:",
      mcq(
        [
          "can stand alone as a sentence",
          "cannot stand alone and needs a main clause",
          "always ends with a question mark",
          "has no subject or verb",
        ],
        1,
      ),
      "cannot stand alone and needs a main clause",
      [
        "Dependent clauses begin with subordinating conjunctions and cannot stand alone.",
      ],
    ),
    q1(
      "kceng-a-sent-13",
      "advanced",
      "Which is the best complex-sentence version?",
      mcq(
        [
          "She studied hard, she passed.",
          "She studied hard; she passed.",
          "Because she studied hard, she passed.",
          "Studied hard, passed.",
        ],
        2,
      ),
      "Because she studied hard, she passed.",
      [
        "The subordinating conjunction 'because' creates a dependent clause — a complex sentence.",
      ],
    ),
    q1(
      "kceng-a-sent-14",
      "standard",
      "An imperative sentence usually:",
      mcq(
        [
          "has the subject 'you' understood",
          "ends with a question mark",
          "describes a past event",
          "contains two clauses",
        ],
        0,
      ),
      "has the subject 'you' understood",
      ["In commands the subject 'you' is implied: '(You) close the door.'"],
    ),
  ],
});

const advancedPunctuation = makeConcept({
  slug: "advanced-punctuation",
  title: "Advanced punctuation",
  summary:
    "Use apostrophes, brackets, semicolons, colons, hyphens and other punctuation marks correctly in formal writing.",
  lesson: {
    objectives: [
      "Use apostrophes for possession and contraction correctly",
      "Use semicolons, colons and brackets appropriately",
      "Avoid common punctuation errors like comma splices and misplaced apostrophes",
    ],
    explanation: [
      "The apostrophe (') has two jobs: showing possession and showing missing letters in contractions. For possession: singular adds 's (the girl's bag), plural ending in s adds only ' (the girls' bags), and irregular plurals add 's (the children's toys). For contraction: don't = do not, it's = it is, who's = who is.",
      "A semicolon (;) joins two closely related independent clauses ('The rain stopped; we went out.'). A colon (:) introduces a list, an explanation or a quotation after a complete sentence ('Bring three things: a pen, a ruler and a book.'). Brackets or parentheses ( ) set off extra information that can be removed without changing the main meaning.",
      "Hyphens join compound words (well-known, mother-in-law, twenty-one) and avoid confusion (re-cover vs recover). Dashes set off dramatic pauses. The comma splice — joining two complete sentences with only a comma — must be fixed with a conjunction, semicolon or full stop. And remember: 'its' shows possession while 'it's' means 'it is'.",
    ],
    keyFacts: [
      {
        title: "Apostrophe rules",
        statement:
          "Singular: girl's; plural in s: girls'; contraction: it's = it is; possession: its (no apostrophe).",
      },
      {
        title: "Semicolon vs colon",
        statement:
          "Semicolon joins two related full sentences; colon introduces a list or explanation.",
      },
      {
        title: "Comma splice",
        statement:
          "Two complete sentences cannot be joined by a comma alone — use a conjunction, semicolon or full stop.",
      },
    ],
    workedExample: {
      problem:
        "Punctuate: 'the students books were left in class its a shame isn't it'",
      steps: [
        "Capitals and apostrophes: 'The students' books' (plural possession) and 'it's' = 'it is'.",
        "Two complete ideas need a semicolon or conjunction, not just a comma: 'The students' books were left in the class; it's a shame, isn't it?'",
        "The tag question 'isn't it' takes a question mark.",
      ],
      answer:
        "The students' books were left in the class; it's a shame, isn't it?",
    },
    commonMistakes: [
      "Using apostrophe for plurals: 'The 1990's' should be 'The 1990s'",
      "Writing 'its' for 'it is' or 'it's' for possession — the reverse of intuition",
      "Comma splices: 'It rained, we stayed home' — needs 'so' or a semicolon",
      "Colon after an incomplete clause: 'The things are: pens' should be 'The things are pens' or restructure",
    ],
    realLifeLink:
      "Correct punctuation separates formal letters and reports from casual writing; apostrophe errors are among the most common marks lost in exams.",
  },
  principles: [
    {
      kind: "convention",
      title: "Apostrophe",
      statement:
        "Apostrophes show possession (girl's, girls') and contractions (don't, it's) — never ordinary plurals.",
    },
    {
      kind: "convention",
      title: "Independent clause joining",
      statement:
        "Join independent clauses with a coordinating conjunction + comma, a semicolon, or a full stop — never a comma alone.",
    },
  ],
  questions: [
    q1(
      "kceng-a-punc-01",
      "foundation",
      "Which shows correct possession?",
      mcq(
        [
          "the girls bag",
          "the girl's bag",
          "the girls' bag",
          "the girls's bag",
        ],
        1,
      ),
      "the girl's bag",
      ["Singular possession adds 's."],
    ),
    q1(
      "kceng-a-punc-02",
      "foundation",
      "'Don't' is a contraction of:",
      mcq(["do not", "does not", "did not", "done not"], 0),
      "do not",
      ["The apostrophe replaces the missing 'o' in 'not'."],
    ),
    q1(
      "kceng-a-punc-03",
      "foundation",
      "The plural possessive of 'girls' is written:",
      mcq(["girl's", "girls'", "girls's", "girl's'"], 1),
      "girls'",
      ["A plural already ending in s takes only an apostrophe: girls'."],
    ),
    q1(
      "kceng-a-punc-04",
      "foundation",
      "A hyphen is correctly used in:",
      mcq(
        [
          "the cat sat",
          "a well-known author",
          "she runs fast",
          "they ate dinner",
        ],
        1,
      ),
      "a well-known author",
      ["Hyphens join compound modifiers like 'well-known'."],
    ),
    q1(
      "kceng-a-punc-05",
      "foundation",
      "A colon is used to introduce:",
      mcq(
        [
          "a question",
          "a list or explanation",
          "a command",
          "a quotation only",
        ],
        1,
      ),
      "a list or explanation",
      [
        "A colon introduces a list, explanation or formal quotation after a complete clause.",
      ],
    ),
    q1(
      "kceng-a-punc-06",
      "standard",
      "A semicolon is best used to join:",
      mcq(
        [
          "a noun and a verb",
          "two closely related independent clauses",
          "an adjective and a noun",
          "a verb and its object",
        ],
        1,
      ),
      "two closely related independent clauses",
      ["Semicolons join two complete sentences that are closely related."],
    ),
    q1(
      "kceng-a-punc-07",
      "standard",
      "Brackets ( ) are used to:",
      mcq(
        [
          "end every sentence",
          "show strong emotion",
          "set off extra information",
          "introduce a question",
        ],
        2,
      ),
      "set off extra information",
      [
        "Brackets enclose additional information that can be removed without breaking the sentence.",
      ],
    ),
    q1(
      "kceng-a-punc-08",
      "standard",
      "Choose the correctly punctuated sentence.",
      mcq(
        [
          "However we decided to continue the journey.",
          "However, we decided to continue the journey.",
          "However; we decided to continue the journey.",
          "However: we decided to continue the journey.",
        ],
        1,
      ),
      "However, we decided to continue the journey.",
      ["An introductory word like 'however' is followed by a comma."],
    ),
    q1(
      "kceng-a-punc-09",
      "standard",
      "Which sentence is punctuated correctly?",
      mcq(
        [
          'The teacher said, "the exam is on Friday".',
          'The teacher said, "The exam is on Friday."',
          "The teacher said the exam is on Friday.",
          'The teacher, said "The exam is on Friday".',
        ],
        1,
      ),
      'The teacher said, "The exam is on Friday."',
      [
        "Direct speech takes quotation marks, a capital letter inside and the end mark inside the quotes.",
      ],
    ),
    q1(
      "kceng-a-punc-10",
      "advanced",
      "Which sentence is correct?",
      mcq(
        [
          "Its a beautiful day, isn't it?",
          "It's a beautiful day, isn't it?",
          "Its' a beautiful day, isn't it?",
          "It is' a beautiful day, isn't it?",
        ],
        1,
      ),
      "It's a beautiful day, isn't it?",
      ["Here 'it is' is meant, so the contraction 'it's' is correct."],
    ),
    q1(
      "kceng-a-punc-11",
      "standard",
      "Which correctly uses 'whose' or 'who's'?",
      mcq(
        [
          "Whose coming to the meeting?",
          "Who's bag is this on the desk?",
          "Who's coming to the meeting?",
          "Whose is coming to the meeting?",
        ],
        2,
      ),
      "Who's coming to the meeting?",
      ["'Who's' = 'who is'; 'whose' shows possession."],
    ),
    bq({
      key: "kceng-a-punc-12",
      difficulty: "advanced",
      prompt:
        "Punctuate correctly: 'we visited three places the museum the market and the beach it was tiring but worth it'",
      answer: text([
        "We visited three places: the museum, the market and the beach. It was tiring but worth it.",
        "We visited three places — the museum, the market and the beach. It was tiring, but worth it.",
      ]),
      finalAnswer:
        "We visited three places: the museum, the market and the beach. It was tiring but worth it.",
      steps: [
        [
          "Capitals and a colon before the list; commas separate the items.",
          "A colon introduces a list after a complete clause.",
          "M1",
        ],
        [
          "Two complete sentences need a full stop or semicolon between them.",
          "Never join independent clauses with a comma alone (comma splice).",
          "A1",
        ],
      ],
      notes: ["Accept a semicolon or 'and' joining the two clauses."],
    }),
    q1(
      "kceng-a-punc-13",
      "standard",
      "A comma splice is:",
      mcq(
        [
          "joining two sentences with a comma and a conjunction",
          "joining two complete sentences with only a comma",
          "using too many commas in a list",
          "omitting the comma after an introduction",
        ],
        1,
      ),
      "joining two complete sentences with only a comma",
      ["'It rained, we stayed home' is a comma splice — it needs fixing."],
    ),
    q1(
      "kceng-a-punc-14",
      "foundation",
      "Which is correct: 'The dog wagged ___ tail.'",
      mcq(["it's", "its", "its'", "it is"], 1),
      "its",
      ["'Its' shows possession; 'it's' always means 'it is'."],
    ),
    q1(
      "kceng-a-punc-15",
      "standard",
      "Choose the correct punctuation for the list: 'She bought milk bread ___ eggs.'",
      mcq(["bread, and", "bread and", "bread; and", "bread: and"], 1),
      "bread and",
      [
        "In a short list, commas separate items and 'and' joins the last two without a comma before it.",
      ],
    ),
  ],
});

const advancedTenses = makeConcept({
  slug: "perfect-and-continuous-tenses",
  title: "Perfect and continuous tenses",
  summary:
    "Use present perfect, past perfect, present continuous and past continuous correctly, including reported speech.",
  lesson: {
    objectives: [
      "Form and use the present perfect and past perfect tenses",
      "Distinguish simple, continuous and perfect forms",
      "Report direct speech correctly in indirect speech",
    ],
    explanation: [
      "The present perfect (have/has + past participle) links past actions to the present: 'I have finished my work' (it is done now), 'She has lived here since 2020'. It often appears with since, for, already, yet, ever and never. The past perfect (had + past participle) shows an action completed before another past action: 'When we arrived, the film had started.'",
      "Continuous tenses emphasise ongoing action. Present continuous (am/is/are + -ing) describes now or arranged future: 'She is reading'; past continuous (was/were + -ing) describes action in progress at a past time: 'It was raining when we left'. Simple present vs present continuous: habits/general truths use simple ('Water boils at 100°C'); actions now use continuous ('The water is boiling').",
      "In reported (indirect) speech, the tense usually moves one step back: 'I am tired,' he said → He said he was tired. 'I will come,' she said → She said she would come. Questions and commands change form: 'Where do you live?' → He asked where I lived. 'Sit down,' she said → She told me to sit down.",
    ],
    keyFacts: [
      {
        title: "Present perfect",
        statement:
          "have/has + past participle; links past to present; used with since, for, yet, already.",
      },
      {
        title: "Past perfect",
        statement:
          "had + past participle; shows the earlier of two past actions.",
      },
      {
        title: "Reported speech",
        statement:
          "Tense shifts back one step: am→was, will→would, can→could; questions become statements.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct verb: 'When I arrived at the station, the train ___ (leave).'",
      steps: [
        "Two past events: arriving and the train leaving.",
        "The leaving happened before the arriving, so the earlier action takes the past perfect.",
        "Result: 'the train had left'.",
      ],
      answer: "had left",
    },
    commonMistakes: [
      "Using past simple with 'since/for': 'I live here since 2020' should be 'I have lived here since 2020'",
      "Confusing 'have gone' and 'have been': gone = still away; been = went and returned",
      "Forgetting tense shift in reported speech: 'He said he is tired' should be 'he was tired'",
      "Using past perfect when only one past action is involved",
    ],
    realLifeLink:
      "Perfect tenses appear constantly in news reports and formal letters ('The government has announced...'); reported speech is essential for summarising interviews and speeches.",
  },
  principles: [
    {
      kind: "convention",
      title: "Present perfect",
      statement:
        "Formed with have/has + past participle; connects a past action or state to the present moment.",
    },
    {
      kind: "convention",
      title: "Sequence of tenses in reported speech",
      statement:
        "When reporting speech, verbs usually shift one tense back: present→past, will→would, can→could.",
    },
  ],
  questions: [
    q1(
      "kceng-a-tense2-01",
      "foundation",
      "The present perfect is formed with:",
      mcq(
        [
          "will + verb",
          "have/has + past participle",
          "am + verb-ing",
          "did + verb",
        ],
        1,
      ),
      "have/has + past participle",
      ["Present perfect = have/has + past participle."],
    ),
    q1(
      "kceng-a-tense2-02",
      "foundation",
      "'I have finished my homework' means:",
      mcq(
        [
          "I am finishing now",
          "I finished and the result matters now",
          "I will finish tomorrow",
          "I finished last year",
        ],
        1,
      ),
      "I finished and the result matters now",
      ["Present perfect links a completed past action to the present."],
    ),
    q1(
      "kceng-a-tense2-03",
      "foundation",
      "The past perfect is formed with:",
      mcq(
        [
          "have + pp",
          "had + past participle",
          "was + verb-ing",
          "will have + pp",
        ],
        1,
      ),
      "had + past participle",
      [
        "Past perfect = had + past participle, for the earlier of two past actions.",
      ],
    ),
    q1(
      "kceng-a-tense2-04",
      "standard",
      "Choose the correct verb: 'She ___ in this town since 2015.'",
      mcq(["lives", "is living", "has lived", "lived"], 2),
      "has lived",
      ["'Since 2015' requires the present perfect: has lived."],
    ),
    q1(
      "kceng-a-tense2-05",
      "standard",
      "Choose the correct verb: 'When we arrived, the film ___.'",
      mcq(["starts", "started", "had started", "has started"], 2),
      "had started",
      [
        "The film started before we arrived — the earlier past action takes past perfect.",
      ],
    ),
    q1(
      "kceng-a-tense2-06",
      "standard",
      "'Look! It ___ .' Choose the correct verb.",
      mcq(["rains", "is raining", "has rained", "rained"], 1),
      "is raining",
      ["'Look!' signals an action happening now — present continuous."],
    ),
    q1(
      "kceng-a-tense2-07",
      "standard",
      "'While we ___ dinner, the lights went out.' Choose the correct verb.",
      mcq(["eat", "ate", "were eating", "have eaten"], 2),
      "were eating",
      ["An ongoing past action interrupted by another uses past continuous."],
    ),
    q1(
      "kceng-a-tense2-08",
      "foundation",
      "'Water ___ at 100 degrees Celsius.' Choose the correct verb.",
      mcq(["is boiling", "boils", "has boiled", "boiled"], 1),
      "boils",
      ["General truths and scientific facts use the simple present."],
    ),
    q1(
      "kceng-a-tense2-09",
      "advanced",
      "Report the speech: 'I am very tired,' John said.",
      mcq(
        [
          "John said he is very tired.",
          "John said he was very tired.",
          "John said I am very tired.",
          "John says he was very tired.",
        ],
        1,
      ),
      "John said he was very tired.",
      [
        "Reported speech shifts the tense back: 'am' becomes 'was', and the pronoun changes to 'he'.",
      ],
    ),
    q1(
      "kceng-a-tense2-10",
      "advanced",
      "Report the question: 'Where do you live?' she asked me.",
      mcq(
        [
          "She asked me where do I live.",
          "She asked me where I lived.",
          "She asked me where did I live.",
          "She asked me where I live.",
        ],
        1,
      ),
      "She asked me where I lived.",
      [
        "Reported questions become statements with statement word order and a shifted tense.",
      ],
    ),
    bq({
      key: "kceng-a-tense2-11",
      difficulty: "advanced",
      prompt:
        "Rewrite in reported speech: 'I will finish the work tomorrow,' she said.",
      answer: text([
        "She said she would finish the work the next day.",
        "She said she would finish the work tomorrow.",
      ]),
      finalAnswer: "She said she would finish the work the next day.",
      steps: [
        [
          "Shift 'will' back to 'would' and 'I' to 'she'.",
          "Reported speech moves tenses one step back.",
          "M1",
        ],
        [
          "Adjust 'tomorrow' to 'the next day' (or keep 'tomorrow' if the reporting is same-day).",
          "Time expressions shift with the tense.",
          "A1",
        ],
      ],
      notes: [
        "Accept 'tomorrow' retained with an explanation; 'the next day' is preferred.",
      ],
    }),
    q1(
      "kceng-a-tense2-12",
      "standard",
      "'I have never ___ Mt Kenya.' Choose the correct verb.",
      mcq(["climb", "climbed", "climbing", "climbs"], 1),
      "climbed",
      [
        "After 'have' use the past participle; 'climb' is regular, so the participle is 'climbed'.",
      ],
    ),
    q1(
      "kceng-a-tense2-13",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "She has went to Nairobi twice.",
          "She has gone to Nairobi twice.",
          "She has went to Nairobi two times ago.",
          "She has go to Nairobi twice.",
        ],
        1,
      ),
      "She has gone to Nairobi twice.",
      ["Present perfect needs the past participle 'gone', not 'went'."],
    ),
    q1(
      "kceng-a-tense2-14",
      "standard",
      "'We ___ in this house for ten years.' Choose the correct verb.",
      mcq(["live", "lived", "have lived", "are living"], 2),
      "have lived",
      ["'For ten years' up to now requires the present perfect."],
    ),
    q1(
      "kceng-a-tense2-15",
      "advanced",
      "Which sentence correctly uses the past perfect?",
      mcq(
        [
          "I had finished my lunch when my friend arrived.",
          "I finished my lunch when my friend had arrived.",
          "I had finished my lunch and my friend arrived.",
          "I finish my lunch when my friend arrives.",
        ],
        0,
      ),
      "I had finished my lunch when my friend arrived.",
      [
        "The lunch was completed before the arrival — the earlier action takes 'had finished'.",
      ],
    ),
  ],
});

const comprehensionSkills = makeConcept({
  slug: "comprehension-skills-deep",
  title: "Comprehension skills in depth",
  summary:
    "Answer literal, inferential and evaluative comprehension questions and judge tone and purpose.",
  lesson: {
    objectives: [
      "Distinguish literal, inferential and evaluative questions",
      "Identify the author's purpose and tone",
      "Choose the best summary and reject distractors",
    ],
    explanation: [
      "Comprehension questions come in three levels. Literal questions ask for information stated directly ('What did Juma buy?'). Inferential questions require reading between the lines ('How did Juma feel? Why did he run?'). Evaluative questions ask you to judge ('Do you agree with the writer? Was the decision wise?').",
      "The author's purpose is usually to inform, persuade, entertain or instruct — often more than one. Tone is the writer's attitude: formal or informal, serious or humorous, approving or critical. Look at word choice: 'dreadful' and 'appalling' signal disapproval; 'delightful' signals approval.",
      "For summary questions, choose the option that covers the whole passage briefly and accurately. Reject options that are too narrow (one detail only), too broad (adds ideas not in the text), or distorted (changes the meaning). The best summary keeps the main idea and key points without examples, opinions or repetitions.",
    ],
    keyFacts: [
      {
        title: "Three question levels",
        statement:
          "Literal = stated in text; inferential = implied; evaluative = requires judgement.",
      },
      {
        title: "Purpose and tone",
        statement:
          "Purpose = why written (inform/persuade/entertain); tone = writer's attitude (formal, critical, humorous).",
      },
      {
        title: "Good summary",
        statement:
          "Brief, complete coverage of main points; rejects details, examples and outside ideas.",
      },
    ],
    workedExample: {
      problem:
        "Passage: 'Despite the scorching sun, the athletes pushed on, driven by pride and the hope of a medal.' What does 'pushed on' suggest?",
      steps: [
        "'Despite the scorching sun' shows hardship; 'driven by pride and hope' shows motivation.",
        "'Pushed on' means they continued with effort even though it was difficult.",
        "The answer is an inference drawn from the context clues.",
      ],
      answer: "They continued with effort despite the difficult conditions.",
    },
    commonMistakes: [
      "Choosing answers that are true in real life but not in the passage",
      "Picking a detail as the main idea",
      "Missing tone words like 'dreadful', 'delightful', 'frankly'",
      "Choosing a summary that includes opinion not in the passage",
    ],
    realLifeLink:
      "Comprehension skills are tested in every KCSE English paper and every other subject; judging tone and purpose also helps in media literacy.",
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence-based answering",
      statement:
        "Every comprehension answer must be supported by evidence in the passage, not outside knowledge.",
    },
    {
      kind: "definition",
      title: "Tone",
      statement:
        "Tone is the writer's attitude toward the subject, revealed through word choice and style.",
    },
  ],
  questions: [
    q1(
      "kceng-a-comp-01",
      "foundation",
      "A literal comprehension question asks about:",
      mcq(
        [
          "information stated directly in the passage",
          "the writer's hidden feelings",
          "your personal opinion",
          "the title of the book",
        ],
        0,
      ),
      "information stated directly in the passage",
      [
        "Literal questions are answered by finding the exact words in the text.",
      ],
      passage(
        "prose",
        [
          "The school organised a trip to the coast. Thirty students travelled by bus on Friday morning. They swam, played beach games and visited the marine park on Saturday.",
        ],
        { title: "The School Trip" },
      ),
    ),
    q1(
      "kceng-a-comp-02",
      "foundation",
      "According to the passage, when did the students travel?",
      mcq(
        ["Saturday morning", "Friday morning", "Friday evening", "Sunday"],
        1,
      ),
      "Friday morning",
      ["The passage states: 'They travelled by bus on Friday morning.'"],
      passage(
        "prose",
        [
          "The school organised a trip to the coast. Thirty students travelled by bus on Friday morning. They swam, played beach games and visited the marine park on Saturday.",
        ],
        { title: "The School Trip" },
      ),
    ),
    q1(
      "kceng-a-comp-03",
      "standard",
      "Read: 'Her shoes were muddy and her uniform was wet. She sneezed twice.' What can you infer?",
      mcq(
        [
          "She had been swimming",
          "It had been raining",
          "She was late for school",
          "She was carrying heavy books",
        ],
        1,
      ),
      "It had been raining",
      ["Muddy shoes and a wet uniform suggest rain; the sneeze supports it."],
    ),
    q1(
      "kceng-a-comp-04",
      "standard",
      "In 'The arid land produced nothing', 'arid' most nearly means:",
      mcq(["fertile", "very dry", "rocky", "crowded"], 1),
      "very dry",
      ["Context clues: land that 'produced nothing' must be dry."],
    ),
    q1(
      "kceng-a-comp-05",
      "standard",
      "An author's purpose is usually one of:",
      mcq(
        [
          "to buy books",
          "to inform, persuade, entertain or instruct",
          "to make money only",
          "to fill pages",
        ],
        1,
      ),
      "to inform, persuade, entertain or instruct",
      ["Texts are written to inform, persuade, entertain or instruct."],
    ),
    q1(
      "kceng-a-comp-06",
      "standard",
      "Which sentence is a fact rather than an opinion?",
      mcq(
        [
          "Mathematics is the most boring subject.",
          "There are thirty students in Form 1A.",
          "English is the best subject for everyone.",
          "The school should start later.",
        ],
        1,
      ),
      "There are thirty students in Form 1A.",
      ["A fact can be verified; opinions express judgement."],
    ),
    q1(
      "kceng-a-comp-07",
      "standard",
      "The tone of a passage describing a wonderful festival with words like 'joyful', 'colourful' and 'laughter' is:",
      mcq(["sad", "positive/joyful", "angry", "formal and cold"], 1),
      "positive/joyful",
      ["Positive word choices reveal a joyful tone."],
    ),
    q1(
      "kceng-a-comp-08",
      "advanced",
      "Read: 'The headteacher praised the students for their discipline, but warned that careless behaviour would not be tolerated.' What is the writer's attitude?",
      mcq(
        [
          "fully approving",
          "approving but firm",
          "angry and hostile",
          "indifferent",
        ],
        1,
      ),
      "approving but firm",
      [
        "'Praised' shows approval; 'warned' and 'not be tolerated' show firmness.",
      ],
      passage(
        "prose",
        [
          "The headteacher praised the students for their discipline, but warned that careless behaviour would not be tolerated. He urged everyone to work hard in the coming term.",
        ],
        { title: "Assembly Address" },
      ),
    ),
    bq({
      key: "kceng-a-comp-09",
      difficulty: "advanced",
      prompt:
        "Read the passage and choose the best summary: 'Floods destroyed the bridges in the region. The government sent relief food and engineers to repair the roads. Many families moved to camps until the waters receded.'\nA) Floods happened and then stopped.\nB) The government is building new bridges.\nC) Floods damaged roads and bridges, so the government sent relief and repairs while families stayed in camps.\nD) Families enjoy living in camps.",
      answer: mcq(
        [
          "Floods happened and then stopped.",
          "The government is building new bridges.",
          "Floods damaged roads and bridges, so the government sent relief and repairs while families stayed in camps.",
          "Families enjoy living in camps.",
        ],
        2,
      ),
      finalAnswer:
        "Option C covers all main points: floods, government relief/repairs, and families in camps.",
      steps: [
        [
          "A good summary covers the main points of the whole passage.",
          "Reject options that cover only part of the passage (A, D) or add ideas not stated (B).",
          "M1",
        ],
        [
          "Option C includes floods damaging infrastructure, government response and displaced families.",
          "It is brief, accurate and complete.",
          "A1",
        ],
      ],
      notes: ["A is too narrow; B is unsupported; D is irrelevant."],
    }),
    q1(
      "kceng-a-comp-10",
      "advanced",
      "Read: 'Kamau rarely spoke in class, but whenever he did, his answers were brilliant.' What does this suggest about Kamau?",
      mcq(
        [
          "He was not clever",
          "He was clever but shy or quiet",
          "He disliked the teacher",
          "He slept in class",
        ],
        1,
      ),
      "He was clever but shy or quiet",
      [
        "'Rarely spoke' suggests quietness; 'brilliant answers' shows intelligence.",
      ],
    ),
    q1(
      "kceng-a-comp-11",
      "foundation",
      "In a passage, a supporting detail is:",
      mcq(
        [
          "the main idea",
          "a fact or example that backs up the main idea",
          "the title",
          "the author's name",
        ],
        1,
      ),
      "a fact or example that backs up the main idea",
      ["Details support and explain the main idea."],
    ),
    q1(
      "kceng-a-comp-12",
      "advanced",
      "Read: 'The drought had lasted three seasons. The river beds were dry cracks in the sun-baked earth.' What does 'sun-baked' suggest about the land?",
      mcq(
        [
          "it was cool",
          "it was intensely hot and dry",
          "it was fertile",
          "it was shaded",
        ],
        1,
      ),
      "it was intensely hot and dry",
      [
        "'Baked' suggests extreme heat; combined with drought context it means very hot and dry.",
      ],
    ),
    q1(
      "kceng-a-comp-13",
      "standard",
      "An evaluative comprehension question requires you to:",
      mcq(
        [
          "find a word in the passage",
          "judge or give your opinion on the text",
          "copy a sentence",
          "count the paragraphs",
        ],
        1,
      ),
      "judge or give your opinion on the text",
      [
        "Evaluative questions ask for judgement: 'Do you agree?' 'Was it fair?'",
      ],
    ),
    bq({
      key: "kceng-a-comp-14",
      difficulty: "advanced",
      prompt:
        "Read: 'The villagers gathered under the big fig tree at dusk. Old Mwangi told stories of the ancestors while the children listened, wide-eyed, to tales of courage and clever tricksters.' Why does the writer mention the children being 'wide-eyed'?",
      answer: text([
        "to show the children were fascinated and attentive",
        "to show the children were interested and engaged in the stories",
        "wide-eyed means fascinated here",
      ]),
      finalAnswer:
        "'Wide-eyed' is figurative — it shows the children were fascinated and listening with eager attention.",
      steps: [
        [
          "Identify that 'wide-eyed' is not literal here — it describes an attitude.",
          "Context: stories told at dusk, children listening — it suggests fascination.",
          "M1",
        ],
        [
          "Choose the option that matches the figurative meaning.",
          "Reject literal or unrelated interpretations.",
          "A1",
        ],
      ],
      notes: ["Accept 'engaged', 'interested' or 'captivated' explanations."],
    }),
    q1(
      "kceng-a-comp-15",
      "foundation",
      "The best way to find the main idea is to:",
      mcq(
        [
          "read only the first sentence",
          "read the whole passage and ask what it is mostly about",
          "count the longest paragraph",
          "look at the pictures",
        ],
        1,
      ),
      "read the whole passage and ask what it is mostly about",
      ["The main idea covers the entire passage, not just one part."],
    ),
  ],
});

const reportWriting = makeConcept({
  slug: "report-writing",
  title: "Report writing",
  summary:
    "Write factual, well-structured reports with a title, introduction, findings, conclusion and recommendations.",
  lesson: {
    objectives: [
      "Identify the purpose and features of a report",
      "Structure a report with title, introduction, findings, conclusion and recommendations",
      "Use formal, objective language in reports",
    ],
    explanation: [
      "A report presents information about an event, activity, investigation or place in a clear, factual way. Unlike a letter, it is not addressed to a person; it has a title naming the subject, an introduction stating the purpose and context, a body presenting findings or observations, a conclusion summarising results, and often recommendations for action.",
      "Reports use formal, objective language — 'The event was attended by 200 people', not 'I really enjoyed the event'. Use the past tense for events that have happened, present tense for general facts. Headings and subheadings organise the content. Avoid personal opinions, slang and emotional language.",
      "Common report topics at this level: a school event (sports day, drama festival, science fair), an investigation (water quality, litter in the school), a visit (field trip, factory tour) and a meeting (club meeting, parent meeting). Always state who, what, when, where and the outcome.",
    ],
    keyFacts: [
      {
        title: "Report structure",
        statement:
          "Title → Introduction → Findings/Observations → Conclusion → Recommendations.",
      },
      {
        title: "Objective language",
        statement:
          "Factual, formal, impersonal — no 'I think', slang or emotional words.",
      },
      {
        title: "Tense",
        statement:
          "Past tense for completed events; present tense for general facts.",
      },
    ],
    workedExample: {
      problem:
        "Write an opening sentence for a report on the school's Annual Sports Day.",
      steps: [
        "The introduction states the purpose: what the report covers.",
        "Include the key facts: event, date, who organised it.",
        "Example: 'This report presents the events of the Annual Sports Day held on 15 March 2024.'",
      ],
      answer:
        "This report presents the events of the Annual Sports Day held on 15 March 2024.",
    },
    commonMistakes: [
      "Writing in first person or informal tone ('I had a great time')",
      "Missing the title or the recommendations section",
      "Mixing opinions with facts ('the food was disgusting' → 'the food was inadequate')",
      "Using future tense for an event that already happened",
    ],
    realLifeLink:
      "Reports are used everywhere — police reports, hospital reports, school reports, work reports — and are a compulsory composition type in KCSE English.",
  },
  principles: [
    {
      kind: "convention",
      title: "Report structure",
      statement:
        "Title, introduction (purpose/context), body (findings), conclusion, recommendations.",
    },
    {
      kind: "principle",
      title: "Objectivity",
      statement:
        "Reports state facts without personal opinion, emotion or first-person pronouns.",
    },
  ],
  questions: [
    q1(
      "kceng-a-rep-01",
      "foundation",
      "A report is written to:",
      mcq(
        [
          "entertain friends",
          "present factual information about an event or subject",
          "sell a product",
          "tell a fictional story",
        ],
        1,
      ),
      "present factual information about an event or subject",
      ["Reports present facts about real events, investigations or subjects."],
    ),
    q1(
      "kceng-a-rep-02",
      "foundation",
      "Which is the correct order of sections in a report?",
      mcq(
        [
          "Conclusion, title, findings, introduction",
          "Title, introduction, findings, conclusion, recommendations",
          "Introduction, title, recommendations, findings",
          "Findings, title, conclusion, introduction",
        ],
        1,
      ),
      "Title, introduction, findings, conclusion, recommendations",
      ["This is the standard report structure."],
    ),
    q1(
      "kceng-a-rep-03",
      "foundation",
      "The title of a report should:",
      mcq(
        [
          "be a full sentence",
          "name the subject of the report clearly",
          "include the writer's name only",
          "be in capital letters throughout",
        ],
        1,
      ),
      "name the subject of the report clearly",
      ["The title names what the report is about."],
    ),
    q1(
      "kceng-a-rep-04",
      "foundation",
      "Which language is appropriate for a report?",
      mcq(
        [
          "I really loved the event!",
          "The event was attended by 200 people.",
          "OMG the game was awesome!",
          "You should totally come next time!",
        ],
        1,
      ),
      "The event was attended by 200 people.",
      ["Reports use formal, factual, objective language."],
    ),
    q1(
      "kceng-a-rep-05",
      "standard",
      "The introduction of a report should contain:",
      mcq(
        [
          "the recommendations",
          "the purpose and context of the report",
          "all the findings",
          "the writer's personal feelings",
        ],
        1,
      ),
      "the purpose and context of the report",
      [
        "The introduction states why the report was written and gives background.",
      ],
    ),
    q1(
      "kceng-a-rep-06",
      "standard",
      "The findings section of a report presents:",
      mcq(
        [
          "opinions about the event",
          "observations, results or facts gathered",
          "the title",
          "future plans only",
        ],
        1,
      ),
      "observations, results or facts gathered",
      ["Findings are the facts and observations collected."],
    ),
    q1(
      "kceng-a-rep-07",
      "standard",
      "Recommendations in a report are:",
      mcq(
        [
          "suggestions for future action based on the findings",
          "repeated findings",
          "personal complaints",
          "the introduction again",
        ],
        0,
      ),
      "suggestions for future action based on the findings",
      ["Recommendations propose what should be done next."],
    ),
    q1(
      "kceng-a-rep-08",
      "standard",
      "Write an appropriate title for a report about the school cleaning the river bank.",
      mcq(
        [
          "A Day in the Life of a Student",
          "Report on the School's River Bank Clean-Up Exercise",
          "Why Rivers Are Important",
          "My Favourite Place",
        ],
        1,
      ),
      "Report on the School's River Bank Clean-Up Exercise",
      ["The title names the subject: the clean-up exercise."],
    ),
    q1(
      "kceng-a-rep-09",
      "standard",
      "Which sentence belongs in a report on a school sports day?",
      mcq(
        [
          "Sports day is the best day of the year, no question!",
          "The 400 metres race was won by Brian Omondi of Form 2B in 52 seconds.",
          "I wish every day was sports day.",
          "The food at sports day was awesome.",
        ],
        1,
      ),
      "The 400 metres race was won by Brian Omondi of Form 2B in 52 seconds.",
      ["It states a verifiable fact in objective language."],
    ),
    bq({
      key: "kceng-a-rep-10",
      difficulty: "standard",
      prompt:
        "Write a suitable opening sentence (introduction) for a report on a school science fair held last Friday.",
      answer: text([
        "This report presents the proceedings of the school science fair held on Friday, 20 October.",
        "The report covers the school science fair that took place last Friday.",
      ]),
      finalAnswer:
        "A sentence stating the purpose of the report and the event's name and date.",
      steps: [
        [
          "The introduction must state the report's purpose: what it covers.",
          "Include the event name and date for context.",
          "M1",
        ],
        [
          "Use formal, objective language — no 'I' or emotional words.",
          "Reports are factual and impersonal.",
          "A1",
        ],
      ],
      notes: ["Accept any clear sentence stating purpose, event and date."],
    }),
    q1(
      "kceng-a-rep-11",
      "advanced",
      "Which is NOT a feature of a good report?",
      mcq(
        [
          "A clear title",
          "Objective, factual language",
          "Personal opinions throughout",
          "Recommendations at the end",
        ],
        2,
      ),
      "Personal opinions throughout",
      ["Reports are objective; personal opinions belong in letters or essays."],
    ),
    q1(
      "kceng-a-rep-12",
      "advanced",
      "In a report, the conclusion should:",
      mcq(
        [
          "introduce the topic",
          "summarise the main findings",
          "list new recommendations only",
          "repeat the title",
        ],
        1,
      ),
      "summarise the main findings",
      ["The conclusion sums up what was found; recommendations may follow."],
    ),
    bq({
      key: "kceng-a-rep-13",
      difficulty: "advanced",
      prompt:
        "A report on a school clean-up found: 50 students participated, 20 kg of litter collected, and the river bank is now cleaner. Write ONE recommendation for the conclusion section.",
      answer: text([
        "The school should organise a clean-up exercise every term.",
        "The community should be educated on proper waste disposal.",
        "More students should be encouraged to participate in future exercises.",
      ]),
      finalAnswer:
        "A practical suggestion for future action based on the findings.",
      steps: [
        [
          "A recommendation suggests future action related to the findings.",
          "It should be practical and specific.",
          "M1",
        ],
        [
          "Phrase it formally: 'The school should...' or 'It is recommended that...'.",
          "Match the objective tone of the report.",
          "A1",
        ],
      ],
      notes: ["Accept any reasonable, actionable recommendation."],
    }),
    q1(
      "kceng-a-rep-14",
      "foundation",
      "For a report on an event that already happened, the main tense should be:",
      mcq(
        ["future", "present continuous", "past", "present perfect continuous"],
        2,
      ),
      "past",
      ["Completed events are reported in the past tense."],
    ),
  ],
});

const wordSkills = makeConcept({
  slug: "word-skills-spelling-and-usage",
  title: "Word skills: synonyms, antonyms, homophones and spelling",
  summary:
    "Use synonyms, antonyms, homophones and word-building rules to choose and spell words correctly.",
  lesson: {
    objectives: [
      "Identify synonyms and antonyms",
      "Distinguish common homophones and confusing word pairs",
      "Apply basic spelling rules for prefixes, suffixes and tricky words",
    ],
    explanation: [
      "Synonyms are words with similar meanings (happy/glad, begin/start); antonyms are opposites (hot/cold, arrive/depart). Homophones sound alike but differ in meaning and spelling: their/there/they're, to/too/two, your/you're, its/it's, hear/here. Confusing pairs like principal/principle, stationary/stationery and effect/affect must be learnt.",
      "Word formation uses prefixes (un-, re-, dis-, pre-) and suffixes (-ful, -less, -ness, -ly, -tion) to build new words: happy → unhappy, help → helpful, decide → decision. Knowing the root helps with spelling and meaning.",
      "Key spelling rules: 'i before e except after c' (receive, deceive, but believe, field); double the final consonant before -ing/-ed when a short vowel precedes (run → running, stop → stopped); drop the silent e before a vowel suffix (make → making); keep it before a consonant suffix (care → careful).",
    ],
    keyFacts: [
      {
        title: "Homophones",
        statement:
          "their = possession; there = place; they're = they are. your = possession; you're = you are.",
      },
      {
        title: "Prefixes and suffixes",
        statement:
          "Prefixes change meaning (un-, re-, dis-); suffixes change word class (-ful, -ly, -tion).",
      },
      {
        title: "Spelling rules",
        statement:
          "i before e except after c; double consonant after short vowel; drop silent e before vowel suffix.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct word: '___ going to enjoy the match, ___ team is strong.'",
      steps: [
        "The first gap needs 'you are' → 'You're'.",
        "The second gap shows possession of the team → 'their'.",
        "Result: 'You're going to enjoy the match; their team is strong.'",
      ],
      answer: "You're; their",
    },
    commonMistakes: [
      "Writing 'recieve' instead of 'receive' (i before e after c)",
      "Confusing 'their' (possession) with 'there' (place) and 'they're' (they are)",
      "Writing 'seperate' instead of 'separate'",
      "Using 'effect' as a verb when 'affect' is needed (or vice versa)",
    ],
    realLifeLink:
      "Spelling and word choice are heavily marked in exams; homophone errors are the most common single-word mistakes in KCSE English.",
  },
  principles: [
    {
      kind: "convention",
      title: "Homophone distinction",
      statement:
        "Homophones must be chosen by meaning: their/there/they're, your/you're, its/it's, hear/here.",
    },
    {
      kind: "principle",
      title: "Word formation",
      statement:
        "Prefixes alter meaning and suffixes often change the word class; root + affix builds vocabulary.",
    },
  ],
  questions: [
    q1(
      "kceng-a-word-01",
      "foundation",
      "A synonym of 'begin' is:",
      mcq(["finish", "start", "stop", "delay"], 1),
      "start",
      ["Synonyms have similar meanings: begin = start."],
    ),
    q1(
      "kceng-a-word-02",
      "foundation",
      "An antonym of 'ancient' is:",
      mcq(["old", "modern", "historic", "famous"], 1),
      "modern",
      ["Antonyms are opposites: ancient ↔ modern."],
    ),
    q1(
      "kceng-a-word-03",
      "foundation",
      "'Their', 'there' and 'they're' are examples of:",
      mcq(["synonyms", "antonyms", "homophones", "prefixes"], 2),
      "homophones",
      ["Homophones sound the same but have different meanings and spellings."],
    ),
    q1(
      "kceng-a-word-04",
      "foundation",
      "The prefix 'un-' in 'unhappy' means:",
      mcq(["very", "not", "again", "before"], 1),
      "not",
      ["'Un-' negates the adjective: unhappy = not happy."],
    ),
    q1(
      "kceng-a-word-05",
      "standard",
      "Choose the correct homophone: '___ team won the match.'",
      mcq(["Their", "There", "They're", "Theyr"], 0),
      "Their",
      ["'Their' shows possession — the team belonging to them."],
    ),
    q1(
      "kceng-a-word-06",
      "standard",
      "Choose the correct homophone: '___ going to love this song.'",
      mcq(["Your", "You're", "Yore", "Ur"], 1),
      "You're",
      ["'You're' = 'you are'."],
    ),
    q1(
      "kceng-a-word-07",
      "standard",
      "The correct spelling is:",
      mcq(["recieve", "receive", "receeve", "receve"], 1),
      "receive",
      ["'I before e except after c': receive."],
    ),
    q1(
      "kceng-a-word-08",
      "standard",
      "The correct spelling is:",
      mcq(["seperate", "seprate", "separete", "separate"], 3),
      "separate",
      ["'Separate' has 'a' in the middle: sep-a-rate."],
    ),
    q1(
      "kceng-a-word-09",
      "foundation",
      "The suffix '-ful' in 'helpful' turns the noun 'help' into:",
      mcq(["a verb", "an adverb", "an adjective", "a preposition"], 2),
      "an adjective",
      ["'-ful' forms adjectives meaning 'full of': helpful = full of help."],
    ),
    q1(
      "kceng-a-word-10",
      "standard",
      "Choose the correct word: 'The new law will ___ how we use phones in class.'",
      mcq(["effect", "affect", "infect", "defect"], 1),
      "affect",
      [
        "'Affect' is the verb meaning to influence; 'effect' is usually a noun.",
      ],
    ),
    q1(
      "kceng-a-word-11",
      "standard",
      "'Stationery' refers to:",
      mcq(
        [
          "not moving",
          "writing materials",
          "a station",
          "official letters only",
        ],
        1,
      ),
      "writing materials",
      ["Stationery = paper, pens, envelopes; stationary = not moving."],
    ),
    q1(
      "kceng-a-word-12",
      "standard",
      "The noun form of 'decide' is:",
      mcq(["decidement", "decision", "decider", "decidable"], 1),
      "decision",
      ["'Decide' + '-sion' = decision."],
    ),
    q1(
      "kceng-a-word-13",
      "foundation",
      "The correct spelling of the verb in 'She is ___ the letter.' (present continuous of 'write')",
      mcq(["writeing", "writting", "writing", "writen"], 2),
      "writing",
      ["Drop the silent e before -ing: write → writing."],
    ),
    q1(
      "kceng-a-word-14",
      "foundation",
      "The correct spelling is:",
      mcq(["tomorow", "tommorow", "tomorrow", "tomoroww"], 2),
      "tomorrow",
      ["'Tomorrow' has double m and double r."],
    ),
    bq({
      key: "kceng-a-word-15",
      difficulty: "advanced",
      prompt:
        "Correct the homophone or spelling error in each: (a) 'Their going to the market.' (b) 'I recieved a gift.' (c) 'The principal of the school is a man of principle.'",
      answer: text([
        "They're going to the market; I received a gift; the sentence in (c) is correct",
        "They're, received, and (c) is already correct",
      ]),
      finalAnswer:
        "(a) They're (they are); (b) received; (c) correct — principal (person) and principle (rule) are used correctly.",
      steps: [
        [
          "(a) The sentence needs 'they are', so 'Their' → 'They're'.",
          "'Their' shows possession; the contraction 'they're' is needed.",
          "M1",
        ],
        [
          "(b) 'Recieved' → 'received' (i before e after c). (c) is correct: 'principal' = head, 'principle' = rule.",
          "Apply the spelling rule and check word meanings.",
          "A1",
        ],
      ],
      notes: ["Accept noting that (c) needs no change."],
    }),
  ],
});

export const kcseEngF1ExpandA: StrandSeed[] = [
  {
    slug: "grammar-and-usage-expanded",
    title: "Grammar and Usage (Expanded)",
    subStrands: [
      {
        slug: "nouns-and-pronouns",
        title: "Nouns and pronouns",
        description:
          "Noun classification, plural formation, pronoun types and correct pronoun use.",
        concepts: [nounsPronouns],
      },
      {
        slug: "verbs-and-modals",
        title: "Verbs and modals",
        description:
          "Auxiliaries, modal verbs for ability/obligation/permission/probability and participles.",
        concepts: [verbsModals],
      },
      {
        slug: "adjectives-and-adverbs",
        title: "Adjectives and adverbs",
        description:
          "Adjective/adverb distinction, comparison forms and correct degree usage.",
        concepts: [adjectivesAdverbs],
      },
      {
        slug: "prepositions-and-conjunctions",
        title: "Prepositions and conjunctions",
        description:
          "Fixed prepositions, conjunction types and joining ideas correctly.",
        concepts: [prepositionsConjunctions],
      },
      {
        slug: "sentence-types",
        title: "Sentence types",
        description:
          "Declarative, interrogative, imperative, exclamatory; simple, compound and complex sentences.",
        concepts: [sentenceTypes],
      },
      {
        slug: "advanced-punctuation",
        title: "Advanced punctuation",
        description:
          "Apostrophes, brackets, semicolons, colons, hyphens and avoiding comma splices.",
        concepts: [advancedPunctuation],
      },
      {
        slug: "perfect-continuous-tenses",
        title: "Perfect and continuous tenses",
        description:
          "Present perfect, past perfect, continuous forms and reported speech.",
        concepts: [advancedTenses],
      },
    ],
  },
  {
    slug: "comprehension-and-functional-writing",
    title: "Comprehension and Functional Writing",
    subStrands: [
      {
        slug: "comprehension-skills-expanded",
        title: "Comprehension skills",
        description:
          "Literal, inferential and evaluative questions, tone, purpose and summaries.",
        concepts: [comprehensionSkills],
      },
      {
        slug: "report-writing",
        title: "Report writing",
        description:
          "Factual reports: title, introduction, findings, conclusion and recommendations.",
        concepts: [reportWriting],
      },
      {
        slug: "word-skills",
        title: "Word skills",
        description:
          "Synonyms, antonyms, homophones, word formation and spelling rules.",
        concepts: [wordSkills],
      },
    ],
  },
];
