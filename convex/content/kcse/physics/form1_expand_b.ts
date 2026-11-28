import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 Physics expansion strand B.
 * Covers remaining Form 1 topics: light (reflection, mirrors, refraction,
 * lenses), sound properties, electricity (current, cells, circuits),
 * magnetism and electromagnetism, and upthrust/floatation.
 * Question keys are prefixed "kcphys-b-". */

const lightReflection = makeConcept({
  slug: "light-reflection-and-plane-mirrors",
  title: "Light reflection and plane mirrors",
  summary:
    "State the laws of reflection, describe image formation by plane mirrors, and explain everyday uses of mirrors.",
  lesson: {
    objectives: [
      "State the two laws of reflection",
      "Describe the image formed by a plane mirror (virtual, upright, same size)",
      "Distinguish real and virtual images",
      "Explain uses of plane mirrors and periscopes",
    ],
    explanation: [
      "Light travels in straight lines and reflects when it strikes a surface. The laws of reflection are: (1) the angle of incidence equals the angle of reflection, both measured between the ray and the normal; (2) the incident ray, reflected ray and normal all lie in the same plane. The normal is an imaginary line perpendicular to the mirror at the point of incidence.",
      "A plane (flat) mirror forms a virtual image that is upright, the same size as the object, and the same distance behind the mirror as the object is in front. The image cannot be projected on a screen because the reflected rays only appear to come from behind the mirror — they do not actually meet there. Lateral inversion occurs: left and right appear swapped.",
      "Regular (specular) reflection from smooth surfaces produces clear images; diffuse reflection from rough surfaces scatters light in many directions so no image forms, yet this is why we can see non-shiny objects from any angle. Mirrors are used in vehicles (side and rear-view), periscopes (two mirrors at 45° to see over obstacles), dressing mirrors and scientific instruments.",
      "To draw a ray diagram for a plane mirror: draw the object, drop a perpendicular to the mirror, mark the image the same distance behind the mirror, then draw rays from the object to the mirror and reflect them obeying the laws. The reflected rays, when extended behind the mirror with dashed lines, meet at the image.",
    ],
    keyFacts: [
      {
        title: "Laws of reflection",
        statement:
          "Angle of incidence = angle of reflection; incident ray, normal and reflected ray are coplanar.",
      },
      {
        title: "Plane mirror image",
        statement:
          "Virtual, upright, same size, same distance behind the mirror.",
      },
      {
        title: "Real vs virtual",
        statement:
          "Real images form where rays actually meet; virtual images only appear to.",
      },
      {
        title: "Lateral inversion",
        statement: "Plane mirrors swap left and right in the image.",
      },
    ],
    workedExample: {
      problem:
        "A ray of light strikes a plane mirror at an angle of incidence of 35°. Find the angle of reflection and the angle between the incident and reflected rays.",
      steps: [
        "Angle of reflection = angle of incidence = 35°.",
        "Angle between rays = 35° + 35° = 70°.",
      ],
      answer: "Reflection angle = 35°; angle between rays = 70°.",
    },
    commonMistakes: [
      "Measuring angles from the mirror surface instead of the normal",
      "Thinking the image in a plane mirror is real and can be projected",
      "Believing the image is smaller or larger than the object",
    ],
    realLifeLink:
      "Drivers use plane mirrors for rear view; submarines and tanks use periscopes; doctors use mirrors and endoscopes to see inside the body.",
  },
  principles: [
    {
      kind: "law",
      title: "Laws of reflection",
      statement:
        "The angle of incidence equals the angle of reflection, and the incident ray, reflected ray and normal lie in one plane.",
    },
    {
      kind: "principle",
      title: "Plane mirror image",
      statement:
        "A plane mirror forms a virtual, upright, same-size image as far behind the mirror as the object is in front.",
    },
  ],
  questions: [
    q1(
      "kcphys-b-refl-01",
      "foundation",
      "The first law of reflection states that the angle of incidence is:",
      mcq(
        [
          "twice the angle of reflection",
          "equal to the angle of reflection",
          "half the angle of reflection",
          "always 90°",
        ],
        1,
      ),
      "Equal to the angle of reflection",
      [
        "Angle of incidence = angle of reflection.",
        "Both are measured from the normal.",
      ],
    ),
    q1(
      "kcphys-b-refl-02",
      "foundation",
      "Angles in reflection are measured between the ray and the:",
      mcq(
        ["mirror surface", "normal", "incident ray", "point of incidence"],
        1,
      ),
      "Normal",
      [
        "The normal is perpendicular to the mirror at the point of incidence.",
        "Angles are never measured from the surface itself.",
      ],
    ),
    q1(
      "kcphys-b-refl-03",
      "foundation",
      "An image formed by a plane mirror is:",
      mcq(
        [
          "real and inverted",
          "virtual and upright",
          "real and upright",
          "virtual and inverted",
        ],
        1,
      ),
      "Virtual and upright",
      [
        "Plane mirror images are virtual (rays only appear to meet) and upright.",
        "They are also same size and laterally inverted.",
      ],
    ),
    q1(
      "kcphys-b-refl-04",
      "foundation",
      "A ray strikes a mirror at 40° to the normal. The angle of reflection is:",
      num(40, "°"),
      "40°",
      [
        "Angle of reflection = angle of incidence = 40°.",
        "Apply the first law of reflection.",
      ],
    ),
    q1(
      "kcphys-b-refl-05",
      "foundation",
      "If the angle between an incident ray and a mirror surface is 30°, the angle of incidence is:",
      num(60, "°"),
      "60°",
      [
        "Normal is 90° to surface; incidence = 90 − 30 = 60°.",
        "Angles of incidence are measured from the normal.",
      ],
    ),
    q1(
      "kcphys-b-refl-06",
      "foundation",
      "A plane mirror image is located:",
      mcq(
        [
          "in front of the mirror",
          "at the mirror surface",
          "the same distance behind the mirror as the object is in front",
          "at infinity behind the mirror",
        ],
        2,
      ),
      "The same distance behind the mirror as the object is in front",
      [
        "Image distance behind mirror equals object distance in front.",
        "This symmetry defines plane mirror images.",
      ],
    ),
    q1(
      "kcphys-b-refl-07",
      "foundation",
      "A periscope works using:",
      mcq(
        [
          "refraction through glass",
          "two plane mirrors at 45°",
          "a convex lens",
          "total internal reflection",
        ],
        1,
      ),
      "Two plane mirrors at 45°",
      [
        "Each mirror turns the light path by 90° while obeying reflection laws.",
        "Used in submarines and tanks.",
      ],
    ),
    q1(
      "kcphys-b-refl-08",
      "standard",
      "An object stands 2 m in front of a plane mirror. The image is:",
      mcq(
        [
          "1 m behind the mirror",
          "2 m behind the mirror",
          "2 m in front of the mirror",
          "4 m behind the mirror",
        ],
        1,
      ),
      "2 m behind the mirror",
      [
        "Image distance equals object distance: 2 m behind.",
        "Total object–image separation is 4 m.",
      ],
    ),
    q1(
      "kcphys-b-refl-09",
      "standard",
      "The angle between the incident ray and reflected ray when incidence is 30° is:",
      num(60, "°"),
      "60°",
      [
        "Reflected ray is 30° on the other side of the normal; total angle = 30 + 30 = 60°.",
        "Both rays make equal angles with the normal.",
      ],
    ),
    q1(
      "kcphys-b-refl-10",
      "standard",
      "Which statement about plane mirror images is FALSE?",
      mcq(
        [
          "The image is virtual",
          "The image is upright",
          "The image can be projected on a screen",
          "The image is laterally inverted",
        ],
        2,
      ),
      "The image can be projected on a screen",
      [
        "Virtual images cannot be projected — reflected rays never meet behind the mirror.",
        "All the others are true properties.",
      ],
    ),
    q1(
      "kcphys-b-refl-11",
      "standard",
      "Diffuse reflection differs from regular reflection in that it:",
      mcq(
        [
          "obeys no laws of reflection",
          "scatters light in many directions from a rough surface",
          "only occurs with mirrors",
          "produces brighter images",
        ],
        1,
      ),
      "Scatters light in many directions from a rough surface",
      [
        "Each ray still obeys the laws locally, but surface irregularities scatter them.",
        "Diffuse reflection lets us see objects from any angle.",
      ],
    ),
    q1(
      "kcphys-b-refl-12",
      "standard",
      "Lateral inversion in a plane mirror means:",
      mcq(
        [
          "top and bottom are swapped",
          "left and right appear swapped",
          "the image is upside down",
          "colours are reversed",
        ],
        1,
      ),
      "Left and right appear swapped",
      [
        "Text appears reversed left-to-right in the mirror.",
        "The image is still upright overall.",
      ],
    ),
    bq({
      key: "kcphys-b-refl-13",
      difficulty: "standard",
      prompt:
        "A ray of light strikes a plane mirror. The angle of incidence is 25°. (a) State the angle of reflection. (b) Calculate the angle between the incident ray and the reflected ray. (c) State the name of the line about which these angles are measured.",
      answer: num(50, "°"),
      finalAnswer:
        "Angle of reflection = 25°; angle between rays = 50°; measured from the normal",
      steps: [
        [
          "Angle of reflection = angle of incidence = 25°.",
          "First law of reflection.",
          "M1",
        ],
        [
          "Angle between incident and reflected rays = 25° + 25° = 50°.",
          "Add the two angles on either side of the normal.",
          "M1",
        ],
        [
          "Angles are measured from the normal, the line perpendicular to the mirror.",
          "Define the normal.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-refl-14",
      "foundation",
      "A girl stands 1.5 m in front of a full-length mirror. To see her full height, the mirror must be at least:",
      text(["half her height", "the same height as her", "twice her height"]),
      "Half her height",
      [
        "Geometry of reflection means a mirror half your height shows your full height.",
        "This is why wall mirrors are practical.",
      ],
    ),
    q1(
      "kcphys-b-refl-15",
      "standard",
      "When you look into a plane mirror, light reaches your eye by:",
      mcq(
        [
          "passing through the mirror glass",
          "reflecting off the silvered back surface",
          "refracting through the glass",
          "scattering inside the glass",
        ],
        1,
      ),
      "Reflecting off the silvered back surface",
      [
        "The reflective coating at the back bounces light back to the eye.",
        "This is regular reflection.",
      ],
    ),
    q1(
      "kcphys-b-refl-16",
      "standard",
      "The image distance behind a plane mirror equals the object distance because:",
      mcq(
        [
          "light travels slower behind mirrors",
          "the laws of reflection are symmetric about the normal",
          "the glass magnifies equally",
          "virtual images have no distance",
        ],
        1,
      ),
      "The laws of reflection are symmetric about the normal",
      [
        "Equal angles on both sides of the normal make object and image equidistant.",
        "This symmetry is built into the reflection laws.",
      ],
    ),
    q1(
      "kcphys-b-refl-17",
      "advanced",
      "Two plane mirrors are joined at 90° (a corner reflector). A ray entering parallel to one mirror emerges:",
      mcq(
        [
          "parallel to the original direction but displaced",
          "perpendicular to the original",
          "back along its path",
          "rotated by 45°",
        ],
        0,
      ),
      "Parallel to the original direction but displaced",
      [
        "Two reflections through 90° return the ray parallel to its original path.",
        "Used in bicycle reflectors and road signs.",
      ],
    ),
    q1(
      "kcphys-b-refl-18",
      "advanced",
      "A student claims a plane mirror image is 'behind the glass'. The correct explanation is that:",
      mcq(
        [
          "light actually travels behind the glass",
          "reflected rays diverge as if from a point behind the mirror",
          "the silver backing emits light",
          "the image is formed inside the glass",
        ],
        1,
      ),
      "Reflected rays diverge as if from a point behind the mirror",
      [
        "The image is virtual — rays only appear to originate behind the mirror.",
        "No light actually passes behind it.",
      ],
    ),
    q1(
      "kcphys-b-refl-19",
      "advanced",
      "Why do drivers sometimes see 'objects in the mirror that are not there' in hot weather? This is because:",
      mcq(
        [
          "mirrors absorb heat",
          "hot air near the road causes mirage — refraction, not reflection",
          "plane mirrors create multiple images always",
          "the glass expands",
        ],
        1,
      ),
      "Hot air near the road causes mirage — refraction, not reflection",
      [
        "Temperature gradients bend light rays — a mirage is a refraction effect.",
        "Not all 'mirror images' come from mirrors.",
      ],
    ),
    bq({
      key: "kcphys-b-refl-20",
      difficulty: "advanced",
      prompt:
        "A ray of light is directed at a plane mirror. The angle between the incident ray and the reflected ray is 80°. (a) Calculate the angle of incidence. (b) Calculate the angle between the incident ray and the mirror surface. (c) State one practical use of this principle.",
      answer: num(50, "°"),
      finalAnswer:
        "Angle of incidence = 40°; angle to surface = 50°; e.g. periscopes, rear-view mirrors",
      steps: [
        [
          "Incidence = reflection, and the two equal angles make 80° total, so each = 40°.",
          "Split the inter-ray angle equally about the normal.",
          "M1",
        ],
        [
          "Angle to surface = 90° − 40° = 50°.",
          "Surface is perpendicular to the normal.",
          "M1",
        ],
        [
          "Any valid use: periscope, rear-view mirror, dressing mirror, reflecting telescope flat.",
          "Link principle to application.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-refl-21",
      "advanced",
      "In a plane mirror, if you move 1 m closer to the mirror, your image appears to move:",
      mcq(
        [
          "1 m closer to you",
          "2 m closer to you",
          "0.5 m closer to you",
          "not at all",
        ],
        1,
      ),
      "2 m closer to you",
      [
        "You move 1 m closer and the image also moves 1 m closer, so the gap between you closes by 2 m.",
        "Image distance equals object distance, so relative separation changes by twice your movement.",
      ],
    ),
    q1(
      "kcphys-b-refl-22",
      "standard",
      "The speed of light in a vacuum is approximately:",
      num(3e8, "m/s"),
      "3 × 10⁸ m/s",
      [
        "c ≈ 3 × 10⁸ m/s — the fastest possible speed.",
        "Light slows slightly in transparent media.",
      ],
    ),
  ],
});

const refractionLenses = makeConcept({
  slug: "refraction-and-lenses",
  title: "Refraction and lenses",
  summary:
    "Explain refraction, describe convex and concave lenses, and predict the images they form.",
  lesson: {
    objectives: [
      "Define refraction and explain why light bends at boundaries",
      "Distinguish convex (converging) and concave (diverging) lenses",
      "Describe image formation by lenses for objects at different distances",
      "Explain applications of lenses in spectacles, cameras and the eye",
    ],
    explanation: [
      "Refraction is the change in direction of light (or any wave) as it passes from one medium to another at an angle, caused by the change in speed. Light travels fastest in vacuum and slower in glass or water; entering a denser medium it bends towards the normal, leaving it bends away. A straw in a glass of water looks bent because light from the submerged part refracts as it exits into air.",
      "A lens is a piece of transparent material bounded by curved surfaces. A convex (converging) lens is thicker in the middle and brings parallel rays to a real focus; a concave (diverging) lens is thinner in the middle and spreads rays so they appear to come from a virtual focus on the same side as the object.",
      "Image formation rules for a convex lens: object beyond 2F → real, inverted, diminished image between F and 2F on the other side; object at 2F → same size real inverted image at 2F; object between F and 2F → real, inverted, magnified beyond 2F; object at F → no image (rays emerge parallel); object inside F → virtual, upright, magnified image on the same side — this is how a magnifying glass works. A concave lens always forms a virtual, upright, diminished image regardless of object position.",
      "Applications: spectacles use convex lenses for long sight (hypermetropia) and concave lenses for short sight (myopia); the camera uses a convex lens to form a real inverted image on film or sensor; the human eye's lens focuses light on the retina; projectors and magnifying glasses exploit the same principles.",
    ],
    keyFacts: [
      {
        title: "Refraction",
        statement:
          "Bending of light at a boundary due to change in speed; towards normal entering denser medium.",
      },
      {
        title: "Convex lens",
        statement:
          "Converging; forms real images for distant objects, virtual magnified for close objects.",
      },
      {
        title: "Concave lens",
        statement:
          "Diverging; always forms virtual, upright, diminished images.",
      },
      {
        title: "Principal focus",
        statement:
          "Point where parallel rays converge (convex) or appear to diverge from (concave).",
      },
    ],
    workedExample: {
      problem:
        "An object is placed between F and 2F of a convex lens. Describe the image formed.",
      steps: [
        "Object between F and 2F → real, inverted, magnified image beyond 2F on the opposite side.",
        "This is how a projector forms a large image on a screen.",
      ],
      answer: "Real, inverted and magnified image beyond 2F.",
    },
    commonMistakes: [
      "Thinking refraction only occurs at mirrors — it is a change of medium effect",
      "Confusing convex (converging) with concave (diverging) lenses",
      "Forgetting that images inside F are virtual and upright",
      "Assuming all lens images are real — some are virtual",
    ],
    realLifeLink:
      "Millions of Kenyans wear spectacles; cameras, phones and projectors all rely on lenses; the eye itself is a convex lens focusing on the retina.",
  },
  principles: [
    {
      kind: "law",
      title: "Refraction",
      statement:
        "Light bends towards the normal entering a denser medium and away from it entering a rarer medium.",
    },
    {
      kind: "principle",
      title: "Lens types",
      statement: "Convex lenses converge light; concave lenses diverge light.",
    },
    {
      kind: "principle",
      title: "Lens image rules",
      statement:
        "Convex lens: real inverted images for objects outside F; virtual upright magnified inside F. Concave lens: always virtual, upright, diminished.",
    },
  ],
  questions: [
    q1(
      "kcphys-b-refr-01",
      "foundation",
      "Refraction is the:",
      mcq(
        [
          "reflection of light at a surface",
          "bending of light as it passes from one medium to another",
          "absorption of light by glass",
          "scattering of light by dust",
        ],
        1,
      ),
      "Bending of light as it passes from one medium to another",
      [
        "Refraction is caused by the change in light's speed between media.",
        "It is not reflection or absorption.",
      ],
    ),
    q1(
      "kcphys-b-refr-02",
      "foundation",
      "When light passes from air into glass at an angle, it bends:",
      mcq(
        [
          "away from the normal",
          "towards the normal",
          "along the normal",
          "back into the air",
        ],
        1,
      ),
      "Towards the normal",
      [
        "Glass is denser; light slows and bends towards the normal.",
        "Rule: denser medium → towards normal.",
      ],
    ),
    q1(
      "kcphys-b-refr-03",
      "foundation",
      "A convex lens is also called a:",
      mcq(
        ["diverging lens", "converging lens", "concave lens", "plane lens"],
        1,
      ),
      "Converging lens",
      [
        "Convex lenses bring parallel rays to a focus — they converge.",
        "Thicker in the middle.",
      ],
    ),
    q1(
      "kcphys-b-refr-04",
      "foundation",
      "A concave lens always forms an image that is:",
      mcq(
        [
          "real and inverted",
          "virtual, upright and diminished",
          "real and magnified",
          "inverted and magnified",
        ],
        1,
      ),
      "Virtual, upright and diminished",
      [
        "Concave lenses diverge rays, producing smaller upright virtual images.",
        "This is true for any object distance.",
      ],
    ),
    q1(
      "kcphys-b-refr-05",
      "foundation",
      "The principal focus of a convex lens is the point where:",
      mcq(
        [
          "the lens is thickest",
          "parallel rays converge after passing through the lens",
          "the object must be placed",
          "the image is always formed",
        ],
        1,
      ),
      "Parallel rays converge after passing through the lens",
      [
        "F is where parallel rays meet for a convex lens.",
        "For concave lens, rays appear to diverge from F.",
      ],
    ),
    q1(
      "kcphys-b-refr-06",
      "foundation",
      "A straw in a glass of water appears bent because of:",
      mcq(["reflection", "refraction", "diffraction", "dispersion"], 1),
      "Refraction",
      [
        "Light from the submerged part bends as it exits water into air.",
        "The apparent position shifts.",
      ],
    ),
    q1(
      "kcphys-b-refr-07",
      "foundation",
      "A magnifying glass is a convex lens used with the object:",
      mcq(
        ["beyond 2F", "at 2F", "between F and 2F", "inside the focal length F"],
        3,
      ),
      "Inside the focal length F",
      [
        "Object inside F gives a virtual, upright, magnified image.",
        "This is the magnifying-glass condition.",
      ],
    ),
    q1(
      "kcphys-b-refr-08",
      "standard",
      "An object is placed beyond 2F of a convex lens. The image formed is:",
      mcq(
        [
          "virtual, upright, magnified",
          "real, inverted, diminished",
          "real, inverted, magnified",
          "virtual, upright, diminished",
        ],
        1,
      ),
      "Real, inverted, diminished",
      [
        "Distant objects focus between F and 2F as small real images.",
        "This is how cameras form images.",
      ],
    ),
    q1(
      "kcphys-b-refr-09",
      "standard",
      "An object placed at the principal focus F of a convex lens produces:",
      mcq(
        [
          "a point image",
          "no image — rays emerge parallel",
          "a virtual image",
          "an inverted image at infinity",
        ],
        1,
      ),
      "No image — rays emerge parallel",
      [
        "At F, refracted rays are parallel and never converge.",
        "Collimators use this property.",
      ],
    ),
    q1(
      "kcphys-b-refr-10",
      "standard",
      "Short-sightedness (myopia) is corrected using:",
      mcq(["convex lenses", "concave lenses", "plane mirrors", "prisms"], 1),
      "Concave lenses",
      [
        "Concave lenses diverge rays so the eye can focus distant objects.",
        "Long sight uses convex lenses.",
      ],
    ),
    q1(
      "kcphys-b-refr-11",
      "standard",
      "A camera forms its image on the film/sensor using a:",
      mcq(["concave mirror", "convex lens", "plane mirror", "prism"], 1),
      "Convex lens",
      [
        "The lens focuses light to a real inverted image on the sensor.",
        "Adjusting focus changes object distance.",
      ],
    ),
    q1(
      "kcphys-b-refr-12",
      "standard",
      "When light passes from water into air, it bends:",
      mcq(
        [
          "towards the normal",
          "away from the normal",
          "along the normal",
          "does not bend",
        ],
        1,
      ),
      "Away from the normal",
      [
        "Air is less dense; light speeds up and bends away from normal.",
        "Rule: rarer medium → away from normal.",
      ],
    ),
    bq({
      key: "kcphys-b-refr-13",
      difficulty: "standard",
      prompt:
        "A convex lens forms a real, inverted image on a screen. (a) State where the object must be placed relative to F and 2F for a diminished image. (b) Describe the image if the object is placed between F and 2F. (c) Name one device that uses a convex lens in this way.",
      answer: text(["camera", "projector", "eye", "photocopier"]),
      finalAnswer:
        "Object beyond 2F gives diminished real image; between F and 2F gives magnified real image; e.g. camera",
      steps: [
        [
          "Diminished real image: object beyond 2F.",
          "Recall the lens image table.",
          "M1",
        ],
        [
          "Between F and 2F: real, inverted, magnified image beyond 2F.",
          "Apply the F–2F rule.",
          "M1",
        ],
        [
          "Any device using convex lens for real image: camera, projector, photocopier, eye.",
          "Link to application.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-refr-14",
      "standard",
      "The bending of light at the boundary between two media is greatest when the light strikes:",
      mcq(
        [
          "along the normal",
          "at a large angle to the normal",
          "perpendicular to the surface",
          "at 45° to the surface",
        ],
        1,
      ),
      "At a large angle to the normal",
      [
        "Grazing incidence (large angle from normal) maximizes bending.",
        "Along the normal there is no bending.",
      ],
    ),
    q1(
      "kcphys-b-refr-15",
      "standard",
      "A fish in water appears closer to the surface than it really is because:",
      mcq(
        [
          "light reflects off the fish",
          "light from the fish refracts away from the normal as it exits into air",
          "water magnifies the fish",
          "the fish swims upwards",
        ],
        1,
      ),
      "Light from the fish refracts away from the normal as it exits into air",
      [
        "Refraction at the water–air boundary shifts the apparent position.",
        "Spearfishers aim below the apparent fish.",
      ],
    ),
    q1(
      "kcphys-b-refr-16",
      "foundation",
      "Which lens would you use to correct long sight (hypermetropia)?",
      mcq(["concave", "convex", "cylindrical", "prism"], 1),
      "Convex",
      [
        "Convex lenses converge rays to help the eye focus nearby objects.",
        "Long sight = difficulty seeing close objects.",
      ],
    ),
    q1(
      "kcphys-b-refr-17",
      "advanced",
      "A convex lens produces a virtual, upright, magnified image when the object is:",
      mcq(["beyond 2F", "between F and 2F", "inside F", "at infinity"], 2),
      "Inside F",
      [
        "Inside the focal length the image is virtual and magnified — magnifying glass condition.",
        "Same side as object.",
      ],
    ),
    q1(
      "kcphys-b-refr-18",
      "advanced",
      "A ray of light in air strikes a glass block at 40° to the normal and refracts to 28° inside. When it exits the block into air, the angle of emergence is:",
      num(40, "°"),
      "40°",
      [
        "By reversibility of light paths, emergence angle equals original incidence: 40°.",
        "The ray emerges parallel to its original direction, displaced.",
      ],
    ),
    q1(
      "kcphys-b-refr-19",
      "standard",
      "Why does a convex lens have two focal points but they are equidistant from the lens?",
      text([
        "by symmetry — parallel rays from either side converge at equal distances",
        "the lens is symmetric so F is the same on both sides",
      ]),
      "The lens is symmetric, so the focal points are equidistant",
      [
        "Reversibility of light ensures equal focal lengths on both sides.",
        "Both F points are used in ray diagrams.",
      ],
    ),
    bq({
      key: "kcphys-b-refr-20",
      difficulty: "advanced",
      prompt:
        "Draw in words the path of a ray of light through a glass block (rectangular) entering and exiting. State two observations about the emergent ray compared with the incident ray.",
      answer: text([
        "emergent ray is parallel to incident ray but displaced sideways",
        "ray bends towards normal entering glass and away exiting; emerges parallel but displaced",
      ]),
      finalAnswer:
        "Ray bends towards normal entering glass, away exiting; emerges parallel to incident ray but displaced sideways",
      steps: [
        [
          "At air→glass boundary, ray bends towards the normal (denser medium).",
          "Apply refraction rule entering denser medium.",
          "M1",
        ],
        [
          "Inside glass, ray travels straight; at glass→air it bends away from the normal.",
          "Apply refraction rule exiting to rarer medium.",
          "M1",
        ],
        [
          "Emergent ray is parallel to incident ray but laterally displaced.",
          "State comparison of emergent vs incident.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-refr-21",
      "advanced",
      "A 5 cm object is placed 10 cm from a convex lens of focal length 5 cm (at F). The image formed is:",
      mcq(
        [
          "real, inverted, same size",
          "no image — rays emerge parallel",
          "virtual, upright, magnified",
          "real, inverted, diminished",
        ],
        1,
      ),
      "No image — rays emerge parallel",
      [
        "Object at F gives parallel emergent rays; no convergence or divergence point.",
        "Used in searchlights and collimators.",
      ],
    ),
    q1(
      "kcphys-b-refr-22",
      "advanced",
      "The refractive index of glass is about 1.5. This means light travels in glass at approximately:",
      num(2e8, "m/s", 0.1e8),
      "2 × 10⁸ m/s",
      [
        "v = c/n = 3 × 10⁸ ÷ 1.5 = 2 × 10⁸ m/s.",
        "Refractive index = speed in vacuum ÷ speed in medium.",
      ],
    ),
  ],
});

const soundProperties = makeConcept({
  slug: "sound-properties-and-applications",
  title: "Sound properties and applications",
  summary:
    "Describe pitch, loudness and quality of sound; distinguish audible, ultrasonic and infrasonic ranges; explain echo and sonar applications.",
  lesson: {
    objectives: [
      "Relate pitch to frequency and loudness to amplitude",
      "Describe the audible, ultrasonic and infrasonic ranges",
      "Explain how the ear detects sound",
      "Describe applications of ultrasound including sonar and medical scans",
    ],
    explanation: [
      "Three properties describe a sound: pitch (how high or low), loudness (how loud) and quality or timbre (what makes one instrument sound different from another at the same pitch and loudness). Pitch depends on frequency — higher frequency gives higher pitch; loudness depends on amplitude — larger amplitude gives louder sound. Frequency is measured in hertz (Hz); the audible range for humans is roughly 20 Hz to 20 000 Hz.",
      "Sounds below 20 Hz are infrasonic (e.g. earthquakes, whales); above 20 000 Hz are ultrasonic (e.g. bats, dolphins, dog whistles). Ultrasound is used in sonar to measure sea depth and locate fish or submarines (echo sounding), in medical scans to image a foetus, and in industrial cleaning and flaw detection. Infrasound is used to monitor earthquakes and volcanic activity.",
      "The ear converts sound waves into nerve signals: the outer ear collects sound, the eardrum vibrates, and tiny bones (hammer, anvil, stirrup) amplify the vibration to the cochlea, where hair cells convert it to electrical signals sent to the brain. Loudness is measured in decibels (dB); prolonged exposure above about 85 dB can damage hearing.",
      "Echoes are reflections of sound. Sonar sends ultrasonic pulses and measures the time for the echo to return; distance = speed of sound × time ÷ 2. Bats use echoes (echolocation) to navigate and hunt in darkness. Soundproofing uses soft, absorbent materials to reduce noise, while reflecting surfaces like concert halls are shaped to direct sound.",
    ],
    keyFacts: [
      {
        title: "Pitch",
        statement: "Determined by frequency; higher frequency = higher pitch.",
      },
      {
        title: "Loudness",
        statement: "Determined by amplitude; larger amplitude = louder sound.",
      },
      {
        title: "Audible range",
        statement:
          "20 Hz to 20 000 Hz for humans; ultrasound above, infrasound below.",
      },
      {
        title: "Sonar",
        statement: "Ultrasound echo used to measure depth and locate objects.",
      },
    ],
    workedExample: {
      problem:
        "A sonar pulse takes 0.4 s to return from the seabed. Taking the speed of sound in water as 1500 m/s, find the depth.",
      steps: [
        "Distance = speed × time for the round trip: 1500 × 0.4 = 600 m.",
        "Depth = 600 ÷ 2 = 300 m.",
      ],
      answer: "Depth = 300 m.",
    },
    commonMistakes: [
      "Confusing pitch (frequency) with loudness (amplitude)",
      "Forgetting the factor of 2 in echo distance calculations",
      "Thinking all animals hear the same range as humans",
      "Believing ultrasound can be heard by humans",
    ],
    realLifeLink:
      "Sonar maps the seabed for fishing and ships; ultrasound scans monitor pregnancies; bats navigate caves by echolocation; hearing protection is needed at noisy workplaces.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pitch and loudness",
      statement: "Pitch depends on frequency; loudness depends on amplitude.",
    },
    {
      kind: "definition",
      title: "Audible range",
      statement: "Human hearing spans approximately 20 Hz to 20 kHz.",
    },
    {
      kind: "formula",
      title: "Echo distance",
      statement: "Distance = speed of sound × time ÷ 2.",
    },
  ],
  questions: [
    q1(
      "kcphys-b-sound-01",
      "foundation",
      "Pitch of a sound depends on its:",
      mcq(["amplitude", "frequency", "wavelength only", "speed in air"], 1),
      "Frequency",
      [
        "Higher frequency → higher pitch.",
        "Loudness depends on amplitude instead.",
      ],
    ),
    q1(
      "kcphys-b-sound-02",
      "foundation",
      "Loudness of a sound depends on its:",
      mcq(["frequency", "amplitude", "pitch", "quality"], 1),
      "Amplitude",
      [
        "Larger amplitude → louder sound.",
        "Frequency controls pitch, not loudness.",
      ],
    ),
    q1(
      "kcphys-b-sound-03",
      "foundation",
      "The audible range for most humans is approximately:",
      mcq(
        [
          "1 Hz to 100 Hz",
          "20 Hz to 20 000 Hz",
          "20 000 Hz to 1 MHz",
          "0 Hz to infinity",
        ],
        1,
      ),
      "20 Hz to 20 000 Hz",
      [
        "Below 20 Hz is infrasound; above 20 kHz is ultrasound.",
        "This range varies slightly between people.",
      ],
    ),
    q1(
      "kcphys-b-sound-04",
      "foundation",
      "Sounds above 20 000 Hz are called:",
      mcq(["infrasound", "ultrasound", "sonic boom", "white noise"], 1),
      "Ultrasound",
      [
        "Ultra- means above the audible range.",
        "Used in sonar and medical scans.",
      ],
    ),
    q1(
      "kcphys-b-sound-05",
      "foundation",
      "Sounds below 20 Hz are called:",
      mcq(["ultrasound", "infrasound", "supersonic", "infrared"], 1),
      "Infrasound",
      [
        "Infra- means below the audible range.",
        "Produced by earthquakes and large animals.",
      ],
    ),
    q1(
      "kcphys-b-sound-06",
      "foundation",
      "The unit of frequency is the:",
      mcq(["decibel", "hertz", "watt", "metre"], 1),
      "Hertz",
      [
        "Frequency is measured in hertz (Hz = cycles per second).",
        "Decibels measure loudness level.",
      ],
    ),
    q1(
      "kcphys-b-sound-07",
      "foundation",
      "Quality (timbre) of sound allows us to distinguish:",
      mcq(
        [
          "a loud sound from a quiet one",
          "a guitar note from a flute note at the same pitch and loudness",
          "high pitch from low pitch",
          "sound from silence",
        ],
        1,
      ),
      "A guitar note from a flute note at the same pitch and loudness",
      [
        "Timbre is the 'colour' of sound — different wave shapes.",
        "Each instrument has a unique harmonic pattern.",
      ],
    ),
    q1(
      "kcphys-b-sound-08",
      "standard",
      "When a guitar string is plucked harder, the sound becomes louder because:",
      mcq(
        [
          "the frequency increases",
          "the amplitude of vibration increases",
          "the wavelength decreases",
          "the speed of sound increases",
        ],
        1,
      ),
      "The amplitude of vibration increases",
      [
        "Harder plucking → larger vibration amplitude → louder sound.",
        "Pitch (frequency) is unchanged.",
      ],
    ),
    q1(
      "kcphys-b-sound-09",
      "standard",
      "A tuning fork of frequency 256 Hz produces a note of:",
      mcq(
        ["low pitch", "a definite audible pitch", "no pitch", "variable pitch"],
        1,
      ),
      "A definite audible pitch",
      [
        "Any single frequency produces a definite pitch; 256 Hz is within the audible range.",
        "A tuning fork gives a pure, steady note.",
      ],
    ),
    q1(
      "kcphys-b-sound-10",
      "standard",
      "Bats navigate in darkness using:",
      mcq(
        [
          "infrasound",
          "ultrasound echoes (echolocation)",
          "magnetism",
          "visible light",
        ],
        1,
      ),
      "Ultrasound echoes (echolocation)",
      [
        "Bats emit ultrasound and interpret returning echoes.",
        "This is biological sonar.",
      ],
    ),
    q1(
      "kcphys-b-sound-11",
      "standard",
      "Sonar is used to measure ocean depth by:",
      mcq(
        [
          "sending light pulses and timing reflection",
          "sending ultrasound pulses and timing the echo",
          "measuring water temperature",
          "counting fish with radar",
        ],
        1,
      ),
      "Sending ultrasound pulses and timing the echo",
      [
        "Sound travels well in water; the echo time gives depth.",
        "d = vt/2 for the round trip.",
      ],
    ),
    q1(
      "kcphys-b-sound-12",
      "standard",
      "An ultrasound pulse takes 0.02 s to return from a fish. Taking speed of sound in water as 1500 m/s, the fish is:",
      num(15, "m"),
      "15 m",
      [
        "Distance = 1500 × 0.02 = 30 m round trip; depth = 30 ÷ 2 = 15 m.",
        "Divide by 2 for one-way distance.",
      ],
    ),
    bq({
      key: "kcphys-b-sound-13",
      difficulty: "standard",
      prompt:
        "A student strikes a tuning fork and holds it near a suspended ping-pong ball. (a) Describe what happens to the ball and why. (b) State which property of sound (pitch, loudness or quality) relates to the fork's frequency.",
      answer: text([
        "the ball moves/vibrates due to sound waves transferring energy",
        "pitch",
      ]),
      finalAnswer:
        "Ball moves as sound waves transfer energy; frequency relates to pitch",
      steps: [
        [
          "The fork's vibrations create sound waves that transfer energy to the ball, making it move or bounce.",
          "Sound is a mechanical wave carrying energy.",
          "M1",
        ],
        [
          "Frequency determines pitch — higher frequency gives higher pitch.",
          "Match property to characteristic.",
          "M1",
        ],
        [
          "Amplitude would control loudness; timbre is the wave quality.",
          "Distinguish the three properties.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-sound-14",
      "standard",
      "Sound cannot travel through a vacuum because:",
      mcq(
        [
          "vacuum is too cold",
          "there are no particles to vibrate and transmit the wave",
          "light absorbs all sound",
          "vacuum reflects sound",
        ],
        1,
      ),
      "There are no particles to vibrate and transmit the wave",
      [
        "Sound is mechanical — it needs a material medium.",
        "This is why space is silent.",
      ],
    ),
    q1(
      "kcphys-b-sound-15",
      "standard",
      "Sound travels fastest in:",
      mcq(["gases", "liquids", "solids", "vacuum"], 2),
      "Solids",
      [
        "Particles are closer in solids, transmitting vibrations faster.",
        "Order: solid > liquid > gas.",
      ],
    ),
    q1(
      "kcphys-b-sound-16",
      "foundation",
      "The speed of sound in air at room temperature is approximately:",
      num(340, "m/s", 10),
      "340 m/s",
      [
        "About 330–340 m/s in air, increasing with temperature.",
        "Much slower than light (3×10⁸ m/s).",
      ],
    ),
    q1(
      "kcphys-b-sound-17",
      "advanced",
      "A whistle produces 2000 Hz; a guitar string produces 250 Hz. The whistle's note has:",
      mcq(["lower pitch", "higher pitch", "same pitch", "no pitch"], 1),
      "Higher pitch",
      [
        "Higher frequency → higher pitch; 2000 > 250 Hz.",
        "Pitch rises with frequency.",
      ],
    ),
    q1(
      "kcphys-b-sound-18",
      "advanced",
      "Prolonged exposure to sounds above about 85 dB can cause:",
      mcq(
        [
          "higher pitch perception",
          "hearing damage",
          "infrasound",
          "better frequency response",
        ],
        1,
      ),
      "Hearing damage",
      [
        "Loudness in decibels measures intensity; >85 dB risks hearing loss.",
        "Ear protection is needed in noisy places.",
      ],
    ),
    q1(
      "kcphys-b-sound-19",
      "advanced",
      "Ultrasound is preferred over audible sound in medical scanning because:",
      text([
        "it has shorter wavelength giving better detail and is not audible/harmful at diagnostic intensities",
        "high frequency gives fine resolution for imaging",
      ]),
      "Shorter wavelength gives better detail and it is inaudible",
      [
        "Ultrasound gives high-resolution images without being heard.",
        "Used for foetal scans and kidney stones.",
      ],
    ),
    bq({
      key: "kcphys-b-sound-20",
      difficulty: "advanced",
      prompt:
        "A bat emits an ultrasonic pulse and receives the echo 0.03 s later. The speed of sound in air is 340 m/s. (a) Calculate the distance to the obstacle. (b) Explain why bats use ultrasound rather than audible sound for echolocation.",
      answer: num(5.1, "m"),
      finalAnswer:
        "Distance = 5.1 m; ultrasound gives short wavelength for precise location and does not reveal position to prey",
      steps: [
        [
          "Round-trip distance = 340 × 0.03 = 10.2 m; one-way = 10.2 ÷ 2 = 5.1 m.",
          "Divide by 2 for the echo's one-way distance.",
          "M1",
        ],
        [
          "Ultrasound's short wavelength resolves small objects precisely; prey cannot hear the hunting signal.",
          "Explain frequency–resolution and stealth.",
          "M1",
        ],
        [
          "d = vt/2 applies because the pulse travels to the target and back.",
          "State the echo formula.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-sound-21",
      "standard",
      "Two musical instruments play the same note at the same loudness, yet sound different. This difference is called:",
      mcq(["pitch", "loudness", "quality or timbre", "frequency"], 2),
      "Quality or timbre",
      [
        "Timbre is the characteristic 'colour' of an instrument's sound.",
        "It arises from the mixture of harmonics.",
      ],
    ),
    q1(
      "kcphys-b-sound-22",
      "advanced",
      "In a concert hall, curved walls and ceilings are designed to:",
      text([
        "reflect and distribute sound evenly to all listeners",
        "absorb all sound completely",
        "amplify only high frequencies",
      ]),
      "Reflect and distribute sound evenly to all listeners",
      [
        "Acoustic design directs reflections for uniform sound coverage.",
        "Absorption panels control echo instead.",
      ],
    ),
  ],
});

const electricityBasics = makeConcept({
  slug: "electric-current-cells-and-circuits",
  title: "Electric current, cells and circuits",
  summary:
    "Describe electric current and potential difference, identify circuit components, and compare series and parallel circuits.",
  lesson: {
    objectives: [
      "Define electric current, potential difference and resistance",
      "Describe how cells and batteries provide e.m.f.",
      "Identify standard circuit symbols and components",
      "Compare series and parallel circuits and their uses",
    ],
    explanation: [
      "Electric current is the flow of electric charge, measured in amperes (A); 1 A = 1 coulomb per second. Conventional current is taken to flow from positive to negative through the external circuit, though electrons actually move the opposite way. Potential difference (voltage or e.m.f.) is the energy per unit charge that drives the current, measured in volts (V). Resistance opposes current flow and is measured in ohms (Ω).",
      "A cell converts chemical energy into electrical energy; a battery is two or more cells connected together. Cells come in sizes like AA and D, and can be connected in series (voltages add, same current) or parallel (voltage same, currents add). A switch controls the circuit; an ammeter measures current and is connected in series; a voltmeter measures potential difference and is connected in parallel.",
      "Circuit symbols are universal: a cell is a long thin line (positive) and short thick line (negative); a battery is multiple cells; a bulb is a circle with a cross; a switch is a breakable line; wires are plain lines. An open circuit has a gap and no current flows; a closed circuit is complete and current flows. Short circuits bypass the load and can damage cells or cause fires.",
      "In a series circuit there is only one path: the same current flows through all components, and if one breaks the whole circuit fails. In a parallel circuit there are multiple paths: each component gets the full supply voltage, components work independently, and total current is the sum of branch currents. Homes and most appliances use parallel wiring so each device gets full voltage and can be switched independently.",
    ],
    keyFacts: [
      {
        title: "Current",
        statement: "Flow of charge in amperes (A); I = charge ÷ time.",
      },
      {
        title: "Potential difference",
        statement: "Energy per unit charge in volts (V); drives current.",
      },
      {
        title: "Ammeter/voltmeter",
        statement:
          "Ammeter in series measures current; voltmeter in parallel measures voltage.",
      },
      {
        title: "Series vs parallel",
        statement:
          "Series: one path, same current. Parallel: branches, full voltage each.",
      },
    ],
    workedExample: {
      problem:
        "Two cells of 1.5 V each are connected in series. What is the supply voltage?",
      steps: ["Series voltages add: 1.5 + 1.5 = 3.0 V."],
      answer: "3.0 V",
    },
    commonMistakes: [
      "Connecting an ammeter in parallel — it must be in series",
      "Connecting a voltmeter in series — it must be in parallel",
      "Thinking series cells increase current — they increase voltage",
      "Assuming one broken bulb in a parallel circuit stops all others",
    ],
    realLifeLink:
      "Every torch, phone charger and home socket uses cells and circuits; parallel wiring in houses lets you switch off a light without killing the fridge.",
  },
  principles: [
    {
      kind: "definition",
      title: "Electric current",
      statement: "The rate of flow of electric charge, measured in amperes.",
    },
    {
      kind: "definition",
      title: "Potential difference",
      statement:
        "The energy per unit charge driving current, measured in volts.",
    },
    {
      kind: "principle",
      title: "Series and parallel",
      statement:
        "Series: single path, same current. Parallel: branches, each gets full voltage.",
    },
  ],
  questions: [
    q1(
      "kcphys-b-elec-01",
      "foundation",
      "Electric current is the flow of:",
      mcq(["protons", "electrons", "neutrons", "photons"], 1),
      "Electrons",
      [
        "Current is the flow of charge carried by electrons in metals.",
        "Conventional current is drawn positive to negative.",
      ],
    ),
    q1(
      "kcphys-b-elec-02",
      "foundation",
      "The SI unit of electric current is the:",
      mcq(["volt", "ampere", "ohm", "coulomb"], 1),
      "Ampere",
      [
        "Current is measured in amperes (A).",
        "Volts measure potential difference.",
      ],
    ),
    q1(
      "kcphys-b-elec-03",
      "foundation",
      "The SI unit of potential difference is the:",
      mcq(["ampere", "ohm", "volt", "watt"], 2),
      "Volt",
      [
        "Potential difference is measured in volts (V).",
        "It is the 'push' driving current.",
      ],
    ),
    q1(
      "kcphys-b-elec-04",
      "foundation",
      "A cell converts:",
      mcq(
        [
          "electrical energy to chemical",
          "chemical energy to electrical energy",
          "light to heat",
          "mechanical to electrical only",
        ],
        1,
      ),
      "Chemical energy to electrical energy",
      [
        "Cells store chemical energy and deliver it as electricity.",
        "A battery is multiple cells.",
      ],
    ),
    q1(
      "kcphys-b-elec-05",
      "foundation",
      "An ammeter is always connected in:",
      mcq(["parallel", "series", "either way", "across the cell"], 1),
      "Series",
      [
        "Current must pass through the ammeter, so it goes in series.",
        "Parallel connection would bypass components.",
      ],
    ),
    q1(
      "kcphys-b-elec-06",
      "foundation",
      "A voltmeter is always connected in:",
      mcq(["series", "parallel", "either way", "inside the cell"], 1),
      "Parallel",
      [
        "Voltage is measured across components, so the voltmeter goes in parallel.",
        "It has very high resistance.",
      ],
    ),
    q1(
      "kcphys-b-elec-07",
      "foundation",
      "In a series circuit, the current through each component is:",
      mcq(
        [
          "different for each component",
          "the same throughout",
          "zero if one breaks",
          "twice the supply",
        ],
        1,
      ),
      "The same throughout",
      [
        "One path means identical current everywhere.",
        "If one component fails, all stop.",
      ],
    ),
    q1(
      "kcphys-b-elec-08",
      "standard",
      "Two 1.5 V cells connected in series give a total voltage of:",
      num(3, "V"),
      "3 V",
      ["Series voltages add: 1.5 + 1.5 = 3 V.", "Series increases voltage."],
    ),
    q1(
      "kcphys-b-elec-09",
      "standard",
      "Two 1.5 V cells connected in parallel give a total voltage of:",
      num(1.5, "V"),
      "1.5 V",
      [
        "Parallel keeps the same voltage but increases current capacity.",
        "Parallel cells share the load.",
      ],
    ),
    q1(
      "kcphys-b-elec-10",
      "standard",
      "In a parallel circuit, each component receives:",
      mcq(
        [
          "half the supply voltage",
          "the full supply voltage",
          "a different voltage",
          "zero voltage if others are on",
        ],
        1,
      ),
      "The full supply voltage",
      [
        "Each branch connects directly across the supply.",
        "This is why homes use parallel wiring.",
      ],
    ),
    q1(
      "kcphys-b-elec-11",
      "standard",
      "If one bulb in a series circuit burns out, the other bulbs:",
      mcq(
        [
          "stay lit",
          "go out because the circuit is broken",
          "get brighter",
          "get dimmer",
        ],
        1,
      ),
      "Go out because the circuit is broken",
      [
        "Series has one path; a break stops all current.",
        "This is why fairy lights are now parallel.",
      ],
    ),
    q1(
      "kcphys-b-elec-12",
      "standard",
      "If one bulb in a parallel circuit burns out, the other bulbs:",
      mcq(
        [
          "all go out",
          "stay lit because each has its own path",
          "get brighter",
          "get dimmer",
        ],
        1,
      ),
      "Stay lit because each has its own path",
      [
        "Parallel branches are independent paths.",
        "This is why home wiring is parallel.",
      ],
    ),
    bq({
      key: "kcphys-b-elec-13",
      difficulty: "standard",
      prompt:
        "Draw in words a circuit containing a 3 V battery, a switch, an ammeter and two bulbs in series. State the reading of the ammeter if the bulbs carry 0.4 A each.",
      answer: num(0.4, "A"),
      finalAnswer:
        "Circuit: battery → switch → ammeter → bulb → bulb → back; ammeter reads 0.4 A",
      steps: [
        [
          "Connect components in one loop: battery, switch, ammeter in series, then two bulbs in series.",
          "Series means single path.",
          "M1",
        ],
        [
          "Ammeter is placed in series anywhere in the loop to measure current.",
          "Ammeter position in series.",
          "M1",
        ],
        [
          "Same current flows through all series components: ammeter reads 0.4 A.",
          "Series current is identical throughout.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-elec-14",
      "foundation",
      "An open switch in a circuit means:",
      mcq(
        [
          "maximum current flows",
          "no current flows",
          "double voltage",
          "bulbs glow brighter",
        ],
        1,
      ),
      "No current flows",
      [
        "Open switch = incomplete circuit = zero current.",
        "Closed switch completes the path.",
      ],
    ),
    q1(
      "kcphys-b-elec-15",
      "standard",
      "A short circuit is dangerous because it:",
      mcq(
        [
          "reduces the voltage",
          "allows a very large current that can overheat wires and cause fires",
          "stops all current",
          "protects the cells",
        ],
        1,
      ),
      "Allows a very large current that can overheat wires and cause fires",
      [
        "Bypassing the load lets current surge uncontrollably.",
        "Fuses and circuit breakers protect against this.",
      ],
    ),
    q1(
      "kcphys-b-elec-16",
      "standard",
      "Resistance is defined as:",
      mcq(
        [
          "the flow of current",
          "the opposition to the flow of current",
          "the energy stored in a cell",
          "the voltage of a circuit",
        ],
        1,
      ),
      "The opposition to the flow of current",
      [
        "Resistance is measured in ohms (Ω).",
        "Higher resistance → less current for same voltage.",
      ],
    ),
    q1(
      "kcphys-b-elec-17",
      "advanced",
      "In a parallel circuit with two branches, the total current from the supply equals:",
      mcq(
        [
          "the current in one branch only",
          "the sum of the currents in all branches",
          "half the current in each branch",
          "the voltage divided by resistance",
        ],
        1,
      ),
      "The sum of the currents in all branches",
      [
        "Kirchhoff's current rule: total current splits among branches.",
        "I_total = I_1 + I_2 + ...",
      ],
    ),
    q1(
      "kcphys-b-elec-18",
      "standard",
      "A 12 V car battery is made of six 2 V cells connected in:",
      mcq(["parallel", "series", "either way", "a combination only"], 1),
      "Series",
      [
        "Series cells add voltages: 6 × 2 = 12 V.",
        "Car batteries use series cells.",
      ],
    ),
    q1(
      "kcphys-b-elec-19",
      "advanced",
      "Why are household appliances wired in parallel rather than series?",
      text([
        "each appliance gets full mains voltage and can be switched independently without affecting others",
        "parallel gives full voltage to each device and independent operation",
      ]),
      "Each appliance gets full voltage and operates independently",
      [
        "Series would divide voltage and one fault would kill all circuits.",
        "Parallel is standard for home wiring.",
      ],
    ),
    bq({
      key: "kcphys-b-elec-20",
      difficulty: "advanced",
      prompt:
        "A student connects two bulbs in series to a 6 V supply and measures 0.3 A through the circuit. She then reconnects them in parallel across the same supply. (a) State what happens to the voltage across each bulb when switched to parallel. (b) Predict whether the total current increases or decreases, giving a reason.",
      answer: text(["voltage across each bulb increases to 6 V"]),
      finalAnswer:
        "Each bulb gets full 6 V in parallel (vs 3 V each in series); total current increases because resistance is lower",
      steps: [
        [
          "In series, 6 V divides between two bulbs (≈3 V each); in parallel each gets full 6 V.",
          "Series divides voltage; parallel gives full voltage.",
          "M1",
        ],
        [
          "Higher voltage per bulb → more current; also two parallel paths reduce total resistance.",
          "Parallel reduces resistance and increases current.",
          "M1",
        ],
        ["Total current increases.", "Conclude the prediction.", "A1"],
      ],
    }),
    q1(
      "kcphys-b-elec-21",
      "advanced",
      "The conventional direction of electric current is taken as flowing from:",
      mcq(
        [
          "negative to positive",
          "positive to negative through the external circuit",
          "the negative terminal to the positive inside the cell only",
          "random directions",
        ],
        1,
      ),
      "Positive to negative through the external circuit",
      [
        "Conventional current is defined positive → negative externally.",
        "Electrons actually flow the opposite way.",
      ],
    ),
    q1(
      "kcphys-b-elec-22",
      "advanced",
      "A fuse protects a circuit by:",
      text([
        "melting and breaking the circuit when current exceeds a safe value",
        "diverting excess current to earth",
        "reducing the voltage automatically",
      ]),
      "Melting and breaking the circuit when current is too high",
      [
        "The fuse wire has a low melting point chosen for the circuit.",
        "It sacrifices itself to save the wiring.",
      ],
    ),
  ],
});

const magnetism = makeConcept({
  slug: "magnetism-and-magnetic-fields",
  title: "Magnetism and magnetic fields",
  summary:
    "Describe magnetic poles and fields, explain attraction and repulsion, and outline electromagnets and their uses.",
  lesson: {
    objectives: [
      "Describe magnetic poles, attraction and repulsion",
      "Explain magnetic fields and how they are plotted with compasses",
      "Describe Earth's magnetic field and its poles",
      "Explain how electromagnets are made and used",
    ],
    explanation: [
      "A magnet has two poles — north and south — that cannot be separated; breaking a magnet always produces two new complete magnets. Like poles repel (N–N, S–S) and unlike poles attract (N–S). Magnetic materials include iron, nickel, cobalt and steel; non-magnetic materials include copper, aluminium, wood and plastic.",
      "The region around a magnet where magnetic force acts is its magnetic field, represented by field lines that emerge from the north pole, curve round to the south pole and re-enter. Field lines never cross; closer lines mean stronger field. A plotting compass (small magnetized needle) aligns with the field, its north-seeking end pointing along field lines. Iron filings sprinkled on paper over a bar magnet reveal the field pattern.",
      "The Earth behaves like a giant magnet with magnetic poles near (but not exactly at) the geographic poles — the north-seeking pole of a compass points towards Earth's magnetic south pole. This is why compasses work for navigation. Magnetic declination is the angle between geographic and magnetic north, which changes slowly over time and place.",
      "An electromagnet is made by passing current through a coil of insulated wire wound on an iron core; the field is stronger with more turns, higher current or a soft-iron core. Unlike permanent magnets, electromagnets can be switched on and off. Applications include electric bells, relays, magnetic cranes in scrapyards, MRI scanners, loudspeakers and door locks in cars.",
    ],
    keyFacts: [
      {
        title: "Poles",
        statement:
          "Like poles repel, unlike poles attract; poles cannot be isolated.",
      },
      {
        title: "Magnetic field",
        statement:
          "Region of magnetic influence; field lines go N → S outside the magnet.",
      },
      {
        title: "Earth's magnetism",
        statement:
          "Earth acts as a magnet; compass north points to Earth's magnetic south.",
      },
      {
        title: "Electromagnet",
        statement:
          "Current-carrying coil on iron core; field controllable by switching current.",
      },
    ],
    workedExample: {
      problem:
        "A bar magnet's north pole is brought near the north pole of a second magnet. Describe what happens and why.",
      steps: [
        "Like poles repel, so the magnets push apart.",
        "Field lines from the two north poles point in opposite directions, creating repulsion.",
      ],
      answer: "The magnets repel each other because like poles repel.",
    },
    commonMistakes: [
      "Thinking magnetic poles can be separated by breaking a magnet",
      "Confusing Earth's geographic north with magnetic north",
      "Believing all metals are magnetic — only iron, nickel, cobalt and steel are",
      "Thinking electromagnets work without current",
    ],
    realLifeLink:
      "Compasses guide hikers, magnetic cranes lift scrap iron, electric bells ring school bells, and MRI machines use powerful electromagnets to image the body.",
  },
  principles: [
    {
      kind: "law",
      title: "Magnetic poles",
      statement: "Like poles repel and unlike poles attract.",
    },
    {
      kind: "principle",
      title: "Magnetic field",
      statement:
        "The magnetic field is strongest near the poles; field lines emerge from north and enter south outside the magnet.",
    },
    {
      kind: "principle",
      title: "Electromagnet",
      statement:
        "A current-carrying coil on a magnetic core produces a controllable magnetic field.",
    },
  ],
  questions: [
    q1(
      "kcphys-b-mag-01",
      "foundation",
      "Like magnetic poles:",
      mcq(
        [
          "attract each other",
          "repel each other",
          "cancel each other",
          "have no effect",
        ],
        1,
      ),
      "Repel each other",
      ["Like poles (N–N or S–S) repel.", "Unlike poles attract."],
    ),
    q1(
      "kcphys-b-mag-02",
      "foundation",
      "Unlike magnetic poles:",
      mcq(
        [
          "repel each other",
          "attract each other",
          "ignore each other",
          "demagnetize",
        ],
        1,
      ),
      "Attract each other",
      ["North and south poles attract.", "This is how compasses align."],
    ),
    q1(
      "kcphys-b-mag-03",
      "foundation",
      "Which material is magnetic?",
      mcq(["copper", "aluminium", "iron", "wood"], 2),
      "Iron",
      [
        "Iron, nickel, cobalt and steel are magnetic.",
        "Copper and aluminium are not.",
      ],
    ),
    q1(
      "kcphys-b-mag-04",
      "foundation",
      "The north pole of a compass needle points towards:",
      mcq(
        [
          "geographic north exactly",
          "Earth's magnetic south pole",
          "the nearest mountain",
          "the equator",
        ],
        1,
      ),
      "Earth's magnetic south pole",
      [
        "Compass north is attracted to Earth's magnetic south (near geographic north).",
        "This is why compasses work.",
      ],
    ),
    q1(
      "kcphys-b-mag-05",
      "foundation",
      "If a bar magnet is broken in half, each piece will have:",
      mcq(
        [
          "only a north pole",
          "only a south pole",
          "both north and south poles",
          "no poles",
        ],
        2,
      ),
      "Both north and south poles",
      [
        "Magnetic poles cannot be isolated; each fragment is a complete magnet.",
        "This is a fundamental property.",
      ],
    ),
    q1(
      "kcphys-b-mag-06",
      "foundation",
      "The region around a magnet where its force acts is called the:",
      mcq(
        [
          "electric field",
          "magnetic field",
          "gravitational field",
          "electrostatic field",
        ],
        1,
      ),
      "Magnetic field",
      [
        "The magnetic field is the region of magnetic influence.",
        "Represented by field lines.",
      ],
    ),
    q1(
      "kcphys-b-mag-07",
      "foundation",
      "Magnetic field lines:",
      mcq(
        [
          "start at south and end at north",
          "emerge from north and enter south outside the magnet",
          "are straight lines only",
          "cross each other freely",
        ],
        1,
      ),
      "Emerge from north and enter south outside the magnet",
      [
        "Field lines form closed loops from N to S externally.",
        "They never cross.",
      ],
    ),
    q1(
      "kcphys-b-mag-08",
      "standard",
      "An electromagnet is made by:",
      mcq(
        [
          "wrapping wire around a plastic rod",
          "passing current through a coil wound on an iron core",
          "rubbing two magnets together",
          "heating a permanent magnet",
        ],
        1,
      ),
      "Passing current through a coil wound on an iron core",
      [
        "Current in the coil creates a magnetic field; iron core concentrates it.",
        "Switching current switches the magnet.",
      ],
    ),
    q1(
      "kcphys-b-mag-09",
      "standard",
      "The strength of an electromagnet can be increased by:",
      mcq(
        [
          "reducing the current",
          "increasing the current or number of coil turns",
          "using a plastic core",
          "disconnecting the battery",
        ],
        1,
      ),
      "Increasing the current or number of coil turns",
      [
        "More turns or higher current → stronger field.",
        "Soft iron core also helps.",
      ],
    ),
    q1(
      "kcphys-b-mag-10",
      "standard",
      "Iron filings sprinkled around a bar magnet form patterns because they:",
      mcq(
        [
          "are attracted to the magnet's poles only",
          "align along the magnetic field lines",
          "stick to the glass",
          "are heavy enough to sink",
        ],
        1,
      ),
      "Align along the magnetic field lines",
      [
        "Each filing becomes a tiny compass needle aligning with the field.",
        "The pattern reveals field lines.",
      ],
    ),
    q1(
      "kcphys-b-mag-11",
      "standard",
      "A magnetic crane in a scrapyard uses an electromagnet because it can:",
      mcq(
        [
          "lift non-magnetic objects",
          "be switched on to lift iron and off to release it",
          "work without electricity",
          "attract copper strongly",
        ],
        1,
      ),
      "Be switched on to lift iron and off to release it",
      [
        "Electromagnets are controllable — current on lifts, off releases.",
        "Permanent magnets cannot release easily.",
      ],
    ),
    q1(
      "kcphys-b-mag-12",
      "standard",
      "The north pole of a compass needle is the end that points towards:",
      mcq(
        [
          "Earth's magnetic north pole",
          "Earth's magnetic south pole",
          "the equator",
          "the nearest iron object",
        ],
        1,
      ),
      "Earth's magnetic south pole",
      [
        "Unlike poles attract: compass north seeks Earth's magnetic south.",
        "Near geographic north, which is magnetic south.",
      ],
    ),
    bq({
      key: "kcphys-b-mag-13",
      difficulty: "standard",
      prompt:
        "A student has two unmarked bar magnets, A and B. When the end of A is brought near an end of B, they repel. When A is flipped and the same end brought near, they attract. (a) Explain what this shows about the poles. (b) Describe how a plotting compass could be used to map the field of magnet A.",
      answer: text([
        "the compass aligns with field lines; moving it around the magnet reveals the pattern",
        "plot field lines by marking compass needle direction at many points",
      ]),
      finalAnswer:
        "Repel = like poles, attract = unlike; compass needle traces field lines around the magnet",
      steps: [
        [
          "Repulsion means like poles faced each other; attraction after flipping means unlike poles.",
          "Apply pole rules to identify ends.",
          "M1",
        ],
        [
          "Move a plotting compass to many points around magnet A, marking needle direction each time.",
          "Compass needle aligns with local field.",
          "M1",
        ],
        [
          "Joining the marks reveals the magnetic field pattern (lines from N to S).",
          "Interpret the plotted pattern.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-mag-14",
      "standard",
      "Magnetic field lines are closest together:",
      mcq(
        [
          "at the equator of the magnet",
          "near the poles",
          "at the centre of the magnet",
          "outside the field",
        ],
        1,
      ),
      "Near the poles",
      [
        "Field is strongest at the poles where lines are densest.",
        "Iron filings cluster most at pole ends.",
      ],
    ),
    q1(
      "kcphys-b-mag-15",
      "standard",
      "An electric bell uses an electromagnet to:",
      mcq(
        [
          "generate the ringing sound directly",
          "attract an armature that strikes the bell when current flows",
          "store electrical charge",
          "light up an indicator",
        ],
        1,
      ),
      "Attract an armature that strikes the bell when current flows",
      [
        "Current energizes the electromagnet, pulling the armature to strike.",
        "Releasing current lets it spring back.",
      ],
    ),
    q1(
      "kcphys-b-mag-16",
      "foundation",
      "Which is NOT a magnetic material?",
      mcq(["nickel", "cobalt", "steel", "copper"], 3),
      "Copper",
      [
        "Magnetic materials: iron, nickel, cobalt, steel and their alloys.",
        "Copper is diamagnetic — not attracted.",
      ],
    ),
    q1(
      "kcphys-b-mag-17",
      "advanced",
      "The Earth's magnetic field is used for navigation because:",
      mcq(
        [
          "it points exactly to geographic north everywhere",
          "compasses align with it, allowing direction to be found",
          "it is stronger at the equator",
          "it repels all magnets",
        ],
        1,
      ),
      "Compasses align with it, allowing direction to be found",
      [
        "The field gives a consistent reference direction.",
        "Declination means magnetic and geographic north differ slightly.",
      ],
    ),
    q1(
      "kcphys-b-mag-18",
      "advanced",
      "Soft iron is preferred over steel for electromagnet cores because it:",
      mcq(
        [
          "is cheaper",
          "magnetizes and demagnetizes easily, switching the field on and off quickly",
          "is non-magnetic",
          "withstands higher temperatures",
        ],
        1,
      ),
      "Magnetizes and demagnetizes easily, switching the field on and off quickly",
      [
        "Soft iron has low coercivity — loses magnetism when current stops.",
        "Steel retains magnetism (used for permanent magnets).",
      ],
    ),
    q1(
      "kcphys-b-mag-19",
      "advanced",
      "If the current in an electromagnet is doubled, the magnetic field strength approximately:",
      mcq(["halves", "doubles", "stays the same", "becomes zero"], 1),
      "Doubles",
      [
        "Field strength is proportional to current (and turns).",
        "Doubling ampere-turns doubles the field.",
      ],
    ),
    bq({
      key: "kcphys-b-mag-20",
      difficulty: "advanced",
      prompt:
        "A student builds an electromagnet with 100 turns carrying 2 A. She wants to double its strength for an experiment. (a) Suggest two changes she could make. (b) Explain why she should NOT use a permanent magnet for the same purpose.",
      answer: text(["permanent magnets cannot be switched off"]),
      finalAnswer:
        "Double current or turns (or add soft iron core); permanent magnet cannot be switched off or controlled",
      steps: [
        [
          "Options: double current to 4 A, double turns to 200, or add/increase soft iron core.",
          "Field ∝ current × turns with iron core.",
          "M1",
        ],
        [
          "Any two valid changes accepted.",
          "Multiple ways to increase field.",
          "M1",
        ],
        [
          "Permanent magnet always on — cannot release load or control field; electromagnet switches with current.",
          "Explain controllability advantage.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-mag-21",
      "standard",
      "Magnetic declination is the angle between:",
      mcq(
        [
          "geographic north and magnetic south",
          "geographic north and magnetic north (direction of compass needle)",
          "the equator and the poles",
          "two compass needles",
        ],
        1,
      ),
      "Geographic north and magnetic north (direction of compass needle)",
      [
        "Declination corrects compass readings to true north.",
        "It varies with location and time.",
      ],
    ),
    q1(
      "kcphys-b-mag-22",
      "advanced",
      "A compass needle aligns with Earth's magnetic field. If you take it far from all magnets to a location where declination is known, the needle points:",
      mcq(
        [
          "exactly to geographic north always",
          "to magnetic north, which differs from geographic north by the declination angle",
          "randomly",
          "to the nearest coast",
        ],
        1,
      ),
      "To magnetic north, which differs from geographic north by the declination angle",
      [
        "Compass points to magnetic north; correction gives true north.",
        "Declination varies by location.",
      ],
    ),
  ],
});

const upthrustFloatation = makeConcept({
  slug: "upthrust-and-floatation",
  title: "Upthrust and floatation",
  summary:
    "Explain upthrust on submerged objects, apply Archimedes' principle, and describe conditions for floating and sinking.",
  lesson: {
    objectives: [
      "Define upthrust as the upward force exerted by a fluid",
      "State Archimedes' principle and relate it to displaced fluid weight",
      "Explain conditions for floating, sinking and neutral buoyancy",
      "Apply upthrust ideas to ships, submarines and hydrometers",
    ],
    explanation: [
      "Upthrust (buoyancy) is the upward force exerted on an object immersed in a fluid (liquid or gas). It arises because pressure increases with depth, so the pressure on the lower surface of an object exceeds the pressure on the upper surface, producing a net upward force.",
      "Archimedes' principle states that the upthrust on an object equals the weight of the fluid displaced by the object. A floating object displaces its own weight of fluid; a submerged object experiences upthrust equal to the weight of fluid it displaces, which may be less or more than its own weight. This is why a heavy steel ship floats — its hull encloses air, making its average density less than water's.",
      "Floating condition: weight of object = upthrust (it displaces its own weight of fluid). Sinking condition: weight exceeds upthrust. Neutral buoyancy: object hangs suspended when weight equals upthrust exactly — submarines adjust their ballast to achieve this. The fraction of a floating object submerged equals the ratio of its density to the fluid's density.",
      "Applications: ships and boats are shaped to maximize displaced water volume; submarines pump water into ballast tanks to sink and blow it out to rise; hydrometers measure liquid density by how deeply they float; life jackets and inflated swim rings provide upthrust; hot-air balloons rise because heated air inside is less dense than cool outside air.",
    ],
    keyFacts: [
      {
        title: "Upthrust",
        statement: "Upward force exerted by a fluid on an immersed object.",
      },
      {
        title: "Archimedes' principle",
        statement: "Upthrust = weight of fluid displaced by the object.",
      },
      {
        title: "Floating",
        statement:
          "Object floats when its weight equals the upthrust (displaced fluid weight).",
      },
      {
        title: "Density rule",
        statement:
          "Floats if object density < fluid density; sinks if greater.",
      },
    ],
    workedExample: {
      problem:
        "A block of wood of density 0.6 g/cm³ floats in water (density 1 g/cm³). What fraction of its volume is submerged?",
      steps: [
        "For a floating object, fraction submerged = density of object ÷ density of fluid = 0.6 ÷ 1 = 0.6.",
        "So 60% of the wood's volume is below water.",
      ],
      answer: "60% submerged.",
    },
    commonMistakes: [
      "Thinking upthrust acts only on the bottom surface — it is net pressure difference",
      "Confusing weight of displaced fluid with volume of displaced fluid",
      "Believing all heavy objects sink — density matters, not just mass",
      "Forgetting that a floating object displaces its own weight, not its volume",
    ],
    realLifeLink:
      "Ships float because of enclosed air; submarines dive by flooding ballast tanks; swimmers float easier in the Dead Sea's dense water; life jackets work by trapping air.",
  },
  principles: [
    {
      kind: "law",
      title: "Archimedes' principle",
      statement:
        "The upthrust on an object equals the weight of the fluid it displaces.",
    },
    {
      kind: "principle",
      title: "Conditions of floatation",
      statement:
        "Float when weight = upthrust; sink when weight > upthrust; neutral when equal and fully submerged.",
    },
    {
      kind: "formula",
      title: "Fraction submerged",
      statement: "Fraction submerged = density of object ÷ density of fluid.",
    },
  ],
  questions: [
    q1(
      "kcphys-b-upthrust-01",
      "foundation",
      "Upthrust is the:",
      mcq(
        [
          "downward force of gravity",
          "upward force exerted by a fluid on an immersed object",
          "sideways push of water",
          "weight of the object",
        ],
        1,
      ),
      "Upward force exerted by a fluid on an immersed object",
      [
        "Upthrust (buoyancy) pushes objects up in fluids.",
        "It comes from pressure increasing with depth.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-02",
      "foundation",
      "Archimedes' principle states that upthrust equals:",
      mcq(
        [
          "the volume of the object",
          "the weight of the fluid displaced",
          "the mass of the object",
          "the density of the object",
        ],
        1,
      ),
      "The weight of the fluid displaced",
      [
        "Upthrust = weight of displaced fluid.",
        "Not volume or mass of the object.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-03",
      "foundation",
      "An object floats in a liquid when its weight is:",
      mcq(
        [
          "greater than the upthrust",
          "equal to the upthrust",
          "less than the upthrust",
          "zero",
        ],
        1,
      ),
      "Equal to the upthrust",
      [
        "Floating = weight balanced by upthrust.",
        "It displaces its own weight of fluid.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-04",
      "foundation",
      "An object sinks in a fluid when its:",
      mcq(
        [
          "density is less than the fluid's",
          "weight exceeds the upthrust",
          "volume is very large",
          "shape is round",
        ],
        1,
      ),
      "Weight exceeds the upthrust",
      [
        "Sinking = weight > upthrust.",
        "Usually means density > fluid density.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-05",
      "foundation",
      "A steel needle sinks in water because:",
      mcq(
        [
          "steel is always heavy",
          "its density is greater than water's",
          "it has no air inside",
          "water pushes it down",
        ],
        1,
      ),
      "Its density is greater than water's",
      [
        "Density determines floating; solid steel > water density.",
        "A steel SHIP floats due to air spaces.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-06",
      "foundation",
      "The fraction of a floating object submerged equals:",
      mcq(
        [
          "its mass ÷ fluid mass",
          "its density ÷ fluid density",
          "its volume ÷ fluid volume",
          "its weight ÷ volume",
        ],
        1,
      ),
      "Its density ÷ fluid density",
      [
        "Fraction submerged = object density / fluid density.",
        "Ice (0.9) floats with ~90% submerged in water.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-07",
      "foundation",
      "A submarine rises to the surface by:",
      mcq(
        [
          "adding more water to ballast tanks",
          "pumping water out of ballast tanks to reduce its weight",
          "increasing its engine power",
          "tilting its propeller",
        ],
        1,
      ),
      "Pumping water out of ballast tanks to reduce its weight",
      [
        "Less water = less weight = upthrust exceeds weight = rises.",
        "Flooding tanks makes it sink.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-08",
      "standard",
      "A block of density 0.8 g/cm³ floats in water (1 g/cm³). The fraction submerged is:",
      num(0.8, "", 0.01),
      "0.8 (80%)",
      [
        "Fraction submerged = 0.8 ÷ 1.0 = 0.8 = 80%.",
        "Density ratio gives submerged fraction.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-09",
      "standard",
      "A wooden block of volume 0.05 m³ and density 600 kg/m³ floats in water (1000 kg/m³). Its weight is:",
      num(300, "N"),
      "300 N",
      [
        "Mass = density × volume = 600 × 0.05 = 30 kg; weight = 30 × 10 = 300 N.",
        "Weight = ρVg.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-10",
      "standard",
      "For the floating block in Q9, the upthrust equals:",
      num(300, "N"),
      "300 N",
      ["Floating: upthrust = weight = 300 N.", "It displaces 300 N of water."],
    ),
    q1(
      "kcphys-b-upthrust-11",
      "standard",
      "A hydrometer floats deeper in a less dense liquid. This is because:",
      mcq(
        [
          "the liquid pushes harder",
          "it must displace more volume to support its weight",
          "less dense liquids have more upthrust",
          "the hydrometer becomes heavier",
        ],
        1,
      ),
      "It must displace more volume to support its weight",
      [
        "Lower density liquid gives less upthrust per volume, so it sinks deeper.",
        "Floatation depth indicates density.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-12",
      "standard",
      "Ice floats in water with about 90% submerged because:",
      mcq(
        [
          "ice is hollow",
          "ice density (≈0.9 g/cm³) is slightly less than water",
          "water is cold",
          "ice traps air",
        ],
        1,
      ),
      "Ice density (≈0.9 g/cm³) is slightly less than water",
      ["Fraction submerged ≈ 0.9/1.0 = 90%.", "This is why icebergs float."],
    ),
    bq({
      key: "kcphys-b-upthrust-13",
      difficulty: "standard",
      prompt:
        "A stone of density 2500 kg/m³ is fully immersed in water (1000 kg/m³). (a) State whether it will float or sink. (b) Calculate the upthrust on a 0.002 m³ stone and compare it with the stone's weight (g = 10 N/kg). (c) Conclude the net force direction.",
      answer: num(20, "N"),
      finalAnswer:
        "Stone sinks; upthrust = 20 N, weight = 50 N, net downward force = 30 N",
      steps: [
        [
          "Density 2500 > 1000, so the stone sinks.",
          "Compare densities to predict floatation.",
          "M1",
        ],
        [
          "Upthrust = weight of displaced water = 1000 × 0.002 × 10 = 20 N; weight = 2500 × 0.002 × 10 = 50 N.",
          "Apply Archimedes and W = ρVg.",
          "M1",
        ],
        [
          "Weight (50 N) > upthrust (20 N), so net force is downward — it sinks.",
          "Compare forces to conclude.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-upthrust-14",
      "foundation",
      "A hot-air balloon rises because:",
      mcq(
        [
          "hot air is denser than cold air",
          "heated air inside is less dense than the surrounding cool air",
          "the burner pushes it up mechanically",
          "helium is magnetic",
        ],
        1,
      ),
      "Heated air inside is less dense than the surrounding cool air",
      [
        "Less dense inside → buoyancy exceeds total weight → rises.",
        "Same principle as a ship's air-filled hull.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-15",
      "standard",
      "An object has neutral buoyancy when:",
      mcq(
        [
          "it floats on the surface",
          "it sinks to the bottom",
          "its weight equals the upthrust and it hangs suspended",
          "it oscillates up and down",
        ],
        2,
      ),
      "Its weight equals the upthrust and it hangs suspended",
      [
        "Neutral buoyancy: fully submerged, weight = upthrust.",
        "Submarines use this to hover.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-16",
      "standard",
      "Why does a ship made of steel float on water?",
      mcq(
        [
          "steel is less dense than water",
          "the hull encloses air spaces making its average density less than water",
          "seawater is magnetic",
          "the engines push it up",
        ],
        1,
      ),
      "The hull encloses air spaces making its average density less than water",
      [
        "Average density (steel + air) < water density → floats.",
        "Solid steel alone would sink.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-17",
      "standard",
      "A floating object displaces a weight of fluid equal to:",
      mcq(["its volume", "its own weight", "its mass", "its density"], 1),
      "Its own weight",
      [
        "Floating: upthrust = weight of displaced fluid = object's weight.",
        "This is Archimedes applied to floatation.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-18",
      "advanced",
      "A 50 N object floats with 40% of its volume above water. The upthrust on it is:",
      num(50, "N"),
      "50 N",
      [
        "Floating → upthrust = weight = 50 N regardless of submerged fraction.",
        "The 40% above water is irrelevant to force balance.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-19",
      "advanced",
      "A life jacket helps a person float because it:",
      text([
        "traps air increasing volume and reducing average density, providing upthrust",
        "adds buoyancy by increasing displaced water volume",
      ]),
      "It traps air, increasing volume and providing upthrust",
      [
        "The air in the jacket increases displaced water volume → more upthrust.",
        "Same principle as a life ring.",
      ],
    ),
    bq({
      key: "kcphys-b-upthrust-20",
      difficulty: "advanced",
      prompt:
        "A wooden raft of density 500 kg/m³ floats in seawater of density 1025 kg/m³. (a) Calculate the fraction of the raft submerged. (b) Explain why the raft floats higher in seawater than in fresh water (density 1000 kg/m³).",
      answer: num(0.49, "", 0.01),
      finalAnswer:
        "Fraction submerged in seawater ≈ 0.49 (49%); seawater is denser so less volume needed for same upthrust",
      steps: [
        [
          "Fraction submerged = 500 ÷ 1025 ≈ 0.49 = 49%.",
          "Density ratio gives submerged fraction.",
          "M1",
        ],
        [
          "In fresh water: 500 ÷ 1000 = 0.50 = 50% — more submerged.",
          "Compare with fresh water.",
          "M1",
        ],
        [
          "Denser seawater provides more upthrust per volume, so less of the raft needs to be underwater.",
          "Explain density–floatation relationship.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-b-upthrust-21",
      "advanced",
      "A cork of density 240 kg/m³ floats in water. What percentage of its volume is above the water?",
      num(76, "%", 1),
      "76%",
      [
        "Submerged fraction = 240 ÷ 1000 = 0.24 = 24%; above water = 100 − 24 = 76%.",
        "Fraction above = 1 − density ratio.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-22",
      "advanced",
      "A solid object weighs 80 N in air and 50 N when fully immersed in water. The upthrust on it is:",
      num(30, "N"),
      "30 N",
      [
        "Upthrust = loss of weight = 80 − 50 = 30 N.",
        "Apparent weight loss equals upthrust (Archimedes).",
      ],
    ),
    q1(
      "kcphys-b-upthrust-23",
      "foundation",
      "What is upthrust?",
      text([
        "the upward force exerted on a body immersed in a fluid",
        "upward force from the fluid on an immersed body",
      ]),
      "Upthrust is the upward force a fluid exerts on any body immersed in it.",
      ["Upward fluid force = upthrust."],
    ),
    q1(
      "kcphys-b-upthrust-24",
      "standard",
      "A body floats when:",
      mcq(
        [
          "its weight equals the upthrust",
          "its density is greater than the fluid's",
          "it is fully submerged",
          "the fluid is very dense",
        ],
        0,
      ),
      "A body floats when its weight equals the upthrust — i.e. it displaces its own weight of fluid.",
      ["Float condition: weight = upthrust."],
    ),
    q1(
      "kcphys-b-upthrust-25",
      "standard",
      "Why does a ship made of steel float on water?",
      text([
        "its shape traps air making the average density less than water's",
        "the hollow hull lowers its average density below water",
      ]),
      "The hollow hull encloses air, so the ship's average density is less than water's — it displaces a weight of water equal to its own weight.",
      ["Air-filled hull → low average density."],
    ),
    q1(
      "kcphys-b-upthrust-26",
      "advanced",
      "A body weighs 60 N in air and 40 N when fully immersed in a liquid. Calculate the upthrust.",
      num(20, "N"),
      "20 N",
      ["Upthrust = 60 − 40 = 20 N.", "Loss of weight equals upthrust."],
    ),
    q1(
      "kcphys-b-upthrust-27",
      "foundation",
      "Archimedes' principle states that the upthrust on a body equals:",
      text([
        "the weight of the fluid displaced by the body",
        "weight of displaced fluid",
      ]),
      "Upthrust equals the weight of the fluid displaced by the immersed body.",
      ["Archimedes: upthrust = weight of displaced fluid."],
    ),
    q1(
      "kcphys-b-upthrust-28",
      "standard",
      "A cork floats with 25% of its volume submerged. Its density is:",
      num(250, "kg/m³"),
      "250 kg/m³",
      [
        "Submerged fraction 0.25 × density of water 1000 = 250 kg/m³.",
        "Floating density = submerged fraction × fluid density.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-29",
      "standard",
      "Why does a helium balloon rise in air?",
      text([
        "the upthrust from displaced air exceeds the balloon's weight",
        "displaced air weighs more than the balloon",
      ]),
      "The balloon displaces air whose weight exceeds the balloon plus helium weight, so the net upthrust lifts it.",
      ["Net upward force lifts the balloon."],
    ),
    q1(
      "kcphys-b-upthrust-30",
      "foundation",
      "A submarine dives by:",
      mcq(
        [
          "filling its tanks with water to increase its weight",
          "pumping out all the air",
          "reducing its volume",
          "increasing its temperature",
        ],
        0,
      ),
      "Taking in water increases the submarine's weight beyond the upthrust, so it sinks; blowing tanks surfaces it.",
      ["Ballast tanks control sinking/surfacing."],
    ),
    q1(
      "kcphys-b-upthrust-31",
      "advanced",
      "A metal block of density 2700 kg/m³ is placed in a liquid of density 900 kg/m³. What happens?",
      text(["it sinks", "sinks completely"]),
      "It sinks — the block's density (2700) exceeds the liquid's (900), so the upthrust can never support its weight.",
      [
        "Object density 2700 > liquid 900, so it cannot float; it sinks completely.",
        "Check densities first.",
      ],
    ),
    q1(
      "kcphys-b-upthrust-32",
      "standard",
      "The weight of fluid displaced by a floating body is equal to:",
      text(["the body's weight", "its own weight"]),
      "For a floating body, the weight of displaced fluid equals the body's weight.",
      ["Float: displaced weight = body weight."],
    ),
  ],
});

export const kcsePhysF1ExpandB: StrandSeed[] = [
  {
    slug: "light-waves",
    title: "Light and Waves",
    subStrands: [
      {
        slug: "reflection-refraction-lenses",
        title: "Reflection, refraction and lenses",
        description:
          "Laws of reflection, plane mirrors, refraction and lens image formation.",
        concepts: [lightReflection, refractionLenses],
      },
      {
        slug: "sound-properties",
        title: "Sound properties",
        description:
          "Pitch, loudness, ultrasound, infrasound and echo applications.",
        concepts: [soundProperties],
      },
    ],
  },
  {
    slug: "electricity-magnetism",
    title: "Electricity and Magnetism",
    subStrands: [
      {
        slug: "current-cells-circuits",
        title: "Current, cells and circuits",
        description:
          "Electric current, cells, circuit components and series/parallel circuits.",
        concepts: [electricityBasics],
      },
      {
        slug: "magnetism-electromagnetism",
        title: "Magnetism and electromagnetism",
        description:
          "Magnetic poles, fields, Earth's magnetism and electromagnets.",
        concepts: [magnetism],
      },
    ],
  },
  {
    slug: "fluids-and-floatation",
    title: "Fluids and Floatation",
    subStrands: [
      {
        slug: "upthrust-floatation",
        title: "Upthrust and floatation",
        description:
          "Archimedes' principle, floating conditions and applications.",
        concepts: [upthrustFloatation],
      },
    ],
  },
];
