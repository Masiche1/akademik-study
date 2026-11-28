import type { StrandSeed } from "../../types.ts";
import {
  bq,
  q1,
  mcq,
  num,
  text,
  table,
  flow,
  makeConcept,
} from "../../_bulk.ts";

/* KICD Grade 11 Physics — expansion strand B.
 * Covers topics not addressed by content.ts, electricity.ts, waves.ts,
 * environmental.ts or expand_a.ts:
 *   - Kinematics (velocity, acceleration, equations of motion, projectile motion)
 *   - Dynamics (Newton's laws, friction, momentum, impulse)
 *   - Work, energy and power
 *   - Heat, temperature and thermal physics
 *   - Electrostatics and capacitors
 *   - Alternating current and transformers */

/* ------------------------------------------------------------------ */
/* Shared diagrams (plain-text labels only)                            */
/* ------------------------------------------------------------------ */

const eomTable = table(
  ["Quantity", "Formula", "Meaning"],
  [
    ["Velocity", "v = u + at", "Final velocity"],
    ["Displacement", "s = ut + (1/2)at^2", "Distance in direction"],
    ["Velocity squared", "v^2 = u^2 + 2as", "No time term"],
    ["Average velocity", "v_avg = (u + v)/2", "For uniform acceleration"],
  ],
  "Equations of motion for uniform acceleration",
);

const momentumFlow = flow(
  "Momentum and impulse",
  [
    ["Momentum", "p = mv — mass times velocity."],
    ["Impulse", "F t = change in momentum = m(v - u)."],
    ["Conservation", "Total momentum before = total momentum after, if no external force."],
    ["Applications", "Collisions, recoil of guns and rockets."],
  ],
  { caption: "Impulse equals the change in momentum of an object." },
);

const energyTable = table(
  ["Quantity", "Formula", "Unit"],
  [
    ["Work done", "W = F s", "Joule (J)"],
    ["Kinetic energy", "KE = (1/2) m v^2", "Joule (J)"],
    ["Gravitational PE", "PE = m g h", "Joule (J)"],
    ["Power", "P = W / t", "Watt (W)"],
  ],
  "Work, energy and power formulas",
);

const heatTable = table(
  ["Mode", "How it transfers", "Example"],
  [
    ["Conduction", "Vibrating particles and free electrons pass energy", "Metal spoon in hot tea"],
    ["Convection", "Moving fluid carries energy", "Hot air rising, sea breeze"],
    ["Radiation", "Infrared waves; needs no medium", "Heat from the Sun"],
  ],
  "The three modes of heat transfer",
);

const chargeTable = table(
  ["Quantity", "Formula", "Meaning"],
  [
    ["Coulomb force", "F = k q1 q2 / r^2", "Force between point charges"],
    ["Electric field", "E = F / q", "Force per unit charge"],
    ["Capacitance", "C = Q / V", "Charge stored per volt"],
    ["Stored energy", "E = (1/2) C V^2", "Energy in a charged capacitor"],
  ],
  "Electrostatics and capacitors formulas",
);

const transformerTable = table(
  ["Quantity", "Formula", "Meaning"],
  [
    ["Turns ratio", "Vs / Vp = Ns / Np", "Voltage transformation"],
    ["Ideal power", "Vp Ip = Vs Is", "Power conserved"],
    ["Efficiency", "Efficiency = output / input x 100%", "Useful power fraction"],
    ["Mains supply", "240 V, 50 Hz in Kenya", "Domestic alternating supply"],
  ],
  "Transformer relationships",
);

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const physics11ExpandB: StrandSeed = {
  slug: "mechanics-energy-and-electrostatics",
  title: "Mechanics, Energy and Electrostatics",
  subStrands: [
    {
      slug: "motion-and-forces",
      title: "Motion and Forces",
      description:
        "Analyse motion using equations of motion, Newton's laws, momentum and impulse.",
      concepts: [
        makeConcept({
          slug: "kinematics-equations-of-motion-and-projectiles",
          title: "Kinematics: equations of motion and projectiles",
          summary:
            "Describe velocity and acceleration, apply the equations of motion for uniform acceleration and analyse projectile motion.",
          lesson: {
            objectives: [
              "Distinguish scalar and vector quantities in kinematics",
              "Apply the three equations of motion to uniformly accelerated motion",
              "Interpret velocity-time and distance-time graphs",
              "Analyse the horizontal and vertical components of projectile motion",
            ],
            explanation: [
              "Kinematics describes motion without considering its causes. Distance and speed are scalars, while displacement, velocity and acceleration are vectors. Average velocity is displacement divided by time, whereas average speed is total distance divided by total time. Acceleration is the rate of change of velocity, $a=\\frac{v-u}{t}$, measured in $\\text{m/s}^2$.",
              "For uniform acceleration there are three equations of motion: $v=u+at$, $s=ut+\\frac{1}{2}at^2$ and $v^2=u^2+2as$. These apply only when acceleration is constant. A velocity-time graph gives acceleration from its gradient and displacement from the area under the line; a distance-time graph gives velocity from its gradient.",
              "A projectile is an object launched into the air, such as a ball or a javelin. Its horizontal velocity stays constant while its vertical velocity changes at $g=9.81\\ \\text{m/s}^2$ due to gravity. The two components are independent, so the time of flight depends only on the vertical motion and the range depends on both components. Ignoring air resistance, a projectile follows a parabolic path.",
            ],
            keyFacts: [
              { title: "Acceleration", statement: "$a=\\frac{v-u}{t}$" },
              { title: "First equation", statement: "$v=u+at$" },
              { title: "Second equation", statement: "$s=ut+\\frac{1}{2}at^2$" },
              { title: "Third equation", statement: "$v^2=u^2+2as$" },
              { title: "Free fall", statement: "$g \\approx 9.81\\ \\text{m/s}^2$ downwards" },
            ],
            workedExample: {
              problem:
                "A car accelerates uniformly from rest at $2\\ \\text{m/s}^2$ for 10 s. Find its final velocity and distance travelled.",
              steps: [
                "$v=u+at=0+(2)(10)=20\\ \\text{m/s}$.",
                "$s=ut+\\frac{1}{2}at^2=0+\\frac{1}{2}(2)(10)^2=100\\ \\text{m}$.",
              ],
              answer: "v = 20 m/s; s = 100 m",
            },
            commonMistakes: [
              "Using distance where displacement is required — distance is always positive",
              "Forgetting that the equations of motion apply only to uniform acceleration",
              "Treating the horizontal and vertical components of a projectile as dependent",
              "Using diameter instead of radius in circular problems (link to circular motion strand)",
            ],
            realLifeLink:
              "Kenyan long-distance runners use pacing strategies based on velocity-time analysis, while javelin throwers and footballers rely on projectile motion to score or set records.",
            diagrams: [eomTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Acceleration",
              statement: "$a=\\frac{v-u}{t}$",
            },
            {
              kind: "formula",
              title: "Uniform acceleration equations",
              statement: "$v=u+at$, $s=ut+\\frac{1}{2}at^2$, $v^2=u^2+2as$",
            },
            {
              kind: "property",
              title: "Projectile components",
              statement:
                "Horizontal velocity is constant; vertical velocity changes by $g$.",
            },
          ],
          questions: [
            q1(
              "phys11b-kin-01",
              "foundation",
              "Velocity is defined as:",
              mcq(
                [
                  "Distance travelled per unit time",
                  "Displacement per unit time",
                  "Acceleration multiplied by time",
                  "Change in speed only",
                ],
                1,
              ),
              "Displacement per unit time",
              ["Velocity is displacement divided by time; it is a vector.", "Recall the definition of velocity."],
            ),
            q1(
              "phys11b-kin-02",
              "foundation",
              "Acceleration is the rate of change of:",
              mcq(["Distance", "Velocity", "Speed", "Time"], 1),
              "Velocity",
              ["Acceleration = change in velocity / time.", "Recall the definition of acceleration."],
            ),
            q1(
              "phys11b-kin-03",
              "foundation",
              "The SI unit of acceleration is:",
              mcq(["$\\text{m/s}$", "$\\text{m/s}^2$", "$\\text{m/s}^3$", "$\\text{kg m/s}$"], 1),
              "$\\text{m/s}^2$",
              ["Acceleration is velocity per time: (m/s)/s = m/s^2.", "Derive the unit from a = v/t."],
            ),
            q1(
              "phys11b-kin-04",
              "foundation",
              "On a velocity-time graph, the gradient represents:",
              mcq(
                ["Displacement", "Acceleration", "Distance travelled", "Speed"],
                1,
              ),
              "Acceleration",
              ["Gradient = rise/run = change in velocity / change in time = acceleration.", "Interpret the gradient of a v-t graph."],
            ),
            q1(
              "phys11b-kin-05",
              "foundation",
              "On a distance-time graph, the gradient represents:",
              mcq(["Speed", "Acceleration", "Time", "Force"], 0),
              "Speed",
              ["Gradient of distance-time graph = distance/time = speed.", "Recall graph interpretation."],
            ),
            q1(
              "phys11b-kin-06",
              "foundation",
              "State the first equation of motion for uniform acceleration.",
              text(["v = u + at", "v=u+at", "$v=u+at$"]),
              "$v=u+at$",
              ["Final velocity equals initial velocity plus acceleration times time.", "Recall the first equation of motion."],
            ),
            q1(
              "phys11b-kin-07",
              "foundation",
              "State the equation for displacement under uniform acceleration.",
              text(["s = ut + (1/2)at^2", "s=ut+0.5at^2", "s = ut + 1/2 at^2"]),
              "$s=ut+\\frac{1}{2}at^2$",
              ["Displacement equals u times t plus half a t squared.", "Recall the second equation of motion."],
            ),
            q1(
              "phys11b-kin-08",
              "foundation",
              "Which of the following is a vector quantity?",
              mcq(["Distance", "Speed", "Displacement", "Mass"], 2),
              "Displacement",
              ["Displacement has magnitude and direction.", "Identify the vector among scalars."],
            ),
            q1(
              "phys11b-kin-09",
              "foundation",
              "A lorry travels 300 m in 60 s at constant speed. Calculate its speed.",
              num(5, "m/s"),
              "5 m/s",
              ["speed = distance / time = 300 / 60 = 5 m/s.", "Apply speed = distance/time."],
            ),
            q1(
              "phys11b-kin-10",
              "foundation",
              "An object in free fall near the Earth's surface accelerates at approximately:",
              mcq(
                ["$9.81\\ \\text{m/s}^2$ upwards", "$9.81\\ \\text{m/s}^2$ downwards", "Zero", "$4.9\\ \\text{m/s}^2$"],
                1,
              ),
              "$9.81\\ \\text{m/s}^2$ downwards",
              ["Gravity pulls objects towards the centre of the Earth.", "Recall free-fall acceleration g."],
            ),
            q1(
              "phys11b-kin-11",
              "standard",
              "A car starts from rest and accelerates uniformly at $2\\ \\text{m/s}^2$ for 6 s. Find its final velocity.",
              num(12, "m/s"),
              "12 m/s",
              ["$v=u+at=0+(2)(6)=12\\ \\text{m/s}$.", "Apply v = u + at."],
            ),
            q1(
              "phys11b-kin-12",
              "standard",
              "A body moving at $10\\ \\text{m/s}$ accelerates at $3\\ \\text{m/s}^2$ for 4 s. Find the distance travelled.",
              num(64, "m"),
              "64 m",
              ["$s=ut+\\frac{1}{2}at^2=(10)(4)+\\frac{1}{2}(3)(16)=40+24=64\\ \\text{m}$.", "Apply s = ut + 1/2 at^2."],
            ),
            q1(
              "phys11b-kin-13",
              "standard",
              "A vehicle accelerates uniformly from $8\\ \\text{m/s}$ to $20\\ \\text{m/s}$ over 60 m. Find its acceleration.",
              num(2.8, "m/s^2", 0.01),
              "2.8 m/s^2",
              ["$v^2=u^2+2as \\Rightarrow a=\\frac{v^2-u^2}{2s}=\\frac{400-64}{120}=2.8\\ \\text{m/s}^2$.", "Apply v^2 = u^2 + 2as."],
            ),
            bq({
              key: "phys11b-kin-14",
              difficulty: "standard",
              prompt:
                "A motorcyclist accelerates uniformly from $6\\ \\text{m/s}$ to $18\\ \\text{m/s}$ in 4 s. (a) Calculate the acceleration. (b) Calculate the distance covered.",
              answer: num(48, "m"),
              finalAnswer: "(a) 3 m/s^2; (b) 48 m",
              steps: [
                ["$a=\\frac{v-u}{t}=\\frac{18-6}{4}=3\\ \\text{m/s}^2$", "Use a = (v - u)/t.", "M1"],
                ["Acceleration is $3\\ \\text{m/s}^2$", "State acceleration.", "A1"],
                ["$s=ut+\\frac{1}{2}at^2=(6)(4)+\\frac{1}{2}(3)(16)=24+24=48\\ \\text{m}$", "Apply s = ut + 1/2 at^2.", "M1"],
                ["Distance covered is $48\\ \\text{m}$", "State distance.", "A1"],
              ],
            }),
            q1(
              "phys11b-kin-15",
              "standard",
              "What does the area under a velocity-time graph represent?",
              text(["displacement", "distance travelled", "acceleration"]),
              "Displacement",
              ["Area under v-t graph = velocity x time = displacement.", "Recall graph interpretation."],
            ),
            q1(
              "phys11b-kin-16",
              "standard",
              "A horizontal straight line on a velocity-time graph represents:",
              mcq(
                ["Uniform acceleration", "Zero velocity", "Constant velocity", "Decreasing velocity"],
                2,
              ),
              "Constant velocity",
              ["Zero gradient means zero acceleration, so velocity is constant.", "Interpret a horizontal v-t line."],
            ),
            q1(
              "phys11b-kin-17",
              "standard",
              "For a projectile in flight, ignoring air resistance, the horizontal component of velocity is:",
              mcq(["Increasing", "Decreasing", "Constant", "Zero"], 2),
              "Constant",
              ["Only gravity acts vertically; no horizontal force changes horizontal velocity.", "Resolve projectile motion into components."],
            ),
            q1(
              "phys11b-kin-18",
              "standard",
              "A car travelling at $25\\ \\text{m/s}$ is brought to rest uniformly in 5 s. Find its deceleration.",
              num(5, "m/s^2"),
              "5 m/s^2",
              ["$a=\\frac{0-25}{5}=-5\\ \\text{m/s}^2$, so deceleration is $5\\ \\text{m/s}^2$.", "Deceleration is the magnitude of negative acceleration."],
            ),
            q1(
              "phys11b-kin-19",
              "standard",
              "Which velocity-time graph shape represents uniform acceleration from rest?",
              mcq(
                [
                  "Horizontal line at zero",
                  "Curve rising steeply then flattening",
                  "Straight line through the origin with positive gradient",
                  "Straight line with negative gradient",
                ],
                2,
              ),
              "Straight line through the origin with positive gradient",
              ["Uniform acceleration gives constant gradient; starting from rest means the line passes through the origin.", "Match graph shape to uniform acceleration."],
            ),
            bq({
              key: "phys11b-kin-20",
              difficulty: "standard",
              prompt:
                "A stone is dropped from rest from a cliff. Taking $g=10\\ \\text{m/s}^2$, find its velocity after 3 s and the height of the cliff.",
              answer: num(45, "m"),
              finalAnswer: "Velocity = 30 m/s; height = 45 m",
              steps: [
                ["$v=u+gt=0+(10)(3)=30\\ \\text{m/s}$", "Apply v = u + gt for free fall.", "M1"],
                ["Velocity after 3 s is $30\\ \\text{m/s}$", "State velocity.", "A1"],
                ["$s=\\frac{1}{2}gt^2=\\frac{1}{2}(10)(9)=45\\ \\text{m}$", "Apply s = 1/2 g t^2.", "M1"],
                ["Height of cliff is $45\\ \\text{m}$", "State height.", "A1"],
              ],
            }),
            q1(
              "phys11b-kin-21",
              "standard",
              "Which statement correctly distinguishes distance from displacement?",
              mcq(
                [
                  "Distance is a vector; displacement is a scalar",
                  "Distance is scalar and always positive; displacement is a vector and can be negative",
                  "Distance and displacement are always equal",
                  "Displacement is scalar; distance is a vector",
                ],
                1,
              ),
              "Distance is scalar and always positive; displacement is a vector and can be negative",
              ["Distance measures path length; displacement measures change in position with direction.", "Compare the two quantities."],
            ),
            q1(
              "phys11b-kin-22",
              "standard",
              "A body accelerates uniformly from rest to $20\\ \\text{m/s}$ in 10 s. Find the distance covered using average velocity.",
              num(100, "m"),
              "100 m",
              ["$v_{avg}=\\frac{u+v}{2}=10\\ \\text{m/s}$; $s=v_{avg}t=10\\times10=100\\ \\text{m}$.", "Use s = average velocity x time."],
            ),
            q1(
              "phys11b-kin-23",
              "standard",
              "State the third equation of motion.",
              text(["v^2 = u^2 + 2as", "v^2=u^2+2as"]),
              "$v^2=u^2+2as$",
              ["Final velocity squared equals initial velocity squared plus twice acceleration times displacement.", "Recall the third equation of motion."],
            ),
            bq({
              key: "phys11b-kin-24",
              difficulty: "advanced",
              prompt:
                "A cyclist accelerates uniformly from rest at $2\\ \\text{m/s}^2$ for 5 s, then continues at constant velocity for 10 s. Find the total distance travelled.",
              answer: num(125, "m"),
              finalAnswer: "125 m",
              steps: [
                ["Final velocity after 5 s: $v=at=(2)(5)=10\\ \\text{m/s}$", "Apply v = at for first stage.", "M1"],
                ["Distance in first stage: $s_1=\\frac{1}{2}at^2=\\frac{1}{2}(2)(25)=25\\ \\text{m}$", "Apply s = 1/2 a t^2.", "M1"],
                ["Distance in second stage: $s_2=vt=(10)(10)=100\\ \\text{m}$", "Use s = vt for constant velocity.", "M1"],
                ["Total distance $=25+100=125\\ \\text{m}$", "Add the two distances.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-kin-25",
              difficulty: "advanced",
              prompt:
                "A ball is thrown horizontally at $15\\ \\text{m/s}$ from a cliff 20 m high. Taking $g=10\\ \\text{m/s}^2$, find (a) the time of flight and (b) the horizontal range.",
              answer: num(30, "m"),
              finalAnswer: "(a) 2 s; (b) 30 m",
              steps: [
                ["Vertical motion: $h=\\frac{1}{2}gt^2 \\Rightarrow 20=\\frac{1}{2}(10)t^2 \\Rightarrow t=2\\ \\text{s}$", "Time of flight depends only on vertical motion.", "M1"],
                ["Time of flight is $2\\ \\text{s}$", "State time.", "A1"],
                ["Horizontal range $=v_x t=(15)(2)=30\\ \\text{m}$", "Range = horizontal velocity x time.", "M1"],
                ["Horizontal range is $30\\ \\text{m}$", "State range.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-kin-26",
              difficulty: "advanced",
              prompt:
                "A car travelling at $30\\ \\text{m/s}$ brakes uniformly and stops in 10 s. Find (a) the deceleration and (b) the stopping distance.",
              answer: num(150, "m"),
              finalAnswer: "(a) 3 m/s^2; (b) 150 m",
              steps: [
                ["$a=\\frac{0-30}{10}=-3\\ \\text{m/s}^2$, deceleration $=3\\ \\text{m/s}^2$", "Apply a = (v - u)/t.", "M1"],
                ["Deceleration is $3\\ \\text{m/s}^2$", "State deceleration.", "A1"],
                ["$s=\\frac{u+v}{2}t=\\frac{30+0}{2}\\times10=150\\ \\text{m}$", "Use s = average velocity x time.", "M1"],
                ["Stopping distance is $150\\ \\text{m}$", "State distance.", "A1"],
              ],
            }),
            q1(
              "phys11b-kin-27",
              "advanced",
              "Why are the three equations of motion not valid for non-uniform acceleration?",
              text([
                "they assume acceleration is constant",
                "they only work when velocity is constant",
                "they require motion in a circle",
                "they ignore displacement",
              ]),
              "They assume acceleration is constant",
              ["The equations are derived for uniform (constant) acceleration only.", "Identify the assumption behind the equations."],
            ),
          ],
        }),
        makeConcept({
          slug: "newtons-laws-momentum-and-impulse",
          title: "Newton's laws, momentum and impulse",
          summary:
            "Apply Newton's three laws of motion, analyse momentum, impulse and collisions, and explain conservation of momentum.",
          lesson: {
            objectives: [
              "State and apply Newton's three laws of motion",
              "Calculate momentum, impulse and resultant forces",
              "Apply the principle of conservation of momentum",
              "Explain recoil, collisions and rocket propulsion",
            ],
            explanation: [
              "Newton's first law (law of inertia) states that an object remains at rest or in uniform motion unless acted upon by a resultant force. Newton's second law states that the resultant force equals mass times acceleration, $F=ma$. Newton's third law states that for every action there is an equal and opposite reaction acting on a different body.",
              "Momentum is the product of mass and velocity, $p=mv$, and is measured in $\\text{kg m/s}$. Impulse is the product of force and time, $Ft$, and equals the change in momentum: $Ft=m(v-u)$. A large force acting for a short time can produce the same momentum change as a small force acting for a long time — this is why crumple zones and airbags reduce injury.",
              "The principle of conservation of momentum states that the total momentum of a system remains constant provided no external force acts on it. This explains collisions, recoil of guns and the motion of rockets, which push exhaust gases backwards and are pushed forwards by the reaction.",
            ],
            keyFacts: [
              { title: "Newton's second law", statement: "$F=ma$" },
              { title: "Momentum", statement: "$p=mv$" },
              { title: "Impulse", statement: "$Ft=m(v-u)$" },
              { title: "Conservation", statement: "Total momentum before = total momentum after" },
            ],
            workedExample: {
              problem:
                "A 1200 kg car moving at $15\\ \\text{m/s}$ is stopped by a braking force of 6000 N. Find the time taken to stop.",
              steps: [
                "$a=\\frac{F}{m}=\\frac{6000}{1200}=5\\ \\text{m/s}^2$ deceleration.",
                "$t=\\frac{u-v}{a}=\\frac{15-0}{5}=3\\ \\text{s}$.",
              ],
              answer: "3 s",
            },
            commonMistakes: [
              "Confusing mass and weight — mass is measured in kg, weight in N",
              "Thinking action and reaction forces act on the same body — they act on different bodies",
              "Using speed instead of velocity when calculating momentum (momentum is a vector)",
              "Forgetting that momentum is conserved only when no external force acts",
            ],
            realLifeLink:
              "Matatu drivers rely on friction for braking; seatbelts and airbags increase the time over which momentum changes, reducing the force on passengers during collisions.",
            diagrams: [momentumFlow],
          },
          principles: [
            {
              kind: "formula",
              title: "Newton's second law",
              statement: "$F=ma$",
            },
            { kind: "formula", title: "Momentum", statement: "$p=mv$" },
            {
              kind: "formula",
              title: "Impulse-momentum",
              statement: "$Ft=m(v-u)$",
            },
            {
              kind: "definition",
              title: "Conservation of momentum",
              statement: "Total momentum is constant when no external force acts.",
            },
          ],
          questions: [
            q1(
              "phys11b-dyn-01",
              "foundation",
              "Newton's first law of motion is also called the law of:",
              mcq(["Momentum", "Inertia", "Action-reaction", "Gravitation"], 1),
              "Inertia",
              ["The first law describes the tendency of objects to resist change in motion.", "Recall the name of the first law."],
            ),
            q1(
              "phys11b-dyn-02",
              "foundation",
              "Newton's second law of motion states that force equals:",
              mcq(["Mass x velocity", "Mass x acceleration", "Weight x time", "Momentum x distance"], 1),
              "Mass x acceleration",
              ["F = ma.", "Recall Newton's second law."],
            ),
            q1(
              "phys11b-dyn-03",
              "foundation",
              "Newton's third law states that action and reaction forces are:",
              mcq(
                [
                  "Equal, opposite and on the same body",
                  "Equal, opposite and on different bodies",
                  "Unequal and on different bodies",
                  "Always horizontal",
                ],
                1,
              ),
              "Equal, opposite and on different bodies",
              ["Action and reaction are equal, opposite and act on different objects.", "Recall Newton's third law."],
            ),
            q1(
              "phys11b-dyn-04",
              "foundation",
              "The SI unit of force is the:",
              mcq(["Joule", "Watt", "Newton", "Pascal"], 2),
              "Newton",
              ["1 N = 1 kg m/s^2.", "Recall the unit of force."],
            ),
            q1(
              "phys11b-dyn-05",
              "foundation",
              "Momentum is calculated as:",
              mcq(["$mv$", "$ma$", "$Fs$", "$\\frac{1}{2}mv^2$"], 0),
              "$p=mv$",
              ["Momentum = mass x velocity.", "Recall the momentum formula."],
            ),
            q1(
              "phys11b-dyn-06",
              "foundation",
              "The SI unit of momentum is:",
              mcq(["$\\text{N}$", "$\\text{J}$", "$\\text{kg m/s}$", "$\\text{W}$"], 2),
              "$\\text{kg m/s}$",
              ["p = mv has units kg x m/s.", "Derive the unit of momentum."],
            ),
            q1(
              "phys11b-dyn-07",
              "foundation",
              "Impulse is equal to:",
              mcq(
                ["Force x distance", "Change in momentum", "Mass x velocity squared", "Force x time squared"],
                1,
              ),
              "Change in momentum",
              ["Ft = m(v - u) = change in momentum.", "Recall the impulse-momentum relation."],
            ),
            q1(
              "phys11b-dyn-08",
              "foundation",
              "State Newton's second law of motion.",
              text([
                "force equals mass times acceleration",
                "the resultant force on an object is directly proportional to its acceleration",
                "F = ma",
              ]),
              "$F=ma$",
              ["F = ma is Newton's second law.", "State the second law."],
            ),
            q1(
              "phys11b-dyn-09",
              "foundation",
              "Frictional force acts in a direction that opposes:",
              mcq(["Gravity", "Relative motion", "Weight", "Pressure"], 1),
              "Relative motion",
              ["Friction opposes sliding or attempted sliding between surfaces.", "Recall the nature of friction."],
            ),
            q1(
              "phys11b-dyn-10",
              "foundation",
              "The resultant force acting on an object moving with constant velocity is:",
              mcq(["Maximum", "Zero", "Equal to its weight", "Increasing"], 1),
              "Zero",
              ["Constant velocity means no acceleration, so by F = ma the resultant force is zero.", "Apply Newton's second law."],
            ),
            q1(
              "phys11b-dyn-11",
              "standard",
              "A force of 20 N acts on a mass of 5 kg. Calculate the acceleration produced.",
              num(4, "m/s^2"),
              "4 m/s^2",
              ["$a=\\frac{F}{m}=\\frac{20}{5}=4\\ \\text{m/s}^2$.", "Apply F = ma."],
            ),
            q1(
              "phys11b-dyn-12",
              "standard",
              "A trolley of mass 4 kg moves at $6\\ \\text{m/s}$. Calculate its momentum.",
              num(24, "kg m/s"),
              "24 kg m/s",
              ["$p=mv=(4)(6)=24\\ \\text{kg m/s}$.", "Apply p = mv."],
            ),
            q1(
              "phys11b-dyn-13",
              "standard",
              "A force of 30 N acts for 0.4 s on an object. Calculate the impulse.",
              num(12, "N s"),
              "12 N s",
              ["Impulse $=Ft=(30)(0.4)=12\\ \\text{N s}$.", "Apply impulse = Ft."],
            ),
            q1(
              "phys11b-dyn-14",
              "standard",
              "State the principle of conservation of momentum.",
              text([
                "total momentum before a collision equals total momentum after, provided no external force acts",
                "momentum is always conserved",
                "the momentum of each object is conserved separately",
              ]),
              "Total momentum is conserved when no external force acts",
              ["Total momentum of an isolated system is constant.", "Recall the conservation principle."],
            ),
            bq({
              key: "phys11b-dyn-15",
              difficulty: "standard",
              prompt:
                "Two forces act on a crate: 15 N to the east and 6 N to the west. Find the magnitude and direction of the resultant force.",
              answer: text(["9 N east", "9N east", "9 newtons east"]),
              finalAnswer: "9 N east",
              steps: [
                ["Forces in opposite directions: resultant $=15-6=9\\ \\text{N}$", "Subtract opposing forces.", "M1"],
                ["The larger force is eastward, so resultant is $9\\ \\text{N}$ east", "State magnitude and direction.", "A1"],
              ],
            }),
            q1(
              "phys11b-dyn-16",
              "standard",
              "If the mass of a moving object doubles while its velocity stays the same, its momentum:",
              mcq(["Halves", "Doubles", "Stays the same", "Quadruples"], 1),
              "Doubles",
              ["p = mv is directly proportional to mass.", "Analyse the effect of doubling mass."],
            ),
            q1(
              "phys11b-dyn-17",
              "standard",
              "A resultant force of 90 N produces an acceleration of $6\\ \\text{m/s}^2$. Find the mass of the object.",
              num(15, "kg"),
              "15 kg",
              ["$m=\\frac{F}{a}=\\frac{90}{6}=15\\ \\text{kg}$.", "Rearrange F = ma."],
            ),
            q1(
              "phys11b-dyn-18",
              "standard",
              "Deceleration is best described as:",
              mcq(
                ["Acceleration in the direction of motion",
                  "Negative acceleration",
                  "Zero acceleration",
                  "Acceleration due to gravity only"],
                1,
              ),
              "Negative acceleration",
              ["Deceleration is acceleration opposite to the direction of velocity, i.e. negative.", "Define deceleration."],
            ),
            bq({
              key: "phys11b-dyn-19",
              difficulty: "standard",
              prompt:
                "A 50 kg sprinter accelerates uniformly from rest to $10\\ \\text{m/s}$ in 5 s. Calculate the average resultant force acting on the sprinter.",
              answer: num(100, "N"),
              finalAnswer: "100 N",
              steps: [
                ["$a=\\frac{v-u}{t}=\\frac{10-0}{5}=2\\ \\text{m/s}^2$", "Find acceleration first.", "M1"],
                ["$F=ma=(50)(2)=100\\ \\text{N}$", "Apply F = ma.", "M1"],
                ["Average resultant force is $100\\ \\text{N}$", "State the force.", "A1"],
              ],
            }),
            q1(
              "phys11b-dyn-20",
              "standard",
              "Which of the following is a vector quantity?",
              mcq(["Mass", "Time", "Momentum", "Energy"], 2),
              "Momentum",
              ["Momentum has both magnitude and direction (p = mv).", "Identify the vector quantity."],
            ),
            bq({
              key: "phys11b-dyn-21",
              difficulty: "advanced",
              prompt:
                "A 2 kg trolley moving at $5\\ \\text{m/s}$ collides with a stationary 3 kg trolley and the two stick together. Find the common velocity after the collision.",
              answer: num(2, "m/s"),
              finalAnswer: "2 m/s",
              steps: [
                ["Momentum before: $(2)(5)+(3)(0)=10\\ \\text{kg m/s}$", "Calculate total initial momentum.", "M1"],
                ["After collision total mass $=5\\ \\text{kg}$; $10=(5)v$", "Apply conservation of momentum.", "M1"],
                ["$v=\\frac{10}{5}=2\\ \\text{m/s}$", "Solve for v.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-dyn-22",
              difficulty: "advanced",
              prompt:
                "A 1500 N force acts on a 600 kg vehicle for 0.5 s, changing its velocity. Calculate the change in velocity.",
              answer: num(1.25, "m/s"),
              finalAnswer: "1.25 m/s",
              steps: [
                ["Impulse $=Ft=(1500)(0.5)=750\\ \\text{N s}$", "Calculate impulse.", "M1"],
                ["$\\Delta v=\\frac{Ft}{m}=\\frac{750}{600}=1.25\\ \\text{m/s}$", "Use Ft = m(v - u).", "M1"],
                ["Change in velocity is $1.25\\ \\text{m/s}$", "State the answer.", "A1"],
              ],
            }),
            q1(
              "phys11b-dyn-23",
              "advanced",
              "In a collision between two identical balls, if one is initially at rest, after an elastic collision:",
              mcq(
                [
                  "The moving ball stops and the stationary ball moves with its original velocity",
                  "Both balls move together",
                  "Both balls stop",
                  "The moving ball speeds up",
                ],
                0,
              ),
              "The moving ball stops and the stationary ball moves with its original velocity",
              ["In an elastic collision of equal masses, velocities are exchanged.", "Recall elastic collision behaviour."],
            ),
            bq({
              key: "phys11b-dyn-24",
              difficulty: "advanced",
              prompt:
                "Explain how a person is able to walk forward on the ground using Newton's laws of motion.",
              answer: text([
                "the foot pushes backward on the ground; by Newton's third law the ground pushes the foot forward; the forward force on the person produces acceleration",
                "action-reaction between foot and ground produces forward motion",
              ]),
              finalAnswer: "The foot pushes the ground backwards; the ground pushes the foot forwards (Newton's third law), propelling the person forward.",
              steps: [
                ["Identify the action-reaction pair between foot and ground", "Newton's third law.", "M1"],
                ["Explain that the forward reaction force accelerates the person", "Link to Newton's second law.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "work-energy-and-thermal-physics",
      title: "Work, Energy and Thermal Physics",
      description:
        "Apply the work-energy-power relationships and analyse heat transfer and temperature.",
      concepts: [
        makeConcept({
          slug: "work-energy-and-power",
          title: "Work, energy and power",
          summary:
            "Calculate work done, kinetic and potential energy, power and efficiency, and apply the principle of conservation of energy.",
          lesson: {
            objectives: [
              "Calculate work done by a force",
              "Distinguish kinetic energy, gravitational potential energy and other forms of energy",
              "Calculate power and efficiency",
              "Apply conservation of energy to falling objects and machines",
            ],
            explanation: [
              "Work is done when a force moves through a distance in the direction of the force: $W=Fs$, measured in joules (1 J = 1 N m). No work is done if the force is perpendicular to the displacement or if there is no displacement. Energy is the capacity to do work and exists in many forms — kinetic ($KE=\\frac{1}{2}mv^2$), gravitational potential ($PE=mgh$), heat, sound, electrical and chemical.",
              "The principle of conservation of energy states that energy cannot be created or destroyed, only transformed from one form to another. When an object falls, gravitational potential energy is converted into kinetic energy (ignoring air resistance). Power is the rate of doing work or transferring energy, $P=\\frac{W}{t}$, measured in watts. Efficiency is the ratio of useful output energy or power to input energy or power, expressed as a percentage.",
              "Machines such as engines, cranes and generators transform energy from one form to another. Real machines always have some energy losses, usually to heat and sound, so their efficiency is always less than 100%. Understanding these relationships allows engineers to design more efficient systems.",
            ],
            keyFacts: [
              { title: "Work", statement: "$W=Fs$" },
              { title: "Kinetic energy", statement: "$KE=\\frac{1}{2}mv^2$" },
              { title: "Potential energy", statement: "$PE=mgh$" },
              { title: "Power", statement: "$P=\\frac{W}{t}$" },
              { title: "Efficiency", statement: "$\\frac{\\text{useful output}}{\\text{total input}}\\times100\\%$" },
            ],
            workedExample: {
              problem:
                "A crane lifts a 500 kg load through 12 m. Calculate the work done against gravity ($g=10\\ \\text{m/s}^2$).",
              steps: [
                "$W=mgh=(500)(10)(12)=60000\\ \\text{J}$.",
              ],
              answer: "60000 J (60 kJ)",
            },
            commonMistakes: [
              "Using mass instead of weight when calculating work against gravity — work = mgh uses weight implicitly",
              "Forgetting that work done is zero when force is perpendicular to displacement",
              "Confusing power with energy — power is energy per unit time",
              "Thinking efficiency can exceed 100% — losses always reduce efficiency below 100%",
            ],
            realLifeLink:
              "Kenya's tea factories use energy-efficient machinery; solar water heaters and biogas plants demonstrate energy transformation and conservation in everyday life.",
            diagrams: [energyTable],
          },
          principles: [
            { kind: "formula", title: "Work", statement: "$W=Fs$" },
            {
              kind: "formula",
              title: "Kinetic energy",
              statement: "$KE=\\frac{1}{2}mv^2$",
            },
            { kind: "formula", title: "Potential energy", statement: "$PE=mgh$" },
            { kind: "formula", title: "Power", statement: "$P=\\frac{W}{t}$" },
            {
              kind: "definition",
              title: "Conservation of energy",
              statement: "Energy is transformed, never created or destroyed.",
            },
          ],
          questions: [
            q1(
              "phys11b-wep-01",
              "foundation",
              "Work done is calculated as:",
              mcq(["$F/t$", "$Fs$", "$mv$", "$\\frac{F}{s}$"], 1),
              "$W=Fs$",
              ["Work = force x distance moved in the direction of the force.", "Recall the work formula."],
            ),
            q1(
              "phys11b-wep-02",
              "foundation",
              "The SI unit of work is the:",
              mcq(["Newton", "Watt", "Joule", "Pascal"], 2),
              "Joule",
              ["1 J = 1 N m.", "Recall the unit of work/energy."],
            ),
            q1(
              "phys11b-wep-03",
              "foundation",
              "Kinetic energy is given by:",
              mcq(["$mv$", "$\\frac{1}{2}mv^2$", "$mgh$", "$Fs$"], 1),
              "$KE=\\frac{1}{2}mv^2$",
              ["KE depends on mass and speed squared.", "Recall the KE formula."],
            ),
            q1(
              "phys11b-wep-04",
              "foundation",
              "Gravitational potential energy near Earth's surface is:",
              mcq(["$\\frac{1}{2}mv^2$", "$mv$", "$mgh$", "$Ft$"], 2),
              "$PE=mgh$",
              ["PE = mass x g x height.", "Recall the PE formula."],
            ),
            q1(
              "phys11b-wep-05",
              "foundation",
              "Power is defined as:",
              mcq(["Force x distance", "Energy per unit time", "Mass x velocity", "Work x time"], 1),
              "Energy per unit time",
              ["Power = work done / time taken = W/t.", "Recall the definition of power."],
            ),
            q1(
              "phys11b-wep-06",
              "foundation",
              "State the principle of conservation of energy.",
              text([
                "energy cannot be created or destroyed, only transformed from one form to another",
                "energy is always lost",
                "energy can be created by machines",
              ]),
              "Energy is transformed, never created or destroyed",
              ["The total energy of an isolated system remains constant.", "Recall conservation of energy."],
            ),
            q1(
              "phys11b-wep-07",
              "foundation",
              "Work done by a force is zero when:",
              mcq(
                ["The force and displacement are parallel",
                  "The force is perpendicular to the displacement or there is no displacement",
                  "The object is heavy",
                  "The force is large"],
                1,
              ),
              "The force is perpendicular to the displacement or there is no displacement",
              ["W = Fs cos(theta); theta = 90° gives W = 0.", "Recall the condition for zero work."],
            ),
            q1(
              "phys11b-wep-08",
              "foundation",
              "Which of the following is a form of kinetic energy?",
              mcq(["A stretched elastic band", "A moving matatu", "Water in a dam", "Food in a store"], 1),
              "A moving matatu",
              ["Kinetic energy is energy of motion.", "Identify kinetic energy."],
            ),
            q1(
              "phys11b-wep-09",
              "foundation",
              "One joule is defined as:",
              mcq(
                ["One newton per metre",
                  "Work done by a force of one newton through one metre",
                  "One watt per second",
                  "Energy of one kilogram"],
                1,
              ),
              "Work done by a force of one newton through one metre",
              ["1 J = 1 N x 1 m.", "Recall the definition of a joule."],
            ),
            q1(
              "phys11b-wep-10",
              "foundation",
              "The SI unit of power is the:",
              mcq(["Joule", "Newton", "Watt", "Volt"], 2),
              "Watt",
              ["1 W = 1 J/s.", "Recall the unit of power."],
            ),
            q1(
              "phys11b-wep-11",
              "standard",
              "A force of 50 N pushes a box through 4 m in the direction of the force. Calculate the work done.",
              num(200, "J"),
              "200 J",
              ["$W=Fs=(50)(4)=200\\ \\text{J}$.", "Apply W = Fs."],
            ),
            q1(
              "phys11b-wep-12",
              "standard",
              "A 2 kg ball moves at $12\\ \\text{m/s}$. Calculate its kinetic energy.",
              num(144, "J"),
              "144 J",
              ["$KE=\\frac{1}{2}mv^2=\\frac{1}{2}(2)(144)=144\\ \\text{J}$.", "Apply KE = 1/2 mv^2."],
            ),
            q1(
              "phys11b-wep-13",
              "standard",
              "A 5 kg bag is raised through 8 m. Taking $g=10\\ \\text{m/s}^2$, find the gain in potential energy.",
              num(400, "J"),
              "400 J",
              ["$PE=mgh=(5)(10)(8)=400\\ \\text{J}$.", "Apply PE = mgh."],
            ),
            q1(
              "phys11b-wep-14",
              "standard",
              "A machine does 900 J of work in 45 s. Calculate its power.",
              num(20, "W"),
              "20 W",
              ["$P=\\frac{W}{t}=\\frac{900}{45}=20\\ \\text{W}$.", "Apply P = W/t."],
            ),
            bq({
              key: "phys11b-wep-15",
              difficulty: "standard",
              prompt:
                "A motor is rated at 500 W input power and delivers 400 W of useful output power. Calculate its efficiency.",
              answer: num(80, "%"),
              finalAnswer: "80%",
              steps: [
                ["Efficiency $=\\frac{\\text{useful output}}{\\text{input}}\\times100\\%$", "Recall the efficiency formula.", "M1"],
                ["$\\frac{400}{500}\\times100\\%=80\\%$", "Substitute values and calculate.", "A1"],
              ],
            }),
            q1(
              "phys11b-wep-16",
              "standard",
              "Which sequence correctly describes the energy transformation when an object falls freely?",
              mcq(
                ["Kinetic to potential", "Potential to kinetic", "Heat to sound", "Chemical to electrical"],
                1,
              ),
              "Potential to kinetic",
              ["As height decreases PE falls and KE rises.", "Track energy transformation during a fall."],
            ),
            q1(
              "phys11b-wep-17",
              "standard",
              "If the speed of a moving object doubles, its kinetic energy becomes:",
              mcq(["The same", "Twice", "Four times", "Half"], 2),
              "Four times",
              ["KE is proportional to v^2; doubling v gives 4 times KE.", "Analyse the v^2 dependence."],
            ),
            bq({
              key: "phys11b-wep-18",
              difficulty: "standard",
              prompt:
                "A resultant force does 300 J of work on an object, increasing its kinetic energy by 300 J. State the work-energy principle demonstrated and explain what happens to the remaining energy.",
              answer: text([
                "net work done equals change in kinetic energy; energy is conserved — other forms (heat, sound) may carry the rest",
                "work-energy theorem: W = change in KE; energy is transformed not destroyed",
              ]),
              finalAnswer: "The work-energy theorem states net work = change in KE; energy is conserved through transformations to heat, sound etc.",
              steps: [
                ["Identify that work done equals change in kinetic energy", "State the work-energy theorem.", "B1"],
                ["Explain energy is transformed, not lost — e.g. heat and sound", "Apply conservation of energy.", "A1"],
              ],
            }),
            q1(
              "phys11b-wep-19",
              "standard",
              "A 0.5 kg stone moves at $20\\ \\text{m/s}$. Calculate its kinetic energy.",
              num(100, "J"),
              "100 J",
              ["$KE=\\frac{1}{2}(0.5)(20)^2=\\frac{1}{2}(0.5)(400)=100\\ \\text{J}$.", "Apply KE = 1/2 mv^2."],
            ),
            q1(
              "phys11b-wep-20",
              "standard",
              "Which factor does NOT affect the kinetic energy of an object?",
              mcq(
                ["Its mass",
                  "Its speed",
                  "Its temperature",
                  "Its velocity"],
                2,
              ),
              "Its temperature",
              ["KE = 1/2 mv^2 depends on mass and speed only.", "Identify the irrelevant factor."],
            ),
            bq({
              key: "phys11b-wep-21",
              difficulty: "advanced",
              prompt:
                "A 2 kg mass is dropped from a height of 20 m. Taking $g=10\\ \\text{m/s}^2$, find (a) its potential energy at the top and (b) its kinetic energy just before hitting the ground.",
              answer: num(400, "J"),
              finalAnswer: "(a) 400 J; (b) 400 J",
              steps: [
                ["$PE=mgh=(2)(10)(20)=400\\ \\text{J}$", "Calculate PE at top.", "M1"],
                ["Potential energy at top is $400\\ \\text{J}$", "State PE.", "A1"],
                ["By conservation of energy all PE converts to KE, so $KE=400\\ \\text{J}$", "Apply conservation of energy.", "M1"],
                ["Kinetic energy just before impact is $400\\ \\text{J}$", "State KE.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-wep-22",
              difficulty: "advanced",
              prompt:
                "A car of mass 800 kg travels at $25\\ \\text{m/s}$. Calculate its kinetic energy and the work that must be done to stop it.",
              answer: num(250000, "J"),
              finalAnswer: "250000 J (250 kJ)",
              steps: [
                ["$KE=\\frac{1}{2}mv^2=\\frac{1}{2}(800)(625)=250000\\ \\text{J}$", "Calculate KE.", "M1"],
                ["Kinetic energy is $250000\\ \\text{J}$", "State KE.", "A1"],
                ["Work to stop = KE to remove = $250000\\ \\text{J}$", "Work done equals KE removed.", "M1"],
                ["Work required is $250000\\ \\text{J}$", "State work.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-wep-23",
              difficulty: "advanced",
              prompt:
                "A motor develops 60 kW of power to move a load. If the motor runs for 2 minutes, calculate the energy output in joules.",
              answer: num(7200000, "J"),
              finalAnswer: "7200000 J (7.2 MJ)",
              steps: [
                ["Convert time: $2\\ \\text{min}=120\\ \\text{s}$; power $=60\\ \\text{kW}=60000\\ \\text{W}$", "Convert units first.", "M1"],
                ["$E=Pt=(60000)(120)=7200000\\ \\text{J}$", "Apply E = Pt.", "M1"],
                ["Energy output is $7200000\\ \\text{J}$", "State the energy.", "A1"],
              ],
            }),
            q1(
              "phys11b-wep-24",
              "advanced",
              "Gravitational potential energy is described as 'relative' because:",
              mcq(
                [
                  "It depends on the chosen zero level",
                  "It is always zero",
                  "It depends only on mass",
                  "It cannot be measured",
                ],
                0,
              ),
              "It depends on the chosen zero level",
              ["PE = mgh is measured relative to an arbitrary reference level.", "Explain relativity of PE."],
            ),
          ],
        }),
        makeConcept({
          slug: "heat-temperature-and-thermal-physics",
          title: "Heat, temperature and thermal physics",
          summary:
            "Distinguish heat from temperature, apply specific heat capacity and latent heat, and analyse the three modes of heat transfer.",
          lesson: {
            objectives: [
              "Distinguish temperature from heat",
              "Apply Q = mcΔθ and Q = mL in calculations",
              "Convert between Celsius and Kelvin",
              "Explain conduction, convection and radiation",
            ],
            explanation: [
              "Temperature is a measure of the average kinetic energy of the particles of a substance, measured with a thermometer in degrees Celsius or Kelvin (K = °C + 273). Heat is the transfer of thermal energy from a hotter body to a colder body due to a temperature difference — heat flows spontaneously from hot to cold until thermal equilibrium is reached.",
              "When heat is supplied to a substance, it may raise its temperature or change its state. The heat needed to raise temperature is $Q=mc\\Delta\\theta$, where $c$ is specific heat capacity in $\\text{J/kg/K}$. The heat needed to change state at constant temperature is $Q=mL$, where $L$ is specific latent heat in $\\text{J/kg}$. During a change of state, temperature remains constant while energy breaks or forms bonds between particles.",
              "Heat transfers by three modes. Conduction occurs through vibrating particles and free electrons, mainly in solids (metals are good conductors). Convection occurs in fluids where warmer, less dense regions rise and cooler, denser regions sink. Radiation transfers heat as infrared waves, needs no medium, travels at the speed of light and is best emitted and absorbed by dark, matt surfaces. Vacuum flasks and thermos flasks reduce all three modes.",
            ],
            keyFacts: [
              { title: "Temperature", statement: "Measure of average particle KE" },
              { title: "Kelvin conversion", statement: "$K = °C + 273$" },
              { title: "Specific heat", statement: "$Q=mc\\Delta\\theta$" },
              { title: "Latent heat", statement: "$Q=mL$" },
              {
                title: "Heat transfer modes",
                statement: "Conduction, convection, radiation",
              },
            ],
            workedExample: {
              problem:
                "Calculate the heat needed to raise the temperature of 2 kg of water by 15 °C. (Specific heat capacity of water = 4200 J/kg/K)",
              steps: [
                "$Q=mc\\Delta\\theta=(2)(4200)(15)=126000\\ \\text{J}$.",
              ],
              answer: "126000 J (126 kJ)",
            },
            commonMistakes: [
              "Confusing temperature with heat — temperature is a property, heat is energy transfer",
              "Forgetting to convert Celsius to Kelvin in gas-law problems",
              "Thinking temperature changes during melting/boiling — it stays constant",
              "Believing convection can occur in solids — it requires a fluid",
            ],
            realLifeLink:
              "Kenyan households use solar water heaters (radiation), pressure cookers (raised boiling point) and vacuum flasks (reduced heat transfer) based on these principles.",
            diagrams: [heatTable],
          },
          principles: [
            { kind: "formula", title: "Heat capacity equation", statement: "$Q=mc\\Delta\\theta$" },
            { kind: "formula", title: "Latent heat equation", statement: "$Q=mL$" },
            {
              kind: "property",
              title: "Kelvin scale",
              statement: "$K = °C + 273$; absolute zero = -273 °C",
            },
            {
              kind: "definition",
              title: "Modes of heat transfer",
              statement: "Conduction, convection and radiation.",
            },
          ],
          questions: [
            q1(
              "phys11b-heat-01",
              "foundation",
              "Temperature is a measure of the:",
              mcq(
                ["Total heat content",
                  "Average kinetic energy of particles",
                  "Amount of matter",
                  "Weight of particles"],
                1,
              ),
              "Average kinetic energy of particles",
              ["Higher temperature means faster average particle motion.", "Define temperature."],
            ),
            q1(
              "phys11b-heat-02",
              "foundation",
              "Heat is best defined as:",
              mcq(
                ["The temperature of a body",
                  "Energy transferred due to a temperature difference",
                  "The total energy of particles",
                  "A form of light"],
                1,
              ),
              "Energy transferred due to a temperature difference",
              ["Heat flows from hot to cold bodies.", "Define heat."],
            ),
            q1(
              "phys11b-heat-03",
              "foundation",
              "Convert 27 °C to kelvin.",
              num(300, "K"),
              "300 K",
              ["$K=°C+273=27+273=300\\ \\text{K}$.", "Apply K = °C + 273."],
            ),
            q1(
              "phys11b-heat-04",
              "foundation",
              "Specific heat capacity is the heat needed to raise the temperature of:",
              mcq(
                ["1 kg by 1 K",
                  "1 g by 1 °C",
                  "Any mass by 100 K",
                  "1 kg by 100 K"],
                0,
              ),
              "1 kg by 1 K",
              ["c is heat per kg per kelvin.", "Recall the definition of c."],
            ),
            q1(
              "phys11b-heat-05",
              "foundation",
              "Latent heat is the heat needed to:",
              mcq(
                ["Raise temperature without changing state",
                  "Change state without changing temperature",
                  "Boil water only",
                  "Melt ice only"],
                1,
              ),
              "Change state without changing temperature",
              ["Latent heat changes state at constant temperature.", "Recall the definition of latent heat."],
            ),
            q1(
              "phys11b-heat-06",
              "foundation",
              "Which of the following is NOT a mode of heat transfer?",
              mcq(["Conduction", "Convection", "Radiation", "Condensation"], 3),
              "Condensation",
              ["Conduction, convection and radiation are the three modes.", "List the modes of heat transfer."],
            ),
            q1(
              "phys11b-heat-07",
              "foundation",
              "Which material is the best conductor of heat?",
              mcq(["Wood", "Plastic", "Copper", "Rubber"], 2),
              "Copper",
              ["Metals have free electrons that carry heat quickly.", "Compare conductors and insulators."],
            ),
            q1(
              "phys11b-heat-08",
              "foundation",
              "A vacuum flask reduces heat loss mainly by:",
              mcq(
                ["Adding more air",
                  "Eliminating conduction, convection and reducing radiation",
                  "Making the walls thicker only",
                  "Using colour to absorb heat"],
                1,
              ),
              "Eliminating conduction, convection and reducing radiation",
              ["Vacuum stops conduction/convection; silvered surfaces reduce radiation.", "Explain vacuum flask design."],
            ),
            q1(
              "phys11b-heat-09",
              "foundation",
              "Spontaneous heat transfer occurs:",
              mcq(
                ["From cold to hot",
                  "From hot to cold",
                  "Only in solids",
                  "Only during the day"],
                1,
              ),
              "From hot to cold",
              ["Heat flows down the temperature gradient.", "Recall the direction of heat flow."],
            ),
            q1(
              "phys11b-heat-10",
              "foundation",
              "Which mode of heat transfer does NOT require a medium?",
              mcq(["Conduction", "Convection", "Radiation", "All three"], 2),
              "Radiation",
              ["Radiation travels as electromagnetic waves through space.", "Identify the medium-free mode."],
            ),
            q1(
              "phys11b-heat-11",
              "standard",
              "Calculate the heat required to raise the temperature of 1 kg of water by 5 K. (c = 4200 J/kg/K)",
              num(21000, "J"),
              "21000 J",
              ["$Q=mc\\Delta\\theta=(1)(4200)(5)=21000\\ \\text{J}$.", "Apply Q = mcΔθ."],
            ),
            q1(
              "phys11b-heat-12",
              "standard",
              "Calculate the heat needed to melt 0.2 kg of ice at 0 °C. (Specific latent heat of fusion of ice = 336000 J/kg)",
              num(67200, "J"),
              "67200 J",
              ["$Q=mL=(0.2)(336000)=67200\\ \\text{J}$.", "Apply Q = mL."],
            ),
            q1(
              "phys11b-heat-13",
              "standard",
              "Convert 100 °C to kelvin.",
              num(373, "K"),
              "373 K",
              ["$K=100+273=373\\ \\text{K}$.", "Apply K = °C + 273."],
            ),
            q1(
              "phys11b-heat-14",
              "standard",
              "Explain why metals are good conductors of heat.",
              text([
                "they contain free electrons that carry thermal energy quickly",
                "metals have free electrons which transfer heat by collision",
              ]),
              "Metals contain free electrons that rapidly transfer thermal energy",
              ["Free electrons in metals carry heat efficiently.", "Explain metallic conduction."],
            ),
            q1(
              "phys11b-heat-15",
              "standard",
              "Convection can occur only in:",
              mcq(["Solids", "Fluids (liquids and gases)", "Metals only", "Vacuum"], 1),
              "Fluids (liquids and gases)",
              ["Convection needs a fluid that can flow.", "Identify the requirement for convection."],
            ),
            q1(
              "phys11b-heat-16",
              "standard",
              "Which surface is the best emitter and absorber of heat radiation?",
              mcq(
                ["Shiny white",
                  "Black and matt",
                  "Shiny silver",
                  "Transparent glass"],
                1,
              ),
              "Black and matt",
              ["Dark, rough surfaces emit and absorb radiation best.", "Recall radiation surface properties."],
            ),
            bq({
              key: "phys11b-heat-17",
              difficulty: "standard",
              prompt:
                "During melting of ice, the temperature stays at 0 °C even though heat is supplied. Explain this observation.",
              answer: text([
                "the heat supplied is used to break bonds between particles (change of state), not to raise kinetic energy",
                "latent heat is absorbed during state change while temperature remains constant",
              ]),
              finalAnswer: "The heat supplied is latent heat used to change state, so temperature stays constant during melting.",
              steps: [
                ["Identify that a change of state is occurring", "Recognise melting.", "B1"],
                ["Explain heat is used to overcome intermolecular bonds, not raise temperature", "Apply latent heat concept.", "A1"],
              ],
            }),
            q1(
              "phys11b-heat-18",
              "standard",
              "A substance absorbs 8400 J of heat when its temperature rises by 10 K. If its mass is 2 kg, find its specific heat capacity.",
              num(420, "J/kg/K"),
              "420 J/kg/K",
              ["$c=\\frac{Q}{m\\Delta\\theta}=\\frac{8400}{(2)(10)}=420\\ \\text{J/kg/K}$.", "Rearrange Q = mcΔθ."],
            ),
            q1(
              "phys11b-heat-19",
              "standard",
              "Which surface is the worst absorber of heat radiation?",
              mcq(["Black matt", "Dark red", "Shiny white", "Rough brown"], 2),
              "Shiny white",
              ["Light, shiny surfaces reflect radiation and absorb poorly.", "Compare absorbing surfaces."],
            ),
            q1(
              "phys11b-heat-20",
              "standard",
              "A pressure cooker cooks food faster mainly because:",
              mcq(
                ["It increases the flame temperature",
                  "It raises the boiling point of water",
                  "It reduces the mass of food",
                  "It creates a vacuum"],
                1,
              ),
              "It raises the boiling point of water",
              ["Higher pressure raises boiling point, so water gets hotter.", "Explain the pressure cooker principle."],
            ),
            bq({
              key: "phys11b-heat-21",
              difficulty: "advanced",
              prompt:
                "Calculate the total heat needed to melt 0.5 kg of ice at 0 °C and then raise the temperature of the resulting water to 20 °C. (L_f = 336000 J/kg; c = 4200 J/kg/K)",
              answer: num(210000, "J"),
              finalAnswer: "210000 J (210 kJ)",
              steps: [
                ["Heat to melt: $Q_1=mL=(0.5)(336000)=168000\\ \\text{J}$", "Calculate latent heat.", "M1"],
                ["Heat to raise temp: $Q_2=mc\\Delta\\theta=(0.5)(4200)(20)=42000\\ \\text{J}$", "Calculate sensible heat.", "M1"],
                ["Total $Q=168000+42000=210000\\ \\text{J}$", "Add both contributions.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-heat-22",
              difficulty: "advanced",
              prompt:
                "0.5 kg of water at 80 °C is mixed with 1.5 kg of water at 20 °C in an insulated container. Find the final temperature of the mixture.",
              answer: num(35, "°C"),
              finalAnswer: "35 °C",
              steps: [
                ["Heat lost by hot water = heat gained by cold water", "Apply energy conservation.", "M1"],
                ["$(0.5)(80-T)=(1.5)(T-20)$", "Set heat lost equal to heat gained.", "M1"],
                ["$40-0.5T=1.5T-30 \\Rightarrow 70=2T \\Rightarrow T=35\\ \\text{°C}$", "Solve for T.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-heat-23",
              difficulty: "advanced",
              prompt:
                "A metal block and a wooden block at the same temperature feel different to the touch. Explain this observation.",
              answer: text([
                "metal conducts heat away from the skin faster than wood, so it feels colder",
                "the metal conducts heat more rapidly, drawing energy from the hand",
              ]),
              finalAnswer: "Metal conducts heat away from the hand faster, so it feels colder even at the same temperature.",
              steps: [
                ["Identify that both blocks are at the same temperature", "Temperature equality.", "B1"],
                ["Explain the rate of heat conduction from skin differs", "Link conductivity to sensation.", "A1"],
              ],
            }),
            q1(
              "phys11b-heat-24",
              "advanced",
              "A solar water heater mainly uses which modes of heat transfer?",
              mcq(
                ["Conduction only",
                  "Radiation from the Sun and conduction through pipes",
                  "Convection only",
                  "All three equally"],
                1,
              ),
              "Radiation from the Sun and conduction through pipes",
              ["Sunlight arrives by radiation; heat moves through metal pipes by conduction.", "Identify the relevant modes."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "electrostatics-and-alternating-current",
      title: "Electrostatics and Alternating Current",
      description:
        "Analyse electric charge, fields, capacitors and the operation of transformers and AC supplies.",
      concepts: [
        makeConcept({
          slug: "electrostatics-fields-and-capacitors",
          title: "Electrostatics, electric fields and capacitors",
          summary:
            "Apply Coulomb's law, describe electric fields and potential, and analyse capacitors and stored energy.",
          lesson: {
            objectives: [
              "Describe the behaviour of electric charges",
              "Apply Coulomb's law to point charges",
              "Describe electric field strength and field lines",
              "Explain capacitance, dielectrics and stored energy",
            ],
            explanation: [
              "Electric charge exists in two types, positive and negative, measured in coulombs. Like charges repel and unlike charges attract. Charge is quantised — the smallest unit is the electron charge, about $1.6\\times10^{-19}\\ \\text{C}$. Charges can be transferred by friction, contact or induction; earthing removes excess charge.",
              "Coulomb's law gives the force between two point charges: $F=\\frac{kq_1q_2}{r^2}$, where $k=9\\times10^9\\ \\text{N m}^2/\\text{C}^2$. The force is inversely proportional to the square of the separation. An electric field exists around a charge; its strength is $E=\\frac{F}{q}$ in $\\text{N/C}$. Field lines point away from positive charges and towards negative charges.",
              "A capacitor stores electric charge and energy. Capacitance $C=\\frac{Q}{V}$ is measured in farads; practical capacitors use microfarads ($\\mu\\text{F}$) and picofarads ($\\text{pF}$). Inserting a dielectric between the plates increases capacitance. Energy stored is $E=\\frac{1}{2}CV^2$. Capacitors are used in timing circuits, smoothing power supplies and camera flashes.",
            ],
            keyFacts: [
              { title: "Coulomb's law", statement: "$F=\\frac{kq_1q_2}{r^2}$" },
              { title: "Electric field", statement: "$E=\\frac{F}{q}$" },
              { title: "Capacitance", statement: "$C=\\frac{Q}{V}$" },
              { title: "Stored energy", statement: "$E=\\frac{1}{2}CV^2$" },
              { title: "k value", statement: "$k=9\\times10^9\\ \\text{N m}^2/\\text{C}^2$" },
            ],
            workedExample: {
              problem:
                "Two charges of $2\\times10^{-6}\\ \\text{C}$ each are placed 0.3 m apart. Calculate the force between them.",
              steps: [
                "$F=\\frac{(9\\times10^9)(2\\times10^{-6})(2\\times10^{-6})}{(0.3)^2}=\\frac{36\\times10^{-3}}{0.09}=0.4\\ \\text{N}$.",
              ],
              answer: "0.4 N",
            },
            commonMistakes: [
              "Forgetting that force is inversely proportional to r^2, not r",
              "Confusing electric field E = F/q with potential difference V",
              "Thinking capacitance depends only on charge — it depends on geometry and dielectric",
              "Using the wrong unit prefixes for capacitance",
            ],
            realLifeLink:
              "Lightning is a huge electrostatic discharge; photocopiers and laser printers use static charge, while capacitors are essential in phones, radios and power supplies.",
            diagrams: [chargeTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Coulomb's law",
              statement: "$F=\\frac{kq_1q_2}{r^2}$",
            },
            { kind: "formula", title: "Electric field", statement: "$E=\\frac{F}{q}$" },
            { kind: "formula", title: "Capacitance", statement: "$C=\\frac{Q}{V}$" },
            {
              kind: "formula",
              title: "Capacitor energy",
              statement: "$E=\\frac{1}{2}CV^2$",
            },
          ],
          questions: [
            q1(
              "phys11b-ele-01",
              "foundation",
              "Like electric charges:",
              mcq(["Attract", "Repel", "Neutralise", "Disappear"], 1),
              "Repel",
              ["Like charges repel; unlike charges attract.", "Recall charge interaction."],
            ),
            q1(
              "phys11b-ele-02",
              "foundation",
              "The SI unit of electric charge is the:",
              mcq(["Ampere", "Volt", "Coulomb", "Ohm"], 2),
              "Coulomb",
              ["Charge is measured in coulombs.", "Recall the unit of charge."],
            ),
            q1(
              "phys11b-ele-03",
              "foundation",
              "According to Coulomb's law, the force between two point charges is inversely proportional to:",
              mcq(["The separation", "The square of the separation", "The product of charges", "The square of charge"], 1),
              "The square of the separation",
              ["F = kq1q2/r^2.", "Recall Coulomb's law dependence."],
            ),
            q1(
              "phys11b-ele-04",
              "foundation",
              "Electric field strength at a point is defined as:",
              mcq(["$q/E$", "$F/q$", "$V/d$", "$Q/C$"], 1),
              "$E=F/q$",
              ["E = force per unit charge = F/q.", "Recall the field strength definition."],
            ),
            q1(
              "phys11b-ele-05",
              "foundation",
              "Electric field lines point:",
              mcq(
                ["Towards positive charges",
                  "Away from positive charges towards negative charges",
                  "In circles only",
                  "Randomly"],
                1,
              ),
              "Away from positive charges towards negative charges",
              ["Field direction is the direction of force on a positive test charge.", "Recall field line convention."],
            ),
            q1(
              "phys11b-ele-06",
              "foundation",
              "A capacitor is used to:",
              mcq(
                ["Generate electricity",
                  "Store electric charge and energy",
                  "Measure current",
                  "Increase resistance"],
                1,
              ),
              "Store electric charge and energy",
              ["Capacitors store charge Q = CV.", "Recall the function of a capacitor."],
            ),
            q1(
              "phys11b-ele-07",
              "foundation",
              "Inserting a dielectric between capacitor plates:",
              mcq(["Decreases capacitance", "Increases capacitance", "Has no effect", "Discharges the capacitor"], 1),
              "Increases capacitance",
              ["Dielectrics polarise and increase capacitance.", "Recall dielectric effect."],
            ),
            q1(
              "phys11b-ele-08",
              "foundation",
              "Earthing a charged object causes it to:",
              mcq(
                ["Gain charge",
                  "Lose excess charge to the earth",
                  "Double its charge",
                  "Become neutral permanently"],
                1,
              ),
              "Lose excess charge to the earth",
              ["Earth provides a path for charge to flow away.", "Explain earthing."],
            ),
            q1(
              "phys11b-ele-09",
              "foundation",
              "Which of the following is an example of static electricity?",
              mcq(["Lightning", "Running water", "A battery", "A motor"], 0),
              "Lightning",
              ["Lightning is a massive electrostatic discharge.", "Identify static electricity."],
            ),
            q1(
              "phys11b-ele-10",
              "foundation",
              "The SI unit of capacitance is the:",
              mcq(["Ohm", "Farad", "Henry", "Weber"], 1),
              "Farad",
              ["1 F = 1 C/V.", "Recall the unit of capacitance."],
            ),
            q1(
              "phys11b-ele-11",
              "standard",
              "Two point charges of $3\\times10^{-6}\\ \\text{C}$ are placed 0.5 m apart. Calculate the force between them. ($k=9\\times10^9\\ \\text{N m}^2/\\text{C}^2$)",
              num(0.324, "N", 0.001),
              "0.324 N",
              ["$F=\\frac{(9\\times10^9)(3\\times10^{-6})^2}{(0.5)^2}=\\frac{81\\times10^{-3}}{0.25}=0.324\\ \\text{N}$.", "Apply Coulomb's law."],
            ),
            q1(
              "phys11b-ele-12",
              "standard",
              "If the distance between two point charges is doubled, the force between them becomes:",
              mcq(["Half", "A quarter", "Double", "Unchanged"], 1),
              "A quarter",
              ["F ∝ 1/r^2, so doubling r divides F by 4.", "Apply inverse square law."],
            ),
            q1(
              "phys11b-ele-13",
              "standard",
              "A charge of 3 C experiences a force of 12 N in an electric field. Calculate the field strength.",
              num(4, "N/C"),
              "4 N/C",
              ["$E=\\frac{F}{q}=\\frac{12}{3}=4\\ \\text{N/C}$.", "Apply E = F/q."],
            ),
            q1(
              "phys11b-ele-14",
              "standard",
              "A capacitor of capacitance 200 μF is charged to 12 V. Calculate the charge stored.",
              num(0.0024, "C"),
              "0.0024 C (2400 μC)",
              ["$Q=CV=(200\\times10^{-6})(12)=0.0024\\ \\text{C}$.", "Apply Q = CV with unit conversion."],
            ),
            q1(
              "phys11b-ele-15",
              "standard",
              "Which is the correct order of capacitance units from largest to smallest?",
              mcq(
                ["F, μF, nF, pF",
                  "pF, nF, μF, F",
                  "μF, F, pF, nF",
                  "nF, pF, F, μF"],
                0,
              ),
              "F, μF, nF, pF",
              ["Farad > microfarad > nanofarad > picofarad.", "Order the prefixes."],
            ),
            q1(
              "phys11b-ele-16",
              "standard",
              "A 100 μF capacitor is charged to 200 V. Calculate the energy stored.",
              num(2, "J"),
              "2 J",
              ["$E=\\frac{1}{2}CV^2=\\frac{1}{2}(100\\times10^{-6})(200)^2=\\frac{1}{2}(0.0001)(40000)=2\\ \\text{J}$.", "Apply E = 1/2 CV^2."],
            ),
            bq({
              key: "phys11b-ele-17",
              difficulty: "standard",
              prompt:
                "Two charges of $4\\times10^{-6}\\ \\text{C}$ and $6\\times10^{-6}\\ \\text{C}$ are placed 0.2 m apart. Calculate the force between them. ($k=9\\times10^9\\ \\text{N m}^2/\\text{C}^2$)",
              answer: num(5.4, "N"),
              finalAnswer: "5.4 N",
              steps: [
                ["$F=\\frac{(9\\times10^9)(4\\times10^{-6})(6\\times10^{-6})}{(0.2)^2}$", "Substitute into Coulomb's law.", "M1"],
                ["$F=\\frac{9\\times10^9\\times24\\times10^{-12}}{0.04}=\\frac{216\\times10^{-3}}{0.04}=5.4\\ \\text{N}$", "Calculate the numerator and denominator.", "M1"],
                ["Force is $5.4\\ \\text{N}$", "State the force.", "A1"],
              ],
            }),
            q1(
              "phys11b-ele-18",
              "standard",
              "Which arrangement of three charges is in stable equilibrium?",
              mcq(
                [
                  "+, +, + in a line",
                  "+ at centre, - at each end",
                  "- at centre, + at each end",
                  "All three negative"],
                1,
              ),
              "+ at centre, - at each end",
              ["A central positive charge is attracted equally by two negative charges on either side — stable.", "Analyse charge arrangement stability."],
            ),
            bq({
              key: "phys11b-ele-19",
              difficulty: "standard",
              prompt:
                "A parallel-plate capacitor has plates of area A separated by distance d with a dielectric of permittivity ε. Explain how its capacitance changes if (a) the plate area is doubled and (b) the separation is halved.",
              answer: text([
                "capacitance is proportional to area and inversely proportional to separation; doubling area doubles C and halving separation doubles C",
                "C ∝ A/d; both changes increase capacitance",
              ]),
              finalAnswer: "C = εA/d, so doubling A doubles C and halving d also doubles C — both increase capacitance.",
              steps: [
                ["State $C=\\frac{\\varepsilon A}{d}$", "Recall the parallel-plate formula.", "B1"],
                ["Doubling A doubles C; halving d doubles C", "Apply the proportionality.", "A1"],
              ],
            }),
            q1(
              "phys11b-ele-20",
              "standard",
              "In a DC circuit at steady state, a fully charged capacitor acts as:",
              mcq(["A short circuit", "An open circuit", "A resistor", "A battery"], 1),
              "An open circuit",
              ["Once fully charged no current flows through the capacitor.", "Recall capacitor behaviour in DC."],
            ),
            bq({
              key: "phys11b-ele-21",
              difficulty: "advanced",
              prompt:
                "Two parallel-plate capacitors are identical except one has twice the plate area. The first is charged to 100 V and the second to 50 V. Compare their capacitances and stored energies qualitatively, explaining your answer.",
              answer: text([
                "the larger-area capacitor has twice the capacitance; energy E = 1/2 CV^2 depends on both C and V",
                "larger area gives larger C; energy depends on C and V^2",
              ]),
              finalAnswer: "The larger-area capacitor has twice the capacitance; stored energy depends on both C and V^2.",
              steps: [
                ["Capacitance C ∝ plate area, so larger area gives double C", "Apply C = εA/d.", "M1"],
                ["Energy E = 1/2 CV^2 means both capacitance and voltage matter", "Apply energy formula.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-ele-22",
              difficulty: "advanced",
              prompt:
                "A capacitor stores 2 J of energy at 200 V. If the voltage is doubled to 400 V (capacitance unchanged), calculate the new stored energy.",
              answer: num(8, "J"),
              finalAnswer: "8 J",
              steps: [
                ["$E=\\frac{1}{2}CV^2$; with C constant, $E \\propto V^2$", "Identify the V^2 dependence.", "M1"],
                ["Doubling V quadruples energy: $2\\times4=8\\ \\text{J}$", "Apply proportionality.", "M1"],
                ["New energy is $8\\ \\text{J}$", "State the energy.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-ele-23",
              difficulty: "advanced",
              prompt:
                "Explain how a lightning conductor protects a building during a thunderstorm.",
              answer: text([
                "the conductor is a tall metal spike connected to earth; charge induced on it provides a preferred path so lightning strikes the conductor and flows safely to earth instead of the building",
                "it provides a low-resistance path to earth for the charge",
              ]),
              finalAnswer: "The conductor provides a preferred low-resistance path to earth, so charge flows safely to ground rather than through the building.",
              steps: [
                ["Describe charge induction on the conductor during a storm", "Static electricity principle.", "M1"],
                ["Explain safe discharge to earth via the conductor", "Link to earthing/field concentration.", "A1"],
              ],
            }),
            q1(
              "phys11b-ele-24",
              "advanced",
              "At a point 2 m from a point charge the electric field strength is E. At 4 m the field strength is:",
              mcq(["E/2", "E/4", "2E", "4E"], 1),
              "E/4",
              ["E ∝ 1/r^2 for a point charge; doubling r quarters E.", "Apply inverse square law to field."],
            ),
          ],
        }),
        makeConcept({
          slug: "alternating-current-and-transformers",
          title: "Alternating current and transformers",
          summary:
            "Describe alternating current, electromagnetic induction in generators, and analyse transformer action and efficiency.",
          lesson: {
            objectives: [
              "Distinguish alternating current from direct current",
              "Describe electromagnetic induction in a generator",
              "Apply the transformer voltage and power relations",
              "Calculate transformer efficiency and explain design features",
            ],
            explanation: [
              "Alternating current (AC) is a current that reverses direction periodically, typically following a sine wave. Direct current (DC) flows in one direction only, as from a battery. In Kenya, mains electricity is 240 V at 50 Hz. AC is preferred for power transmission because transformers can change its voltage — high voltage means low current and therefore lower $I^2R$ losses in cables.",
              "A generator produces AC by rotating a coil in a magnetic field (electromagnetic induction, Fleming's right-hand rule). A transformer consists of a primary coil, a secondary coil and a soft iron core. It works only with alternating current because a changing magnetic flux induces an e.m.f. in the secondary coil. The voltage ratio equals the turns ratio: $\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$.",
              "For an ideal transformer, power is conserved: $V_pI_p=V_sI_s$, so stepping down voltage steps up current. Real transformers have losses — copper loss ($I^2R$ in windings), iron/core loss from eddy currents, and hysteresis. The soft iron core is laminated to reduce eddy currents. Efficiency $=\\frac{\\text{output power}}{\\text{input power}}\\times100\\%$ is typically 95–98% for good transformers. Transformers cannot operate on steady DC because no changing flux is produced.",
            ],
            keyFacts: [
              { title: "Kenya mains", statement: "240 V, 50 Hz AC" },
              { title: "Turns ratio", statement: "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$" },
              { title: "Ideal power", statement: "$V_pI_p=V_sI_s$" },
              { title: "Transformer principle", statement: "Electromagnetic induction" },
              {
                title: "Efficiency",
                statement: "$\\frac{P_{out}}{P_{in}}\\times100\\%$",
              },
            ],
            workedExample: {
              problem:
                "A transformer has 2000 turns on the primary and 100 turns on the secondary. The primary is connected to 240 V. Find the secondary voltage.",
              steps: [
                "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}=\\frac{100}{2000}=0.05$; $V_s=240\\times0.05=12\\ \\text{V}$.",
              ],
              answer: "12 V",
            },
            commonMistakes: [
              "Inverting the turns ratio — check whether voltage steps up or down",
              "Thinking transformers work on DC — they need changing flux (AC)",
              "Forgetting that stepping down voltage increases current",
              "Confusing efficiency with power — efficiency is a ratio, not watts",
            ],
            realLifeLink:
              "Kenya Power transmits electricity at high voltage across long distances to reduce losses; local transformers step voltage down to 240 V for homes, schools and businesses.",
            diagrams: [transformerTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Transformer ratio",
              statement: "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$",
            },
            {
              kind: "formula",
              title: "Ideal transformer power",
              statement: "$V_pI_p=V_sI_s$",
            },
            {
              kind: "definition",
              title: "Electromagnetic induction",
              statement: "A changing magnetic flux induces an e.m.f.",
            },
            {
              kind: "formula",
              title: "Transformer efficiency",
              statement: "$\\eta=\\frac{P_{out}}{P_{in}}\\times100\\%$",
            },
          ],
          questions: [
            q1(
              "phys11b-ac-01",
              "foundation",
              "Alternating current is a current that:",
              mcq(
                ["Flows in one direction only",
                  "Reverses direction periodically",
                  "Is always zero",
                  "Flows only in metals"],
                1,
              ),
              "Reverses direction periodically",
              ["AC periodically reverses direction.", "Define AC."],
            ),
            q1(
              "phys11b-ac-02",
              "foundation",
              "The frequency of Kenya's mains electricity supply is:",
              mcq(["50 Hz", "60 Hz", "240 Hz", "1 Hz"], 0),
              "50 Hz",
              ["Kenya uses 240 V, 50 Hz AC.", "Recall the mains frequency."],
            ),
            q1(
              "phys11b-ac-03",
              "foundation",
              "The voltage of Kenya's domestic mains supply is:",
              mcq(["110 V", "220 V", "240 V", "440 V"], 2),
              "240 V",
              ["Kenyan domestic supply is 240 V AC.", "Recall the mains voltage."],
            ),
            q1(
              "phys11b-ac-04",
              "foundation",
              "A transformer works on the principle of:",
              mcq(["Ohm's law", "Electromagnetic induction", "Coulomb's law", "Refraction"], 1),
              "Electromagnetic induction",
              ["Changing flux induces e.m.f. in coils.", "Recall the transformer principle."],
            ),
            q1(
              "phys11b-ac-05",
              "foundation",
              "A step-down transformer:",
              mcq(
                ["Increases voltage",
                  "Decreases voltage and increases current",
                  "Has no secondary coil",
                  "Only works on DC"],
                1,
              ),
              "Decreases voltage and increases current",
              ["Lower voltage means higher current for same power.", "Define step-down action."],
            ),
            q1(
              "phys11b-ac-06",
              "foundation",
              "In a transformer, the primary coil is connected to:",
              mcq(
                ["The output/load",
                  "The input supply",
                  "The earth only",
                  "The secondary coil"],
                1,
              ),
              "The input supply",
              ["Primary receives input; secondary delivers output.", "Identify coil roles."],
            ),
            q1(
              "phys11b-ac-07",
              "foundation",
              "The soft iron core of a transformer serves to:",
              mcq(
                ["Increase resistance",
                  "Concentrate the magnetic flux",
                  "Store charge",
                  "Cool the coils"],
                1,
              ),
              "Concentrate the magnetic flux",
              ["The core provides a low-reluctance path for flux.", "Explain the core's purpose."],
            ),
            q1(
              "phys11b-ac-08",
              "foundation",
              "Electricity is transmitted at high voltage mainly because:",
              mcq(
                ["It is safer",
                  "Higher voltage means lower current and lower I^2R losses",
                  "Transformers only step up",
                  "It travels faster"],
                1,
              ),
              "Higher voltage means lower current and lower I^2R losses",
              ["P = VI; for fixed power higher V means lower I, reducing cable losses.", "Explain high-voltage transmission."],
            ),
            q1(
              "phys11b-ac-09",
              "foundation",
              "A device that converts mechanical energy into alternating current is a:",
              mcq(["Motor", "Generator", "Transformer", "Capacitor"], 1),
              "Generator",
              ["Generators produce AC by electromagnetic induction.", "Identify the device."],
            ),
            q1(
              "phys11b-ac-10",
              "foundation",
              "The peak value of an alternating voltage is related to its RMS value by:",
              mcq(
                ["$V_{rms}=V_0$",
                  "$V_{rms}=V_0/\\sqrt{2}$",
                  "$V_{rms}=2V_0$",
                  "$V_{rms}=V_0\\sqrt{2}$"],
                1,
              ),
              "$V_{rms}=V_0/\\sqrt{2}$",
              ["For a sine wave, RMS = peak / sqrt(2).", "Recall RMS relation."],
            ),
            q1(
              "phys11b-ac-11",
              "standard",
              "A transformer has 2000 primary turns and 50 secondary turns. The primary is connected to 240 V. Find the secondary voltage.",
              num(6, "V"),
              "6 V",
              ["$V_s=240\\times\\frac{50}{2000}=240\\times0.025=6\\ \\text{V}$.", "Apply Vs/Vp = Ns/Np."],
            ),
            q1(
              "phys11b-ac-12",
              "standard",
              "A transformer steps 240 V down to 12 V. If the primary has 4800 turns, how many turns does the secondary have?",
              num(240, "turns"),
              "240 turns",
              ["$N_s=4800\\times\\frac{12}{240}=240\\ \\text{turns}$.", "Apply the turns ratio."],
            ),
            q1(
              "phys11b-ac-13",
              "standard",
              "For an ideal transformer, which relationship holds?",
              mcq(
                ["$V_pI_p=V_sI_s$",
                  "$V_pI_p\\neq V_sI_s$",
                  "$N_pI_p=N_sI_s$",
                  "$V_p/N_p=V_sN_s$"],
                0,
              ),
              "$V_pI_p=V_sI_s$",
              ["Power is conserved in an ideal transformer.", "Recall the power relation."],
            ),
            q1(
              "phys11b-ac-14",
              "standard",
              "In a step-down transformer, the secondary current compared to the primary current is:",
              mcq(["Smaller", "Larger", "The same", "Zero"], 1),
              "Larger",
              ["Lower voltage requires higher current for the same power.", "Analyse the current change."],
            ),
            q1(
              "phys11b-ac-15",
              "standard",
              "A transformer takes 500 W input and delivers 450 W output. Calculate its efficiency.",
              num(90, "%"),
              "90%",
              ["$\\eta=\\frac{450}{500}\\times100\\%=90\\%$.", "Apply efficiency formula."],
            ),
            bq({
              key: "phys11b-ac-16",
              difficulty: "standard",
              prompt:
                "A transformer has a turns ratio of 20:1 (primary:secondary) and the primary is connected to 240 V. The secondary delivers 3 A to a load. Calculate (a) the secondary voltage and (b) the primary current, assuming an ideal transformer.",
              answer: num(0.15, "A"),
              finalAnswer: "(a) 12 V; (b) 0.15 A",
              steps: [
                ["$V_s=\\frac{240}{20}=12\\ \\text{V}$", "Apply the turns ratio for voltage.", "M1"],
                ["Secondary voltage is $12\\ \\text{V}$", "State voltage.", "A1"],
                ["$I_p=\\frac{V_sI_s}{V_p}=\\frac{12\\times3}{240}=0.15\\ \\text{A}$", "Use power conservation VpIp = VsIs.", "M1"],
                ["Primary current is $0.15\\ \\text{A}$", "State current.", "A1"],
              ],
            }),
            q1(
              "phys11b-ac-17",
              "standard",
              "The core of a transformer is laminated to reduce:",
              mcq(
                ["Copper loss",
                  "Eddy currents",
                  "Hysteresis only",
                  "Resistance of windings"],
                1,
              ),
              "Eddy currents",
              ["Laminations interrupt eddy current paths in the core.", "Explain lamination."],
            ),
            q1(
              "phys11b-ac-18",
              "standard",
              "A transformer cannot operate on steady direct current because:",
              mcq(
                ["DC is too strong",
                  "No changing magnetic flux is produced",
                  "DC has no voltage",
                  "The core melts"],
                1,
              ),
              "No changing magnetic flux is produced",
              ["Induction requires a changing flux; steady DC produces constant flux.", "Explain DC limitation."],
            ),
            q1(
              "phys11b-ac-19",
              "standard",
              "Which of the following is a use of a step-up transformer?",
              mcq(
                ["Charging a phone",
                  "Raising voltage for long-distance transmission",
                  "Powering a torch",
                  "Measuring current"],
                1,
              ),
              "Raising voltage for long-distance transmission",
              ["Step-up transformers raise voltage for efficient transmission.", "Identify the application."],
            ),
            bq({
              key: "phys11b-ac-20",
              difficulty: "standard",
              prompt:
                "Explain why fuses are used in domestic electrical circuits and how they protect appliances.",
              answer: text([
                "a fuse contains a wire that melts when excessive current flows, breaking the circuit before damage occurs",
                "it melts and cuts off the supply when current exceeds the rating",
              ]),
              finalAnswer: "A fuse melts when current exceeds its rating, breaking the circuit to protect appliances.",
              steps: [
                ["State that a fuse is a sacrificial safety device", "Purpose of a fuse.", "B1"],
                ["Explain melting breaks the circuit and prevents damage", "Link to overcurrent protection.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-ac-21",
              difficulty: "advanced",
              prompt:
                "A transformer steps 240 V down to 24 V. The primary coil draws 2 A and the transformer has an efficiency of 90%. Calculate the secondary current delivered to the load.",
              answer: num(18, "A"),
              finalAnswer: "18 A",
              steps: [
                ["Input power $=240\\times2=480\\ \\text{W}$", "Calculate input power.", "M1"],
                ["Output power $=0.9\\times480=432\\ \\text{W}$", "Apply efficiency.", "M1"],
                ["$I_s=\\frac{432}{24}=18\\ \\text{A}$", "Use P = VI for secondary.", "M1"],
                ["Secondary current is $18\\ \\text{A}$", "State the current.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-ac-22",
              difficulty: "advanced",
              prompt:
                "A transformer has an input power of 2000 W and an efficiency of 95%. Calculate (a) the output power and (b) the power loss.",
              answer: num(100, "W"),
              finalAnswer: "(a) 1900 W; (b) 100 W",
              steps: [
                ["Output $=0.95\\times2000=1900\\ \\text{W}$", "Apply efficiency to get output.", "M1"],
                ["Output power is $1900\\ \\text{W}$", "State output.", "A1"],
                ["Loss $=2000-1900=100\\ \\text{W}$", "Subtract output from input.", "M1"],
                ["Power loss is $100\\ \\text{W}$", "State the loss.", "A1"],
              ],
            }),
            bq({
              key: "phys11b-ac-23",
              difficulty: "advanced",
              prompt:
                "Using Fleming's right-hand rule, explain how a coil rotating in a magnetic field generates an alternating e.m.f.",
              answer: text([
                "as the coil rotates, the rate of change of magnetic flux linkage varies sinusoidally, inducing an alternating e.m.f.; the direction of induced current reverses each half-turn",
                "rotating coil cuts flux; induced emf alternates direction each half revolution",
              ]),
              finalAnswer: "The rotating coil cuts the magnetic flux at a varying rate; the induced e.m.f. changes direction every half-turn, producing AC.",
              steps: [
                ["Identify that rotation changes the flux linkage through the coil", "Electromagnetic induction.", "M1"],
                ["Explain the induced e.m.f. reverses direction each half-turn", "Link to alternating output.", "A1"],
              ],
            }),
            q1(
              "phys11b-ac-24",
              "advanced",
              "Which statement correctly compares AC and DC applications?",
              mcq(
                [
                  "Batteries supply AC",
                  "Mains appliances use AC; batteries and cells supply DC",
                  "Transformers work on DC",
                  "Generators produce DC only"],
                1,
              ),
              "Mains appliances use AC; batteries and cells supply DC",
              ["AC for mains, DC for cells/batteries.", "Compare AC and DC sources."],
            ),
          ],
        }),
      ],
    },
  ],
};
