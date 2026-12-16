// Official January 2027 E-7 (ABHC) Exam Bibliography & Topic Blueprint
// Source: January 2027 E-7 Exam Bibliographies (Bibs) — Rating: ABH

window.ABHC_TOPICS = [
  {
    id: "flight-ops",
    name: "Flight Operations",
    shortName: "Flight Ops",
    examQuestions: 31, // ~17.7% of 175
    description: "CV/CVN, LHA/LHD, and LPD/ESB flight deck NATOPS, VLA certification, and aircraft visual signals.",
    focusTips: "Prioritize launch/recovery envelopes, winds-over-deck coordination, night/VLA requirements, and Air Boss/Handler communication."
  },
  {
    id: "aircraft-handling",
    name: "Aircraft Handling",
    shortName: "Aircraft Handling",
    examQuestions: 30, // ~17.1% of 175
    description: "CVN flight/hangar deck ops, tie-down/securing procedures, SE handling, and A/S32A-49 tow tractor.",
    focusTips: "Know tie-down point counts/conditions, elevator ops, tow bar safety, and supervisory spot-checks for hangar deck moves."
  },
  {
    id: "firefighting-afloat",
    name: "Firefighting Procedures (Afloat)",
    shortName: "Firefighting (Afloat)",
    examQuestions: 31, // ~17.7% of 175
    description: "Afloat aircraft firefighting, AFFF/PKP/Halon/CO2 agents, NSTM 555 (Rev 17) surface ship firefighting, and NSTM 634 deck coverings.",
    focusTips: "Focus on agents, classes of fire, boundary cooling, fixed AFFF/deluge readiness, and NSTM 555 Rev 17 Section 1 fundamentals."
  },
  {
    id: "aircraft-rescue",
    name: "Aircraft Rescue Procedures",
    shortName: "Aircraft Rescue",
    examQuestions: 20, // ~11.4% of 175
    description: "Crash/rescue crew duties, emergency entry, canopies, ejection seats, and hot-brake/ordnance response.",
    focusTips: "Focus on approach angles, safing hazards before entry, PPE/SCBA readiness, and rescue-team staging."
  },
  {
    id: "aircraft-salvage",
    name: "Aircraft Salvage Procedures",
    shortName: "Aircraft Salvage",
    examQuestions: 20, // ~11.4% of 175
    description: "Afloat (00-80R-19) and ashore (00-80R-20) crash/salvage operations, rigging, cranes, and clearing the deck/runway.",
    focusTips: "Distinguish afloat vs. ashore authorities, lifting/slinging safety limits, and post-mishap preservation."
  },
  {
    id: "shore-air-terminal",
    name: "Shore-Based Ops & Air Terminal Proc",
    shortName: "Shore & Air Terminal",
    examQuestions: 22, // ~12.6% of 175
    description: "Airfield marking/lighting (51-50AAA-2), E28 emergency runway arresting gear (51-5-31), and Navy Air Terminal procedures (4660.3B).",
    focusTips: "Acquire NAVAIR 51-5-31 and OPNAVINST 4660.3B to close study gaps on arresting gear checks and cargo/passenger manifests."
  },
  {
    id: "mmm-safety",
    name: "Maintenance, Material & Management (3-M)",
    shortName: "3-M & Safety",
    examQuestions: 21, // ~12.0% of 175
    description: "Ship's 3-M Manual (NAVSEAINST 4790.8D), Navy SOH ashore (OPNAV M-5100.23) & afloat (OPNAVINST 5100.19F).",
    focusTips: "Think like a Chief: spot-check expectations, PMS accountability, tag-out/safety compliance, and hazard abatement."
  }
];

window.ABHC_BIB = [
  {
    id: "00-80r-14",
    pub: "NAVAIR 00-80R-14 (2025)",
    title: "NATOPS U.S. Navy Aircraft Firefighting and Rescue Manual",
    scope: "Entire Manual",
    topics: ["firefighting-afloat", "aircraft-rescue"],
    status: "current",
    localNote: "00-80R-14 05APR25.pdf verified in archive."
  },
  {
    id: "00-80r-14-1",
    pub: "NAVAIR 00-80R-14-1 (2021)",
    title: "NATOPS U.S. Navy Aircraft Emergency Rescue Information Manual",
    scope: "Entire Manual",
    topics: ["aircraft-rescue"],
    status: "current",
    localNote: "00-80R-14-1 04MAR21.pdf verified in archive."
  },
  {
    id: "00-80r-19",
    pub: "NAVAIR 00-80R-19 (2024)",
    title: "NATOPS U.S. Navy Aircraft Crash & Salvage Operations Manual (Afloat)",
    scope: "Entire Manual",
    topics: ["aircraft-salvage"],
    status: "current",
    localNote: "Archive holds newer 00-80R-19 15NOV26.pdf (2024 copy in Archive/)."
  },
  {
    id: "00-80r-20",
    pub: "NAVAIR 00-80R-20 (2016)",
    title: "NATOPS U.S. Navy Aircraft Salvage Operations Manual (Ashore)",
    scope: "Entire Manual",
    topics: ["aircraft-salvage", "shore-air-terminal"],
    status: "current",
    localNote: "00-80R-20 15JUN16.pdf verified in archive."
  },
  {
    id: "00-80t-105",
    pub: "NAVAIR 00-80T-105 (2025)",
    title: "CV NATOPS Manual",
    scope: "Chapters 3, 5, 7, 8",
    topics: ["flight-ops"],
    status: "current",
    localNote: "00-80T-105 15AUG25.pdf verified in archive."
  },
  {
    id: "00-80t-106",
    pub: "NAVAIR 00-80T-106 (2025)",
    title: "LHA/LHD NATOPS Manual",
    scope: "Appendix G; Chapters 2, 5, 6, 7, 9, 11",
    topics: ["flight-ops"],
    status: "current",
    localNote: "00-80T-106 15SEP25.pdf verified in archive."
  },
  {
    id: "00-80t-113",
    pub: "NAVAIR 00-80T-113 (2023)",
    title: "Aircraft Signals NATOPS Manual",
    scope: "Entire Manual",
    topics: ["flight-ops", "aircraft-handling"],
    status: "current",
    localNote: "00-80T-113 15AUG23.pdf verified in archive."
  },
  {
    id: "00-80t-120",
    pub: "NAVAIR 00-80T-120 (2024)",
    title: "CVN Flight/Hangar Deck NATOPS Manual",
    scope: "Entire Manual",
    topics: ["aircraft-handling", "flight-ops"],
    status: "current",
    localNote: "00-80T-120 01SEP24.pdf verified in archive."
  },
  {
    id: "00-80t-126",
    pub: "NAVAIR 00-80T-126",
    title: "Aircraft Operating Procedures for LPD/ESB Ships NATOPS Manual",
    scope: "Appendix P; Chapters 5, 6, 10",
    topics: ["flight-ops"],
    status: "current",
    localNote: "00-80T-126 01OCT25.pdf verified in archive."
  },
  {
    id: "00-80t-96",
    pub: "NAVAIR 00-80T-96 (2025)",
    title: "U.S. Navy Support Equipment Common Basic Handling & Safety Manual",
    scope: "Work Package 005 00",
    topics: ["aircraft-handling", "mmm-safety"],
    status: "current",
    localNote: "00-80T-96 28JAN25.pdf verified in archive."
  },
  {
    id: "17-1-537",
    pub: "NAVAIR 17-1-537 (2025)",
    title: "Aircraft Securing and Handling Procedures with Aircraft Restraining Devices and Related Components",
    scope: "Work Packages 005 00, 006 00, 007 00, 009 00",
    topics: ["aircraft-handling"],
    status: "current",
    localNote: "17-1-537 01AUG25.pdf verified in archive."
  },
  {
    id: "19-1-163",
    pub: "NAVAIR 19-1-163 (2023)",
    title: "IM Operation & Maintenance w/ IPB — Shipboard Tow Tractor A/S32A-49 (STT50 TEC GPMM) & Ballast Plate GSU-383/E",
    scope: "Work Package 003 00",
    topics: ["aircraft-handling"],
    status: "current",
    localNote: "19-1-163.pdf (14 June 2023) verified in archive."
  },
  {
    id: "51-50aaa-2",
    pub: "NAVAIR 51-50AAA-2 (with Change-3)",
    title: "General Requirements for Shorebased Airfield Marking and Lighting",
    scope: "Work Package 003 13",
    topics: ["shore-air-terminal"],
    status: "current",
    localNote: "51-50AAA-2 28JUN22.pdf in archive (confirm Change-3 included)."
  },
  {
    id: "51-5-31",
    pub: "NAVAIR 51-5-31 (2020)",
    title: "E28 Emergency Runway Arresting Gear",
    scope: "Work Packages 003 00, 004 00",
    topics: ["shore-air-terminal"],
    status: "current",
    localNote: "51-5-31 01SEP26.pdf (newer edition superseding 10 Jan 2020) verified in archive."
  },
  {
    id: "navedtra-14353a",
    pub: "NAVEDTRA 14353A (2018)",
    title: "Aviation Boatswain's Mates (Handler) (ABH)",
    scope: "Entire Manual (TRAMAN)",
    topics: ["flight-ops", "aircraft-handling", "firefighting-afloat", "aircraft-rescue", "aircraft-salvage", "shore-air-terminal", "mmm-safety"],
    status: "current",
    localNote: "14353a.pdf verified in archive."
  },
  {
    id: "nstm-555",
    pub: "NAVSEA S9086-S3-STM-010 Vol-1 Ch-555 (Rev 17)",
    title: "NSTM Chapter 555 — Surface Ship Firefighting",
    scope: "Volume 1, Section 1",
    topics: ["firefighting-afloat"],
    status: "current",
    localNote: "NSTM 555 30SEP23.pdf (Volume 1, Revision 17) verified in archive."
  },
  {
    id: "nstm-634",
    pub: "NAVSEA S9086-VG-STM-010 Vol-1 Ch-634 (Rev 4)",
    title: "NSTM Chapter 634 — Deck Coverings, General",
    scope: "Volume 1",
    topics: ["firefighting-afloat", "aircraft-handling"],
    status: "current",
    localNote: "NSTM 634 01JAN09.pdf confirmed by leadership as current manual."
  },
  {
    id: "navseainst-4790-8d",
    pub: "NAVSEAINST 4790.8D",
    title: "Ships' Maintenance and Material Management (3-M) Manual",
    scope: "Entire Manual",
    topics: ["mmm-safety"],
    status: "current",
    localNote: "Other Manuals/4790.8D.pdf (17 Jun 2021) verified in archive."
  },
  {
    id: "opnav-m-5100-23",
    pub: "OPNAV M-5100.23 (with Change-3)",
    title: "Navy Safety and Occupational Health Manual",
    scope: "Chapter 4",
    topics: ["mmm-safety", "shore-air-terminal"],
    status: "current",
    localNote: "Other Manuals/5100.23.pdf (5 Jun 2020) in archive — confirm Change-3 incorporated."
  },
  {
    id: "opnavinst-4660-3b",
    pub: "OPNAVINST 4660.3B",
    title: "United States Navy Air Terminal Procedures",
    scope: "Entire Instruction",
    topics: ["shore-air-terminal"],
    status: "current",
    localNote: "Other Manuals/4660.3B.pdf (22 Mar 2019) verified in archive."
  },
  {
    id: "opnavinst-5100-19f",
    pub: "OPNAVINST 5100.19F",
    title: "Navy Safety and Occupational Health Program Manual for Forces Afloat",
    scope: "Sections A, B, D",
    topics: ["mmm-safety"],
    status: "current",
    localNote: "OPNAV 5100.19F 05MAY19.pdf verified in archive."
  },
  {
    id: "vla-gsb-8-rt",
    pub: "VLA-GSB-8-RT",
    title: "Visual Landing Aids (VLA) for Flight Operations on CV and CVN Aircraft Carriers; Certification Requirements",
    scope: "Entire Document",
    topics: ["flight-ops"],
    status: "current",
    localNote: "VLA-GSB-8-RT.pdf verified in archive."
  }
];
