import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, num, q1 } from "../../_bulk.ts";

/* KCSE Form 2 Physics expansion strand A.
 * New topics beyond form2.ts: pressure in fluids & atmospheric pressure,
 * density, hydrostatic pressure & buoyancy, elasticity (Hooke's law,
 * stress/strain), and turning effects of forces (moments & stability).
 * Question keys are prefixed "kcphys2-a-". */

const pressureAndAtmospheric = makeConcept({
  slug: "pressure-and-atmospheric-pressure",
  title: "Pressure and atmospheric pressure",
  summary:
    "Define pressure, calculate it from force and area or from liquid depth, and explain atmospheric pressure and its applications.",
  lesson: {
    objectives: [
      "Define pressure and state its SI unit",
      "Calculate pressure using P = F/A and P = hρg",
      "Describe atmospheric pressure, its measurement and its effects",
      "Explain how pressure is applied in hydraulic systems, brakes and syringes",
    ],
    explanation: [
      "Pressure is the force acting per unit area: P = F/A, measured in pascals (Pa = N/m²). For a given force, spreading it over a larger area reduces the pressure — this is why wide tyres, sharp knives and drawing pins behave as they do. Pressure is a scalar quantity, and on a surface it acts at right angles to that surface.",
      "Liquids and gases exert pressure because their particles collide with the walls of the container. The pressure at a depth h in a liquid of density ρ is P = hρg, where g ≈ 9.81 m/s² (or 10 m/s² for estimation). Pressure in a liquid increases with depth, is the same at the same depth in a connected liquid, and is independent of the shape of the container. It does not depend on the total weight of the liquid above a particular point in the way solids do.",
      "Atmospheric pressure is the pressure exerted by the air above us, about 1.0 × 10⁵ Pa (≈ 101 kPa) at sea level. It is measured with a barometer — a mercury barometer uses a column about 76 cm high, and an aneroid barometer uses a sealed, flexible metal box. Atmospheric pressure decreases with altitude because there is less air above. Applications include drinking through a straw, suction pumps, the rubber suckers of geckos and altitude sickness.",
      "Pascal's principle states that pressure applied to an enclosed fluid is transmitted equally in all directions. This is the basis of hydraulic presses (which multiply force as F1/A1 = F2/A2), hydraulic brakes and hydraulic jacks used in garages and workshops.",
    ],
    keyFacts: [
      {
        title: "Pressure",
        statement: "P = F/A; unit is the pascal (Pa = N/m²).",
      },
      {
        title: "Pressure in liquids",
        statement: "P = hρg; increases with depth; same at equal depths.",
      },
      {
        title: "Atmospheric pressure",
        statement: "≈ 1.0 × 10⁵ Pa at sea level; measured with a barometer.",
      },
      {
        title: "Pascal's principle",
        statement:
          "Pressure applied to enclosed fluid is transmitted equally in all directions.",
      },
      {
        title: "Hydraulic systems",
        statement:
          "F1/A1 = F2/A2 — small force on small piston gives large force on large piston.",
      },
    ],
    workedExample: {
      problem:
        "A force of 600 N acts on an area of 0.3 m². Calculate the pressure exerted. A student then presses with the same force on an area of 1.2 m². Find the new pressure.",
      steps: [
        "P1 = F/A = 600/0.3 = 2000 Pa.",
        "P2 = 600/1.2 = 500 Pa — four times larger area gives one quarter the pressure.",
      ],
      answer: "2000 Pa and 500 Pa.",
    },
    commonMistakes: [
      "Forgetting to convert cm² to m² before using P = F/A",
      "Thinking pressure in a liquid depends on the container's shape or total weight",
      "Using the wrong units — pressure needs N and m² to give Pa",
      "Believing atmospheric pressure only acts downward — it acts in all directions",
    ],
    realLifeLink:
      "Wide tyres on tractors and lorries reduce ground pressure on soft soil; syringes, drinking straws, hydraulic car brakes and presses at garages all exploit pressure.",
  },
  principles: [
    {
      kind: "formula",
      title: "Pressure",
      statement: "P = F/A (Pa = N/m²); in liquids P = hρg.",
    },
    {
      kind: "law",
      title: "Pascal's principle",
      statement:
        "Pressure applied to an enclosed fluid is transmitted equally in all directions; F1/A1 = F2/A2.",
    },
    {
      kind: "principle",
      title: "Atmospheric pressure",
      statement:
        "Air pressure ≈ 1.0 × 10⁵ Pa at sea level, decreases with altitude, acts in all directions.",
    },
  ],
  questions: [
    q1(
      "kcphys2-a-pressure-01",
      "foundation",
      "Pressure is defined as:",
      mcq(
        [
          "force multiplied by area",
          "force acting per unit area",
          "mass per unit volume",
          "weight divided by height",
        ],
        1,
      ),
      "Force acting per unit area",
      ["P = F/A.", "Recall the definition of pressure."],
    ),
    q1(
      "kcphys2-a-pressure-02",
      "foundation",
      "The SI unit of pressure is the:",
      mcq(["newton", "joule", "pascal", "watt"], 2),
      "Pascal",
      ["1 Pa = 1 N/m².", "Pressure is measured in pascals."],
    ),
    q1(
      "kcphys2-a-pressure-03",
      "foundation",
      "A force of 200 N acts on an area of 0.5 m². The pressure is:",
      num(400, "Pa"),
      "400 Pa",
      ["P = F/A = 200/0.5 = 400 Pa.", "Divide force by area."],
    ),
    q1(
      "kcphys2-a-pressure-04",
      "foundation",
      "Which of these would REDUCE the pressure exerted on the ground by a person?",
      mcq(
        [
          "standing on one foot",
          "wearing stiletto heels",
          "standing on both feet",
          "jumping onto one heel",
        ],
        2,
      ),
      "Standing on both feet",
      [
        "Both feet give a larger area, so P = F/A is smaller.",
        "Larger area reduces pressure.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-05",
      "foundation",
      "Pressure exerted by a liquid at a point depends on:",
      mcq(
        [
          "the shape of the container only",
          "the depth below the surface, density and g",
          "the colour of the liquid",
          "the total weight of the liquid only",
        ],
        1,
      ),
      "The depth below the surface, density and g",
      [
        "P = hρg.",
        "Depth, density and gravitational field strength set liquid pressure.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-06",
      "foundation",
      "The formula for pressure at depth h in a liquid of density ρ is:",
      mcq(["P = F/A", "P = hρg", "P = ρV", "P = mg/h"], 1),
      "P = hρg",
      [
        "Pressure in a liquid is P = hρg.",
        "Recall the hydrostatic pressure formula.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-07",
      "foundation",
      "Atmospheric pressure at sea level is approximately:",
      mcq(["1.0 × 10⁴ Pa", "1.0 × 10⁵ Pa", "1.0 × 10³ Pa", "9.81 Pa"], 1),
      "1.0 × 10⁵ Pa",
      [
        "Air pressure at sea level ≈ 101 kPa = 1.0 × 10⁵ Pa.",
        "Remember the standard value.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-08",
      "foundation",
      "The instrument used to measure atmospheric pressure is a:",
      mcq(["thermometer", "barometer", "hydrometer", "manometer only"], 1),
      "Barometer",
      [
        "A barometer measures atmospheric pressure.",
        "Mercury and aneroid barometers are common.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-09",
      "foundation",
      "Drinking through a straw works because:",
      mcq(
        [
          "the straw pushes the liquid up",
          "sucking reduces pressure in the straw so atmospheric pressure pushes the liquid up",
          "liquid rises by itself",
          "gravity pulls liquid up the straw",
        ],
        1,
      ),
      "Sucking reduces pressure in the straw so atmospheric pressure pushes the liquid up",
      [
        "Atmospheric pressure on the drink's surface pushes it up the low-pressure straw.",
        "Pressure difference drives the flow.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-10",
      "standard",
      "A force of 900 N acts on an area of 0.15 m². Calculate the pressure.",
      num(6000, "Pa"),
      "6000 Pa (6 kPa)",
      ["P = 900/0.15 = 6000 Pa.", "Divide force by area."],
    ),
    q1(
      "kcphys2-a-pressure-11",
      "standard",
      "A block of wood weighs 40 N and rests on an area of 0.02 m². What pressure does it exert?",
      num(2000, "Pa"),
      "2000 Pa",
      ["P = F/A = 40/0.02 = 2000 Pa.", "Weight is the force here."],
    ),
    q1(
      "kcphys2-a-pressure-12",
      "standard",
      "Calculate the pressure at a depth of 4 m in water of density 1000 kg/m³. (Take g = 10 m/s²)",
      num(40000, "Pa"),
      "40,000 Pa",
      ["P = hρg = 4 × 1000 × 10 = 40,000 Pa.", "Apply P = hρg with g = 10."],
    ),
    q1(
      "kcphys2-a-pressure-13",
      "standard",
      "A metal block of weight 50 N rests on a table with contact area 0.005 m² on each of four feet. The pressure exerted is:",
      num(2500, "Pa"),
      "2500 Pa",
      [
        "Total area = 4 × 0.005 = 0.02 m²; P = 50/0.02 = 2500 Pa.",
        "Add all contact areas before dividing.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-14",
      "standard",
      "Pascal's principle states that pressure applied to an enclosed fluid is:",
      mcq(
        [
          "lost completely",
          "transmitted equally in all directions",
          "converted into heat",
          "reduced by half",
        ],
        1,
      ),
      "Transmitted equally in all directions",
      [
        "Pascal's principle underlies hydraulic systems.",
        "Fluid pressure spreads uniformly.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-15",
      "standard",
      "In a hydraulic press, a small piston of area 0.01 m² is pushed with 50 N. The large piston has area 0.5 m². The force produced on the large piston is:",
      num(2500, "N"),
      "2500 N",
      [
        "P = 50/0.01 = 5000 Pa; F2 = P × A2 = 5000 × 0.5 = 2500 N.",
        "Equal pressure: F1/A1 = F2/A2.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-16",
      "standard",
      "Why are the tyres of a tractor or lorry made wider than those of a car?",
      mcq(
        [
          "to increase speed",
          "to reduce pressure on soft ground",
          "to increase friction only",
          "to make the vehicle lighter",
        ],
        1,
      ),
      "To reduce pressure on soft ground",
      [
        "Wider tyres increase area, lowering P = F/A.",
        "Prevents sinking into soft soil.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-17",
      "standard",
      "Pressure in a liquid at the same depth is:",
      mcq(
        [
          "greater at the centre of the container",
          "the same everywhere at that depth",
          "zero at the bottom",
          "dependent on the container's width",
        ],
        1,
      ),
      "The same everywhere at that depth",
      [
        "P = hρg depends only on depth and density, not container shape.",
        "Connected liquid at same depth → same pressure.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-18",
      "standard",
      "A barometer measures atmospheric pressure using:",
      mcq(
        [
          "the height of a mercury column",
          "the temperature of the air",
          "the speed of wind",
          "the humidity of the air",
        ],
        0,
      ),
      "The height of a mercury column",
      [
        "Mercury barometer: pressure balances a ~76 cm Hg column.",
        "Aneroid barometers use a sealed metal box instead.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-19",
      "standard",
      "At higher altitudes, atmospheric pressure:",
      mcq(
        ["increases", "stays the same", "decreases", "becomes zero instantly"],
        2,
      ),
      "Decreases",
      [
        "Less air above → lower pressure; hence altitude sickness.",
        "Pressure falls with height.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-20",
      "advanced",
      "A dam is much thicker at the base than at the top mainly because:",
      mcq(
        [
          "water pressure increases with depth",
          "it looks stronger",
          "it saves concrete at the top",
          "wind pressure acts at the top",
        ],
        0,
      ),
      "Water pressure increases with depth",
      [
        "P = hρg grows with depth, so the base must resist the greatest force.",
        "Thick base counters large hydrostatic pressure.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-21",
      "advanced",
      "Two containers of different shapes are joined at the bottom and filled with water to different heights. Water flows until:",
      mcq(
        [
          "the levels are equal",
          "the smaller container is empty",
          "the larger container is full",
          "the pressure at the bottom is zero",
        ],
        0,
      ),
      "The levels are equal",
      [
        "Connected liquid seeks equal pressure at the same depth → equal levels.",
        "This is the communicating-vessels principle.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-22",
      "advanced",
      "Calculate the pressure at a depth of 10 m in sea water of density 1020 kg/m³. (g = 9.81 m/s²)",
      num(100062, "Pa", 10),
      "≈ 100,062 Pa ≈ 100 kPa",
      [
        "P = 10 × 1020 × 9.81 = 100,062 Pa.",
        "Apply P = hρg with sea-water density.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-23",
      "advanced",
      "In a hydraulic lift, the effort piston has area 0.02 m² and the load piston 0.8 m². A car weighing 12,000 N is to be lifted. The minimum effort needed is:",
      num(300, "N"),
      "300 N",
      [
        "F1/A1 = F2/A2 → F1 = 12000 × 0.02/0.8 = 300 N.",
        "Pressure is transmitted equally.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-24",
      "advanced",
      "A suction pump can raise water at most about 10 m because:",
      mcq(
        [
          "water boils at 10 m depth",
          "atmospheric pressure can only support a column of about 10 m of water",
          "pumps cannot create a vacuum",
          "gravity doubles every 10 m",
        ],
        1,
      ),
      "Atmospheric pressure can only support a column of about 10 m of water",
      [
        "h = P/(ρg) ≈ 10⁵/(1000 × 9.81) ≈ 10.2 m.",
        "The atmosphere pushes the water up; its limit is ~10 m.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-25",
      "foundation",
      "Pressure is a:",
      mcq(
        [
          "vector quantity",
          "scalar quantity",
          "unit of force",
          "form of energy",
        ],
        1,
      ),
      "Scalar quantity",
      [
        "Pressure has magnitude only — no direction.",
        "It acts normal to surfaces but is still scalar.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-26",
      "standard",
      "A sharp knife cuts better than a blunt one because the sharp edge:",
      mcq(
        [
          "is harder",
          "has a smaller area so the same force gives greater pressure",
          "is longer",
          "weighs less",
        ],
        1,
      ),
      "Has a smaller area so the same force gives greater pressure",
      [
        "P = F/A; tiny area → huge pressure.",
        "Needle, pin and blade all rely on this.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-27",
      "standard",
      "A gas syringe is pushed in and the pressure inside increases. This is explained by:",
      mcq(
        [
          "Boyle's law — smaller volume, more collisions per unit area",
          "increased temperature only",
          "loss of gas mass",
          "gravity acting on the plunger",
        ],
        0,
      ),
      "Boyle's law — smaller volume, more collisions per unit area",
      [
        "Compressing gas reduces V so P rises at constant T.",
        "Particle collisions with walls become more frequent.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-28",
      "standard",
      "The pressure at a depth of 2 m in oil of density 800 kg/m³ (g = 10) is:",
      num(16000, "Pa"),
      "16,000 Pa",
      ["P = 2 × 800 × 10 = 16,000 Pa.", "Apply P = hρg."],
    ),
    q1(
      "kcphys2-a-pressure-29",
      "advanced",
      "A U-tube contains water and is open to the atmosphere at both ends. The water levels in the two arms:",
      mcq(
        [
          "differ by 76 cm",
          "are equal",
          "rise only in the wider arm",
          "depend on the tube's colour",
        ],
        1,
      ),
      "Are equal",
      [
        "Equal pressure at the bottom of connected water → equal heights.",
        "Communicating vessels principle.",
      ],
    ),
    q1(
      "kcphys2-a-pressure-30",
      "advanced",
      "A manometer connected to a gas tank shows a difference in liquid levels of 0.25 m of water (ρ = 1000 kg/m³, g = 10). The gauge pressure of the gas is approximately:",
      num(2500, "Pa"),
      "2500 Pa",
      [
        "P = hρg = 0.25 × 1000 × 10 = 2500 Pa.",
        "Manometer reads pressure as liquid-column height.",
      ],
    ),
  ],
});

const density = makeConcept({
  slug: "density",
  title: "Density",
  summary:
    "Define density, calculate it from mass and volume, and use density to compare materials and identify substances.",
  lesson: {
    objectives: [
      "Define density and state its units",
      "Calculate density using ρ = m/V",
      "Use density to identify materials and explain floating and sinking qualitatively",
    ],
    explanation: [
      "Density is the mass per unit volume of a substance: ρ = m/V. In SI units density is in kg/m³, but for small objects g/cm³ is convenient — numerically 1 g/cm³ = 1000 kg/m³. Water has density 1000 kg/m³ (1 g/cm³); most metals are denser (e.g. aluminium ≈ 2700 kg/m³, iron ≈ 7800 kg/m³) and gases are far less dense.",
      "Density is an intrinsic property of a material at a given temperature — two pieces of iron have the same density regardless of size. It is often used to identify an unknown substance by comparing its measured density with tabulated values. For irregular solids, volume is found by water displacement; for liquids, by a measuring cylinder or density bottle.",
      "An object floats in a fluid if its average density is less than the fluid's density, and sinks if it is greater. This is why steel ships float (their average density including the air inside is less than water's) while a steel nail sinks. Specific gravity is density relative to water: SG = ρ/ρ_water, so it is dimensionless and water has SG = 1.",
      "Temperature affects density: most substances expand when heated, so their density falls; water is unusual — it is densest at 4 °C and expands on cooling below that, which is why ice floats.",
    ],
    keyFacts: [
      {
        title: "Density",
        statement: "ρ = m/V; units kg/m³ or g/cm³; water = 1000 kg/m³.",
      },
      {
        title: "Specific gravity",
        statement: "SG = ρ/ρ_water; dimensionless; water = 1.",
      },
      {
        title: "Floating",
        statement: "Floats if ρ_object < ρ_fluid; sinks if greater.",
      },
      {
        title: "Temperature",
        statement:
          "Density usually falls when heated; water is densest at 4 °C.",
      },
      {
        title: "Measurement",
        statement:
          "Volume of irregular solids by displacement; liquids by cylinder or density bottle.",
      },
    ],
    workedExample: {
      problem:
        "A metal block has mass 540 g and volume 200 cm³. Calculate its density and state whether it floats in water.",
      steps: [
        "ρ = m/V = 540/200 = 2.7 g/cm³ = 2700 kg/m³.",
        "2.7 > 1, so the block is denser than water and sinks.",
      ],
      answer: "2700 kg/m³ (2.7 g/cm³); it sinks.",
    },
    commonMistakes: [
      "Mixing units — mass in grams with volume in m³ gives wrong answers",
      "Thinking density depends on the size of the object",
      "Forgetting that 1 g/cm³ = 1000 kg/m³",
      "Assuming all metals sink — hollow or shaped objects can float",
    ],
    realLifeLink:
      "Hydrometers measure milk and battery-acid density; lorries are weighed by comparing displaced water volume; gold purity is checked by density.",
  },
  principles: [
    {
      kind: "formula",
      title: "Density",
      statement: "ρ = m/V; ρ_water = 1000 kg/m³ = 1 g/cm³.",
    },
    {
      kind: "principle",
      title: "Float or sink",
      statement:
        "An object floats in a fluid if its average density is less than the fluid's density.",
    },
    {
      kind: "definition",
      title: "Specific gravity",
      statement:
        "Ratio of a substance's density to the density of water; dimensionless.",
    },
  ],
  questions: [
    q1(
      "kcphys2-a-density-01",
      "foundation",
      "Density is defined as:",
      mcq(
        [
          "mass divided by volume",
          "volume divided by mass",
          "weight times volume",
          "mass times acceleration",
        ],
        0,
      ),
      "Mass divided by volume",
      ["ρ = m/V.", "Recall the definition."],
    ),
    q1(
      "kcphys2-a-density-02",
      "foundation",
      "The SI unit of density is:",
      mcq(["kg/m²", "kg/m³", "g/cm²", "N/m³"], 1),
      "kg/m³",
      ["Mass per volume → kg per cubic metre.", "1 g/cm³ = 1000 kg/m³."],
    ),
    q1(
      "kcphys2-a-density-03",
      "foundation",
      "The density of pure water is:",
      mcq(["500 kg/m³", "1000 kg/m³", "2000 kg/m³", "10 kg/m³"], 1),
      "1000 kg/m³",
      ["Water: 1000 kg/m³ = 1 g/cm³.", "Remember the reference value."],
    ),
    q1(
      "kcphys2-a-density-04",
      "foundation",
      "A block of mass 300 g has volume 150 cm³. Its density is:",
      num(2, "g/cm³"),
      "2 g/cm³ (= 2000 kg/m³)",
      ["ρ = 300/150 = 2 g/cm³.", "Divide mass by volume in consistent units."],
    ),
    q1(
      "kcphys2-a-density-05",
      "foundation",
      "Specific gravity is the ratio of the density of a substance to:",
      mcq(["air", "the substance's mass", "water", "mercury"], 2),
      "Water",
      [
        "SG = ρ/ρ_water; water has SG = 1.",
        "Specific gravity is relative to water.",
      ],
    ),
    q1(
      "kcphys2-a-density-06",
      "foundation",
      "An object floats in water if its density is:",
      mcq(
        [
          "greater than water",
          "less than water",
          "equal to zero",
          "equal to water always",
        ],
        1,
      ),
      "Less than water",
      [
        "Less dense than water → buoyancy exceeds weight → floats.",
        "Compare densities to predict floating.",
      ],
    ),
    q1(
      "kcphys2-a-density-07",
      "foundation",
      "Which of these has the highest density?",
      mcq(["air", "wood", "water", "iron"], 3),
      "Iron",
      [
        "Iron ≈ 7800 kg/m³, far above water and wood.",
        "Metals are typically the densest common materials.",
      ],
    ),
    q1(
      "kcphys2-a-density-08",
      "foundation",
      "The density of an object does NOT depend on:",
      mcq(
        [
          "the material",
          "temperature",
          "the size of the object",
          "pressure for gases",
        ],
        2,
      ),
      "The size of the object",
      [
        "Density is mass per volume — the same for any size of the same material.",
        "Two nails and a beam of iron share density.",
      ],
    ),
    q1(
      "kcphys2-a-density-09",
      "standard",
      "A liquid of density 800 kg/m³ has mass 4 kg. Its volume is:",
      num(0.005, "m³"),
      "0.005 m³ (= 5 litres)",
      ["V = m/ρ = 4/800 = 0.005 m³.", "Rearrange ρ = m/V for V."],
    ),
    q1(
      "kcphys2-a-density-10",
      "standard",
      "A gas of density 1.2 kg/m³ fills a container of volume 5 m³. Its mass is:",
      num(6, "kg"),
      "6 kg",
      ["m = ρV = 1.2 × 5 = 6 kg.", "Mass = density × volume."],
    ),
    q1(
      "kcphys2-a-density-11",
      "standard",
      "The volume of an irregular stone is 60 cm³ and its mass is 150 g. Its density is:",
      num(2.5, "g/cm³"),
      "2.5 g/cm³ (= 2500 kg/m³)",
      ["ρ = 150/60 = 2.5 g/cm³.", "Volume may come from water displacement."],
    ),
    q1(
      "kcphys2-a-density-12",
      "standard",
      "A substance has density 5000 kg/m³. Its specific gravity is:",
      num(5),
      "5",
      ["SG = ρ/ρ_water = 5000/1000 = 5.", "Divide by water's density."],
    ),
    q1(
      "kcphys2-a-density-13",
      "standard",
      "A piece of wood of density 600 kg/m³ floats in water (1000 kg/m³). The fraction of its volume submerged is approximately:",
      num(0.6),
      "0.6 (60%)",
      [
        "Floatation: fraction submerged = ρ_object/ρ_water = 600/1000 = 0.6.",
        "Buoyancy balances weight; displaced volume carries 60% of the weight.",
      ],
    ),
    q1(
      "kcphys2-a-density-14",
      "standard",
      "A cork of density 250 kg/m³ floats in water. What fraction of its volume is above the water surface?",
      num(0.75),
      "0.75 (75%)",
      [
        "Submerged fraction = 250/1000 = 0.25; above = 1 − 0.25 = 0.75.",
        "Only 25% is submerged, so 75% is above.",
      ],
    ),
    q1(
      "kcphys2-a-density-15",
      "standard",
      "Density bottles are used to measure the density of a liquid because they:",
      mcq(
        [
          "weigh the liquid only",
          "measure a precisely known volume of the liquid",
          "heat the liquid",
          "measure the liquid's colour",
        ],
        1,
      ),
      "Measure a precisely known volume of the liquid",
      [
        "A density bottle has a fixed calibrated volume.",
        "Mass of that volume ÷ volume gives density.",
      ],
    ),
    q1(
      "kcphys2-a-density-16",
      "standard",
      "When most liquids are heated, their density:",
      mcq(["increases", "decreases", "stays exactly the same", "doubles"], 1),
      "Decreases",
      [
        "Heating expands the liquid, so mass/volume falls.",
        "This is why hot water is less dense than cold.",
      ],
    ),
    q1(
      "kcphys2-a-density-17",
      "standard",
      "Water is densest at:",
      mcq(["0 °C", "4 °C", "100 °C", "25 °C"], 1),
      "4 °C",
      [
        "Water reaches maximum density at 4 °C, which is why ice floats.",
        "Anomalous expansion of water.",
      ],
    ),
    q1(
      "kcphys2-a-density-18",
      "standard",
      "A hydrometer floats higher in a denser liquid because:",
      mcq(
        [
          "the liquid pushes it up harder",
          "less of it needs to be submerged to displace enough liquid",
          "its mass decreases",
          "gravity is weaker in dense liquids",
        ],
        1,
      ),
      "Less of it needs to be submerged to displace enough liquid",
      [
        "Denser liquid → more buoyancy per submerged volume → floats higher.",
        "Hydrometers calibrate directly against density.",
      ],
    ),
    q1(
      "kcphys2-a-density-19",
      "advanced",
      "A crown supposedly made of gold has mass 290 g and volume 20 cm³. The density of gold is 19.3 g/cm³. The crown is:",
      mcq(
        [
          "pure gold",
          "made of a less dense metal (a fake)",
          "made of silver only",
          "hollow with air",
        ],
        1,
      ),
      "Made of a less dense metal (a fake)",
      [
        "Measured density = 290/20 = 14.5 g/cm³ < 19.3 g/cm³.",
        "Density reveals it is not solid gold.",
      ],
    ),
    q1(
      "kcphys2-a-density-20",
      "advanced",
      "A steel nail sinks in water even though a steel ship floats. This is because:",
      mcq(
        [
          "the nail is smaller",
          "the ship's average density including enclosed air is less than water",
          "the ship is made of a different metal",
          "water is less dense near ships",
        ],
        1,
      ),
      "The ship's average density including enclosed air is less than water",
      [
        "The hollow hull traps air, lowering average density below 1000 kg/m³.",
        "Shape and enclosed air matter for floating.",
      ],
    ),
    q1(
      "kcphys2-a-density-21",
      "advanced",
      "A solid of density 2500 kg/m³ and mass 500 g is fully immersed in water. The volume of water displaced is:",
      num(0.0002, "m³"),
      "0.0002 m³ (= 200 cm³)",
      [
        "V = m/ρ = 0.5/2500 = 2 × 10⁻⁴ m³.",
        "Displaced volume equals the solid's own volume.",
      ],
    ),
    q1(
      "kcphys2-a-density-22",
      "advanced",
      "An object of mass 2 kg and volume 0.004 m³ is placed in a liquid of density 1400 kg/m³. Its density is 500 kg/m³, so it will:",
      mcq(
        [
          "sink",
          "float partially submerged",
          "float fully submerged",
          "dissolve",
        ],
        1,
      ),
      "Float partially submerged",
      [
        "Object density 500 < liquid 1400 → floats; submerged fraction = 500/1400 ≈ 0.36, so it floats partially submerged.",
        "Floatation fraction equals the density ratio.",
      ],
    ),
    q1(
      "kcphys2-a-density-23",
      "standard",
      "A liquid of density 1200 kg/m³ is mixed with an equal volume of water (1000 kg/m³). The mixture's density is closest to:",
      num(1100, "kg/m³"),
      "≈ 1100 kg/m³",
      [
        "Equal volumes → average density ≈ (1200 + 1000)/2 = 1100 kg/m³.",
        "Equal masses would give harmonic mean, but volumes are equal here.",
      ],
    ),
    q1(
      "kcphys2-a-density-24",
      "foundation",
      "The density of a gas is much less than that of a liquid mainly because:",
      mcq(
        [
          "gas particles are larger",
          "gas particles are much farther apart",
          "gas has no mass",
          "gas is always hot",
        ],
        1,
      ),
      "Gas particles are much farther apart",
      [
        "Large intermolecular spacing → little mass per unit volume.",
        "Density reflects particle spacing.",
      ],
    ),
    q1(
      "kcphys2-a-density-25",
      "standard",
      "Two blocks have the same mass but different volumes. The denser block has:",
      mcq(
        [
          "the larger volume",
          "the smaller volume",
          "the same volume",
          "no mass",
        ],
        1,
      ),
      "The smaller volume",
      [
        "ρ = m/V; fixed m, higher ρ → smaller V.",
        "Density and volume are inversely related at fixed mass.",
      ],
    ),
    q1(
      "kcphys2-a-density-26",
      "advanced",
      "A floating block displaces 0.002 m³ of water. The weight of the water displaced (ρ = 1000 kg/m³, g = 10) is:",
      num(20, "N"),
      "20 N",
      [
        "Weight displaced = ρVg = 1000 × 0.002 × 10 = 20 N.",
        "This equals the weight of the floating object (Archimedes).",
      ],
    ),
  ],
});

const hydrostaticsBuoyancy = makeConcept({
  slug: "hydrostatics-and-buoyancy",
  title: "Hydrostatic pressure and buoyancy",
  summary:
    "Apply P = hρg to calculate pressure and force on submerged surfaces, and explain buoyancy with Archimedes' principle.",
  lesson: {
    objectives: [
      "Calculate hydrostatic pressure and force on submerged surfaces",
      "Explain buoyancy and Archimedes' principle",
      "Relate buoyant force to weight of displaced fluid",
    ],
    explanation: [
      "The pressure at depth h in a liquid of density ρ is P = hρg. Because pressure increases with depth, the upward force on the bottom of a submerged object exceeds the downward force on its top — this difference is the buoyant force. For a rectangular surface of area A at depth h, the force is F = P × A = hρgA.",
      "Archimedes' principle states that the buoyant force on a body equals the weight of the fluid it displaces: F_b = ρ_fluid × V_displaced × g. An object floats when its weight equals the buoyant force, i.e. when the weight of displaced fluid equals the object's weight. A fully submerged object experiences buoyancy equal to the weight of the fluid occupying its volume.",
      "The apparent weight of a submerged object is its true weight minus the buoyant force — this is why objects feel lighter in water. Relative density (specific gravity) can be found by weighing an object in air and in water: RD = W_air/(W_air − W_water).",
      "Hydrostatic pressure is used in dams (thicker at base), submarines (ballast tanks), hydrometers and the design of ships and bridges.",
    ],
    keyFacts: [
      {
        title: "Hydrostatic pressure",
        statement: "P = hρg; force on area A is F = hρgA.",
      },
      {
        title: "Archimedes' principle",
        statement: "Buoyant force = weight of displaced fluid = ρVg.",
      },
      {
        title: "Floating condition",
        statement: "Floats when weight of displaced fluid = weight of object.",
      },
      {
        title: "Apparent weight",
        statement: "W_apparent = W_true − buoyant force.",
      },
      {
        title: "Relative density",
        statement: "RD = W_air / (W_air − W_water).",
      },
    ],
    workedExample: {
      problem:
        "A block of volume 0.001 m³ is fully immersed in water (ρ = 1000 kg/m³, g = 10). Calculate the buoyant force.",
      steps: [
        "F_b = ρVg = 1000 × 0.001 × 10 = 10 N.",
        "The buoyant force equals the weight of 1 kg (1 litre) of displaced water.",
      ],
      answer: "10 N.",
    },
    commonMistakes: [
      "Using the object's density instead of the fluid's density in F = ρVg",
      "Forgetting that only the displaced volume matters, not the object's full volume if partly submerged",
      "Mixing cm and m in hydrostatic calculations",
      "Thinking buoyancy depends on depth — for a fully submerged object it does not",
    ],
    realLifeLink:
      "Submarines dive by flooding ballast tanks; ships are designed with watertight hulls; divers feel lighter underwater; hydrometers test liquids.",
  },
  principles: [
    {
      kind: "formula",
      title: "Hydrostatic force",
      statement: "P = hρg; F on area A at depth h = hρgA.",
    },
    {
      kind: "law",
      title: "Archimedes' principle",
      statement:
        "Buoyant force on a body equals the weight of the fluid displaced.",
    },
    {
      kind: "principle",
      title: "Apparent weight",
      statement:
        "Apparent weight = true weight − buoyant force; objects feel lighter in fluids.",
    },
  ],
  questions: [
    q1(
      "kcphys2-a-hydro-01",
      "foundation",
      "The buoyant force on an object equals:",
      mcq(
        [
          "the object's weight",
          "the weight of the fluid displaced",
          "the object's volume",
          "the pressure at the surface",
        ],
        1,
      ),
      "The weight of the fluid displaced",
      ["Archimedes' principle.", "Buoyancy = weight of displaced fluid."],
    ),
    q1(
      "kcphys2-a-hydro-02",
      "foundation",
      "An object floats when:",
      mcq(
        [
          "its density is greatest",
          "the weight of displaced fluid equals its weight",
          "it is fully submerged",
          "the fluid is very shallow",
        ],
        1,
      ),
      "The weight of displaced fluid equals its weight",
      [
        "At floating equilibrium buoyancy balances weight.",
        "Condition for flotation.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-03",
      "foundation",
      "The formula for hydrostatic pressure at depth h is:",
      mcq(["P = F/A", "P = hρg", "P = ρgh²", "P = h/ρg"], 1),
      "P = hρg",
      ["Pressure in a liquid is P = hρg.", "Recall the formula."],
    ),
    q1(
      "kcphys2-a-hydro-04",
      "foundation",
      "An object immersed in water feels:",
      mcq(
        [
          "heavier",
          "lighter (apparent weight reduced)",
          "the same weight",
          "weightless always",
        ],
        1,
      ),
      "Lighter (apparent weight reduced)",
      [
        "Buoyancy opposes weight → apparent weight = true − buoyant.",
        "This is why swimmers feel light.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-05",
      "foundation",
      "The buoyant force on a fully submerged object depends on:",
      mcq(
        [
          "the object's depth below surface",
          "the volume of fluid displaced and its density",
          "the object's colour",
          "the object's temperature only",
        ],
        1,
      ),
      "The volume of fluid displaced and its density",
      [
        "F_b = ρ_fluid × V_displaced × g.",
        "Buoyancy is independent of depth once fully submerged.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-06",
      "standard",
      "Calculate the buoyant force on a block of volume 0.005 m³ fully immersed in water (ρ = 1000 kg/m³, g = 10).",
      num(50, "N"),
      "50 N",
      ["F_b = ρVg = 1000 × 0.005 × 10 = 50 N.", "Weight of displaced water."],
    ),
    q1(
      "kcphys2-a-hydro-07",
      "standard",
      "An object weighs 80 N in air and 50 N when fully immersed in water. The buoyant force is:",
      num(30, "N"),
      "30 N",
      [
        "Buoyant force = loss of apparent weight = 80 − 50 = 30 N.",
        "Apparent weight = true − buoyancy.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-08",
      "standard",
      "The relative density of an object weighing 60 N in air and 40 N in water is:",
      num(3),
      "3",
      [
        "RD = W_air/(W_air − W_water) = 60/(60−40) = 3.",
        "Relative density formula.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-09",
      "standard",
      "A ship floats because:",
      mcq(
        [
          "its engines push it up",
          "its average density is less than water",
          "it is made of cork only",
          "the sea is shallow",
        ],
        1,
      ),
      "Its average density is less than water",
      [
        "The hull encloses air, so average density < 1000 kg/m³.",
        "Shape and trapped air give flotation.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-10",
      "standard",
      "A block of wood floats with 60% of its volume submerged. The density of wood is approximately:",
      num(600, "kg/m³"),
      "600 kg/m³",
      [
        "Submerged fraction = ρ_wood/ρ_water = 0.6 → ρ_wood = 600 kg/m³.",
        "Floatation fraction equals density ratio.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-11",
      "standard",
      "A submerged object experiences a buoyant force of 25 N and weighs 40 N in air. Its apparent weight in water is:",
      num(15, "N"),
      "15 N",
      [
        "Apparent weight = 40 − 25 = 15 N.",
        "Subtract buoyant force from true weight.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-12",
      "standard",
      "The pressure at a depth of 3 m in oil of density 800 kg/m³ (g = 10) is:",
      num(24000, "Pa"),
      "24,000 Pa",
      ["P = 3 × 800 × 10 = 24,000 Pa.", "Apply P = hρg."],
    ),
    q1(
      "kcphys2-a-hydro-13",
      "standard",
      "A rectangular block of area 0.02 m² has its top face 2 m below the water surface. The force on the top face due to water pressure (ρ = 1000, g = 10) is:",
      num(400, "N"),
      "400 N",
      [
        "P = hρg = 2 × 1000 × 10 = 20,000 Pa; F = PA = 20,000 × 0.02 = 400 N.",
        "Force = pressure × area.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-14",
      "standard",
      "A submarine sinks by:",
      mcq(
        [
          "pumping air out of its ballast tanks",
          "filling ballast tanks with water",
          "increasing engine power",
          "removing its keel",
        ],
        1,
      ),
      "Filling ballast tanks with water",
      [
        "Water in ballast tanks increases weight and decreases average buoyancy.",
        "Submarines adjust average density with water ballast.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-15",
      "standard",
      "Archimedes' principle was discovered while the scientist was:",
      mcq(
        [
          "measuring the mass of a crown",
          "noticing displaced bathwater",
          "building a ship",
          "studying gas laws",
        ],
        1,
      ),
      "Noticing displaced bathwater",
      [
        "Legend: displaced water volume matched the crown's volume.",
        "Buoyancy equals weight of displaced fluid.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-16",
      "standard",
      "An object of volume 0.002 m³ floats with 0.0008 m³ submerged in water. Its weight is approximately (ρ = 1000 kg/m³, g = 10):",
      num(8, "N"),
      "8 N",
      [
        "Weight = weight of displaced water = 1000 × 0.0008 × 10 = 8 N.",
        "Only submerged volume displaces fluid.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-17",
      "advanced",
      "An object weighs 120 N in air and 72 N when fully immersed in a liquid of density 1000 kg/m³. The density of the object is:",
      num(2500, "kg/m³"),
      "2500 kg/m³",
      [
        "Buoyancy = 120 − 72 = 48 N = ρVg → V = 48/(1000×10) = 0.0048 m³. Mass = 12 kg. Density = 12/0.0048 = 2500 kg/m³.",
        "Combine buoyancy and weight equations to get volume and density.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-18",
      "advanced",
      "A hydrometer floats with 0.75 of its stem above the liquid. In a denser liquid it would:",
      mcq(
        [
          "sink deeper",
          "float higher with more stem above",
          "stay exactly the same",
          "submerge completely",
        ],
        1,
      ),
      "Float higher with more stem above",
      [
        "Denser liquid gives more buoyancy per displaced volume → less stem needed.",
        "Hydrometer readings rise with density.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-19",
      "advanced",
      "A block of ice of density 917 kg/m³ floats in sea water of density 1025 kg/m³. The fraction of the ice above the surface is approximately:",
      num(0.1054, undefined, 0.0005),
      "≈ 0.105 (about 10.5%)",
      [
        "Submerged fraction = 917/1025 ≈ 0.895; above = 1 − 0.895 ≈ 0.105.",
        "Density ratio gives submerged fraction.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-20",
      "advanced",
      "A body of mass 4 kg and density 800 kg/m³ floats in water (ρ = 1000 kg/m³, g = 10). The volume of water displaced is:",
      num(0.004, "m³"),
      "0.004 m³",
      [
        "Weight = 40 N. Displaced volume = weight of water supporting it / (ρg) = 40/(1000×10) = 0.004 m³ (its own volume is 4/800 = 0.005 m³, so 80% is submerged).",
        "Displaced volume is set by weight balance, not total volume.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-21",
      "foundation",
      "Pressure in a liquid increases with:",
      mcq(
        [
          "temperature only",
          "depth below the surface",
          "the colour of the liquid",
          "wind speed",
        ],
        1,
      ),
      "Depth below the surface",
      [
        "P = hρg — pressure grows linearly with depth.",
        "This is why ears 'pop' when diving.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-22",
      "standard",
      "A dam is built thicker at the base because:",
      mcq(
        [
          "water is denser at the bottom",
          "pressure and force from water increase with depth",
          "it uses less material",
          "the top is weaker metal",
        ],
        1,
      ),
      "Pressure and force from water increase with depth",
      [
        "P = hρg is greatest at the base.",
        "Structure must resist maximum force at bottom.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-23",
      "standard",
      "A cube of side 0.1 m is fully submerged in water. The volume displaced is:",
      num(0.001, "m³"),
      "0.001 m³ (1 litre)",
      ["V = 0.1³ = 0.001 m³.", "Cube volume = side cubed."],
    ),
    q1(
      "kcphys2-a-hydro-24",
      "advanced",
      "A cork of density 240 kg/m³ floats in water. The fraction submerged is:",
      num(0.24),
      "0.24 (24%)",
      [
        "Submerged fraction = ρ_cork/ρ_water = 240/1000 = 0.24.",
        "Floatation fraction equals density ratio.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-25",
      "standard",
      "Two immiscible liquids of densities 800 and 1200 kg/m³ meet at an interface in connected tubes open to the atmosphere. The denser liquid's free surface is:",
      mcq(
        [
          "level with the lighter liquid's surface",
          "lower than the lighter liquid's surface",
          "higher than the lighter liquid's surface",
          "impossible to determine",
        ],
        1,
      ),
      "Lower than the lighter liquid's surface",
      [
        "Pressure is equal at the interface: ρ_dense × h_dense = ρ_light × h_light, so the denser column is shorter and its free surface stands lower (like water below oil in a U-tube).",
        "Denser liquid needs less height to balance the same pressure.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-26",
      "advanced",
      "A body displaces 3 kg of water when fully immersed. Its apparent loss of weight is (g = 10):",
      num(30, "N"),
      "30 N",
      [
        "Loss of weight = weight of displaced water = 3 × 10 = 30 N.",
        "Archimedes: buoyant force equals displaced weight.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-27",
      "standard",
      "An object floats in mercury but sinks in water. Its density is between:",
      mcq(
        [
          "0 and 1000 kg/m³",
          "1000 and 13,600 kg/m³",
          "above 13,600 kg/m³",
          "below 0 kg/m³",
        ],
        1,
      ),
      "1000 and 13,600 kg/m³",
      [
        "Sinks in water (ρ > 1000) but floats in mercury (ρ < 13,600).",
        "Density lies between the two fluid densities.",
      ],
    ),
    q1(
      "kcphys2-a-hydro-28",
      "advanced",
      "A stone of mass 0.5 kg and density 2500 kg/m³ is lowered into water. The tension in the supporting string when fully submerged is approximately (ρ_water = 1000, g = 10):",
      num(3, "N"),
      "3 N",
      [
        "V = 0.5/2500 = 0.0002 m³; buoyancy = 1000×0.0002×10 = 2 N; tension = 5 − 2 = 3 N.",
        "Tension = weight − buoyant force.",
      ],
    ),
  ],
});

const elasticity = makeConcept({
  slug: "elasticity",
  title: "Elasticity",
  summary:
    "Apply Hooke's law to springs, distinguish elastic and plastic deformation, and use stress, strain and Young's modulus.",
  lesson: {
    objectives: [
      "State Hooke's law and the spring constant",
      "Distinguish elastic limit, plastic deformation and breaking point",
      "Define stress, strain and Young's modulus",
      "Calculate extension and energy stored in springs",
    ],
    explanation: [
      "Elasticity is the property of a material to return to its original shape after a deforming force is removed. Within the elastic limit, extension is directly proportional to applied force: F = kx, where k is the spring constant (stiffness) in N/m. Doubling the force doubles the extension, up to the elastic limit.",
      "Beyond the elastic limit the material deforms permanently (plastic deformation) and does not return to its original shape; at the breaking point it fractures. A spring's load-extension graph is a straight line through the origin up to the elastic limit, then curves over as plastic deformation begins.",
      "Stress is force per unit area (σ = F/A, in Pa); strain is the fractional change in length (ε = ΔL/L, dimensionless). Young's modulus E = stress/strain = (F/A)/(ΔL/L), measured in Pa, measures stiffness — a larger E means a stiffer material.",
      "The energy stored in a stretched spring is E = ½kx² (or the area under the force-extension graph). This elastic potential energy is used in catapults, trampolines, clock springs and shock absorbers.",
    ],
    keyFacts: [
      {
        title: "Hooke's law",
        statement: "F = kx within the elastic limit; k in N/m.",
      },
      {
        title: "Elastic limit",
        statement:
          "Beyond it, deformation is permanent; material breaks at breaking point.",
      },
      {
        title: "Stress and strain",
        statement: "σ = F/A (Pa); ε = ΔL/L (dimensionless).",
      },
      {
        title: "Young's modulus",
        statement: "E = stress/strain; measures stiffness.",
      },
      {
        title: "Elastic energy",
        statement: "E = ½kx² stored in a stretched spring.",
      },
    ],
    workedExample: {
      problem:
        "A spring extends 0.05 m under a load of 20 N. Calculate its spring constant and the extension under a load of 50 N.",
      steps: ["k = F/x = 20/0.05 = 400 N/m.", "x = F/k = 50/400 = 0.125 m."],
      answer: "k = 400 N/m; extension = 0.125 m.",
    },
    commonMistakes: [
      "Applying Hooke's law beyond the elastic limit",
      "Confusing stress (Pa) with force (N) or strain with extension in metres",
      "Using the wrong units — x must be in metres for k in N/m",
      "Thinking energy stored is kx² rather than ½kx²",
    ],
    realLifeLink:
      "Vehicle suspension springs, trampolines, diving boards, rubber bands and shock absorbers all rely on elasticity; engineers choose materials by Young's modulus.",
  },
  principles: [
    {
      kind: "law",
      title: "Hooke's law",
      statement: "F = kx within the elastic limit.",
    },
    {
      kind: "formula",
      title: "Stress, strain, Young's modulus",
      statement: "σ = F/A; ε = ΔL/L; E = σ/ε.",
    },
    {
      kind: "formula",
      title: "Elastic energy",
      statement: "E = ½kx².",
    },
  ],
  questions: [
    q1(
      "kcphys2-a-elastic-01",
      "foundation",
      "Hooke's law states that within the elastic limit:",
      mcq(
        [
          "extension is proportional to force",
          "force is proportional to mass",
          "extension is inversely proportional to force",
          "energy is constant",
        ],
        0,
      ),
      "Extension is proportional to force",
      ["F = kx — a straight-line load-extension graph.", "Recall Hooke's law."],
    ),
    q1(
      "kcphys2-a-elastic-02",
      "foundation",
      "The spring constant k has units of:",
      mcq(["N/m", "N·m", "J/m²", "kg/s"], 0),
      "N/m",
      ["k = F/x → newtons per metre.", "Stiffer spring → larger k."],
    ),
    q1(
      "kcphys2-a-elastic-03",
      "foundation",
      "A spring extends 0.02 m under a force of 10 N. Its spring constant is:",
      num(500, "N/m"),
      "500 N/m",
      ["k = F/x = 10/0.02 = 500 N/m.", "Divide force by extension."],
    ),
    q1(
      "kcphys2-a-elastic-04",
      "foundation",
      "Elasticity is the ability of a material to:",
      mcq(
        [
          "break easily",
          "return to its original shape after deformation",
          "conduct electricity",
          "expand when heated only",
        ],
        1,
      ),
      "Return to its original shape after deformation",
      [
        "Elastic materials recover; plastic ones do not.",
        "Definition of elasticity.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-05",
      "foundation",
      "Beyond the elastic limit, a material:",
      mcq(
        [
          "returns exactly to shape",
          "undergoes permanent deformation",
          "becomes elastic again",
          "loses all mass",
        ],
        1,
      ),
      "Undergoes permanent deformation",
      [
        "Past the elastic limit deformation is plastic.",
        "Recall the load-extension graph.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-06",
      "foundation",
      "Stress is defined as:",
      mcq(
        [
          "force per unit area",
          "force times length",
          "mass per volume",
          "extension per load",
        ],
        0,
      ),
      "Force per unit area",
      [
        "σ = F/A, measured in pascals.",
        "Stress is like pressure within the material.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-07",
      "foundation",
      "Strain is:",
      mcq(
        [
          "the change in length",
          "the fractional change in length",
          "the force applied",
          "the spring constant",
        ],
        1,
      ),
      "The fractional change in length",
      [
        "ε = ΔL/L — dimensionless.",
        "Strain is extension divided by original length.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-08",
      "standard",
      "A spring of constant 200 N/m is stretched by a force of 8 N. The extension is:",
      num(0.04, "m"),
      "0.04 m (4 cm)",
      ["x = F/k = 8/200 = 0.04 m.", "Rearrange F = kx."],
    ),
    q1(
      "kcphys2-a-elastic-09",
      "standard",
      "A spring stretches 5 cm under 25 N. The force needed for an extension of 8 cm is:",
      num(40, "N"),
      "40 N",
      [
        "k = 25/0.05 = 500 N/m; F = 500 × 0.08 = 40 N.",
        "Find k first, then apply F = kx.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-10",
      "standard",
      "The energy stored in a spring of constant 100 N/m stretched by 0.2 m is:",
      num(2, "J"),
      "2 J",
      [
        "E = ½kx² = 0.5 × 100 × 0.04 = 2 J.",
        "Elastic potential energy formula.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-11",
      "standard",
      "A wire of original length 2 m extends by 0.004 m under load. Its strain is:",
      num(0.002),
      "0.002",
      ["ε = ΔL/L = 0.004/2 = 0.002.", "Strain is fractional extension."],
    ),
    q1(
      "kcphys2-a-elastic-12",
      "standard",
      "A stress of 5 × 10⁶ Pa produces a strain of 0.002 in a metal. Young's modulus is:",
      num(2500000000, "Pa"),
      "2.5 × 10⁹ Pa",
      [
        "E = stress/strain = 5×10⁶/0.002 = 2.5×10⁹ Pa.",
        "Divide stress by strain.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-13",
      "standard",
      "Which material has the LARGEST Young's modulus (is most stiff)?",
      mcq(["rubber", "steel", "nylon", "wood"], 1),
      "Steel",
      [
        "Steel is very stiff — small strain for given stress.",
        "Compare E values; metals usually highest.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-14",
      "standard",
      "A load-extension graph of a spring within the elastic limit is:",
      mcq(
        [
          "a curve",
          "a straight line through the origin",
          "a horizontal line",
          "a parabola opening down",
        ],
        1,
      ),
      "A straight line through the origin",
      [
        "F = kx → linear, zero extension at zero force.",
        "Hooke's law gives a straight line.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-15",
      "standard",
      "Two springs have constants 100 N/m and 400 N/m. For the same force, the 400 N/m spring extends:",
      mcq(
        [
          "four times as much",
          "the same",
          "one quarter as much",
          "twice as much",
        ],
        2,
      ),
      "One quarter as much",
      ["x = F/k; quadrupling k quarters x.", "Stiffer spring extends less."],
    ),
    q1(
      "kcphys2-a-elastic-16",
      "standard",
      "A rubber band is stretched and released. It returns to shape because:",
      mcq(
        [
          "it is heated",
          "the deformation was within its elastic limit",
          "it has no mass",
          "air pushes it back",
        ],
        1,
      ),
      "The deformation was within its elastic limit",
      [
        "Elastic recovery only happens below the elastic limit.",
        "Exceeding it causes permanent stretch.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-17",
      "standard",
      "The elastic limit of a material is the point beyond which:",
      mcq(
        [
          "it melts",
          "it no longer returns fully to its original shape",
          "its density doubles",
          "it becomes a gas",
        ],
        1,
      ),
      "It no longer returns fully to its original shape",
      [
        "Elastic limit marks the onset of plastic deformation.",
        "Beyond it, deformation is permanent.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-18",
      "advanced",
      "A steel wire of cross-sectional area 2 × 10⁻⁶ m² supports a load of 500 N. The stress in the wire is:",
      num(250000000, "Pa"),
      "2.5 × 10⁸ Pa",
      ["σ = F/A = 500/(2×10⁻⁶) = 2.5×10⁸ Pa.", "Stress = force per unit area."],
    ),
    q1(
      "kcphys2-a-elastic-19",
      "advanced",
      "A material with Young's modulus 2 × 10¹¹ Pa is stretched to a strain of 0.001. The stress is:",
      num(200000000, "Pa"),
      "2 × 10⁸ Pa",
      [
        "stress = E × strain = 2×10¹¹ × 0.001 = 2×10⁸ Pa.",
        "Rearrange E = stress/strain.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-20",
      "advanced",
      "A spring compressed by 0.1 m stores 0.5 J of energy. Its spring constant is:",
      num(100, "N/m"),
      "100 N/m",
      ["0.5 = ½k(0.1)² → 0.5 = 0.005k → k = 100 N/m.", "Rearrange E = ½kx²."],
    ),
    q1(
      "kcphys2-a-elastic-21",
      "advanced",
      "A spring of constant 50 N/m is stretched by 0.4 m. The work done in stretching it is:",
      num(4, "J"),
      "4 J",
      [
        "Work = ½kx² = 0.5 × 50 × 0.16 = 4 J.",
        "Area under force-extension graph.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-22",
      "advanced",
      "Two identical springs each of constant k are joined end-to-end (in series). The combined spring constant is:",
      mcq(["2k", "k/2", "k", "4k"], 1),
      "k/2",
      [
        "Series springs share the extension: total extension doubles for same force → k_combined = k/2.",
        "Series combination halves stiffness per identical spring.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-23",
      "advanced",
      "Two identical springs each of constant k are joined side-by-side (in parallel). The combined spring constant is:",
      mcq(["k/2", "2k", "k", "k²"], 1),
      "2k",
      [
        "Parallel springs share the load: each carries half the force → combined stiffness doubles.",
        "Parallel combination adds spring constants.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-24",
      "standard",
      "A diving board bends and returns to its shape. This is an example of:",
      mcq(
        [
          "plastic deformation",
          "elastic deformation",
          "thermal expansion",
          "friction",
        ],
        1,
      ),
      "Elastic deformation",
      [
        "The board recovers fully → elastic behaviour.",
        "Everyday elasticity example.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-25",
      "advanced",
      "A wire stretches by 2 mm under a force of 30 N. Under a force of 45 N (still within the elastic limit) it stretches by:",
      num(0.003, "m"),
      "3 mm",
      [
        "Extension proportional to force: 2 mm × (45/30) = 3 mm.",
        "Hooke's law — linear scaling.",
      ],
    ),
    q1(
      "kcphys2-a-elastic-26",
      "standard",
      "Which of these is a plastic deformation?",
      mcq(
        [
          "stretching a spring within its limit",
          "bending a paper clip permanently",
          "compressing a sponge slightly",
          "stretching a rubber band and releasing",
        ],
        1,
      ),
      "Bending a paper clip permanently",
      [
        "Permanent bending beyond the elastic limit is plastic.",
        "Plastic deformation does not recover.",
      ],
    ),
  ],
});

const momentsAndStability = makeConcept({
  slug: "moments-and-stability",
  title: "Moments and stability",
  summary:
    "Calculate moments of forces, apply the principle of moments, and explain stability using centre of gravity.",
  lesson: {
    objectives: [
      "Define moment of a force and its unit",
      "Calculate moments and apply the principle of moments",
      "Explain couples and equilibrium of a body",
      "Describe stability using centre of gravity and base of support",
    ],
    explanation: [
      "The moment (turning effect) of a force about a point is M = F × d, where d is the perpendicular distance from the point to the line of action of the force. Unit: newton metre (N m). A larger force or a longer perpendicular distance gives a larger moment. The turning direction is clockwise or anticlockwise.",
      "The principle of moments states that for a body in equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments about any point. Two equal, opposite, parallel forces not through the same line form a couple — their moments add and produce pure rotation. Equilibrium requires zero resultant force AND zero resultant moment.",
      "Centre of gravity is the point where the whole weight of a body appears to act. An object is stable when its centre of gravity is low and the vertical line through it falls within the base of support; it topples when the line falls outside the base. Lowering the centre of gravity (wide stance, heavy base) and widening the base improve stability — used in racing cars, lamp posts and stacked blocks.",
      "Levers are rigid bars that rotate about a pivot (fulcrum): effort × effort arm = load × load arm. The three classes depend on the positions of effort, load and fulcrum.",
    ],
    keyFacts: [
      {
        title: "Moment",
        statement: "M = F × d (perpendicular distance); unit N m.",
      },
      {
        title: "Principle of moments",
        statement: "Clockwise moments = anticlockwise moments for equilibrium.",
      },
      {
        title: "Couple",
        statement: "Two equal, opposite, parallel forces; pure turning effect.",
      },
      {
        title: "Centre of gravity",
        statement:
          "Point where weight appears to act; stability needs it over the base.",
      },
      {
        title: "Stability",
        statement: "Low centre of gravity and wide base → more stable.",
      },
    ],
    workedExample: {
      problem:
        "A metre rule balances on a pivot at the 40 cm mark. A 6 N load hangs at the 10 cm mark. Where must a 4 N weight hang to balance it?",
      steps: [
        "Load moment about pivot: 6 N × (40 − 10) = 6 × 30 = 180 N cm anticlockwise.",
        "Let the 4 N weight hang x cm on the other side of the pivot: 4x = 180 → x = 45 cm. Its position on the rule = 40 + 45 = 85 cm.",
      ],
      answer: "At the 85 cm mark.",
    },
    commonMistakes: [
      "Using the distance along the rule instead of the perpendicular distance to the force",
      "Forgetting that equilibrium needs both zero resultant force and zero resultant moment",
      "Thinking a high centre of gravity is stable",
      "Ignoring direction (clockwise vs anticlockwise) when summing moments",
    ],
    realLifeLink:
      "Seesaws, wheelbarrows, nutcrackers, cranes and bicycle pedals use moments; racing cars have low centres of gravity and wide bases for stability at speed.",
  },
  principles: [
    {
      kind: "formula",
      title: "Moment of a force",
      statement: "M = F × d, where d is the perpendicular distance; unit N m.",
    },
    {
      kind: "law",
      title: "Principle of moments",
      statement:
        "For equilibrium, total clockwise moments equal total anticlockwise moments.",
    },
    {
      kind: "principle",
      title: "Stability",
      statement:
        "A body is stable if the vertical through its centre of gravity falls within its base of support.",
    },
  ],
  questions: [
    q1(
      "kcphys2-a-moment-01",
      "foundation",
      "The moment of a force about a point is:",
      mcq(
        [
          "force times time",
          "force times perpendicular distance from the point",
          "mass times velocity",
          "force divided by area",
        ],
        1,
      ),
      "Force times perpendicular distance from the point",
      ["M = F × d.", "Recall the definition of moment."],
    ),
    q1(
      "kcphys2-a-moment-02",
      "foundation",
      "The SI unit of moment is:",
      mcq(["newton", "joule", "newton metre", "watt"], 2),
      "Newton metre",
      ["Moment = N × m = N m.", "Distinct from joule (energy)."],
    ),
    q1(
      "kcphys2-a-moment-03",
      "foundation",
      "A force of 10 N acts at a perpendicular distance of 0.5 m from a pivot. The moment is:",
      num(5, "N m"),
      "5 N m",
      [
        "M = Fd = 10 × 0.5 = 5 N m.",
        "Multiply force by perpendicular distance.",
      ],
    ),
    q1(
      "kcphys2-a-moment-04",
      "foundation",
      "The principle of moments states that for equilibrium:",
      mcq(
        [
          "all forces must be zero",
          "clockwise moments equal anticlockwise moments",
          "mass must be minimal",
          "distance must be zero",
        ],
        1,
      ),
      "Clockwise moments equal anticlockwise moments",
      [
        "Sum of moments about any point = 0.",
        "Condition for rotational equilibrium.",
      ],
    ),
    q1(
      "kcphys2-a-moment-05",
      "foundation",
      "The centre of gravity of a body is:",
      mcq(
        [
          "the geometric centre always",
          "the point where the whole weight appears to act",
          "the pivot point",
          "the centre of the base",
        ],
        1,
      ),
      "The point where the whole weight appears to act",
      [
        "CG is where resultant weight acts.",
        "For uniform bodies it is the geometric centre.",
      ],
    ),
    q1(
      "kcphys2-a-moment-06",
      "foundation",
      "An object is most stable when its centre of gravity is:",
      mcq(
        [
          "high and narrow-based",
          "low and within a wide base",
          "at the top",
          "outside the base",
        ],
        1,
      ),
      "Low and within a wide base",
      ["Low CG + wide base → hard to topple.", "Stability rule."],
    ),
    q1(
      "kcphys2-a-moment-07",
      "foundation",
      "A couple consists of:",
      mcq(
        [
          "one large force",
          "two equal, opposite, parallel forces",
          "three forces at right angles",
          "a force and its weight",
        ],
        1,
      ),
      "Two equal, opposite, parallel forces",
      [
        "A couple produces pure rotation with no resultant force.",
        "Moments of a couple are equal and add.",
      ],
    ),
    q1(
      "kcphys2-a-moment-08",
      "standard",
      "A force of 20 N acts at a perpendicular distance of 0.3 m from a pivot. The moment is:",
      num(6, "N m"),
      "6 N m",
      ["M = 20 × 0.3 = 6 N m.", "Apply M = Fd."],
    ),
    q1(
      "kcphys2-a-moment-09",
      "standard",
      "A 5 N weight hangs 0.8 m from a pivot. To balance it, a force of 4 N must be applied at a distance of:",
      num(1, "m"),
      "1 m",
      ["5 × 0.8 = 4 × d → d = 4/4 = 1 m.", "Principle of moments."],
    ),
    q1(
      "kcphys2-a-moment-10",
      "standard",
      "On a see-saw, a heavier child sits closer to the pivot than a lighter child. This balances because:",
      mcq(
        [
          "heavier children always win",
          "moments on both sides are equal",
          "the see-saw is light",
          "gravity is weaker on one side",
        ],
        1,
      ),
      "Moments on both sides are equal",
      [
        "Clockwise moments = anticlockwise moments.",
        "Larger force × smaller distance can equal smaller force × larger distance.",
      ],
    ),
    q1(
      "kcphys2-a-moment-11",
      "standard",
      "A metre rule is pivoted at the 50 cm mark. A 4 N load hangs at the 20 cm mark. What downward load at the 80 cm mark balances it?",
      num(4, "N"),
      "4 N",
      [
        "Anticlockwise moment = 4 × (50 − 20) = 120 N cm; right side distance = 80 − 50 = 30 cm; F = 120/30 = 4 N.",
        "Principle of moments: clockwise = anticlockwise.",
      ],
    ),
    q1(
      "kcphys2-a-moment-12",
      "standard",
      "Opening a door is easier by pushing near the edge (handle) rather than near the hinge because:",
      mcq(
        [
          "the handle is smoother",
          "the perpendicular distance from the hinge is larger, giving a bigger moment",
          "the door weighs less there",
          "friction is lower at the edge",
        ],
        1,
      ),
      "The perpendicular distance from the hinge is larger, giving a bigger moment",
      [
        "M = Fd — larger d → larger moment for same force.",
        "Leverage principle.",
      ],
    ),
    q1(
      "kcphys2-a-moment-13",
      "standard",
      "A lever has effort arm 1.2 m and load arm 0.3 m. Its velocity ratio is:",
      num(4),
      "4",
      [
        "VR = effort arm / load arm = 1.2/0.3 = 4.",
        "Velocity ratio for a lever.",
      ],
    ),
    q1(
      "kcphys2-a-moment-14",
      "standard",
      "A body is in equilibrium when:",
      mcq(
        [
          "only forces balance",
          "both resultant force and resultant moment are zero",
          "it is moving at constant speed",
          "it is stationary only",
        ],
        1,
      ),
      "Both resultant force and resultant moment are zero",
      [
        "Translational AND rotational equilibrium.",
        "Two conditions for equilibrium.",
      ],
    ),
    q1(
      "kcphys2-a-moment-15",
      "standard",
      "A wheelbarrow is an example of a lever of class:",
      mcq(["first", "second", "third", "fourth"], 1),
      "Second",
      [
        "Load between fulcrum (wheel) and effort — class 2.",
        "Classify by fulcrum position.",
      ],
    ),
    q1(
      "kcphys2-a-moment-16",
      "standard",
      "Widening the base of a cabinet makes it more stable because:",
      mcq(
        [
          "it becomes heavier",
          "the centre of gravity stays within the base over a wider range",
          "friction increases",
          "it uses more wood",
        ],
        1,
      ),
      "The centre of gravity stays within the base over a wider range",
      [
        "Wider base → larger angle before CG line leaves support.",
        "Base width sets stability margin.",
      ],
    ),
    q1(
      "kcphys2-a-moment-17",
      "advanced",
      "A uniform metre rule of weight 2 N pivots at the 30 cm mark. To balance it, a downward weight must hang on the opposite side of the pivot. If the weight is 3 N, it must be placed at the mark:",
      mcq(["16.7 cm", "60 cm", "the 0 cm mark", "80 cm"], 0),
      "16.7 cm",
      [
        "Rule weight acts at its centre, 50 cm — 20 cm right of pivot → clockwise moment = 2 × 20 = 40 N cm. 3 N weight must give anticlockwise moment 40 N cm → distance = 40/3 ≈ 13.3 cm left of pivot → position = 30 − 13.3 ≈ 16.7 cm.",
        "Moment of rule's weight about pivot vs balancing weight.",
      ],
    ),
    q1(
      "kcphys2-a-moment-18",
      "advanced",
      "A see-saw is pivoted at its centre. A 30 kg child sits 1 m from the pivot on one side. What mass child must sit 3 m from the pivot on the other side to balance?",
      num(10, "kg"),
      "10 kg",
      [
        "30 × 1 = m × 3 → m = 30/3 = 10 kg.",
        "Set clockwise and anticlockwise moments equal.",
      ],
    ),
    q1(
      "kcphys2-a-moment-19",
      "advanced",
      "A uniform rod of length 2 m and weight 30 N is pivoted at one end. The moment of its weight about the pivot is:",
      num(30, "N m"),
      "30 N m",
      [
        "Weight acts at centre (1 m from pivot): M = 30 × 1 = 30 N m.",
        "CG of uniform rod is at its midpoint.",
      ],
    ),
    q1(
      "kcphys2-a-moment-20",
      "advanced",
      "A block is pushed horizontally at its top edge and tips over more easily than when pushed at its base because:",
      mcq(
        [
          "top is heavier",
          "the line of action of the force is farther from the base, creating a larger overturning moment",
          "base is sticky",
          "friction is less at top",
        ],
        1,
      ),
      "The line of action of the force is farther from the base, creating a larger overturning moment",
      [
        "Higher push → larger moment about the bottom edge.",
        "Overturning moment vs restoring moment.",
      ],
    ),
    q1(
      "kcphys2-a-moment-21",
      "standard",
      "A bottle opener is a lever of class:",
      mcq(["first", "second", "third", "fourth"], 1),
      "Second",
      [
        "Load (bottle cap) lies between the fulcrum (bottle rim) and the effort — class 2.",
        "Classify by positions of fulcrum, load and effort.",
      ],
    ),
    q1(
      "kcphys2-a-moment-22",
      "standard",
      "A force of 8 N acts perpendicular to a door at 0.5 m from the hinge. The moment about the hinge is:",
      num(4, "N m"),
      "4 N m",
      ["M = 8 × 0.5 = 4 N m.", "Apply M = Fd."],
    ),
    q1(
      "kcphys2-a-moment-23",
      "advanced",
      "Two forces of 10 N each act in opposite directions at the ends of a 0.5 m bar (a couple). The moment of the couple is:",
      num(5, "N m"),
      "5 N m",
      [
        "M = F × separation = 10 × 0.5 = 5 N m.",
        "Couple moment = force × perpendicular separation.",
      ],
    ),
    q1(
      "kcphys2-a-moment-24",
      "standard",
      "A tall wardrobe is more likely to topple when:",
      mcq(
        [
          "its centre of gravity is low",
          "a horizontal force is applied near its top",
          "it stands on carpet",
          "the floor is level",
        ],
        1,
      ),
      "A horizontal force is applied near its top",
      [
        "Top force → larger moment about base edge → overturning.",
        "Overturning moment grows with force height.",
      ],
    ),
    q1(
      "kcphys2-a-moment-25",
      "advanced",
      "On a uniform metre rule pivoted at the 60 cm mark, a 5 N downward weight hangs at the 20 cm mark. What downward force at the 100 cm mark balances it?",
      mcq(["2.5 N", "5 N", "10 N", "1.25 N"], 1),
      "5 N",
      [
        "Left moment = 5 × (60 − 20) = 200 N cm; right distance = 100 − 60 = 40 cm; F = 200/40 = 5 N.",
        "Principle of moments.",
      ],
    ),
    q1(
      "kcphys2-a-moment-26",
      "foundation",
      "The turning effect of a force is increased by:",
      mcq(
        [
          "increasing the perpendicular distance",
          "decreasing the force",
          "moving the force toward the pivot",
          "reducing the mass",
        ],
        0,
      ),
      "Increasing the perpendicular distance",
      [
        "M = Fd — larger d gives larger moment.",
        "Longer lever arm → more turning effect.",
      ],
    ),
    q1(
      "kcphys2-a-moment-27",
      "standard",
      "A pair of tweezers is a lever of class:",
      mcq(["first", "second", "third", "fourth"], 2),
      "Third",
      [
        "Effort (squeezing the top) is applied between the fulcrum (joined end) and the load (tips) — class 3.",
        "Classify by positions of fulcrum, load and effort.",
      ],
    ),
    q1(
      "kcphys2-a-moment-28",
      "advanced",
      "A uniform 3 m ladder weighs 200 N. Its centre of gravity is at:",
      mcq(
        [
          "0.5 m from bottom",
          "1.5 m from bottom",
          "2 m from bottom",
          "3 m from bottom",
        ],
        1,
      ),
      "1.5 m from bottom",
      [
        "Uniform object's CG is at its midpoint: 3/2 = 1.5 m.",
        "Midpoint of a uniform body.",
      ],
    ),
    q1(
      "kcphys2-a-moment-29",
      "standard",
      "To make a see-saw balance, the heavier child should sit:",
      mcq(
        [
          "farther from the pivot",
          "closer to the pivot",
          "at the same distance",
          "off the see-saw",
        ],
        1,
      ),
      "Closer to the pivot",
      [
        "Larger weight × smaller distance can equal smaller weight × larger distance.",
        "Moment balance principle.",
      ],
    ),
    q1(
      "kcphys2-a-moment-30",
      "advanced",
      "A body of weight 60 N has its centre of gravity midway between two supports 1.0 m apart. The reaction at each support is:",
      mcq(["30 N each", "60 N each", "20 N and 40 N", "15 N each"], 0),
      "30 N each",
      [
        "CG at the midpoint → equal share: 60/2 = 30 N each.",
        "Symmetric loading gives equal reactions.",
      ],
    ),
  ],
});

export const kcsePhysF2ExpandA: StrandSeed[] = [
  {
    slug: "pressure-density-hydrostatics",
    title: "Pressure, Density and Hydrostatics",
    subStrands: [
      {
        slug: "pressure-in-fluids",
        title: "Pressure in fluids",
        description:
          "Pressure, atmospheric pressure, Pascal's principle and liquid pressure.",
        concepts: [pressureAndAtmospheric, density, hydrostaticsBuoyancy],
      },
      {
        slug: "elasticity",
        title: "Elasticity",
        description:
          "Hooke's law, stress, strain, Young's modulus and elastic energy.",
        concepts: [elasticity],
      },
    ],
  },
  {
    slug: "turning-effects",
    title: "Turning Effects of Forces",
    subStrands: [
      {
        slug: "moments-and-stability",
        title: "Moments and stability",
        description: "Moments, couples, equilibrium and stability of bodies.",
        concepts: [momentsAndStability],
      },
    ],
  },
];
