import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  net,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 9 Social Studies (Junior School), expansion strand B.
 * Strand: Environment, Population and Natural Hazards. Covers
 * environmental issues, conservation, population distribution,
 * population problems, natural hazards and disaster management.
 * Kenyan context. */

const envPollutionTable = table(
  ["Type of pollution", "Main source", "Effect"],
  [
    ["Air pollution", "Vehicle exhaust and factory smoke", "Breathing problems in cities"],
    ["Water pollution", "Sewage and waste in rivers", "Disease and unsafe water"],
    ["Soil pollution", "Agrochemicals and plastic", "Lower crop yields"],
    ["Noise pollution", "Loud music and traffic", "Stress and hearing loss"],
  ],
  "Types of pollution in Kenya",
);

const degradationNet = net(
  "Causes of land degradation in Kenya",
  [
    ["charcoal", "Charcoal burning", 0.15, 0.3],
    ["logging", "Logging", 0.15, 0.7],
    ["farming", "Unsustainable farming", 0.5, 0.15],
    ["grazing", "Overgrazing", 0.85, 0.3],
    ["deforest", "Deforestation", 0.5, 0.5],
    ["erosion", "Soil erosion", 0.5, 0.85],
  ],
  [
    ["charcoal", "deforest"],
    ["logging", "deforest"],
    ["farming", "deforest"],
    ["grazing", "erosion"],
    ["deforest", "erosion"],
  ],
  [
    ["Charcoal burning and logging remove trees.", "Fuelwood demand drives deforestation."],
    ["Unsustainable farming and overgrazing damage the land.", "Soil loses cover and fertility."],
    ["Deforestation and overgrazing lead to soil erosion.", "Topsoil is washed or blown away."],
  ],
  { caption: "Land degradation results from many human activities." },
);

const conservationFlow = flow(
  "Ways of conserving natural resources",
  [
    ["Protect forests", "Plant trees through afforestation and reforestation."],
    ["Conserve soil", "Use contour ploughing, terracing and cover crops."],
    ["Harvest water", "Build sand dams, pans and boreholes."],
    ["Manage waste", "Reduce, reuse and recycle household waste."],
    ["Use clean energy", "Use solar, biogas and LPG instead of firewood."],
  ],
);

const resourceTable = table(
  ["Resource", "Conservation method", "Example in Kenya"],
  [
    ["Forests", "Afforestation and reforestation", "Community tree planting in drylands"],
    ["Soil", "Contour ploughing and terracing", "Farmers on hillsides in western Kenya"],
    ["Water", "Rainwater harvesting", "Sand dams in Kitui County"],
    ["Wildlife", "Protection and conservancies", "KWS and community conservancies"],
  ],
  "Conserving natural resources in Kenya",
);

const densityTable = table(
  ["Area", "Population density", "Main reason"],
  [
    ["Western highlands (Kisii, Kakamega)", "High", "Reliable rain and fertile soil"],
    ["Central highlands (Kiambu, Nyeri)", "High", "Good farming and proximity to Nairobi"],
    ["Nairobi", "Very high", "City jobs, services and opportunities"],
    ["Northern and eastern Kenya", "Very low", "Arid climate and poor soils"],
  ],
  "Population distribution in Kenya",
);

const settlementFlow = flow(
  "Factors influencing where people settle",
  [
    ["Relief and climate", "People prefer flat land, reliable rain and mild temperatures."],
    ["Soil fertility", "Fertile soils attract farmers and support food production."],
    ["Water availability", "Rivers, lakes and boreholes support settlement."],
    ["Transport links", "Roads and railways make trade and movement easier."],
    ["Economic opportunities", "Jobs, markets and services draw people to towns."],
  ],
);

const censusFlow = flow(
  "How a national census works",
  [
    ["Planning", "Government sets census dates and trains enumerators."],
    ["Enumeration", "Enumerators visit every household and record details."],
    ["Data processing", "Information is compiled, checked and analysed."],
    ["Publication", "Results guide planning, budgets and development projects."],
  ],
);

const hazardTable = table(
  ["Hazard", "Where it occurs", "Main effect"],
  [
    ["Drought", "Arid and semi-arid lands", "Crop failure and livestock deaths"],
    ["Floods", "Western Kenya, Rift Valley, coast", "Destruction of homes and crops"],
    ["Landslides", "Western highlands, parts of Nairobi", "Burial of homes and roads"],
    ["Volcanic eruption", "Longonot and Suswa near Naivasha", "Ash, lava and displacement"],
  ],
  "Natural hazards in Kenya",
);

const drmRing = ring(
  "The disaster management cycle",
  [
    ["Mitigation", "Reduce disaster risk before it happens."],
    ["Preparedness", "Plan, train and keep emergency supplies."],
    ["Response", "Rescue, evacuate and provide relief."],
    ["Recovery", "Rebuild and restore normal life."],
  ],
  { centre: "Disaster risk reduction", caption: "The cycle repeats to build resilience." },
);

/* ------------------------------------------------------------------ */
/* Strand: Environment, Population and Natural Hazards                 */
/* ------------------------------------------------------------------ */

export const socialStudies9ExpandB: StrandSeed = {
  slug: "environment-population-and-natural-hazards",
  title: "Environment, Population and Natural Hazards",
  subStrands: [
    {
      slug: "environment-and-natural-resources",
      title: "Environment and Natural Resources",
      description:
        "Identify environmental issues in Kenya and explain how natural resources can be conserved.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "environmental-issues-in-kenya",
          title: "Environmental issues in Kenya",
          summary:
            "Describe pollution, deforestation, land degradation and climate change and their effects.",
          lesson: {
            objectives: [
              "Define environment and pollution",
              "Identify types of pollution and their causes",
              "Explain the effects of deforestation and land degradation",
              "Describe how climate change affects Kenya",
            ],
            explanation: [
              "The environment is everything around us: air, water, land, plants, animals and people. Pollution means introducing harmful substances or waste into the environment. Kenya faces several environmental issues, including pollution, deforestation, land degradation and climate change.",
              "Types of pollution include air pollution (vehicle exhaust and factory smoke in cities like Nairobi), water pollution (sewage and waste dumped in rivers), soil pollution (agrochemicals and plastic) and noise pollution (loud music and traffic).",
              "Deforestation means cutting down trees. It happens mainly for charcoal, fuelwood, timber and farming land. Effects include soil erosion, reduced rainfall, loss of wildlife habitat and climate change. Land degradation and desertification affect the drylands of northern and eastern Kenya.",
              "Climate change means long-term changes in weather patterns. In Kenya it brings irregular rainfall, prolonged droughts and severe floods. Protecting the environment is a shared responsibility of government, communities and individuals.",
            ],
            keyFacts: [
              {
                title: "Environment",
                statement:
                  "All living and non-living things around us: air, water, land, plants and animals.",
              },
              {
                title: "Pollution",
                statement:
                  "Introducing harmful substances or waste into the environment.",
              },
              {
                title: "Deforestation",
                statement:
                  "Cutting down trees; causes soil erosion and reduces rainfall.",
              },
              {
                title: "Desertification",
                statement:
                  "Land degradation that turns fertile areas into desert-like land.",
              },
              {
                title: "Climate change",
                statement:
                  "Long-term changes in weather causing droughts and floods in Kenya.",
              },
            ],
            workedExample: {
              problem:
                "Why does charcoal burning in Kenya's drylands harm the environment?",
              steps: [
                "Charcoal is made by cutting down trees.",
                "Tree loss causes soil erosion, reduces rainfall and destroys wildlife habitat.",
              ],
              answer:
                "Charcoal burning causes deforestation, leading to soil erosion, less rainfall and habitat loss",
            },
            commonMistakes: [
              "Thinking only factories cause pollution — households also pollute",
              "Believing trees regrow quickly after cutting",
              "Thinking pollution only affects cities — it affects rural areas too",
            ],
            realLifeLink:
              "Nairobi experiences severe air pollution from vehicles, while many Kenyan rivers are polluted by waste from towns and farms.",
            diagrams: [envPollutionTable, degradationNet],
          },
          principles: [
            {
              kind: "definition",
              title: "Environment",
              statement:
                "All the living and non-living things that surround us.",
            },
            {
              kind: "definition",
              title: "Pollution",
              statement:
                "The introduction of harmful substances into the environment.",
            },
            {
              kind: "principle",
              title: "Conservation",
              statement:
                "The environment must be protected for present and future generations.",
            },
          ],
          questions: [
            q1(
              "ss9b-env-01",
              "foundation",
              "The environment refers to:",
              mcq(
                [
                  "Only animals and plants",
                  "All living and non-living things around us",
                  "Only air and water",
                  "Only the soil",
                ],
                1,
              ),
              "All living and non-living things around us",
              ["The environment includes everything around us."],
            ),
            q1(
              "ss9b-env-02",
              "foundation",
              "Which of the following is NOT a type of pollution?",
              mcq(
                [
                  "Air pollution",
                  "Water pollution",
                  "Soil pollution",
                  "Population growth",
                ],
                3,
              ),
              "Population growth",
              ["Population growth is not pollution."],
            ),
            q1(
              "ss9b-env-03",
              "foundation",
              "Deforestation means:",
              mcq(
                [
                  "Planting new trees",
                  "Cutting down trees",
                  "Cleaning rivers",
                  "Building dams",
                ],
                1,
              ),
              "Cutting down trees",
              ["Deforestation is the removal of trees."],
            ),
            q1(
              "ss9b-env-04",
              "foundation",
              "The main cause of deforestation in Kenya's drylands is:",
              mcq(
                [
                  "Charcoal burning and fuelwood collection",
                  "Fishing",
                  "Mining gold",
                  "Building roads",
                ],
                0,
              ),
              "Charcoal burning and fuelwood collection",
              ["Dryland communities rely on wood fuel."],
            ),
            q1(
              "ss9b-env-05",
              "foundation",
              "Soil erosion is best described as:",
              mcq(
                [
                  "Washing away of topsoil by water or wind",
                  "Adding fertiliser to soil",
                  "Planting trees",
                  "Making terraces",
                ],
                0,
              ),
              "Washing away of topsoil by water or wind",
              ["Erosion removes the fertile topsoil."],
            ),
            q1(
              "ss9b-env-06",
              "foundation",
              "Dumping sewage and waste into rivers causes:",
              mcq(
                ["Water pollution", "Air pollution", "Noise pollution", "Soil fertility"],
                0,
              ),
              "Water pollution",
              ["Waste in water bodies pollutes them."],
            ),
            q1(
              "ss9b-env-07",
              "foundation",
              "Vehicle exhaust fumes in cities mainly cause:",
              mcq(
                ["Air pollution", "Soil pollution", "Water pollution", "Light pollution"],
                0,
              ),
              "Air pollution",
              ["Exhaust fumes release harmful gases."],
            ),
            q1(
              "ss9b-env-08",
              "foundation",
              "Desertification is the process by which:",
              mcq(
                [
                  "Land becomes desert-like due to land degradation",
                  "Rainforests grow",
                  "Soil becomes more fertile",
                  "Rivers dry up completely",
                ],
                0,
              ),
              "Land becomes desert-like due to land degradation",
              ["Desertification is a form of land degradation."],
            ),
            q1(
              "ss9b-env-09",
              "foundation",
              "Using too much agrochemical on farms mainly pollutes:",
              mcq(
                ["The soil", "The air only", "The oceans", "The stratosphere"],
                0,
              ),
              "The soil",
              ["Chemicals build up in the soil and water."],
            ),
            q1(
              "ss9b-env-10",
              "standard",
              "State two effects of deforestation in Kenya.",
              text([
                "soil erosion and reduced rainfall; also loss of wildlife habitat and climate change",
                "soil erosion and loss of wildlife habitat",
                "reduced rainfall and climate change",
              ]),
              "e.g. soil erosion and reduced rainfall",
              ["Any two effects of deforestation."],
            ),
            q1(
              "ss9b-env-11",
              "standard",
              "Give two causes of water pollution in Kenyan rivers.",
              text([
                "dumping waste and sewage; also agrochemical run-off and plastic",
                "sewage discharge and waste dumping",
                "plastic waste and farm chemicals",
              ]),
              "e.g. dumping waste and sewage",
              ["Any two causes of water pollution."],
            ),
            q1(
              "ss9b-env-12",
              "standard",
              "Explain how air pollution affects people living in Nairobi.",
              text([
                "vehicle and factory smoke cause breathing problems, eye irritation and lung diseases",
                "polluted air causes respiratory illnesses and eye irritation",
                "people suffer breathing difficulties from smog",
              ]),
              "Air pollution causes breathing problems and lung diseases",
              ["Must link pollution to health effects."],
            ),
            q1(
              "ss9b-env-13",
              "standard",
              "What is land degradation? Give two causes.",
              text([
                "the decline in quality of land; caused by deforestation and overgrazing",
                "loss of soil fertility; caused by erosion and poor farming",
                "deterioration of land quality through misuse",
              ]),
              "Land degradation is the decline in land quality, caused by deforestation, overgrazing or poor farming",
              ["Define degradation and name causes."],
            ),
            bq({
              key: "ss9b-env-14",
              difficulty: "standard",
              prompt:
                "Explain how climate change affects rainfall patterns in Kenya.",
              answer: text([
                "rainfall becomes irregular; droughts become longer and floods more severe",
                "climate change causes unpredictable rains, droughts and floods",
                "rain patterns change leading to dry spells and heavy rains",
              ]),
              finalAnswer:
                "Rainfall becomes irregular, causing longer droughts and more severe floods",
              steps: [
                ["Climate change alters weather patterns.", "Identify the mechanism.", "M1"],
                ["Kenya experiences irregular rains, droughts and floods.", "State the effects.", "A1"],
              ],
              notes: ["Accept drought, floods or unpredictable rainfall."],
            }),
            q1(
              "ss9b-env-15",
              "standard",
              "Why is soil pollution dangerous for food production?",
              text([
                "chemicals and waste in soil reduce fertility and can enter food, harming health",
                "polluted soil produces less food and unsafe crops",
                "toxic substances in soil lower yields and contaminate food",
              ]),
              "Polluted soil lowers crop yields and can contaminate food",
              ["Link soil pollution to food supply and health."],
            ),
            q1(
              "ss9b-env-16",
              "standard",
              "State two ways individuals contribute to environmental pollution.",
              text([
                "littering and burning waste; also using plastics and agrochemicals carelessly",
                "dumping waste and using plastic bags",
                "burning rubbish and wasting water",
              ]),
              "e.g. littering and burning waste",
              ["Any two household contributions."],
            ),
            q1(
              "ss9b-env-17",
              "standard",
              "Noise pollution is mainly caused by:",
              mcq(
                [
                  "Loud music, traffic and machinery",
                  "Clean rivers",
                  "Tree planting",
                  "Solar panels",
                ],
                0,
              ),
              "Loud music, traffic and machinery",
              ["Excessive noise harms people and wildlife."],
            ),
            q1(
              "ss9b-env-18",
              "standard",
              "Describe one effect of desertification on pastoral communities.",
              text([
                "pastoralists lose grazing land and livestock die, causing hunger and poverty",
                "loss of pasture reduces livestock numbers and livelihoods",
                "communities face food shortages as land turns to desert",
              ]),
              "Desertification reduces grazing land, causing livestock losses and hunger",
              ["Must connect land degradation to livelihoods."],
            ),
            bq({
              key: "ss9b-env-19",
              difficulty: "standard",
              prompt:
                "Compare air pollution and water pollution by giving one similarity and one difference.",
              answer: text([
                "similarity: both harm human health; difference: air pollution affects breathing while water pollution spreads disease through drinking water",
                "both pollute the environment and harm health; air comes from smoke while water comes from waste",
                "similarity is harm to health; difference is source — air from vehicles, water from waste",
              ]),
              finalAnswer:
                "Both harm health; air pollution comes from smoke while water pollution comes from waste",
              steps: [
                ["Both are types of pollution harming health.", "State the similarity.", "M1"],
                ["Air pollution is from smoke; water pollution is from waste.", "State the difference.", "A1"],
              ],
            }),
            bq({
              key: "ss9b-env-20",
              difficulty: "advanced",
              prompt:
                "A county reports declining water quality in its main river. Identify three likely causes and suggest a remedy for each.",
              answer: text([
                "causes: sewage discharge, waste dumping, agrochemical run-off; remedies: build sewage plants, enforce anti-dumping laws, promote organic farming",
                "sewage, waste dumping and farm chemicals; treat sewage, ban dumping and reduce agrochemical use",
                "pollution from towns and farms; build treatment plants, enforce laws and educate farmers",
              ]),
              finalAnswer:
                "Sewage, waste dumping and agrochemicals cause it; treat sewage, enforce laws and reduce chemicals",
              steps: [
                ["Name three causes.", "Sewage, dumping, agrochemicals.", "M1"],
                ["Suggest matching remedies.", "Treatment, enforcement, organic farming.", "A1"],
                ["Link each remedy to a cause.", "One-to-one matching.", "A1"],
              ],
              notes: ["Accept any three plausible causes with remedies."],
            }),
            q1(
              "ss9b-env-21",
              "advanced",
              "Evaluate the statement: 'Deforestation is the biggest environmental threat facing Kenya.'",
              text([
                "it is a major threat because it causes soil erosion, drought and climate change, but pollution and land degradation are also serious",
                "deforestation is serious but not the only threat; pollution and desertification also matter",
                "partly true — deforestation drives many problems but other issues exist",
              ]),
              "Deforestation is a major threat, but pollution and land degradation are also serious",
              ["Balanced evaluation required."],
            ),
            bq({
              key: "ss9b-env-22",
              difficulty: "advanced",
              prompt:
                "Design a three-step school campaign to reduce environmental pollution.",
              answer: text([
                "step 1: awareness talks and posters; step 2: clean-up days and recycling bins; step 3: tree planting and a no-littering rule",
                "educate students, organise clean-ups and recycle waste, plant trees",
                "awareness, waste management and tree planting",
              ]),
              finalAnswer:
                "Awareness campaign, clean-up and recycling, then tree planting",
              steps: [
                ["Step 1: awareness and education.", "First practical step.", "B1"],
                ["Step 2: clean-ups and waste management.", "Second practical step.", "B1"],
                ["Step 3: tree planting or long-term action.", "Sustainable third step.", "A1"],
              ],
            }),
            q1(
              "ss9b-env-23",
              "advanced",
              "Explain the link between environmental degradation and food security in Kenya.",
              text([
                "degraded land and polluted water reduce crop yields and contaminate food, threatening food security",
                "soil erosion and drought lower food production, making food scarce and expensive",
                "environmental damage reduces farmland quality and water, causing food shortages",
              ]),
              "Environmental degradation reduces crop yields and water quality, threatening food security",
              ["Must link degradation to food supply."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "conserving-natural-resources",
          title: "Conserving natural resources",
          summary:
            "Explain sustainable use of resources through afforestation, soil and water conservation and clean energy.",
          lesson: {
            objectives: [
              "Define natural resources and conservation",
              "Explain sustainable development",
              "Describe methods of conserving forests, soil, water and wildlife",
              "Explain the role of Environmental Impact Assessment",
            ],
            explanation: [
              "Natural resources are things from nature that people use to meet their needs: water, forests, minerals, wildlife, soil and air. Conservation means using these resources wisely so they last for future generations.",
              "Sustainable development means meeting the needs of today without compromising the ability of future generations to meet theirs. It balances economic development with environmental protection.",
              "Methods of conservation include afforestation and reforestation (planting trees), soil conservation (contour ploughing, terracing, cover crops), water harvesting (sand dams, pans), waste management (reduce, reuse, recycle) and using renewable energy like solar and biogas.",
              "Before big projects begin, Kenya requires an Environmental Impact Assessment (EIA) — a study of how the project will affect the environment. The Kenya Wildlife Service (KWS) and community conservancies protect wildlife from poaching and habitat loss.",
            ],
            keyFacts: [
              {
                title: "Natural resources",
                statement:
                  "Things from nature used to meet human needs: water, forests, wildlife, soil.",
              },
              {
                title: "Sustainable development",
                statement:
                  "Meeting today's needs without harming future generations' ability to meet theirs.",
              },
              {
                title: "EIA",
                statement:
                  "Environmental Impact Assessment — study of a project's environmental effects.",
              },
              {
                title: "Afforestation",
                statement:
                  "Planting trees in an area that had no forest before.",
              },
              {
                title: "Reforestation",
                statement:
                  "Replanting trees in areas where forests were removed.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Machakos wants to conserve soil on a sloping field. Suggest two methods.",
              steps: [
                "Use contour ploughing to slow run-off.",
                "Build terraces or plant cover crops to hold the soil.",
              ],
              answer:
                "Contour ploughing and terracing or cover crops",
            },
            commonMistakes: [
              "Confusing afforestation (new forests) with reforestation (replanting)",
              "Thinking conservation only means stopping all use of resources",
              "Believing EIA is optional for all projects",
            ],
            realLifeLink:
              "Kitui County's sand dams store rainwater for dry seasons, while many schools now use solar panels and biogas to cut fuel costs.",
            diagrams: [conservationFlow, resourceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Natural resources",
              statement:
                "Materials and conditions from nature used by people.",
            },
            {
              kind: "definition",
              title: "Conservation",
              statement:
                "The wise use and protection of natural resources.",
            },
            {
              kind: "principle",
              title: "Sustainability",
              statement:
                "Resources should be used so they remain available for the future.",
            },
          ],
          questions: [
            q1(
              "ss9b-cons-01",
              "foundation",
              "Conservation of natural resources means:",
              mcq(
                [
                  "Using resources wastefully",
                  "Using resources wisely so they last",
                  "Selling all resources",
                  "Ignoring nature",
                ],
                1,
              ),
              "Using resources wisely so they last",
              ["Conservation ensures resources remain available."],
            ),
            q1(
              "ss9b-cons-02",
              "foundation",
              "Reforestation means:",
              mcq(
                [
                  "Cutting down forests",
                  "Planting trees in areas where forests were removed",
                  "Protecting animals",
                  "Building dams",
                ],
                1,
              ),
              "Planting trees in areas where forests were removed",
              ["Reforestation restores lost forests."],
            ),
            q1(
              "ss9b-cons-03",
              "foundation",
              "Afforestation differs from reforestation because afforestation means:",
              mcq(
                [
                  "Planting trees where none existed before",
                  "Cutting trees",
                  "Watering crops",
                  "Mining minerals",
                ],
                0,
              ),
              "Planting trees where none existed before",
              ["Afforestation creates new forests."],
            ),
            q1(
              "ss9b-cons-04",
              "foundation",
              "Which is a renewable energy source?",
              mcq(
                ["Petrol", "Solar energy", "Diesel", "Coal"],
                1,
              ),
              "Solar energy",
              ["Solar energy is renewable and clean."],
            ),
            q1(
              "ss9b-cons-05",
              "foundation",
              "An Environmental Impact Assessment (EIA) is:",
              mcq(
                [
                  "A test for students",
                  "A study of how a project affects the environment",
                  "A type of soil",
                  "A weather report",
                ],
                1,
              ),
              "A study of how a project affects the environment",
              ["EIA assesses environmental effects before projects."],
            ),
            q1(
              "ss9b-cons-06",
              "foundation",
              "The three Rs of waste management are:",
              mcq(
                ["Read, write, recite", "Reduce, reuse, recycle", "Rain, river, road", "Rest, relax, recover"],
                1,
              ),
              "Reduce, reuse, recycle",
              ["The 3Rs manage waste sustainably."],
            ),
            q1(
              "ss9b-cons-07",
              "foundation",
              "Contour ploughing helps conserve:",
              mcq(["Soil", "Water only", "Air", "Wildlife"], 0),
              "Soil",
              ["Contour ploughing reduces soil erosion."],
            ),
            q1(
              "ss9b-cons-08",
              "foundation",
              "Sand dams are used mainly to:",
              mcq(
                ["Store rainwater", "Generate electricity", "Grow trees", "Stop erosion"],
                0,
              ),
              "Store rainwater",
              ["Sand dams harvest and store water."],
            ),
            q1(
              "ss9b-cons-09",
              "foundation",
              "The Kenya Wildlife Service (KWS) is responsible for:",
              mcq(
                [
                  "Managing and protecting wildlife",
                  "Building roads",
                  "Collecting taxes",
                  "Running schools",
                ],
                0,
              ),
              "Managing and protecting wildlife",
              ["KWS protects wildlife and parks."],
            ),
            q1(
              "ss9b-cons-10",
              "standard",
              "Explain the difference between reforestation and afforestation.",
              text([
                "reforestation replants trees where forests existed; afforestation plants trees where none existed",
                "reforestation restores old forests while afforestation creates new ones",
                "reforestation replants cleared land; afforestation plants new areas",
              ]),
              "Reforestation restores removed forests; afforestation creates new forests",
              ["Must distinguish the two correctly."],
            ),
            q1(
              "ss9b-cons-11",
              "standard",
              "State two ways farmers can conserve soil.",
              text([
                "contour ploughing and terracing; also cover crops and mulching",
                "terracing and planting cover crops",
                "contour ploughing and mulching",
              ]),
              "e.g. contour ploughing and terracing",
              ["Any two soil conservation methods."],
            ),
            q1(
              "ss9b-cons-12",
              "standard",
              "How does harvesting rainwater help communities in ASAL areas?",
              text([
                "it provides water for drinking, livestock and farming during dry seasons",
                "stored rainwater reduces dependence on distant water sources in dry areas",
                "rainwater harvesting gives water when rivers and boreholes dry up",
              ]),
              "Rainwater harvesting provides water during dry seasons",
              ["Link harvesting to dry-season needs."],
            ),
            q1(
              "ss9b-cons-13",
              "standard",
              "Why is solar energy considered a clean energy source?",
              text([
                "it produces no smoke or pollution and is renewable",
                "solar power does not release harmful gases like fossil fuels",
                "it is clean, renewable and reduces reliance on firewood",
              ]),
              "Solar energy is renewable and produces no pollution",
              ["Must mention clean and renewable."],
            ),
            bq({
              key: "ss9b-cons-14",
              difficulty: "standard",
              prompt:
                "Explain why an Environmental Impact Assessment is required before building a factory.",
              answer: text([
                "an EIA studies how the factory will affect air, water and land so harm can be prevented before construction",
                "the EIA predicts environmental damage and ensures the project is managed sustainably",
                "it identifies pollution risks so mitigation measures can be planned",
              ]),
              finalAnswer:
                "An EIA predicts environmental harm so it can be prevented before the factory is built",
              steps: [
                ["EIA studies a project's environmental effects.", "Define EIA.", "M1"],
                ["It helps prevent pollution and damage before construction.", "State the purpose.", "A1"],
              ],
            }),
            q1(
              "ss9b-cons-15",
              "standard",
              "Describe two benefits of using biogas instead of firewood.",
              text([
                "biogas reduces deforestation and indoor smoke pollution; it is renewable",
                "less tree cutting and cleaner cooking air",
                "biogas is renewable and reduces smoke that causes respiratory diseases",
              ]),
              "e.g. reduces deforestation and indoor air pollution",
              ["Any two benefits of biogas."],
            ),
            q1(
              "ss9b-cons-16",
              "standard",
              "State two ways communities can conserve wildlife.",
              text([
                "community conservancies and reporting poachers; also wildlife education",
                "conservancies and anti-poaching patrols",
                "protecting habitats and supporting KWS",
              ]),
              "e.g. community conservancies and anti-poaching patrols",
              ["Any two wildlife conservation methods."],
            ),
            q1(
              "ss9b-cons-17",
              "standard",
              "Terracing on hillsides mainly helps to:",
              mcq(
                [
                  "Reduce soil erosion",
                  "Increase rainfall",
                  "Grow more grass",
                  "Attract tourists",
                ],
                0,
              ),
              "Reduce soil erosion",
              ["Terraces hold soil and slow run-off."],
            ),
            q1(
              "ss9b-cons-18",
              "standard",
              "Explain how the 3Rs reduce environmental pollution.",
              text([
                "reducing waste, reusing items and recycling materials means less waste enters the environment",
                "the 3Rs cut the amount of waste dumped or burned, lowering pollution",
                "reducing, reusing and recycling reduce landfill waste and pollution",
              ]),
              "The 3Rs reduce the amount of waste entering the environment",
              ["Explain each R's contribution."],
            ),
            bq({
              key: "ss9b-cons-19",
              difficulty: "standard",
              prompt:
                "A school wants to conserve water. Suggest two methods it can adopt.",
              answer: text([
                "install rainwater harvesting tanks and fix leaking taps; also use water-saving taps and education",
                "harvest rainwater and repair leaks",
                "rainwater tanks and water-saving devices",
              ]),
              finalAnswer:
                "Harvest rainwater and fix leaks or use water-saving devices",
              steps: [
                ["Method 1: rainwater harvesting.", "One conservation method.", "B1"],
                ["Method 2: fix leaks or water-saving taps.", "Second method.", "B1"],
              ],
            }),
            bq({
              key: "ss9b-cons-20",
              difficulty: "advanced",
              prompt:
                "Evaluate: 'Using renewable energy can solve Kenya's environmental problems.'",
              answer: text([
                "partly true: renewable energy reduces pollution and deforestation but does not solve all problems like soil erosion or waste",
                "renewable energy helps reduce pollution but other issues like land degradation need separate solutions",
                "it addresses energy-related pollution but cannot fix every environmental problem",
              ]),
              finalAnswer:
                "Renewable energy helps reduce pollution but cannot solve all environmental problems alone",
              steps: [
                ["State the strength.", "Renewables cut pollution and deforestation.", "M1"],
                ["State the limitation.", "Other issues remain unsolved.", "A1"],
              ],
            }),
            q1(
              "ss9b-cons-21",
              "advanced",
              "Explain how sustainable development balances present and future needs, with an example.",
              text([
                "sustainable development meets today's needs without harming future generations; e.g. harvesting water carefully so it lasts",
                "it uses resources wisely so future people still have them; example: reforestation",
                "balancing economic needs with conservation; example: sustainable fishing",
              ]),
              "Sustainable development meets present needs without compromising future resources",
              ["Definition plus example required."],
            ),
            bq({
              key: "ss9b-cons-22",
              difficulty: "advanced",
              prompt:
                "Suggest four measures a county government can take to conserve natural resources.",
              answer: text([
                "plant trees, enforce anti-poaching laws, promote rainwater harvesting and support clean energy",
                "afforestation, water harvesting, waste management and wildlife protection",
                "tree planting, soil conservation, water projects and renewable energy",
              ]),
              finalAnswer:
                "e.g. tree planting, water harvesting, waste management and wildlife protection",
              steps: [
                ["Name two measures.", "Any two conservation measures.", "B1"],
                ["Name two more.", "Any two more measures.", "B1"],
                ["Ensure they are county-level actions.", "Measures must be practical for a county.", "A1"],
              ],
            }),
            q1(
              "ss9b-cons-23",
              "advanced",
              "Why is conserving natural resources a responsibility of both government and citizens?",
              text([
                "government must make and enforce laws while citizens must follow them and adopt sustainable practices",
                "governments provide policies and enforcement; citizens reduce waste and conserve daily",
                "both share the duty: leaders plan conservation and people practise it",
              ]),
              "Government enforces conservation laws while citizens practise sustainable use",
              ["Must mention both roles."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "population-and-settlement",
      title: "Population and Settlement",
      description:
        "Describe Kenya's population distribution and explain population problems and the census.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "population-distribution-in-kenya",
          title: "Population distribution in Kenya",
          summary:
            "Explain population density and the factors influencing where people live in Kenya.",
          lesson: {
            objectives: [
              "Define population, density and distribution",
              "Describe Kenya's population distribution",
              "Explain factors influencing settlement",
              "Describe settlement patterns",
            ],
            explanation: [
              "Population is the number of people living in an area. Population density is the number of people per unit area, such as per square kilometre. Distribution is how people are spread across a country.",
              "Kenya's 2022 census counted about 47.6 million people. Most Kenyans live in the highlands west of the Rift Valley — Kisii, Kakamega, Nyeri and Kiambu — where rainfall is reliable, soils are fertile and transport is good. The northern and eastern parts, such as Turkana and Mandera, are sparsely populated because they are arid.",
              "Several factors influence where people settle: relief and climate, soil fertility, water availability, transport links and economic opportunities. Flat land, good rain, fertile soil, roads and jobs attract people; deserts, mountains and remoteness repel them.",
              "Settlement patterns include nucleated (clustered together), linear (along roads or rivers) and dispersed (scattered). Urban areas like Nairobi, Mombasa and Kisumu have high density; rural settlements are smaller.",
            ],
            keyFacts: [
              {
                title: "Population density",
                statement:
                  "Number of people per unit area, e.g. per square kilometre.",
              },
              {
                title: "Kenya's population",
                statement:
                  "About 47.6 million people (2022 census), mostly in the western highlands.",
              },
              {
                title: "Dense areas",
                statement:
                  "Kisii, Kakamega, Nyeri, Kiambu and Nairobi — good rain, soil and jobs.",
              },
              {
                title: "Sparse areas",
                statement:
                  "Turkana, Mandera and Wajir — arid climate and poor soils.",
              },
            ],
            workedExample: {
              problem:
                "Why is Kisii densely populated while Turkana is sparsely populated?",
              steps: [
                "Kisii has reliable rainfall and fertile soil.",
                "Turkana is arid with poor soils and few water sources.",
              ],
              answer:
                "Kisii has good rain, soil and farming while Turkana is arid and dry",
            },
            commonMistakes: [
              "Confusing population density with total population",
              "Thinking all of Kenya has the same population density",
              "Ignoring physical factors like climate when explaining distribution",
            ],
            realLifeLink:
              "Nairobi has one of the highest densities in Kenya, while Turkana County has one of the lowest.",
            diagrams: [densityTable, settlementFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Population density",
              statement: "Number of people per unit area.",
            },
            {
              kind: "definition",
              title: "Population distribution",
              statement:
                "The way people are spread across a country or region.",
            },
            {
              kind: "principle",
              title: "Settlement factors",
              statement:
                "Climate, soil, water, transport and jobs determine where people live.",
            },
          ],
          questions: [
            q1(
              "ss9b-pdist-01",
              "foundation",
              "Population density means:",
              mcq(
                [
                  "Total number of people in a country",
                  "Number of people per unit area",
                  "Number of births",
                  "Number of schools",
                ],
                1,
              ),
              "Number of people per unit area",
              ["Density measures crowding per area."],
            ),
            q1(
              "ss9b-pdist-02",
              "foundation",
              "Kenya's population according to the 2022 census was about:",
              mcq(
                ["25 million", "38 million", "47 million", "60 million"],
                2,
              ),
              "47 million",
              ["The 2022 census counted about 47.6 million."],
            ),
            q1(
              "ss9b-pdist-03",
              "foundation",
              "Most Kenyans live in:",
              mcq(
                [
                  "The arid north",
                  "The highlands west of the Rift Valley",
                  "The coastal strip only",
                  "The eastern deserts",
                ],
                1,
              ),
              "The highlands west of the Rift Valley",
              ["Highlands have good rain and farming."],
            ),
            q1(
              "ss9b-pdist-04",
              "foundation",
              "Which factor does NOT influence population distribution?",
              mcq(
                ["Rainfall", "Soil fertility", "Availability of transport", "Language spoken"],
                3,
              ),
              "Language spoken",
              ["Physical and economic factors matter, not language."],
            ),
            q1(
              "ss9b-pdist-05",
              "foundation",
              "Areas with reliable rainfall and fertile soil usually have:",
              mcq(
                ["Sparse population", "Dense population", "No population", "Only nomads"],
                1,
              ),
              "Dense population",
              ["Good farming attracts people."],
            ),
            q1(
              "ss9b-pdist-06",
              "foundation",
              "Turkana and Mandera counties are sparsely populated mainly because of:",
              mcq(
                [
                  "Too much rainfall",
                  "Arid climate and poor soils",
                  "Too many hospitals",
                  "Dense forests",
                ],
                1,
              ),
              "Arid climate and poor soils",
              ["Dry conditions limit settlement."],
            ),
            q1(
              "ss9b-pdist-07",
              "foundation",
              "Nairobi has a high population density because it is:",
              mcq(
                [
                  "A rural area",
                  "A major city with jobs and services",
                  "An island",
                  "A desert",
                ],
                1,
              ),
              "A major city with jobs and services",
              ["Cities attract people for opportunities."],
            ),
            q1(
              "ss9b-pdist-08",
              "foundation",
              "A settlement pattern where houses are clustered together is called:",
              mcq(["Dispersed", "Nucleated", "Linear", "Random"], 1),
              "Nucleated",
              ["Nucleated settlements are clustered."],
            ),
            q1(
              "ss9b-pdist-09",
              "foundation",
              "Settlements along roads or rivers are called:",
              mcq(["Nucleated", "Linear", "Dispersed", "Urban"], 1),
              "Linear",
              ["Linear settlements follow a line feature."],
            ),
            q1(
              "ss9b-pdist-10",
              "standard",
              "Explain two factors that attract people to settle in the Kenyan highlands.",
              text([
                "reliable rainfall and fertile soil for farming; also good transport and jobs",
                "good climate for farming and proximity to markets",
                "fertile soils and adequate rainfall",
              ]),
              "e.g. reliable rainfall and fertile soil",
              ["Any two highland attractions."],
            ),
            q1(
              "ss9b-pdist-11",
              "standard",
              "Why is the Rift Valley floor sparsely populated compared to the western highlands?",
              text([
                "the valley floor is drier with poorer soils while the highlands have reliable rain and fertile soil",
                "drier climate and less fertile land on the valley floor",
                "the western highlands have better rainfall and farming conditions",
              ]),
              "The Rift Valley floor is drier with poorer soils than the highlands",
              ["Compare climate and soil."],
            ),
            q1(
              "ss9b-pdist-12",
              "standard",
              "Describe the difference between urban and rural settlement.",
              text([
                "urban areas are large towns or cities with high density and services; rural areas are villages with low density and farming",
                "urban means city life with jobs and services; rural means village life with farms",
                "urban settlements are dense and commercial; rural are sparse and agricultural",
              ]),
              "Urban areas are dense towns/cities; rural areas are sparse villages",
              ["Contrast density and activities."],
            ),
            q1(
              "ss9b-pdist-13",
              "standard",
              "State two effects of high population density in cities.",
              text([
                "congestion and pressure on services like housing, water and transport; also pollution and slums",
                "overcrowding and strain on services",
                "traffic jams and housing shortages",
              ]),
              "e.g. congestion and pressure on services",
              ["Any two urban density effects."],
            ),
            bq({
              key: "ss9b-pdist-14",
              difficulty: "standard",
              prompt:
                "Explain how transport links influence population distribution in Kenya.",
              answer: text([
                "areas near roads and railways attract people because movement, trade and jobs are easier; remote areas stay sparse",
                "good transport makes settlement and trade easier so people cluster near roads; remote areas remain empty",
                "transport links reduce isolation so people settle where movement is easy",
              ]),
              finalAnswer:
                "People settle near transport links because movement and trade are easier",
              steps: [
                ["Transport reduces isolation and cost.", "Explain the mechanism.", "M1"],
                ["People cluster near roads and railways.", "State the effect.", "A1"],
              ],
            }),
            q1(
              "ss9b-pdist-15",
              "standard",
              "Which county is likely to have the highest population density?",
              mcq(
                ["Turkana", "Mandera", "Nairobi", "Wajir"],
                2,
              ),
              "Nairobi",
              ["Nairobi is Kenya's largest and densest city."],
            ),
            q1(
              "ss9b-pdist-16",
              "standard",
              "Give two reasons why some areas have dispersed settlements.",
              text([
                "sparse population, difficult terrain and need for land such as grazing; also water scarcity",
                "low population and rough terrain spread houses apart",
                "need for farming or grazing land keeps houses scattered",
              ]),
              "e.g. difficult terrain and need for land",
              ["Any two reasons for dispersed settlement."],
            ),
            q1(
              "ss9b-pdist-17",
              "standard",
              "What is meant by population distribution?",
              text([
                "the way people are spread out across a country or region",
                "how population is arranged geographically",
                "the spatial pattern of where people live",
              ]),
              "Population distribution is how people are spread across an area",
              ["Definition required."],
            ),
            bq({
              key: "ss9b-pdist-18",
              difficulty: "standard",
              prompt:
                "Describe how economic opportunities influence where people live.",
              answer: text([
                "people move to areas with jobs, markets and services; areas without opportunities lose people to cities",
                "economic opportunities attract settlers while lack of jobs causes out-migration",
                "people settle where they can earn a living; remote poor areas empty out",
              ]),
              finalAnswer:
                "People settle where jobs and markets exist; areas without opportunities lose population",
              steps: [
                ["Opportunities attract people.", "State attraction effect.", "M1"],
                ["Lack of opportunities causes out-migration.", "State repulsion effect.", "A1"],
              ],
            }),
            q1(
              "ss9b-pdist-19",
              "standard",
              "Why does the Kenyan coast have moderate population despite good climate?",
              text([
                "good climate helps but limited rainfall inland, terrain and economic factors keep density moderate",
                "though warm, factors like rainfall patterns and economic opportunities limit settlement",
                "climate alone does not determine population; other factors matter",
              ]),
              "Climate is not the only factor; other factors moderate coastal density",
              ["Must reference multiple factors."],
            ),
            bq({
              key: "ss9b-pdist-20",
              difficulty: "advanced",
              prompt:
                "Compare population distribution in western Kenya and north-eastern Kenya, giving reasons.",
              answer: text([
                "western Kenya is densely populated due to reliable rain, fertile soils and farming; north-eastern Kenya is sparse due to aridity and poor soils",
                "high density in west from good climate and farming; low density in north-east from desert conditions",
                "west attracts settlers for agriculture; north-east is dry with few resources",
              ]),
              finalAnswer:
                "West is dense (good rain and soil); north-east is sparse (arid, poor soils)",
              steps: [
                ["Describe western distribution.", "Dense, farming-based.", "M1"],
                ["Describe north-eastern distribution.", "Sparse, arid.", "A1"],
                ["Give reasons for the contrast.", "Climate and soil differences.", "A1"],
              ],
            }),
            q1(
              "ss9b-pdist-21",
              "advanced",
              "Evaluate the claim that 'good rainfall alone determines population distribution'.",
              text([
                "not entirely: rainfall matters but soil, transport, jobs, water and relief also determine distribution",
                "rainfall is important but not the only factor — soil, transport and economy also count",
                "partly true but oversimplified; multiple factors influence settlement",
              ]),
              "Rainfall matters but other factors like soil, transport and jobs also shape distribution",
              ["Must show multiple factors."],
            ),
            bq({
              key: "ss9b-pdist-22",
              difficulty: "advanced",
              prompt:
                "A county wants to increase settlement in a sparsely populated area. Suggest three measures.",
              answer: text([
                "improve roads and transport, drill boreholes for water and develop markets and schools",
                "better transport links, water supply and economic opportunities",
                "infrastructure, water and jobs to attract settlers",
              ]),
              finalAnswer:
                "e.g. improve transport, provide water and create economic opportunities",
              steps: [
                ["Measure 1: infrastructure/transport.", "First measure.", "B1"],
                ["Measure 2: water supply.", "Second measure.", "B1"],
                ["Measure 3: economic opportunity.", "Third measure.", "A1"],
              ],
            }),
            q1(
              "ss9b-pdist-23",
              "advanced",
              "How does population distribution affect the provision of services like schools and hospitals?",
              text([
                "densely populated areas need more schools and hospitals while sparse areas struggle to get services due to distance and cost",
                "services concentrate in dense areas; sparse areas have fewer facilities because of low demand and high cost",
                "distribution determines where services are placed; dense areas get more",
              ]),
              "Dense areas attract more services; sparse areas struggle to access them",
              ["Link distribution to service provision."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "population-problems-and-census",
          title: "Population problems and the census",
          summary:
            "Explain overpopulation, urbanisation and the role of the national census.",
          lesson: {
            objectives: [
              "Define census and its purpose",
              "Explain population problems such as overpopulation and urbanisation",
              "Describe causes and effects of rural-urban migration",
              "Suggest ways to manage population growth",
            ],
            explanation: [
              "A census is an official count of all people in a country. Kenya conducts a census every ten years — for example in 2009 and 2019. Its purpose is to help the government plan services, allocate resources and understand population growth.",
              "Kenya's population grows by about 2% each year. Overpopulation occurs when population exceeds the resources available, leading to food shortages, unemployment, pressure on schools, hospitals and housing.",
              "Urbanisation is the movement of people from rural areas to towns and cities. Causes include jobs, education and better services. Effects include congestion, slums, pollution and unemployment — but also economic opportunities.",
              "Responses to population problems include family planning, rural development to reduce migration pressure, affordable housing and better urban planning. Census data is essential for all these efforts.",
            ],
            keyFacts: [
              {
                title: "Census",
                statement:
                  "Official count of all people, conducted every 10 years in Kenya.",
              },
              {
                title: "Overpopulation",
                statement:
                  "When population exceeds available resources, causing shortages.",
              },
              {
                title: "Urbanisation",
                statement:
                  "Movement of people from rural areas to towns and cities.",
              },
              {
                title: "Population growth",
                statement:
                  "Kenya's population grows by about 2% per year.",
              },
            ],
            workedExample: {
              problem:
                "Why does the government conduct a national census?",
              steps: [
                "A census counts every person in the country.",
                "The data helps plan schools, hospitals and budgets.",
              ],
              answer:
                "To gather data for planning services and allocating resources",
            },
            commonMistakes: [
              "Thinking a census only counts adults — it counts everyone",
              "Believing urbanisation only brings problems — it also brings opportunities",
              "Confusing population growth with population density",
            ],
            realLifeLink:
              "Kenya's 2019 census informed county budget allocations and the planning of new schools and health facilities.",
            diagrams: [censusFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Census",
              statement:
                "An official count of all people in a country at a given time.",
            },
            {
              kind: "definition",
              title: "Overpopulation",
              statement:
                "When population exceeds the resources available to support it.",
            },
            {
              kind: "principle",
              title: "Planning",
              statement:
                "Census data guides government planning and resource allocation.",
            },
          ],
          questions: [
            q1(
              "ss9b-pprob-01",
              "foundation",
              "A census is:",
              mcq(
                [
                  "A disease outbreak",
                  "An official count of all people in a country",
                  "A type of tax",
                  "A map",
                ],
                1,
              ),
              "An official count of all people in a country",
              ["A census counts every person."],
            ),
            q1(
              "ss9b-pprob-02",
              "foundation",
              "Kenya conducts a census every:",
              mcq(["2 years", "5 years", "10 years", "20 years"], 2),
              "10 years",
              ["Kenya's census is decennial."],
            ),
            q1(
              "ss9b-pprob-03",
              "foundation",
              "The main purpose of a census is:",
              mcq(
                [
                  "To count livestock only",
                  "To plan services and allocate resources",
                  "To elect leaders",
                  "To collect taxes only",
                ],
                1,
              ),
              "To plan services and allocate resources",
              ["Census data guides planning."],
            ),
            q1(
              "ss9b-pprob-04",
              "foundation",
              "Kenya's population growth rate is about:",
              mcq(["0.5% per year", "1% per year", "2% per year", "5% per year"], 2),
              "2% per year",
              ["Kenya's population grows roughly 2% annually."],
            ),
            q1(
              "ss9b-pprob-05",
              "foundation",
              "Urbanisation means:",
              mcq(
                [
                  "People moving to cities and towns",
                  "People moving to villages",
                  "Counting animals",
                  "Building rural roads",
                ],
                0,
              ),
              "People moving to cities and towns",
              ["Urbanisation is rural-to-urban migration."],
            ),
            q1(
              "ss9b-pprob-06",
              "foundation",
              "Overpopulation occurs when:",
              mcq(
                [
                  "There are too few people",
                  "Population exceeds available resources",
                  "People emigrate",
                  "Census is delayed",
                ],
                1,
              ),
              "Population exceeds available resources",
              ["Overpopulation means too many people for resources."],
            ),
            q1(
              "ss9b-pprob-07",
              "foundation",
              "Family planning helps to:",
              mcq(
                [
                  "Increase population quickly",
                  "Space births and control family size",
                  "Move to cities",
                  "Stop diseases",
                ],
                1,
              ),
              "Space births and control family size",
              ["Family planning manages population growth."],
            ),
            q1(
              "ss9b-pprob-08",
              "foundation",
              "One problem caused by rapid population growth is:",
              mcq(
                [
                  "Too much food",
                  "Food shortage and unemployment",
                  "More forests",
                  "Less pollution",
                ],
                1,
              ),
              "Food shortage and unemployment",
              ["Growth strains food and jobs."],
            ),
            q1(
              "ss9b-pprob-09",
              "foundation",
              "Slums in cities are mainly caused by:",
              mcq(
                [
                  "Too many trees",
                  "Rapid urbanisation and inadequate housing",
                  "Heavy rainfall",
                  "Wildlife",
                ],
                1,
              ),
              "Rapid urbanisation and inadequate housing",
              ["Fast city growth outpaces housing."],
            ),
            q1(
              "ss9b-pprob-10",
              "standard",
              "State two purposes of conducting a national census.",
              text([
                "to plan services like schools and hospitals; also to allocate resources and budgets",
                "planning services and allocating resources",
                "to know population size and plan development",
              ]),
              "e.g. planning services and allocating resources",
              ["Any two census purposes."],
            ),
            q1(
              "ss9b-pprob-11",
              "standard",
              "Explain two problems caused by overpopulation in Kenya.",
              text([
                "food shortages and unemployment; also pressure on schools, hospitals and housing",
                "scarcity of food and jobs",
                "unemployment and congestion in services",
              ]),
              "e.g. food shortages and unemployment",
              ["Any two overpopulation problems."],
            ),
            q1(
              "ss9b-pprob-12",
              "standard",
              "What is urbanisation? Give one cause and one effect.",
              text([
                "movement of people to towns; caused by jobs, leading to congestion and slums",
                "rural-urban migration caused by better opportunities, causing crowding",
                "people moving to cities for jobs and services, resulting in slums",
              ]),
              "Urbanisation is rural-urban migration caused by jobs, leading to congestion",
              ["Define, cause and effect required."],
            ),
            q1(
              "ss9b-pprob-13",
              "standard",
              "How does the census help the government plan health services?",
              text([
                "census data shows population size and distribution so clinics and hospitals can be built where needed",
                "it reveals how many people live in each area so health facilities are allocated correctly",
                "data on population helps place health services in areas of need",
              ]),
              "Census data shows where people live so health services can be planned",
              ["Link census to health planning."],
            ),
            bq({
              key: "ss9b-pprob-14",
              difficulty: "standard",
              prompt:
                "Explain how rapid population growth affects food supply in Kenya.",
              answer: text([
                "more people need more food but farms may not expand fast enough, causing shortages and higher prices",
                "growing population demands more food while farmland and production may not keep pace",
                "rapid growth increases demand for food faster than supply can grow",
              ]),
              finalAnswer:
                "Rapid growth increases food demand faster than supply, causing shortages",
              steps: [
                ["Population grows fast.", "State the driver.", "M1"],
                ["Food demand outpaces production.", "State the effect.", "A1"],
              ],
            }),
            q1(
              "ss9b-pprob-15",
              "standard",
              "Which is a push factor for rural-urban migration?",
              mcq(
                ["Better city jobs", "More farmland", "Clean air", "Lower costs"],
                0,
              ),
              "Better city jobs",
              ["Push factors drive people from rural areas."],
            ),
            q1(
              "ss9b-pprob-16",
              "standard",
              "State two challenges faced by people living in urban slums.",
              text([
                "poor sanitation and lack of clean water; also overcrowding and disease",
                "inadequate housing and poor sanitation",
                "overcrowding and limited services",
              ]),
              "e.g. poor sanitation and overcrowding",
              ["Any two slum challenges."],
            ),
            q1(
              "ss9b-pprob-17",
              "standard",
              "Why do governments encourage family planning?",
              text([
                "to control population growth so resources can meet people's needs",
                "family planning slows population growth, reducing pressure on food, jobs and services",
                "it helps keep population at a level the economy can support",
              ]),
              "Family planning controls population growth to match available resources",
              ["Link planning to resource pressure."],
            ),
            bq({
              key: "ss9b-pprob-18",
              difficulty: "standard",
              prompt:
                "Describe two effects of urbanisation on a Kenyan town.",
              answer: text([
                "increased congestion and slum growth; also new economic opportunities and better services",
                "crowding and pressure on services; growth of businesses and jobs",
                "pollution and housing shortage; expanded markets and employment",
              ]),
              finalAnswer:
                "e.g. congestion and slums, but also new jobs and services",
              steps: [
                ["Name one effect.", "Congestion, slums or pollution.", "B1"],
                ["Name another.", "Jobs, services or markets.", "B1"],
              ],
              notes: ["Accept positive or negative effects."],
            }),
            q1(
              "ss9b-pprob-19",
              "standard",
              "How can migration benefit rural areas?",
              text([
                "migrants send money home (remittances) and return with skills and ideas",
                "remittances support families and migrants bring back skills",
                "money sent home improves rural incomes and living standards",
              ]),
              "Migrants send remittances and bring skills back to rural areas",
              ["Must mention remittances or skills."],
            ),
            bq({
              key: "ss9b-pprob-20",
              difficulty: "advanced",
              prompt:
                "Evaluate: 'Urbanisation is harmful to Kenya's development.'",
              answer: text([
                "partly true: it causes congestion, slums and unemployment but also drives economic growth, jobs and innovation",
                "urbanisation brings both problems like slums and benefits like jobs and services",
                "it has costs (crowding, pollution) and benefits (economic growth)",
              ]),
              finalAnswer:
                "Urbanisation has both harms (slums, congestion) and benefits (jobs, growth)",
              steps: [
                ["State the harms.", "Slums, congestion, unemployment.", "M1"],
                ["State the benefits.", "Jobs, services, economic growth.", "A1"],
                ["Reach a balanced judgement.", "Both sides considered.", "A1"],
              ],
            }),
            q1(
              "ss9b-pprob-21",
              "advanced",
              "Explain how census data can be used to solve three population-related problems.",
              text([
                "data shows where to build schools, clinics and housing; identifies areas needing food aid and where population is growing fast",
                "census helps plan schools, health facilities and food programmes",
                "it guides where to put services and how to allocate resources",
              ]),
              "Census data guides placement of schools, clinics, housing and food aid",
              ["Three uses required."],
            ),
            bq({
              key: "ss9b-pprob-22",
              difficulty: "advanced",
              prompt:
                "Suggest four strategies Kenya can use to manage rapid population growth.",
              answer: text([
                "promote family planning, develop rural areas, improve education for girls and create jobs",
                "family planning, rural development, education and employment",
                "birth spacing, rural investment, schooling and job creation",
              ]),
              finalAnswer:
                "e.g. family planning, rural development, education and job creation",
              steps: [
                ["Name two strategies.", "Any two valid strategies.", "B1"],
                ["Name two more.", "Any two more strategies.", "B1"],
                ["Ensure strategies address growth.", "Must relate to population management.", "A1"],
              ],
            }),
            q1(
              "ss9b-pprob-23",
              "advanced",
              "Discuss the relationship between population growth, food production and unemployment.",
              text([
                "rapid growth increases demand for food and jobs; if production and employment do not keep pace, shortages and unemployment result",
                "population growth outpacing food production and job creation causes hunger and unemployment",
                "when growth exceeds food output and jobs, poverty and scarcity follow",
              ]),
              "Population growth exceeding food production and jobs causes shortages and unemployment",
              ["Must link all three."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "natural-hazards-and-disaster-management",
      title: "Natural Hazards and Disaster Management",
      description:
        "Identify natural hazards in Kenya and explain how disasters are managed and prepared for.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "natural-hazards-in-kenya",
          title: "Natural hazards in Kenya",
          summary:
            "Identify major natural hazards in Kenya and their effects on communities.",
          lesson: {
            objectives: [
              "Distinguish between hazard and disaster",
              "Identify major natural hazards in Kenya",
              "Describe where hazards occur and their effects",
              "Explain vulnerability to hazards",
            ],
            explanation: [
              "A hazard is a natural event or process that can cause harm, such as drought, flood or earthquake. A disaster occurs when a hazard severely affects people's lives, property and livelihoods.",
              "Drought is common in Kenya's arid and semi-arid lands — Turkana, Marsabit, Garissa and Wajir — causing crop failure, livestock deaths and hunger. Floods occur in western Kenya, the Rift Valley and coastal areas, destroying homes and crops.",
              "Landslides are common in the western highlands such as Kisii and Vihiga and parts of Nairobi during heavy rains. Dormant volcanoes like Longonot and Suswa near Naivasha could erupt. Earthquakes are rare but possible along the Rift System.",
              "Effects of disasters include loss of life, destruction of property, displacement of families, disease outbreaks and economic losses. Kenya also faces biological hazards like locusts and armyworm that destroy crops.",
            ],
            keyFacts: [
              {
                title: "Hazard",
                statement:
                  "A natural event or process that can cause harm.",
              },
              {
                title: "Disaster",
                statement:
                  "When a hazard severely affects people, property and livelihoods.",
              },
              {
                title: "Drought areas",
                statement:
                  "ASALs like Turkana, Marsabit, Garissa and Wajir.",
              },
              {
                title: "Flood areas",
                statement:
                  "Western Kenya, Rift Valley and coastal regions.",
              },
              {
                title: "Dormant volcanoes",
                statement:
                  "Longonot and Suswa near Naivasha; Menengai in Nakuru.",
              },
            ],
            workedExample: {
              problem:
                "Distinguish between hazard and disaster using floods in Kenya.",
              steps: [
                "Heavy rain and rising rivers are the hazard.",
                "When floods destroy homes and displace families, it becomes a disaster.",
              ],
              answer:
                "The flood is the hazard; the destruction and suffering it causes is the disaster",
            },
            commonMistakes: [
              "Using hazard and disaster as if they mean the same thing",
              "Thinking all hazards affect the whole country equally",
              "Believing volcanoes in Kenya are all extinct",
            ],
            realLifeLink:
              "Kenya's 2024 floods displaced thousands in western Kenya and Nairobi, showing how hazards become disasters.",
            diagrams: [hazardTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Hazard",
              statement: "A natural event or process that can cause harm.",
            },
            {
              kind: "definition",
              title: "Disaster",
              statement:
                "A hazard that severely affects people, property and livelihoods.",
            },
            {
              kind: "principle",
              title: "Vulnerability",
              statement:
                "Poor communities are more vulnerable to disasters.",
            },
          ],
          questions: [
            q1(
              "ss9b-haz-01",
              "foundation",
              "A hazard is:",
              mcq(
                [
                  "Any helpful event",
                  "A natural event that can cause harm",
                  "Only man-made disasters",
                  "A weather forecast",
                ],
                1,
              ),
              "A natural event that can cause harm",
              ["Hazards are potential threats."],
            ),
            q1(
              "ss9b-haz-02",
              "foundation",
              "A disaster occurs when:",
              mcq(
                [
                  "It rains lightly",
                  "A hazard severely affects people and property",
                  "Animals migrate",
                  "Crops are planted",
                ],
                1,
              ),
              "A hazard severely affects people and property",
              ["Disaster = hazard + severe impact."],
            ),
            q1(
              "ss9b-haz-03",
              "foundation",
              "Drought mainly affects which part of Kenya?",
              mcq(
                ["The highlands", "The arid and semi-arid lands", "The coast only", "Nairobi"],
                1,
              ),
              "The arid and semi-arid lands",
              ["ASALs receive little rainfall."],
            ),
            q1(
              "ss9b-haz-04",
              "foundation",
              "Floods in Kenya are common in:",
              mcq(
                [
                  "The northern deserts",
                  "Western Kenya, Rift Valley and coastal areas",
                  "Only Mount Kenya",
                  "The savannah only",
                ],
                1,
              ),
              "Western Kenya, Rift Valley and coastal areas",
              ["These areas get heavy seasonal rains."],
            ),
            q1(
              "ss9b-haz-05",
              "foundation",
              "Landslides are most common in:",
              mcq(
                [
                  "Flat deserts",
                  "Western highlands and parts of Nairobi during heavy rains",
                  "The coast",
                  "Lake Turkana",
                ],
                1,
              ),
              "Western highlands and parts of Nairobi during heavy rains",
              ["Steep slopes plus heavy rain cause landslides."],
            ),
            q1(
              "ss9b-haz-06",
              "foundation",
              "Which Kenyan mountain area has dormant volcanoes?",
              mcq(
                [
                  "Mount Kenya",
                  "Longonot and Suswa near Naivasha",
                  "Mount Elgon only",
                  "The Aberdares only",
                ],
                1,
              ),
              "Longonot and Suswa near Naivasha",
              ["These stratovolcanoes are dormant, not extinct."],
            ),
            q1(
              "ss9b-haz-07",
              "foundation",
              "Earthquakes in Kenya are:",
              mcq(
                [
                  "Very common",
                  "Rare but possible along the Rift System",
                  "Impossible",
                  "Only at the coast",
                ],
                1,
              ),
              "Rare but possible along the Rift System",
              ["Kenya sits on a tectonically active zone."],
            ),
            q1(
              "ss9b-haz-08",
              "foundation",
              "Locusts and armyworm are examples of:",
              mcq(
                [
                  "Geological hazards",
                  "Biological hazards",
                  "Chemical hazards",
                  "Transport hazards",
                ],
                1,
              ),
              "Biological hazards",
              ["Living organisms can cause hazards."],
            ),
            q1(
              "ss9b-haz-09",
              "foundation",
              "A drought causes mainly:",
              mcq(
                [
                  "Floods",
                  "Crop failure and livestock deaths",
                  "Earthquakes",
                  "Volcanic eruptions",
                ],
                1,
              ),
              "Crop failure and livestock deaths",
              ["Drought means lack of rain and water."],
            ),
            q1(
              "ss9b-haz-10",
              "standard",
              "Distinguish between a hazard and a disaster.",
              text([
                "a hazard is a natural event that can cause harm; a disaster is when it severely affects people and property",
                "hazard is the potential threat; disaster is the realised damage",
                "hazard can happen; disaster is the human impact",
              ]),
              "Hazard is the potential event; disaster is its severe impact on people",
              ["Must contrast potential vs actual harm."],
            ),
            q1(
              "ss9b-haz-11",
              "standard",
              "Explain two effects of floods on communities in western Kenya.",
              text([
                "destruction of homes and crops; displacement of families and disease outbreaks",
                "loss of property and spread of water-borne diseases",
                "homes destroyed and families displaced",
              ]),
              "e.g. destruction of homes and displacement",
              ["Any two flood effects."],
            ),
            q1(
              "ss9b-haz-12",
              "standard",
              "Why are landslides common in the western highlands?",
              text([
                "steep slopes, heavy rainfall and deforestation make the soil unstable and prone to sliding",
                "hilly terrain plus intense rain loosens soil on slopes",
                "steep land and heavy rain cause soil to slip downhill",
              ]),
              "Steep slopes, heavy rain and deforestation make soil unstable",
              ["Link terrain, rain and land cover."],
            ),
            q1(
              "ss9b-haz-13",
              "standard",
              "State two effects of drought on pastoral communities.",
              text([
                "loss of livestock and pasture leading to hunger and poverty",
                "animals die and families lose their livelihoods",
                "reduced grazing causes livestock deaths and food shortages",
              ]),
              "e.g. livestock deaths and food shortages",
              ["Any two drought effects."],
            ),
            bq({
              key: "ss9b-haz-14",
              difficulty: "standard",
              prompt:
                "Explain the dangers posed by dormant volcanoes in Kenya.",
              answer: text([
                "dormant volcanoes like Longonot and Suswa could erupt, releasing lava, ash and gas that would destroy property and displace people",
                "though dormant they may erupt causing lava flows, ash clouds and displacement",
                "eruption could bury settlements and affect agriculture and health",
              ]),
              finalAnswer:
                "Dormant volcanoes could erupt, releasing lava and ash and displacing communities",
              steps: [
                ["Dormant means they can still erupt.", "Clarify the term.", "M1"],
                ["Eruption would cause lava, ash and displacement.", "State the dangers.", "A1"],
              ],
            }),
            q1(
              "ss9b-haz-15",
              "standard",
              "Coastal erosion is mainly caused by:",
              mcq(
                [
                  "Volcanoes",
                  "Waves and human activities like sand harvesting",
                  "Drought",
                  "Earthquakes",
                ],
                1,
              ),
              "Waves and human activities like sand harvesting",
              ["Wave action and sand removal erode coasts."],
            ),
            q1(
              "ss9b-haz-16",
              "standard",
              "Give two ways heavy rains can turn a hazard into a disaster.",
              text([
                "by causing floods that destroy homes and block roads; also triggering landslides",
                "floods damage property and landslides bury homes",
                "heavy rain causes flooding and landslides with human losses",
              ]),
              "e.g. floods destroying homes and triggering landslides",
              ["Any two mechanisms."],
            ),
            q1(
              "ss9b-haz-17",
              "standard",
              "Why are earthquakes rare in Kenya?",
              text([
                "Kenya is not on a major plate boundary like the Pacific Ring of Fire, though the Rift System has some activity",
                "Kenya lies away from major plate boundaries, so seismic activity is limited",
                "though near the Rift, Kenya is not at a major destructive plate margin",
              ]),
              "Kenya is not on a major plate boundary, so earthquakes are rare",
              ["Geological explanation required."],
            ),
            bq({
              key: "ss9b-haz-18",
              difficulty: "standard",
              prompt:
                "Describe two effects of locust invasions on farmers.",
              answer: text([
                "locusts eat crops causing crop failure and famine; farmers lose income and food",
                "destruction of crops leads to food shortages and economic losses",
                "farmers lose harvests and face hunger",
              ]),
              finalAnswer:
                "Locusts destroy crops causing food shortages and income loss",
              steps: [
                ["Locusts eat vegetation.", "State the mechanism.", "M1"],
                ["Crops are destroyed causing losses.", "State the effect.", "A1"],
              ],
            }),
            q1(
              "ss9b-haz-19",
              "standard",
              "What makes people in ASAL areas vulnerable to drought?",
              text([
                "dependence on rain-fed farming and livestock with few alternative water sources or incomes",
                "reliance on rainfall for crops and animals plus limited resources",
                "their livelihoods depend entirely on scarce rainfall",
              ]),
              "Dependence on rain-fed livelihoods and limited resources",
              ["Must mention dependence and limited resources."],
            ),
            bq({
              key: "ss9b-haz-20",
              difficulty: "advanced",
              prompt:
                "A county experiences repeated floods. Suggest three ways to reduce the disaster risk.",
              answer: text([
                "build drainage channels, relocate homes away from floodplains and plant trees to absorb water; also issue early warnings",
                "drainage, safe building sites, reforestation and early warning",
                "improve drainage, avoid floodplains and prepare warnings",
              ]),
              finalAnswer:
                "e.g. drainage channels, building on safe ground and early warning systems",
              steps: [
                ["Measure 1: drainage or relocation.", "First mitigation.", "B1"],
                ["Measure 2: vegetation or planning.", "Second mitigation.", "B1"],
                ["Measure 3: early warning or preparedness.", "Third measure.", "A1"],
              ],
            }),
            q1(
              "ss9b-haz-21",
              "advanced",
              "Evaluate the statement: 'Natural hazards cannot be prevented, only managed.'",
              text([
                "largely true: hazards like earthquakes cannot be stopped but their impact can be reduced through preparedness and mitigation",
                "hazards themselves are natural and cannot be prevented, but damage can be minimised",
                "correct in principle — we cannot stop nature but can reduce harm",
              ]),
              "Hazards cannot be prevented but their impacts can be managed",
              ["Balanced evaluation required."],
            ),
            bq({
              key: "ss9b-haz-22",
              difficulty: "advanced",
              prompt:
                "Compare drought and floods as natural hazards in Kenya — give two similarities and two differences.",
              answer: text([
                "similarities: both are weather-related and harm agriculture and livelihoods; differences: drought is lack of rain in dry areas while floods are excess water in wet areas",
                "both damage crops and homes; drought causes dryness, floods cause water damage",
                "similar: harm to farming; different: drought = no rain, floods = too much rain",
              ]),
              finalAnswer:
                "Both harm agriculture; drought is water shortage, floods are water excess",
              steps: [
                ["State two similarities.", "Both weather hazards harming livelihoods.", "M1"],
                ["State two differences.", "Drought = no rain; floods = excess water.", "A1"],
              ],
            }),
            q1(
              "ss9b-haz-23",
              "advanced",
              "Explain how early warning systems help reduce the impact of natural hazards.",
              text([
                "early warnings give people time to evacuate, secure property and prepare, reducing loss of life and damage",
                "warnings allow evacuation and preparation before disasters strike, saving lives",
                "advance notice lets communities protect themselves and their assets",
              ]),
              "Early warnings give time to evacuate and prepare, saving lives",
              ["Must mention time to act."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "disaster-management-and-preparedness",
          title: "Disaster management and preparedness",
          summary:
            "Explain the disaster management cycle and how Kenya prepares for and responds to disasters.",
          lesson: {
            objectives: [
              "Define disaster management",
              "Describe the four stages of the disaster management cycle",
              "Explain preparedness and mitigation measures",
              "Describe response and recovery efforts in Kenya",
            ],
            explanation: [
              "Disaster management is planning to reduce harm before, during and after disasters. It follows a cycle: mitigation, preparedness, response and recovery.",
              "Mitigation means reducing disaster risk before it happens — building on safe ground, afforestation, early warning systems and enforcing building codes. Preparedness means planning ahead: drills, emergency kits, training through initiatives like Nyumba Kumi and community committees.",
              "Response happens during the disaster: search and rescue, evacuation, medical aid and relief supplies. In Kenya, the National Disaster Management Unit, county disaster management committees and the Kenya Red Cross Society lead response efforts.",
              "Recovery restores normal life after the disaster: rebuilding homes, rehabilitating farmland and helping communities become more resilient. Insurance and savings help families recover. Effective disaster management saves lives, protects property and speeds recovery.",
            ],
            keyFacts: [
              {
                title: "Disaster management",
                statement:
                  "Planning to reduce harm before, during and after disasters.",
              },
              {
                title: "Mitigation",
                statement:
                  "Actions to reduce disaster risk before it happens.",
              },
              {
                title: "Preparedness",
                statement:
                  "Planning, drills and emergency supplies before disasters.",
              },
              {
                title: "Nyumba Kumi",
                statement:
                  "Household preparedness initiative in Kenya.",
              },
              {
                title: "Response bodies",
                statement:
                  "National Disaster Management Unit, county committees and Kenya Red Cross.",
              },
            ],
            workedExample: {
              problem:
                "A county expects heavy rains. Describe steps in each phase of disaster management.",
              steps: [
                "Before: issue warnings, clear drains (preparedness/mitigation).",
                "During: evacuate and rescue (response).",
                "After: rebuild and restore services (recovery).",
              ],
              answer:
                "Prepare and warn before, respond during, recover after",
            },
            commonMistakes: [
              "Thinking disaster management only means rescue after the event",
              "Confusing mitigation (before) with response (during)",
              "Believing preparedness is unnecessary if disasters are rare",
            ],
            realLifeLink:
              "Kenya's county disaster management committees and the Kenya Red Cross respond to floods and droughts across the country.",
            diagrams: [drmRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Disaster management",
              statement:
                "Planning to reduce harm before, during and after disasters.",
            },
            {
              kind: "principle",
              title: "Cycle",
              statement:
                "Mitigation, preparedness, response and recovery form a continuous cycle.",
            },
            {
              kind: "principle",
              title: "Resilience",
              statement:
                "Communities should be able to withstand and recover from disasters.",
            },
          ],
          questions: [
            q1(
              "ss9b-drm-01",
              "foundation",
              "Disaster management is:",
              mcq(
                [
                  "Only responding after a disaster",
                  "Planning to reduce harm before, during and after disasters",
                  "Counting casualties",
                  "Building houses",
                ],
                1,
              ),
              "Planning to reduce harm before, during and after disasters",
              ["Management covers the whole cycle."],
            ),
            q1(
              "ss9b-drm-02",
              "foundation",
              "The first stage of the disaster management cycle is:",
              mcq(["Response", "Recovery", "Mitigation", "Relief"], 2),
              "Mitigation",
              ["Mitigation comes before preparedness."],
            ),
            q1(
              "ss9b-drm-03",
              "foundation",
              "Preparedness includes:",
              mcq(
                ["Searching for survivors", "Drills and emergency kits", "Rebuilding houses", "Funerals"],
                1,
              ),
              "Drills and emergency kits",
              ["Preparedness happens before disasters."],
            ),
            q1(
              "ss9b-drm-04",
              "foundation",
              "Recovery means:",
              mcq(
                [
                  "Fleeing danger",
                  "Restoring normal life after a disaster",
                  "Predicting weather",
                  "Growing crops",
                ],
                1,
              ),
              "Restoring normal life after a disaster",
              ["Recovery follows the response phase."],
            ),
            q1(
              "ss9b-drm-05",
              "foundation",
              "Mitigation aims to:",
              mcq(
                ["Reduce the impact of disasters", "Cause disasters", "Ignore warnings", "Only rescue people"],
                0,
              ),
              "Reduce the impact of disasters",
              ["Mitigation reduces risk beforehand."],
            ),
            q1(
              "ss9b-drm-06",
              "foundation",
              "The Nyumba Kumi initiative mainly promotes:",
              mcq(
                ["Household preparedness for emergencies", "Farming", "Voting", "Sports"],
                0,
              ),
              "Household preparedness for emergencies",
              ["Nyumba Kumi builds community resilience."],
            ),
            q1(
              "ss9b-drm-07",
              "foundation",
              "Early warning systems help by:",
              mcq(
                [
                  "Stopping disasters completely",
                  "Alerting people before disasters strike",
                  "Building roads",
                  "Growing food",
                ],
                1,
              ),
              "Alerting people before disasters strike",
              ["Warnings give time to act."],
            ),
            q1(
              "ss9b-drm-08",
              "foundation",
              "Which body coordinates disaster response in Kenya?",
              mcq(
                [
                  "The National Disaster Management Unit and county committees",
                  "The Central Bank",
                  "The Ministry of Education",
                  "The Kenya Wildlife Service",
                ],
                0,
              ),
              "The National Disaster Management Unit and county committees",
              ["NDMU and county committees coordinate response."],
            ),
            q1(
              "ss9b-drm-09",
              "foundation",
              "Building houses away from river banks is an example of:",
              mcq(["Response", "Mitigation", "Recovery", "Preparedness only"], 1),
              "Mitigation",
              ["Avoiding floodplains reduces risk beforehand."],
            ),
            q1(
              "ss9b-drm-10",
              "standard",
              "Describe the four stages of the disaster management cycle.",
              text([
                "mitigation, preparedness, response and recovery",
                "reduce risk, prepare, respond during, recover after",
                "mitigation → preparedness → response → recovery",
              ]),
              "Mitigation, preparedness, response and recovery",
              ["All four stages in order."],
            ),
            q1(
              "ss9b-drm-11",
              "standard",
              "Explain two preparedness measures a family can take.",
              text([
                "keep an emergency kit and practise evacuation drills; also store food and water",
                "emergency kit and evacuation plan",
                "drills and emergency supplies",
              ]),
              "e.g. emergency kit and evacuation drills",
              ["Any two preparedness measures."],
            ),
            q1(
              "ss9b-drm-12",
              "standard",
              "What is the role of the Kenya Red Cross Society in disasters?",
              text([
                "it provides search and rescue, first aid, relief supplies and evacuation support during disasters",
                "the Red Cross assists with rescue, medical care and relief distribution",
                "it helps rescue victims and distributes relief",
              ]),
              "The Red Cross provides rescue, medical aid and relief during disasters",
              ["Must mention relief or rescue."],
            ),
            q1(
              "ss9b-drm-13",
              "standard",
              "How does mitigation reduce disaster losses? Give two examples.",
              text([
                "building on safe ground and afforestation reduce flood and landslide damage",
                "safe building sites and tree planting prevent damage",
                "drainage and vegetation reduce flood and erosion losses",
              ]),
              "e.g. building on safe ground and planting trees",
              ["Any two mitigation examples."],
            ),
            bq({
              key: "ss9b-drm-14",
              difficulty: "standard",
              prompt:
                "Explain why response must be quick after a disaster.",
              answer: text([
                "quick response saves lives through timely rescue and prevents suffering from lack of food, water and medical care",
                "delays increase deaths and injuries; fast rescue and relief reduce harm",
                "speed is essential for rescue and meeting urgent needs",
              ]),
              finalAnswer:
                "Quick response saves lives and meets urgent needs before more harm occurs",
              steps: [
                ["Rescue saves lives.", "State the life-saving reason.", "M1"],
                ["Relief meets urgent needs.", "State the relief reason.", "A1"],
              ],
            }),
            q1(
              "ss9b-drm-15",
              "standard",
              "Search and rescue is part of which stage?",
              mcq(["Mitigation", "Preparedness", "Response", "Recovery"], 2),
              "Response",
              ["Rescue happens during the disaster."],
            ),
            q1(
              "ss9b-drm-16",
              "standard",
              "State two ways communities can participate in disaster management.",
              text([
                "joining Nyumba Kumi groups and volunteering with the Red Cross; also participating in drills",
                "community groups and disaster drills",
                "Nyumba Kumi participation and emergency training",
              ]),
              "e.g. joining Nyumba Kumi and joining drills",
              ["Any two community roles."],
            ),
            q1(
              "ss9b-drm-17",
              "standard",
              "How does insurance help after a disaster?",
              text([
                "insurance pays compensation for lost property or livestock so families can rebuild faster",
                "insured families receive money to recover losses without waiting for aid",
                "insurance provides funds to replace damaged assets",
              ]),
              "Insurance provides money to replace losses and rebuild",
              ["Must mention financial compensation."],
            ),
            bq({
              key: "ss9b-drm-18",
              difficulty: "standard",
              prompt:
                "Describe what happens during the recovery phase of disaster management.",
              answer: text([
                "communities rebuild homes, restore services and livelihoods, and prepare for future disasters",
                "recovery involves rebuilding, rehabilitation and making communities more resilient",
                "people rebuild homes, restart farms and restore normal life",
              ]),
              finalAnswer:
                "Recovery restores homes, services and livelihoods and builds resilience",
              steps: [
                ["Restore physical assets.", "Rebuild homes and services.", "M1"],
                ["Restore livelihoods and resilience.", "Farms and preparedness.", "A1"],
              ],
            }),
            q1(
              "ss9b-drm-19",
              "standard",
              "Why is disaster risk higher in informal settlements?",
              text([
                "homes are built on unsafe ground like floodplains and slopes, with poor drainage and weak structures",
                "informal housing lacks planning, drainage and strong materials so hazards cause more damage",
                "unsafe locations and poor construction increase vulnerability",
              ]),
              "Unsafe locations and poor construction increase disaster risk",
              ["Must link location and construction to risk."],
            ),
            bq({
              key: "ss9b-drm-20",
              difficulty: "advanced",
              prompt:
                "Design a four-stage disaster management plan for a flood-prone county.",
              answer: text([
                "mitigation: build drainage and avoid floodplains; preparedness: early warnings and drills; response: evacuate and rescue; recovery: rebuild and restore services",
                "reduce risk first, prepare, respond during floods, recover afterwards",
                "mitigate, prepare, respond and recover with flood-specific actions",
              ]),
              finalAnswer:
                "Mitigate flood risk, prepare with warnings, respond with rescue, recover by rebuilding",
              steps: [
                ["Mitigation and preparedness actions.", "Before the flood.", "M1"],
                ["Response actions.", "During the flood.", "A1"],
                ["Recovery actions.", "After the flood.", "A1"],
              ],
            }),
            q1(
              "ss9b-drm-21",
              "advanced",
              "Evaluate the effectiveness of Kenya's disaster management system.",
              text([
                "improving with county committees and Red Cross support, but still faces challenges like funding gaps and informal settlements",
                "the system has grown but remains challenged by resources and preparedness gaps",
                "progress exists but implementation is uneven across counties",
              ]),
              "Kenya's system is improving but faces funding and preparedness challenges",
              ["Balanced evaluation required."],
            ),
            bq({
              key: "ss9b-drm-22",
              difficulty: "advanced",
              prompt:
                "Suggest five ways to make a school community disaster-resilient.",
              answer: text([
                "drills, emergency kits, safe buildings, early warning links and community training through Nyumba Kumi",
                "regular drills, emergency supplies, safe structures, warning systems and training",
                "practice, prepare, protect, warn and train",
              ]),
              finalAnswer:
                "e.g. drills, emergency kits, safe buildings, early warning and training",
              steps: [
                ["Name three measures.", "Any three valid measures.", "B1"],
                ["Name two more.", "Any two more measures.", "B1"],
                ["Ensure measures suit a school.", "School-appropriate actions.", "A1"],
              ],
            }),
            q1(
              "ss9b-drm-23",
              "advanced",
              "Explain how disaster management relates to sustainable development.",
              text([
                "disasters destroy development gains; managing risk protects investments and allows communities to keep developing",
                "resilient communities recover faster so development progress is not lost to disasters",
                "reducing disaster risk protects the environment, economy and lives needed for development",
              ]),
              "Disaster management protects development gains and builds resilient communities",
              ["Must link disasters to development."],
            ),
          ],
        }),
      ],
    },
  ],
};
