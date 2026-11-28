import type { GradeSeed } from "../types.ts";
import { kcseMathematicsForm1 } from "./mathematics/form1.ts";
import { kcseMathematicsForm2 } from "./mathematics/form2.ts";
import { kcseMathematicsForm3 } from "./mathematics/form3.ts";
import { kcseMathematicsForm4 } from "./mathematics/form4.ts";
import { kcseEnglishForm1 } from "./english/form1.ts";
import { kcseEnglishForm2 } from "./english/form2.ts";
import { kcseEnglishForm3 } from "./english/form3.ts";
import { kcseEnglishForm4 } from "./english/form4.ts";
import { kcseKiswahiliForm1 } from "./kiswahili/form1.ts";
import { kcseKiswahiliForm2 } from "./kiswahili/form2.ts";
import { kcseKiswahiliForm3 } from "./kiswahili/form3.ts";
import { kcseKiswahiliForm4 } from "./kiswahili/form4.ts";
import { kcseBiologyForm1 } from "./biology/form1.ts";
import { kcseBiologyForm2 } from "./biology/form2.ts";
import { kcseBiologyForm3 } from "./biology/form3.ts";
import { kcseBiologyForm4 } from "./biology/form4.ts";
import { kcseChemistryForm1 } from "./chemistry/form1.ts";
import { kcseChemistryForm2 } from "./chemistry/form2.ts";
import { kcseChemistryForm3 } from "./chemistry/form3.ts";
import { kcseChemistryForm4 } from "./chemistry/form4.ts";
import { kcsePhysicsForm1 } from "./physics/form1.ts";
import { kcsePhysicsForm2 } from "./physics/form2.ts";
import { kcsePhysicsForm3 } from "./physics/form3.ts";
import { kcsePhysicsForm4 } from "./physics/form4.ts";
import { kcseAgricF1 } from "./agricultural-science/form1.ts";
import { kcseAgricF2 } from "./agricultural-science/form2.ts";
import { kcseAgricF3 } from "./agricultural-science/form3.ts";
import { kcseAgricF4 } from "./agricultural-science/form4.ts";
import { kcseGeoF1 } from "./geography/form1.ts";
import { kcseGeoF2 } from "./geography/form2.ts";
import { kcseGeoF3 } from "./geography/form3.ts";
import { kcseGeoF4 } from "./geography/form4.ts";
import { kcseHistGovF1 } from "./history-and-government/form1.ts";
import { kcseHistGovF2 } from "./history-and-government/form2.ts";
import { kcseHistGovF3 } from "./history-and-government/form3.ts";
import { kcseHistGovF4 } from "./history-and-government/form4.ts";
import { kcseBusinessF1 } from "./business-studies/form1.ts";
import { kcseBusinessF2 } from "./business-studies/form2.ts";
import { kcseBusinessF3 } from "./business-studies/form3.ts";
import { kcseBusinessF4 } from "./business-studies/form4.ts";
import { kcseCompF1 } from "./computer-studies/form1.ts";
import { kcseCompF2 } from "./computer-studies/form2.ts";
import { kcseCompF3 } from "./computer-studies/form3.ts";
import { kcseCompF4 } from "./computer-studies/form4.ts";
import { kcseEconF1 } from "./economics/form1.ts";
import { kcseEconF2 } from "./economics/form2.ts";
import { kcseEconF3 } from "./economics/form3.ts";
import { kcseEconF4 } from "./economics/form4.ts";
import { kcseCreF1 } from "./christian-religious-education/form1.ts";
import { kcseCreF2 } from "./christian-religious-education/form2.ts";
import { kcseCreF3 } from "./christian-religious-education/form3.ts";
import { kcseCreF4 } from "./christian-religious-education/form4.ts";
import { kcseLitF1 } from "./literature-in-english/form1.ts";
import { kcseLitF2 } from "./literature-in-english/form2.ts";
import { kcseLitF3 } from "./literature-in-english/form3.ts";
import { kcseLitF4 } from "./literature-in-english/form4.ts";
import { kcseIreF1 } from "./islamic-religious-education/form1.ts";
import { kcseIreF2 } from "./islamic-religious-education/form2.ts";
import { kcseIreF3 } from "./islamic-religious-education/form3.ts";
import { kcseIreF4 } from "./islamic-religious-education/form4.ts";

/**
 * Old 8-4-4 KCSE seeds. These use `kcse-*` subject slugs and Form numbers
 * (grade 1-4) so they stay separate from the CBE curriculum registry.
 */
export const KCSE_GRADES: GradeSeed[] = [
  kcseMathematicsForm1,
  kcseMathematicsForm2,
  kcseMathematicsForm3,
  kcseMathematicsForm4,
  kcseEnglishForm1,
  kcseEnglishForm2,
  kcseEnglishForm3,
  kcseEnglishForm4,
  kcseKiswahiliForm1,
  kcseKiswahiliForm2,
  kcseKiswahiliForm3,
  kcseKiswahiliForm4,
  kcseBiologyForm1,
  kcseBiologyForm2,
  kcseBiologyForm3,
  kcseBiologyForm4,
  kcseChemistryForm1,
  kcseChemistryForm2,
  kcseChemistryForm3,
  kcseChemistryForm4,
  kcsePhysicsForm1,
  kcsePhysicsForm2,
  kcsePhysicsForm3,
  kcsePhysicsForm4,
  kcseAgricF1,
  kcseAgricF2,
  kcseAgricF3,
  kcseAgricF4,
  kcseGeoF1,
  kcseGeoF2,
  kcseGeoF3,
  kcseGeoF4,
  kcseHistGovF1,
  kcseHistGovF2,
  kcseHistGovF3,
  kcseHistGovF4,
  kcseBusinessF1,
  kcseBusinessF2,
  kcseBusinessF3,
  kcseBusinessF4,
  kcseCompF1,
  kcseCompF2,
  kcseCompF3,
  kcseCompF4,
  kcseEconF1,
  kcseEconF2,
  kcseEconF3,
  kcseEconF4,
  kcseCreF1,
  kcseCreF2,
  kcseCreF3,
  kcseCreF4,
  kcseLitF1,
  kcseLitF2,
  kcseLitF3,
  kcseLitF4,
  kcseIreF1,
  kcseIreF2,
  kcseIreF3,
  kcseIreF4,
];
