import type { GradeExtras } from "../../types.ts";
import {
  localTime,
  regularPolygons,
  sectorsSegments,
  travelTimetables,
  velocityAcceleration,
} from "./extras_c_measurements.ts";
import {
  enlargementCentre,
  experimentsRange,
  groupedTables,
  mutuallyExclusive,
} from "./extras_c_geometry_data.ts";

/** Grade 9 concepts filling gaps against the KICD curriculum design (part c). */
export const extras: GradeExtras = {
  measurements: {
    concepts: {
      area: [sectorsSegments, regularPolygons],
      "time-distance-and-speed": [
        localTime,
        travelTimetables,
        velocityAcceleration,
      ],
    },
  },
  geometry: {
    concepts: {
      "similarity-and-enlargement": [enlargementCentre],
    },
  },
  "data-handling-and-probability": {
    concepts: {
      "data-interpretation-grouped-data": [groupedTables],
      probability: [experimentsRange, mutuallyExclusive],
    },
  },
};
