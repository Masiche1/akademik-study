import { Atom, Globe, Palette, type LucideIcon } from "lucide-react";

/**
 * CBE Senior School (Grades 10-12) structure: every learner takes the core
 * subjects, then three pathway subjects on top of core Mathematics or
 * Essential Mathematics. Subjects with a `subject` slug that exists in
 * SUBJECTS and has Senior School content link through to their grade page.
 */
export type PathwaySubject = {
  name: string;
  /** Subject slug in SUBJECTS.ts, when the subject exists in the app. */
  subject?: string;
  note?: string;
};

export type PathwayGroup = {
  title: string;
  subjects: PathwaySubject[];
};

export type Pathway = {
  slug: "stem" | "social-sciences" | "arts-sports";
  name: string;
  short: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  groups: PathwayGroup[];
};

/** Core learning areas every Senior School learner takes, whatever the pathway. */
export const CORE_SUBJECTS: PathwaySubject[] = [
  { name: "English", subject: "english" },
  { name: "Kiswahili", subject: "kiswahili" },
  {
    name: "Mathematics",
    subject: "mathematics",
    note: "Core Mathematics for STEM; Essential Mathematics for other pathways",
  },
  {
    name: "Community Service Learning",
    note: "Compulsory service-learning component for all learners",
  },
];

export const PATHWAYS: Pathway[] = [
  {
    slug: "stem",
    name: "STEM",
    short: "Science, Technology, Engineering & Mathematics",
    tagline:
      "For learners heading into science, engineering, medicine and technology careers.",
    description:
      "STEM learners take Core Mathematics plus pathway subjects from the pure sciences, applied sciences and technical studies. It is the pathway for university courses in medicine, engineering, architecture, pharmacy and the pure sciences.",
    icon: Atom,
    groups: [
      {
        title: "Pure Sciences",
        subjects: [
          { name: "Core Mathematics", subject: "mathematics" },
          { name: "Biology", subject: "biology" },
          { name: "Chemistry", subject: "chemistry" },
          { name: "Physics", subject: "physics" },
          { name: "General Science" },
        ],
      },
      {
        title: "Applied Sciences",
        subjects: [
          { name: "Agriculture" },
          { name: "Computer Studies" },
          { name: "Home Science" },
        ],
      },
      {
        title: "Technical Studies",
        subjects: [
          { name: "Aviation Technology" },
          { name: "Building and Construction" },
          { name: "Electricity" },
          { name: "Media Technology" },
          { name: "Metalwork" },
          { name: "Power Mechanics" },
          { name: "Woodwork" },
          { name: "Marine and Fisheries Technology" },
        ],
      },
    ],
  },
  {
    slug: "social-sciences",
    name: "Social Sciences",
    short: "Languages, Humanities, Business & Social Sciences",
    tagline:
      "For learners heading into law, business, education, media and public service.",
    description:
      "Social Sciences learners take Essential Mathematics (or Core Mathematics if ready) plus subjects from languages and literature, humanities and business studies. It feeds careers in law, accounting, journalism, teaching, public administration and the civil service.",
    icon: Globe,
    groups: [
      {
        title: "Languages & Literature",
        subjects: [
          { name: "Literature in English" },
          { name: "Fasihi ya Kiswahili" },
          { name: "Indigenous Languages" },
          { name: "Sign Language" },
          { name: "Arabic" },
          { name: "French" },
          { name: "German" },
          { name: "Mandarin Chinese" },
        ],
      },
      {
        title: "Humanities & Business Studies",
        subjects: [
          { name: "Business Studies", subject: "business-studies" },
          {
            name: "History and Citizenship",
            subject: "history-and-citizenship",
          },
          { name: "Geography", subject: "geography" },
          {
            name: "Christian Religious Education",
            subject: "christian-religious-education",
          },
          { name: "Islamic Religious Education" },
          { name: "Hindu Religious Education" },
        ],
      },
    ],
  },
  {
    slug: "arts-sports",
    name: "Arts & Sports Science",
    short: "Creative Arts, Performing Arts & Sports",
    tagline:
      "For learners heading into media, design, sport, performance and the creative industries.",
    description:
      "Arts and Sports Science learners take Essential Mathematics plus creative and sporting subjects. It feeds careers in film, music, design, coaching, tourism and the creative economy.",
    icon: Palette,
    groups: [
      {
        title: "Arts",
        subjects: [
          { name: "Fine Arts" },
          { name: "Music and Dance" },
          { name: "Theatre and Film" },
        ],
      },
      {
        title: "Sports Science",
        subjects: [
          { name: "Physical Education" },
          { name: "Sports and Recreation" },
        ],
      },
    ],
  },
];

export const getPathway = (slug: string): Pathway | undefined =>
  PATHWAYS.find((p) => p.slug === slug);
