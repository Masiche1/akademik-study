import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  Church,
  FlaskConical,
  Globe,
  Hammer,
  Landmark,
  Languages,
  Magnet,
  Map,
  Microscope,
  Sprout,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { KCSE_SUBJECTS } from "./kcse-pathway.ts";

export type SubjectInfo = {
  slug: string;
  name: string;
  short: string;
  icon: LucideIcon;
  /** Grades with content, in order. */
  grades: number[];
  blurb: string;
};

export const SUBJECTS: SubjectInfo[] = [
  {
    slug: "mathematics",
    name: "Mathematics",
    short: "Maths",
    icon: Calculator,
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    blurb:
      "Grades 1 to 11, with diagrams, graphs and step-by-step constructions.",
  },
  {
    slug: "science-technology",
    name: "Science and Technology",
    short: "Sci & Tech",
    icon: Sprout,
    grades: [1, 2, 3, 4, 5, 6],
    blurb:
      "Primary science with living things, weather, machines and Upper Primary experiments.",
  },
  {
    slug: "english",
    name: "English",
    short: "English",
    icon: BookOpen,
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    blurb:
      "Grades 1 to 11 English: phonics, grammar, comprehension, literature and writing.",
  },
  {
    slug: "kiswahili",
    name: "Kiswahili",
    short: "Kiswahili",
    icon: Languages,
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    blurb:
      "Kiswahili Gredi 1 hadi 11: herufi, kusoma, sarufi, fasihi na insha.",
  },
  {
    slug: "integrated-science",
    name: "Integrated Science",
    short: "Science",
    icon: Atom,
    grades: [7, 8, 9],
    blurb:
      "Junior School science with interactive simulations and virtual experiments.",
  },
  {
    slug: "physics",
    name: "Physics",
    short: "Physics",
    icon: Magnet,
    grades: [10, 11],
    blurb:
      "Senior School physics with moments, half-life and circuit simulations.",
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    short: "Chemistry",
    icon: FlaskConical,
    grades: [10, 11],
    blurb:
      "Senior School chemistry: atoms, the periodic table, bonding, acids and salts.",
  },
  {
    slug: "biology",
    name: "Biology",
    short: "Biology",
    icon: Microscope,
    grades: [10, 11],
    blurb:
      "Senior School biology: cells, chemicals of life, nutrition, transport and respiration.",
  },
  {
    slug: "social-studies",
    name: "Social Studies",
    short: "Social Studies",
    icon: Globe,
    grades: [4, 5, 6, 7, 8, 9],
    blurb:
      "Social studies from Upper Primary to Junior School: community, family, Kenya, environment, economy, governance and peace.",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    short: "Agriculture",
    icon: Wheat,
    grades: [4, 5, 6, 7, 8, 9],
    blurb:
      "Agriculture from Upper Primary to Junior School: farming, crops, animals, soil and health.",
  },
  {
    slug: "pre-technical-studies",
    name: "Pre-Technical Studies",
    short: "Pre-Tech",
    icon: Hammer,
    grades: [4, 5, 6, 7, 8, 9],
    blurb:
      "Pre-technical studies from Upper Primary to Junior School: tools, materials, machines and technical drawing.",
  },
  {
    slug: "business-studies",
    name: "Business Studies",
    short: "Business",
    icon: Briefcase,
    grades: [10, 11],
    blurb:
      "Senior School business studies: money, budgeting, business ownership and economic concepts.",
  },
  {
    slug: "history-and-citizenship",
    name: "History and Citizenship",
    short: "History",
    icon: Landmark,
    grades: [10, 11],
    blurb:
      "Senior School history and citizenship: Kenyan history, African and world history, and civic responsibility.",
  },
  {
    slug: "geography",
    name: "Geography",
    short: "Geography",
    icon: Map,
    grades: [10, 11],
    blurb:
      "Senior School geography: map work, statistics, rocks, earth movements and economic activities.",
  },
  {
    slug: "christian-religious-education",
    name: "Christian Religious Education",
    short: "CRE",
    icon: Church,
    grades: [4, 5, 6, 10, 11],
    blurb:
      "CRE from Upper Primary to Senior School: creation, Jesus, church life and Christian values.",
  },
];

export const getSubject = (slug: string | undefined): SubjectInfo | undefined =>
  SUBJECTS.find((s) => s.slug === slug);

/** CBE or KCSE subject metadata for shared pages such as concept and progress. */
export const getAnySubject = (
  slug: string | undefined,
): SubjectInfo | undefined =>
  getSubject(slug) ?? KCSE_SUBJECTS.find((s) => slug === `kcse-${s.slug}`);

/** Link to a grade page. Maths keeps its original short /grade/:n address. */
export const gradePath = (subject: string, grade: number): string => {
  if (subject.startsWith("kcse-")) {
    return `/kcse-pathway/form-${grade}/${subject.slice(5)}`;
  }
  return subject === "mathematics"
    ? `/grade/${grade}`
    : `/subject/${subject}/grade/${grade}`;
};
