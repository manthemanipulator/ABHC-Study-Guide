// Active Recall Flashcards — 35 cards (5 per exam topic)
window.ABHC_FLASHCARDS = [
  // Flight Ops
  { id: "fc-fo-1", topic: "flight-ops", front: "What does VLA-GSB-8-RT cover?", back: "Visual Landing Aids (VLA) certification requirements for flight operations on CV and CVN aircraft carriers.", ref: "VLA-GSB-8-RT" },
  { id: "fc-fo-2", topic: "flight-ops", front: "Match the 4 shipboard flight-ops NATOPS manuals: 00-80T-105, -106, -120, -126", back: "• 105: CV NATOPS\n• 106: LHA/LHD NATOPS\n• 120: CVN Flight/Hangar Deck NATOPS\n• 126: LPD/ESB Aircraft Operating Procedures", ref: "Jan 2027 Bib" },
  { id: "fc-fo-3", topic: "flight-ops", front: "In CV NATOPS (00-80T-105), what core operational areas must an ABHC know?", back: "Launch/recovery WOD envelopes, Pri-Fly/Flight Deck Control command chain, deck status, emergency barricades, and foul-line discipline.", ref: "NAVAIR 00-80T-105" },
  { id: "fc-fo-4", topic: "flight-ops", front: "What key flight-deck topics are governed by LHA/LHD NATOPS (00-80T-106)?", back: "Amphibious spot geometry, Green/Red deck status, helo/tiltrotor hazards, HIFR/VERTREP coordination, and night/NVD flight quarters.", ref: "NAVAIR 00-80T-106" },
  { id: "fc-fo-5", topic: "flight-ops", front: "Which manual covers all standard U.S. Navy visual aircraft signals?", back: "NAVAIR 00-80T-113 (2023), Aircraft Signals NATOPS Manual.", ref: "NAVAIR 00-80T-113" },

  // Aircraft Handling
  { id: "fc-ah-1", topic: "aircraft-handling", front: "Flight Deck Jersey Colors: Blue, Yellow, Purple, Green", back: "• Blue: Plane handlers, chocks/chains, tractor drivers\n• Yellow: Directors, LSEs, Handling/Catapult/AG officers\n• Purple: Fuels (Grapes)\n• Green: Catapult/AG crew, maintenance, hook runners, photographers", ref: "00-80T-120 / 14353A" },
  { id: "fc-ah-2", topic: "aircraft-handling", front: "Flight Deck Jersey Colors: Red, Brown, White", back: "• Red: Crash & Salvage, Firefighting, Ordnance, EOD\n• Brown: Plane Captains / Air Wing Line\n• White: Safety, Medical, QA, Final Checkers, Visitors, LOX", ref: "00-80T-120 / 14353A" },
  { id: "fc-ah-3", topic: "aircraft-handling", front: "What core handling procedures are governed by NAVAIR 17-1-537?", back: "Approved aircraft restraining devices, tie-down chain inspection, opposing-angle rigging, and initial/permanent/heavy-weather securing conditions.", ref: "NAVAIR 17-1-537" },
  { id: "fc-ah-4", topic: "aircraft-handling", front: "What equipment is covered by NAVAIR 19-1-163 (WP 003 00)?", back: "Shipboard Tow Tractor A/S32A-49 (STT50 TEC GPMM) and Ballast Plate GSU-383/E (14 June 2023).", ref: "NAVAIR 19-1-163" },
  { id: "fc-ah-5", topic: "aircraft-handling", front: "What is NAVAIR 00-80T-96 (WP 005 00)?", back: "U.S. Navy Support Equipment Common Basic Handling & Safety Manual (2025).", ref: "NAVAIR 00-80T-96" },

  // Firefighting Afloat
  { id: "fc-ff-1", topic: "firefighting-afloat", front: "4 Classes of Fire (A, B, C, D) in shipboard/aircraft firefighting", back: "• A: Ordinary combustibles (wood, cloth, paper)\n• B: Flammable liquids/fuels/oils\n• C: Energized electrical equipment\n• D: Combustible metals (magnesium, titanium)", ref: "NSTM 555 / 00-80R-14" },
  { id: "fc-ff-2", topic: "firefighting-afloat", front: "Twin-Agent Attack: Role of PKP vs. AFFF", back: "• PKP (Purple-K Powder): Rapid chemical flame knockdown.\n• AFFF: Vapor seal, cooling, and flashback protection.", ref: "NAVAIR 00-80R-14" },
  { id: "fc-ff-3", topic: "firefighting-afloat", front: "What is the difference between NSTM Chapter 555 and NSTM Chapter 634?", back: "• NSTM 555 (Vol 1, Rev 17): Surface Ship Firefighting.\n• NSTM 634 (Vol 1, Rev 4): Deck Coverings, General (nonskid traction, durability, fire/smoke safety).", ref: "NSTM 555 / 634" },
  { id: "fc-ff-4", topic: "firefighting-afloat", front: "Why should solid water streams be avoided on energized Class C electrical fires?", back: "Shock hazard to nozzlemen and equipment damage. De-energize power first and use non-conductive agents (CO2/clean agent) whenever feasible.", ref: "NSTM 555 Rev 17" },
  { id: "fc-ff-5", topic: "firefighting-afloat", front: "Primary hazard of applying direct water onto a Class D metal fire?", back: "Violent reaction at high heat releasing explosive hydrogen gas and spattering molten metal.", ref: "00-80R-14 / NSTM 555" },

  // Aircraft Rescue
  { id: "fc-ar-1", topic: "aircraft-rescue", front: "Difference between NAVAIR 00-80R-14 and 00-80R-14-1?", back: "• 00-80R-14: General Aircraft Firefighting & Rescue Manual.\n• 00-80R-14-1: Aircraft-specific Emergency Rescue Information (canopies, ejection seats, cut-in zones, battery disconnects).", ref: "00-80R-14 / -14-1" },
  { id: "fc-ar-2", topic: "aircraft-rescue", front: "Safe approach direction for a hot-brake aircraft emergency?", back: "Approach strictly from fore or aft angles — NEVER stand directly inline with the wheel sides where fragments can explode laterally.", ref: "NAVAIR 00-80R-14" },
  { id: "fc-ar-3", topic: "aircraft-rescue", front: "Preferred approach wind direction during aircraft rescue?", back: "Upwind approach — pushes heat, smoke, and flame away from the rescue team.", ref: "NAVAIR 00-80R-14" },
  { id: "fc-ar-4", topic: "aircraft-rescue", front: "Critical check before leaning into an ejection-seat cockpit?", back: "Verify/install ejection seat safety pins per 00-80R-14-1 to prevent inadvertent firing.", ref: "NAVAIR 00-80R-14-1" },
  { id: "fc-ar-5", topic: "aircraft-rescue", front: "Key hazard when approaching a helicopter with rotors turning/spooling down?", back: "Rotor blade droop (especially in gusts) and nearly invisible tail rotor arc. Stay low and approach in pilot's view when cleared.", ref: "00-80R-14 / -106" },

  // Aircraft Salvage
  { id: "fc-as-1", topic: "aircraft-salvage", front: "Afloat vs. Ashore Aircraft Salvage Manuals?", back: "• Afloat: NAVAIR 00-80R-19\n• Ashore: NAVAIR 00-80R-20", ref: "00-80R-19 / -20" },
  { id: "fc-as-2", topic: "aircraft-salvage", front: "What comes FIRST after life safety and fire extinguishment at a mishap scene?", back: "Hazard safing and evidence preservation — coordinate with Safety Officer / Mishap Board before disturbing switches or wreckage (unless urgent operational danger).", ref: "00-80R-19 / -20" },
  { id: "fc-as-3", topic: "aircraft-salvage", front: "Why might a salvaged aircraft weigh MORE than its normal empty weight?", back: "Trapped firefighting water, foam, residual fuel, and debris inside fuselage/wings.", ref: "NAVAIR 00-80R-19" },
  { id: "fc-as-4", topic: "aircraft-salvage", front: "Crane hand-signal discipline: How many people direct the crane operator?", back: "ONE designated qualified rigger/director. However, ANYONE may call an emergency stop.", ref: "NAVAIR 00-80R-19" },
  { id: "fc-as-5", topic: "aircraft-salvage", front: "Major health hazard from burned/fractured modern composite aircraft structures?", back: "Hazardous sharp microscopic fibers and toxic decomposition particles — enforce respiratory/dermal PPE and containment.", ref: "00-80R-14 / -19 / -20" },

  // Shore-Based & Air Terminal
  { id: "fc-sa-1", topic: "shore-air-terminal", front: "Manual & WP for Shore-Based Airfield Marking & Lighting?", back: "NAVAIR 51-50AAA-2 (with Change-3), Work Package 003 13.", ref: "NAVAIR 51-50AAA-2" },
  { id: "fc-sa-2", topic: "shore-air-terminal", front: "What manual governs the E28 Emergency Runway Arresting Gear?", back: "NAVAIR 51-5-31 — organizational operation, pre/post-engagement inspection, and maintenance for shore-based E28 arresting gear.", ref: "NAVAIR 51-5-31" },
  { id: "fc-sa-3", topic: "shore-air-terminal", front: "Instruction for U.S. Navy Air Terminal Procedures?", back: "OPNAVINST 4660.3B (22 Mar 2019) — covers facilities, ATO, passenger/baggage screening, cargo/HAZMAT, mail, and MEDEVAC.", ref: "OPNAVINST 4660.3B" },
  { id: "fc-sa-4", topic: "shore-air-terminal", front: "Airfield lighting colors: Runway edge vs. Taxiway edge?", back: "• Runway edge: White (amber/yellow in caution zones)\n• Taxiway edge: Blue", ref: "NAVAIR 51-50AAA-2" },
  { id: "fc-sa-5", topic: "shore-air-terminal", front: "Key HAZMAT air terminal checks before clearing cargo?", back: "Declaration/certification accuracy, compliant packaging & labels, compatibility segregation, weight & balance, and pilot-in-command notification.", ref: "OPNAVINST 4660.3B" },

  // 3-M & Safety
  { id: "fc-mm-1", topic: "mmm-safety", front: "NAVSEAINST 4790.8D vs. OPNAVINST 4790.4F?", back: "• 4790.8D: Ships' 3-M Manual (procedures, PMS, spot checks, CSMP).\n• 4790.4F: Higher-level 3-M Policy instruction.", ref: "NAVSEAINST 4790.8D" },
  { id: "fc-mm-2", topic: "mmm-safety", front: "OPNAVINST 5100.19F vs. OPNAV M-5100.23?", back: "• 5100.19F: Navy SOH Manual for Forces Afloat.\n• M-5100.23: Broader/ashore Navy SOH Manual (includes SOH Councils & Committees).", ref: "5100.19F / M-5100.23" },
  { id: "fc-mm-3", topic: "mmm-safety", front: "What does CSMP stand for in 3-M?", back: "Current Ship's Maintenance Project — tracks shipboard deferred maintenance and repair actions.", ref: "NAVSEAINST 4790.8D" },
  { id: "fc-mm-4", topic: "mmm-safety", front: "Order the Safety Hierarchy of Controls from MOST to LEAST effective:", back: "1. Elimination / Substitution\n2. Engineering Controls\n3. Administrative Controls\n4. Personal Protective Equipment (PPE)", ref: "5100.19F / M-5100.23" },
  { id: "fc-mm-5", topic: "mmm-safety", front: "What is the true purpose of a Chief's 3-M spot check?", back: "Verify safe, accurate MRC execution, material readiness, and sailor proficiency — coach and fix gaps while preserving honest reporting.", ref: "NAVSEAINST 4790.8D" }
];
