// Unofficial E-7 (ABHC) Practice Question Bank — 44 Original Questions (Core Set)
// Realistic Navy E-7 exam phrasing: closely worded, balanced-length, plausible distractors.
// No CUI or verbatim restricted text is included. Always verify specifics in official Navy manuals.

window.ABHC_QUESTIONS = [
  // ===================== 1. FLIGHT OPERATIONS (6) =====================
  {
    id: "fo-1",
    topic: "flight-ops",
    level: "E-7",
    question: "During CVN flight quarters, which pair correctly identifies the watch station with overall authority for flight operations and the station that directs aircraft spotting and deck movement?",
    options: [
      "Air Boss (Pri-Fly); Aircraft Handling Officer (Flight Deck Control)",
      "Aircraft Handling Officer (Flight Deck Control); Mini-Boss (Pri-Fly)",
      "Air Boss (Pri-Fly); Flight Deck Officer (Flight Deck Control)",
      "Catapult Officer (Pri-Fly); Hangar Deck Officer (Hangar Control)"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "The Air Officer (Air Boss) in Pri-Fly exercises overall supervision of flight operations, while the Aircraft Handling Officer (Handler) in Flight Deck Control directs spotting, movement, and deck status."
  },
  {
    id: "fo-2",
    topic: "flight-ops",
    level: "E-7",
    question: "Prior to setting a Green Deck for night helicopter operations on an LHA/LHD, which combination of verifications is required by flight deck leadership?",
    options: [
      "VLA operability, FOD clearance, loose-gear security, and briefed comms",
      "Daylight strobe alignment, deck washdown, chock count, and hangar doors",
      "Elevator lowering, towing bar staging, fuel sampling, and watch rotation",
      "Crash crane positioning, barrier tension check, pax manifest, and log entry"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-106 (Ch 5–7, App G)",
    rationale: "Before turning a Green Deck at night, leadership verifies VLA status, FOD walkdown completion, loose gear/SE security, fire-party readiness, and briefed comms across Pri-Fly, Control, and deck crews."
  },
  {
    id: "fo-3",
    topic: "flight-ops",
    level: "E-7",
    question: "Which publication establishes Visual Landing Aids (VLA) certification requirements for flight operations on CV and CVN aircraft carriers?",
    options: [
      "NAVAIR 51-50AAA-2",
      "NAVAIR 00-80T-113",
      "VLA-GSB-8-RT",
      "NAVAIR 00-80T-105"
    ],
    answer: 2,
    ref: "VLA-GSB-8-RT",
    rationale: "VLA-GSB-8-RT covers Visual Landing Aids certification requirements for flight operations on CV and CVN carriers. NAVAIR 51-50AAA-2 covers shore-based airfield marking and lighting."
  },
  {
    id: "fo-4",
    topic: "flight-ops",
    level: "E-7",
    question: "During night aircraft taxi operations, which illuminated wand signal directs the pilot to execute an immediate emergency stop?",
    options: [
      "Wands held vertically overhead in a steady position",
      "Wands swept repeatedly downward from waist to knees",
      "Wands crossed above the head and held motionless",
      "Wands extended laterally while pivoting at the waist"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-113",
    rationale: "Under Aircraft Signals NATOPS, crossing arms/wands overhead and holding motionless signals an emergency stop, distinct from standard slow-down or normal-stop signals."
  },
  {
    id: "fo-5",
    topic: "flight-ops",
    level: "E-7",
    question: "Which shipboard NATOPS manual specifically governs aircraft operating procedures aboard LPD and ESB class ships?",
    options: [
      "NAVAIR 00-80T-105",
      "NAVAIR 00-80T-106",
      "NAVAIR 00-80T-120",
      "NAVAIR 00-80T-126"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-126 (Ch 5, 6, 10, App P)",
    rationale: "NAVAIR 00-80T-126 governs LPD/ESB shipboard aircraft ops. 00-80T-105 is CV NATOPS, 00-80T-106 is LHA/LHD NATOPS, and 00-80T-120 is CVN Flight/Hangar Deck NATOPS."
  },
  {
    id: "fo-6",
    topic: "flight-ops",
    level: "E-7",
    question: "When transitioning flight quarters from daytime to night operations with the same deck crew, which supervisory action most effectively mitigates transition risk?",
    options: [
      "Relying on the afternoon launch brief to maintain deck tempo and avoid delay",
      "Conducting a focused night-transition brief on lighting, blind spots, and fatigue",
      "Reassigning all plane directors to the hangar bay until the first recovery traps",
      "Suspending standard sound-powered phone discipline in favor of hand signals only"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-106 / OPNAVINST 5100.19F",
    rationale: "Even with the same crew, a deliberate dusk/night-transition ORM brief covering lighting/NVD compatibility, restricted visibility, emergency wand signals, and fatigue reduces mishap risk."
  },

  // ===================== 2. AIRCRAFT HANDLING (6) =====================
  {
    id: "ah-1",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which jersey color identifies Aircraft Directors, Landing Signalmen Enlisted (LSEs), and Aircraft Handling Officers on the flight deck?",
    options: [
      "Blue",
      "Yellow",
      "Green",
      "White"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Yellow jerseys identify directors, LSEs, and handling/catapult/arresting gear officers. Blue is plane handlers/chocks & chains; Green is catapult/AG/maintenance/hook runners; White is safety/medical/QA."
  },
  {
    id: "ah-2",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Upon discovering a tie-down chain with a hairline crack in the hook during worsening sea states, which action complies with aircraft securing standards?",
    options: [
      "Downgrade the chain to an auxiliary tie-down point until the next in-port period",
      "Leave the chain installed under reduced tension until a backup unit is staged",
      "Tag and remove the chain from service immediately, replace it, and document",
      "Swap the chain to a lighter airframe inside the hangar bay for temporary use"
    ],
    answer: 2,
    ref: "NAVAIR 17-1-537 (WP 005 00–009 00)",
    rationale: "Defective restraining devices must never remain in service on any aircraft or deck location. Pull and tag immediately, replace with a serviceable unit, and inspect adjacent gear."
  },
  {
    id: "ah-3",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a hangar bay aircraft repositioning move, which combination of controls serves as the primary safeguard against structural collisions?",
    options: [
      "High-speed towing to minimize transit time and open hangar doors for visibility",
      "Briefed wing/tail walkers with whistles, clear route plan, and positive stop control",
      "Auxiliary tractor mirrors, unbriefed plane handlers, and rear-facing tow orientation",
      "Single plane director positioned aft of the tractor with dimmed bay lighting"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Controlled towing speed, clear route planning, properly positioned wing/tail walkers with whistles, and positive stop authority prevent tight hangar bay strikes."
  },
  {
    id: "ah-4",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which technical manual on the January 2027 bibliography governs the A/S32A-49 shipboard tow tractor and GSU-383/E ballast plate?",
    options: [
      "NAVAIR 17-1-537 (WP 005 00)",
      "NAVAIR 19-1-163 (WP 003 00)",
      "NAVAIR 00-80T-96 (WP 005 00)",
      "NAVAIR 51-5-31 (WP 004 00)"
    ],
    answer: 1,
    ref: "NAVAIR 19-1-163 (WP 003 00) — missing from local archive",
    rationale: "NAVAIR 19-1-163 (2023), Work Package 003 00 covers intermediate maintenance/operation of the A/S32A-49 (STT50 TEC GPMM) tow tractor and GSU-383/E ballast plate."
  },
  {
    id: "ah-5",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When heavy weather is forecast while underway, which aircraft securing condition requires the highest chain count and supervisor verification?",
    options: [
      "Initial tie-down condition with supplemental nose-wheel chocks",
      "Permanent / heavy-weather tie-down per aircraft securing diagram",
      "Transit tie-down condition with parking brake set and flaps down",
      "Maintenance tie-down condition on lowered deck-edge elevators"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537",
    rationale: "NAVAIR 17-1-537 establishes increasing securing conditions (initial, permanent, heavy weather). Supervisors verify exact point counts, opposing angles, and tensioning per diagram."
  },
  {
    id: "ah-6",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which prerequisite applies to all Navy support equipment (SE) operators prior to operating tow tractors or handling gear on deck?",
    options: [
      "Minimum paygrade of E-5 regardless of local licensing status",
      "Verbal sign-off from the Work Center Supervisor prior to launch",
      "Current equipment-specific license and pre-operational safety check",
      "Previous deployment experience on any shipboard vehicle platform"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-96 (WP 005 00)",
    rationale: "Under NAVAIR 00-80T-96, SE operators must hold valid licenses/qualifications for the specific equipment and perform documented pre-use safety inspections regardless of rank."
  },

  // ===================== 3. FIREFIGHTING PROCEDURES (AFLOAT) (6) =====================
  {
    id: "ff-1",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which fire class involves energized electrical equipment, and which agent is preferred initially prior to verifying power is secured?",
    options: [
      "Class A; low-velocity seawater fog",
      "Class B; straight-stream AFFF solution",
      "Class C; non-conductive CO2 or clean agent",
      "Class D; dry chemical PKP application"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1 Sec 1 (Rev 17)",
    rationale: "Class C fires involve energized electrical equipment. De-energize power whenever feasible and apply non-conductive agents (CO2/clean agent) first; PKP damages electronics."
  },
  {
    id: "ff-2",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary extinguishing mechanism of Aqueous Film-Forming Foam (AFFF) applied to a Class B jet-fuel fire?",
    options: [
      "Interrupting the chemical chain reaction without surface cooling",
      "Forming a vapor-sealing aqueous film while cooling the fuel surface",
      "Displacing ambient oxygen across open exterior weather decks",
      "Absorbing radiant heat strictly through solid-stream agitation"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "AFFF forms a rapid-spreading aqueous film that suppresses flammable vapors and separates fuel from oxygen, while its water content cools the fuel and hot metal."
  },
  {
    id: "ff-3",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "In a twin-agent flight deck attack combining Purple-K Powder (PKP) and AFFF, what is each agent's specific tactical role?",
    options: [
      "PKP cools hot brakes and fuselage; AFFF sweeps airborne debris clear",
      "PKP provides rapid flame knockdown; AFFF seals vapors and prevents reflash",
      "PKP forms the long-term vapor blanket; AFFF initiates chemical knockdown",
      "PKP secures electrical arcs; AFFF replaces SCBA protection on scene"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "PKP interrupts the combustion chain reaction for rapid initial knockdown, while AFFF cools the surface and lays down a vapor-suppressing blanket to prevent reignition."
  },
  {
    id: "ff-4",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which primary technical scope explains why NSTM Chapter 634 (Deck Coverings, General) is included on the ABH E-7 bibliography?",
    options: [
      "Arresting wire lubrication intervals and deck-sheave alignment limits",
      "Deck coating traction, FOD durability, and shipboard fire-safety properties",
      "Shore-based runway edge marking pigments and threshold lighting spacing",
      "Hazardous air cargo tie-down ratios and pallet compatibility charts"
    ],
    answer: 1,
    ref: "NSTM 634 Vol 1 (Rev 4)",
    rationale: "Flight and hangar deck coverings/nonskid condition directly affect aircraft traction, crew footing, FOD generation, and shipboard fire/smoke compliance."
  },
  {
    id: "ff-5",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why must direct solid-stream water be avoided on a burning Class D (combustible metal) aircraft component fire?",
    options: [
      "Solid water streams instantly insulate the metal and trap residual heat",
      "High-temperature metal reacts with water, releasing explosive hydrogen gas",
      "Seawater converts Class D metal combustion directly into Class C hazards",
      "Solid streams dilute AFFF proportioning inside nearby shipboard tanks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / NSTM 555 Vol 1 (Rev 17)",
    rationale: "Burning metals like magnesium or titanium can dissociate water into hydrogen and oxygen at extreme temperatures, causing violent flare-ups and molten spatter."
  },
  {
    id: "ff-6",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When grading a shipboard flight deck fire drill, which performance sequence should an ABHC prioritize first during evaluation?",
    options: [
      "Total elapsed time to extinguish before reviewing PPE straps or comms",
      "PPE/SCBA integrity, safe approach angle, agent selection, and comms",
      "Total foam volume expended followed by rapid stowage of hose lines",
      "Individual hoseman stamina scored separately from team accountability"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Precision and safety come before speed: disciplined PPE/SCBA checks, upwind approach, proper agent choice, and clear command-and-control build safe combat habits."
  },

  // ===================== 4. AIRCRAFT RESCUE PROCEDURES (6) =====================
  {
    id: "ar-1",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Which publication provides aircraft-specific diagrams for canopy release, ejection seat safing pins, battery disconnects, and forcible cut-in zones?",
    options: [
      "NAVAIR 00-80R-14",
      "NAVAIR 00-80R-14-1",
      "NAVAIR 00-80R-19",
      "NAVAIR 00-80R-20"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "NAVAIR 00-80R-14-1 is the Emergency Rescue Information Manual containing type-model-series diagrams for canopy entry, seat safing, and hazard locations."
  },
  {
    id: "ar-2",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Unless fire, terrain, or ordnance dictate otherwise, which approach direction is preferred when moving toward a mishap aircraft for rescue?",
    options: [
      "Downwind along the smoke plume to minimize radiant glare",
      "Aft of the tailpipe at a shallow angle beneath the fuselage",
      "Upwind and clear of intakes, exhausts, rotors, and weapon arcs",
      "Perpendicular to the wing station directly beside main landing gear"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "An upwind approach pushes heat, flame, and toxic smoke away from the rescue team while staying clear of propulsion, rotor, and ordnance hazards."
  },
  {
    id: "ar-3",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During an aircraft hot-brake emergency, which approach sector protects rescue personnel from exploding wheel-rim fragments?",
    options: [
      "Directly outboard of the main wheel face behind a handheld shield",
      "Fore or aft angles relative to the wheel assembly at a safe standoff",
      "Directly inboard between the wheel rim and main gear strut door",
      "Any lateral angle once the fuselage skin stops visibly smoking"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Overheated tires/wheels can burst violently, projecting rim fragments laterally out the wheel sides. Approach strictly from fore or aft angles."
  },
  {
    id: "ar-4",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Before a rescuer leans into an ejection-seat cockpit to extract aircrew, which safety step must be completed whenever accessible?",
    options: [
      "Verify landing gear downlock pins are installed on both main struts",
      "Confirm auxiliary power unit is shut off from the exterior aft panel",
      "Install/verify ejection seat safety pins per 00-80R-14-1 diagrams",
      "Confirm canopy explosive actuators are primed for secondary release"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Unpinned ejection seats can fire during extraction, causing fatal injury to both aircrew and rescuer. Always safe/pin per aircraft rescue diagram."
  },
  {
    id: "ar-5",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When approaching a helicopter for rescue while main rotors are still turning or spooling down, which procedure is safest?",
    options: [
      "Approach from aft of the tail boom to remain clear of downwash",
      "Approach low within pilot's forward view, clear of rotor arcs",
      "Hold rescue tools vertically to signal visibility to the aircrew",
      "Approach directly from the downhill slope during high deck winds"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80T-106",
    rationale: "Spinning/spooling blades droop unpredictably in wind gusts and tail rotors are nearly invisible. Stay low, carry tools horizontally, and enter in the pilot's forward field of view."
  },
  {
    id: "ar-6",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During an actual flight deck aircraft emergency, which action best reflects the Flight Deck Chief's primary scene responsibility?",
    options: [
      "Take over the primary nozzle position to direct foam placement personally",
      "Coordinate Air Boss/Handler/Medical, enforce accountability, cover rescue path",
      "Begin clearing debris patterns immediately before Safety inspects the deck",
      "Remain inside Flight Deck Control to complete the draft mishap narrative"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80T-120",
    rationale: "An E-7 maintains command presence: ensuring personnel accountability, continuous backup hose protection for rescuers, coordinated triage/extraction, and comms with Control/Medical."
  },

  // ===================== 5. AIRCRAFT SALVAGE PROCEDURES (6) =====================
  {
    id: "as-1",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Which pairing correctly identifies the Navy NATOPS manuals for afloat versus ashore aircraft salvage operations?",
    options: [
      "00-80R-14 (Afloat) and 00-80R-14-1 (Ashore)",
      "00-80R-19 (Afloat) and 00-80R-20 (Ashore)",
      "00-80T-105 (Afloat) and 00-80T-126 (Ashore)",
      "00-80R-20 (Afloat) and 00-80R-19 (Ashore)"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 & NAVAIR 00-80R-20",
    rationale: "NAVAIR 00-80R-19 covers Crash & Salvage Operations Afloat; NAVAIR 00-80R-20 covers Aircraft Salvage Operations Ashore."
  },
  {
    id: "as-2",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Once fire is extinguished and personnel are clear, what coordination step precedes non-emergency salvage movement of a mishap aircraft?",
    options: [
      "Confirm the aircraft fuel tanks are topped off to stabilize center of gravity",
      "Coordinate with Safety Officer / Mishap Board to preserve scene evidence",
      "Return cockpit switches and throttles to neutral before taking photographs",
      "Conduct a full FOD sweep that removes fractured parts prior to documentation"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Unless an urgent operational danger requires immediate deck/runway clearing, preserve wreckage and switch positions until Safety/AMB coordinates documentation."
  },
  {
    id: "as-3",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Before initiating a shipboard crane lift of a damaged aircraft, which rigging verification is most critical?",
    options: [
      "Estimate empty book weight only so the crane boom stays within reach",
      "Attach lift straps to flight control surfaces to avoid fuselage skin",
      "Verify crane/sling SWL exceeds actual damaged weight including trapped fluids",
      "Stage two spotters beneath the fuselage to guide landing gear alignment"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-19",
    rationale: "Salvaged aircraft can weigh significantly more than empty weight due to trapped firefighting water, foam, or fuel. Verify SWL, pre-inspect gear, and keep everyone clear of suspended loads."
  },
  {
    id: "as-4",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "When planning movement of a crippled aircraft with sheared or collapsed landing gear, what should the salvage team assess first?",
    options: [
      "Whether nosewheel steering can be bypassed for standard high-speed towing",
      "Composite/fluid/ordnance hazards, updated CG, and approved lifting method",
      "Exterior livery touch-up requirements and hangar bay door paint clearances",
      "Whether an adjacent aircraft can share the same deck padeye during lifting"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Damaged aircraft expose sharp composites, fluids, pressurized vessels, or armed systems. Assess hazards, PPE, shifted CG, and approved dollies/slings before moving."
  },
  {
    id: "as-5",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "During shipboard crash crane salvage operations, who is authorized to direct lift movements to the crane operator?",
    options: [
      "Any petty officer standing inside the elevator pit with a whistle",
      "One designated, qualified rigger/signalman using standard crane signals",
      "The senior pilot involved in the incident via cockpit hand signals",
      "All wing walkers simultaneously over the open flight deck radio net"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Only ONE designated signalman directs the operator to prevent conflicting commands. Anyone may call an emergency stop, and lost visual/radio contact halts motion."
  },
  {
    id: "as-6",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why do burned or fractured advanced composite aircraft structures require heightened PPE during post-crash salvage?",
    options: [
      "Shattered composite layers become conductive and discharge static arcs",
      "Damaged fibers release hazardous inhalable particles and skin irritants",
      "Wet composites expand rapidly and destabilize adjacent steel bulkheads",
      "Exposed carbon resin neutralizes AFFF foam blankets immediately on contact"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80R-19 / 00-80R-20",
    rationale: "Fractured/burned carbon composites generate microscopic sharp fibers and toxic decomposition products, requiring respiratory/dermal PPE and dust containment."
  },

  // ===================== 6. SHORE-BASED OPS & AIR TERMINAL PROC (7) =====================
  {
    id: "sa-1",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which manual and work package on the January 2027 bib establish general requirements for shore-based airfield marking and lighting?",
    options: [
      "NAVAIR 51-5-31, WP 003 00",
      "NAVAIR 51-50AAA-2 (Chg-3), WP 003 13",
      "VLA-GSB-8-RT, Section 4",
      "OPNAVINST 4660.3B, Chapter 2"
    ],
    answer: 1,
    ref: "NAVAIR 51-50AAA-2 (with Change-3), WP 003 13",
    rationale: "NAVAIR 51-50AAA-2 (with Change-3), WP 003 13 covers shore-based airfield marking and lighting."
  },
  {
    id: "sa-2",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which publication and work packages govern the E28 Emergency Runway Arresting Gear listed on the January 2027 bibliography?",
    options: [
      "NAVAIR 17-1-537, WP 005 00 and 006 00",
      "NAVAIR 19-1-163, WP 003 00 and 005 00",
      "NAVAIR 51-5-31 (2020), WP 003 00 and 004 00",
      "NAVAIR 51-50AAA-2, WP 003 13 and 004 00"
    ],
    answer: 2,
    ref: "NAVAIR 51-5-31 (2020), WP 003 00 & 004 00 — missing from local archive",
    rationale: "NAVAIR 51-5-31 (2020), Work Packages 003 00 and 004 00 cover the E28 Emergency Runway Arresting Gear."
  },
  {
    id: "sa-3",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which directive establishes U.S. Navy Air Terminal Procedures covering passenger/cargo handling, baggage, mail, and MEDEVAC?",
    options: [
      "OPNAVINST 5100.19F",
      "OPNAV M-5100.23",
      "OPNAVINST 4660.3B",
      "NAVSEAINST 4790.8D"
    ],
    answer: 2,
    ref: "OPNAVINST 4660.3B",
    rationale: "OPNAVINST 4660.3B (22 Mar 2019) is the primary instruction governing Navy Air Terminal Procedures."
  },
  {
    id: "sa-4",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Which color pairing correctly distinguishes standard shore-based runway edge lights from taxiway edge lights?",
    options: [
      "Runway edge: Blue; Taxiway edge: White (amber in caution zones)",
      "Runway edge: White (yellow in caution zones); Taxiway edge: Blue",
      "Runway edge: Green; Taxiway edge: Amber throughout the apron",
      "Runway edge: Red on both sides; Taxiway edge: Alternating white"
    ],
    answer: 1,
    ref: "NAVAIR 51-50AAA-2",
    rationale: "Runway edge lights are white (yellow/amber in the final caution zone on instrument runways), while taxiway edge lights are blue."
  },
  {
    id: "sa-5",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Prior to clearing hazardous cargo (HAZMAT) aboard an aircraft at a Navy air terminal, which verification package is mandatory?",
    options: [
      "Customs clearance sticker, verbal crew notice, and baggage claim ticket",
      "Certified declaration, compliant labeling, segregation, weight/balance, PIC notice",
      "Temporary pallet wrap, manifest estimate, and destination gate assignment",
      "Airfield vehicle escort pass, weather brief, and passenger seating chart"
    ],
    answer: 1,
    ref: "OPNAVINST 4660.3B",
    rationale: "HAZMAT air transport requires certified declarations, compliant packaging/labeling, compatibility segregation, weight/balance limits, and pilot-in-command notification."
  },
  {
    id: "sa-6",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Immediately following an aircraft hook engagement on an ashore E28 arresting gear system, which sequence restores the runway safely?",
    options: [
      "Reset the energy absorber first, reopen the runway, then inspect tape wear",
      "Retract/reset per checklist, inspect pendant/tape/anchors, coordinate with Tower",
      "Leave the pendant rigged across the runway and log engagement hours later",
      "De-tension anchors, notify maintenance control, and skip FOD walkdown"
    ],
    answer: 1,
    ref: "NAVAIR 51-5-31",
    rationale: "Every arrestment requires thorough post-engagement inspection of pendant, tape, and anchors plus reset per checklist before reporting status back to Tower/Airfield Ops."
  },
  {
    id: "sa-7",
    topic: "shore-air-terminal",
    level: "E-7",
    question: "Under OPNAVINST 4660.3B, who designates the Air Terminal Officer (ATO) to manage air terminal functions at a naval installation?",
    options: [
      "The embarked Air Wing Commander on deployment rotation",
      "The installation Commanding Officer (primary or collateral duty)",
      "The regional NAVFAC airfield engineering division director",
      "The senior qualified passenger manifested on the outbound flight"
    ],
    answer: 1,
    ref: "OPNAVINST 4660.3B (p. 2, Sec 5a)",
    rationale: "Installation Commanding Officers designate an Air Terminal Officer (officer, enlisted, or civilian) as a primary or collateral duty to manage air terminal functions."
  },

  // ===================== 7. MAINTENANCE, MATERIAL & MANAGEMENT / SAFETY (7) =====================
  {
    id: "mm-1",
    topic: "mmm-safety",
    level: "E-7",
    question: "Which directive is the Ships' Maintenance and Material Management (3-M) Manual listed on the January 2027 ABH E-7 bibliography?",
    options: [
      "OPNAVINST 4790.4F",
      "NAVSEAINST 4790.8D",
      "OPNAVINST 5100.19F",
      "OPNAV M-5100.23"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "NAVSEAINST 4790.8D (17 Jun 2021) is the Ship's 3-M Manual (procedures for PMS, spot checks, CSMP). OPNAVINST 4790.4F is higher-level 3-M Policy."
  },
  {
    id: "mm-2",
    topic: "mmm-safety",
    level: "E-7",
    question: "What is the primary leadership objective of a Chief Petty Officer conducting a 3-M PMS spot check?",
    options: [
      "Verify accurate SKED signatures in the office prior to the weekly briefing",
      "Identify minor clerical errors to establish formal counseling documentation",
      "Validate safe MRC execution, tools, PPE, tags, and sailor proficiency",
      "Consolidate overdue monthly checks onto a single deferred work request"
    ],
    answer: 2,
    ref: "NAVSEAINST 4790.8D",
    rationale: "Spot checks validate material readiness, safe MRC execution, proper tools/PPE/tag-outs, and sailor understanding while mentoring the team."
  },
  {
    id: "mm-3",
    topic: "mmm-safety",
    level: "E-7",
    question: "How do OPNAVINST 5100.19F and OPNAV M-5100.23 differ in scope on the ABH E-7 bibliography?",
    options: [
      "5100.19F covers Forces Afloat (Sec A, B, D); M-5100.23 covers Navy SOH (Ch 4)",
      "5100.19F covers shore airfields only; M-5100.23 covers submarines exclusively",
      "5100.19F sets PMS scheduling rules; M-5100.23 sets hazardous cargo labeling",
      "5100.19F supersedes M-5100.23 across both afloat and shore installations"
    ],
    answer: 0,
    ref: "OPNAVINST 5100.19F (Sec A, B, D) & OPNAV M-5100.23 (Ch 4)",
    rationale: "OPNAVINST 5100.19F governs Navy SOH for Forces Afloat; OPNAV M-5100.23 (with Change-3, Ch 4) governs the broader/ashore Navy SOH program."
  },
  {
    id: "mm-4",
    topic: "mmm-safety",
    level: "E-7",
    question: "Which 3-M database records and tracks shipboard equipment deficiencies requiring parts, deferred repair, or off-ship/IMA support?",
    options: [
      "Monthly Maintenance Plan (MMP)",
      "Current Ship's Maintenance Project (CSMP)",
      "Feedback Report (FBR) Archive",
      "Quarterly Spot-Check Summary Log"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "The CSMP is the centralized 3-M record for tracking deferred maintenance, material deficiencies, and repair actions across shipboard work centers."
  },
  {
    id: "mm-5",
    topic: "mmm-safety",
    level: "E-7",
    question: "Within the Navy SOH Hierarchy of Controls, which pairing correctly lists the MOST effective control and the LAST line of defense?",
    options: [
      "Most effective: Engineering controls; Last line: Administrative procedures",
      "Most effective: Elimination/Substitution; Last line: Personal Protective Equipment",
      "Most effective: Personal Protective Equipment; Last line: Administrative controls",
      "Most effective: Administrative warnings; Last line: Elimination/Substitution"
    ],
    answer: 1,
    ref: "OPNAVINST 5100.19F / OPNAV M-5100.23",
    rationale: "Elimination/Substitution is most effective, followed by Engineering Controls and Administrative Controls; PPE is essential but is the last line of defense."
  },
  {
    id: "mm-6",
    topic: "mmm-safety",
    level: "E-7",
    question: "When a work center accumulates overdue PMS checks due to operational tempo and missing parts, which LCPO action upholds 3-M integrity?",
    options: [
      "Close low-risk checks as accomplished and track replacement parts informally",
      "Prioritize safety-critical checks, document true deferrals/CASREPs, expedite parts",
      "Reassign overdue checks to next quarter without entering formal justifications",
      "Remove the affected equipment from the divisional check schedule temporarily"
    ],
    answer: 1,
    ref: "NAVSEAINST 4790.8D",
    rationale: "Integrity in 3-M is non-negotiable. Prioritize safety-critical maintenance, report truthfully via deferrals/CSMP/CASREPs, and drive supply resolution."
  },
  {
    id: "mm-7",
    topic: "mmm-safety",
    level: "E-7",
    question: "In the base OPNAV M-5100.23 Navy Safety and Occupational Health Manual, what is the primary subject of Chapter 4?",
    options: [
      "Personal Protective Equipment Standards and Fit Testing",
      "Hazard Abatement, Inspections, and Deficiency Tracking",
      "Safety and Occupational Health Councils and Committees",
      "Radiation Safety and Non-Ionizing Exposure Controls"
    ],
    answer: 2,
    ref: "OPNAV M-5100.23 (Ch 4 — verify Change-3)",
    rationale: "Chapter 4 of the base OPNAV M-5100.23 manual addresses SOH Councils and Committees. Always double-check against Change-3 once verified."
  }
];
