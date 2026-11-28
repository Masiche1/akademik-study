import type { GradeExtras } from "../../types.ts";
import { concept } from "./_shared.ts";

/** Additional Grade 5 concepts and sub-strands (part a). */
export const extras: GradeExtras = {
  numbers: {
    concepts: {
      "whole-numbers": [
        concept({
          slug: "divisibility-tests-2-5-10",
          title: "Divisibility tests for 2, 5 and 10",
          summary:
            "Use the last digit of a whole number to decide whether it is divisible by 2, 5 or 10.",
          principles: [
            {
              kind: "convention",
              title: "Divisibility by 2",
              statement:
                "A whole number is divisible by 2 when its last digit is 0, 2, 4, 6 or 8.",
            },
            {
              kind: "convention",
              title: "Divisibility by 5 and 10",
              statement:
                "A number divisible by 5 ends in 0 or 5; a number divisible by 10 ends in 0.",
            },
          ],
          lesson: {
            objectives: [
              "Test whole numbers for divisibility by 2, 5 and 10",
              "Explain how the last digit gives the test",
              "Use divisibility tests to sort numbers",
            ],
            explanation: [
              "Divisibility means that a number can be divided by another whole number with no remainder. For these tests, inspect only the last digit; the other digits do not change the result.",
              "An even last digit (0, 2, 4, 6 or 8) means the number is divisible by 2. A last digit of 0 or 5 means it is divisible by 5, while a last digit of 0 means it is divisible by 10.",
              "A number ending in 0 passes all three tests. A number ending in 5 is divisible by 5 but is not divisible by 2 or 10. These tests are useful for checking groups and equal shares without carrying out long division.",
            ],
            keyFacts: [
              {
                title: "Test for 2",
                statement: "The last digit is 0, 2, 4, 6 or 8.",
              },
              { title: "Test for 5", statement: "The last digit is 0 or 5." },
              { title: "Test for 10", statement: "The last digit is 0." },
            ],
            workedExample: {
              problem:
                "Which of 4,326, 4,325 and 4,320 is divisible by both 2 and 5?",
              steps: [
                "A number divisible by both 2 and 5 must end in 0.",
                "4,326 ends in 6 and 4,325 ends in 5.",
                "4,320 ends in 0, so it passes both tests.",
              ],
              answer: "4,320",
            },
            commonMistakes: [
              "Checking a digit other than the last digit",
              "Assuming a number ending in 5 is divisible by 2",
              "Thinking every number divisible by 5 is also divisible by 10",
            ],
            realLifeLink:
              "A shopkeeper can use the tests to check quickly whether a stock of items can be shared into pairs or groups of five without leftovers.",
          },
          questions: [
            {
              key: "g5xa-divtest-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which number is divisible by 2, 5 and 10?",
              answer: {
                type: "mcq",
                options: ["3,421", "3,425", "3,430", "3,436"],
                correctIndex: 2,
              },
              steps: [
                {
                  working: "3,430 ends in 0.",
                  reasoning:
                    "A last digit of 0 meets the tests for 2, 5 and 10.",
                  marks: "A1",
                },
              ],
              finalAnswer: "3,430",
              examinerNotes: [
                "3,425 is divisible by 5 but not by 2 or 10; 3,436 is divisible by 2 only.",
              ],
            },
            {
              key: "g5xa-divtest-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A number of eggs is 2,735. State whether it is divisible by 2, by 5 and by 10.",
              answer: {
                type: "text",
                accepted: [
                  "not by 2; by 5; not by 10",
                  "2: no, 5: yes, 10: no",
                  "only by 5",
                ],
              },
              steps: [
                {
                  working: "The last digit is 5.",
                  reasoning:
                    "An odd last digit means it does not pass the test for 2, and a last digit of 5 passes the test for 5.",
                  marks: "M1",
                },
                {
                  working:
                    "It is divisible by 5 only; it is not divisible by 2 or 10.",
                  reasoning: "The test for 10 requires a last digit of 0.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2: no; 5: yes; 10: no",
              examinerNotes: [
                "A last digit of 5 is not a multiple of 2 and does not meet the test for 10.",
              ],
            },
            {
              key: "g5xa-divtest-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school has 4,860 exercise books. Explain why the books can be packed into equal bundles of 2, of 5 or of 10 with none left over.",
              answer: {
                type: "text",
                accepted: [
                  "It ends in 0, so it is divisible by 2, 5 and 10",
                  "last digit 0 means divisible by 2, 5 and 10",
                  "yes; 4860 ends in zero",
                ],
              },
              steps: [
                {
                  working: "4,860 ends in 0.",
                  reasoning:
                    "A last digit of 0 is even and also meets the tests for 5 and 10.",
                  marks: "M1",
                },
                {
                  working: "It is divisible by 2, 5 and 10.",
                  reasoning:
                    "Each bundle size divides the total exactly, so no books remain.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "4,860 can be divided into bundles of 2, 5 or 10 with none left over.",
              examinerNotes: [
                "The explanation should use the last-digit tests, not just state a guess.",
              ],
            },
            {
              key: "g5xa-divtest-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Can a whole number be divisible by both 2 and 5 but not by 10? Explain using the last-digit tests.",
              answer: {
                type: "text",
                accepted: [
                  "no; any number divisible by both 2 and 5 ends in 0 and is divisible by 10",
                  "no such number",
                  "impossible; if divisible by 2 and 5 it is divisible by 10",
                ],
              },
              steps: [
                {
                  working: "A number divisible by 2 and 5 must end in 0.",
                  reasoning:
                    "The test for 2 allows an even last digit; the test for 5 allows 0 or 5, so both tests together require 0.",
                  marks: "M1",
                },
                {
                  working: "A number ending in 0 is divisible by 10.",
                  reasoning:
                    "The last-digit test for 10 is exactly that the last digit is 0.",
                  marks: "M1",
                },
                {
                  working:
                    "Therefore it cannot be divisible by 2 and 5 but not by 10.",
                  reasoning: "The requested conditions contradict one another.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "No. A number divisible by both 2 and 5 ends in 0, so it is also divisible by 10.",
              examinerNotes: [
                "Check all conditions together; a number ending in 5 is not divisible by 2.",
              ],
            },
          ],
        }),
        concept({
          slug: "common-factors-and-multiples-hcf-lcm",
          title: "Common factors and multiples: HCF and LCM",
          summary:
            "Find the highest common factor and least common multiple of small whole numbers by listing factors or multiples.",
          principles: [
            {
              kind: "definition",
              title: "Highest common factor",
              statement:
                "The HCF is the greatest whole number that is a factor of each given number.",
            },
            {
              kind: "definition",
              title: "Least common multiple",
              statement:
                "The LCM is the smallest positive whole number that is a multiple of each given number.",
            },
          ],
          lesson: {
            objectives: [
              "List factors and identify common factors",
              "Find the HCF of two whole numbers",
              "Find the LCM using lists of multiples",
            ],
            explanation: [
              "A factor divides a number exactly. List the factors of each number and find the factors that appear in both lists; the greatest shared factor is the HCF.",
              "A multiple is found by multiplying a number by 1, 2, 3 and so on. List multiples of each number until the first shared value appears; that value is the LCM.",
              "HCF helps make the greatest number of equal groups without leftovers. LCM helps find when repeating events will happen together again. Check an HCF divides every number and an LCM is a multiple of every number.",
            ],
            keyFacts: [
              {
                title: "HCF",
                statement:
                  "Choose the greatest number in the list of common factors.",
              },
              {
                title: "LCM",
                statement:
                  "Choose the smallest positive number in the lists of common multiples.",
              },
            ],
            workedExample: {
              problem: "Find the HCF of 12 and 18, and the LCM of 4 and 6.",
              steps: [
                "Factors of 12: 1, 2, 3, 4, 6, 12; factors of 18: 1, 2, 3, 6, 9, 18.",
                "The greatest common factor is 6.",
                "Multiples of 4: 4, 8, 12; multiples of 6: 6, 12; the first common multiple is 12.",
              ],
              answer: "HCF = 6; LCM = 12",
            },
            commonMistakes: [
              "Choosing the smallest common factor instead of the greatest for HCF",
              "Choosing a large common multiple rather than the least one",
              "Confusing factors, which divide, with multiples, which are products",
            ],
            realLifeLink:
              "A teacher can use the HCF to make the greatest number of identical class kits from two sets of supplies, and the LCM to compare repeating school timetables.",
          },
          questions: [
            {
              key: "g5xa-hcflcm-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "What is the HCF of 12 and 20?",
              answer: {
                type: "mcq",
                options: ["2", "4", "10", "60"],
                correctIndex: 1,
              },
              steps: [
                {
                  working: "Common factors of 12 and 20 include 1, 2 and 4.",
                  reasoning:
                    "The HCF is the greatest factor that divides both numbers exactly.",
                  marks: "A1",
                },
              ],
              finalAnswer: "4",
              examinerNotes: [
                "60 is a common multiple, not a factor; 2 is common but is not the greatest.",
              ],
            },
            {
              key: "g5xa-hcflcm-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Find the LCM of 6 and 8 by listing multiples.",
              answer: { type: "numeric", value: 24 },
              steps: [
                {
                  working:
                    "Multiples of 6: 6, 12, 18, 24; multiples of 8: 8, 16, 24.",
                  reasoning:
                    "List positive multiples until the lists first share a value.",
                  marks: "M1",
                },
                {
                  working: "The first common multiple is 24.",
                  reasoning:
                    "The least shared value, rather than a later common multiple, is the LCM.",
                  marks: "A1",
                },
              ],
              finalAnswer: "24",
              examinerNotes: [
                "48 is a common multiple but is not the least common multiple.",
              ],
            },
            {
              key: "g5xa-hcflcm-3",
              difficulty: "standard",
              marks: 3,
              prompt:
                "A trader has 42 mangoes and 56 oranges. She makes the greatest possible number of identical fruit bags, using all the fruit. How many bags can she make, and what goes in each bag?",
              answer: {
                type: "text",
                accepted: [
                  "14 bags; 3 mangoes and 4 oranges in each",
                  "14; 3 mangoes, 4 oranges",
                  "14 bags with 3 mangoes and 4 oranges each",
                ],
              },
              steps: [
                {
                  working:
                    "Find HCF(42, 56): common factors include 1, 2, 7 and 14.",
                  reasoning:
                    "The greatest number of identical bags must divide both fruit counts exactly.",
                  marks: "M1",
                },
                {
                  working: "HCF(42, 56) = 14 bags.",
                  reasoning:
                    "Fourteen is the greatest common factor, so it gives the greatest possible number of equal bags.",
                  marks: "M1",
                },
                {
                  working:
                    "42 ÷ 14 = 3 mangoes and 56 ÷ 14 = 4 oranges per bag.",
                  reasoning:
                    "Divide each fruit total equally among the 14 bags.",
                  marks: "A1",
                },
              ],
              finalAnswer: "14 bags, each with 3 mangoes and 4 oranges.",
              examinerNotes: [
                "Using the LCM would not find the greatest number of equal bags.",
              ],
            },
            {
              key: "g5xa-hcflcm-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Two school bells ring every 15 minutes and every 20 minutes. They ring together at 8:00 a.m. After how many minutes will they next ring together, and at what time?",
              answer: {
                type: "text",
                accepted: [
                  "60 minutes; 9:00 a.m.",
                  "60 min; 9.00 am",
                  "1 hour; 9 a.m.",
                ],
              },
              steps: [
                {
                  working:
                    "Find LCM(15, 20). Multiples include 60 for both numbers.",
                  reasoning:
                    "The next shared ringing time is the least common multiple of their intervals.",
                  marks: "M1",
                },
                {
                  working: "LCM(15, 20) = 60 minutes.",
                  reasoning:
                    "60 is the smallest positive interval that is a multiple of both 15 and 20.",
                  marks: "M1",
                },
                {
                  working: "8:00 a.m. + 60 minutes = 9:00 a.m.",
                  reasoning:
                    "One hour after the bells ring together is their next shared ringing time.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "They next ring together after 60 minutes, at 9:00 a.m.",
              examinerNotes: [
                "The HCF does not give the time interval when repeating events coincide.",
              ],
            },
          ],
        }),
      ],
      addition: [
        concept({
          slug: "combined-addition-subtraction-word-problems",
          title: "Combined addition and subtraction problems",
          summary:
            "Choose and sequence addition and subtraction to solve whole-number problems with more than one step.",
          principles: [
            {
              kind: "principle",
              title: "Represent the situation",
              statement:
                "Add quantities being joined and subtract quantities removed or the remaining difference requested.",
            },
            {
              kind: "property",
              title: "Order of operations in a story",
              statement:
                "Carry out the operations in an order that follows the events described, keeping track of the changing total.",
            },
          ],
          lesson: {
            objectives: [
              "Identify whether a story action calls for addition or subtraction",
              "Solve a two-step whole-number problem",
              "Check that the final amount is sensible",
            ],
            explanation: [
              "Read the whole problem before calculating. Addition combines amounts or records an amount received; subtraction finds what remains, what was used, or the difference between amounts.",
              "Write a short calculation for each event in the order it happens. For example, add two deliveries to find the new stock, then subtract the items sold.",
              "Keep the unit with the quantities and check the result against the story. If the final amount is a remainder, it should not be greater than the amount available before items were removed.",
            ],
            keyFacts: [
              {
                title: "Combine",
                statement:
                  "Use addition when quantities are joined or received.",
              },
              {
                title: "Remaining amount",
                statement:
                  "Amount remaining = starting or combined amount − amount taken away.",
              },
            ],
            workedExample: {
              problem:
                "A school receives 12,450 exercise books, then 8,675 more, and gives 4,200 to learners. How many remain?",
              steps: [
                "Add the deliveries: 12,450 + 8,675 = 21,125.",
                "Subtract the books given out: 21,125 − 4,200.",
                "21,125 − 4,200 = 16,925.",
              ],
              answer: "16,925 exercise books",
            },
            commonMistakes: [
              "Using only one of the two steps",
              "Subtracting the amount received instead of adding it",
              "Giving the answer without the requested unit",
            ],
            realLifeLink:
              "A school can track stationery received and distributed to make sure the remaining stock is correct.",
          },
          questions: [
            {
              key: "g5xa-addmulti-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A farmer picked 2,350 tomatoes in the morning and 1,825 in the afternoon. She sold 1,200 tomatoes. How many tomatoes remained?",
              answer: { type: "numeric", value: 2975, unit: "tomatoes" },
              steps: [
                {
                  working: "2,350 + 1,825 = 4,175.",
                  reasoning:
                    "Combine both harvests to find the starting stock before the sale.",
                  marks: "M1",
                },
                {
                  working: "4,175 − 1,200 = 2,975.",
                  reasoning:
                    "Subtract the sold tomatoes from the combined harvest.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2,975 tomatoes",
              examinerNotes: [
                "Subtracting before combining the harvests does not represent the events correctly.",
              ],
            },
            {
              key: "g5xa-addmulti-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school collected KSh 24,850 at a harambee and KSh 16,475 from a later fundraiser. It spent KSh 8,960 on books. How much money remained?",
              answer: { type: "numeric", value: 32365, unit: "KSh" },
              steps: [
                {
                  working: "24,850 + 16,475 = 41,325.",
                  reasoning:
                    "Add the two amounts collected to find the total funds.",
                  marks: "M1",
                },
                {
                  working: "41,325 − 8,960 = 32,365.",
                  reasoning:
                    "Subtract the book expense from the funds collected.",
                  marks: "A1",
                },
              ],
              finalAnswer: "KSh 32,365",
              examinerNotes: [
                "Adding the expense would incorrectly increase the remaining money.",
              ],
            },
            {
              key: "g5xa-addmulti-3",
              difficulty: "standard",
              marks: 3,
              prompt:
                "A county nursery had 46,780 seedlings. It received 28,650 more and then distributed 19,435. How many seedlings were left?",
              answer: { type: "numeric", value: 55995, unit: "seedlings" },
              steps: [
                {
                  working: "46,780 + 28,650 = 75,430.",
                  reasoning: "Add the new seedlings to the original stock.",
                  marks: "M1",
                },
                {
                  working: "75,430 − 19,435.",
                  reasoning:
                    "Distribution reduces the stock, so subtract the seedlings sent out.",
                  marks: "M1",
                },
                {
                  working: "75,430 − 19,435 = 55,995.",
                  reasoning:
                    "The result is the nursery's remaining stock after both events.",
                  marks: "A1",
                },
              ],
              finalAnswer: "55,995 seedlings",
              examinerNotes: [
                "A total larger than 75,430 would be impossible after distribution.",
              ],
            },
            {
              key: "g5xa-addmulti-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A class collected KSh 14,650 from one activity and KSh 8,975 from another. It used KSh 9,875 for a trip. How much was left, and how can you check the answer?",
              answer: { type: "numeric", value: 13750, unit: "KSh" },
              steps: [
                {
                  working: "14,650 + 8,975 = 23,625.",
                  reasoning:
                    "Add the money from both activities before subtracting the spending.",
                  marks: "M1",
                },
                {
                  working: "23,625 − 9,875 = 13,750.",
                  reasoning: "Subtract the trip cost from the total collected.",
                  marks: "M1",
                },
                {
                  working: "13,750 + 9,875 = 23,625.",
                  reasoning:
                    "Adding the amount left to the amount spent checks back to the total collected.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "KSh 13,750 remained; adding KSh 9,875 gives the KSh 23,625 collected.",
              examinerNotes: [
                "The check must use the inverse addition and recover the total collected.",
              ],
            },
          ],
        }),
      ],
      subtraction: [
        concept({
          slug: "estimating-differences",
          title: "Estimating differences by rounding",
          summary:
            "Estimate differences by rounding both whole-number amounts to the nearest hundred or thousand.",
          principles: [
            {
              kind: "convention",
              title: "Rounding to a place",
              statement:
                "Inspect the digit immediately to the right of the target place: 5–9 rounds up and 0–4 leaves the target unchanged.",
            },
            {
              kind: "principle",
              title: "Estimated difference",
              statement:
                "Round both numbers to the same place value, then subtract the rounded numbers to obtain an estimate.",
            },
          ],
          lesson: {
            objectives: [
              "Round whole numbers to the nearest hundred or thousand",
              "Estimate a difference using rounded numbers",
              "Use an estimate to judge whether an exact answer is reasonable",
            ],
            explanation: [
              "An estimate is a nearby answer that is quick to find and useful for checking. Round the minuend and subtrahend to the same place, such as the nearest hundred or nearest thousand.",
              "For each number, identify the target digit and look one place to its right. Increase the target digit by one if that next digit is 5 or more; otherwise leave it unchanged, then replace the following digits with zeroes.",
              "Subtract the rounded numbers. The result is an estimate, not the exact difference; it should be close enough to check that an exact calculation is sensible.",
            ],
            keyFacts: [
              {
                title: "Rounding",
                statement:
                  "Digits 0–4 round down; digits 5–9 round the target place up.",
              },
              {
                title: "Estimate",
                statement:
                  "Estimated difference = rounded minuend − rounded subtrahend.",
              },
            ],
            workedExample: {
              problem: "Estimate 7,846 − 3,218 to the nearest hundred.",
              steps: [
                "7,846 rounds to 7,800 because the tens digit is 4.",
                "3,218 rounds to 3,200 because the tens digit is 1.",
                "7,800 − 3,200 = 4,600.",
              ],
              answer: "About 4,600",
            },
            commonMistakes: [
              "Rounding one number to hundreds and the other to thousands",
              "Using the digit in the target place instead of the next digit to decide",
              "Presenting the estimate as the exact difference",
            ],
            realLifeLink:
              "A market trader can estimate how many more kilograms of maize were sold on one day than another before checking the exact records.",
          },
          questions: [
            {
              key: "g5xa-estdiff-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Estimate 6,782 − 2,341 to the nearest hundred.",
              answer: { type: "numeric", value: 4500 },
              steps: [
                {
                  working: "6,782 rounds to 6,800; 2,341 rounds to 2,300.",
                  reasoning:
                    "Round both numbers to the nearest hundred by checking their tens digits.",
                  marks: "M1",
                },
                {
                  working: "6,800 − 2,300 = 4,500.",
                  reasoning:
                    "Subtract the rounded numbers to estimate the difference.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 4,500",
              examinerNotes: [
                "The estimate is not the exact difference, which is 4,441.",
              ],
            },
            {
              key: "g5xa-estdiff-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Estimate 52,489 − 18,720 to the nearest thousand.",
              answer: { type: "numeric", value: 33000 },
              steps: [
                {
                  working: "52,489 rounds to 52,000; 18,720 rounds to 19,000.",
                  reasoning:
                    "The hundreds digits decide rounding to the nearest thousand.",
                  marks: "M1",
                },
                {
                  working: "52,000 − 19,000 = 33,000.",
                  reasoning:
                    "Subtract the two rounded amounts to obtain the estimate.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 33,000",
              examinerNotes: [
                "Rounding 52,489 up would be wrong because its hundreds digit is 4.",
              ],
            },
            {
              key: "g5xa-estdiff-3",
              difficulty: "standard",
              marks: 3,
              prompt:
                "A store recorded 408,650 kg of maize in one season and 126,349 kg in the next. Estimate the difference to the nearest thousand, then state the exact difference.",
              answer: {
                type: "text",
                accepted: [
                  "about 283,000; 282,301",
                  "283,000 estimate; 282,301 exact",
                  "282301 exact and about 283000",
                ],
              },
              steps: [
                {
                  working:
                    "408,650 rounds to 409,000; 126,349 rounds to 126,000.",
                  reasoning:
                    "Round each amount to the nearest thousand using its hundreds digit.",
                  marks: "M1",
                },
                {
                  working: "409,000 − 126,000 = 283,000.",
                  reasoning: "Subtract the rounded amounts for the estimate.",
                  marks: "M1",
                },
                {
                  working: "408,650 − 126,349 = 282,301.",
                  reasoning:
                    "Subtract the original amounts to give the exact difference, which is close to the estimate.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "Estimated difference: about 283,000 kg; exact difference: 282,301 kg.",
              examinerNotes: [
                "The estimate and exact difference should be clearly distinguished.",
              ],
            },
            {
              key: "g5xa-estdiff-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Estimate 73,458 − 26,721 to the nearest hundred. Then calculate the exact difference and explain how the estimate helps check it.",
              answer: {
                type: "text",
                accepted: [
                  "about 46,800; exact 46,737",
                  "46,800 estimate; 46,737 exact",
                  "46,737, close to 46,800",
                ],
              },
              steps: [
                {
                  working:
                    "73,458 rounds to 73,500 and 26,721 rounds to 26,700.",
                  reasoning:
                    "Round each number to the nearest hundred by checking its tens digit.",
                  marks: "M1",
                },
                {
                  working: "73,500 − 26,700 = 46,800.",
                  reasoning:
                    "The rounded subtraction provides a quick estimate.",
                  marks: "M1",
                },
                {
                  working:
                    "73,458 − 26,721 = 46,737, which is close to 46,800.",
                  reasoning:
                    "The closeness to the estimate supports the reasonableness of the exact difference.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Estimate: about 46,800; exact difference: 46,737.",
              examinerNotes: [
                "73,458 rounds to 73,500 and 26,721 to 26,700; the estimate is 46,800.",
              ],
            },
          ],
        }),
      ],
      multiplication: [
        concept({
          slug: "multiplying-three-digit-by-two-digit",
          title: "Multiplying a three-digit number by a two-digit number",
          summary:
            "Multiply up to three-digit numbers by two-digit numbers using place value and partial products.",
          principles: [
            {
              kind: "law",
              title: "Distributive property",
              statement: "$a \\times (b + c) = (a \\times b) + (a \\times c)$.",
            },
            {
              kind: "principle",
              title: "Place value",
              statement:
                "A tens digit represents groups of ten, so its partial product must include a factor of ten.",
            },
          ],
          lesson: {
            objectives: [
              "Partition a two-digit multiplier into tens and ones",
              "Find and add partial products accurately",
              "Solve practical multiplication problems with three-digit and two-digit factors",
            ],
            explanation: [
              "To multiply a three-digit number by a two-digit number, split the multiplier into tens and ones. Multiply the three-digit number by each part separately.",
              "The tens part has place value. For example, 34 means 30 + 4, so multiplying by 34 requires multiplying by 30 and by 4, not by 3 and by 4.",
              "Add the partial products to get the full product. Estimate first by rounding to check that the answer has a sensible size, and check by reversing the order of the factors if helpful.",
            ],
            keyFacts: [
              {
                title: "Partition",
                statement:
                  "$306 \\times 24 = (306 \\times 20) + (306 \\times 4)$",
              },
              {
                title: "Tens value",
                statement:
                  "The tens digit in a multiplier is multiplied by 10.",
              },
            ],
            workedExample: {
              problem: "Calculate 324 × 12.",
              steps: [
                "Partition 12 into 10 + 2.",
                "324 × 10 = 3,240 and 324 × 2 = 648.",
                "3,240 + 648 = 3,888.",
              ],
              answer: "3,888",
            },
            commonMistakes: [
              "Multiplying by the tens digit as if it were ones",
              "Forgetting to add one of the partial products",
              "Misaligning place values when using a written method",
            ],
            realLifeLink:
              "A school ordering 24 bundles with 306 seedlings in each can use multiplication to find how many seedlings are needed.",
          },
          questions: [
            {
              key: "g5xa-mul32-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Calculate 213 × 12.",
              answer: { type: "numeric", value: 2556 },
              steps: [
                {
                  working: "213 × 12 = (213 × 10) + (213 × 2).",
                  reasoning:
                    "Partition 12 into its tens and ones to preserve place value.",
                  marks: "M1",
                },
                {
                  working: "2,130 + 426 = 2,556.",
                  reasoning:
                    "Add the partial products to obtain the complete product.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2,556",
              examinerNotes: [
                "Treating 12 as 1 + 2 instead of 10 + 2 loses the tens value.",
              ],
            },
            {
              key: "g5xa-mul32-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A farmer plants 206 rows of sukuma wiki with 34 seedlings in each row. How many seedlings are planted?",
              answer: { type: "numeric", value: 7004, unit: "seedlings" },
              steps: [
                {
                  working: "206 × 34 = (206 × 30) + (206 × 4).",
                  reasoning:
                    "Thirty-four is 30 + 4, so calculate both place-value partial products.",
                  marks: "M1",
                },
                {
                  working: "6,180 + 824 = 7,004.",
                  reasoning:
                    "The sum gives the number of seedlings in all rows.",
                  marks: "A1",
                },
              ],
              finalAnswer: "7,004 seedlings",
              examinerNotes: [
                "The partial product for 30 must be 6,180, not 618.",
              ],
            },
            {
              key: "g5xa-mul32-3",
              difficulty: "standard",
              marks: 3,
              prompt:
                "A school buys 26 cartons of exercise books. Each carton has 478 books. How many books does the school buy?",
              answer: { type: "numeric", value: 12428, unit: "books" },
              steps: [
                {
                  working: "478 × 26 = (478 × 20) + (478 × 6).",
                  reasoning: "Partition 26 into 20 and 6.",
                  marks: "M1",
                },
                {
                  working: "478 × 20 = 9,560; 478 × 6 = 2,868.",
                  reasoning:
                    "Calculate each partial product with the correct place value.",
                  marks: "M1",
                },
                {
                  working: "9,560 + 2,868 = 12,428.",
                  reasoning:
                    "Combine the partial products to find all the books.",
                  marks: "A1",
                },
              ],
              finalAnswer: "12,428 books",
              examinerNotes: [
                "A product near 12,000 is sensible because 478 × 26 is close to 500 × 25.",
              ],
            },
            {
              key: "g5xa-mul32-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A cooperative packs 305 kg of maize in each of 48 stores. Find the total mass of maize stored.",
              answer: { type: "numeric", value: 14640, unit: "kg" },
              steps: [
                {
                  working: "305 × 48 = (305 × 40) + (305 × 8).",
                  reasoning:
                    "Split 48 into 40 and 8 so the tens-place value is included.",
                  marks: "M1",
                },
                {
                  working: "305 × 40 = 12,200; 305 × 8 = 2,440.",
                  reasoning: "Find both partial products accurately.",
                  marks: "M1",
                },
                {
                  working: "12,200 + 2,440 = 14,640 kg.",
                  reasoning:
                    "The total is the combined mass for all 48 stores.",
                  marks: "A1",
                },
              ],
              finalAnswer: "14,640 kg",
              examinerNotes: [
                "The answer is a mass, so retain kilograms; the number of stores is not the answer.",
              ],
            },
          ],
        }),
        concept({
          slug: "estimating-products-by-rounding",
          title: "Estimating products by rounding",
          summary:
            "Round factors to convenient tens before multiplying to estimate a product.",
          principles: [
            {
              kind: "convention",
              title: "Rounding factors",
              statement:
                "Round each factor to the nearest ten, using the digit immediately to the right of the tens place.",
            },
            {
              kind: "principle",
              title: "Estimated product",
              statement:
                "Multiply the rounded factors to obtain a nearby product that can check an exact calculation.",
            },
          ],
          lesson: {
            objectives: [
              "Round factors to the nearest ten",
              "Estimate a product using rounded factors",
              "Compare an estimate with an exact product",
            ],
            explanation: [
              "Estimating a product makes a multiplication quicker and helps show the approximate size of the answer. Round each factor to a convenient nearby ten.",
              "Look at the ones digit: round down when it is 0–4 and up when it is 5–9. Then multiply the rounded factors using familiar multiplication facts.",
              "The estimate is not the exact product. It is a check: an exact answer far from the estimate may indicate an arithmetic or place-value error.",
            ],
            keyFacts: [
              {
                title: "Nearest ten",
                statement: "Ones digit 0–4 rounds down; 5–9 rounds up.",
              },
              {
                title: "Product estimate",
                statement: "Estimate by multiplying the rounded factors.",
              },
            ],
            workedExample: {
              problem: "Estimate 36 × 24 by rounding to the nearest ten.",
              steps: [
                "36 rounds to 40 and 24 rounds to 20.",
                "40 × 20 = 800.",
                "The exact product is 864, which is reasonably close to the estimate.",
              ],
              answer: "About 800",
            },
            commonMistakes: [
              "Rounding the factors in opposite directions without using the stated rule",
              "Multiplying the original factors and calling it an estimate",
              "Expecting an estimate to equal the exact product",
            ],
            realLifeLink:
              "A farmer can estimate the number of seedlings needed for rows before making an exact order.",
          },
          questions: [
            {
              key: "g5xa-estmul-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Estimate 47 × 32 by rounding both numbers to the nearest ten.",
              answer: { type: "numeric", value: 1500 },
              steps: [
                {
                  working: "47 rounds to 50; 32 rounds to 30.",
                  reasoning:
                    "The ones digits determine the nearest ten for each factor.",
                  marks: "M1",
                },
                {
                  working: "50 × 30 = 1,500.",
                  reasoning:
                    "Multiply the rounded factors to estimate the product.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 1,500",
              examinerNotes: ["The estimate is not the exact product, 1,504."],
            },
            {
              key: "g5xa-estmul-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A class estimates 118 × 32 by rounding each factor to the nearest ten. What is the estimate?",
              answer: { type: "numeric", value: 3600 },
              steps: [
                {
                  working: "118 rounds to 120; 32 rounds to 30.",
                  reasoning:
                    "Round each factor to the nearest ten before multiplying.",
                  marks: "M1",
                },
                {
                  working: "120 × 30 = 3,600.",
                  reasoning:
                    "The product of the rounded factors is the estimate.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 3,600",
              examinerNotes: [
                "118 rounds to 120, not 110, because its ones digit is 8.",
              ],
            },
            {
              key: "g5xa-estmul-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Estimate 267 × 43 by rounding both factors to the nearest ten.",
              answer: { type: "numeric", value: 10800 },
              steps: [
                {
                  working: "267 rounds to 270; 43 rounds to 40.",
                  reasoning:
                    "The ones digit of each factor determines rounding to the nearest ten.",
                  marks: "M1",
                },
                {
                  working: "270 × 40 = 10,800.",
                  reasoning:
                    "Multiply the rounded factors to estimate the product.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 10,800",
              examinerNotes: ["Do not round 43 to 50; its ones digit is 3."],
            },
            {
              key: "g5xa-estmul-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Estimate 589 × 26 to the nearest ten, then calculate 589 × 26 exactly. Is the exact answer close to your estimate?",
              answer: {
                type: "text",
                accepted: [
                  "about 17,700; exact 15,314; yes, reasonably close",
                  "17,700 estimate; 15,314 exact",
                  "estimate 17700, exact 15314",
                ],
              },
              steps: [
                {
                  working: "589 rounds to 590; 26 rounds to 30.",
                  reasoning: "Round both factors to the nearest ten.",
                  marks: "M1",
                },
                {
                  working: "590 × 30 = 17,700.",
                  reasoning: "Multiply the rounded factors for the estimate.",
                  marks: "M1",
                },
                {
                  working:
                    "589 × 26 = 589 × 20 + 589 × 6 = 11,780 + 3,534 = 15,314.",
                  reasoning:
                    "The exact product is below the estimate but of the same approximate size.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "Estimate: about 17,700; exact product: 15,314, which is reasonably close.",
              examinerNotes: [
                "A 15,314 exact product is less than the estimate, but estimation does not require equality.",
              ],
            },
          ],
        }),
      ],
      division: [
        concept({
          slug: "dividing-three-digit-by-two-digit",
          title: "Dividing a three-digit number by a two-digit number",
          summary:
            "Divide a three-digit dividend by a two-digit divisor and check the quotient using multiplication.",
          principles: [
            {
              kind: "definition",
              title: "Division",
              statement:
                "Division finds the number of equal groups or the size of each equal share.",
            },
            {
              kind: "law",
              title: "Multiplication and division are inverses",
              statement:
                "For a division with remainder, divisor × quotient + remainder = dividend, with remainder smaller than the divisor.",
            },
          ],
          lesson: {
            objectives: [
              "Divide a three-digit number by a two-digit number",
              "Interpret a remainder in a practical situation",
              "Check a quotient using multiplication",
            ],
            explanation: [
              "To divide a three-digit amount by a two-digit divisor, estimate how many groups fit, then use multiplication facts and subtraction to find the quotient. Keep place value clear in each step.",
              "If the division is not exact, write the result as a quotient and remainder. The remainder must be smaller than the divisor because another complete group cannot be made.",
              "Check by multiplying the divisor by the quotient and adding the remainder. The result should equal the original dividend; this demonstrates the inverse relationship between multiplication and division.",
            ],
            keyFacts: [
              {
                title: "Division check",
                statement: "$divisor \\times quotient + remainder = dividend$",
              },
              {
                title: "Remainder",
                statement: "A remainder is always smaller than the divisor.",
              },
            ],
            workedExample: {
              problem: "Calculate 672 ÷ 21 and check the answer.",
              steps: [
                "21 × 30 = 630, leaving 672 − 630 = 42.",
                "42 ÷ 21 = 2, so the quotient is 30 + 2 = 32.",
                "Check: 21 × 32 = 672.",
              ],
              answer: "32",
            },
            commonMistakes: [
              "Writing a remainder equal to or greater than the divisor",
              "Forgetting the place value of a partial quotient",
              "Checking with the wrong multiplication order or omitting the remainder",
            ],
            realLifeLink:
              "A school can divide a delivery of books among classes and use multiplication to check that the total is accounted for.",
          },
          questions: [
            {
              key: "g5xa-div32-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Calculate 672 ÷ 21.",
              answer: { type: "numeric", value: 32 },
              steps: [
                {
                  working: "21 × 30 = 630; 672 − 630 = 42.",
                  reasoning:
                    "Use a convenient multiple of the two-digit divisor to reduce the dividend.",
                  marks: "M1",
                },
                {
                  working: "42 ÷ 21 = 2; 30 + 2 = 32.",
                  reasoning:
                    "Combine the partial quotients to give the full quotient.",
                  marks: "A1",
                },
              ],
              finalAnswer: "32",
              examinerNotes: ["21 × 32 = 672 is a useful check."],
            },
            {
              key: "g5xa-div32-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school shares 936 pencils equally among 24 classrooms. How many pencils does each classroom receive?",
              answer: { type: "numeric", value: 39, unit: "pencils" },
              steps: [
                {
                  working: "24 × 30 = 720; 936 − 720 = 216.",
                  reasoning:
                    "Thirty groups of 24 account for 720 pencils; continue with the remainder.",
                  marks: "M1",
                },
                {
                  working: "24 × 9 = 216; 30 + 9 = 39.",
                  reasoning:
                    "The 39 groups account for all 936 pencils because 24 × 39 = 936.",
                  marks: "A1",
                },
              ],
              finalAnswer: "39 pencils per classroom",
              examinerNotes: [
                "The classroom count is the divisor; the result is pencils per classroom.",
              ],
            },
            {
              key: "g5xa-div32-3",
              difficulty: "standard",
              marks: 3,
              prompt:
                "A farmer packs 875 eggs into trays holding 25 eggs each. How many full trays can be filled?",
              answer: { type: "numeric", value: 35, unit: "trays" },
              steps: [
                {
                  working: "25 × 30 = 750; 875 − 750 = 125.",
                  reasoning:
                    "Find a convenient number of complete trays first.",
                  marks: "M1",
                },
                {
                  working: "25 × 5 = 125; 30 + 5 = 35.",
                  reasoning: "Five more trays use the remaining 125 eggs.",
                  marks: "M1",
                },
                {
                  working: "25 × 35 = 875.",
                  reasoning:
                    "The multiplication check confirms all eggs fill exactly 35 trays.",
                  marks: "A1",
                },
              ],
              finalAnswer: "35 full trays",
              examinerNotes: [
                "The division is exact, so there are no eggs left over.",
              ],
            },
            {
              key: "g5xa-div32-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "946 learners are put into groups of 28 for a school activity. How many complete groups are made, how many learners remain, and how can you check?",
              answer: {
                type: "text",
                accepted: [
                  "33 groups; 22 learners remain; 28 × 33 + 22 = 946",
                  "33 remainder 22; 28 times 33 plus 22 equals 946",
                  "33 groups and 22 left",
                ],
              },
              steps: [
                {
                  working: "28 × 30 = 840; 946 − 840 = 106.",
                  reasoning: "Thirty complete groups account for 840 learners.",
                  marks: "M1",
                },
                {
                  working:
                    "28 × 3 = 84; 106 − 84 = 22, so quotient 33 remainder 22.",
                  reasoning:
                    "Three more groups use 84 learners, leaving fewer than 28.",
                  marks: "M1",
                },
                {
                  working: "28 × 33 + 22 = 924 + 22 = 946.",
                  reasoning:
                    "The inverse check confirms the quotient and remainder; 22 is less than 28.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "33 complete groups and 22 learners remain; 28 × 33 + 22 = 946.",
              examinerNotes: [
                "A remainder of 22 is valid because it is less than the divisor 28.",
              ],
            },
          ],
        }),
        concept({
          slug: "estimating-quotients-by-rounding",
          title: "Estimating quotients by rounding",
          summary:
            "Round a dividend and divisor to convenient tens to estimate a division answer.",
          principles: [
            {
              kind: "convention",
              title: "Rounding to tens",
              statement:
                "Round each number to the nearest ten by inspecting its ones digit.",
            },
            {
              kind: "principle",
              title: "Estimated quotient",
              statement:
                "Divide the rounded dividend by the rounded divisor to find a nearby quotient estimate.",
            },
          ],
          lesson: {
            objectives: [
              "Round dividends and divisors to the nearest ten",
              "Estimate quotients using familiar division facts",
              "Use an estimate to check whether an exact quotient is reasonable",
            ],
            explanation: [
              "A quotient estimate is a quick nearby answer. Round the dividend and divisor to convenient tens, then divide the rounded numbers using known multiplication facts.",
              "Choose rounded numbers that make the division manageable. For example, a dividend near 390 and a divisor near 20 give a quotient near 20.",
              "The estimate need not be exact, especially when the rounded divisor does not divide evenly into the rounded dividend. Use it to judge the size of an exact answer, not as a replacement when an exact answer is requested.",
            ],
            keyFacts: [
              {
                title: "Nearest ten",
                statement:
                  "A ones digit from 0 to 4 rounds down; 5 to 9 rounds up.",
              },
              {
                title: "Quotient estimate",
                statement:
                  "Estimate quotient ≈ rounded dividend ÷ rounded divisor.",
              },
            ],
            workedExample: {
              problem: "Estimate 388 ÷ 19 by rounding to the nearest ten.",
              steps: [
                "388 rounds to 390 and 19 rounds to 20.",
                "390 ÷ 20 is close to 400 ÷ 20.",
                "400 ÷ 20 = 20, so the quotient is about 20.",
              ],
              answer: "About 20",
            },
            commonMistakes: [
              "Rounding only the dividend and leaving the divisor unchanged",
              "Dividing in the reverse order",
              "Reporting an estimate as an exact quotient",
            ],
            realLifeLink:
              "A teacher can quickly estimate how many learners are in each group before dividing the exact class total.",
          },
          questions: [
            {
              key: "g5xa-estdiv-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Estimate 388 ÷ 19 by rounding both numbers to the nearest ten.",
              answer: { type: "numeric", value: 20 },
              steps: [
                {
                  working: "388 rounds to 390 and 19 rounds to 20.",
                  reasoning:
                    "Round the dividend and divisor separately to the nearest ten.",
                  marks: "M1",
                },
                {
                  working: "390 ÷ 20 is about 20.",
                  reasoning:
                    "The quotient is close to 20 because 20 × 20 = 400, near 390.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 20",
              examinerNotes: [
                "390 ÷ 20 is 19.5, which is approximately 20 whole groups.",
              ],
            },
            {
              key: "g5xa-estdiv-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Estimate 641 ÷ 31 by rounding both numbers to the nearest ten. Give a whole-number estimate.",
              answer: { type: "numeric", value: 21 },
              steps: [
                {
                  working: "641 rounds to 640 and 31 rounds to 30.",
                  reasoning: "The ones digits determine the nearest tens.",
                  marks: "M1",
                },
                {
                  working: "640 ÷ 30 is about 21.",
                  reasoning:
                    "30 × 21 = 630, close to the rounded dividend of 640.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 21",
              examinerNotes: [
                "The estimate is approximate; do not present it as an exact quotient.",
              ],
            },
            {
              key: "g5xa-estdiv-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A learner estimates 457 ÷ 22 by rounding both numbers to the nearest ten. What whole-number quotient estimate should the learner give?",
              answer: { type: "numeric", value: 23 },
              steps: [
                {
                  working: "457 rounds to 460; 22 rounds to 20.",
                  reasoning: "Round each number to the nearest ten.",
                  marks: "M1",
                },
                {
                  working: "460 ÷ 20 = 23.",
                  reasoning:
                    "The rounded numbers give a convenient quotient estimate.",
                  marks: "A1",
                },
              ],
              finalAnswer: "About 23",
              examinerNotes: [
                "22 rounds to 20, not 30, because its ones digit is 2.",
              ],
            },
            {
              key: "g5xa-estdiv-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Estimate 792 ÷ 39 to the nearest ten, then calculate the exact quotient and remainder. Use the estimate to check the result.",
              answer: {
                type: "text",
                accepted: [
                  "about 20; 20 remainder 12",
                  "estimate 20; exact 20 r 12",
                  "20 R 12",
                ],
              },
              steps: [
                {
                  working: "792 rounds to 790 and 39 rounds to 40.",
                  reasoning: "Round both numbers to the nearest ten.",
                  marks: "M1",
                },
                {
                  working: "790 ÷ 40 is about 20.",
                  reasoning:
                    "40 × 20 = 800, close to 790, so 20 is a sensible quotient estimate.",
                  marks: "M1",
                },
                {
                  working: "39 × 20 = 780; 792 − 780 = 12.",
                  reasoning:
                    "The exact division is 20 remainder 12, and the remainder is less than the divisor 39.",
                  marks: "A1",
                },
              ],
              finalAnswer: "Estimate: about 20; exact result: 20 remainder 12.",
              examinerNotes: [
                "Do not call 20 exact; multiplying 39 by 20 leaves 12 of the 792 undivided.",
              ],
            },
          ],
        }),
      ],
      fractions: [
        concept({
          slug: "fractions-addition-subtraction-one-renaming",
          title: "Adding and subtracting fractions with one renaming",
          summary:
            "Add or subtract fractions with the same denominator, regrouping or simplifying when needed.",
          principles: [
            {
              kind: "principle",
              title: "Like denominators",
              statement:
                "For fractions with the same denominator, add or subtract the numerators and keep the denominator.",
            },
            {
              kind: "property",
              title: "Equivalent fractions",
              statement:
                "Multiplying or dividing the numerator and denominator by the same non-zero number keeps a fraction's value.",
            },
          ],
          lesson: {
            objectives: [
              "Add fractions with the same denominator when the numerator total reaches or passes one whole",
              "Subtract fractions with the same denominator",
              "Simplify an answer by renaming it as an equivalent fraction",
            ],
            explanation: [
              "Fractions with the same denominator describe parts of the same size. Add or subtract the numerators and keep the denominator because the size of each part has not changed.",
              "When an addition makes a numerator as large as or larger than the denominator, the result is one or more whole units. Keep the result as an improper fraction or rename it as a whole number or mixed number if the question asks.",
              "After calculating, simplify when numerator and denominator have a common factor. For subtraction from one whole, rename 1 as a fraction with the same denominator before subtracting.",
            ],
            keyFacts: [
              {
                title: "Add like fractions",
                statement: "$\\frac{a}{n} + \\frac{b}{n} = \\frac{a+b}{n}$",
              },
              {
                title: "Subtract like fractions",
                statement: "$\\frac{a}{n} - \\frac{b}{n} = \\frac{a-b}{n}$",
              },
              { title: "One whole", statement: "$1 = \\frac{n}{n}$" },
            ],
            workedExample: {
              problem: "Work out 1 − 5/8.",
              steps: [
                "Rename 1 as 8/8.",
                "Subtract the numerators: 8/8 − 5/8 = 3/8.",
                "The result is already in simplest form.",
              ],
              answer: "3/8",
            },
            commonMistakes: [
              "Adding or subtracting the denominators",
              "Changing the denominator when the fractions already have the same denominator",
              "Forgetting to rename one whole as an equivalent fraction before subtraction",
            ],
            realLifeLink:
              "A learner measuring portions of a recipe can add or remove equal-sized parts and describe how much remains.",
          },
          questions: [
            {
              key: "g5xa-fracren-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Work out 3/8 + 2/8.",
              answer: { type: "text", accepted: ["5/8", "five eighths"] },
              steps: [
                {
                  working: "$\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$.",
                  reasoning:
                    "The denominators match, so add the numerators and keep the denominator.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$\\frac{5}{8}$",
              examinerNotes: [
                "Adding denominators would incorrectly give 5/16.",
              ],
            },
            {
              key: "g5xa-fracren-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Work out 7/10 + 6/10. Give your answer as an improper fraction.",
              answer: { type: "text", accepted: ["13/10", "thirteen tenths"] },
              steps: [
                {
                  working: "$\\frac{7}{10} + \\frac{6}{10} = \\frac{13}{10}$.",
                  reasoning:
                    "For like fractions, add the numerators while the denominator stays 10.",
                  marks: "M1",
                },
                {
                  working:
                    "$\\frac{13}{10}$ is greater than one whole and is already in simplest form.",
                  reasoning:
                    "Thirteen tenths represents the sum; the prompt asks for an improper fraction.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$\\frac{13}{10}$",
              examinerNotes: ["Do not change the denominator to 20."],
            },
            {
              key: "g5xa-fracren-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Work out 11/12 − 5/12 and give the answer in its simplest form.",
              answer: { type: "text", accepted: ["1/2", "one half"] },
              steps: [
                {
                  working: "$\\frac{11}{12} - \\frac{5}{12} = \\frac{6}{12}$.",
                  reasoning:
                    "Subtract the numerators and keep the common denominator.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{6}{12} = \\frac{1}{2}$.",
                  reasoning:
                    "Divide numerator and denominator by their common factor 6 to simplify.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$\\frac{1}{2}$",
              examinerNotes: ["6/12 is equivalent but not in simplest form."],
            },
            {
              key: "g5xa-fracren-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A jug is full. Kamau pours out 5/8 of the juice. What fraction remains? Show the one renaming needed before subtracting.",
              answer: { type: "text", accepted: ["3/8", "three eighths"] },
              steps: [
                {
                  working: "$1 = \\frac{8}{8}$.",
                  reasoning:
                    "Rename the whole jug in eighths so it has the same denominator as the amount poured out.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$.",
                  reasoning:
                    "Subtract the numerators because both fractions count eighths.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{3}{8}$ is already in simplest form.",
                  reasoning:
                    "Three and eight have no common factor greater than one.",
                  marks: "A1",
                },
              ],
              finalAnswer: "$\\frac{3}{8}$ of the juice remains.",
              examinerNotes: [
                "Subtracting 5 from 1 without renaming the whole does not preserve fraction meaning.",
              ],
            },
          ],
        }),
      ],
      decimals: [
        concept({
          slug: "decimal-place-value-and-ordering-thousandths",
          title: "Decimal place value and ordering to thousandths",
          summary:
            "Identify tenths, hundredths and thousandths and order decimals with up to three decimal places.",
          principles: [
            {
              kind: "definition",
              title: "Decimal place value",
              statement:
                "The first, second and third digits after the decimal point represent tenths, hundredths and thousandths.",
            },
            {
              kind: "principle",
              title: "Comparing decimals",
              statement:
                "Align decimal points, use trailing zeroes if useful, and compare place values from left to right.",
            },
          ],
          lesson: {
            objectives: [
              "Identify the value of digits up to thousandths",
              "Write decimals using place-value parts",
              "Order decimals with up to three decimal places",
            ],
            explanation: [
              "The decimal point separates whole-number places from fractional places. Moving right from the point, the places are tenths, hundredths and thousandths.",
              "A decimal can be expanded using place values. For example, 4.207 has 4 ones, 2 tenths, 0 hundredths and 7 thousandths; the zero holds the hundredths place.",
              "To order decimals, align the decimal points and compare digits from left to right. Add zeroes at the end when needed: 0.6 = 0.600, so it can be compared fairly with decimals to thousandths.",
            ],
            keyFacts: [
              {
                title: "Decimal places",
                statement:
                  "$0.1 = \\frac{1}{10}$; $0.01 = \\frac{1}{100}$; $0.001 = \\frac{1}{1000}$",
              },
              {
                title: "Trailing zero",
                statement:
                  "Adding a zero at the end of a decimal does not change its value.",
              },
            ],
            workedExample: {
              problem: "Arrange 0.608, 0.68 and 0.086 in ascending order.",
              steps: [
                "Write 0.68 as 0.680 so each number has three decimal places.",
                "Compare the tenths: 0.086 has 0 tenths, while 0.608 and 0.680 have 6 tenths.",
                "Compare hundredths in the last pair: 0.608 < 0.680.",
              ],
              answer: "0.086, 0.608, 0.68",
            },
            commonMistakes: [
              "Treating the digits after the decimal point as a whole number",
              "Ignoring a zero placeholder",
              "Assuming a longer decimal is always greater",
            ],
            realLifeLink:
              "Learners can compare decimal measurements of lengths or quantities, such as 1.205 m and 1.25 m, by aligning place values.",
          },
          questions: [
            {
              key: "g5xa-decplace-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "In 3.472, what is the value of the digit 7?",
              answer: {
                type: "mcq",
                options: [
                  "7 ones",
                  "7 tenths",
                  "7 hundredths",
                  "7 thousandths",
                ],
                correctIndex: 2,
              },
              steps: [
                {
                  working: "The 7 is the second digit after the decimal point.",
                  reasoning: "The second decimal place is hundredths.",
                  marks: "A1",
                },
              ],
              finalAnswer: "7 hundredths, or 0.07",
              examinerNotes: [
                "The first digit after the point is tenths; the second is hundredths.",
              ],
            },
            {
              key: "g5xa-decplace-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Write the decimal with 4 ones, 2 tenths, 0 hundredths and 7 thousandths.",
              answer: { type: "numeric", value: 4.207 },
              steps: [
                {
                  working:
                    "Place the digits in order: ones 4, tenths 2, hundredths 0, thousandths 7.",
                  reasoning:
                    "The zero is required to hold the hundredths place.",
                  marks: "M1",
                },
                {
                  working: "The decimal is 4.207.",
                  reasoning:
                    "The digits after the point represent tenths, hundredths and thousandths in order.",
                  marks: "A1",
                },
              ],
              finalAnswer: "4.207",
              examinerNotes: [
                "4.27 would put 7 in the hundredths place, not the thousandths place.",
              ],
            },
            {
              key: "g5xa-decplace-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Arrange 2.305, 2.35 and 2.053 in ascending order.",
              answer: {
                type: "text",
                accepted: [
                  "2.053, 2.305, 2.35",
                  "2.053 < 2.305 < 2.350",
                  "2.053; 2.305; 2.350",
                ],
              },
              steps: [
                {
                  working: "Write 2.35 as 2.350.",
                  reasoning:
                    "A trailing zero makes the number of decimal places equal without changing the value.",
                  marks: "M1",
                },
                {
                  working: "$2.053 < 2.305 < 2.350$.",
                  reasoning:
                    "Compare tenths first, then hundredths and thousandths when earlier places match.",
                  marks: "A1",
                },
              ],
              finalAnswer: "2.053, 2.305, 2.35",
              examinerNotes: [
                "2.053 is smallest because its tenths digit is 0; compare place by place rather than by decimal length.",
              ],
            },
            {
              key: "g5xa-decplace-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Three lengths are 5.206 m, 5.026 m and 5.062 m. Order them from shortest to longest and state the difference between the longest and shortest.",
              answer: {
                type: "text",
                accepted: [
                  "5.026 m, 5.062 m, 5.206 m; 0.180 m",
                  "5.026, 5.062, 5.206; difference 0.18 m",
                  "5.026 < 5.062 < 5.206; 0.18",
                ],
              },
              steps: [
                {
                  working: "Compare the decimals: 5.026 < 5.062 < 5.206.",
                  reasoning:
                    "All whole-number parts are 5; compare the decimal places from tenths onward.",
                  marks: "M1",
                },
                {
                  working: "5.206 − 5.026 = 0.180.",
                  reasoning:
                    "Subtract the shortest length from the longest, aligning decimal points.",
                  marks: "M1",
                },
                {
                  working: "The difference is 0.180 m, equal to 0.18 m.",
                  reasoning:
                    "A trailing zero does not change the decimal value; retain metres as the unit.",
                  marks: "A1",
                },
              ],
              finalAnswer:
                "Shortest to longest: 5.026 m, 5.062 m, 5.206 m; difference: 0.18 m.",
              examinerNotes: [
                "Do not subtract the middle length; the difference requested is longest minus shortest.",
              ],
            },
          ],
        }),
        concept({
          slug: "adding-and-subtracting-decimals-to-thousandths",
          title: "Adding and subtracting decimals to thousandths",
          summary:
            "Add and subtract decimals with up to three decimal places by aligning decimal points.",
          principles: [
            {
              kind: "convention",
              title: "Align decimal points",
              statement:
                "Place decimal points in one column so tenths, hundredths and thousandths are calculated with like place values.",
            },
            {
              kind: "property",
              title: "Zero placeholder",
              statement:
                "A zero may be added at the end of a decimal to show a missing place without changing its value.",
            },
          ],
          lesson: {
            objectives: [
              "Add decimals with up to three decimal places",
              "Subtract decimals with up to three decimal places",
              "Use zero placeholders and check decimal answers",
            ],
            explanation: [
              "Decimals can be added or subtracted accurately when equal place values are lined up. Write the decimal points directly beneath one another before calculating.",
              "Add zeroes at the end when a number has fewer decimal places. For example, 1.4 can be written as 1.400, which makes the thousandths and hundredths places clear.",
              "Calculate each column as with whole numbers, regrouping when necessary, and place the decimal point in the answer directly below the other decimal points. Check that the result has a sensible size.",
            ],
            keyFacts: [
              {
                title: "Alignment",
                statement: "Align decimal points before adding or subtracting.",
              },
              {
                title: "Equivalent form",
                statement:
                  "$1.4 = 1.400$; trailing zeroes do not change value.",
              },
            ],
            workedExample: {
              problem: "Calculate 2.375 + 0.648.",
              steps: [
                "Align the decimal points: 2.375 + 0.648.",
                "Add thousandths and hundredths with regrouping.",
                "2.375 + 0.648 = 3.023.",
              ],
              answer: "3.023",
            },
            commonMistakes: [
              "Aligning the final digits rather than the decimal points",
              "Leaving out a zero placeholder",
              "Placing the decimal point in the wrong column after regrouping",
            ],
            realLifeLink:
              "Accurate decimal addition and subtraction helps compare measured quantities and work out differences in Kenyan shilling amounts.",
          },
          questions: [
            {
              key: "g5xa-decops-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Calculate 2.35 + 1.4.",
              answer: { type: "numeric", value: 3.75 },
              steps: [
                {
                  working: "Write 1.4 as 1.40 and align the decimal points.",
                  reasoning:
                    "A trailing zero does not change the value and places hundredths correctly.",
                  marks: "M1",
                },
                {
                  working: "2.35 + 1.40 = 3.75.",
                  reasoning:
                    "Add tenths and hundredths in their matching place-value columns.",
                  marks: "A1",
                },
              ],
              finalAnswer: "3.75",
              examinerNotes: [
                "2.35 + 1.4 is not 2.49; align decimal points before adding.",
              ],
            },
            {
              key: "g5xa-decops-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A container holds 7.206 L of water. A learner pours out 3.14 L. How much remains?",
              answer: { type: "numeric", value: 4.066, unit: "L" },
              steps: [
                {
                  working: "Write 3.14 as 3.140 and align decimal points.",
                  reasoning:
                    "The zero placeholder allows subtraction in thousandths, hundredths and tenths.",
                  marks: "M1",
                },
                {
                  working: "7.206 − 3.140 = 4.066 L.",
                  reasoning:
                    "Subtract corresponding place values to find the remaining water.",
                  marks: "A1",
                },
              ],
              finalAnswer: "4.066 L",
              examinerNotes: [
                "Subtracting unaligned decimal digits can confuse hundredths and tenths.",
              ],
            },
            {
              key: "g5xa-decops-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A runner completes two sections of a route measuring 2.375 km and 0.648 km. What is the total distance?",
              answer: { type: "numeric", value: 3.023, unit: "km" },
              steps: [
                {
                  working: "Align decimal points: 2.375 + 0.648.",
                  reasoning:
                    "Like decimal place values must be added in the same column.",
                  marks: "M1",
                },
                {
                  working: "2.375 + 0.648 = 3.023 km.",
                  reasoning:
                    "Regroup through the thousandths and hundredths columns to find the total.",
                  marks: "A1",
                },
              ],
              finalAnswer: "3.023 km",
              examinerNotes: [
                "The total is just over 3 km, which is a useful reasonableness check.",
              ],
            },
            {
              key: "g5xa-decops-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A water tank has 8.000 L. A family uses 2.786 L in the morning and 1.425 L later. How much water remains?",
              answer: { type: "numeric", value: 3.789, unit: "L" },
              steps: [
                {
                  working: "2.786 + 1.425 = 4.211 L used.",
                  reasoning:
                    "Add the two amounts used, with decimal points aligned.",
                  marks: "M1",
                },
                {
                  working: "8.000 − 4.211.",
                  reasoning:
                    "Subtract total use from the original amount in the tank.",
                  marks: "M1",
                },
                {
                  working: "8.000 − 4.211 = 3.789 L.",
                  reasoning:
                    "The difference is the amount remaining after both uses.",
                  marks: "A1",
                },
              ],
              finalAnswer: "3.789 L",
              examinerNotes: [
                "Subtract total use from the starting quantity; do not subtract only one of the amounts.",
              ],
            },
          ],
        }),
      ],
    },
  },
};
