// Expanded E-7 (ABHC) Question Pack 1: Flight Operations (25) + Aircraft Handling (24) = 49 new questions
// Original Chief-level supervisory/technical items — zero CUI or verbatim restricted text.

window.ABHC_QUESTIONS = (window.ABHC_QUESTIONS || []).concat([
  // ===================== FLIGHT OPERATIONS (fo-7 to fo-31) =====================
  {
    id: "fo-7",
    topic: "flight-ops",
    level: "E-7",
    question: "Before commencing CV/CVN fixed-wing launch operations, why is verifying the ship's relative wind-over-deck (WOD) envelope essential to flight deck leadership?",
    options: [
      "It determines which color jersey the Plane Captains wear",
      "Insufficient or out-of-limits crosswind/tailwind directly threatens catapult launch airspeed margins and arresting gear recovery stability",
      "It only affects hangar bay lighting levels",
      "It replaces the need for an Aircraft Handling Officer during launch"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 (Ch 3, 5)",
    rationale: "Launch and recovery envelopes depend on proper relative wind down the bow/angled deck. Out-of-limits WOD increases stall, deck-edge, and bolter/barrier risk."
  },
  {
    id: "fo-8",
    topic: "flight-ops",
    level: "E-7",
    question: "On a CVN, which watch station serves as the primary nerve center for tracking aircraft spots, fuel/ordnance status, and spotting moves across both flight and hangar decks?",
    options: [
      "Damage Control Central (DCC)",
      "Flight Deck Control (the 'Ouija Board')",
      "Combat Information Center (CIC)",
      "Bridge Navigation Watch"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Flight Deck Control maintains real-time visual status of every aircraft, spot, fuel/ordnance load, elevator, and downing discrepancy across the flight and hangar decks."
  },
  {
    id: "fo-9",
    topic: "flight-ops",
    level: "E-7",
    question: "During LHA/LHD amphibious flight operations, what defines a 'Green Deck' condition?",
    options: [
      "Only green-shirt personnel are authorized on the flight deck",
      "The ship is clear, briefed, and ready to launch or recover aircraft under established wind, lighting, fire-party, and deck-status limits",
      "All aircraft must remain chained down indefinitely",
      "Maintenance engine turns are halted for the day"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 (Ch 5, 6)",
    rationale: "A Green Deck signifies Pri-Fly/Bridge/Deck Control confirm all launch or recovery prerequisites—FOD, loose gear, winds, crash crew, lighting, and comms—are met."
  },
  {
    id: "fo-10",
    topic: "flight-ops",
    level: "E-7",
    question: "When an LHA/LHD shifts from 'Green Deck' to 'Red Deck' during an unscheduled emergency, what is the immediate supervisory expectation for flight deck crews?",
    options: [
      "Continue launching the next aircraft without confirming with Pri-Fly",
      "Halt unauthorized launch/recovery evolutions, hold aircraft safely, clear hazards, and await positive direction from Air Boss/Control",
      "Leave the flight deck completely unmanned without securing loose gear",
      "Switch off all radio nets until the emergency ends"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 (Ch 5)",
    rationale: "Red Deck halts launch/recovery until the unsafe condition is resolved and Pri-Fly/Bridge explicitly restores deck status. Crews maintain positive control and hazard awareness."
  },
  {
    id: "fo-11",
    topic: "flight-ops",
    level: "E-7",
    question: "During flight operations on an LPD or ESB, which element most strongly affects helicopter landing safety compared to a full-length carrier?",
    options: [
      "Increased number of steam catapults",
      "Limited spot footprint, superstructure turbulence, pitching/rolling deck geometry, and tighter clearance around deck-edge/hangar obstructions",
      "Absence of any need for visual landing aids",
      "Unlimited parking spots along an angled deck"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-126 (Ch 5, 6, 10)",
    rationale: "Air-capable ships like LPDs and ESBs operate with compact spots and pronounced superstructure air-wake/deck motion, demanding strict spot-briefing and obstacle-clearance discipline."
  },
  {
    id: "fo-12",
    topic: "flight-ops",
    level: "E-7",
    question: "Under Aircraft Signals NATOPS, what must a Plane Director confirm immediately before giving a pilot the 'chocks removed' or 'taxi forward' signal?",
    options: [
      "Only that the tug driver waved from across the deck",
      "All tie-down chains, chocks, grounding wires, and maintenance gear are clear, wing/tail clearances are safe, and the pilot has positive eye/signal contact",
      "That the aircraft's radar is radiating on full power",
      "That at least one sailor is standing directly in front of the intake"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-113",
    rationale: "Positive control and verified clearance of chains, chocks, cords, and personnel prevent FOD, dragged equipment, and collisions during taxi."
  },
  {
    id: "fo-13",
    topic: "flight-ops",
    level: "E-7",
    question: "Why does the ABHC closely monitor night-vision device (NVD) compatibility of flight deck lighting during night flight quarters?",
    options: [
      "To make the deck look brighter on shipboard cameras",
      "Excessive non-compatible white/bright light can bloom or blind pilots' NVDs, degrading depth perception and landing safety",
      "NVDs require all Visual Landing Aids to be permanently deactivated",
      "NVD compatibility only applies inside the mess decks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 / VLA-GSB-8-RT",
    rationale: "Stray bright white light blooms NVDs and strips pilot situational awareness on final approach. Enforcing approved lighting modes and dimming prevents glare hazards."
  },
  {
    id: "fo-14",
    topic: "flight-ops",
    level: "E-7",
    question: "In the Aircraft Signals NATOPS manual, who is authorized to assume control of an aircraft during a hand-off between two Plane Directors?",
    options: [
      "Both directors give simultaneous steering signals until the aircraft stops",
      "Control remains with the outgoing director until the incoming director clearly signals 'affirmative/assuming control' and the pilot acknowledges",
      "The pilot picks whichever director is closer to the nose wheel",
      "No hand-off signal is required on crowded decks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-113",
    rationale: "Clean, positive transfer of control prevents conflicting directions and lost-director blind spots during tight deck evolutions."
  },
  {
    id: "fo-15",
    topic: "flight-ops",
    level: "E-7",
    question: "What is the purpose of Visual Landing Aids (VLA) certification requirements on CV/CVN aircraft carriers?",
    options: [
      "To standardize laundry room lighting schedules",
      "To ensure lighting systems (e.g., deck-edge, centerline, lineup, drop lights, optical landing system interfaces) meet strict alignment, intensity, and operability standards for safe recovery",
      "To replace arresting gear inspections",
      "To certify shore-based commercial airports"
    ],
    answer: 1,
    ref: "VLA-GSB-8-RT",
    rationale: "VLA-GSB-8-RT sets certification criteria ensuring shipboard visual cues give pilots accurate lineup, glidepath, and deck-edge reference day and night."
  },
  {
    id: "fo-16",
    topic: "flight-ops",
    level: "E-7",
    question: "During recovery on a CVN, if a landing aircraft's hook misses all arresting wires and continues accelerating off the angled deck, what is that event called?",
    options: [
      "Wave-off",
      "Bolter",
      "Trap",
      "Hot-pit refuel"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105",
    rationale: "A bolter occurs when the aircraft touches down but fails to engage a wire and flies off the angled deck under full power to re-enter the pattern."
  },
  {
    id: "fo-17",
    topic: "flight-ops",
    level: "E-7",
    question: "When a wave-off is issued on approach, what immediate priority must flight deck supervisors enforce regarding the landing area?",
    options: [
      "Keep the landing area foul while maintenance checks the wire",
      "Verify the foul line remains respected and prepare for rapid clearing before the next aircraft reaches final approach",
      "Release blue-shirt crews to walk freely across the centerline",
      "Power down the optical landing system"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Maintaining strict foul-line discipline protects both deck personnel and approaching aircraft during wave-offs and tight recovery intervals."
  },
  {
    id: "fo-18",
    topic: "flight-ops",
    level: "E-7",
    question: "What is the primary hazard to personnel who stand in front of or behind an operating jet aircraft on deck during launch prep?",
    options: [
      "Static electricity shock only",
      "Jet intake ingestion in front and high-velocity/high-temperature jet blast aft",
      "Minor wind chill from propwash",
      "Loss of radio battery charge"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Intakes can instantaneously ingest personnel/loose gear, while jet blast can throw sailors, damage equipment, or blow personnel overboard."
  },
  {
    id: "fo-19",
    topic: "flight-ops",
    level: "E-7",
    question: "During LPD/ESB flight quarters, what Appendix of NAVAIR 00-80T-126 is explicitly listed on the January 2027 ABH E-7 bibliography?",
    options: [
      "Appendix A",
      "Appendix G",
      "Appendix P",
      "Appendix Z"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-126 (App P; Ch 5, 6, 10)",
    rationale: "Appendix P (along with Chapters 5, 6, and 10) of NAVAIR 00-80T-126 is specified on the Jan 2027 E-7 bibliography. (Appendix G is on LHA/LHD 00-80T-106.)"
  },
  {
    id: "fo-20",
    topic: "flight-ops",
    level: "E-7",
    question: "You are briefing flight deck crews prior to a high-tempo Cyclic Ops launch/recovery cycle with new sailors in the division. As ABHC, which pairing practice best manages risk?",
    options: [
      "Group all brand-new sailors together on the busiest launch spot so they learn quickly",
      "Pair inexperienced sailors with qualified, steady petty officers, verify spot checks, and clearly assign safety observers with stop authority",
      "Put unqualified personnel on night watch without supervision",
      "Eliminate pre-flight-quarters briefs to save 10 minutes"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Pairing junior sailors with experienced leaders and clear stop-work authority maintains safety margins while developing proficiency under tempo."
  },
  {
    id: "fo-21",
    topic: "flight-ops",
    level: "E-7",
    question: "During flight quarters, who has the authority to call an 'Emergency Stop' or 'Suspend Ops' upon observing an immediate life-safety hazard on deck?",
    options: [
      "Only the Commanding Officer",
      "Only the Air Boss",
      "Any qualified deck crewmember who observes an imminent unsafe condition",
      "Only the Aviation Safety Officer after filing paperwork"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Every sailor on deck is empowered and expected to halt an unsafe evolution immediately ('knock it off' / stop signal) to prevent mishaps or fatalities."
  },
  {
    id: "fo-22",
    topic: "flight-ops",
    level: "E-7",
    question: "Why is a disciplined FOD (Foreign Object Debris) walkdown scheduled before every major flight deck launch/recovery evolution?",
    options: [
      "To satisfy supply inventory counts only",
      "To remove loose hardware, tape, safety wire, or debris that could be ingested into jet intakes or launched as high-speed projectiles",
      "To polish the nonskid paint surface",
      "To check sailor boot shines"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Even a single bolt or washer can destroy an engine or injure deck personnel. FOD walkdowns are a non-negotiable pre-evolution control."
  },
  {
    id: "fo-23",
    topic: "flight-ops",
    level: "E-7",
    question: "On an LHA/LHD conducting helicopter operations, what must be verified whenever an aircraft performs an in-flight refueling (HIFR) or vertical replenishment (VERTREP) near the deck?",
    options: [
      "Only that the ship is sailing directly into the sun",
      "Clear drop/hover zones, static-grounding discipline, briefed crew PPE, fire-party readiness, and positive Bridge–Pri-Fly–Deck coordination",
      "All deck edge safety nets lowered flat",
      "Passengers gathered along the deck edge for photos"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 (Ch 6, 7, 9)",
    rationale: "VERTREP and HIFR introduce static electricity, suspended loads, and rotor wash hazards; tight coordination, clear zones, and grounding protect the crew."
  },
  {
    id: "fo-24",
    topic: "flight-ops",
    level: "E-7",
    question: "Under Aircraft Signals NATOPS, which illuminated wand action signals 'SLOW DOWN' versus a controlled 'TURN'?",
    options: [
      "Waving both wands overhead rapidly signals 'engage normal speed taxi'",
      "Standard slow-down uses downward pumping/sweeping palms or wands from waist to knees; turns hold one wand up pointing turn direction while beckoning with the other",
      "Crossing wands overhead signals 'turn left'",
      "Turning wands off signals 'increase thrust'"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-113",
    rationale: "Under Aircraft Signals NATOPS, steady downward motion slows the aircraft; holding the pivot-side arm extended/stationary while beckoning the opposite wing guides controlled turns. Crossed overhead wands mean emergency stop."
  },
  {
    id: "fo-25",
    topic: "flight-ops",
    level: "E-7",
    question: "What is the chief purpose of establishing clear sound-powered/radio circuit discipline on flight deck comms (e.g., 5MC / Hydra / radio nets)?",
    options: [
      "To encourage casual conversation during recovery",
      "To ensure urgent safety calls, foul-line status, and Air Boss/Handler directives are heard accurately and without stepped-on transmissions",
      "To replace all visual hand signals completely",
      "To record music playback over the flight deck"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-106",
    rationale: "Brief, standardized, disciplined transmissions prevent stepped-on emergency calls and confusion during loud, high-tempo flight quarters."
  },
  {
    id: "fo-26",
    topic: "flight-ops",
    level: "E-7",
    question: "Before allowing a visiting aircraft or unfamiliar crew to land aboard, what supervisory coordination step reduces risk most effectively?",
    options: [
      "Wait until the aircraft is already on short final to look up its weight and rotor/wingspan",
      "Review ship–aircraft certification/envelope compatibility, spot clearances, tie-down diagram, fuel grade, and emergency rescue info (00-80R-14-1) prior to arrival",
      "Skip tie-downs because visiting aircraft stay on deck less than an hour",
      "Turn off deck lighting to simplify lineup"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 / 00-80T-126 / 00-80R-14-1",
    rationale: "Proactive pre-arrival review catches spot, weight, fuel, tie-down, and rescue-access differences before the aircraft enters the landing pattern."
  },
  {
    id: "fo-27",
    topic: "flight-ops",
    level: "E-7",
    question: "When operating near the ship's flight deck edge in heavy wind or rolling seas, what non-negotiable safety posture must Chiefs enforce?",
    options: [
      "Allow sailors to sit on the catwalk safety rail during breaks",
      "Full cranial/PPE, inflated/ready float coat verification, situational awareness of deck edges/safety nets, and strict man-overboard reporting discipline",
      "Remove float coats when temperatures exceed 70°F",
      "Walk backward toward the deck edge without a spotter"
    ],
    answer: 1,
    ref: "OPNAVINST 5100.19F / NAVAIR 00-80T-120",
    rationale: "Deck-edge hazards multiply in wind and jet blast. Proper PPE (cranial, goggles, hearing protection, float coat, steel-toe boots) and zero complacency save lives."
  },
  {
    id: "fo-28",
    topic: "flight-ops",
    level: "E-7",
    question: "What operational condition describes an aircraft that must land immediately on a CV/CVN using the emergency barricade?",
    options: [
      "Routine proficiency day landing",
      "An aircraft unable to arrest normally (e.g., damaged/missing tailhook or landing gear) where controlled barricade engagement is the safest recovery option",
      "Scheduled cargo transfer",
      "Normal night touch-and-go"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Rigging the barricade is a high-coordination emergency evolution used when an aircraft cannot safely trap on the standard arresting wires or divert ashore."
  },
  {
    id: "fo-29",
    topic: "flight-ops",
    level: "E-7",
    question: "During hot-refueling operations afloat (aircraft turning while taking fuel), what supervisory controls are critical?",
    options: [
      "Keep all firefighting gear stowed in the hangar bay",
      "Verify positive grounding/bonding, leak checks, active fire-party/nozzle coverage, clear exit path, and minimal essential personnel around the aircraft",
      "Allow smoking in the adjacent catwalk",
      "Skip communication with Pri-Fly/Control"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 / 00-80T-120",
    rationale: "Hot refueling combines active propulsion, heat sources, and flammable vapor. Grounding, leak monitoring, standby firefighting, and tight perimeter control are mandatory."
  },
  {
    id: "fo-30",
    topic: "flight-ops",
    level: "E-7",
    question: "When checking crew readiness prior to extending flight quarters past normal watch length, what human-factor risk must an E-7 actively manage?",
    options: [
      "Crew fatigue, dehydration, heat/cold stress, and task saturation — rotate watches, hydrate, and brief critical steps deliberately",
      "Assuming experienced sailors never get tired",
      "Doubling multitasking demands during the final launch",
      "Skipping meal reliefs to finish faster"
    ],
    answer: 0,
    ref: "OPNAVINST 5100.19F / NAVAIR 00-80T-120",
    rationale: "Fatigue and thermal stress degrade reaction time and judgment, driving human-error mishaps late in long evolutions. Chief-level watch management prevents complacency."
  },
  {
    id: "fo-31",
    topic: "flight-ops",
    level: "E-7",
    question: "Which two NATOPS chapters/appendices pair together to govern CV/CVN versus LHA/LHD flight operations on the January 2027 bib?",
    options: [
      "00-80T-105 (CV: Ch 3, 5, 7, 8) and 00-80T-106 (LHA/LHD: App G; Ch 2, 5, 6, 7, 9, 11)",
      "00-80R-14 and 00-80R-19",
      "51-50AAA-2 and 51-5-31",
      "17-1-537 and 19-1-163"
    ],
    answer: 0,
    ref: "Jan 2027 ABH E-7 Bibliography",
    rationale: "Knowing the exact bib scope helps focus study time: 00-80T-105 covers CV Chapters 3, 5, 7, 8; 00-80T-106 covers LHA/LHD Appendix G and Chapters 2, 5, 6, 7, 9, 11."
  },

  // ===================== AIRCRAFT HANDLING (ah-7 to ah-30) =====================
  {
    id: "ah-7",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking tie-down chains on a parked aircraft, why should chains be rigged with symmetrical opposing angles rather than all pulling in one direction?",
    options: [
      "To make them look neater for inspections",
      "To resist pitch, roll, yaw, and sliding forces equally as the ship moves in multiple axes",
      "To reduce the total number of chains needed to one",
      "Because deck padeyes only accept chains pointing forward"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 (WP 005 00–009 00)",
    rationale: "Opposing tie-down angles prevent slackening/shifting under rolling, pitching, and wind loads, keeping the aircraft locked solidly to the deck."
  },
  {
    id: "ah-8",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What visual sign on a shipboard tie-down chain assembly (TD-1A/B style) indicates an immediate need to pull it from service during inspection?",
    options: [
      "Light dust on the painted body",
      "Cracks, bent/deformed hooks, broken/missing locking latches, stretched links, or inoperable tensioning mechanism",
      "Normal stenciled ID markings",
      "Clean lubrication film on moving threads"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537",
    rationale: "Any structural deformation, crack, damaged latch, or faulty tensioner compromises load rating. Pull, tag defective, and replace immediately."
  },
  {
    id: "ah-9",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During aircraft elevator operations on a CVN or LHA/LHD, what must be verified before the elevator platform begins moving vertically?",
    options: [
      "Only that the deck edge strobe is off",
      "Aircraft fully clear of elevator seams/coaming, properly chocked & chained, stanchions/nets positioned, personnel clear of pinch/shear points, and positive comms between Elevator Operator and Deck Control",
      "That one wheel overhangs the edge to balance weight",
      "Towing tractor left hooked up with engine idling on a moving elevator"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-106",
    rationale: "Deck-edge elevators present extreme fall, crush, and aircraft-damage hazards. Complete clearance, tie-downs, stanchions, and positive comms are mandatory before motion."
  },
  {
    id: "ah-10",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why must a towed aircraft ALWAYS have a qualified brake rider seated in the cockpit during shipboard towing moves (unless an approved unmanned procedure applies)?",
    options: [
      "To operate the cockpit stereo",
      "To apply emergency braking immediately if the tow bar shears, disconnects, or the director calls an emergency stop",
      "To steer the tow tractor from inside the aircraft",
      "To waive the need for wing walkers"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "If a tow bar fails on a pitching deck, a runaway aircraft can cause catastrophic injury and damage. The brake rider provides immediate independent stopping capability."
  },
  {
    id: "ah-11",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is the role of the whistle carried by wing walkers and tail walkers during aircraft towing?",
    options: [
      "To cheer on the tractor driver for fast moves",
      "To deliver an instant audible stop warning if clearance decreases or a hazard enters the path — noise overrides hand signals",
      "To signal break time in the hangar bay",
      "To test aircraft hearing protection"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "In loud flight/hangar decks, a sharp whistle blast immediately alerts the director and driver to stop movement before wingtip, tail, or personnel contact occurs."
  },
  {
    id: "ah-12",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Before connecting a tow bar to an aircraft nose gear, what critical precaution protects the steering mechanism?",
    options: [
      "Tow past the aircraft's nosewheel steering limit angle to make sharper turns",
      "Confirm steering bypass pin/scissor disconnect is set as required by the aircraft manual so hydraulic steering stops are not damaged",
      "Use any bent tow bar lying nearby",
      "Force the tow bar onto the fitting with a sledgehammer"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Bypassing steering limits or towing with the wrong pin configuration shears nose-gear steering stops, grounding the aircraft."
  },
  {
    id: "ah-13",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When spotting aircraft in the hangar bay, why must Chiefs maintain strict adherence to fire-lane, sprinkler-boundary, and egress-route clearances?",
    options: [
      "Purely for visual symmetry during Admiral visits",
      "To allow rapid firefighting hose/AFFF team access, unobstructed emergency egress, and full deluge/foam coverage if a fire erupts",
      "To maximize empty space for recreational gear",
      "Because hangar bay doors only open when aircraft face aft"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80R-14",
    rationale: "Blocked hangar fire lanes delay rescue and hose teams and restrict escape paths in low-visibility smoke."
  },
  {
    id: "ah-14",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What does the phrase 'chocks in, chains on' reinforce during aircraft spotting and post-recovery shutdown?",
    options: [
      "An optional courtesy during calm harbor days",
      "Mandatory immediate mechanical restraint once an aircraft halts so deck motion, jet blast, or brake bleed-off cannot cause unintended rolling",
      "Leaving chocks off until the next morning",
      "Using only chains on the tailhook"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 / 00-80T-120",
    rationale: "Hydraulic brake pressure bleeds off and ships roll unexpectedly. Immediate chocking and minimum initial chains secure the aircraft positively."
  },
  {
    id: "ah-15",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During aircraft jacking or maintenance moves inside the hangar bay, why is removing or verifying loose support equipment (SE) around adjacent aircraft important?",
    options: [
      "Loose SE prevents aircraft tires from rolling",
      "Unchocked carts/stands can slide during ship rolls into parked aircraft, fuel lines, or personnel — creating both damage and FOD hazards",
      "SE must always remain plugged in across fire lanes",
      "Only red-shirt crews worry about SE placement"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 (WP 005 00)",
    rationale: "All unattended SE aboard ship must be properly spotted, braked/chocked, and tied down as required by sea state."
  },
  {
    id: "ah-16",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which jersey color identifies Aviation Fuels personnel ('Grapes') responsible for aircraft fueling/defueling afloat?",
    options: [
      "Brown",
      "Purple",
      "Green",
      "White"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Purple jerseys identify aviation fuels personnel; Brown is Plane Captains/Line; Green is catapult/AG/maintenance/hook runners; White is safety/medical/QA/final checkers."
  },
  {
    id: "ah-17",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why should a shipboard tow tractor operator NEVER jump-start or bypass a malfunctioning safety interlock (such as a neutral-start or parking-brake switch)?",
    options: [
      "Bypassing interlocks risks sudden uncontrolled movement, crushing injuries, and aircraft collisions on crowded decks",
      "Safety interlocks are only needed ashore",
      "Bypassing is acceptable during night watches",
      "Interlocks exist only to drain battery power"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-96 (WP 005 00)",
    rationale: "Defective SE with bypassed safety features must be tagged out of service immediately and reported through proper maintenance channels."
  },
  {
    id: "ah-18",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When transitioning a shipboard aircraft from 'Initial Tie-Down' to 'Permanent' or 'Heavy Weather Tie-Down', what should the Hangar/Flight Deck Chief physically spot-check?",
    options: [
      "Trust verbal 'all good' reports from the hallway",
      "Spot-check actual aircraft securing points, total chain counts, quick-release orientation/tension, opposing angles, chocks, and flight-control locks",
      "Count only the empty chain bins",
      "Verify only the nose wheel chock"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537",
    rationale: "Deck Chiefs verify on-deck reality ('inspect what you expect') because missed chains or wrong tie-down points lead to catastrophic shifting in heavy seas."
  },
  {
    id: "ah-19",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is a major risk when two sailors walk/work between a moving aircraft nosewheel and a parked tow tractor?",
    options: [
      "Radio interference",
      "Severe pinch/crush hazard if the tractor surges, rolls, or the aircraft brakes release unexpectedly",
      "Paint scuffing on the tow bar",
      "Minor ear ringing"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 / 00-80T-120",
    rationale: "Never step across or linger inside crush zones between tractors, tow bars, and landing gear while equipment is energized or moving."
  },
  {
    id: "ah-20",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is the purpose of grounding (static bonding) an aircraft when parked for fueling or defueling?",
    options: [
      "To charge the aircraft battery faster",
      "To equalize electrical potential between aircraft, fueling gear, and deck/ground so static sparks cannot ignite fuel vapors",
      "To lock the landing gear in place",
      "To test shipboard radar emissions"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Fuel flowing through hoses generates static charge. Bonding/grounding dissipates potential safely before opening fuel caps or coupling nozzles."
  },
  {
    id: "ah-21",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During tight hangar deck moves around folded-wing aircraft and weapons elevators, what should a Director do if a wing walker disappears from sight?",
    options: [
      "Keep rolling slowly until the walker reappears",
      "Stop the move immediately until visual or positive radio contact is re-established",
      "Speed up to clear the blind spot quickly",
      "Assume the path is still clear from 2 minutes ago"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Lost sightline with any safety walker is an automatic STOP condition—never guess clearances around expensive, fragile airframes."
  },
  {
    id: "ah-22",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why does `NAVAIR 17-1-537` appear on every ABH E-7 bibliography alongside `NAVAIR 00-80T-120`?",
    options: [
      "It governs crew advancement exam grading",
      "It is the authoritative technical manual for aircraft securing/handling procedures and restraining devices (chains, tiedowns, chocks, components)",
      "It sets ashore runway lighting patterns",
      "It covers shipboard correspondence formatting"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 (WP 005 00, 006 00, 007 00, 009 00)",
    rationale: "17-1-537 specifies exact approved restraining devices, inspection criteria, and securing techniques to keep aircraft safe afloat and ashore."
  },
  {
    id: "ah-23",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a hangar bay spotting move, you notice hydraulic fluid leaking beneath the main landing gear of the aircraft being repositioned. What is the correct Chief-level action?",
    options: [
      "Ignore it and finish parking before reporting",
      "Stop movement as safe, notify Flight Deck/Hangar Control & Squadron Maintenance, contain the spill to prevent slip/fire hazard, and verify FOD/safety clearance",
      "Spray seawater over the hangar bay deck to dilute the fluid",
      "Wipe it up with bare hands and discard rags in regular trash"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Hydraulic leaks create both slip/fire hazards and potential brake/steering failure during towing. Immediate containment, reporting, and maintenance verification protect crew and aircraft."
  },
  {
    id: "ah-24",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When positioning chocks against an aircraft main wheel, how should the chocks be placed for maximum holding power?",
    options: [
      "Tightly fore and aft against the tire tread perpendicular to the direction of roll (never sideways)",
      "Six inches away from the tire so the wheel can get a running start",
      "Only behind the right tire",
      "On top of the tie-down chain hook"
    ],
    answer: 0,
    ref: "NAVAIR 17-1-537",
    rationale: "Snug fore-and-aft placement prevents initial momentum from building before the tire climbs or pushes the chock."
  },
  {
    id: "ah-25",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which jersey color identifies Plane Captains / Air Wing Line personnel responsible for pre-flight checks and aircraft servicing coordination?",
    options: [
      "Yellow",
      "Red",
      "Brown",
      "Purple"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Brown jerseys denote Plane Captains and Air Wing line personnel."
  },
  {
    id: "ah-26",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is the purpose of a ballast plate (such as the GSU-383/E referenced alongside the A/S32A-49 tow tractor in NAVAIR 19-1-163)?",
    options: [
      "To reflect radar signals off the bow",
      "To provide proper vehicle traction and gross weight balance when towing heavy aircraft on wet or oily ship decks",
      "To serve as an emergency aircraft landing ramp",
      "To store extra tie-down chains inside the cab"
    ],
    answer: 1,
    ref: "NAVAIR 19-1-163 (WP 003 00 — verify once manual obtained)",
    rationale: "Adequate tractor ballast prevents wheelspin, sliding, and jackknifing when towing heavy aircraft on slick steel decks. Verify exact specs once 19-1-163 is obtained."
  },
  {
    id: "ah-27",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Before towing an aircraft across flight deck catapult tracks, arresting gear cables, or elevator gaps, what operational rule should the director apply?",
    options: [
      "Stop the aircraft with its main wheel resting directly on top of a wet wire",
      "Cross smoothly at controlled speed and angle per deck NATOPS, ensuring cables/shuttles are safe/retracted and never parking on top of active tracks or wires",
      "Accelerate sharply to jump over the shuttle",
      "Allow deck hands to lift the wire manually while towing"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120",
    rationale: "Controlled crossing prevents tire/gear damage, tow-bar shock loads, and fouling of arresting/catapult hardware."
  },
  {
    id: "ah-28",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking hangar bay crane/hoist rigging used for SE or aircraft support tasks, who is authorized to operate shipboard weight-handling equipment?",
    options: [
      "Any sailor available on the mess decks",
      "Only properly qualified, licensed, and briefed operators working under a designated rigger/signalman",
      "Only visitors observing the move",
      "Unlicensed personnel if a petty officer watches from across the bay"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 / OPNAVINST 5100.19F",
    rationale: "Weight-handling qualification and pre-use inspections prevent dropped loads, rigging failures, and severe crushing casualties."
  },
  {
    id: "ah-29",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why should aircraft wings or rotor blades be folded/secured according to the approved aircraft manual before lowering on a shipboard elevator?",
    options: [
      "To clear narrow hangar bay doors, overhead piping/sprinklers, and elevator shaft boundaries safely",
      "To increase wind drag while going down",
      "To hide markings from Pri-Fly",
      "Folding blades is optional during tight hangar moves"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / 00-80T-106",
    rationale: "Shipboard hangar bays and elevators have tight vertical and horizontal clearances. Folding/securing wings or blades prevents costly structural strikes."
  },
  {
    id: "ah-30",
    topic: "aircraft-handling",
    level: "E-7",
    question: "As Hangar Deck Chief, how do you enforce tool and rag accountability around aircraft being handled or serviced?",
    options: [
      "Check toolboxes once per deployment",
      "Require continuous Tool Control Program (TCP) accountability before/after tasks and immediate stop-and-search if any tool, pin, or fastener is missing",
      "Leave extra sockets on aircraft tires so they are easy to reach",
      "Discard missing-tool reports silently"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "A single missing wrench or pin can cause catastrophic FOD or jammed flight controls. Chiefs enforce strict, blame-free immediate reporting of missing tools."
  }
]);
