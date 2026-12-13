// Expanded E-7 (ABHC) Question Pack 2: Firefighting Afloat (25) + Rescue (14) + Salvage (14) = 53 new questions
// Original Chief-level supervisory/technical items — zero CUI or verbatim restricted text.

window.ABHC_QUESTIONS = (window.ABHC_QUESTIONS || []).concat([
  // ===================== FIREFIGHTING AFLOAT (ff-7 to ff-31) =====================
  {
    id: "ff-7",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "What are the three elements of the classic Fire Triangle (plus the fourth element in the Fire Tetrahedron)?",
    options: [
      "Fuel, oxygen, heat (plus chemical chain reaction)",
      "Water, foam, CO2 (plus nitrogen)",
      "Smoke, steam, ash (plus wind)",
      "Electricity, metal, oil (plus pressure)"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Removing fuel, oxygen, or heat — or interrupting the chemical chain reaction (e.g., PKP) — extinguishes fire."
  },
  {
    id: "ff-8",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "Which heat-transfer mechanism spreads fire through heated steel bulkheads and decks to adjacent ship compartments?",
    options: [
      "Conduction",
      "Filtration",
      "Static discharge",
      "Condensation"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Conduction transfers heat directly through solid ship structures, which is why boundary cooling is critical to prevent secondary fires."
  },
  {
    id: "ff-9",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary tactical difference between a solid/straight water stream and a water fog pattern during aircraft firefighting?",
    options: [
      "Straight stream gives maximum reach/penetration; wide fog gives broader heat absorption, smoke control, and firefighter heat-shield protection",
      "Fog pattern shoots twice as far as a straight stream",
      "Straight stream is non-conductive on live electrical panels",
      "Fog pattern cannot cool metal surfaces"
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
      "To repaint the fuselage immediately",
      "To expose and completely extinguish hidden smoldering embers, insulation, or deep-seated hotspots that could cause reflash",
      "To empty remaining AFFF tanks",
      "To clear the runway faster without checking temperatures"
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
      "It cools the fuel faster",
      "It splashes burning fuel outward and spreads the fire; sweep slightly above the fuel base horizontally to interrupt flames smoothly",
      "It automatically seals vapors without AFFF",
      "It converts Class B fuel into Class A ash"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Aiming dry chemical horizontally across the base of the flames avoids splashing burning fuel and maximizes flame-knockdown coverage."
  },
  {
    id: "ff-12",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the key tactical drawback of relying solely on Purple-K Powder (PKP) for a large jet-fuel fire?",
    options: [
      "PKP conducts electricity strongly",
      "PKP provides rapid flame knockdown but virtually NO cooling or long-term vapor seal — leaving high risk of violent reflash from hot metal",
      "PKP cannot be used outdoors",
      "PKP turns into solid ice on contact with JP-5"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Always back up PKP knockdown with AFFF blanket/cooling so hot aircraft components do not reignite lingering fuel vapors."
  },
  {
    id: "ff-13",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "What is the primary hazard of using a carbon dioxide (CO2) portable extinguisher inside an unventilated, confined space?",
    options: [
      "CO2 conducts high voltage straight to the nozzleman",
      "CO2 displaces oxygen and can cause rapid asphyxiation; ventilate and monitor atmosphere before re-entry without SCBA",
      "CO2 creates permanent sticky foam on electronics",
      "CO2 explodes on contact with Class C wires"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "CO2 is clean and non-conductive, making it great for electronics, but it creates an oxygen-deficient atmosphere in tight spaces."
  },
  {
    id: "ff-14",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "Why should firefighters establish a 'desmoking' / ventilation plan only in coordination with the On-Scene Leader / DCC once a shipboard fire is controlled?",
    options: [
      "Opening hatches too early supplies fresh oxygen and can flash/reignite a starved fire or spread toxic smoke into safe spaces",
      "Smoke is completely harmless below decks",
      "Ventilation fans automatically spray AFFF",
      "There is never any need to vent smoke after a fire"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Uncontrolled ventilation feeds oxygen to smoldering fires (risking backdraft/reflash) and fouls escape routes."
  },
  {
    id: "ff-15",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "On a CV/CVN or LHA/LHD flight deck, why are washdown/countermeasure or flight deck AFFF deluge systems periodically tested and inspected under 3-M?",
    options: [
      "To wash cars on the pier",
      "To verify immediate, uniform spray coverage, proper proportioning, and valve readiness when seconds matter in a fuel/ordnance fire",
      "Only to satisfy decorative inspection requirements",
      "To test sailor rain-gear quality"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / NAVSEAINST 4790.8D",
    rationale: "Fixed AFFF/sprinkler systems are a ship's primary large-area defense; clogged nozzles or stuck valves degrade survivability."
  },
  {
    id: "ff-16",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When checking a hose team's positioning on a burning flight deck aircraft, why should two attack teams avoid standing directly opposite each other across the fire?",
    options: [
      "They would push flame, heat, and toxic gases straight onto each other",
      "Opposite hoses cancel out water pressure in the pipes",
      "Only one hose is permitted per aircraft carrier",
      "It prevents pilots from seeing the yellow jersey"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Opposing streams drive heat, steam, and fire directly into the opposite team's face and risk knocking rescuers down. Coordinate converging/flanking angles upwind."
  },
  {
    id: "ff-17",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What does a 'rewalk' or thermal check accomplish after declaring a flight deck or hangar fire extinguished?",
    options: [
      "Allows sailors to remove all PPE immediately and sit on the hot wing",
      "Detects hidden hot spots inside fuel tanks, wheel wells, avionics bays, or structural cavities so crews can cool before reignition occurs",
      "Replaces the mishap investigation",
      "Only applies to wooden ships"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Sustained fire watch and temperature monitoring catch hidden reflash sources before the crew stands down."
  },
  {
    id: "ff-18",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is a firefighter's FIRST action if their SCBA low-air alarm activates during an active shipboard firefighting evolution?",
    options: [
      "Ignore the alarm and stay until the tank hits zero",
      "Notify the team leader immediately and exit the hazardous atmosphere together via the established lifeline/egress route with a buddy",
      "Remove the facepiece inside the smoke to breathe easier",
      "Hand the nozzle to an unmasked observer"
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
      "Flashover is near-simultaneous ignition of all exposed combustibles in a superheated space; backdraft is a violent explosion when fresh air rushes into an oxygen-starved, superheated space",
      "Both occur only underwater",
      "Backdraft is safe cool steam venting from a hose",
      "Flashover only happens on shore runways"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Recognizing rising heat, pulsing smoke, or darkened windows saves interior firefighting teams from deadly rapid fire progression."
  },
  {
    id: "ff-20",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "Why does `NSTM 634` (Deck Coverings, General) require proper surface prep and approved coating systems on flight/hangar decks?",
    options: [
      "To change deck color every month for morale",
      "To ensure non-skid traction, corrosion protection, chemical resistance, and flame/smoke safety compliance under shipboard conditions",
      "To make decks extra slippery for towing",
      "To eliminate the need for aircraft tie-downs"
    ],
    answer: 1,
    ref: "NSTM 634 Vol 1 (pending Rev 4 verification)",
    rationale: "Worn or improper coatings undermine aircraft braking, handler footing, FOD control, and fire/smoke compliance."
  },
  {
    id: "ff-21",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When battling an aircraft fire involving live ordnance or chaff/flares, what critical defensive principle must the Chief enforce?",
    options: [
      "Cluster the entire division tightly around the ordnance rack",
      "Maintain maximum safe cooling distance, use shielding/cover where possible, clear non-essential personnel, and communicate ordnance status immediately to Air Boss/DCC",
      "Pull the safety pins on nearby missiles to inspect them",
      "Turn off cooling water to avoid making the weapons wet"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Cook-off risk escalates rapidly with heat exposure. Early ordnance notification, cooling from safe cover/distance, and strict headcount save lives."
  },
  {
    id: "ff-22",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why should firefighters avoid stepping on or over energized electrical cables lying on a wet flight or hangar deck during casualty response?",
    options: [
      "Cables stain the boots",
      "Damaged insulation combined with seawater/AFFF creates a severe electrocution hazard until power is verified secured",
      "Wet cables become permanently magnetic",
      "It slows down radio traffic"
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
      "Guards the mess decks from hungry sailors",
      "Monitors, cools, and clears combustibles on adjacent bulkheads, overheads, and decks to stop fire spread by conduction",
      "Drives the flight deck tow tractor",
      "Operates the ship's horn"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Boundary cooling and inspection keep a single-space fire from turning into a multi-compartment casualty."
  },
  {
    id: "ff-24",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why is proper AFFF hose-team flushing/refilling after an exercise important for material readiness?",
    options: [
      "Leaving residual foam/saltwater inside lines causes corrosion, gumming, and valve failure when a real casualty strikes",
      "Flushing makes hoses lighter to carry permanently",
      "AFFF improves rubber hose flexibility when left stagnant",
      "Flushing is only needed once every 5 years"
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
      "None once the visible flame goes out",
      "Toxic gases (e.g., CO, hydrogen cyanide, acid vapors) and fine particulates persist during smoldering/overhaul — maintain SCBA until atmosphere is cleared",
      "Only bright orange flames produce toxic smoke",
      "Wet cloth over the mouth equals SCBA protection"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / OPNAVINST 5100.19F",
    rationale: "Modern aircraft materials produce lethal toxic byproducts long after flames drop. Keep respiratory PPE on until gas-free/safe."
  },
  {
    id: "ff-26",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When establishing a firefighting attack on a running fuel fire (flowing fuel on deck), where should foam/PKP application begin?",
    options: [
      "At the farthest downhill tip only",
      "Control the leak/source if feasible and work from upwind/highest edge toward the spill edge, maintaining continuous vapor seal and protecting escape paths",
      "Ignore the running source completely",
      "Only spray the sky above the smoke"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Stopping or isolating flowing fuel limits the hazard while upwind, systematic blanketing knocks down and seals the running spill."
  },
  {
    id: "ff-27",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During a shipboard firefighting casualty, what is the purpose of a formal Personnel Accountability Report (PAR)?",
    options: [
      "To schedule tomorrow's cleaning stations",
      "To verify every assigned firefighter, rescuer, and watchstander is accounted for, safe, and not trapped or incapacitated",
      "To record meal counts",
      "To waive PPE checks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / NSTM 555",
    rationale: "Positive accountability ensures no sailor is left behind inside smoke or hazardous zones during high-stress emergencies."
  },
  {
    id: "ff-28",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why must a backup hose team be staged immediately behind or flanking the primary attack/rescue team?",
    options: [
      "To take photos for the ship's cruise book",
      "To protect the primary team if their hose fails, pressure drops, or fire flares up suddenly along the escape path",
      "To double the amount of water wasted",
      "Backup teams are never used on flight decks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "A charged backup line ensures uninterrupted protection and guaranteed egress if the primary nozzle team suffers equipment failure or sudden reflash."
  },
  {
    id: "ff-29",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What common mistake during firefighting drills should an E-7 evaluator immediately coach and correct?",
    options: [
      "Checking SCBA straps and radio checks before entry",
      "Entering smoke blindly without a charged hose, skipping PPE straps/hoods, poor nozzle communication, or forgetting reflash watch",
      "Using upwind approach angles",
      "Calling an emergency stop for a real safety hazard"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Bad habits built in drills show up under real combat stress. Immediate, constructive Chief-level coaching builds muscle memory."
  },
  {
    id: "ff-30",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which jersey color identifies shipboard Crash & Salvage and Firefighting personnel on the flight deck?",
    options: [
      "Red",
      "Blue",
      "Purple",
      "Brown"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Red jerseys identify crash/salvage, firefighting, ordnance, and EOD personnel."
  },
  {
    id: "ff-31",
    topic: "firefighting-afloat",
    level: "E-7",
    pendingRev: true,
    question: "In general shipboard firefighting readiness (NSTM 555), why are firemain isolation valves exercised and maintained regularly?",
    options: [
      "So damaged sections of the firemain can be isolated quickly while preserving pressure to fight the fire elsewhere on the ship",
      "To drain the potable water tanks",
      "To slow down ship speed in port",
      "They are only needed for shipyards"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1 Sec 1 (pending Rev 17 verification)",
    rationale: "Working isolation valves let DCC/Engineering route around ruptured piping and maintain reliable firefighting pressure."
  },

  // ===================== AIRCRAFT RESCUE (ar-7 to ar-20) =====================
  {
    id: "ar-7",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What is the top priority during the initial phase of an aircraft crash/emergency response?",
    options: [
      "Preserving paint markings on the fuselage",
      "Life safety — rescuing trapped/injured aircrew and protecting rescue personnel with active firefighting suppression",
      "Completing the maintenance logbook",
      "Immediately moving the aircraft overboard"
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
      "NAVAIR 00-80R-14-1 aircraft-specific diagram",
      "OPNAVINST 4660.3B",
      "NAVAIR 51-50AAA-2",
      "NAVSEAINST 4790.8D"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "00-80R-14-1 diagrams identify canopy explosives/actuators, cut-in zones, wiring/fuel hazards, and seat safing locations by aircraft type."
  },
  {
    id: "ar-9",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During forcible canopy cutting, what hazard must rescue personnel protect the aircrew inside from?",
    options: [
      "Flying glass/acrylic fragments, canopy-detonating-cord hazards, sparks near fuel vapors, and sharp jagged edges",
      "Excessive radio volume",
      "Mild breeze from open hatches",
      "Sunlight glare"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14 / 00-80R-14-1",
    rationale: "Use shields/blankets where possible, watch for miniature detonating cord (MDC) or pressurized actuators, and maintain fire-suppression coverage."
  },
  {
    id: "ar-10",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When extracting a potentially spine-injured pilot from a damaged cockpit, what principle guides movement?",
    options: [
      "Pull the pilot out violently by one wrist even if no fire threat exists",
      "If immediate life threat (fire/explosion) exists, perform rapid emergency extraction; otherwise stabilize head/neck/spine carefully with Medical support",
      "Leave the pilot unattended until shore ambulance arrives",
      "Remove the helmet forcefully before supporting the neck"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Balance speed against spinal protection: rapid drag/extraction for imminent fatal hazard, controlled immobilization when the scene is stabilized."
  },
  {
    id: "ar-11",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should rescue teams establish immediate awareness of an aircraft's external battery/emergency power disconnect location?",
    options: [
      "To charge handheld radios during the emergency",
      "Securing electrical power reduces post-crash ignition sparks and prevents inadvertent system actuation",
      "To start the engines faster",
      "Battery switches never matter after a crash"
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
      "Pressurized vessels pose zero hazard in heat",
      "Heat can cause violent vessel rupture; oxygen-enriched atmospheres accelerate fire intensity dramatically — maintain cooling and safe standoff",
      "Spray oxygen onto flames to cool them",
      "Cut directly through pressurized lines first"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80R-14-1",
    rationale: "Pressurized cylinders can become shrapnel in fires, and leaking oxygen turns minor fuels into explosive combustion."
  },
  {
    id: "ar-13",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What is the correct supervisory rule regarding cockpit switches during a non-urgent post-crash rescue once aircrew are clear?",
    options: [
      "Flip all switches randomly to check if they click",
      "Leave switches and throttle positions undisturbed (unless required for life safety or safing hazards) to preserve mishap investigation evidence",
      "Take souvenir panels from the cockpit",
      "Pour sand inside the instrument cluster"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80R-19",
    rationale: "Switch positions tell investigators critical facts about what occurred during the emergency; only move what is strictly required for safety."
  },
  {
    id: "ar-14",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should rescue team members verify that hot-brake aircraft wheels are cooled gradually or left to safe perimeter cooling per procedure rather than blasting with a solid cold stream?",
    options: [
      "Sudden thermal shock can crack/shatter overheated rims or brakes violently, creating lethal projectiles",
      "Cold water increases brake shoe lifespan",
      "Steam turns rubber into ice",
      "Solid streams dry the runway faster"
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
      "To preserve visibility of hazards, smoke movement, and cockpit safing pins without blinding the working crew",
      "To save battery charge on portable lights",
      "So the mishap stays completely hidden in darkness",
      "Night rescues never use lighting"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Glare degrades precision during delicate canopy/seat-pin work and obscures tripping or fuel-spill hazards."
  },
  {
    id: "ar-16",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What immediate risk does an aircraft's fuel-dump mast, wing tank leak, or ruptured bladder create around the rescue path?",
    options: [
      "No hazard if the engine is off",
      "Ignitable vapor pools that can flash violently from hot brakes, exhausts, or metal sparks — lay down an AFFF protective blanket across the rescue path",
      "Increased tire traction for rescuers",
      "Cleaner boot soles"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Blanketing leaking fuel with AFFF suppresses vapors and buys safe working time around the cockpit."
  },
  {
    id: "ar-17",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When coordinating triage and transport of rescued aircrew from a flight deck mishap, who assumes medical care handoff once extracted to a safe staging area?",
    options: [
      "The tow tractor driver",
      "Qualified shipboard Medical personnel (white jersey / cross)",
      "The nearest cargo manifest clerk",
      "Nobody — aircrew walk back to their squadron alone"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14 / 00-80T-120",
    rationale: "Rapid handoff from rescue teams to Medical at a safe, upwind staging point keeps rescue crews available for scene hazards and gets patients definitive care fast."
  },
  {
    id: "ar-18",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should Chiefs ensure every member of the rescue crew knows the location and use of seat-harness cutting tools (e.g., harness knife/shears)?",
    options: [
      "To open mail packages faster",
      "Jammed buckles or inverted cockpits require quick, controlled webbing cuts without injuring trapped aircrew",
      "To cut arresting gear cables",
      "To mark parking spots on the deck"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Seconds matter when smoke fills an inverted or jammed cockpit; familiarized crews cut harnesses cleanly and safely."
  },
  {
    id: "ar-19",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When an aircraft mishap occurs with unknown armament aboard, what first communication protects everyone responding?",
    options: [
      "Keep ordnance status secret until after overhaul",
      "Immediately announce ordnance/hung-ordnance presence, confirm safe zones/approach corridors, and request EOD/Ordnance specialist integration",
      "Assume all weapons are dummy shapes",
      "Move the aircraft straight into the hangar bay"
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
      "Never speak about the incident again",
      "Conduct a structured hotwash/debrief covering what worked, friction points, gear restoration, and check on crew stress/fatigue",
      "Discard all damaged PPE without replacement",
      "Skip equipment inspections before resuming flight ops"
    ],
    answer: 1,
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
      "Afloat salvage deals with deck-motion/confined steel-deck space, shipboard cranes, and rapid deck-reopening constraints; ashore salvage handles terrain, runway access, and larger mobile cranes/trailers",
      "Afloat salvage never uses slings",
      "Ashore salvage never worries about environmental spills",
      "There are zero differences between them"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 & NAVAIR 00-80R-20",
    rationale: "Both emphasize safety, rigging integrity, and evidence preservation, but shipboard pitch/roll and tight deck space create distinct constraints afloat."
  },
  {
    id: "as-8",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Before rigging a sling around a damaged aircraft fuselage, what should the rigger verify to prevent secondary collapse?",
    options: [
      "That the sling rests on soft unreinforced fairings",
      "Approved structural lifting/hard points per the aircraft salvage diagram, plus spreader bars/chafe protection where required",
      "That the cheapest rope available is used",
      "Only one lift point on the vertical stabilizer"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Lifting outside structural hard points crushes airframe skin, shifts center of gravity, and can drop the aircraft unexpectedly."
  },
  {
    id: "as-9",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What is the purpose of attaching 'tag lines' to a suspended aircraft or heavy wreckage component during crane lifting?",
    options: [
      "To increase the weight on the crane hook",
      "To allow ground handlers to control rotation and swing safely from a distance outside the drop zone",
      "To tie the aircraft to the ship's mast",
      "To replace steel lifting shackles"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Tag lines keep personnel well clear of the suspended load while preventing uncontrolled spinning in wind or ship roll."
  },
  {
    id: "as-10",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why should a damaged aircraft's center of gravity (CG) be reassessed before hoisting or placing it on a salvage dolly?",
    options: [
      "Missing engines, wings, fuel, or trapped firefighting water can shift the CG dramatically, causing tipping or load-shift during lift",
      "Aircraft CG never changes after a crash",
      "CG only matters for shore-based paint shops",
      "Reassessing CG delays paperwork unnecessarily"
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
      "Hoisting the aircraft straight to maximum crane height immediately",
      "Raising the load just a few inches off the deck/ground to verify balance, sling tension, brake holding, and rigging security before full movement",
      "Dropping the aircraft once to test the slings",
      "Lifting without a signalman"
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
      "To prevent JP-5/hydraulic/AFFF runoff from contaminating storm drains, soil, or waterways",
      "To make the runway prettier for inspections",
      "Because fuel evaporates instantly into zero pollution",
      "Only ships worry about spills"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-20",
    rationale: "Environmental protection and regulatory compliance are core responsibilities in ashore salvage planning once life safety is assured."
  },
  {
    id: "as-13",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "If a salvage crew discovers unexploded or damaged ordnance mixed into crash debris, what is the ONLY correct immediate action?",
    options: [
      "Pick it up carefully and place it in a cardboard box",
      "STOP work in the affected zone, evacuate/establish standoff, notify scene command, and wait for EOD/qualified ordnance disposal",
      "Wash it with a pressure washer",
      "Cut it open to see if it is live"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Shock-damaged or heat-exposed ordnance is highly unpredictable; only qualified EOD/ordnance specialists clear it."
  },
  {
    id: "as-14",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why is documentation (photos, sketches, debris mapping) recommended before clearing non-urgent wreckage?",
    options: [
      "To post online for social media",
      "To preserve exact impact geometry, part locations, and structural clues for the Aviation Mishap Board / safety investigation",
      "To increase towing speed",
      "Documentation is prohibited by salvage manuals"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Accurate scene documentation prevents future fleet-wide mishaps by helping investigators identify root causes."
  },
  {
    id: "as-15",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "When checking synthetic web slings before a salvage lift, which condition mandates immediate rejection?",
    options: [
      "Readable sewn capacity tag",
      "Cuts, burns, acid/chemical damage, broken stitching, excessive abrasion, or illegible/missing load tag",
      "Clean, dry fabric stored indoors",
      "Slightly dusty exterior"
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
      "Saws and torches can ignite residual fuel vapors or spray pressurized fluid onto the crew",
      "Hydraulic fluid puts out torch flames safely",
      "Cut batteries recharge automatically",
      "It only matters on sunny days"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Hot work or cutting near unpurged lines risks flash fires, burns, and toxic smoke."
  },
  {
    id: "as-17",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What is the best practice for moving a crippled aircraft across a deck or runway when landing gear is unusable and cranes cannot remain attached the whole distance?",
    options: [
      "Drag it metal-on-metal at high speed",
      "Use approved salvage dollies, cradles, or air-cushion/skid systems rigged to distribute weight and protect both airframe and surface",
      "Push it manually with 50 sailors leaning on the flaps",
      "Use wooden pallets taped together"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Approved salvage moving gear prevents sparking, runway/deck gouging, and secondary structural tearing."
  },
  {
    id: "as-18",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "After a damaged aircraft is finally moved to a secure storage/quarantine area, what post-salvage step is critical?",
    options: [
      "Leave the area covered in rivets, shards, and oil",
      "Perform thorough FOD walkdown, deck/runway surface inspection, fluid cleanup, secure the wreckage against unauthorized tampering, and debrief the crew",
      "Throw away all crane slings",
      "Resume flight ops immediately without notifying Tower/Air Boss"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Complete restoration ensures no residual debris or damage endangers the very next aircraft launch or recovery."
  },
  {
    id: "as-19",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why is wind direction considered when positioning cranes and personnel around burned composite aircraft wreckage?",
    options: [
      "To keep airborne composite fibers, soot, and toxic dust blowing AWAY from the crew and staging area",
      "Because cranes only lift into the wind",
      "To dry the wreckage faster",
      "Wind never affects salvage health hazards"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Upwind staging reduces inhalation and skin exposure to sharp carbon fibers and hazardous residue."
  },
  {
    id: "as-20",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What E-7 leadership attitude defines a successful salvage evolution?",
    options: [
      "Rush the lift to look fast even if rigging angles look sketchy",
      "Deliberate, calm control — verify ratings/weights, empower any sailor to stop unsafe motion, preserve evidence, and protect every person on scene",
      "Stand directly underneath the fuselage to supervise closer",
      "Skip the pre-lift brief because everyone watched a video once"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "Salvage moves heavy, unstable, hazardous wreckage where rushing causes fatalities. Calm, methodical leadership prevents secondary mishaps."
  }
]);
