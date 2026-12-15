// Expanded E-7 (ABHC) Question Pack 2: Firefighting Afloat (25) + Rescue (14) + Salvage (14) = 53 new questions
// Original Chief-level supervisory/technical items — zero CUI or verbatim restricted text.

window.ABHC_QUESTIONS = (window.ABHC_QUESTIONS || []).concat([
  // ===================== FIREFIGHTING AFLOAT (ff-7 to ff-31) =====================
  {
    id: "ff-7",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What are the three elements of the classic Fire Triangle (plus the fourth element in the Fire Tetrahedron)?",
    options: [
      "Fuel, oxygen, ignition source (plus ambient pressure)",
      "Fuel, oxidizer, radiant flash (plus smoke layering)",
      "Fuel, oxygen, heat (plus chemical chain reaction)",
      "Vapor, oxygen, friction (plus sustained draft flow)"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "Removing fuel, oxygen, or heat — or interrupting the chemical chain reaction (e.g., PKP) — extinguishes fire."
  },
  {
    id: "ff-8",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which heat-transfer mechanism spreads fire through heated steel bulkheads and decks to adjacent ship compartments?",
    options: [
      "Convection",
      "Radiation",
      "Sublimation",
      "Conduction"
    ],
    answer: 3,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "Conduction transfers heat directly through solid ship structures, which is why boundary cooling is critical to prevent secondary fires."
  },
  {
    id: "ff-9",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary tactical difference between a solid/straight water stream and a water fog pattern during aircraft firefighting?",
    options: [
      "Straight stream gives reach and penetration; wide fog provides rapid heat absorption, smoke control, and a thermal shield for the team",
      "Straight stream absorbs heat faster via droplet surface area; wide fog provides maximum reach and deep penetration into cabin cavities",
      "Straight stream is reserved exclusively for Class C electrical fires; wide fog is required for initial knockdown of deep-seated embers",
      "Straight stream minimizes steam conversion during interior entry; wide fog concentrates flow pressure to push burning debris overboard"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Water fog creates massive surface area for rapid steam/heat absorption and shields the nozzle team, while straight stream offers reach and penetration for overhaul."
  },
  {
    id: "ff-10",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why is 'overhaul' required after initial knockdown of a Class A or aircraft cabin fire?",
    options: [
      "To verify remaining firemain pressure and restore hose reels to operational standby",
      "To expose and extinguish hidden embers, insulation, or hotspots that could cause reflash",
      "To document post-casualty structural loss for the Aviation Mishap Board before egress",
      "To establish mechanical ventilation pathways and complete initial atmospheric gas testing"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Unchecked smoldering materials inside panels, seats, or cargo frequently reignite once the initial extinguishing blanket dissipates."
  },
  {
    id: "ff-11",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During a twin-agent attack (PKP + AFFF) on a pool fuel fire, what happens if the PKP operator blasts straight down into the fuel pool?",
    options: [
      "It accelerates vapor cooling by mixing dry chemical directly into the upper fuel layer",
      "It creates a temporary vapor seal across the center while leaving the outer rim unextinguished",
      "It dissipates powder prematurely in the rising thermal column before reaching the base of flames",
      "It splashes burning fuel outward and spreads the fire; sweep horizontally above the base"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Aiming dry chemical horizontally across the base of the flames avoids splashing burning fuel and maximizes flame-knockdown coverage."
  },
  {
    id: "ff-12",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the key tactical drawback of relying solely on Purple-K Powder (PKP) for a large jet-fuel fire?",
    options: [
      "PKP provides rapid flame knockdown but no cooling or vapor seal, leaving high reflash risk",
      "PKP cools hot metal effectively but breaks down any previously applied AFFF foam blanket",
      "PKP conducts electrical current along energized airframe harnesses during twin-agent attacks",
      "PKP requires enclosed spaces to maintain agent concentration long enough to interrupt flames"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Always back up PKP knockdown with AFFF blanket/cooling so hot aircraft components do not reignite lingering fuel vapors."
  },
  {
    id: "ff-13",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary hazard of using a carbon dioxide (CO2) portable extinguisher inside an unventilated, confined space?",
    options: [
      "CO2 reacts exothermically with energized Class C insulation and accelerates secondary ignition",
      "CO2 generates dense caustic vapors that corrode adjacent optical sensors and switchboard contacts",
      "CO2 displaces oxygen and causes rapid asphyxiation; ventilate and monitor before re-entry",
      "CO2 leaves an electrically conductive frost layer across damp bulkheads and deck gratings"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "CO2 is clean and non-conductive, making it great for electronics, but it creates an oxygen-deficient atmosphere in tight spaces."
  },
  {
    id: "ff-14",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why should firefighters establish a 'desmoking' / ventilation plan only in coordination with the On-Scene Leader / DCC once a shipboard fire is controlled?",
    options: [
      "Early hatch opening can drop interior steam pressure too quickly and leave Class A surfaces overheated",
      "Opening hatches too early supplies oxygen and can reignite a starved fire or spread toxic smoke below",
      "Unscheduled exhaust fan operation overloads emergency switchboards during casualty power alignment",
      "Premature ventilation interferes with fixed CO2 discharge timers installed on adjacent main-space boundaries"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "Uncontrolled ventilation feeds oxygen to smoldering fires (risking backdraft/reflash) and fouls escape routes."
  },
  {
    id: "ff-15",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "On a CV/CVN or LHA/LHD flight deck, why are washdown/countermeasure or flight deck AFFF deluge systems periodically tested and inspected under 3-M?",
    options: [
      "To verify immediate, uniform spray coverage, proper proportioning, and valve readiness for fuel fires",
      "To flush residual jet fuel and salt deposits from deck scuppers before high-tempo flight ops",
      "To calibrate shipboard firemain relief valves and reduce water-hammer loads on hangar risers",
      "To confirm auxiliary seawater pump discharge pressure meets potable evaporator feed requirements"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14 / NAVSEAINST 4790.8D",
    rationale: "Fixed AFFF/sprinkler systems are a ship's primary large-area defense; clogged nozzles or stuck valves degrade survivability."
  },
  {
    id: "ff-16",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When checking a hose team's positioning on a burning flight deck aircraft, why should two attack teams avoid standing directly opposite each other across the fire?",
    options: [
      "Opposing streams create hydraulic pressure surges that stall inline AFFF eductor proportioners",
      "Opposing angles cross visual hand-signal lines between the On-Scene Leader and Primary Fly",
      "Opposing streams push flame, heat, and toxic gases directly onto the opposite team",
      "Opposing fog patterns strip the vapor blanket along the center line and expose liquid fuel"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Opposing streams drive heat, steam, and fire directly into the opposite team's face and risk knocking rescuers down. Coordinate converging/flanking angles upwind."
  },
  {
    id: "ff-17",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What does a 'rewalk' or thermal check accomplish after declaring a flight deck or hangar fire extinguished?",
    options: [
      "Verifies AFFF proportioning ratios remained within tolerance across each hose reel station",
      "Documents structural impact marks and fluid levels for the Aviation Mishap Board package",
      "Confirms boundarymen have secured all cooling lines and restored adjacent compartment lighting",
      "Detects hidden hot spots in tanks, wheel wells, or cavities before sudden reignition occurs"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Sustained fire watch and temperature monitoring catch hidden reflash sources before the crew stands down."
  },
  {
    id: "ff-18",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is a firefighter's FIRST action if their SCBA low-air alarm activates during an active shipboard firefighting evolution?",
    options: [
      "Switch immediately to bypass airflow mode and continue overhaul until nozzle relief arrives",
      "Notify the team leader and exit the hazard area together with a buddy via established egress",
      "Hold position on the hoseline and request a spare cylinder be carried inside the compartment",
      "Signal the hose-tender to shut down the line so the team can advance backward quickly"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Low-air alarms signal reserve breathing time for safe exit — never solo-work or push past reserve air."
  },
  {
    id: "ff-19",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is 'flashover' vs. 'backdraft' as critical fire behavior hazards every Chief must recognize?",
    options: [
      "Flashover is ignition of all exposed combustibles in a superheated space; backdraft is explosion from sudden air entry into an oxygen-starved space",
      "Flashover is explosive ignition after forced ventilation of cold smoke; backdraft is steady rollover of unburned gases across an overhead bulkhead",
      "Flashover occurs exclusively in pressurized fuel-mist clouds; backdraft occurs when cooling water breaks down an active AFFF foam blanket on steel decks",
      "Flashover is reignition of smoldering Class A embers during overhaul; backdraft is rapid vapor flash along a vertical shaft fed by open scuppers"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "Recognizing rising heat, pulsing smoke, or darkened windows saves interior firefighting teams from deadly rapid fire progression."
  },
  {
    id: "ff-20",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why does `NSTM 634` (Deck Coverings, General) require proper surface prep and approved coating systems on flight/hangar decks?",
    options: [
      "To standardize radar-absorbing reflectivity across launch and recovery landing spots",
      "To simplify post-deployment stripping so decks can be recoated rapidly during short pierside availabilities",
      "To maintain non-skid traction, corrosion protection, chemical resistance, and flame/smoke safety compliance",
      "To eliminate routine 3-M deck inspections by preventing localized thermal blistering under engine exhaust"
    ],
    answer: 2,
    ref: "NSTM 634 Vol 1, Rev 4",
    rationale: "Worn or improper coatings undermine aircraft braking, handler footing, FOD control, and fire/smoke compliance."
  },
  {
    id: "ff-21",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When battling an aircraft fire involving live ordnance or chaff/flares, what critical defensive principle must the Chief enforce?",
    options: [
      "Shift from cooling water to dry chemical exclusively to prevent thermal shock across weapon casings",
      "Keep all available crewmen close to the fuselage to complete rapid manual weapon jettison during knockdown",
      "Prioritize interior cockpit overhaul before clearing adjacent stations or notifying flight-deck command",
      "Maintain safe cooling distance, use shielding, clear non-essential crew, and report ordnance status"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Cook-off risk escalates rapidly with heat exposure. Early ordnance notification, cooling from safe cover/distance, and strict headcount save lives."
  },
  {
    id: "ff-22",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why should firefighters avoid stepping on or over energized electrical cables lying on a wet flight or hangar deck during casualty response?",
    options: [
      "Foot traffic damages protective sheathing and interferes with casualty power tracing teams",
      "Damaged insulation with seawater/AFFF creates an electrocution hazard until power is secured",
      "Contact with wet deck coatings creates static discharge capable of igniting residual PKP",
      "Compression on energized lines trips remote breaker relays required for firemain pumps"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Seawater and foam are conductive. Isolate electrical power quickly and respect downed energized lines."
  },
  {
    id: "ff-23",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During a shipboard hangar bay fire drill, what role does the 'Boundaryman' perform?",
    options: [
      "Controls access at the hangar bay doors and records personnel entry times on the staging log",
      "Monitors, cools, and clears combustibles on adjacent bulkheads and decks against conduction",
      "Operates the portable dewatering eductor to prevent free-surface effect from firefighting water",
      "Coordinates ventilation alignment and gas-free testing directly with Damage Control Central"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "Boundary cooling and inspection keep a single-space fire from turning into a multi-compartment casualty."
  },
  {
    id: "ff-24",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why is proper AFFF hose-team flushing/refilling after an exercise important for material readiness?",
    options: [
      "Residual foam or saltwater inside lines causes corrosion, gumming, and valve failure",
      "Residual seawater accelerates hydrostatic pressure decay inside fabric jacket liners",
      "Refilling immediately prevents proportioner air-locks from developing in dry risers",
      "Flushing neutralizes static buildup accumulated inside nozzles during foam discharge"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14 / NAVSEAINST 4790.8D",
    rationale: "Restoring equipment to full operational readiness—flushing, drying, inspecting, and refilling—ensures zero lag during the next real emergency."
  },
  {
    id: "ff-25",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary respiratory protection concern during smoke exposure after an aircraft composite/plastics/JP-5 fire?",
    options: [
      "Elevated ambient nitrogen reduces oxygen below 16 percent only while open flames remain active",
      "Fine JP-5 mist acts as a mechanical irritant but poses minimal systemic risk after knockdown",
      "Toxic gases and fine particulates persist during overhaul; keep SCBA on until gas-free",
      "Carbon fiber dust settles completely once water fog wets the immediate deck surface"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Modern aircraft materials produce lethal toxic byproducts long after flames drop. Keep respiratory PPE on until gas-free/safe."
  },
  {
    id: "ff-26",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When establishing a firefighting attack on a running fuel fire (flowing fuel on deck), where should foam/PKP application begin?",
    options: [
      "At the farthest downwind pooling edge so rising steam pushes vapors away from the primary leak",
      "Across the center of the flowing stream using a straight pattern to sever the flame front",
      "At the deck scupper openings first to prevent fuel ignition inside lower drainage piping",
      "Control the leak source if feasible; work upwind from the high edge and maintain vapor seal"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Stopping or isolating flowing fuel limits the hazard while upwind, systematic blanketing knocks down and seals the running spill."
  },
  {
    id: "ff-27",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During a shipboard firefighting casualty, what is the purpose of a formal Personnel Accountability Report (PAR)?",
    options: [
      "To verify firefighting qualification currency before authorizing interior compartment entry",
      "To account for every assigned firefighter and watchstander so none are trapped or injured",
      "To track SCBA cylinder exchange intervals and establish mandatory crew hydration rotations",
      "To document chain-of-command turnover times between the On-Scene Leader and Repair Locker"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / NSTM 555 Rev 17",
    rationale: "Positive accountability ensures no sailor is left behind inside smoke or hazardous zones during high-stress emergencies."
  },
  {
    id: "ff-28",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why must a backup hose team be staged immediately behind or flanking the primary attack/rescue team?",
    options: [
      "To protect the primary team if their hose fails, pressure drops, or the fire flares up",
      "To supply extra AFFF concentrate bottles directly to the forward nozzleman during entry",
      "To establish a secondary communications relay when interior bulkheads block radio traffic",
      "To cool adjacent compartment bulkheads simultaneously before a boundaryman is designated"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "A charged backup line ensures uninterrupted protection and guaranteed egress if the primary nozzle team suffers equipment failure or sudden reflash."
  },
  {
    id: "ff-29",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What common mistake during firefighting drills should an E-7 evaluator immediately coach and correct?",
    options: [
      "Advancing with a charged backup line positioned slightly upwind of the primary entry team",
      "Holding interior entry briefly to confirm SCBA seal checks and comms with the locker",
      "Entering smoke without a charged hose, skipping PPE straps, or omitting reflash watch",
      "Switching from straight stream to narrow fog during overhaul to check concealed hot spots"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Bad habits built in drills show up under real combat stress. Immediate, constructive Chief-level coaching builds muscle memory."
  },
  {
    id: "ff-30",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which jersey color identifies shipboard Crash & Salvage and Firefighting personnel on the flight deck?",
    options: [
      "Yellow",
      "Brown",
      "Purple",
      "Red"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Red jerseys identify crash/salvage, firefighting, ordnance, and EOD personnel."
  },
  {
    id: "ff-31",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "In general shipboard firefighting readiness (NSTM 555), why are firemain isolation valves exercised and maintained regularly?",
    options: [
      "So damaged firemain sections can be isolated quickly while preserving pressure elsewhere",
      "To equalize pressure across potable water headers during pierside maintenance availabilities",
      "To prevent seawater stagnation inside inactive sprinkler risers beneath the hangar deck",
      "To permit rapid draining of main-space bilge piping after heavy firefighting evolutions"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1, Rev 17",
    rationale: "Working isolation valves let DCC/Engineering route around ruptured piping and maintain reliable firefighting pressure."
  },

  // ===================== AIRCRAFT RESCUE (ar-7 to ar-20) =====================
  {
    id: "ar-7",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What is the top priority during the initial phase of an aircraft crash/emergency response?",
    options: [
      "Securing cockpit switch positions and documenting initial impact marks for mishap investigators",
      "Life safety — rescuing trapped or injured aircrew under active firefighting suppression",
      "Isolating hydraulic accumulators and grounding the airframe before establishing a rescue path",
      "Clearing damaged aircraft components off the landing area to reopen recovery operations"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Life safety always comes first; fire suppression clears and protects the rescue path for rapid extraction."
  },
  {
    id: "ar-8",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "If a canopy external emergency release handle fails or is inaccessible during rescue, what reference guides safe forcible entry / cut-in locations?",
    options: [
      "NAVAIR 51-50AAA-2 launch and recovery manual",
      "OPNAVINST 4660.3B aviation material directive",
      "NAVAIR 00-80R-14-1 aircraft-specific diagram",
      "NAVSEAINST 4790.8D maintenance instruction"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "00-80R-14-1 diagrams identify canopy explosives/actuators, cut-in zones, wiring/fuel hazards, and seat safing locations by aircraft type."
  },
  {
    id: "ar-9",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During forcible canopy cutting, what hazard must rescue personnel protect the aircrew inside from?",
    options: [
      "Residual static electricity buildup transferred from the saw frame into cockpit avionics",
      "Acoustic shock exceeding hearing limits during slow pneumatic cutting operations",
      "Depressurization draft caused by removing the primary canopy seal in high wind",
      "Flying acrylic fragments, detonating-cord hazards, sparks near vapors, and sharp edges"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14 / 00-80R-14-1",
    rationale: "Use shields/blankets where possible, watch for miniature detonating cord (MDC) or pressurized actuators, and maintain fire-suppression coverage."
  },
  {
    id: "ar-10",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When extracting a potentially spine-injured pilot from a damaged cockpit, what principle guides movement?",
    options: [
      "With imminent fire/explosion threat, perform rapid extraction; otherwise stabilize spine with Medical",
      "Always remove the flight helmet and oxygen mask before checking for neck tenderness or airflow",
      "Always delay extraction until a rigid backboard is secured regardless of developing fire conditions",
      "Perform a single-rescuer seat-belt lift from behind the headrest to minimize cockpit working time"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Balance speed against spinal protection: rapid drag/extraction for imminent fatal hazard, controlled immobilization when the scene is stabilized."
  },
  {
    id: "ar-11",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should rescue teams establish immediate awareness of an aircraft's external battery/emergency power disconnect location?",
    options: [
      "Disconnecting power automatically releases canopy jettison locks across all tactical aircraft",
      "Securing electrical power reduces post-crash ignition sparks and prevents inadvertent actuation",
      "De-energizing the battery vents pressurized hydraulic accumulators to safe atmospheric pressure",
      "Opening the disconnect grounds residual fuel vapors accumulated inside wing-root cavities"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Isolating electrical power reduces arc/ignition risk near leaking fuel and makes interior rescue safer."
  },
  {
    id: "ar-12",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When approaching a mishap aircraft suspected of carrying pressurized oxygen (LOX/OBOGS) or high-pressure hydraulic accumulators, what should rescuers keep in mind?",
    options: [
      "LOX spills self-extinguish nearby JP-5 pools by rapidly chilling vapors below ignition point",
      "High-pressure accumulators remain safe from rupture as long as hydraulic pumps are secured",
      "Heat can rupture vessels violently and oxygen intensifies fire; maintain cooling and standoff",
      "Directing a straight water stream into leaking oxygen valves stops rapid thermal expansion"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14 / 00-80R-14-1",
    rationale: "Pressurized cylinders can become shrapnel in fires, and leaking oxygen turns minor fuels into explosive combustion."
  },
  {
    id: "ar-13",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What is the correct supervisory rule regarding cockpit switches during a non-urgent post-crash rescue once aircrew are clear?",
    options: [
      "Cycle fuel and ignition switches to the off position even if already confirmed cold and safed",
      "Document all breakers mentally and pull non-essential lighting switches to prevent battery drain",
      "Reset flight control trim switches to neutral before moving the airframe with salvage cranes",
      "Leave switches undisturbed unless needed for safety, to preserve mishap investigation evidence"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14 / 00-80R-19",
    rationale: "Switch positions tell investigators critical facts about what occurred during the emergency; only move what is strictly required for safety."
  },
  {
    id: "ar-14",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should rescue team members verify that hot-brake aircraft wheels are cooled gradually or left to safe perimeter cooling per procedure rather than blasting with a solid cold stream?",
    options: [
      "Sudden thermal shock can crack or shatter overheated rims/brakes, creating lethal projectiles",
      "Solid cold streams accelerate fusible-plug release and cause controlled tire deflation too rapidly",
      "Direct water application increases brake pad glazing and prolongs runway shutdown time",
      "Solid streams scatter hot hydraulic mist into cockpit intakes along the wheel-well path"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Rapid uneven cooling risks catastrophic wheel failure; follow approved fore/aft standoff and fog cooling/fusible-plug procedures."
  },
  {
    id: "ar-15",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During night aircraft rescue, why is portable scene lighting staged upwind/flanking rather than pointed directly into rescuers' or pilots' eyes?",
    options: [
      "Direct lighting interferes with infrared thermal camera readings used during initial overhaul",
      "It preserves visibility of hazards, smoke, and safing pins without blinding the working crew",
      "Downwind placement accelerates heat buildup on portable light housings near fuel vapors",
      "Flanking angles satisfy FAA runway approach lighting separation standards during emergencies"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Glare degrades precision during delicate canopy/seat-pin work and obscures tripping or fuel-spill hazards."
  },
  {
    id: "ar-16",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What immediate risk does an aircraft's fuel-dump mast, wing tank leak, or ruptured bladder create around the rescue path?",
    options: [
      "Fuel pooling rapidly degrades non-skid coating bond strength even without heat exposure",
      "JP-5 fumes displace oxygen immediately across open flight decks during moderate headwinds",
      "Ignitable vapor pools can flash from hot metal or sparks; lay an AFFF blanket over the path",
      "Leaking fuel dissolves synthetic rescue harness webbing within seconds of direct contact"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Blanketing leaking fuel with AFFF suppresses vapors and buys safe working time around the cockpit."
  },
  {
    id: "ar-17",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When coordinating triage and transport of rescued aircrew from a flight deck mishap, who assumes medical care handoff once extracted to a safe staging area?",
    options: [
      "The designated On-Scene Leader (yellow jersey) until flight deck recovery concludes",
      "The assigned squadron maintenance safety chief at the forward island staging spot",
      "The Crash & Salvage team leader after completing initial airway clearance and PAR",
      "Qualified shipboard Medical personnel (white jersey / cross) at a safe staging area"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14 / 00-80T-120",
    rationale: "Rapid handoff from rescue teams to Medical at a safe, upwind staging point keeps rescue crews available for scene hazards and gets patients definitive care fast."
  },
  {
    id: "ar-18",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should Chiefs ensure every member of the rescue crew knows the location and use of seat-harness cutting tools (e.g., harness knife/shears)?",
    options: [
      "Jammed buckles or inverted cockpits require quick, controlled webbing cuts without injury",
      "Standard quick-release buckles cannot be operated while wearing structural firefighting gloves",
      "Cutting harnesses is required before ejection-seat ground safety pins can be installed",
      "Webbing removal is necessary to lower the seat pan for external canopy cutting access"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Seconds matter when smoke fills an inverted or jammed cockpit; familiarized crews cut harnesses cleanly and safely."
  },
  {
    id: "ar-19",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When an aircraft mishap occurs with unknown armament aboard, what first communication protects everyone responding?",
    options: [
      "Wait for visual confirmation of serial numbers before notifying Air Boss or DCC",
      "Announce ordnance presence, confirm safe approach corridors, and request EOD integration",
      "Direct tow crews to reposition the aircraft upwind before announcing weapon status",
      "Suspend fire suppression until ordnance specialists confirm weapon fuzing condition"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Early ordnance awareness prevents walking teams straight across forward-firing arcs or overheating cook-off hazards."
  },
  {
    id: "ar-20",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "After a real-world aircraft emergency rescue concludes, what leadership step helps improve future team performance and crew well-being?",
    options: [
      "Immediately secure the division for the day before documenting equipment deficiencies",
      "Defer lessons-learned review until the formal Aviation Mishap Board releases final findings",
      "Run a structured hotwash covering performance, gear restoration, and crew stress/fatigue",
      "Limit debriefing attendance strictly to officers and the designated On-Scene Leader"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Hotwashes lock in real lessons learned, restore gear readiness, and identify crew members who may need rest or support."
  },

  // ===================== AIRCRAFT SALVAGE (as-7 to as-20) =====================
  {
    id: "as-7",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What is the primary operational difference between afloat salvage (00-80R-19) and ashore salvage (00-80R-20)?",
    options: [
      "Afloat salvage excludes evidence preservation requirements; ashore salvage mandates full debris mapping before lifting",
      "Afloat salvage deals with deck motion, tight space, and shipboard cranes; ashore handles rough terrain and mobile cranes",
      "Afloat salvage permits single-point lifts from wingtips; ashore salvage requires spreader bars on every lift configuration",
      "Afloat salvage falls exclusively under shipyard engineering; ashore salvage is directed solely by the local fire chief"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 & NAVAIR 00-80R-20",
    rationale: "Both emphasize safety, rigging integrity, and evidence preservation, but shipboard pitch/roll and tight deck space create distinct constraints afloat."
  },
  {
    id: "as-8",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Before rigging a sling around a damaged aircraft fuselage, what should the rigger verify to prevent secondary collapse?",
    options: [
      "Engine-bay access doors are latched closed to provide additional load-bearing skin strength",
      "Maximum crane hook height is available to eliminate the need for spreader bars or padding",
      "Approved structural hard points per salvage diagram, plus spreader bars and chafe protection",
      "External fuel tanks remain filled so downward weight stabilizes fuselage balance during hoist"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Lifting outside structural hard points crushes airframe skin, shifts center of gravity, and can drop the aircraft unexpectedly."
  },
  {
    id: "as-9",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What is the purpose of attaching 'tag lines' to a suspended aircraft or heavy wreckage component during crane lifting?",
    options: [
      "To act as secondary load-bearing stays if a primary synthetic web sling shifts or slips",
      "To dampen vertical bounce transmitted from crane hoist brakes during ship pitch and roll",
      "To maintain continuous electrical grounding between the wreckage and the landing surface",
      "To control load rotation and swing safely from a safe distance outside the drop zone"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-19",
    rationale: "Tag lines keep personnel well clear of the suspended load while preventing uncontrolled spinning in wind or ship roll."
  },
  {
    id: "as-10",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why should a damaged aircraft's center of gravity (CG) be reassessed before hoisting or placing it on a salvage dolly?",
    options: [
      "Missing parts, fuel, or trapped water can shift the CG, causing tipping or sudden load shift",
      "Published empty-weight CG figures remain valid only while all landing gear struts are extended",
      "CG calculation is required solely to determine crane boom angle for shipboard stability logs",
      "Reassessing CG allows riggers to omit tag lines whenever the load hangs evenly at rest"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Always plan lifts for the aircraft's *actual damaged* weight distribution — test lift slightly off the deck first to verify balance."
  },
  {
    id: "as-11",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What is a 'test lift' during crane salvage operations?",
    options: [
      "Checking crane hydraulic pressure by hoisting a calibrated steel test block before rigging",
      "Raising the load just a few inches to verify balance, sling tension, brakes, and rigging",
      "Swinging the suspended load 10 degrees laterally to confirm tag-line handler footing and reach",
      "Hoisting to traveling height momentarily to verify clearance over adjacent flight-deck equipment"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "A low test lift catches bad balance, slipping straps, or rigging faults safely with minimal drop energy."
  },
  {
    id: "as-12",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "During ashore aircraft salvage, why is environmental spill containment (berms, absorbents, drain blocking) prioritized alongside debris removal?",
    options: [
      "To reduce static ignition potential from damp soil beneath hydraulic salvage jack points",
      "To create a level staging surface required for mobile crane outrigger pad certification",
      "To prevent JP-5, hydraulic, and AFFF runoff from contaminating storm drains, soil, or water",
      "To preserve fluid sample volume strictly for structural fatigue laboratory testing later"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-20",
    rationale: "Environmental protection and regulatory compliance are core responsibilities in ashore salvage planning once life safety is assured."
  },
  {
    id: "as-13",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "If a salvage crew discovers unexploded or damaged ordnance mixed into crash debris, what is the ONLY correct immediate action?",
    options: [
      "Cover the item with a wet salvage blanket and continue rigging opposite wings cautiously",
      "Move the item gently aside with non-sparking tools and mark the spot with red tape",
      "Photograph the item from close range for the mishap file before suspending crane movement",
      "STOP work, evacuate to standoff, notify command, and wait for EOD/ordnance disposal"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Shock-damaged or heat-exposed ordnance is highly unpredictable; only qualified EOD/ordnance specialists clear it."
  },
  {
    id: "as-14",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why is documentation (photos, sketches, debris mapping) recommended before clearing non-urgent wreckage?",
    options: [
      "To preserve impact geometry, part locations, and clues for the Aviation Mishap Board",
      "To establish exact crane sling lengths required during future depot-level aircraft recovery",
      "To fulfill environmental runoff reporting criteria before spill berms can be removed",
      "To document shift turnover boundaries between oncoming and offgoing salvage rigging crews"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Accurate scene documentation prevents future fleet-wide mishaps by helping investigators identify root causes."
  },
  {
    id: "as-15",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "When checking synthetic web slings before a salvage lift, which condition mandates immediate rejection?",
    options: [
      "Minor surface discoloration from dry deck dust along the non-bearing eye section",
      "Cuts, burns, chemical damage, broken stitching, abrasion, or missing/illegible load tag",
      "Slight stiffness in outer webbing weave following cold-weather pierside storage",
      "Visible stencil markings added by the shipboard rigging loft indicating last inspection date"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Compromised or untagged slings have unknown strength and must never be trusted under critical aircraft loads."
  },
  {
    id: "as-16",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why must hydraulic fluid, fuel, and battery hazards be assessed before cutting structural metal during salvage disassembly?",
    options: [
      "Cutting near unpurged fluids cools saw blades unevenly and causes premature blade binding",
      "Residual fuel vapors degrade magnetic inspection readings required after cut completion",
      "Saws and torches can ignite residual fuel vapors or spray pressurized fluid onto the crew",
      "Discharged battery casings release conductive mist that trips shipboard deck lighting circuits"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Hot work or cutting near unpurged lines risks flash fires, burns, and toxic smoke."
  },
  {
    id: "as-17",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What is the best practice for moving a crippled aircraft across a deck or runway when landing gear is unusable and cranes cannot remain attached the whole distance?",
    options: [
      "Attach a heavy tow cable directly to the nose-gear drag brace and pull slowly along centerline",
      "Slide the belly across steel deck plates while maintaining a continuous AFFF lubrication blanket",
      "Raise only the tail section on a forklift and drag the main wing roots over asphalt",
      "Use approved dollies, cradles, or skid systems to distribute weight and protect surfaces"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Approved salvage moving gear prevents sparking, runway/deck gouging, and secondary structural tearing."
  },
  {
    id: "as-18",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "After a damaged aircraft is finally moved to a secure storage/quarantine area, what post-salvage step is critical?",
    options: [
      "Perform FOD walkdown, surface check, fluid cleanup, secure wreckage, and debrief the crew",
      "Release the crane crew immediately and leave final deck inspection to the next watch",
      "Wash remaining composite dust directly into adjacent deck scuppers with high-pressure fog",
      "Re-open flight operations first and schedule surface inspection after the next recovery cycle"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Complete restoration ensures no residual debris or damage endangers the very next aircraft launch or recovery."
  },
  {
    id: "as-19",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why is wind direction considered when positioning cranes and personnel around burned composite aircraft wreckage?",
    options: [
      "Upwind placement reduces dynamic side-loading on hydraulic crane booms during vertical hoisting",
      "It keeps airborne composite fibers, soot, and toxic dust blowing away from the crew",
      "Downwind staging allows natural airflow to cool residual structural embers during disassembly",
      "Crosswind alignment improves radio clarity between the crane operator and signalman"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Upwind staging reduces inhalation and skin exposure to sharp carbon fibers and hazardous residue."
  },
  {
    id: "as-20",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What E-7 leadership attitude defines a successful salvage evolution?",
    options: [
      "Prioritizing rapid deck reopening above rigging checks whenever flight ops are delayed",
      "Delegating weight verification and stop-work authority solely to the crane operator",
      "Calm control: verify ratings, empower stop-work, preserve evidence, and protect crew",
      "Minimizing pre-lift briefing length so riggers can begin hoisting before wind builds"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Salvage moves heavy, unstable, hazardous wreckage where rushing causes fatalities. Calm, methodical leadership prevents secondary mishaps."
  }
]);
