import type { GradeSeed } from "./types.ts";
import { grade4 } from "./grades/grade4/index.ts";
import { grade5 } from "./grades/grade5/index.ts";
import { grade6 } from "./grades/grade6/index.ts";
import { grade1 } from "./grades/grade1/index.ts";
import { grade2 } from "./grades/grade2/index.ts";
import { grade3 } from "./grades/grade3/index.ts";
import { grade7 } from "./grades/grade7/index.ts";
import { grade8 } from "./grades/grade8/index.ts";
import { grade9 } from "./grades/grade9/index.ts";
import { grade10 } from "./grades/grade10/index.ts";
import { grade11 } from "./grades/grade11/index.ts";
import { english11 } from "./english/grade11/index.ts";
import { kiswahili11 } from "./kiswahili/grade11/index.ts";
import { physics11 } from "./physics/grade11/index.ts";
import { chemistry11 } from "./chemistry/grade11/index.ts";
import { biology11 } from "./biology/grade11/index.ts";
import { businessStudies11 } from "./business-studies/grade11/index.ts";
import { historyAndCitizenship11 } from "./history-and-citizenship/grade11/index.ts";
import { geography11 } from "./geography/grade11/index.ts";
import { cre11 } from "./christian-religious-education/grade11/index.ts";
import { science7 } from "./science/grade7/index.ts";
import { science8 } from "./science/grade8/index.ts";
import { science9 } from "./science/grade9/index.ts";
import { physics10 } from "./physics/grade10/index.ts";
import { chemistry10 } from "./chemistry/grade10/index.ts";
import { biology10 } from "./biology/grade10/index.ts";
import { scitech4 } from "./scitech/grade4/index.ts";
import { scitech5 } from "./scitech/grade5/index.ts";
import { scitech6 } from "./scitech/grade6/index.ts";
import { scitech1 } from "./scitech/grade1/index.ts";
import { scitech2 } from "./scitech/grade2/index.ts";
import { scitech3 } from "./scitech/grade3/index.ts";
import { english4 } from "./english/grade4/index.ts";
import { english5 } from "./english/grade5/index.ts";
import { english6 } from "./english/grade6/index.ts";
import { english1 } from "./english/grade1/index.ts";
import { english2 } from "./english/grade2/index.ts";
import { english3 } from "./english/grade3/index.ts";
import { english10 } from "./english/grade10/index.ts";
import { english7 } from "./english/grade7/index.ts";
import { english8 } from "./english/grade8/index.ts";
import { english9 } from "./english/grade9/index.ts";
import { kiswahili4 } from "./kiswahili/grade4/index.ts";
import { kiswahili5 } from "./kiswahili/grade5/index.ts";
import { kiswahili6 } from "./kiswahili/grade6/index.ts";
import { kiswahili1 } from "./kiswahili/grade1/index.ts";
import { kiswahili2 } from "./kiswahili/grade2/index.ts";
import { kiswahili3 } from "./kiswahili/grade3/index.ts";
import { kiswahili10 } from "./kiswahili/grade10/index.ts";
import { kiswahili7 } from "./kiswahili/grade7/index.ts";
import { kiswahili8 } from "./kiswahili/grade8/index.ts";
import { kiswahili9 } from "./kiswahili/grade9/index.ts";
import { socialStudies4 } from "./social-studies/grade4/index.ts";
import { socialStudies5 } from "./social-studies/grade5/index.ts";
import { socialStudies6 } from "./social-studies/grade6/index.ts";
import { socialStudies7 } from "./social-studies/grade7/index.ts";
import { socialStudies8 } from "./social-studies/grade8/index.ts";
import { socialStudies9 } from "./social-studies/grade9/index.ts";
import { agriculture4 } from "./agriculture/grade4/index.ts";
import { agriculture5 } from "./agriculture/grade5/index.ts";
import { agriculture6 } from "./agriculture/grade6/index.ts";
import { agriculture7 } from "./agriculture/grade7/index.ts";
import { agriculture8 } from "./agriculture/grade8/index.ts";
import { agriculture9 } from "./agriculture/grade9/index.ts";
import { preTechnicalStudies4 } from "./pre-technical-studies/grade4/index.ts";
import { preTechnicalStudies5 } from "./pre-technical-studies/grade5/index.ts";
import { preTechnicalStudies6 } from "./pre-technical-studies/grade6/index.ts";
import { preTechnicalStudies7 } from "./pre-technical-studies/grade7/index.ts";
import { preTechnicalStudies8 } from "./pre-technical-studies/grade8/index.ts";
import { preTechnicalStudies9 } from "./pre-technical-studies/grade9/index.ts";
import { businessStudies10 } from "./business-studies/grade10/index.ts";
import { historyCitizenship10 } from "./history-and-citizenship/grade10/index.ts";
import { geography10 } from "./geography/grade10/index.ts";
import { cre4 } from "./christian-religious-education/grade4/index.ts";
import { cre5 } from "./christian-religious-education/grade5/index.ts";
import { cre6 } from "./christian-religious-education/grade6/index.ts";
import { cre10 } from "./christian-religious-education/grade10/index.ts";

/** CBE curated content, every subject. Add a grade here once its content folder exists. KCSE seeds live in ./kcse. */
export const GRADES: GradeSeed[] = [
  scitech1,
  scitech2,
  scitech3,
  english1,
  english2,
  english3,
  grade1,
  grade2,
  grade3,
  grade4,
  grade5,
  grade6,
  grade7,
  grade8,
  grade9,
  grade10,
  grade11,
  scitech4,
  scitech5,
  scitech6,
  english4,
  english5,
  english6,
  english7,
  english8,
  english9,
  english10,
  english11,
  kiswahili1,
  kiswahili2,
  kiswahili3,
  kiswahili4,
  kiswahili5,
  kiswahili6,
  kiswahili7,
  kiswahili8,
  kiswahili9,
  kiswahili10,
  kiswahili11,
  science7,
  science8,
  science9,
  physics10,
  physics11,
  chemistry10,
  chemistry11,
  biology10,
  biology11,
  socialStudies4,
  socialStudies5,
  socialStudies6,
  socialStudies7,
  socialStudies8,
  socialStudies9,
  agriculture4,
  agriculture5,
  agriculture6,
  agriculture7,
  agriculture8,
  agriculture9,
  preTechnicalStudies4,
  preTechnicalStudies5,
  preTechnicalStudies6,
  preTechnicalStudies7,
  preTechnicalStudies8,
  preTechnicalStudies9,
  businessStudies10,
  businessStudies11,
  historyCitizenship10,
  historyAndCitizenship11,
  geography10,
  geography11,
  cre4,
  cre5,
  cre6,
  cre10,
  cre11,
];

export const subjectOf = (g: GradeSeed): string => g.subject ?? "mathematics";
