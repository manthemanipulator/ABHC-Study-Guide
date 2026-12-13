// Unofficial E-7 (ABHC) Practice Question Bank — 42 Original Questions (6 per exam topic)
// Focus: Chief-level supervisory judgment, safety, coordination, and bib-aligned fundamentals.
// No CUI or verbatim restricted text is included. Always verify specifics in official Navy manuals.

window.ABHC_QUESTIONS = [
  // ===================== 1. FLIGHT OPERATIONS (6) =====================
  {
    id: "fo-1",
    topic: "flight-ops",
    level: "E-7",
    question: "During CVN flight quarters, who has overall authority for flight deck operations and aircraft movement, and which watch station coordinates spotting and movement directly under them?",
    options: [
      "Air Boss has overall authority; the Aircraft Handling Officer (Handler) directs spotting and movement from Flight Deck Control",
      "Handler has overall authority; the Mini-Boss directs spotting and movement from Pri-Fly",
      "Safety Officer has overall authority; the Hangar Deck Officer directs spotting and movement from Hangar Deck Control",
      "Catapult Officer has overall authority; the Flight Deck Coordinator directs spotting and movement from the island"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "The Air Officer (Air Boss) in Pri-Fly exercises overall supervision of flight operations, while the Aircraft Handling Officer (Handler) in Flight Deck Control coordinates spotting, movement, and deck status."
  },
  {
    id: "fo-2",
    topic: "flight-ops",
    level: "E-7",
    question: "As Flight Deck Chief on an LHA/LHD preparing for night helicopter operations, what should you verify first before clearing the deck as green for launch/recovery?",
    options: [
      "Only that all flight deck crew wear white jerseys",
      "That Visual Landing Aids (VLA) are operable, FOD walkdown is complete, loose gear is secured, and all spot assignments/comms are briefed",
      "That hangar bay sprinkler testing is scheduled during the evolution",
      "That only the starboard catwalk fire hose is pressurized"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 (Ch 5–7, App G)",
    rationale: "Before turning a green deck at night, the Chief must verify VLA status, FOD clearance, securing of loose gear/SE, fire party readiness, and briefed communications across Pri-Fly, Control, and deck personnel."
  },
  {
    id: "fo-3",
    topic: "flight-ops",
    level: "E-7",
    question: "On a CV/CVN, which publication governs Visual Landing Aids (VLA) certification requirements for flight operations?",
    options: [
      "NAVAIR 51-50AAA-2",
      "NAVAIR 00-80T-113",
      "VLA-GSB-8-RT",
      "OPNAVINST 4660.3B"
    ],
    answer: 2,
    ref: "VLA-GSB-8-RT",
    rationale: "VLA-GSB-8-RT covers Visual Landing Aids certification requirements for flight operations on CV and CVN aircraft carriers. NAVAIR 51-50AAA-2 covers shore-based airfield marking and lighting."
  },
  {
    id: "fo-4",
    topic: "flight-ops",
    level: "E-7",
    question: "During night aircraft taxi operations, a Plane Director needs to signal the pilot to execute an emergency stop. Which standard signal action must be given?",
    options: [
      "Hold one wand vertically overhead in a steady position",
      "Cross illuminated wands above the head and hold motionless",
      "Wave one wand in a figure-eight in front of the waist",
      "Point both wands downward toward the nose wheel"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-113",
    rationale: "Under Aircraft Signals NATOPS, crossing arms/wands overhead signals an emergency stop — distinct from a normal stop signal (crossed forearms or raised vertical wands brought together)."
  },
  {
    id: "fo-5",
    topic: "flight-ops",
    level: "E-7",
    question: "Which shipboard NATOPS manual specifically governs aircraft operating procedures for LPD and ESB class ships?",
    options: [
      "NAVAIR 00-80T-105",
      "NAVAIR 00-80T-106",
      "NAVAIR 00-80T-120",
      "NAVAIR 00-80T-126"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-126 (Ch 5, 6, 10, App P)",
    rationale: "NAVAIR 00-80T-126 covers aircraft operating procedures for LPD/ESB ships. 00-80T-105 is CV NATOPS, 00-80T-106 is LHA/LHD NATOPS, and 00-80T-120 is CVN Flight/Hangar Deck NATOPS."
  },
  {
    id: "fo-6",
    topic: "flight-ops",
    level: "E-7",
    question: "When transitioning a ship from daytime to night flight operations, which supervisory practice best reduces deck mishap risk?",
    options: [
      "Skip the transition brief if the same crew worked the afternoon launch",
      "Conduct a focused night-ops brief covering lighting/NVD compatibility, blind spots, emergency signals, and crew fatigue checks",
      "Double the number of personnel standing inside aircraft intake danger zones",
      "Allow unbriefed visitors on the flight deck to observe the first recovery"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-106 / OPNAVINST 5100.19F",
    rationale: "An E-7 Chief mitigates night transition risk through a deliberate Operational Risk Management (ORM) brief covering lighting/NVD procedures, restricted visibility, wands/signals, and crew fatigue/watch rotation."
  },

  // ===================== 2. AIRCRAFT HANDLING (6) =====================
  {
    id: "ah-1",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which jersey and helmet color combination identifies Aircraft Directors, Landing Signalmen Enlisted (LSEs), Catapult/Arresting Gear Officers, and Plane Handling Officers?",
    options: [
      "Blue jersey",
      "Yellow jersey",
      "Purple jersey",
      "Green jersey"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Yellow jerseys identify directors, LSEs, and aircraft handling officers. Blue is plane handlers/chocks & chains/tractor drivers; Purple is fuels; Green is catapult/arresting gear/maintenance/hook runners."
  },
  {
    id: "ah-2",
    topic: "aircraft-handling",
    level: "E-7",
    question: "You observe a junior handler preparing to use a tie-down chain with a visibly cracked hook during worsening sea states. As the Hangar/Flight Deck Chief, what is the required action?",
    options: [
      "Allow temporary use on an auxiliary tie-down point until the next port visit",
      "Remove the defective chain from service immediately, tag it as defective, replace it with a serviceable chain, and document/report it",
      "Paint over the crack to prevent corrosion and tighten the turnbuckle",
      "Switch the chain to a lighter helicopter spot"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 (WP 005 00–009 00)",
    rationale: "Damaged restraining devices must never remain in service. Pull the defective assembly immediately, replace it with a certified serviceable unit, inspect neighboring gear, and train the crew on pre-use inspection."
  },
  {
    id: "ah-3",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a hangar deck aircraft move on a CVN, what is the single most important supervisory control to prevent hangar bay collisions?",
    options: [
      "Let the tractor driver rely solely on mirrors without wing walkers",
      "Assign dedicated, briefed wing walkers/tail walkers with whistles, a clear route plan, positive stop authority, and controlled towing speed",
      "Tow aircraft in reverse at maximum gear to reduce transit time",
      "Turn off hangar bay lights to improve contrast"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Controlled towing speed, clear communication between director and driver, properly positioned wing/tail walkers with whistles, and positive stop authority are essential safeguards for tight hangar bay moves."
  },
  {
    id: "ah-4",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which technical manual governs shipboard tow tractor A/S32A-49 (STT50 TEC GPMM) and ballast plate GSU-383/E intermediate maintenance/operation referenced in the Jan 2027 bib?",
    options: [
      "NAVAIR 19-1-163 (WP 003 00)",
      "NAVAIR 17-1-537 (WP 005 00)",
      "NAVAIR 51-5-31 (WP 004 00)",
      "NAVAIR 00-80R-19"
    ],
    answer: 0,
    ref: "NAVAIR 19-1-163 (WP 003 00) — missing from local archive",
    rationale: "NAVAIR 19-1-163 (2023), Work Package 003 00 is specifically cited on the January 2027 E-7 bibliography for the A/S32A-49 tow tractor and GSU-383/E ballast plate."
  },
  {
    id: "ah-5",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When heavy weather is forecast afloat, which deck securing level requires the highest number of tie-down chains per aircraft and additional Chief-level verification?",
    options: [
      "Initial tie-down only (minimum transit chains)",
      "Permanent / heavy weather tie-down condition per the applicable aircraft type securing diagram",
      "Single nose-wheel chock and parking brake set",
      "Elevator lowering without chains"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537",
    rationale: "NAVAIR 17-1-537 establishes increasing tie-down conditions (initial, permanent, heavy weather). Supervisors must verify exact point counts, chain angles, and tensioning against the aircraft-specific securing chart."
  },
  {
    id: "ah-6",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What common basic handling rule applies to all U.S. Navy support equipment (SE) before towing or operating on deck?",
    options: [
      "Pre-operational safety checks are optional for experienced E-6 and above operators",
      "Operators must hold valid current licenses/qualifications for the specific SE and complete a pre-use safety inspection",
      "Parking brakes are only required when seas exceed 10 feet",
      "Any sailor in a blue jersey may operate any SE during flight quarters"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 (WP 005 00)",
    rationale: "Under NAVAIR 00-80T-96, SE operators must be properly licensed/certified on the equipment and perform documented pre-operational inspections; supervisors enforce compliance regardless of paygrade."
  },

  // ===================== 3. FIREFIGHTING PROCEDURES (AFLOAT) (6) =====================
  {
    id: "ff-1",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "Which class of fire involves energized electrical equipment, and which agent is preferred initially before securing power?",
    options: [
      "Class A; solid-stream seawater",
      "Class B; straight-stream AFFF",
      "Class C; non-conductive agent such as CO2 or Halon (and PKP only as last resort due to cleanup/corrosivity), while de-energizing the circuit",
      "Class D; standard AFFF fog"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Class C fires involve energized electrical equipment. De-energize power whenever possible and use non-conductive agents (CO2/clean agent) first; PKP damages electronics and reduces visibility."
  },
  {
    id: "ff-2",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary extinguishing mechanism of Aqueous Film-Forming Foam (AFFF) on a Class B fuel fire on the flight deck?",
    options: [
      "Chemically reacting with magnesium to form a solid crust",
      "Creating an aqueous film/vapor seal over the fuel surface to separate oxygen/vapors while cooling the fuel",
      "Displacing all nitrogen in the open air across the entire deck",
      "Neutralizing live electrical arcs safely"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "AFFF forms a rapid-spreading aqueous film that suppresses flammable vapors and separates fuel from oxygen, while its water content cools the fuel surface and surrounding structure."
  },
  {
    id: "ff-3",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "In a fuel fire emergency on the flight deck, why is Purple-K Powder (PKP) frequently paired with AFFF in a twin-agent attack?",
    options: [
      "PKP provides fast initial flame knockdown; AFFF provides vapor seal, cooling, and flashback protection",
      "PKP cools hot brakes better than water",
      "PKP replaces the need for SCBA/PPE on the nozzle team",
      "AFFF is only used to wash PKP off the flight deck after overhaul"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "PKP interrupts the combustion chain reaction for rapid knockdown, while AFFF cools the fuel/metal and lays down a vapor-suppressing blanket that prevents reignition."
  },
  {
    id: "ff-4",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "Why does NSTM Chapter 634 (Deck Coverings, General) appear on the ABH E-7 firefighting/handling bibliography?",
    options: [
      "It specifies flight deck arresting cable lubrication schedules",
      "Deck coverings/nonskid integrity, maintenance, and fire/flammability properties directly affect aircraft traction, FOD, and shipboard fire spread",
      "It governs shore-based runway threshold lighting colors",
      "It replaces OPNAVINST 4660.3B for cargo manifests"
    ],
    answer: 1,
    ref: "NSTM 634 Vol 1 (pending Rev 4 verification)",
    rationale: "Flight/hangar deck coverings and nonskid condition impact both safe aircraft handling/traction and fire safety compliance. Verify specific coating/fire specs against Revision 4 once acquired."
  },
  {
    id: "ff-5",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "During a shipboard Class D (combustible metal, e.g., magnesium/titanium aircraft components) fire, why must standard solid-stream water or AFFF be used with extreme caution or avoided directly on the burning metal?",
    options: [
      "Water immediately cools magnesium below ignition temperature with zero reaction",
      "Water reacts violently with burning metals at high temperatures, releasing explosive hydrogen gas and intensifying spattering",
      "Combustible metal fires extinguish automatically in salt air",
      "AFFF turns combustible metal fires into Class C fires"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / NSTM 555 Vol 1 (pending Rev 17)",
    rationale: "High-temperature burning metals can dissociate water into hydrogen and oxygen, causing violent steam/hydrogen flare-ups. Apply specialized Class D protocols and keep water fog strictly for cooling surrounding exposures as directed."
  },
  {
    id: "ff-6",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "As the ABHC supervising an afloat flight deck fire drill, what is the FIRST priority when evaluating team performance?",
    options: [
      "Fastest stopwatch time even if a team member skips a helmet strap or SCBA check",
      "Personnel safety, correct PPE/SCBA donning, positive communications, and proper attack angle/agent selection before speed",
      "Emptying every extinguisher on deck to practice refilling",
      "Allowing untrained spectators to run the hoseline"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Train like you fight safely: an E-7 enforces disciplined PPE/SCBA verification, upwind/crosswind approach, clear command-and-control, and correct agent application—speed follows precision."
  },

  // ===================== 4. AIRCRAFT RESCUE PROCEDURES (6) =====================
  {
    id: "ar-1",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Which manual provides aircraft-specific emergency rescue information (canopy release locations, ejection seat safing pins, battery disconnects, and cut-in zones)?",
    options: [
      "NAVAIR 00-80R-14-1",
      "NAVAIR 00-80R-20",
      "NAVAIR 51-50AAA-2",
      "NAVAIR 17-1-537"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "NAVAIR 00-80R-14-1 is the NATOPS U.S. Navy Aircraft Emergency Rescue Information Manual, providing type-model-series diagrams for canopy entry, seat safing, and hazard locations."
  },
  {
    id: "ar-2",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When approaching a mishap aircraft on deck for pilot rescue, which approach direction is preferred unless terrain, fire, or ordnance hazards dictate otherwise?",
    options: [
      "Directly behind the jet exhaust pipe",
      "Upwind and clear of intakes, exhausts, rotor arcs, and weapon firing envelopes",
      "Directly across the front of a live ordnance station",
      "Through the thickest smoke plume to stay hidden"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "An upwind approach keeps heat, toxic smoke, and flames pushed away from the rescue team while avoiding hazardous intakes, exhausts, rotors, and forward-firing ordnance."
  },
  {
    id: "ar-3",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What is the primary operational rule for rescue personnel regarding an aircraft's hot brakes immediately after an emergency landing or aborted takeoff?",
    options: [
      "Approach directly from the side of the wheel assembly and stand facing the rim",
      "Approach from fore or aft at a safe angle/distance — never stand directly outboard/inboard of the wheel face where exploding wheel fragments project",
      "Pour cold water directly on glowing brake assemblies immediately",
      "Chock the wheels tightly against the hot brake rotor while leaning underneath"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Overheated tires/wheels can fail violently, projecting rim fragments laterally (straight out the sides). Approach from fore/aft angles, establish a danger zone, and follow controlled cooling/fusible-plug procedures."
  },
  {
    id: "ar-4",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Before a rescue team member enters a cockpit equipped with an ejection seat, what must be verified whenever accessible?",
    options: [
      "That the canopy is completely locked shut",
      "That the seat safety pins/handles are safe/pinned per the aircraft rescue diagram so inadvertent ejection cannot occur",
      "That all landing gear pins are removed",
      "That the aircraft's auxiliary power unit is turned up to maximum RPM"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Unpinned ejection seats can fire during rescue, causing fatal injury to both the aircrew and the rescuer. Verify and safe seat mechanisms per 00-80R-14-1 procedures before extraction."
  },
  {
    id: "ar-5",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During rescue operations involving a helicopter with rotors still turning or spooling down, what is the safest supervisory rule for rescue team movement?",
    options: [
      "Run upright toward the tail rotor to stay visible",
      "Maintain low posture, approach within the pilot's forward field of view when cleared, and stay strictly clear of tail rotor and drooping main rotor arcs",
      "Carry long pike poles vertically under the rotor disc",
      "Approach from downhill under the rotor disc during windy conditions"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80T-106",
    rationale: "Spinning/spooling blades dip sharply in gusts and tail rotors are nearly invisible. Approach low, in the pilot's view when possible, keeping all tools horizontal and clear of rotor planes."
  },
  {
    id: "ar-6",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What is the role of the Flight Deck Chief during an actual Class A/B aircraft emergency rescue evolution?",
    options: [
      "Operate the nearest handline personally while letting the team self-direct",
      "Maintain command presence, coordinate with Air Boss/Handler/Medical/Safety, enforce scene accountability, and ensure backup firefighting protection covers the rescue path",
      "Immediately move the aircraft out of sight before Safety arrives",
      "Leave the scene to complete administrative paperwork"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80T-120",
    rationale: "An E-7 stays at the command/control level: ensuring scene safety, accountability, continuous hose-team protection for rescuers, coordinated triage/extraction, and preservation of mishap evidence once life safety is assured."
  },

  // ===================== 5. AIRCRAFT SALVAGE PROCEDURES (6) =====================
  {
    id: "as-1",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Which pair of manuals separates afloat aircraft crash/salvage operations from ashore aircraft salvage operations?",
    options: [
      "00-80R-19 (Afloat) and 00-80R-20 (Ashore)",
      "00-80R-14 (Afloat) and 00-80R-14-1 (Ashore)",
      "00-80T-105 (Afloat) and 00-80T-126 (Ashore)",
      "17-1-537 (Afloat) and 19-1-163 (Ashore)"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 & NAVAIR 00-80R-20",
    rationale: "NAVAIR 00-80R-19 covers Crash & Salvage Operations Afloat; NAVAIR 00-80R-20 covers Aircraft Salvage Operations Ashore."
  },
  {
    id: "as-2",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "After fire is extinguished and personnel rescue is complete, what must happen before initiating non-emergency salvage movement of a mishap aircraft?",
    options: [
      "Immediately push the aircraft overboard to reopen the deck",
      "Coordinate with the Safety Officer / Aviation Mishap Board (AMB) to preserve evidence unless urgent operational hazard requires immediate clearance",
      "Scrub all cockpit switches and reset circuit breakers to neutral",
      "Discard broken structural pieces during the initial FOD walkdown"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Once life safety and fire hazards are controlled, preserving switch positions, debris patterns, and physical evidence is essential for mishap investigation unless an immediate ship/runway emergency dictates moving it."
  },
  {
    id: "as-3",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "During shipboard crane salvage lifting of a damaged aircraft, what critical rigging rule must the supervising Chief enforce?",
    options: [
      "Use any uninspected sling available if it looks thick enough",
      "Verify crane/sling safe working load (SWL) exceeds the aircraft's estimated weight (including trapped water/fuel/foam), inspect all rigging hardware, and keep personnel out from under suspended loads",
      "Allow sailors to stand beneath the fuselage to guide the landing gear",
      "Attach lift straps solely to flight control surfaces"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Salvage weight can exceed normal empty weight due to trapped water, foam, or fuel. Always verify rated SWL, pre-inspect slings/shackles, use tag lines, and enforce a strict clear zone under suspended loads."
  },
  {
    id: "as-4",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Before moving a damaged aircraft with collapsed or sheared landing gear, what should the salvage team assess first?",
    options: [
      "Composite/structural hazard PPE (carbon fiber dust), hazardous fluids/ordnance status, center of gravity, and approved lifting/dollies method",
      "Whether the aircraft still has fuel to taxi off deck",
      "Only the outside paint condition",
      "Skipping safety briefs to save 10 minutes"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Damaged aircraft often expose shattered composite fibers, hydraulic fluids, fuel, pressurized vessels, or armed systems. Proper PPE, hazard safing, CG assessment, and approved lifting/moving gear prevent secondary injuries."
  },
  {
    id: "as-5",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "When operating the shipboard crash crane (e.g., CVCC/LHA crane) for aircraft salvage, who communicates lifting directions to the crane operator?",
    options: [
      "Every team member shouting instructions simultaneously",
      "A single designated, qualified rigger/director using standard crane signals",
      "The newest undesignated airman on deck",
      "The pilot inside the damaged aircraft"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "One designated signalman prevents conflicting commands. Anyone may call an emergency stop, and the operator must stop immediately whenever stop is signaled or visual/radio contact is lost."
  },
  {
    id: "as-6",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why is composite fiber exposure (burned or fractured carbon-fiber/advanced composites) a major concern during post-crash salvage?",
    options: [
      "It has no health hazard and requires no PPE",
      "Broken/burned fibers release hazardous inhalable particles and skin irritants requiring appropriate respiratory and protective PPE plus wet-down/containment procedures",
      "It only affects metal propeller aircraft",
      "It dissolves instantly in seawater"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80R-19 / 00-80R-20",
    rationale: "Fractured or burned composite materials produce microscopic sharp fibers and toxic decomposition products. Supervisors enforce respiratory/dermal PPE, minimize disturbance, and apply containment/decon procedures."
  },

  // ===================== 6. SHORE-BASED OPS & AIR TERMINAL PROC (6) =====================
  {
    id: "sa-1",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which manual establishes general requirements for shore-based airfield marking and lighting referenced on the January 2027 E-7 bib?",
    options: [
      "NAVAIR 51-50AAA-2 (with Change-3), WP 003 13",
      "VLA-GSB-8-RT",
      "NAVAIR 00-80T-126",
      "NAVSEAINST 4790.8D"
    ],
    answer: 0,
    ref: "NAVAIR 51-50AAA-2 (with Change-3), WP 003 13",
    rationale: "NAVAIR 51-50AAA-2 covers shore-based airfield marking and lighting. WP 003 13 is specifically called out on the Jan 2027 bibliography."
  },
  {
    id: "sa-2",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which manual covers the E28 Emergency Runway Arresting Gear (Work Packages 003 00 and 004 00)?",
    options: [
      "NAVAIR 17-1-537",
      "NAVAIR 51-5-31 (2020)",
      "NAVAIR 19-1-163",
      "OPNAVINST 4660.3B"
    ],
    answer: 1,
    ref: "NAVAIR 51-5-31 (2020), WP 003 00 & 004 00 — missing from local archive",
    rationale: "NAVAIR 51-5-31 (2020) governs the E28 Emergency Runway Arresting Gear. Make sure to obtain this manual locally to review WP 003 00 and 004 00."
  },
  {
    id: "sa-3",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which instruction governs United States Navy Air Terminal Procedures (passenger/cargo handling, hazardous cargo documentation, and terminal operations)?",
    options: [
      "OPNAVINST 4660.3B",
      "OPNAVINST 5100.19F",
      "OPNAV M-5100.23",
      "NAVEDTRA 14353A"
    ],
    answer: 0,
    ref: "OPNAVINST 4660.3B",
    rationale: "OPNAVINST 4660.3B (22 Mar 2019) is the primary instruction for Navy Air Terminal Procedures covering passenger/baggage/cargo handling, mail, and MEDEVAC documentation."
  },
  {
    id: "sa-4",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "In standard shore-based airfield lighting and markings, what colors distinguish standard runway edge lights vs. taxiway edge lights?",
    options: [
      "Runway edge: Blue; Taxiway edge: White",
      "Runway edge: White (transitioning to amber/yellow in caution zones); Taxiway edge: Blue",
      "Runway edge: Red; Taxiway edge: Green",
      "Both runway and taxiway edge lights are solid green"
    ],
    answer: 1,
    ref: "NAVAIR 51-50AAA-2",
    rationale: "Runway edge lights are white (with yellow in the final caution segment on instrument runways), while taxiway edge lights are blue."
  },
  {
    id: "sa-5",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "When supervising air terminal cargo loading/manifesting, what is a critical safety check before clearing hazardous cargo onto an aircraft?",
    options: [
      "Load hazardous material without documentation if the flight is running behind schedule",
      "Verify proper hazardous cargo declaration/certification, packaging/labeling, compatibility segregation, and aircraft weight-and-balance limits",
      "Place all flammable liquids directly next to passenger seating",
      "Omit the aircraft commander from hazardous cargo notification"
    ],
    answer: 1,
    ref: "OPNAVINST 4660.3B",
    rationale: "Hazardous material (HAZMAT) errors in air transport are catastrophic. Supervisors must verify accurate paperwork, compliant packaging/labeling, compatibility rules, weight/balance, and PIC notification."
  },
  {
    id: "sa-6",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "As an ABHC overseeing an ashore runway arresting gear crew, what must happen immediately following a hook-engagement arrestment?",
    options: [
      "Leave the pendant stretched across the runway for the next takeoff",
      "Clear/inspect the runway, retract/reset the E28 system per checklist, inspect pendant/tape/anchoring for damage, and coordinate tower/airfield status before reopening",
      "Skip the tape and pendant inspection if the pilot says the landing felt smooth",
      "Allow ground vehicles to drive over the tensioned pendant"
    ],
    answer: 1,
    ref: "NAVAIR 51-5-31",
    rationale: "Every arrestment requires a disciplined post-arrestment inspection and reset per NAVAIR 51-5-31 before declaring the gear back in battery and coordinating runway status with Airfield Operations/Tower."
  },

  // ===================== 7. MAINTENANCE, MATERIAL & MANAGEMENT / SAFETY (6) =====================
  {
    id: "mm-1",
    topic: "mmm-safety",
    level: "E-7",
    question: "Which instruction is the Ships' Maintenance and Material Management (3-M) Manual listed on the January 2027 ABH E-7 bibliography?",
    options: [
      "OPNAVINST 4790.4F",
      "NAVSEAINST 4790.8D",
      "OPNAVINST 5100.19F",
      "OPNAV M-5100.23"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "NAVSEAINST 4790.8D (17 Jun 2021) is the Ship's 3-M Manual (procedures for PMS, spot checks, CSMP, etc.). OPNAVINST 4790.4F is the higher-level 3-M Policy instruction."
  },
  {
    id: "mm-2",
    topic: "mmm-safety",
    level: "E-7",
    question: "When conducting a 3-M PMS spot check as a Chief Petty Officer, what is the primary goal of the spot check?",
    options: [
      "Catch sailors making minor paperwork typos to assign punitive actions",
      "Validate that maintenance is being accomplished properly, safely, and in accordance with the MRC — including tools, PPE, tags, and sailor proficiency — while coaching and improving readiness",
      "Sign off completed checks from memory in the office without going to the space",
      "Eliminate the need for the Work Center Supervisor to review SKED"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "Spot checks are leadership verification and mentorship tools: they validate material readiness, MRC compliance, safety/tag-out, and proper reporting so equipment works when needed."
  },
  {
    id: "mm-3",
    topic: "mmm-safety",
    level: "E-7",
    question: "What is the key scope difference between OPNAVINST 5100.19F and OPNAV M-5100.23 on the ABH E-7 bibliography?",
    options: [
      "5100.19F is Forces Afloat SOH Manual; M-5100.23 is the ashore Navy SOH Manual (Ch 4 cited)",
      "5100.19F is strictly for aviation squadrons ashore; M-5100.23 is strictly for submarines",
      "They are identical duplicates published under different numbers",
      "Neither covers personal protective equipment (PPE)"
    ],
    answer: 0,
    ref: "OPNAVINST 5100.19F (Sec A, B, D) & OPNAV M-5100.23 (Ch 4)",
    rationale: "OPNAVINST 5100.19F governs Navy Safety & Occupational Health for Forces Afloat; OPNAV M-5100.23 (with Change-3, Ch 4) governs the broader/ashore Navy SOH program."
  },
  {
    id: "mm-4",
    topic: "mmm-safety",
    level: "E-7",
    question: "Which tool records and tracks shipboard equipment deficiencies that require work, parts, or off-ship/IMA assistance within the 3-M system?",
    options: [
      "Personal notebook kept in the Chief's desk",
      "Current Ship's Maintenance Project (CSMP)",
      "Watch bill roster",
      "Flight Deck Status Board (Ouija Board)"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "The CSMP is the centralized 3-M database for tracking deferred maintenance, material deficiencies, and repair actions across shipboard work centers."
  },
  {
    id: "mm-5",
    topic: "mmm-safety",
    level: "E-7",
    question: "In the Hierarchy of Controls used in Navy SOH risk management, which hazard control is considered the FIRST/most effective preference when feasible, and which is the LAST line of defense?",
    options: [
      "First: Personal Protective Equipment (PPE); Last: Elimination",
      "First: Elimination/Substitution (then Engineering Controls); Last: PPE",
      "First: Administrative warnings; Last: Substitution",
      "All controls are equally effective regardless of exposure"
    ],
    answer: 1,
    ref: "OPNAVINST 5100.19F / OPNAV M-5100.23",
    rationale: "Eliminating or substituting the hazard is the most effective control, followed by engineering controls and administrative controls; PPE is essential but is the last line of defense when hazards cannot be fully engineered out."
  },
  {
    id: "mm-6",
    topic: "mmm-safety",
    level: "E-7",
    question: "A division work center is behind on several PMS checks due to high operational tempo and missing repair parts. What is the BEST E-7 response?",
    options: [
      "Instruct the WCS to mark them accomplished so the readiness graph stays green",
      "Review the backlog truthfully, issue approved deferrals/reschedules/CASREPs as appropriate, verify safety-critical checks are prioritized, escalate parts blockers, and protect honest 3-M reporting",
      "Delete the equipment from the division's inventory",
      "Ignore the backlog until the next INSURV inspection"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "Integrity in 3-M is non-negotiable. Pencil-whipping hides real risk; Chiefs protect honest reporting, prioritize safety-of-flight/ship checks, document real deferrals/feedback reports, and drive supply resolution."
  },
  {
    id: "sa-7",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Under OPNAVINST 4660.3B, who designates the Air Terminal Officer (ATO) to manage air terminal functions at a naval installation providing air terminal services?",
    options: [
      "The installation Commanding Officer (as a primary or collateral duty)",
      "The embarked Air Wing Commander only",
      "The senior passenger on the manifest",
      "The NAVSEA Safety Officer"
    ],
    answer: 0,
    ref: "OPNAVINST 4660.3B (p. 2, Sec 5a)",
    rationale: "Installation Commanding Officers designate an Air Terminal Officer (officer, enlisted, or civilian) as a primary or collateral duty to manage air terminal operations."
  },
  {
    id: "mm-7",
    topic: "mmm-safety",
    level: "E-7",
    question: "In the base OPNAV M-5100.23 Navy Safety and Occupational Health Manual, what is the primary subject of Chapter 4?",
    options: [
      "Aviation arresting gear overhaul tolerances",
      "Safety and Occupational Health Councils and Committees",
      "Shipboard tow tractor hydraulic fluid specs",
      "Passenger customs and baggage claims"
    ],
    answer: 1,
    ref: "OPNAV M-5100.23 (Ch 4 — verify Change-3)",
    rationale: "Chapter 4 of OPNAV M-5100.23 addresses SOH Councils and Committees. Always double-check against Change-3 once verified."
  }
];
