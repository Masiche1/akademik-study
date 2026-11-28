import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  Church,
  Cog,
  Dumbbell,
  FlaskConical,
  Globe,
  Hammer,
  Landmark,
  Languages,
  Map,
  Microscope,
  Music,
  Palette,
  PenTool,
  Plane,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import type { SubjectInfo } from "./subjects.ts";

export type KcseFormInfo = {
  slug: string;
  form: number;
  name: string;
  exam: string;
  focus: string;
};

export type KcseSubjectGroup = {
  slug: string;
  title: string;
  subjectSlugs: string[];
};

const subject = (
  slug: string,
  name: string,
  short: string,
  icon: LucideIcon,
  blurb: string,
): SubjectInfo => ({
  slug,
  name,
  short,
  icon,
  grades: [1, 2, 3, 4],
  blurb,
});

/** Old 8-4-4 KCSE subjects. `grades` stores the Form number (1-4). */
export const KCSE_SUBJECTS: SubjectInfo[] = [
  subject(
    "english",
    "English",
    "English",
    BookOpen,
    "KCSE English: grammar, comprehension, literature and composition.",
  ),
  subject(
    "kiswahili",
    "Kiswahili",
    "Kiswahili",
    Languages,
    "KCSE Kiswahili: sarufi, ufahamu, fasihi na insha.",
  ),
  subject(
    "mathematics",
    "Mathematics",
    "Maths",
    Calculator,
    "8-4-4 Mathematics Form 1 to Form 4 with worked markschemes.",
  ),
  subject(
    "biology",
    "Biology",
    "Biology",
    Microscope,
    "KCSE Biology: cells, genetics, evolution, ecology and human physiology.",
  ),
  subject(
    "chemistry",
    "Chemistry",
    "Chemistry",
    FlaskConical,
    "KCSE Chemistry: mole concept, energetics, equilibria and organic chemistry.",
  ),
  subject(
    "physics",
    "Physics",
    "Physics",
    Atom,
    "KCSE Physics: mechanics, waves, electricity, magnetism and modern physics.",
  ),
  subject(
    "agricultural-science",
    "Agricultural Science",
    "Agric",
    Wheat,
    "KCSE Agricultural Science: crops, livestock, soil, farm practice and agribusiness.",
  ),
  subject(
    "history-and-government",
    "History and Government",
    "History",
    Landmark,
    "KCSE History and Government: Kenyan, African and world history with citizenship.",
  ),
  subject(
    "geography",
    "Geography",
    "Geography",
    Map,
    "KCSE Geography: map work, climatology, soils, economic and human geography.",
  ),
  subject(
    "christian-religious-education",
    "Christian Religious Education",
    "CRE",
    Church,
    "KCSE CRE: Old and New Testament, Christian living and church in action.",
  ),
  subject(
    "islamic-religious-education",
    "Islamic Religious Education",
    "IRE",
    Church,
    "KCSE IRE: Quran, Hadith, Islamic law and moral guidance.",
  ),
  subject(
    "literature-in-english",
    "Literature in English",
    "Lit",
    BookOpen,
    "KCSE Literature in English: prose, poetry, drama and literary devices.",
  ),
  subject(
    "french",
    "French",
    "French",
    Languages,
    "KCSE French: grammaire, comprehension et expression.",
  ),
  subject(
    "german",
    "German",
    "German",
    Languages,
    "KCSE German: Grammatik, Lesen und Schreiben.",
  ),
  subject(
    "arabic",
    "Arabic",
    "Arabic",
    Languages,
    "KCSE Arabic: grammar, comprehension and composition.",
  ),
  subject(
    "business-studies",
    "Business Studies",
    "Business",
    Briefcase,
    "KCSE Business Studies: enterprise, money, marketing and management.",
  ),
  subject(
    "economics",
    "Economics",
    "Economics",
    Globe,
    "KCSE Economics: microeconomics, macroeconomics and development.",
  ),
  subject(
    "computer-studies",
    "Computer Studies",
    "Computing",
    Cog,
    "KCSE Computer Studies: hardware, software, networks and programming basics.",
  ),
  subject(
    "woodwork",
    "Woodwork",
    "Woodwork",
    Hammer,
    "KCSE Woodwork: timber, joints, machines and finishing.",
  ),
  subject(
    "metalwork",
    "Metalwork",
    "Metalwork",
    Hammer,
    "KCSE Metalwork: engineering materials, fitting, welding and fabrication.",
  ),
  subject(
    "building-and-construction",
    "Building and Construction",
    "Building",
    Hammer,
    "KCSE Building and Construction: materials, drawing, masonry and construction practice.",
  ),
  subject(
    "power-mechanics",
    "Power Mechanics",
    "Power Mechanics",
    Cog,
    "KCSE Power Mechanics: engines, fuels, lubrication and automotive systems.",
  ),
  subject(
    "aviation-technology",
    "Aviation Technology",
    "Aviation",
    Plane,
    "KCSE Aviation Technology: aircraft systems, maintenance and aviation science.",
  ),
  subject(
    "drawing-and-design",
    "Drawing and Design",
    "Drawing",
    PenTool,
    "KCSE Drawing and Design: engineering drawing, graphics communication and design.",
  ),
  subject(
    "music",
    "Music",
    "Music",
    Music,
    "KCSE Music: theory, aural, performance and Kenyan music traditions.",
  ),
  subject(
    "art-and-design",
    "Art and Design",
    "Art",
    Palette,
    "KCSE Art and Design: drawing, painting, sculpture, craft and design.",
  ),
  subject(
    "physical-education",
    "Physical Education",
    "PE",
    Dumbbell,
    "KCSE Physical Education: fitness, sports science, coaching and recreation.",
  ),
];

export const KCSE_SUBJECT_GROUPS: KcseSubjectGroup[] = [
  {
    slug: "compulsory",
    title: "Compulsory subjects",
    subjectSlugs: ["english", "kiswahili", "mathematics"],
  },
  {
    slug: "sciences",
    title: "Sciences",
    subjectSlugs: ["biology", "chemistry", "physics", "agricultural-science"],
  },
  {
    slug: "humanities",
    title: "Humanities and languages",
    subjectSlugs: [
      "history-and-government",
      "geography",
      "christian-religious-education",
      "islamic-religious-education",
      "literature-in-english",
      "french",
      "german",
      "arabic",
    ],
  },
  {
    slug: "business",
    title: "Business and economics",
    subjectSlugs: ["business-studies", "economics"],
  },
  {
    slug: "technical",
    title: "Technical, creative and sports",
    subjectSlugs: [
      "computer-studies",
      "woodwork",
      "metalwork",
      "building-and-construction",
      "power-mechanics",
      "aviation-technology",
      "drawing-and-design",
      "music",
      "art-and-design",
      "physical-education",
    ],
  },
];

export const KCSE_FORMS: KcseFormInfo[] = [
  {
    slug: "form-1",
    form: 1,
    name: "Form 1",
    exam: "School-based",
    focus:
      "Foundations in number, algebra, measurement and introductory sciences.",
  },
  {
    slug: "form-2",
    form: 2,
    name: "Form 2",
    exam: "School-based",
    focus: "Extension of core concepts and early specialisation.",
  },
  {
    slug: "form-3",
    form: 3,
    name: "Form 3",
    exam: "School-based / Mock KCSE",
    focus: "Senior secondary consolidation and KCSE preparation.",
  },
  {
    slug: "form-4",
    form: 4,
    name: "Form 4",
    exam: "KCSE",
    focus: "Final KCSE examination year under the old 8-4-4 syllabus.",
  },
];

export const getKcseForm = (slug: string | undefined) =>
  KCSE_FORMS.find((f) => f.slug === slug);

export const getKcseSubject = (slug: string | undefined) =>
  KCSE_SUBJECTS.find((s) => s.slug === slug);

export const kcseFormPath = (form: KcseFormInfo) =>
  `/kcse-pathway/${form.slug}`;

export const kcseSubjectPath = (formSlug: string, subjectSlug: string) =>
  `/kcse-pathway/${formSlug}/${subjectSlug}`;

/** Convex subject slug used for KCSE rows (kept separate from CBE subjects). */
export const kcseContentSubject = (subjectSlug: string) =>
  `kcse-${subjectSlug}`;
