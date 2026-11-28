import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCsF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Computer Studies — old 8-4-4 syllabus.
 * Covers: introduction to computers, computer hardware and
 * software, data representation and computer ethics. */

/* ------------------------------------------------------------------ */
/* Introduction to computers                                           */
/* ------------------------------------------------------------------ */

const introComputers = makeConcept({
  slug: "introduction-to-computers",
  title: "Introduction to computers",
  summary:
    "Define computers, describe their evolution and uses, and identify the components of a computer system.",
  lesson: {
    objectives: [
      "Define a computer and describe its uses",
      "Describe the evolution of computers",
      "Identify the components of a computer system",
    ],
    explanation: [
      "A computer is an electronic device that accepts data (input), processes it according to instructions (programs), and produces information (output). Computers are used for word processing, calculations, record keeping, communication, entertainment, education and business operations.",
      "Computers evolved through generations: first generation (1940s–50s) used vacuum tubes; second (1950s–60s) transistors; third (1960s–70s) integrated circuits; fourth (1970s–present) microprocessors; fifth (emerging) artificial intelligence and quantum computing. Each generation brought smaller size, greater speed and lower cost.",
      "A computer system has hardware (physical parts) and software (programs). Hardware includes input devices (keyboard, mouse, scanner), processing unit (CPU), storage (RAM, hard disk), output devices (monitor, printer) and communication devices (modem, network card). Software includes system software (operating system) and application software (word processors, spreadsheets).",
    ],
    keyFacts: [
      {
        title: "Computer",
        statement: "Electronic device that processes data into information.",
      },
      {
        title: "Hardware vs software",
        statement:
          "Hardware is physical parts; software is programs and instructions.",
      },
      {
        title: "Generations",
        statement:
          "Vacuum tubes → transistors → integrated circuits → microprocessors → AI.",
      },
    ],
    workedExample: {
      problem:
        "Classify each item as hardware or software: keyboard, Microsoft Word, monitor, Windows.",
      steps: [
        "Keyboard and monitor are physical parts — hardware.",
        "Microsoft Word and Windows are programs — software.",
        "Hardware can be touched; software is instructions.",
      ],
      answer: "Hardware: keyboard, monitor. Software: Microsoft Word, Windows.",
    },
    commonMistakes: [
      "Confusing hardware and software — hardware is physical, software is programs",
      "Thinking computers only do calculations — they do far more",
      "Believing all computers are the same — they range from calculators to supercomputers",
    ],
    realLifeLink:
      "Kenya's mobile money services like M-Pesa run on computer systems — billions of transactions processed daily.",
  },
  principles: [
    {
      kind: "definition",
      title: "Computer",
      statement: "An electronic device that processes data into information.",
    },
    {
      kind: "definition",
      title: "Computer system",
      statement: "Hardware (physical parts) plus software (programs).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-comp-intro-1",
      difficulty: "foundation",
      prompt: "A computer is best described as:",
      answer: {
        type: "mcq",
        options: [
          "A calculator only",
          "An electronic device that processes data into information",
          "A typewriter",
          "A telephone",
        ],
        correctIndex: 1,
      },
      finalAnswer: "An electronic device that processes data into information",
      steps: [
        s(
          "Computers accept data, process it and produce information — more than just calculation.",
          "Match the definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-intro-2",
      difficulty: "foundation",
      prompt: "Which is software?",
      answer: {
        type: "mcq",
        options: ["Keyboard", "Monitor", "Windows", "Printer"],
        correctIndex: 2,
      },
      finalAnswer: "Windows",
      steps: [
        s(
          "Windows is an operating system — software; the others are physical parts.",
          "Distinguish software from hardware.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-intro-3",
      difficulty: "standard",
      prompt: "State two uses of computers in business.",
      answer: {
        type: "text",
        accepted: [
          "Record keeping and accounting",
          "Communication (email, internet)",
          "Word processing and reports",
          "Inventory and stock management",
        ],
      },
      finalAnswer:
        "Any two: record keeping; communication; word processing; inventory management.",
      steps: [
        s(
          "Computers keep records, accounts and process business documents.",
          "Administrative uses.",
          "A1",
        ),
        s(
          "They enable communication and manage inventory and stock.",
          "Operational uses.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-intro-4",
      difficulty: "standard",
      prompt: "Describe the difference between hardware and software.",
      answer: {
        type: "text",
        accepted: [
          "Hardware is physical parts you can touch",
          "Software is programs and instructions",
          "Hardware includes keyboard, monitor, CPU",
          "Software includes operating systems and applications",
        ],
      },
      finalAnswer:
        "Hardware is physical components; software is programs and instructions that run on hardware.",
      steps: [
        s(
          "Hardware is tangible — keyboard, monitor, CPU, storage.",
          "Physical definition.",
          "A1",
        ),
        s(
          "Software is intangible — operating systems and applications.",
          "Program definition.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Computer hardware                                                   */
/* ------------------------------------------------------------------ */

const hardware = makeConcept({
  slug: "computer-hardware",
  title: "Computer hardware",
  summary:
    "Identify and describe the main hardware components — input, processing, storage and output devices.",
  lesson: {
    objectives: [
      "Identify input, output, storage and processing devices",
      "Describe the function of each component",
      "Distinguish primary and secondary storage",
    ],
    explanation: [
      "Input devices send data to the computer: keyboard (text), mouse (pointing), scanner (images), microphone (sound), webcam and touch screen. Output devices present information: monitor (visual), printer (paper), speakers (audio), projector.",
      "The CPU (Central Processing Unit) is the brain — it executes instructions. RAM (Random Access Memory) is temporary working memory — data is lost when power is off. Storage devices hold data permanently: hard disk drives (HDD), solid state drives (SSD), USB flash drives, CDs/DVDs.",
      "Primary storage (RAM) is fast but temporary; secondary storage (hard disk, SSD, USB) is slower but permanent. The motherboard connects all components; the power supply provides electricity; the graphics card processes images; the network card enables internet connection.",
    ],
    keyFacts: [
      {
        title: "CPU",
        statement:
          "Central Processing Unit — executes instructions, the computer's brain.",
      },
      {
        title: "RAM",
        statement: "Temporary working memory — lost when power is off.",
      },
      {
        title: "Storage",
        statement: "Permanent storage — hard disk, SSD, USB flash drive.",
      },
    ],
    workedExample: {
      problem: "Why does a computer need both RAM and a hard disk?",
      steps: [
        "RAM provides fast temporary working space for active programs.",
        "Hard disk provides permanent storage for files and programs.",
        "Both are needed — RAM for speed, disk for permanence.",
      ],
      answer:
        "RAM is fast temporary memory for active work; hard disk is permanent storage for files.",
    },
    commonMistakes: [
      "Confusing RAM with storage — RAM is temporary, storage is permanent",
      "Thinking bigger RAM means more storage — RAM is working memory only",
      "Believing all storage is equal — SSDs are faster than HDDs",
    ],
    realLifeLink:
      "Kenyan cybercafés rely on computers with enough RAM to run multiple applications simultaneously.",
  },
  principles: [
    {
      kind: "definition",
      title: "Input device",
      statement:
        "Hardware that sends data to the computer — keyboard, mouse, scanner.",
    },
    {
      kind: "definition",
      title: "Storage device",
      statement: "Hardware that holds data permanently — hard disk, SSD, USB.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-comp-hw-1",
      difficulty: "foundation",
      prompt: "Which device is an input device?",
      answer: {
        type: "mcq",
        options: ["Monitor", "Printer", "Keyboard", "Speakers"],
        correctIndex: 2,
      },
      finalAnswer: "Keyboard",
      steps: [
        s(
          "The keyboard sends data to the computer — an input device; the others are output.",
          "Match device to direction of data flow.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-hw-2",
      difficulty: "foundation",
      prompt: "RAM is best described as:",
      answer: {
        type: "mcq",
        options: [
          "Permanent storage",
          "Temporary working memory",
          "A type of printer",
          "The computer's processor",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Temporary working memory",
      steps: [
        s(
          "RAM is fast temporary memory — data is lost when power is off.",
          "Distinguish RAM from storage.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-hw-3",
      difficulty: "standard",
      prompt: "State two differences between RAM and a hard disk.",
      answer: {
        type: "text",
        accepted: [
          "RAM is temporary; hard disk is permanent",
          "RAM is faster; hard disk is slower",
          "RAM loses data when power off; disk retains it",
          "RAM is working memory; disk is storage",
        ],
      },
      finalAnswer:
        "RAM is fast temporary memory lost on shutdown; hard disk is slower permanent storage.",
      steps: [
        s(
          "RAM is volatile — data is lost when power is off.",
          "Volatility difference.",
          "A1",
        ),
        s(
          "Hard disk retains data permanently even when powered off.",
          "Permanence difference.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-hw-4",
      difficulty: "standard",
      prompt: "Describe the function of the CPU.",
      answer: {
        type: "text",
        accepted: [
          "Executes instructions",
          "Processes data",
          "Controls all operations",
          "The computer's brain",
        ],
      },
      finalAnswer:
        "The CPU executes instructions and processes data — the computer's processing brain.",
      steps: [
        s(
          "The CPU fetches, decodes and executes instructions.",
          "Processing function.",
          "A1",
        ),
        s(
          "It controls all operations of the computer system.",
          "Control function.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Computer software                                                   */
/* ------------------------------------------------------------------ */

const software = makeConcept({
  slug: "computer-software",
  title: "Computer software",
  summary:
    "Distinguish system software and application software and describe common software types.",
  lesson: {
    objectives: [
      "Distinguish system and application software",
      "Describe common types of application software",
      "Explain the role of operating systems",
    ],
    explanation: [
      "System software manages the computer's hardware and provides a platform for applications. The operating system (OS) — Windows, Linux, macOS, Android — manages memory, processes, files and devices. Utilities (antivirus, disk cleanup) support system functions. Device drivers allow hardware to communicate with the OS.",
      "Application software performs specific tasks for users: word processors (Microsoft Word — documents), spreadsheets (Excel — calculations and data analysis), database management (Access — organising data), presentation software (PowerPoint — slides), graphic design (Photoshop), web browsers (Chrome, Firefox — internet access) and communication software (email, video calls).",
      "Software is distributed as proprietary (paid, licensed — Microsoft Office) or open source (free to use and modify — Linux, LibreOffice). Choosing software depends on the task, cost, compatibility and user needs.",
    ],
    keyFacts: [
      {
        title: "Operating system",
        statement:
          "System software managing hardware — Windows, Linux, macOS, Android.",
      },
      {
        title: "Word processor",
        statement:
          "Software for creating and editing documents — Microsoft Word, LibreOffice Writer.",
      },
      {
        title: "Open source",
        statement:
          "Software free to use, modify and distribute — Linux, LibreOffice.",
      },
    ],
    workedExample: {
      problem:
        "A business needs to keep customer records with names, addresses and purchase history. Which software is most suitable?",
      steps: [
        "Customer records need organised data storage and retrieval.",
        "A database management system is designed for this.",
        "Microsoft Access or similar database software is appropriate.",
      ],
      answer:
        "A database management system (e.g., Microsoft Access) — designed for organising and retrieving records.",
    },
    commonMistakes: [
      "Confusing system and application software — OS manages hardware, apps do user tasks",
      "Thinking all software is free — proprietary software requires licenses",
      "Believing one software does everything — different tasks need different software",
    ],
    realLifeLink:
      "Kenyan schools use a mix of proprietary (Microsoft Office) and open source (LibreOffice) software to manage tight budgets.",
  },
  principles: [
    {
      kind: "definition",
      title: "System software",
      statement:
        "Software managing hardware — operating systems and utilities.",
    },
    {
      kind: "definition",
      title: "Application software",
      statement:
        "Software performing specific user tasks — word processing, spreadsheets.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-comp-sw-1",
      difficulty: "foundation",
      prompt: "The operating system is an example of:",
      answer: {
        type: "mcq",
        options: [
          "Application software",
          "System software",
          "Hardware",
          "Firmware",
        ],
        correctIndex: 1,
      },
      finalAnswer: "System software",
      steps: [
        s(
          "The OS manages hardware and provides a platform — system software.",
          "Classify the software type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-sw-2",
      difficulty: "foundation",
      prompt: "Which software is used for creating and editing documents?",
      answer: {
        type: "mcq",
        options: ["Excel", "Word", "PowerPoint", "Access"],
        correctIndex: 1,
      },
      finalAnswer: "Word",
      steps: [
        s(
          "Word processors like Microsoft Word create and edit documents; Excel does spreadsheets.",
          "Match software to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-sw-3",
      difficulty: "standard",
      prompt: "State two functions of an operating system.",
      answer: {
        type: "text",
        accepted: [
          "Manage hardware resources (memory, processor)",
          "Provide interface for users",
          "Manage files and storage",
          "Run application programs",
        ],
      },
      finalAnswer:
        "Any two: manage hardware; provide user interface; manage files; run applications.",
      steps: [
        s(
          "The OS allocates memory and processor time to programs.",
          "Resource management.",
          "A1",
        ),
        s(
          "It provides the user interface and manages files and applications.",
          "Interface and file management.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-sw-4",
      difficulty: "standard",
      prompt: "Distinguish proprietary software from open source software.",
      answer: {
        type: "text",
        accepted: [
          "Proprietary is paid/licensed; open source is free",
          "Proprietary source code is secret; open source is public",
          "Proprietary cannot be modified; open source can",
          "Examples: Microsoft Office vs LibreOffice",
        ],
      },
      finalAnswer:
        "Proprietary software is paid and closed-source; open source is free and open for modification.",
      steps: [
        s(
          "Proprietary software requires licenses and payment — e.g., Microsoft Office.",
          "Proprietary characteristics.",
          "A1",
        ),
        s(
          "Open source is free to use and modify — e.g., Linux, LibreOffice.",
          "Open source characteristics.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Data representation                                                 */
/* ------------------------------------------------------------------ */

const dataRepresentation = makeConcept({
  slug: "data-representation",
  title: "Data representation",
  summary:
    "Explain how computers represent data using binary, number systems and data units.",
  lesson: {
    objectives: [
      "Explain binary and the number systems",
      "Convert between binary, denary and hexadecimal",
      "Describe data units (bit, byte, kilobyte, etc.)",
    ],
    explanation: [
      "Computers use binary — base-2 with only 0 and 1 — because electronic circuits have two states (on/off). Each binary digit is a bit. Eight bits = one byte. Binary numbers represent everything: text (ASCII/Unicode), images (pixels), sound and video.",
      "Number systems: denary (base-10 — 0-9) is human counting; binary (base-2) is computer; hexadecimal (base-16 — 0-9, A-F) is compact for representing binary — each hex digit = 4 bits. Octal (base-8) is rarely used.",
      "Data units: bit (0 or 1), byte (8 bits), kilobyte (1024 bytes), megabyte (1024 KB), gigabyte (1024 MB), terabyte (1024 GB). A text character typically needs 1 byte (ASCII) or more (Unicode). File sizes are measured in these units.",
    ],
    keyFacts: [
      {
        title: "Binary",
        statement:
          "Base-2 number system using only 0 and 1 — computers' native language.",
      },
      {
        title: "Byte",
        statement: "8 bits — the basic unit of data storage.",
      },
      {
        title: "Hexadecimal",
        statement: "Base-16 system — compact representation of binary.",
      },
    ],
    workedExample: {
      problem: "Convert binary 1010 to denary.",
      steps: [
        "Binary 1010 = 1×8 + 0×4 + 1×2 + 0×1.",
        "= 8 + 0 + 2 + 0 = 10.",
        "Binary 1010 = denary 10.",
      ],
      answer: "Binary 1010 = denary 10",
    },
    commonMistakes: [
      "Confusing bits and bytes — 8 bits = 1 byte",
      "Thinking decimal and binary are the same — different bases",
      "Believing kilobyte = 1000 bytes — it is 1024 bytes",
    ],
    realLifeLink:
      "Your phone's storage is measured in gigabytes — 64GB can hold thousands of photos and apps.",
  },
  principles: [
    {
      kind: "definition",
      title: "Binary",
      statement: "Base-2 number system using only 0 and 1.",
    },
    {
      kind: "convention",
      title: "Data units",
      statement:
        "Bit → byte (8 bits) → KB (1024) → MB (1024 KB) → GB (1024 MB) → TB.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-comp-data-1",
      difficulty: "foundation",
      prompt: "Computers use binary because:",
      answer: {
        type: "mcq",
        options: [
          "It is simpler for humans",
          "Electronic circuits have two states (on/off)",
          "It is faster to write",
          "It uses less paper",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Electronic circuits have two states (on/off)",
      steps: [
        s(
          "Binary's two states (0 and 1) match electronic on/off — perfect for circuits.",
          "Match representation to hardware.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-data-2",
      difficulty: "foundation",
      prompt: "One byte consists of:",
      answer: {
        type: "mcq",
        options: ["4 bits", "8 bits", "16 bits", "32 bits"],
        correctIndex: 1,
      },
      finalAnswer: "8 bits",
      steps: [
        s(
          "A byte is 8 bits — the standard unit of data storage.",
          "Recall the bit-byte relationship.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-data-3",
      difficulty: "standard",
      prompt: "Convert binary 1101 to denary.",
      answer: {
        type: "numeric",
        value: 13,
      },
      finalAnswer: "13",
      steps: [
        s("Binary 1101 = 1×8 + 1×4 + 0×2 + 1×1.", "Apply place values.", "M1"),
        s("= 8 + 4 + 0 + 1 = 13.", "Sum the values.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-comp-data-4",
      difficulty: "standard",
      prompt: "State the correct order of data units from smallest to largest.",
      answer: {
        type: "text",
        accepted: [
          "Bit, byte, kilobyte, megabyte, gigabyte, terabyte",
          "Bit → byte → KB → MB → GB → TB",
        ],
      },
      finalAnswer: "Bit → byte → kilobyte → megabyte → gigabyte → terabyte.",
      steps: [
        s(
          "Data units increase: bit (1) → byte (8 bits) → KB (1024 bytes) → MB → GB → TB.",
          "Order the units by size.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Computer ethics                                                     */
/* ------------------------------------------------------------------ */

const computerEthics = makeConcept({
  slug: "computer-ethics",
  title: "Computer ethics",
  summary:
    "Describe ethical issues in computing — privacy, copyright, cybercrime and responsible use.",
  lesson: {
    objectives: [
      "Identify ethical issues in computer use",
      "Explain copyright and intellectual property in computing",
      "Describe responsible and ethical computer use",
    ],
    explanation: [
      "Computer ethics deals with right and wrong in computing. Privacy is a major issue — personal data should not be collected, stored or shared without consent. Cybercrime includes hacking, identity theft, fraud and spreading malware — illegal activities using computers.",
      "Copyright protects original works — software, music, books, images. Using pirated software is illegal; copying without permission violates copyright. Open source software provides legal free alternatives. Intellectual property rights protect creators' work.",
      "Responsible computer use includes: respecting others' privacy and data, using software legally, not spreading false information, protecting systems with passwords and antivirus, and reporting cybercrime. Good digital citizenship requires ethical behaviour online — just as in real life.",
    ],
    keyFacts: [
      {
        title: "Privacy",
        statement:
          "Personal data should not be collected or shared without consent.",
      },
      {
        title: "Copyright",
        statement:
          "Legal protection for original works — software, music, books.",
      },
      {
        title: "Cybercrime",
        statement:
          "Illegal activities using computers — hacking, fraud, malware.",
      },
    ],
    workedExample: {
      problem:
        "A student downloads a paid software without paying. What ethical and legal issues arise?",
      steps: [
        "Downloading without payment violates copyright law.",
        "It is piracy — illegal and unethical.",
        "Alternatives: buy a license or use free/open source software.",
      ],
      answer:
        "Software piracy violates copyright — illegal and unethical; use licensed or open source software instead.",
    },
    commonMistakes: [
      "Thinking online actions have no consequences — they do",
      "Confusing sharing with stealing — copying paid software is piracy",
      "Believing privacy doesn't matter online — it is a fundamental right",
    ],
    realLifeLink:
      "Kenya's Computer Misuse and Cybercrimes Act (2018) criminalises hacking, identity theft and online fraud.",
  },
  principles: [
    {
      kind: "definition",
      title: "Copyright",
      statement:
        "Legal protection for original creative works — software, music, books.",
    },
    {
      kind: "principle",
      title: "Digital citizenship",
      statement:
        "Ethical and responsible behaviour when using computers and the internet.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-comp-ethics-1",
      difficulty: "foundation",
      prompt: "Using paid software without paying is:",
      answer: {
        type: "mcq",
        options: [
          "Legal",
          "Copyright infringement/piracy",
          "Open source",
          "Freeware",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Copyright infringement/piracy",
      steps: [
        s(
          "Using paid software without a license violates copyright — it is piracy.",
          "Classify the act.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-ethics-2",
      difficulty: "foundation",
      prompt: "Cybercrime includes:",
      answer: {
        type: "mcq",
        options: [
          "Sending emails",
          "Hacking, fraud and identity theft",
          "Browsing websites",
          "Using social media",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Hacking, fraud and identity theft",
      steps: [
        s(
          "Cybercrime is illegal activity using computers — hacking, fraud, malware.",
          "Identify cybercrime examples.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-ethics-3",
      difficulty: "standard",
      prompt: "State two ethical responsibilities of computer users.",
      answer: {
        type: "text",
        accepted: [
          "Respect others' privacy",
          "Use software legally",
          "Not spread false information",
          "Protect systems with passwords",
        ],
      },
      finalAnswer:
        "Any two: respect privacy; use software legally; not spread false info; protect systems.",
      steps: [
        s(
          "Users must respect privacy and not share others' data without consent.",
          "Privacy responsibility.",
          "A1",
        ),
        s(
          "Users should use software legally and avoid spreading false information.",
          "Legal and honesty responsibilities.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-comp-ethics-4",
      difficulty: "standard",
      prompt: "Explain why copyright protection matters for software creators.",
      answer: {
        type: "text",
        accepted: [
          "Protects creators' intellectual property",
          "Ensures creators are paid for their work",
          "Encourages innovation and development",
          "Prevents unauthorized copying",
        ],
      },
      finalAnswer:
        "Copyright protects creators' work and ensures they are paid — encouraging continued innovation.",
      steps: [
        s(
          "Without copyright, creators cannot earn from their software.",
          "Economic protection.",
          "A1",
        ),
        s(
          "Copyright encourages investment in new software development.",
          "Innovation incentive.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCompF1: GradeSeed = {
  subject: "kcse-computer-studies",
  grade: 1,
  strands: [
    {
      slug: "introduction-to-computing",
      title: "Introduction to Computing",
      subStrands: [
        {
          slug: "introduction-to-computers",
          title: "Introduction to computers",
          description:
            "Definition, uses, evolution and components of computers.",
          concepts: [introComputers],
        },
      ],
    },
    {
      slug: "computer-systems",
      title: "Computer Systems",
      subStrands: [
        {
          slug: "computer-hardware",
          title: "Computer hardware",
          description: "Input, output, processing and storage devices.",
          concepts: [hardware],
        },
        {
          slug: "computer-software",
          title: "Computer software",
          description:
            "System software, application software and operating systems.",
          concepts: [software],
        },
      ],
    },
    {
      slug: "data-and-ethics",
      title: "Data and Ethics",
      subStrands: [
        {
          slug: "data-representation",
          title: "Data representation",
          description: "Binary, number systems and data units.",
          concepts: [dataRepresentation],
        },
        {
          slug: "computer-ethics",
          title: "Computer ethics",
          description: "Privacy, copyright, cybercrime and responsible use.",
          concepts: [computerEthics],
        },
      ],
    },
    ...kcseCsF1Extra,
  ],
};
