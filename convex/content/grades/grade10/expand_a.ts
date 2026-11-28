import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KICD Grade 10 Core Mathematics, expansion strand: Algebra II.
 * Covers arithmetic and geometric progressions, coordinate geometry
 * (distance, midpoint, gradient, equations of straight lines) and
 * introductory differentiation. None of these topics appear in the
 * existing grade 10 files. */

/* ------------------------------------------------------------------ */
/* Strand: Algebra II                                                   */
/* ------------------------------------------------------------------ */

export const maths10ExpandA: StrandSeed = {
  slug: "algebra-ii",
  title: "Algebra II",
  subStrands: [
    {
      slug: "sequences-and-series",
      title: "Sequences and Series",
      description:
        "Recognise arithmetic and geometric progressions and use their nth-term and sum formulas.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "arithmetic-progressions",
          title: "Arithmetic progressions",
          summary:
            "Identify arithmetic progressions, find their common difference, nth term and the sum of the first n terms.",
          lesson: {
            objectives: [
              "Identify an arithmetic progression and find its common difference",
              "Use the nth-term formula $u_n=a+(n-1)d$",
              "Calculate the sum $S_n=\\frac{n}{2}[2a+(n-1)d]$ and solve AP problems",
            ],
            explanation: [
              "An arithmetic progression (AP) is a sequence in which consecutive terms differ by a constant amount called the common difference $d=u_{n+1}-u_n$. If the first term is $a$, the terms are $a,\\ a+d,\\ a+2d,\\ \\ldots$.",
              "The nth term is $u_n=a+(n-1)d$, and the sum of the first $n$ terms is $S_n=\\frac{n}{2}\\left[2a+(n-1)d\\right]=\\frac{n}{2}(a+l)$, where $l$ is the last term. The arithmetic mean of two numbers is the middle term of the three-term AP they form.",
              "APs model situations that change by a fixed amount each period: monthly savings that grow by a set figure, rows of seats increasing by a fixed number, or regular payments.",
            ],
            keyFacts: [
              {
                title: "Common difference",
                statement: "$d=u_{n+1}-u_n$.",
              },
              {
                title: "nth term",
                statement: "$u_n=a+(n-1)d$.",
              },
              {
                title: "Sum of first n terms",
                statement: "$S_n=\\frac{n}{2}\\left[2a+(n-1)d\\right]$.",
              },
              {
                title: "Arithmetic mean",
                statement: "The mean of $p$ and $q$ is $\\frac{p+q}{2}$.",
              },
            ],
            workedExample: {
              problem:
                "Find the 15th term and the sum of the first 15 terms of $4, 9, 14, \\ldots$",
              steps: [
                "$d=9-4=5$ and $a=4$",
                "$u_{15}=4+14\\times5=74$",
                "$S_{15}=\\frac{15}{2}\\left[2(4)+14(5)\\right]=\\frac{15}{2}(78)=585$",
              ],
              answer: "$u_{15}=74$ and $S_{15}=585$",
            },
            commonMistakes: [
              "Using $n$ instead of $n-1$ in $u_n=a+(n-1)d$",
              "Confusing the sum $S_n$ with the nth term $u_n$",
              "Adding the common difference one extra time when counting terms",
            ],
            realLifeLink:
              "A chama member who saves KSh 500 more each month follows an arithmetic progression, so the formulas predict exactly how much will be saved after a given number of months.",
          },
          principles: [
            {
              kind: "formula",
              title: "nth term",
              statement: "$u_n=a+(n-1)d$.",
            },
            {
              kind: "formula",
              title: "Sum of first n terms",
              statement: "$S_n=\\frac{n}{2}\\left[2a+(n-1)d\\right]$.",
            },
            {
              kind: "definition",
              title: "Arithmetic progression",
              statement:
                "A sequence with constant common difference $d=u_{n+1}-u_n$.",
            },
            {
              kind: "property",
              title: "Arithmetic mean",
              statement: "The mean of $p$ and $q$ is $\\frac{p+q}{2}$.",
            },
          ],
          questions: [
            q1(
              "m10a-ap-01",
              "foundation",
              "Which of the following sequences is an arithmetic progression?",
              mcq(
                [
                  "$2, 5, 8, 11$",
                  "$2, 4, 8, 16$",
                  "$1, 2, 4, 7, 11$",
                  "$3, 6, 12, 24$",
                ],
                0,
              ),
              "$2, 5, 8, 11$",
              [
                "The differences are $3,3,3$, which are constant",
                "The other sequences have increasing or irregular differences",
              ],
            ),
            q1(
              "m10a-ap-02",
              "foundation",
              "Find the common difference of $7, 11, 15, 19$.",
              num(4),
              "4",
              ["$d=u_{n+1}-u_n=11-7=4$", "The difference is constant"],
            ),
            q1(
              "m10a-ap-03",
              "foundation",
              "The nth term of $5, 9, 13, 17, \\ldots$ is:",
              mcq(
                ["$u_n=4n+1$", "$u_n=4n-1$", "$u_n=5n+4$", "$u_n=n+4$"],
                0,
              ),
              "$u_n=4n+1$",
              [
                "$a=5$ and $d=4$, so $u_n=5+(n-1)4=4n+1$",
                "Check $n=1$ gives 5",
              ],
            ),
            q1(
              "m10a-ap-04",
              "foundation",
              "Find the 10th term of $2, 5, 8, 11, \\ldots$",
              num(29),
              "29",
              ["$a=2$, $d=3$, $u_{10}=2+9\\times3$", "$=29$"],
            ),
            q1(
              "m10a-ap-05",
              "foundation",
              "For the AP $3, 8, 13, \\ldots$, the first term $a$ and common difference $d$ are:",
              mcq(
                [
                  "$a=3$, $d=5$",
                  "$a=5$, $d=3$",
                  "$a=3$, $d=3$",
                  "$a=8$, $d=5$",
                ],
                0,
              ),
              "$a=3$, $d=5$",
              [
                "The first term is 3 and $8-3=5$",
                "So $d=5$",
              ],
            ),
            q1(
              "m10a-ap-06",
              "foundation",
              "Is $1, 4, 9, 16, \\ldots$ an arithmetic progression?",
              mcq(
                [
                  "Yes",
                  "No, the differences $3, 5, 7$ are not constant",
                  "Yes, because the terms increase",
                  "No, because it is a geometric progression",
                ],
                1,
              ),
              "No, the differences are not constant",
              [
                "Differences: $4-1=3$, $9-4=5$, $16-9=7$",
                "They are not equal, so it is not an AP",
              ],
            ),
            q1(
              "m10a-ap-07",
              "foundation",
              "The third term of an arithmetic progression is 11 and $d=3$. Find the first term.",
              num(5),
              "5",
              ["$u_3=a+2d$, so $11=a+6$", "$a=5$"],
            ),
            q1(
              "m10a-ap-08",
              "foundation",
              "Find the arithmetic mean of 6 and 14.",
              num(10),
              "10",
              ["Mean $=\\frac{6+14}{2}$", "$=10$"],
            ),
            q1(
              "m10a-ap-09",
              "foundation",
              "Which term of $2, 6, 10, \\ldots$ is 26?",
              num(7),
              "7",
              [
                "$u_n=2+(n-1)4=4n-2$",
                "$4n-2=26$ gives $n=7$",
              ],
            ),
            q1(
              "m10a-ap-10",
              "standard",
              "Find the 20th term of $7, 11, 15, \\ldots$",
              num(83),
              "83",
              ["$u_{20}=7+19\\times4$", "$=83$"],
            ),
            q1(
              "m10a-ap-11",
              "standard",
              "In an arithmetic progression, $u_5=22$ and $d=4$. Find the first term $a$.",
              num(6),
              "6",
              ["$22=a+4(5-1)=a+16$", "$a=6$"],
            ),
            q1(
              "m10a-ap-12",
              "standard",
              "Find the sum of the first 10 terms of $3, 7, 11, \\ldots$",
              num(210),
              "210",
              [
                "$S_{10}=\\frac{10}{2}\\left[2(3)+9(4)\\right]$",
                "$=5\\times42=210$",
              ],
            ),
            q1(
              "m10a-ap-13",
              "standard",
              "Find $n$ if the sum of the first $n$ terms of $1, 2, 3, \\ldots$ is 66.",
              num(11),
              "11",
              [
                "$S_n=\\frac{n}{2}\\left[2+(n-1)\\right]=\\frac{n(n+1)}{2}$",
                "$n(n+1)=132$, so $n=11$",
              ],
            ),
            q1(
              "m10a-ap-14",
              "standard",
              "Insert three arithmetic means between 4 and 20.",
              text(["8, 12, 16", "8,12,16", "8, 12 and 16"]),
              "8, 12, 16",
              [
                "Four equal gaps: $d=\\frac{20-4}{4}=4$",
                "The means are $4+4=8$, $12$, $16$",
              ],
            ),
            q1(
              "m10a-ap-15",
              "standard",
              "For the sequence with $u_n=3n-2$, find $u_8$.",
              num(22),
              "22",
              ["$u_8=3(8)-2$", "$=22$"],
            ),
            q1(
              "m10a-ap-16",
              "standard",
              "In an arithmetic progression, $u_2=9$ and $u_6=25$. Find the common difference $d$.",
              num(4),
              "4",
              ["$u_6-u_2=4d=25-9=16$", "$d=4$"],
            ),
            q1(
              "m10a-ap-17",
              "standard",
              "Amina saves KSh 1000 in January and increases her monthly saving by KSh 500 each month. How much does she save in December?",
              num(6500, "KSh"),
              "KSh 6500",
              [
                "December is the 12th month: $u_{12}=1000+11\\times500$",
                "$=6500$",
              ],
            ),
            q1(
              "m10a-ap-18",
              "standard",
              "A hall has 20 seats in the first row and 3 more seats in each row after that. How many seats are in the 15th row?",
              num(62, "seats"),
              "62 seats",
              ["$u_{15}=20+14\\times3$", "$=62$ seats"],
            ),
            q1(
              "m10a-ap-19",
              "standard",
              "The sum of the first 5 terms of an arithmetic progression with $a=5$ is 55. Find $d$.",
              num(3),
              "3",
              [
                "$55=\\frac{5}{2}\\left[10+4d\\right]$",
                "$22=10+4d$, so $d=3$",
              ],
            ),
            q1(
              "m10a-ap-20",
              "standard",
              "Write down the nth term of $100, 95, 90, \\ldots$",
              text(["u_n = 105 - 5n", "105 - 5n", "u_n=105-5n"]),
              "$u_n=105-5n$",
              [
                "$a=100$ and $d=-5$",
                "$u_n=100+(n-1)(-5)=105-5n$",
              ],
            ),
            bq({
              key: "m10a-ap-21",
              difficulty: "advanced",
              prompt:
                "For an arithmetic progression, the sum of the first $n$ terms is $S_n=3n^2+2n$. Find the first term $a$ and the common difference $d$.",
              answer: text(["a=5, d=6", "a = 5, d = 6", "5 and 6"]),
              finalAnswer: "$a=5$, $d=6$",
              steps: [
                [
                  "$a=S_1=3(1)^2+2(1)=5$.",
                  "The first term equals the sum of the first one term.",
                  "M1",
                ],
                [
                  "$u_2=S_2-S_1=(12+4)-5=11$.",
                  "The second term is the difference of consecutive sums.",
                  "M1",
                ],
                [
                  "$d=u_2-a=11-5=6$.",
                  "Common difference is the gap between consecutive terms.",
                  "A1",
                ],
              ],
              notes: ["Check: $u_n=6n-1$ gives $S_n=3n^2+2n$."],
            }),
            q1(
              "m10a-ap-22",
              "advanced",
              "Find the term number of 57 in the arithmetic progression with $u_n=5n-3$.",
              num(12),
              "12",
              ["$5n-3=57$ gives $5n=60$", "$n=12$"],
            ),
            q1(
              "m10a-ap-23",
              "advanced",
              "In an arithmetic progression, $u_3=14$ and $u_8=34$. Find the sum of the first 10 terms.",
              num(240),
              "240",
              [
                "$5d=34-14=20$, so $d=4$ and $a=14-2(4)=6$",
                "$S_{10}=\\frac{10}{2}\\left[2(6)+9(4)\\right]=5\\times48=240$",
              ],
            ),
            bq({
              key: "m10a-ap-24",
              difficulty: "advanced",
              prompt:
                "For the arithmetic progression $4, 9, 14, \\ldots$, find the smallest number of terms whose sum exceeds 200.",
              answer: num(9, "terms"),
              finalAnswer: "9 terms",
              steps: [
                [
                  "$S_n=\\frac{n}{2}\\left[2(4)+(n-1)5\\right]=\\frac{n(5n+3)}{2}$.",
                  "Substitute $a=4$ and $d=5$ into the sum formula.",
                  "M1",
                ],
                [
                  "$n=8$: $S_8=\\frac{8\\times43}{2}=172<200$; $n=9$: $S_9=\\frac{9\\times48}{2}=216>200$.",
                  "Test consecutive values of $n$.",
                  "M1",
                ],
                [
                  "The smallest such number of terms is 9.",
                  "First $n$ exceeding the bound.",
                  "A1",
                ],
              ],
              notes: ["Solving $n(5n+3)/2>200$ gives $n>8.7$."],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "geometric-progressions",
          title: "Geometric progressions",
          summary:
            "Identify geometric progressions, find their common ratio, nth term and sums including the sum to infinity.",
          lesson: {
            objectives: [
              "Identify a geometric progression and find its common ratio",
              "Use $u_n=ar^{n-1}$ to find terms",
              "Calculate $S_n$ and the sum to infinity $S_\\infty=\\frac{a}{1-r}$ when $|r|<1$",
            ],
            explanation: [
              "A geometric progression (GP) is a sequence in which consecutive terms have a constant ratio $r=\\frac{u_{n+1}}{u_n}$. If the first term is $a$, the terms are $a,\\ ar,\\ ar^2,\\ \\ldots$.",
              "The nth term is $u_n=ar^{n-1}$. The sum of the first $n$ terms is $S_n=\\frac{a(r^n-1)}{r-1}$ for $r\\ne1$. When $|r|<1$ the terms approach zero and the sum to infinity is $S_\\infty=\\frac{a}{1-r}$.",
              "GPs model repeated multiplication or division by a fixed factor: population growth, depreciation of a machine, compound interest and radioactive decay all follow geometric patterns.",
            ],
            keyFacts: [
              {
                title: "Common ratio",
                statement: "$r=\\frac{u_{n+1}}{u_n}$.",
              },
              {
                title: "nth term",
                statement: "$u_n=ar^{n-1}$.",
              },
              {
                title: "Sum of first n terms",
                statement: "$S_n=\\frac{a(r^n-1)}{r-1}$, $r\\ne1$.",
              },
              {
                title: "Sum to infinity",
                statement: "$S_\\infty=\\frac{a}{1-r}$ when $|r|<1$.",
              },
            ],
            workedExample: {
              problem:
                "Find the sum of the first 6 terms of $5, 10, 20, 40, \\ldots$",
              steps: [
                "$a=5$ and $r=\\frac{10}{5}=2$",
                "$S_6=\\frac{5(2^6-1)}{2-1}=5\\times63$",
                "$S_6=315$",
              ],
              answer: "$S_6=315$",
            },
            commonMistakes: [
              "Confusing the common ratio $r$ with the common difference $d$ of an AP",
              "Using the sum formula when $r=1$",
              "Claiming an infinite sum exists when $|r|\\ge1$",
            ],
            realLifeLink:
              "A phone that loses 20% of its value each year depreciates geometrically, and a savings account earning compound interest grows geometrically.",
          },
          principles: [
            {
              kind: "definition",
              title: "Geometric progression",
              statement: "A sequence with constant ratio $r=u_{n+1}/u_n$.",
            },
            {
              kind: "formula",
              title: "nth term",
              statement: "$u_n=ar^{n-1}$.",
            },
            {
              kind: "formula",
              title: "Sum of n terms",
              statement: "$S_n=\\frac{a(r^n-1)}{r-1}$ for $r\\ne1$.",
            },
            {
              kind: "formula",
              title: "Sum to infinity",
              statement: "$S_\\infty=\\frac{a}{1-r}$ for $|r|<1$.",
            },
          ],
          questions: [
            q1(
              "m10a-gp-01",
              "foundation",
              "Which of the following sequences is a geometric progression?",
              mcq(
                [
                  "$3, 6, 12, 24$",
                  "$2, 4, 6, 8$",
                  "$1, 3, 5, 7$",
                  "$5, 10, 15, 20$",
                ],
                0,
              ),
              "$3, 6, 12, 24$",
              [
                "Each term is multiplied by 2",
                "The other sequences have constant differences, not ratios",
              ],
            ),
            q1(
              "m10a-gp-02",
              "foundation",
              "Find the common ratio of $80, 40, 20, 10$.",
              num(0.5),
              "0.5",
              ["$r=\\frac{40}{80}=\\frac12$", "Each term is halved"],
            ),
            q1(
              "m10a-gp-03",
              "foundation",
              "The nth term of $5, 10, 20, 40, \\ldots$ is:",
              mcq(
                [
                  "$u_n=5\\times2^{n-1}$",
                  "$u_n=5n+5$",
                  "$u_n=2^{n}+3$",
                  "$u_n=5\\times(n-1)$",
                ],
                0,
              ),
              "$u_n=5\\times2^{n-1}$",
              [
                "$a=5$ and $r=2$, so $u_n=5\\cdot2^{n-1}$",
                "Check $n=1$ gives 5",
              ],
            ),
            q1(
              "m10a-gp-04",
              "foundation",
              "Find the 5th term of $3, 6, 12, \\ldots$",
              num(48),
              "48",
              ["$u_5=3\\times2^{5-1}=3\\times16$", "$=48$"],
            ),
            q1(
              "m10a-gp-05",
              "foundation",
              "The sequence $1, 3, 9, 27, \\ldots$ is:",
              mcq(
                [
                  "A geometric progression with $r=3$",
                  "An arithmetic progression with $d=3$",
                  "A geometric progression with $r=9$",
                  "Neither an AP nor a GP",
                ],
                0,
              ),
              "A geometric progression with $r=3$",
              [
                "$\\frac{3}{1}=\\frac{9}{3}=\\frac{27}{9}=3$",
                "Constant ratio 3, so it is a GP",
              ],
            ),
            q1(
              "m10a-gp-06",
              "foundation",
              "A geometric progression has $u_1=4$ and $r=3$. Find $u_3$.",
              num(36),
              "36",
              ["$u_3=4\\times3^2$", "$=36$"],
            ),
            q1(
              "m10a-gp-07",
              "foundation",
              "In a geometric progression, $u_2=12$ and $r=2$. Find $u_5$.",
              num(96),
              "96",
              ["$u_5=u_2\\,r^3=12\\times8$", "$=96$"],
            ),
            q1(
              "m10a-gp-08",
              "foundation",
              "The common ratio of $5, -10, 20, -40$ is:",
              num(-2),
              "-2",
              ["$r=\\frac{-10}{5}=-2$", "The sign alternates"],
            ),
            q1(
              "m10a-gp-09",
              "foundation",
              "A geometric progression has first term 7 and common ratio 2. Find the 4th term.",
              num(56),
              "56",
              ["$u_4=7\\times2^3$", "$=56$"],
            ),
            q1(
              "m10a-gp-10",
              "standard",
              "Find the sum of the first 5 terms of $2, 6, 18, 54, 162$.",
              num(242),
              "242",
              [
                "$a=2$, $r=3$: $S_5=\\frac{2(3^5-1)}{3-1}$",
                "$=3^5-1=242$",
              ],
            ),
            q1(
              "m10a-gp-11",
              "standard",
              "In a geometric progression, $u_4=40$ and $r=2$. Find the first term $a$.",
              num(5),
              "5",
              ["$40=a\\times2^3=8a$", "$a=5$"],
            ),
            q1(
              "m10a-gp-12",
              "standard",
              "In a geometric progression, $u_2=9$ and $u_5=243$. Find the common ratio $r$.",
              num(3),
              "3",
              [
                "$\\frac{u_5}{u_2}=r^3=\\frac{243}{9}=27$",
                "$r=3$",
              ],
            ),
            q1(
              "m10a-gp-13",
              "standard",
              "Insert two geometric means between 3 and 24.",
              text(["6, 12", "6,12", "6 and 12"]),
              "6, 12",
              [
                "$r^3=\\frac{24}{3}=8$, so $r=2$",
                "The means are $3\\times2=6$ and $12$",
              ],
            ),
            q1(
              "m10a-gp-14",
              "standard",
              "A town has 500 people and its population doubles every year. Find the population after 4 years.",
              num(8000, "people"),
              "8000 people",
              [
                "After 4 years the population is $500\\times2^4$",
                "$=8000$",
              ],
            ),
            q1(
              "m10a-gp-15",
              "standard",
              "A bacteria culture starts with 200 bacteria and the number triples at each stage. Find the number of bacteria at stage 4.",
              num(5400, "bacteria"),
              "5400 bacteria",
              [
                "Stage 1 is 200, so stage 4 is $200\\times3^3$",
                "$=5400$",
              ],
            ),
            q1(
              "m10a-gp-16",
              "standard",
              "Find the sum of the first 6 terms of the geometric progression with $a=5$ and $r=2$.",
              num(315),
              "315",
              [
                "$S_6=\\frac{5(2^6-1)}{2-1}=5\\times63$",
                "$=315$",
              ],
            ),
            q1(
              "m10a-gp-17",
              "standard",
              "Which term of $2, 6, 18, \\ldots$ is 486?",
              num(6),
              "6",
              [
                "$2\\times3^{n-1}=486$ gives $3^{n-1}=243=3^5$",
                "$n-1=5$, so $n=6$",
              ],
            ),
            q1(
              "m10a-gp-19",
              "standard",
              "A ball is dropped and rebounds to $\\frac34$ of its previous height each bounce. The first rebound reaches 6 m. Find the height of the fourth rebound, to 2 decimal places.",
              num(2.53, "m", 0.01),
              "2.53 m",
              [
                "Rebound heights form a GP with $a=6$, $r=\\frac34$",
                "$u_4=6\\times\\left(\\frac34\\right)^3=\\frac{162}{64}\\approx2.53$ m",
              ],
            ),
            q1(
              "m10a-gp-20",
              "standard",
              "An investment of KSh 1000 grows by 10% each year. Find its value after 3 years.",
              num(1331, "KSh"),
              "KSh 1331",
              [
                "Growth factor $1.1$: value $=1000\\times1.1^3$",
                "$=1331$",
              ],
            ),
            q1(
              "m10a-gp-21",
              "advanced",
              "A geometric progression has $a=18$ and $r=\\frac13$. Find the sum to infinity.",
              num(27),
              "27",
              [
                "$|r|=\\frac13<1$, so $S_\\infty$ exists",
                "$S_\\infty=\\frac{18}{1-\\frac13}=\\frac{18}{\\frac23}=27$",
              ],
            ),
            q1(
              "m10a-gp-22",
              "advanced",
              "The sum to infinity of a geometric progression is 40 and its first term is 10. Find the common ratio.",
              num(0.75),
              "0.75",
              [
                "$\\frac{10}{1-r}=40$ gives $1-r=\\frac14$",
                "$r=\\frac34=0.75$",
              ],
            ),
            q1(
              "m10a-gp-23",
              "advanced",
              "Find the number of terms $n$ for which the sum of the first $n$ terms of $3, 6, 12, \\ldots$ equals 381.",
              num(7),
              "7",
              [
                "$S_n=\\frac{3(2^n-1)}{2-1}=3(2^n-1)=381$",
                "$2^n=128$, so $n=7$",
              ],
            ),
            q1(
              "m10a-gp-24",
              "advanced",
              "A geometric progression has $u_1=12$ and $u_3=3$, with a positive common ratio. Find the sum to infinity.",
              num(24),
              "24",
              [
                "$r^2=\\frac{u_3}{u_1}=\\frac{3}{12}=\\frac14$, so $r=\\frac12$",
                "$S_\\infty=\\frac{12}{1-\\frac12}=24$",
              ],
            ),
            bq({
              key: "m10a-gp-25",
              difficulty: "advanced",
              prompt:
                "An increasing geometric progression has first term 2 and the sum of its first 3 terms is 26. Find the common ratio.",
              answer: num(3),
              finalAnswer: "$r=3$",
              steps: [
                [
                  "$S_3=\\frac{2(r^3-1)}{r-1}=2(1+r+r^2)=26$.",
                  "Sum of the first three terms $2+2r+2r^2$.",
                  "M1",
                ],
                [
                  "$r^2+r-12=0$, giving $r=3$ or $r=-4$.",
                  "Factorise the quadratic.",
                  "M1",
                ],
                [
                  "$r=3$ since the progression is increasing.",
                  "A negative ratio would make terms alternate in sign.",
                  "A1",
                ],
              ],
              notes: ["Check: $2+6+18=26$."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "coordinate-geometry",
      title: "Coordinate Geometry",
      description:
        "Use distance, midpoint and gradient formulas and find equations of straight lines on the Cartesian plane.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "distance-midpoint-and-gradient",
          title: "Distance, midpoint and gradient",
          summary:
            "Calculate the distance between two points, find midpoints and compute gradients of straight lines.",
          lesson: {
            objectives: [
              "Find the distance between two points using Pythagoras",
              "Find the midpoint of a line segment",
              "Calculate the gradient of a line and use parallel and perpendicular gradient rules",
            ],
            explanation: [
              "The distance between $A(x_1,y_1)$ and $B(x_2,y_2)$ comes from Pythagoras applied to the right-angled triangle formed by the horizontal and vertical changes: $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.",
              "The midpoint is the average of the coordinates: $\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$. The gradient (slope) of the line through two points is $m=\\frac{y_2-y_1}{x_2-x_1}$ — the change in $y$ divided by the change in $x$.",
              "Parallel lines have equal gradients; perpendicular lines have gradients whose product is $-1$, so $m_\\perp=-\\frac{1}{m}$. A horizontal line has gradient 0 and a vertical line has undefined gradient.",
            ],
            keyFacts: [
              {
                title: "Distance",
                statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.",
              },
              {
                title: "Midpoint",
                statement:
                  "$\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$.",
              },
              {
                title: "Gradient",
                statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$.",
              },
              {
                title: "Parallel and perpendicular",
                statement:
                  "Parallel: equal $m$; perpendicular: $m_1m_2=-1$.",
              },
            ],
            workedExample: {
              problem:
                "Find the distance, midpoint and gradient of the line joining $A(1,2)$ and $B(4,6)$.",
              steps: [
                "$d=\\sqrt{(4-1)^2+(6-2)^2}=\\sqrt{9+16}=5$",
                "Midpoint $=\\left(\\frac{1+4}{2},\\frac{2+6}{2}\\right)=(2.5,4)$",
                "$m=\\frac{6-2}{4-1}=\\frac43$",
              ],
              answer: "$d=5$, midpoint $(2.5,4)$, $m=\\frac43$",
            },
            commonMistakes: [
              "Subtracting coordinates in the wrong order for the gradient",
              "Forgetting to take the square root in the distance formula",
              "Dividing by zero when the two points have the same $x$-coordinate",
            ],
            realLifeLink:
              "Surveyors use distance and gradient formulas to map boundaries and check whether two roads meet at right angles.",
          },
          principles: [
            {
              kind: "formula",
              title: "Distance",
              statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.",
            },
            {
              kind: "formula",
              title: "Midpoint",
              statement:
                "$\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$.",
            },
            {
              kind: "formula",
              title: "Gradient",
              statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$.",
            },
            {
              kind: "property",
              title: "Parallel and perpendicular",
              statement:
                "Parallel lines have equal gradients; perpendicular gradients multiply to $-1$.",
            },
          ],
          questions: [
            q1(
              "m10a-dmg-01",
              "foundation",
              "Find the midpoint of the segment joining $(2, 4)$ and $(6, 8)$.",
              text(["(4, 6)", "4, 6", "(4,6)"]),
              "$(4, 6)$",
              [
                "$\\left(\\frac{2+6}{2},\\frac{4+8}{2}\\right)$",
                "$=(4,6)$",
              ],
            ),
            q1(
              "m10a-dmg-02",
              "foundation",
              "Find the midpoint of the segment joining $(-3, 5)$ and $(7, -1)$.",
              text(["(2, 2)", "2, 2", "(2,2)"]),
              "$(2, 2)$",
              [
                "$\\left(\\frac{-3+7}{2},\\frac{5+(-1)}{2}\\right)$",
                "$=(2,2)$",
              ],
            ),
            q1(
              "m10a-dmg-03",
              "foundation",
              "Find the gradient of the line through $(1, 2)$ and $(5, 6)$.",
              num(1),
              "1",
              ["$m=\\frac{6-2}{5-1}$", "$=1$"],
            ),
            q1(
              "m10a-dmg-04",
              "foundation",
              "Find the gradient of the line through $(0, 0)$ and $(4, -8)$.",
              num(-2),
              "-2",
              ["$m=\\frac{-8-0}{4-0}$", "$=-2$"],
            ),
            q1(
              "m10a-dmg-05",
              "foundation",
              "Find the distance between $(1, 1)$ and $(4, 5)$.",
              num(5, "units"),
              "5 units",
              [
                "$d=\\sqrt{3^2+4^2}=\\sqrt{25}$",
                "$=5$ units",
              ],
            ),
            q1(
              "m10a-dmg-06",
              "foundation",
              "Find the distance between $(0, 0)$ and $(6, 8)$.",
              num(10, "units"),
              "10 units",
              ["$d=\\sqrt{6^2+8^2}=\\sqrt{100}$", "$=10$ units"],
            ),
            q1(
              "m10a-dmg-07",
              "foundation",
              "What is the gradient of the horizontal line $y=5$?",
              num(0),
              "0",
              [
                "A horizontal line has no change in $y$",
                "So $m=0$",
              ],
            ),
            q1(
              "m10a-dmg-08",
              "foundation",
              "Which expression gives the midpoint of the segment joining $(x_1, y_1)$ and $(x_2, y_2)$?",
              mcq(
                [
                  "$\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",
                  "$\\left(\\frac{x_2-x_1}{2},\\frac{y_2-y_1}{2}\\right)$",
                  "$(x_1+x_2,\\ y_1+y_2)$",
                  "$\\left(\\frac{x_1x_2}{2},\\frac{y_1y_2}{2}\\right)$",
                ],
                0,
              ),
              "Average of the coordinates",
              [
                "The midpoint averages each coordinate",
                "Option A shows this",
              ],
            ),
            q1(
              "m10a-dmg-09",
              "foundation",
              "What is the gradient of a vertical line?",
              mcq(
                ["0", "1", "Undefined", "Equal to its length"],
                2,
              ),
              "Undefined",
              [
                "The change in $x$ is zero, so division by zero occurs",
                "Hence the gradient is undefined",
              ],
            ),
            q1(
              "m10a-dmg-10",
              "standard",
              "Find the midpoint of the segment joining $(1, -2)$ and $(-5, 4)$.",
              text(["(-2, 1)", "-2, 1", "(-2,1)"]),
              "$(-2, 1)$",
              [
                "$\\left(\\frac{1+(-5)}{2},\\frac{-2+4}{2}\\right)$",
                "$=(-2,1)$",
              ],
            ),
            q1(
              "m10a-dmg-11",
              "standard",
              "A line has gradient 2. Find the gradient of a line parallel to it.",
              num(2),
              "2",
              [
                "Parallel lines have equal gradients",
                "So the gradient is 2",
              ],
            ),
            q1(
              "m10a-dmg-12",
              "standard",
              "A line has gradient 2. Find the gradient of a line perpendicular to it.",
              num(-0.5),
              "-0.5",
              ["$m_\\perp=-\\frac{1}{m}=-\\frac12$", "$=-0.5$"],
            ),
            q1(
              "m10a-dmg-13",
              "standard",
              "Find the distance between $(3, 4)$ and $(7, 1)$.",
              num(5, "units"),
              "5 units",
              [
                "$d=\\sqrt{4^2+(-3)^2}=\\sqrt{25}$",
                "$=5$ units",
              ],
            ),
            q1(
              "m10a-dmg-14",
              "standard",
              "Find the distance between $(2, 3)$ and $(-2, 5)$, to 2 decimal places.",
              num(4.47, "units", 0.01),
              "4.47 units",
              [
                "$d=\\sqrt{(-4)^2+2^2}=\\sqrt{20}$",
                "$\\approx4.47$ units",
              ],
            ),
            q1(
              "m10a-dmg-15",
              "standard",
              "Find the gradient of the line through $(2, -1)$ and $(6, 3)$.",
              num(1),
              "1",
              ["$m=\\frac{3-(-1)}{6-2}=\\frac{4}{4}$", "$=1$"],
            ),
            q1(
              "m10a-dmg-16",
              "standard",
              "Are the points $(1, 2)$, $(3, 4)$ and $(5, 6)$ collinear?",
              mcq(
                [
                  "Yes, because the gradients of consecutive pairs are equal",
                  "No, because the points form a triangle",
                  "Yes, because the distances are equal",
                  "No, because $(5, 6)$ is above the line",
                ],
                0,
              ),
              "Yes, the gradients are equal",
              [
                "$m=\\frac{4-2}{3-1}=1$ and $m=\\frac{6-4}{5-3}=1$",
                "Equal gradients through a common point means collinear",
              ],
            ),
            q1(
              "m10a-dmg-17",
              "standard",
              "Find the gradient of the line through $(-2, 3)$ and $(4, -1)$.",
              text(["-2/3", "-0.67", "-0.6667"]),
              "$m=-\\frac23$",
              [
                "$m=\\frac{-1-3}{4-(-2)}=\\frac{-4}{6}$",
                "$=-\\frac23$",
              ],
            ),
            q1(
              "m10a-dmg-18",
              "standard",
              "Find the distance of the point $(9, 12)$ from the origin.",
              num(15, "units"),
              "15 units",
              ["$d=\\sqrt{9^2+12^2}=\\sqrt{225}$", "$=15$ units"],
            ),
            bq({
              key: "m10a-dmg-19",
              difficulty: "standard",
              prompt:
                "The midpoint of the segment joining $(a, 3)$ and $(7, b)$ is $(5, 4)$. Find $a$ and $b$.",
              answer: text(["a=3, b=5", "a = 3, b = 5", "3 and 5"]),
              finalAnswer: "$a=3$, $b=5$",
              steps: [
                [
                  "$\\frac{a+7}{2}=5$ and $\\frac{3+b}{2}=4$.",
                  "Equate the midpoint coordinates.",
                  "M1",
                ],
                [
                  "$a+7=10$ gives $a=3$; $3+b=8$ gives $b=5$.",
                  "Solve each equation.",
                  "A1",
                ],
              ],
              notes: ["Both values required for the mark."],
            }),
            q1(
              "m10a-dmg-20",
              "standard",
              "Find the gradient of the line through $(0, 4)$ and $(6, -2)$.",
              num(-1),
              "-1",
              ["$m=\\frac{-2-4}{6-0}=\\frac{-6}{6}$", "$=-1$"],
            ),
            q1(
              "m10a-dmg-21",
              "standard",
              "Find the distance between $(5, -1)$ and $(-1, 2)$, to 2 decimal places.",
              num(6.71, "units", 0.01),
              "6.71 units",
              [
                "$d=\\sqrt{(-6)^2+3^2}=\\sqrt{45}$",
                "$\\approx6.71$ units",
              ],
            ),
            q1(
              "m10a-dmg-22",
              "advanced",
              "The gradient of the line through $(x, 3)$ and $(5, 7)$ is 1. Find $x$.",
              num(1),
              "1",
              [
                "$\\frac{7-3}{5-x}=1$ gives $4=5-x$",
                "$x=1$",
              ],
            ),
            q1(
              "m10a-dmg-23",
              "advanced",
              "The midpoint of $AB$ equals the midpoint of $CD$, where $A(1, 2)$, $B(5, 6)$ and $C(2, 1)$. Find the coordinates of $D$.",
              text(["(4, 7)", "4, 7", "(4,7)"]),
              "$(4, 7)$",
              [
                "Midpoint of $AB$ is $(3, 4)$",
                "Midpoint of $C(2,1)$ and $D(x,y)$ is $(3,4)$, so $D=(4,7)$",
              ],
            ),
            bq({
              key: "m10a-dmg-24",
              difficulty: "advanced",
              prompt:
                "$M(4, 5)$ is the midpoint of $AB$, where $A(2, 3)$. Find the coordinates of $B$ and the length of $AB$.",
              answer: text(["B=(6, 7), AB=5.66 units", "B=(6,7), 4√2", "(6,7) and 5.66"]),
              finalAnswer: "$B=(6,7)$, $AB\\approx5.66$ units",
              steps: [
                [
                  "$\\frac{2+x}{2}=4$ and $\\frac{3+y}{2}=5$.",
                  "Midpoint equations for $B(x,y)$.",
                  "M1",
                ],
                [
                  "$B=(6,7)$.",
                  "Solve for $x$ and $y$.",
                  "M1",
                ],
                [
                  "$AB=\\sqrt{(6-2)^2+(7-3)^2}=\\sqrt{32}\\approx5.66$ units.",
                  "Distance formula (or double $AM=\\sqrt{20}$).",
                  "A1",
                ],
              ],
              notes: ["$AB=2\\,AM$ since $M$ is the midpoint."],
            }),
            bq({
              key: "m10a-dmg-25",
              difficulty: "advanced",
              prompt:
                "Find the coordinates of the point on the $x$-axis that is equidistant from $(1, 2)$ and $(5, 4)$.",
              answer: text(["(4.5, 0)", "4.5, 0", "(4.5,0)", "(9/2, 0)"]),
              finalAnswer: "$(4.5, 0)$",
              steps: [
                [
                  "Let the point be $(x,0)$: $(x-1)^2+4=(x-5)^2+16$.",
                  "Equate squared distances to the two points.",
                  "M1",
                ],
                [
                  "$-2x+5=-10x+41$, so $8x=36$.",
                  "Expand and collect like terms.",
                  "M1",
                ],
                [
                  "$x=4.5$, giving $(4.5,0)$.",
                  "The point lies on the $x$-axis.",
                  "A1",
                ],
              ],
              notes: [
                "Equivalently, it is where the perpendicular bisector of the segment meets the $x$-axis.",
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "equations-of-straight-lines",
          title: "Equations of straight lines",
          summary:
            "Write equations of lines in gradient-intercept and point-slope forms and use parallel and perpendicular conditions.",
          lesson: {
            objectives: [
              "Use $y=mx+c$ and read off gradient and intercepts",
              "Find the equation of a line through given points or with a given gradient",
              "Write equations of parallel and perpendicular lines",
            ],
            explanation: [
              "Every non-vertical straight line can be written as $y=mx+c$, where $m$ is the gradient and $c$ is the $y$-intercept. A line through $(x_1,y_1)$ with gradient $m$ has equation $y-y_1=m(x-x_1)$.",
              "To find the equation through two points, first compute $m=\\frac{y_2-y_1}{x_2-x_1}$, then substitute one point into $y-y_1=m(x-x_1)$. Horizontal lines have equation $y=k$ and vertical lines $x=k$.",
              "Parallel lines share the same gradient; perpendicular lines have gradients multiplying to $-1$. The $x$-intercept is found by setting $y=0$ and the $y$-intercept by setting $x=0$.",
            ],
            keyFacts: [
              {
                title: "Gradient-intercept",
                statement: "$y=mx+c$.",
              },
              {
                title: "Point-slope",
                statement: "$y-y_1=m(x-x_1)$.",
              },
              {
                title: "Parallel",
                statement: "Same gradient.",
              },
              {
                title: "Perpendicular",
                statement: "$m_1m_2=-1$.",
              },
            ],
            workedExample: {
              problem:
                "Find the equation of the line through $(2, 3)$ with gradient 4.",
              steps: [
                "$y-3=4(x-2)$",
                "$y=4x-8+3$",
                "$y=4x-5$",
              ],
              answer: "$y=4x-5$",
            },
            commonMistakes: [
              "Forgetting to add $y_1$ back after expanding $y-y_1=m(x-x_1)$",
              "Using the negative reciprocal for a parallel line instead of the same gradient",
              "Swapping the $x$- and $y$-intercepts",
            ],
            realLifeLink:
              "Road gradients, ramp designs and the paths of pipes are all modelled by straight-line equations on a coordinate grid.",
          },
          principles: [
            {
              kind: "formula",
              title: "Gradient-intercept form",
              statement: "$y=mx+c$.",
            },
            {
              kind: "formula",
              title: "Point-slope form",
              statement: "$y-y_1=m(x-x_1)$.",
            },
            {
              kind: "property",
              title: "Parallel lines",
              statement: "Parallel lines have the same gradient.",
            },
            {
              kind: "property",
              title: "Perpendicular lines",
              statement: "Perpendicular gradients satisfy $m_1m_2=-1$.",
            },
          ],
          questions: [
            q1(
              "m10a-eline-01",
              "foundation",
              "What is the equation of the line with gradient 2 passing through $(0, 3)$?",
              mcq(
                ["$y=2x+3$", "$y=3x+2$", "$y=2x-3$", "$y=x+3$"],
                0,
              ),
              "$y=2x+3$",
              [
                "At $x=0$, $y=c=3$; $m=2$",
                "So $y=2x+3$",
              ],
            ),
            q1(
              "m10a-eline-02",
              "foundation",
              "What is the gradient of the line $y=3x-5$?",
              num(3),
              "3",
              ["Compare with $y=mx+c$", "$m=3$"],
            ),
            q1(
              "m10a-eline-03",
              "foundation",
              "What is the $y$-intercept of the line $y=-x+4$?",
              num(4),
              "4",
              [
                "The $y$-intercept is $c$ when $x=0$",
                "$c=4$",
              ],
            ),
            q1(
              "m10a-eline-04",
              "foundation",
              "What is the $y$-intercept of the line $y=4x-1$?",
              num(-1),
              "-1",
              ["$c=-1$ in $y=mx+c$", "So the intercept is -1"],
            ),
            q1(
              "m10a-eline-05",
              "foundation",
              "Which is the general equation of a straight line in gradient-intercept form?",
              mcq(
                ["$y=mx+c$", "$x=my+c$", "$y=cx+m$", "$y=m+x$"],
                0,
              ),
              "$y=mx+c$",
              [
                "$m$ is the gradient and $c$ the $y$-intercept",
                "This is the standard form",
              ],
            ),
            q1(
              "m10a-eline-06",
              "foundation",
              "Find the value of $y$ on the line $y=4x-1$ when $x=2$.",
              num(7),
              "7",
              ["$y=4(2)-1$", "$=7$"],
            ),
            q1(
              "m10a-eline-07",
              "foundation",
              "Which line is parallel to $y=3x+1$?",
              mcq(
                ["$y=3x-4$", "$y=-\\frac13x+1$", "$y=x+3$", "$y=4x+1$"],
                0,
              ),
              "$y=3x-4$",
              [
                "Parallel lines have the same gradient 3",
                "Only $y=3x-4$ has gradient 3",
              ],
            ),
            q1(
              "m10a-eline-08",
              "foundation",
              "Find the gradient of the line through $(0, 0)$ and $(2, 8)$.",
              num(4),
              "4",
              ["$m=\\frac{8-0}{2-0}$", "$=4$"],
            ),
            q1(
              "m10a-eline-09",
              "foundation",
              "Rewrite $2y=4x+6$ in the form $y=mx+c$.",
              mcq(
                ["$y=2x+3$", "$y=4x+6$", "$y=2x+6$", "$y=x+3$"],
                0,
              ),
              "$y=2x+3$",
              ["Divide every term by 2", "$y=2x+3$"],
            ),
            q1(
              "m10a-eline-10",
              "standard",
              "Find the equation of the line through $(2, 3)$ with gradient 4.",
              mcq(
                ["$y=4x-5$", "$y=4x+3$", "$y=4x-3$", "$y=2x-1$"],
                0,
              ),
              "$y=4x-5$",
              [
                "$y-3=4(x-2)$",
                "$y=4x-5$",
              ],
            ),
            q1(
              "m10a-eline-11",
              "standard",
              "Find the equation of the line through $(1, 2)$ and $(3, 8)$.",
              mcq(
                ["$y=3x-1$", "$y=3x+5$", "$y=\\frac{x}{3}+\\frac53$", "$y=2x$"],
                0,
              ),
              "$y=3x-1$",
              [
                "$m=\\frac{8-2}{3-1}=3$",
                "$y-2=3(x-1)$ gives $y=3x-1$",
              ],
            ),
            q1(
              "m10a-eline-12",
              "standard",
              "The line $y=2x+c$ passes through $(3, 10)$. Find $c$.",
              num(4),
              "4",
              ["$10=2(3)+c$", "$c=4$"],
            ),
            q1(
              "m10a-eline-13",
              "standard",
              "Find the $x$-intercept of the line $y=2x-6$.",
              num(3),
              "3",
              ["Set $y=0$: $0=2x-6$", "$x=3$"],
            ),
            q1(
              "m10a-eline-14",
              "standard",
              "Find the $y$-intercept of the line $3x+y=12$.",
              num(12),
              "12",
              ["Set $x=0$: $y=12$", "So the intercept is 12"],
            ),
            q1(
              "m10a-eline-15",
              "standard",
              "Find the equation of the line parallel to $y=2x-1$ passing through $(0, 5)$.",
              mcq(
                ["$y=2x+5$", "$y=2x-1$", "$y=-\\frac12x+5$", "$y=x+5$"],
                0,
              ),
              "$y=2x+5$",
              [
                "Same gradient 2; $c=5$ since it passes through $(0,5)$",
                "$y=2x+5$",
              ],
            ),
            q1(
              "m10a-eline-16",
              "standard",
              "Find the equation of the line perpendicular to $y=2x+1$ passing through the origin.",
              mcq(
                ["$y=-\\frac12x$", "$y=2x$", "$y=-\\frac12x+1$", "$y=\\frac12x$"],
                0,
              ),
              "$y=-\\frac12x$",
              [
                "$m_\\perp=-\\frac12$ and $c=0$ through the origin",
                "$y=-\\frac12x$",
              ],
            ),
            q1(
              "m10a-eline-17",
              "standard",
              "Does the point $(2, 5)$ lie on the line $y=3x-1$?",
              mcq(["Yes", "No"], 0),
              "Yes",
              [
                "When $x=2$, $y=3(2)-1=5$",
                "This matches the point's $y$-coordinate",
              ],
            ),
            q1(
              "m10a-eline-18",
              "standard",
              "What is the equation of the horizontal line passing through $(3, 7)$?",
              mcq(["$y=7$", "$x=3$", "$y=3$", "$y=x+4$"], 0),
              "$y=7$",
              [
                "A horizontal line has equation $y=k$",
                "The $y$-coordinate is 7",
              ],
            ),
            q1(
              "m10a-eline-19",
              "standard",
              "What is the equation of the vertical line passing through $(-2, 4)$?",
              mcq(["$x=-2$", "$y=-2$", "$x=4$", "$y=4$"], 0),
              "$x=-2$",
              [
                "A vertical line has equation $x=k$",
                "The $x$-coordinate is -2",
              ],
            ),
            q1(
              "m10a-eline-20",
              "standard",
              "Find the gradient of the line $5x-2y=10$.",
              num(2.5),
              "2.5",
              [
                "$2y=5x-10$, so $y=\\frac52x-5$",
                "$m=\\frac52=2.5$",
              ],
            ),
            bq({
              key: "m10a-eline-22",
              difficulty: "advanced",
              prompt:
                "Find the equation of the line through $(0, 5)$ that is parallel to $3x+2y=8$.",
              answer: text(["y = -1.5x + 5", "y=-3x/2+5", "3x+2y=10", "y=-1.5x+5"]),
              finalAnswer: "$y=-\\frac32x+5$ (or $3x+2y=10$)",
              steps: [
                [
                  "$3x+2y=8$ gives $y=-\\frac32x+4$, so $m=-\\frac32$.",
                  "Rearrange to gradient-intercept form; parallel lines share $m$.",
                  "M1",
                ],
                [
                  "$y-5=-\\frac32(x-0)$, so $y=-\\frac32x+5$.",
                  "Use point-slope form through $(0,5)$.",
                  "A1",
                ],
              ],
              notes: ["$3x+2y=10$ is an equivalent accepted form."],
            }),
            bq({
              key: "m10a-eline-23",
              difficulty: "advanced",
              prompt:
                "Find the point of intersection of the lines $y=2x+1$ and $y=-x+7$.",
              answer: text(["(2, 5)", "2, 5", "(2,5)"]),
              finalAnswer: "$(2, 5)$",
              steps: [
                [
                  "$2x+1=-x+7$.",
                  "At the intersection both expressions for $y$ are equal.",
                  "M1",
                ],
                [
                  "$3x=6$, so $x=2$ and $y=2(2)+1=5$.",
                  "Solve for $x$ then substitute for $y$.",
                  "A1",
                ],
              ],
              notes: ["Check: $-2+7=5$."],
            }),
            q1(
              "m10a-eline-24",
              "advanced",
              "Find the value of $m$ for which the lines $y=mx+1$ and $y=\\frac13x-2$ are perpendicular.",
              num(-3),
              "-3",
              [
                "Perpendicular: $m\\times\\frac13=-1$",
                "$m=-3$",
              ],
            ),
            bq({
              key: "m10a-eline-25",
              difficulty: "advanced",
              prompt:
                "Find the equation of the perpendicular bisector of the segment joining $(1, 2)$ and $(5, 8)$.",
              answer: text(["2x+3y=21", "y = -2x/3 + 7", "2x + 3y = 21"]),
              finalAnswer: "$2x+3y=21$",
              steps: [
                [
                  "Midpoint $=\\left(\\frac{1+5}{2},\\frac{2+8}{2}\\right)=(3,5)$.",
                  "The bisector passes through the midpoint.",
                  "M1",
                ],
                [
                  "Segment gradient $m=\\frac{8-2}{5-1}=\\frac32$, so perpendicular gradient $=-\\frac23$.",
                  "Perpendicular gradients multiply to -1.",
                  "M1",
                ],
                [
                  "$y-5=-\\frac23(x-3)$ simplifies to $2x+3y=21$.",
                  "Point-slope form through $(3,5)$.",
                  "A1",
                ],
              ],
              notes: ["Any equivalent form earns the mark."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "differentiation",
      title: "Differentiation",
      description:
        "Differentiate polynomial functions and use derivatives to find tangent gradients and stationary points.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "differentiation-of-polynomials",
          title: "Differentiating polynomial functions",
          summary:
            "Apply the power rule to differentiate polynomials and interpret the derivative as a gradient.",
          lesson: {
            objectives: [
              "State the power rule $\\frac{d}{dx}(x^n)=nx^{n-1}$",
              "Differentiate sums and constant multiples of powers",
              "Use $\\frac{dy}{dx}$ to find the gradient of a curve at a point",
            ],
            explanation: [
              "The derivative $\\frac{dy}{dx}$ of a function $y=f(x)$ measures the rate of change of $y$ with respect to $x$ — geometrically, the gradient of the tangent to the curve at each point.",
              "The power rule states that $\\frac{d}{dx}(x^n)=nx^{n-1}$ for any real $n$. A constant differentiates to zero, and differentiation is linear: $\\frac{d}{dx}(af+bg)=a\\frac{df}{dx}+b\\frac{dg}{dx}$.",
              "To differentiate a product written in brackets, first expand it into a polynomial, then apply the power rule term by term. For example $\\frac{d}{dx}(x^3-2x^2+5x-1)=3x^2-4x+5$.",
            ],
            keyFacts: [
              {
                title: "Power rule",
                statement: "$\\frac{d}{dx}(x^n)=nx^{n-1}$.",
              },
              {
                title: "Constant",
                statement: "$\\frac{d}{dx}(c)=0$.",
              },
              {
                title: "Linearity",
                statement: "$\\frac{d}{dx}(af+bg)=af'+bg'$.",
              },
              {
                title: "Meaning",
                statement:
                  "$\\frac{dy}{dx}$ is the gradient of the tangent at each point.",
              },
            ],
            workedExample: {
              problem: "Find $\\frac{dy}{dx}$ given $y=3x^4-2x^2+7x-5$.",
              steps: [
                "Differentiate term by term using the power rule",
                "$\\frac{dy}{dx}=12x^3-4x+7$",
                "The constant $-5$ differentiates to 0",
              ],
              answer: "$\\frac{dy}{dx}=12x^3-4x+7$",
            },
            commonMistakes: [
              "Differentiating $x^n$ to $nx^{n+1}$ instead of $nx^{n-1}$",
              "Forgetting that a constant term differentiates to zero",
              "Differentiating each term but keeping the original powers",
            ],
            realLifeLink:
              "Velocity is the derivative of displacement with respect to time, so $\\frac{ds}{dt}$ converts a distance rule like $s=3t^2$ into a speed rule.",
          },
          principles: [
            {
              kind: "formula",
              title: "Power rule",
              statement: "$\\frac{d}{dx}(x^n)=nx^{n-1}$.",
            },
            {
              kind: "law",
              title: "Constant term",
              statement: "$\\frac{d}{dx}(c)=0$.",
            },
            {
              kind: "property",
              title: "Linearity",
              statement: "Differentiation distributes over sums and constant multiples.",
            },
            {
              kind: "definition",
              title: "Derivative",
              statement:
                "$\\frac{dy}{dx}$ is the gradient of the tangent to the curve.",
            },
          ],
          questions: [
            q1(
              "m10a-diff-01",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=x^2$.",
              mcq(
                ["$2x$", "$x^2$", "$2x^2$", "$x$"],
                0,
              ),
              "$\\frac{dy}{dx}=2x$",
              ["Power rule: $2x^{2-1}$", "$=2x$"],
            ),
            q1(
              "m10a-diff-02",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=3x$.",
              num(3),
              "3",
              ["$\\frac{d}{dx}(3x)=3\\times1$", "$=3$"],
            ),
            q1(
              "m10a-diff-03",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=5$.",
              num(0),
              "0",
              ["A constant has zero rate of change", "$=0$"],
            ),
            q1(
              "m10a-diff-04",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=x^3$.",
              mcq(["$3x^2$", "$x^2$", "$3x^3$", "$2x^3$"], 0),
              "$\\frac{dy}{dx}=3x^2$",
              ["Power rule: $3x^{3-1}$", "$=3x^2$"],
            ),
            q1(
              "m10a-diff-05",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=2x^2+3x$.",
              mcq(
                ["$4x+3$", "$2x+3$", "$4x+3x$", "$x^2+x$"],
                0,
              ),
              "$\\frac{dy}{dx}=4x+3$",
              [
                "$\\frac{d}{dx}(2x^2)=4x$ and $\\frac{d}{dx}(3x)=3$",
                "$=4x+3$",
              ],
            ),
            q1(
              "m10a-diff-06",
              "foundation",
              "Find the gradient of the curve $y=x^2$ at the point where $x=3$.",
              num(6),
              "6",
              [
                "$\\frac{dy}{dx}=2x$",
                "At $x=3$, gradient $=6$",
              ],
            ),
            q1(
              "m10a-diff-07",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=4x^3$.",
              mcq(["$12x^2$", "$4x^2$", "$12x^3$", "$x^2$"], 0),
              "$\\frac{dy}{dx}=12x^2$",
              ["$4\\times3x^2$", "$=12x^2$"],
            ),
            q1(
              "m10a-diff-08",
              "foundation",
              "Find $\\frac{dy}{dx}$ when $y=x^4-2x$.",
              mcq(
                ["$4x^3-2$", "$4x^3-2x$", "$x^3-2$", "$4x^4-2$"],
                0,
              ),
              "$\\frac{dy}{dx}=4x^3-2$",
              ["$4x^3$ from $x^4$ and $-2$ from $-2x$", "$=4x^3-2$"],
            ),
            q1(
              "m10a-diff-09",
              "foundation",
              "What is the derivative of $x^5$?",
              mcq(["$5x^4$", "$x^4$", "$5x^5$", "$4x^5$"], 0),
              "$5x^4$",
              ["Power rule: $5x^{5-1}$", "$=5x^4$"],
            ),
            q1(
              "m10a-diff-10",
              "standard",
              "Find $\\frac{dy}{dx}$ when $y=3x^2-5x+7$.",
              mcq(
                ["$6x-5$", "$6x-5x+7$", "$3x-5$", "$6x-5+7$"],
                0,
              ),
              "$\\frac{dy}{dx}=6x-5$",
              [
                "$6x$ from $3x^2$, $-5$ from $-5x$, $0$ from $7$",
                "$=6x-5$",
              ],
            ),
            q1(
              "m10a-diff-11",
              "standard",
              "Find $\\frac{dy}{dx}$ when $y=\\frac12x^2+4x$.",
              mcq(["$x+4$", "$x^2+4$", "$\\frac12x+4$", "$x+4x$"], 0),
              "$\\frac{dy}{dx}=x+4$",
              ["$\\frac12\\times2x=x$ and $4$", "$=x+4$"],
            ),
            q1(
              "m10a-diff-12",
              "standard",
              "Find the gradient of the curve $y=2x^2-8x$ at the point where $x=1$.",
              num(-4),
              "-4",
              [
                "$\\frac{dy}{dx}=4x-8$",
                "At $x=1$, gradient $=4-8=-4$",
              ],
            ),
            q1(
              "m10a-diff-13",
              "standard",
              "Find $\\frac{dy}{dx}$ when $y=\\frac{x^3}{3}$.",
              mcq(["$x^2$", "$x^3$", "$3x^2$", "$\\frac{x^2}{3}$"], 0),
              "$\\frac{dy}{dx}=x^2$",
              ["$\\frac13\\times3x^2$", "$=x^2$"],
            ),
            q1(
              "m10a-diff-14",
              "standard",
              "Find $\\frac{dy}{dx}$ when $y=5x^4-2x^3+x$.",
              mcq(
                [
                  "$20x^3-6x^2+1$",
                  "$5x^3-2x^2+1$",
                  "$20x^3-6x^2+x$",
                  "$20x^4-6x^3+1$",
                ],
                0,
              ),
              "$\\frac{dy}{dx}=20x^3-6x^2+1$",
              [
                "Apply the power rule to each term",
                "$=20x^3-6x^2+1$",
              ],
            ),
            q1(
              "m10a-diff-15",
              "standard",
              "Find the gradient of the tangent to $y=x^2-2x$ at the point where $x=4$.",
              num(6),
              "6",
              [
                "$\\frac{dy}{dx}=2x-2$",
                "At $x=4$, gradient $=6$",
              ],
            ),
            q1(
              "m10a-diff-16",
              "standard",
              "Find $\\frac{dy}{dx}$ when $y=7-3x^2$.",
              mcq(["$-6x$", "$6x$", "$-3x^2$", "$7-6x$"], 0),
              "$\\frac{dy}{dx}=-6x$",
              ["$0$ from 7 and $-6x$ from $-3x^2$", "$=-6x$"],
            ),
            q1(
              "m10a-diff-17",
              "standard",
              "Find $\\frac{dy}{dx}$ when $y=(x+1)^2$.",
              mcq(
                ["$2x+2$", "$2x+1$", "$x^2+2x$", "$(x+1)^2$"],
                0,
              ),
              "$\\frac{dy}{dx}=2x+2$",
              [
                "Expand: $y=x^2+2x+1$",
                "Differentiate: $2x+2$",
              ],
            ),
            q1(
              "m10a-diff-18",
              "standard",
              "Find the gradient of the curve $y=x^3-3x^2$ at the point where $x=2$.",
              num(0),
              "0",
              [
                "$\\frac{dy}{dx}=3x^2-6x$",
                "At $x=2$: $12-12=0$",
              ],
            ),
            q1(
              "m10a-diff-20",
              "standard",
              "Find the gradient of the tangent to $y=3x^2+1$ at the point where $x=-2$.",
              num(-12),
              "-12",
              [
                "$\\frac{dy}{dx}=6x$",
                "At $x=-2$, gradient $=-12$",
              ],
            ),
            q1(
              "m10a-diff-21",
              "advanced",
              "Find $\\frac{dy}{dx}$ when $y=(2x-1)(x+3)$.",
              mcq(
                ["$4x+5$", "$2x+5$", "$4x-5$", "$6x+5$"],
                0,
              ),
              "$\\frac{dy}{dx}=4x+5$",
              [
                "Expand: $y=2x^2+5x-3$",
                "Differentiate: $4x+5$",
              ],
            ),
            q1(
              "m10a-diff-22",
              "advanced",
              "Find $\\frac{dy}{dx}$ when $y=(x+2)^3$.",
              mcq(
                [
                  "$3x^2+12x+12$",
                  "$3x^2+6x+12$",
                  "$x^2+4x+4$",
                  "$3x^2+12x+8$",
                ],
                0,
              ),
              "$\\frac{dy}{dx}=3x^2+12x+12$",
              [
                "Expand: $y=x^3+6x^2+12x+8$",
                "Differentiate: $3x^2+12x+12$",
              ],
            ),
            q1(
              "m10a-diff-23",
              "advanced",
              "Find $\\frac{dy}{dx}$ when $y=x(x-4)^2$.",
              mcq(
                [
                  "$3x^2-16x+16$",
                  "$3x^2-8x+16$",
                  "$x^2-16x+16$",
                  "$3x^3-16x^2+16x$",
                ],
                0,
              ),
              "$\\frac{dy}{dx}=3x^2-16x+16$",
              [
                "Expand: $y=x^3-8x^2+16x$",
                "Differentiate: $3x^2-16x+16$",
              ],
            ),
            q1(
              "m10a-diff-24",
              "advanced",
              "Given $\\frac{dy}{dx}=6x-2$ and $y=5$ when $x=0$, find $y$ in terms of $x$.",
              mcq(
                ["$y=3x^2-2x+5$", "$y=3x^2-2x$", "$y=6x^2-2x+5$", "$y=3x^2+5$"],
                0,
              ),
              "$y=3x^2-2x+5$",
              [
                "Integrate: $y=3x^2-2x+c$",
                "$y(0)=5$ gives $c=5$",
              ],
            ),
            q1(
              "m10a-diff-25",
              "advanced",
              "Find $\\frac{dy}{dx}$ when $y=3x^5-4x^2+7x-1$.",
              mcq(
                [
                  "$15x^4-8x+7$",
                  "$15x^4-8x^2+7$",
                  "$3x^4-4x+7$",
                  "$15x^5-8x+7$",
                ],
                0,
              ),
              "$\\frac{dy}{dx}=15x^4-8x+7$",
              [
                "Apply the power rule to each term",
                "$=15x^4-8x+7$",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "applications-of-differentiation",
          title: "Applications of differentiation",
          summary:
            "Use derivatives to find equations of tangents, stationary points and rates of change.",
          lesson: {
            objectives: [
              "Find the gradient of a tangent at a given point",
              "Find the equation of a tangent to a curve",
              "Locate stationary points where $\\frac{dy}{dx}=0$ and interpret them",
            ],
            explanation: [
              "The derivative $\\frac{dy}{dx}$ evaluated at a point gives the gradient of the tangent to the curve there. The equation of that tangent is $y-y_1=m(x-x_1)$ with $m=\\frac{dy}{dx}$ at the point.",
              "A stationary point occurs where $\\frac{dy}{dx}=0$, meaning the tangent is horizontal. For a quadratic $y=ax^2+bx+c$ this happens at $x=-\\frac{b}{2a}$; when $a<0$ it is a maximum and when $a>0$ a minimum.",
              "In kinematics, if displacement is $s(t)$ then velocity is $v=\\frac{ds}{dt}$ and acceleration is $a=\\frac{dv}{dt}$. Setting $v=0$ finds the instant of maximum distance or rest.",
            ],
            keyFacts: [
              {
                title: "Tangent gradient",
                statement: "Substitute the $x$-value into $\\frac{dy}{dx}$.",
              },
              {
                title: "Tangent equation",
                statement: "$y-y_1=m(x-x_1)$.",
              },
              {
                title: "Stationary point",
                statement: "Where $\\frac{dy}{dx}=0$.",
              },
              {
                title: "Velocity",
                statement: "$v=\\frac{ds}{dt}$.",
              },
            ],
            workedExample: {
              problem:
                "Find the equation of the tangent to $y=x^2-2x+3$ at the point where $x=2$.",
              steps: [
                "$\\frac{dy}{dx}=2x-2$; at $x=2$, $m=2$",
                "When $x=2$, $y=4-4+3=3$",
                "$y-3=2(x-2)$, so $y=2x-1$",
              ],
              answer: "$y=2x-1$",
            },
            commonMistakes: [
              "Using the function value as the gradient instead of the derivative",
              "Forgetting that a stationary point needs $\\frac{dy}{dx}=0$, not $y=0$",
              "Not substituting the point's coordinates into the tangent equation",
            ],
            realLifeLink:
              "Projectile motion and the design of bridges and arches use derivatives: maximum height occurs where vertical velocity is zero.",
          },
          principles: [
            {
              kind: "definition",
              title: "Tangent gradient",
              statement:
                "The gradient of the tangent at $x=a$ is $\\frac{dy}{dx}\\big|_{x=a}$.",
            },
            {
              kind: "formula",
              title: "Tangent equation",
              statement: "$y-y_1=m(x-x_1)$.",
            },
            {
              kind: "definition",
              title: "Stationary point",
              statement: "A point where $\\frac{dy}{dx}=0$.",
            },
            {
              kind: "property",
              title: "Maximum and minimum",
              statement:
                "For $y=ax^2+bx+c$, the stationary point is a maximum when $a<0$ and a minimum when $a>0$.",
            },
          ],
          questions: [
            q1(
              "m10a-dapp-01",
              "foundation",
              "Find the gradient of the tangent to $y=x^2+1$ at the point where $x=2$.",
              num(4),
              "4",
              [
                "$\\frac{dy}{dx}=2x$",
                "At $x=2$, gradient $=4$",
              ],
            ),
            q1(
              "m10a-dapp-02",
              "foundation",
              "Find $\\frac{dy}{dx}$ of $y=3x^2-4$ at the point where $x=-1$.",
              num(-6),
              "-6",
              [
                "$\\frac{dy}{dx}=6x$",
                "At $x=-1$, gradient $=-6$",
              ],
            ),
            q1(
              "m10a-dapp-03",
              "foundation",
              "What is the equation of the tangent to $y=x^2$ at the point $(1, 1)$?",
              mcq(
                ["$y=2x-1$", "$y=2x+1$", "$y=x-1$", "$y=x+1$"],
                0,
              ),
              "$y=2x-1$",
              [
                "Gradient $=2x=2$ at $x=1$",
                "$y-1=2(x-1)$ gives $y=2x-1$",
              ],
            ),
            q1(
              "m10a-dapp-04",
              "foundation",
              "Find the value of $x$ at which $y=x^2-4x+1$ has a stationary point.",
              num(2),
              "2",
              [
                "$\\frac{dy}{dx}=2x-4=0$",
                "$x=2$",
              ],
            ),
            q1(
              "m10a-dapp-05",
              "foundation",
              "Find the value of $x$ at which $y=x^2-6x+5$ has a stationary point.",
              num(3),
              "3",
              ["$2x-6=0$", "$x=3$"],
            ),
            q1(
              "m10a-dapp-06",
              "foundation",
              "What is the gradient of the tangent to the line $y=4x-3$?",
              num(4),
              "4",
              [
                "A straight line is its own tangent",
                "Gradient $=4$",
              ],
            ),
            q1(
              "m10a-dapp-07",
              "foundation",
              "For the curve $y=kx^2$, the gradient of the tangent at $x=2$ is 8. Find $k$.",
              num(2),
              "2",
              [
                "$\\frac{dy}{dx}=2kx$; at $x=2$, $4k=8$",
                "$k=2$",
              ],
            ),
            q1(
              "m10a-dapp-08",
              "foundation",
              "A particle has displacement $s=3t^2$ metres. Find its velocity when $t=4$ seconds.",
              num(24, "m/s"),
              "24 m/s",
              [
                "$v=\\frac{ds}{dt}=6t$",
                "At $t=4$, $v=24$ m/s",
              ],
            ),
            q1(
              "m10a-dapp-09",
              "foundation",
              "Find the value of $x$ at which $y=x^2-10x+3$ has a stationary point.",
              num(5),
              "5",
              ["$2x-10=0$", "$x=5$"],
            ),
            bq({
              key: "m10a-dapp-10",
              difficulty: "standard",
              prompt:
                "Find the equation of the tangent to $y=x^2-2x+3$ at the point where $x=2$.",
              answer: mcq(
                ["$y=2x-1$", "$y=2x+3$", "$y=x-1$", "$y=3x-3$"],
                0,
              ),
              finalAnswer: "$y=2x-1$",
              steps: [
                [
                  "$\\frac{dy}{dx}=2x-2$; at $x=2$ the gradient is $m=2$.",
                  "Differentiate and substitute $x=2$.",
                  "M1",
                ],
                [
                  "When $x=2$, $y=4-4+3=3$, so $y-3=2(x-2)$.",
                  "Find the point's $y$ and apply point-slope form.",
                  "M1",
                ],
                [
                  "$y=2x-1$.",
                  "Simplify.",
                  "A1",
                ],
              ],
              notes: ["The point is $(2,3)$, not $(2,0)$."],
            }),
            q1(
              "m10a-dapp-11",
              "standard",
              "Find the values of $x$ at which $y=x^3-3x^2$ has stationary points.",
              text(["x=0 and x=2", "0 and 2", "x = 0, x = 2"]),
              "$x=0$ and $x=2$",
              [
                "$\\frac{dy}{dx}=3x^2-6x=3x(x-2)=0$",
                "$x=0$ or $x=2$",
              ],
            ),
            q1(
              "m10a-dapp-12",
              "standard",
              "Find the value of $x$ at which $y=x^2-8x+5$ has a stationary point.",
              num(4),
              "4",
              ["$2x-8=0$", "$x=4$"],
            ),
            q1(
              "m10a-dapp-13",
              "standard",
              "The curve $y=-x^2+6x-5$ has a maximum point. At what value of $x$ does it occur?",
              num(3),
              "3",
              [
                "$\\frac{dy}{dx}=-2x+6=0$",
                "$x=3$; since $a<0$ it is a maximum",
              ],
            ),
            q1(
              "m10a-dapp-14",
              "standard",
              "Find the values of $x$ at which $y=x^3-12x$ has stationary points.",
              text(["x=2 and x=-2", "2 and -2", "x = -2, x = 2"]),
              "$x=\\pm2$",
              [
                "$\\frac{dy}{dx}=3x^2-12=0$",
                "$x^2=4$, so $x=2$ or $x=-2$",
              ],
            ),
            q1(
              "m10a-dapp-16",
              "standard",
              "Find the gradient of the tangent to $y=x^3$ at the point where $x=-2$.",
              num(12),
              "12",
              [
                "$\\frac{dy}{dx}=3x^2$",
                "At $x=-2$: $3(4)=12$",
              ],
            ),
            q1(
              "m10a-dapp-17",
              "standard",
              "Find $\\frac{dy}{dx}$ of $y=2x^3-3x^2+5x-2$ at the point where $x=1$.",
              num(5),
              "5",
              [
                "$\\frac{dy}{dx}=6x^2-6x+5$",
                "At $x=1$: $6-6+5=5$",
              ],
            ),
            q1(
              "m10a-dapp-18",
              "standard",
              "Find the equation of the tangent to $y=x^2$ at the point where $x=3$.",
              mcq(
                ["$y=6x-9$", "$y=6x+9$", "$y=3x-6$", "$y=2x+3$"],
                0,
              ),
              "$y=6x-9$",
              [
                "Gradient $=2x=6$ at $x=3$; point is $(3,9)$",
                "$y-9=6(x-3)$ gives $y=6x-9$",
              ],
            ),
            q1(
              "m10a-dapp-19",
              "standard",
              "Find the coordinates of the point on $y=x^2-4$ where the tangent is horizontal.",
              text(["(0, -4)", "0, -4", "(0,-4)"]),
              "$(0, -4)$",
              [
                "$\\frac{dy}{dx}=2x=0$ gives $x=0$",
                "$y=0-4=-4$, so $(0,-4)$",
              ],
            ),
            q1(
              "m10a-dapp-20",
              "standard",
              "A particle has displacement $s=t^2+2t$ metres. Find its velocity when $t=3$ seconds.",
              num(8, "m/s"),
              "8 m/s",
              [
                "$v=\\frac{ds}{dt}=2t+2$",
                "At $t=3$, $v=8$ m/s",
              ],
            ),
            bq({
              key: "m10a-dapp-21",
              difficulty: "advanced",
              prompt:
                "Find the values of $x$ at which the curve $y=2x^3-3x^2-12x+1$ has stationary points.",
              answer: text(["x=2 and x=-1", "2 and -1", "x = -1, x = 2"]),
              finalAnswer: "$x=-1$ and $x=2$",
              steps: [
                [
                  "$\\frac{dy}{dx}=6x^2-6x-12$.",
                  "Differentiate term by term.",
                  "M1",
                ],
                [
                  "$6x^2-6x-12=6(x^2-x-2)=6(x-2)(x+1)=0$.",
                  "Set the derivative to zero and factorise.",
                  "M1",
                ],
                [
                  "$x=2$ or $x=-1$.",
                  "Solve each factor.",
                  "A1",
                ],
              ],
              notes: ["Both values required."],
            }),
            bq({
              key: "m10a-dapp-22",
              difficulty: "advanced",
              prompt:
                "Show that the tangent to $y=x^2-4x+3$ at the point where $x=2$ is horizontal, and find its equation.",
              answer: text(["y = -1", "y=-1", "horizontal, y=-1"]),
              finalAnswer: "$y=-1$ (horizontal tangent)",
              steps: [
                [
                  "$\\frac{dy}{dx}=2x-4$; at $x=2$ the gradient is $0$.",
                  "A zero gradient means a horizontal tangent.",
                  "M1",
                ],
                [
                  "When $x=2$, $y=4-8+3=-1$.",
                  "Find the point on the curve.",
                  "M1",
                ],
                [
                  "The tangent is $y=-1$.",
                  "Horizontal line through $(2,-1)$.",
                  "A1",
                ],
              ],
              notes: ["Accept $y=-1$ or 'horizontal line $y=-1$'."],
            }),
            q1(
              "m10a-dapp-23",
              "advanced",
              "For the curve $y=kx^2-4x$, the tangent at $x=3$ is horizontal. Find $k$.",
              text(["2/3", "0.67", "0.667"]),
              "$k=\\frac23$",
              [
                "$\\frac{dy}{dx}=2kx-4=0$ at $x=3$",
                "$6k=4$, so $k=\\frac23$",
              ],
            ),
            q1(
              "m10a-dapp-24",
              "advanced",
              "Find the minimum value of $y=x^2-6x+10$.",
              num(1),
              "1",
              [
                "Stationary point at $x=3$ (since $a>0$ it is a minimum)",
                "$y=9-18+10=1$",
              ],
            ),
            bq({
              key: "m10a-dapp-25",
              difficulty: "advanced",
              prompt:
                "A particle has displacement $s=4t-t^2$ metres. Find the time at which its velocity is zero.",
              answer: num(2, "s"),
              finalAnswer: "$t=2$ seconds",
              steps: [
                [
                  "$v=\\frac{ds}{dt}=4-2t$.",
                  "Differentiate displacement to get velocity.",
                  "M1",
                ],
                [
                  "$4-2t=0$ gives $t=2$.",
                  "Set velocity to zero and solve.",
                  "A1",
                ],
              ],
              notes: ["At $t=2$ the displacement is maximum."],
            }),
          ],
        }),
      ],
    },
  ],
};
