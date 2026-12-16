/* ============================================================================
   ABHC E-7 Study Guide — Vol 2 Question Bank: Flight Ops & Aircraft Handling
   61 Original Scenario-Based E-7 Questions:
     - flight-ops: 31 (fo-32 through fo-62)
     - aircraft-handling: 30 (ah-31 through ah-60)
   OPSEC: Unclassified general-knowledge training scenarios only. No CUI.
   ============================================================================ */

window.ABHC_QUESTIONS = (window.ABHC_QUESTIONS || []).concat([
  /* --------------------------------------------------------------------------
     FLIGHT OPERATIONS (fo-32 through fo-62) — 31 Questions
     -------------------------------------------------------------------------- */
  {
    id: "fo-32",
    topic: "flight-ops",
    level: "E-7",
    question: "During night fixed-wing recovery on a CVN, the Optical Landing System (OLS) ball is confirmed off-glidepath by a returning pilot while Pri-Fly shows normal power. Which coordination step should the ABHC initiate immediately?",
    options: [
      "Recommend holding further approaches and verify OLS calibration status with Air Boss",
      "Direct the flight deck lighting technician to dim all centerline lights by fifty percent",
      "Order the landing area cleared of all arresting gear crews before continuing recoveries",
      "Shift recovery immediately to manual LSO talk-down until maintenance resets the system"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / VLA-GSB-8-RT",
    rationale: "An unverified or off-glidepath OLS presents an immediate controlled-flight-into-ramp hazard. Recommending a hold while verifying VLA calibration with the Air Boss ensures safe approach guidance before resuming recovery."
  },
  {
    id: "fo-33",
    topic: "flight-ops",
    level: "E-7",
    question: "While reviewing pre-deployment Visual Landing Aids (VLA) certification records under VLA-GSB-8-RT, the ABHC notes an amber status light on the deck-edge control panel was repaired using a non-NVD-compatible spare. What is the correct disposition?",
    options: [
      "Document the variance in the deck log and brief only the incoming night watch team",
      "Place the light in an out-of-service status and notify VLA certification authorities",
      "Operate the light on minimum intensity during night evolutions with Air Boss approval",
      "Accept the repair for daytime operations only and defer replacement until post-cruise"
    ],
    answer: 1,
    ref: "VLA-GSB-8-RT",
    rationale: "Non-compatible components void VLA lighting certification and degrade night vision device safety. The fixture must be tagged out/reported and resolved through proper certification channels before night use."
  },
  {
    id: "fo-34",
    topic: "flight-ops",
    level: "E-7",
    question: "On a CVN, a catapult shot is suspended mid-cycle after an aircraft develops a hydraulic leak on the shuttle track. Which supervisory priority comes first before clearing the deck for the next launch?",
    options: [
      "Direct the air wing maintainers to perform a temporary pressure patch on the active track",
      "Resume bow launches on the adjacent track immediately once the pilot shuts down engines",
      "Secure the affected catapult, isolate fluid hazards, and re-spot the disabled aircraft",
      "Shift all awaiting aircraft to the waist catapults while leaving fluid cleanup for later"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-105 (Ch 3, 5)",
    rationale: "Hydraulic fluid on a launch track creates severe slip, fire, and tire-skid hazards. Securing the catapult, isolating/cleaning the spill, and clearing the foul must precede resuming adjacent or subsequent launches."
  },
  {
    id: "fo-35",
    topic: "flight-ops",
    level: "E-7",
    question: "Comparing CV/CVN recovery operations with LHA/LHD amphibious assault deck operations, which operational difference most directly changes how the ABHC manages the landing area?",
    options: [
      "CV/CVN decks prohibit concurrent fueling operations anywhere aft of the island structure",
      "CV/CVN decks assign arresting gear recovery supervision solely to the Air Wing LSO team",
      "LHA/LHD decks rely exclusively on catapult-assisted launches for all rotary-wing sorties",
      "LHA/LHD decks integrate simultaneous multi-spot helo ops with vertical-lift transitions"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-105 / 00-80T-106",
    rationale: "Unlike fixed-wing angled-deck cyclic recoveries on CV/CVN, LHA/LHD decks manage multiple helicopter/VSTOL spots simultaneously, demanding dynamic rotor-arc, jet-blast, and spot-clearance coordination."
  },
  {
    id: "fo-36",
    topic: "flight-ops",
    level: "E-7",
    question: "During simultaneous V-22 and heavy helicopter operations on an LHD, a newly qualified LSE positions a deck crewmember inside the aft exhaust sector of a turning tiltrotor. How should the ABHC intervene?",
    options: [
      "Instruct the crewmember to crouch behind the tow bar until rotor wash dissipates",
      "Halt the evolution and relocate personnel clear of high-velocity exhaust",
      "Direct Pri-Fly to reduce engine RPM briefly while the crewmember finishes chocking",
      "Wait until the launch sequence finishes before counseling the LSE in the ready room"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106",
    rationale: "Tiltrotor proprotor downwash and hot exhaust create immediate injury and debris hazards. An ABHC must stop the unsafe condition immediately and reposition personnel out of the hazard zone."
  },
  {
    id: "fo-37",
    topic: "flight-ops",
    level: "E-7",
    question: "Aboard an LPD conducting night embarked-helicopter operations, deck pitch exceeds the aircraft's launch-and-recovery envelope during a passing squall. What action must flight deck leadership enforce?",
    options: [
      "Direct the LSE to hold the pilot in a low hover five feet above the landing circle",
      "Authorize an expedited launch while the ship temporarily turns twenty degrees into wind",
      "Suspend deck operations, secure the aircraft with full chains, and notify the Bridge",
      "Maintain Green Deck status with reduced crew on deck while awaiting better conditions"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-126",
    rationale: "Exceeding ship-motion limits (pitch/roll) removes the safety margin for launch/recovery. Operations must be suspended, aircraft secured against sliding, and the Bridge/CO informed."
  },
  {
    id: "fo-38",
    topic: "flight-ops",
    level: "E-7",
    question: "When coordinating flight quarters aboard an ESB (Expeditionary Sea Base) versus an LPD, which factor requires heightened ABHC oversight during deck-edge cargo and aircraft staging?",
    options: [
      "Smaller hangar volume prevents conducting any concurrent aircraft washdown evolutions",
      "Nuclear propulsion exhaust plumes require continuous downwind shift of flight quarters",
      "Absence of any arresting wire engines increases required fixed-wing approach spacing",
      "Large open mission decks with variable cargo loads complicate obstacle and FOD control"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-126",
    rationale: "ESB platforms host expansive, flexible mission decks where variable mission cargo, boats, and vehicles stage near flight spots, raising clearance, wind-turbulence, and FOD oversight demands."
  },
  {
    id: "fo-39",
    topic: "flight-ops",
    level: "E-7",
    question: "Under Aircraft Signals NATOPS (NAVAIR 00-80T-113), during daytime operations a pilot turns toward a Plane Director who is positioned directly in front of the nose. Which signal indicates the pilot should move straight ahead?",
    options: [
      "Arms bent at elbows, palms facing the director, moving backward toward shoulders",
      "Right arm extended down at forty-five degrees with left arm horizontal across chest",
      "Both arms extended straight down with wands crossed horizontally at knee height",
      "Arms raised overhead waving inward toward the center of the body repeatedly"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-113",
    rationale: "In 00-80T-113, the standard 'Come Ahead' signal places arms bent at the elbows with palms toward the director, beckoning backward toward the shoulders in a controlled repeated motion."
  },
  {
    id: "fo-40",
    topic: "flight-ops",
    level: "E-7",
    question: "During night helicopter recovery on an LHA, the LSE receives an urgent call from the Flight Deck Officer that the landing spot is fouled by loose tie-down chains. Which illuminated wand signal directs an immediate wave-off?",
    options: [
      "Both illuminated wands swept horizontally side to side across the lower shins",
      "Both illuminated wands held stationary pointing straight out toward the deck edge",
      "Both illuminated wands crossed overhead in a rapid scissor motion above the head",
      "One illuminated wand held steadily vertical with the other rotating at waist level"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-113",
    rationale: "Crossing illuminated wands overhead in a rapid wave-off motion unambiguously instructs an approaching helicopter pilot to abort the landing and climb safely away from the fouled spot."
  },
  {
    id: "fo-41",
    topic: "flight-ops",
    level: "E-7",
    question: "Before giving a turning fixed-wing pilot the 'Fire / Engine Shutdown' signal after an incident near the bow, what must the Plane Director verify under NAVAIR 00-80T-113 discipline?",
    options: [
      "That the catapult officer has personally released the holdback bar from the shuttle",
      "That the Air Wing LSO has logged the engine serial number inside the recovery binder",
      "That adjacent aircraft have retracted their refueling probes and folded outer wings",
      "That the aircraft is fully chocked, the emergency is confirmed, and eye contact exists"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-113",
    rationale: "Critical signals such as emergency shutdown require unmistakable eye contact/acknowledgment, verified aircraft restraint where applicable, and clear confirmation of the reason so pilots react accurately."
  },
  {
    id: "fo-42",
    topic: "flight-ops",
    level: "E-7",
    question: "During a high-tempo CVN respot, the Air Boss directs an aircraft to remain spotted 'just shy' of the foul line while recovery commences. What should the Flight Deck Chief (ABHC) do?",
    options: [
      "Notify Air Boss the spot fouls recovery clearance and recommend shifting or holding",
      "Accept the spot provided the aircraft's nosewheel is chocked and tied with four chains",
      "Reduce the number of arresting wires rigged from four to three to widen the margin",
      "Proceed as ordered but station two yellow shirts beside the wingtip to monitor drift"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Foul-line discipline is absolute; 'just shy' violates wingspan safety margins during off-center landings or bolters. The ABHC must speak up immediately and advise Air Boss of the unsafe foul."
  },
  {
    id: "fo-43",
    topic: "flight-ops",
    level: "E-7",
    question: "A CVN prepares to launch an aircraft carrying hung ordnance returned from a previous sortie during recovery-to-launch turnaround. Which coordination step is essential for ABHC supervision?",
    options: [
      "Keep ordnance status off the Ouija Board until the next air-plan brief is completed",
      "Verify positive separation from hot-fueling spots and confirm arming crew clearance",
      "Direct Plane Captains to install intake covers prior to the ordnance team approaching",
      "Permit unrestricted deck transit across the forward catapults during weapon checks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105",
    rationale: "Hung or live ordnance requires strict hero/hazard separation, continuous tracking in Flight Deck Control, cleared arming/de-arming lanes, and separation from fueling and unnecessary personnel."
  },
  {
    id: "fo-44",
    topic: "flight-ops",
    level: "E-7",
    question: "During a daytime recovery, an approaching jet declares a single-engine emergency and requests an immediate straight-in trap. Which deck-level preparation has highest immediate priority?",
    options: [
      "Launch all remaining spotted bow aircraft before allowing the emergency to land",
      "Lower all deck-edge elevators to hangar bay level to isolate potential fuel spills",
      "Deploy the emergency barricade immediately even though the hook is fully operational",
      "Clear the landing area, verify arresting gear readiness, and position crash/salvage"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-105",
    rationale: "For a trap-capable emergency aircraft, clearing the landing area, verifying wire settings/arresting gear readiness, and staging crash/fire/salvage crews protects the pilot and ship without unnecessary delay."
  },
  {
    id: "fo-45",
    topic: "flight-ops",
    level: "E-7",
    question: "Abolishing a rigid 'launch at all costs' mindset, what ORM factor should trigger the ABHC to recommend a brief tactical pause during an extended Cyclic Ops day?",
    options: [
      "Repeated signal errors, rushed checks, and rising near-miss reports on deck",
      "Arrival of a routine mail delivery helicopter twenty minutes ahead of schedule",
      "Temporary loss of one hangar bay coffee mess during scheduled potable water testing",
      "Minor disagreement between two squadrons over which aircraft launches first in order"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / OPNAVINST 3500.39",
    rationale: "Degrading signal discipline, rushed verifications, and near-miss clusters are classic leading indicators of cumulative fatigue and task saturation requiring an immediate ORM reset."
  },
  {
    id: "fo-46",
    topic: "flight-ops",
    level: "E-7",
    question: "While preparing an LHA flight deck for night NVG operations, the ABHC observes bright white light spilling from an open hangar bay hatch onto the aft landing spot. What is the immediate impact and fix?",
    options: [
      "White light improves depth perception; leave the hatch open until the first trap ends",
      "White light causes NVG blooming and blinds pilots; enforce light-discipline closure",
      "White light only affects fixed-wing pilots; resume helicopter approaches without delay",
      "White light cancels the need for deck-edge perimeter lights on the affected aft spot"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 / VLA-GSB-8-RT",
    rationale: "Uncontrolled white light triggers NVG blooming and temporary loss of night adaptation, creating severe landing risk. Immediate hatch closure and lighting discipline restore NVG safety."
  },
  {
    id: "fo-47",
    topic: "flight-ops",
    level: "E-7",
    question: "During hot-refueling operations on a CVN flight deck at night, which condition requires immediately terminating fuel flow rather than continuing under observation?",
    options: [
      "Completion of a scheduled radio check between Pri-Fly and the Crash/Salvage team",
      "A ship course adjustment of five degrees conducted gently during steady winds",
      "Detection of static-grounding wire detachment or visible fuel mist near hot exhaust",
      "A routine crew rotation of the safety observer outside the marked fueling perimeter"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-105 / 00-80T-109",
    rationale: "Loss of electrical bonding/grounding or fuel vapor/mist near an ignition source creates an extreme flash-fire risk. Hot refueling must stop immediately until the hazard is eliminated."
  },
  {
    id: "fo-48",
    topic: "flight-ops",
    level: "E-7",
    question: "On a CVN, why must the ABHC verify that arresting gear wire height and purchase-cable clearances are reported clear after a deck washdown or heavy rain squall?",
    options: [
      "Wet non-skid and displaced run-out supports can foul hook engagement or retract lines",
      "Rainwater automatically triggers the emergency barricade stanchions to raise half-way",
      "Washdown soap permanently voids the catapult steam pressure certification overnight",
      "Standing water prevents the arresting gear engines from reaching hydraulic pressure"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105",
    rationale: "Checking wire posture, supports, and clear run-out lanes after washdown or severe weather confirms debris or shifted gear will not interfere with safe arresting hook engagement."
  },
  {
    id: "fo-49",
    topic: "flight-ops",
    level: "E-7",
    question: "When an unfamiliar allied helicopter crew prepares to conduct cross-deck qualification aboard an LPD, which pre-evolution coordination step reduces risk the most?",
    options: [
      "Assign only the newest third-class petty officers to run the spot so they gain skill",
      "Omit the pre-flight brief to avoid confusing crews with differing standard phrasing",
      "Conduct a joint brief covering ship motion limits, deck signals, and radio phrases",
      "Require the visiting pilot to fly with all cockpit exterior navigation lights off"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-126 / 00-80T-113",
    rationale: "Interoperability briefs align terminology, hand/wand signals, wave-off cues, fuel hookups, and ship-motion envelopes before the aircraft ever enters the landing pattern."
  },
  {
    id: "fo-50",
    topic: "flight-ops",
    level: "E-7",
    question: "Which watch team dynamic best reflects an ABHC effectively managing watch-to-watch turnover during 24-hour sustained flight operations?",
    options: [
      "Allowing outgoing supervisors to depart once the incoming Chief signs the deck log",
      "Conducting a face-to-face deck walk covering downed SE, foul spots, and fatigue hot-spots",
      "Passing turnover exclusively by email so the flight deck remains completely quiet",
      "Skipping aircraft tie-down verification during turnover whenever seas remain under three feet"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "A thorough face-to-face turnover ensures the incoming team inherits exact situational awareness on degraded gear, non-standard spots, live ordnance, weather, and crew fatigue."
  },
  {
    id: "fo-51",
    topic: "flight-ops",
    level: "E-7",
    question: "During recovery on an LHD, a helicopter reports a master caution light for transmission chip warning while on short final. What is the ABHC's immediate deck responsibility?",
    options: [
      "Order the pilot to wave off for fifteen minutes while Flight Deck Control checks records",
      "Direct tow tractor crews to drive beneath the rotor arc immediately to prepare hooking",
      "Shut off all deck perimeter lighting so the pilot can concentrate on cockpit gauges",
      "Clear the landing spot, hold adjacent rotors clear, and stage firefighting personnel"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-106",
    rationale: "A transmission chip warning may precede imminent power loss. Clearing the spot, keeping adjacent rotor wash/personnel clear, and staging crash/fire teams prepares for an immediate landing."
  },
  {
    id: "fo-52",
    topic: "flight-ops",
    level: "E-7",
    question: "Under NAVAIR 00-80T-113, when two Plane Directors execute a planned hand-off of a taxiing aircraft near a crowded elevator pocket, what behavior prevents conflicting commands?",
    options: [
      "The receiving director waves continuously while the releasing director turns his back",
      "The releasing director keeps control until the pilot visibly acknowledges the new director",
      "Only the Flight Deck Officer signals while both directors walk behind the wingtips",
      "Both directors give simultaneous matching turn signals until the nose clears the line"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-113",
    rationale: "Unambiguous control transfer requires the releasing director to maintain positive control until the pilot acknowledges the receiving director, eliminating dual-command confusion."
  },
  {
    id: "fo-53",
    topic: "flight-ops",
    level: "E-7",
    question: "While overseeing nighttime VLA inspections on a CVN, you find that two deck-edge lineup lights are out just prior to launching the final recovery event. What is the appropriate Chief-level action?",
    options: [
      "Tape flashlights onto the scupper edge to simulate missing deck-edge lights temporarily",
      "Cancel the remainder of the deployment's night syllabus pending dry-dock availability",
      "Ignore the outages because the OLS ball completely replaces lineup lighting at night",
      "Report the discrepancy immediately to Air Boss and assess against VLA minimum limits"
    ],
    answer: 3,
    ref: "VLA-GSB-8-RT / NAVAIR 00-80T-105",
    rationale: "VLA minimum operational requirements govern whether night recovery may proceed. Prompt reporting allows Air Boss/CO to apply proper waivers, repairs, or operational restrictions."
  },
  {
    id: "fo-54",
    topic: "flight-ops",
    level: "E-7",
    question: "During heavy-weather deck operations with green water occasionally washing over the bow, which launch-area discipline protects both personnel and aircraft?",
    options: [
      "Restrict bow access to essential personnel, verify safety harnesses, and adjust tempo",
      "Remove all tie-down chains early so aircraft can accelerate faster into headwinds",
      "Disable the deck-edge speaker announcements so crews can hear approaching wave crests",
      "Keep extra spotters standing on the catwalk edge to warn when large swells approach"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Green water over the bow creates extreme sweep-over and slip hazards. Limiting exposure, enforcing deck-edge PPE/restraints, and slowing tempo preserves crew safety."
  },
  {
    id: "fo-55",
    topic: "flight-ops",
    level: "E-7",
    question: "On a CVN, an aircraft suffers a cold catapult shot and fails to achieve flying speed off the bow. What is the ABHC's immediate post-event control priority?",
    options: [
      "Direct maintenance crews to inspect the shuttle without notifying Pri-Fly or Bridge",
      "Resume routine taxi evolutions across the waist catapults during initial SAR muster",
      "Clear non-essential crew from the bow, secure the catapult, and preserve evidence",
      "Order the next aircraft immediately forward to launch before wind conditions change"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-105",
    rationale: "A cold catapult shot is a major flight-deck mishap requiring immediate suspension on the affected track, securing equipment, crew safety/muster, SAR support, and evidence preservation."
  },
  {
    id: "fo-56",
    topic: "flight-ops",
    level: "E-7",
    question: "During LPD day flight operations, the Officer of the Deck reports shifting winds that create severe superstructure turbulence over the spot. What should the Flight Deck Chief recommend?",
    options: [
      "Turn on the hangar bay washdown system to flatten the turbulent airflow across deck",
      "Continue normal landings using twice as many tie-down runners standing near the spot",
      "Coordinate with OOD/Bridge for a better relative wind before resuming landings",
      "Instruct the approaching helicopter to land tail-first to counteract the air burble"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-126",
    rationale: "Superstructure air burble degrades helicopter tail-rotor authority and controllability. Coordinating a course/speed adjustment with the Bridge restores a safe relative wind envelope."
  },
  {
    id: "fo-57",
    topic: "flight-ops",
    level: "E-7",
    question: "How does sound-powered phone discipline on the primary flight deck handling net directly prevent aircraft collisions during night respots?",
    options: [
      "It ensures short, standardized read-backs on foul lines, elevator moves, and status",
      "It eliminates the need for any visual hand signals or whistles from wing walkers",
      "It replaces Flight Deck Control's physical Ouija Board with voice-only tracking",
      "It allows junior sailors to share weather updates and meal schedules without waiting"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Clear, concise, standardized net calls prevent stepped-on transmissions and misunderstandings about which aircraft is cleared to move, which spot is open, or when an elevator is in motion."
  },
  {
    id: "fo-58",
    topic: "flight-ops",
    level: "E-7",
    question: "Before authorizing a CVN barricade rigging evolution for an airborne emergency, which verification protects deck crews during the rapid transition from normal recovery?",
    options: [
      "Leave the #3 arresting wire stowed in the deck groove until the aircraft touches down",
      "Allow fuel trucks to remain parked near the island centerline during the barricade trap",
      "Instruct the flight deck crew to stand inside the run-out area to catch stray debris",
      "Ensure the landing area is cleared of taxiing gear and confirm stanchion personnel clear"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-105",
    rationale: "Barricade rigging and arrestment carry massive stored-energy rebound hazards. Confirming the landing area and stanchion zones are completely clear protects personnel before engagement."
  },
  {
    id: "fo-59",
    topic: "flight-ops",
    level: "E-7",
    question: "During an operational readiness evaluation on an LHA, a deck team completes a fast turnaround but skips the post-launch FOD sweep because 'nothing fell off.' What should the ABHC do?",
    options: [
      "Praise the team's speed and record the skipped sweep as an optional efficiency gain",
      "Correct the deviation immediately and restore mandatory FOD checks before next launch",
      "Delay addressing the omission until the end-of-quarter divisional counseling cycle",
      "Restrict FOD sweeps strictly to daytime evolutions when small bolts are easier to see"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 / 00-80T-120",
    rationale: "Normalizing skipped FOD checks is a classic precursor to catastrophic engine ingestion. Chiefs must immediately enforce the standard and reinforce why 'nothing appeared to fall' is never enough."
  },
  {
    id: "fo-60",
    topic: "flight-ops",
    level: "E-7",
    question: "While operating on an ESB with embarked small-boat and aviation detachments sharing the same deck zone, which control measure best prevents conflicting traffic flows?",
    options: [
      "Establish a single controlling authority in flight quarters with clear zone briefs",
      "Divide the deck informally between detachments so each self-dispatches as needed",
      "Schedule all aircraft refueling simultaneously beneath active small-boat gantry cranes",
      "Permit boat cranes to operate freely whenever helicopters remain below hover altitude"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-126",
    rationale: "Unity of command is essential on multi-mission decks. A single controlling authority coordinating aviation, crane, and deck traffic prevents catastrophic interference and overhead hazards."
  },
  {
    id: "fo-61",
    topic: "flight-ops",
    level: "E-7",
    question: "A newly arrived petty officer in your division admits he does not remember the exact night wand signal for 'Release Brakes' from NAVAIR 00-80T-113 ten minutes before flight quarters. What is the right ABHC action?",
    options: [
      "Allow him to proceed provided he holds his illuminated wands slightly brighter than usual",
      "Tell him to watch the sailor next to him during launch and copy every hand movement",
      "Pull him from the directing spot immediately, assign a qualified backup, and retrain",
      "Assign him to direct the final aircraft of the cycle when deck tempo slows down"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-113 / 00-80T-120",
    rationale: "Putting an unready director in front of live aircraft compromises safety and violates qualification standards. Immediate relief, qualified backfill, and remediation uphold E-7 accountability."
  },
  {
    id: "fo-62",
    topic: "flight-ops",
    level: "E-7",
    question: "During prolonged high-tempo flight ops in extreme summer heat, which proactive measure best preserves flight deck crew performance and safety across consecutive cycles?",
    options: [
      "Cancel scheduled hydration breaks to shorten the turnaround interval by two minutes",
      "Enforce work-rest rotation, hydration, shade staging, and heat-stress symptom checks",
      "Require crews to wear heavier foul-weather parkas to block direct radiant sunlight",
      "Keep all reserves standing in direct jet-blast lanes so reliefs take under ten seconds"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-105 / OPNAVINST 3500.39",
    rationale: "Heat stress directly degrades judgment, reaction time, and signal accuracy. Structured work-rest cycles, hydration, and active monitoring keep flight deck crews sharp and safe."
  },

  /* --------------------------------------------------------------------------
     AIRCRAFT HANDLING (ah-31 through ah-60) — 30 Questions
     -------------------------------------------------------------------------- */
  {
    id: "ah-31",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Under NAVAIR 17-1-537 (Securing Devices), why must a Chief verify that tie-down chain tensioning devices are fully locked and within proper working-angle limits after shifting into Heavy Weather tie-down?",
    options: [
      "Excessive chain angle permanently disables the ship's cathodic protection system",
      "Unlocked hooks automatically increase the ship's rolling period during heavy swells",
      "Over-tightened shallow-angle chains reduce tire life without changing holding force",
      "Improper angles or unlocked tensioners allow shock-loading and progressive loosening"
    ],
    answer: 3,
    ref: "NAVAIR 17-1-537 (WP 005–009)",
    rationale: "Ship motion induces severe dynamic shock loads. Correct chain angles and positively locked tensioners distribute loads symmetrically and prevent chains from working loose or failing."
  },
  {
    id: "ah-32",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When inspecting securing devices under NAVAIR 17-1-537 WP 005–009, an inspector finds a TD-series tie-down chain showing elongated links and twisted hook throats. What action is mandatory?",
    options: [
      "Use two defective chains together on the same padeye to equalize the rated load",
      "Tag the chain out of service immediately, segregate it, and initiate replacement",
      "Re-mark the chain with yellow paint and restrict it strictly to calm hangar bay use",
      "Hammer the twisted hook back to profile before placing it on the next aircraft"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 (WP 005–009)",
    rationale: "Elongation and twisting indicate structural yielding beyond elastic limits. Defective securing hardware must never be repaired informally or downgraded; it must be removed from service immediately."
  },
  {
    id: "ah-33",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a CVN hangar bay evolution, an A/S32A-49 shipboard tow tractor is prepared to move a heavy fixed-wing aircraft up a slight deck camber. Why does NAVAIR 19-1-163 govern ballast configurations such as the GSU-383/E?",
    options: [
      "Proper ballast increases traction and braking stability without overloading components",
      "Ballast plates insulate the tractor battery bank from hangar bay salt-spray corrosion",
      "Ballast plates replace the need for a brake rider inside the towed aircraft cockpit",
      "Adding ballast raises top towing speed to clear aircraft elevators in half the time"
    ],
    answer: 0,
    ref: "NAVAIR 19-1-163",
    rationale: "Ballast configurations match tow-tractor weight and traction to the aircraft load and deck slope, reducing wheel-slip, loss of steering, and jackknife risk during wet or pitched conditions."
  },
  {
    id: "ah-34",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Before authorizing a newly arrived airman to operate an A/S32A-49 tow tractor under NAVAIR 00-80T-96 SE handling guidelines, which prerequisite must the ABHC verify?",
    options: [
      "Completion of an online shipboard firefighting refresher within the last five years",
      "That the sailor owns personal steel-toe boots and has ridden inside a cockpit once",
      "Current SE operator licensing, medical qualification, and documented check-ride",
      "A verbal recommendation from the outgoing shift supervisor inside the ready room"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-96 / 19-1-163",
    rationale: "Unlicensed or unqualified SE operation creates severe collision and injury risk. Valid licensing, required medical/vision standards, and demonstrated competency must be verified before dispatch."
  },
  {
    id: "ah-35",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When towing an aircraft with a coupled tractor during wet flight-deck conditions, why does NAVAIR 00-80T-96 emphasize slow, smooth throttle and braking inputs?",
    options: [
      "Smooth inputs eliminate the requirement for wing walkers when crossing the foul line",
      "Rapid acceleration can trigger the aircraft's airborne collision avoidance alarm",
      "Abrupt torque or braking induces jackknifing, nose-gear overload, and shear-pin failure",
      "Slow towing preserves the tow bar's decorative paint coating against salt air wear"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-96",
    rationale: "Wet non-skid and ship motion drastically reduce tire traction. Smooth acceleration, wide turns, and gentle braking prevent skidding, jackknifing, and damaging nose-gear steering stops."
  },
  {
    id: "ah-36",
    topic: "aircraft-handling",
    level: "E-7",
    question: "While moving a folded-wing jet across a deck-edge elevator onto the flight deck, the elevator operator notices an abnormal hydraulic shudder during ascent. What is the immediate supervisory response?",
    options: [
      "Stop elevator movement, lock controls, secure aircraft, and call maintenance",
      "Direct two additional crewmembers to jump onto the platform edge to test balance",
      "Lower the elevator halfway and continue moving aircraft manually across the gap",
      "Increase ascent speed slightly to clear the shudder zone before stopping at top"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / 00-80T-105",
    rationale: "Abnormal elevator shudder or hydraulic anomalies can indicate a serious mechanical or stanchion fault. Halting movement, securing the aircraft, and notifying engineering prevents catastrophic damage."
  },
  {
    id: "ah-37",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a deck-edge elevator ride with an aircraft positioned aboard, where must non-essential handling crewmembers remain?",
    options: [
      "Riding astride the tow tractor hood to gain a clearer view of upper deck traffic",
      "Positioned inside the gap between the moving platform and fixed ship bulkhead",
      "Standing directly beneath the folded wingtips to steady the aircraft by hand",
      "Clear of the deck-edge drop and away from pinch points around stanchions"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120",
    rationale: "Deck-edge elevators present fatal fall, crush, and pinch hazards. Personnel must stay clear of stanchions, gaps, and exposed edges throughout platform travel."
  },
  {
    id: "ah-38",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Before towing an aircraft whose nose-wheel steering bypass pin is still installed, a junior sailor reports he cannot find the second spare shear pin for the tow bar. How should the ABHC respond?",
    options: [
      "Approve the tow using a standard steel bolt temporarily in place of the shear pin",
      "Delay the move until the authorized tow bar configuration and pins are confirmed",
      "Direct the driver to steer exclusively by applying differential main-gear braking",
      "Weld the existing shear-pin collar closed so it cannot break during heavy turns"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 / 00-80T-120",
    rationale: "Substituting bolts or non-approved fasteners defeats the tow bar's overload protection, risking severe nose-gear structural failure. Only authorized pins/hardware may be used."
  },
  {
    id: "ah-39",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a heavy-weather transit with Forecast Sea State 6, the ABHC conducts a hangar and flight deck chain-security walk. Which discovery requires immediate corrective action?",
    options: [
      "Chocks firmly wedged fore and aft against each main wheel with full chain tension",
      "Tie-down chains attached to non-rated aircraft antennas or unverified step rails",
      "Additional heavy-weather chains rigged symmetrically at opposing outward angles",
      "Completed heavy-weather tie-down verification log signed by the Aircraft Handling Officer"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 / 00-80T-120",
    rationale: "Tie-downs must connect strictly to designated aircraft mooring points and rated deck padeyes. Securing to non-rated fittings causes tearing, failure, and runaway aircraft in heavy seas."
  },
  {
    id: "ah-40",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When positioning an aircraft in the hangar bay next to an aqueous film-forming foam (AFFF) sprinkler boundary and fire lane, why must Chiefs refuse 'temporary' parking encroachments?",
    options: [
      "Sprinkler heads automatically discharge whenever a wingtip crosses painted stripes",
      "Encroached aircraft prevent the ship's barber shop ventilation from cycling air",
      "Encroachment voids the squadron's warranty coverage on main landing gear tires",
      "Blocked fire lanes prevent firefighting hose runs, egress, and rapid crash response"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120 / 00-80R-14",
    rationale: "Hangar bay fires spread rapidly. Clear fire lanes, egress routes, and unobstructed access to firefighting stations are non-negotiable life-safety protections that cannot be waived."
  },
  {
    id: "ah-41",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Under NAVAIR 00-80T-96, when parking an A/S32A-49 tow tractor unattended on the flight deck between launch cycles, which securing step is mandatory?",
    options: [
      "Park directly behind the active jet blast deflector to shield it from sea spray",
      "Leave the engine idling in neutral with one wheel resting beside a parked jet tire",
      "Set parking brake, place controls in neutral/park, chock as required, and tie down",
      "Turn the wheels sharply toward the nearest deck-edge scupper and leave keys inside"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-96 / 00-80T-120",
    rationale: "Unattended SE on a rolling deck quickly becomes a multi-ton missile. Setting brakes, neutralizing controls, chocking, and tying down prevents uncontrolled movement."
  },
  {
    id: "ah-42",
    topic: "aircraft-handling",
    level: "E-7",
    question: "While performing aircraft defueling inside the hangar bay, a maintainer requests permission to plug an unapproved personal power tool into a deck outlet ten feet away. What is the ABHC's decision?",
    options: [
      "Deny immediately because ignition sources inside the fuel-vapor zone are prohibited",
      "Allow use only if the tool's cord is draped over the aircraft's grounding cable",
      "Permit operation provided a second sailor holds a cardboard shield near the vent",
      "Approve briefly as long as the maintainer wears dry leather gloves during operation"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-109 / 00-80T-120",
    rationale: "Defueling releases flammable vapors near the aircraft and vents. Strictly eliminating sparks, open flames, and unapproved electrical equipment prevents catastrophic hangar-bay explosions."
  },
  {
    id: "ah-43",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is the correct sequence when verifying electrical bonding and static grounding prior to connecting a fuel hose to a parked aircraft?",
    options: [
      "Bond aircraft to ship structure before opening caps or connecting hoses",
      "Ground the fuel hose only after the first fifty gallons have transferred smoothly",
      "Skip bonding on humid sea days because salt mist eliminates static accumulation",
      "Connect the fuel hose first, then attach the ground cable directly to the nozzle"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-109",
    rationale: "Establishing complete bonding/grounding prior to exposing fuel vents or connecting hoses equalizes electrical potential before flammable vapors are released."
  },
  {
    id: "ah-44",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a hangar deck move in tight quarters, a tail walker blows a sharp, continuous whistle blast just as the tractor begins reversing. What immediate action must the director and driver execute?",
    options: [
      "Have the wing walker take over steering commands while the tractor keeps creeping",
      "Slow to half speed and continue moving until the director visually checks behind",
      "Stop all movement immediately, hold brakes, and resolve the clearance issue first",
      "Tap the tractor horn twice to acknowledge the warning while finishing the tight turn"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-113 / 00-80T-120",
    rationale: "A whistle blast from any safety walker commands an immediate stop. Crews never creep forward to 'see what it is'—halt first, verify clearance, then resume only when all-clear is given."
  },
  {
    id: "ah-45",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking tie-down deck padeyes after several months of heavy cyclic operations, the ABHC spots severe corrosion pitting and a cracked weld ring around one padeye. What must be done?",
    options: [
      "Use the padeye only with shorter tie-down chains to minimize sideways lever arm",
      "Mark the padeye out of service, prohibit attaching chains, and submit a work request",
      "Paint over the cracked weld with fresh non-skid coating during the next deck upkeep",
      "Attach two hooks from neighboring chains to pull the cracked ring straight again"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 / 00-80T-120",
    rationale: "A compromised padeye cannot carry rated mooring loads and risks sudden failure in rolling seas. It must be clearly marked unusable and repaired/inspected by authorized personnel."
  },
  {
    id: "ah-46",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a night aircraft move on a CVN flight deck, a tow tractor's blackout headlights flicker off unexpectedly halfway across the landing area. What is the safest course of action?",
    options: [
      "Have the brake rider shine a small red key-chain light out the open cockpit canopy",
      "Continue towing in complete darkness using only the aircraft's white anti-collision strobe",
      "Speed up slightly to clear the landing area before the next aircraft enters pattern",
      "Halt safely, notify Flight Deck Control, and use portable lighting or swap tractors"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-96 / 00-80T-105",
    rationale: "Moving multi-million-dollar aircraft blind across a crowded night deck invites collisions and struck-by injuries. Stop, notify Control, and restore safe visibility before resuming."
  },
  {
    id: "ah-47",
    topic: "aircraft-handling",
    level: "E-7",
    question: "While verifying an aircraft spot in the hangar bay prior to lowering the division's watch, which nuance of NAVAIR 00-80T-120 prevents hidden damage during ship roll?",
    options: [
      "Spot aircraft wingtip-to-wingtip with two inches between folded tips to maximize space",
      "Leave main-wheel chocks stacked neatly beside the hangar bay door instead of under tires",
      "Remove tie-down chains from interior aircraft because hangar walls block all sea wind",
      "Ensure wingtip clearances account for dynamic deck flex, antenna swings, and adjacent gear"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120",
    rationale: "Even inside the hangar bay, heavy rolling flexes struts and shifts weight. Adequate clearance buffers prevent contact damage from dynamic movement and nearby maintenance stands."
  },
  {
    id: "ah-48",
    topic: "aircraft-handling",
    level: "E-7",
    question: "A crane team prepares to hoist a heavy SE tow-tractor ballast plate (GSU-383/E class) in the hangar bay. Which pre-lift check is essential for ABHC oversight?",
    options: [
      "Allow extra sailors to ride on the corner of the plate to stop unwanted pendulum sway",
      "Conduct the lift directly over an occupied aircraft cockpit to shorten crane travel path",
      "Confirm certified rigging gear, rated capacity, cleared drop zone, and qualified rigger",
      "Verify the ballast plate was recently painted grey so it stands out on the flight deck"
    ],
    answer: 2,
    ref: "NAVAIR 19-1-163 / NAVSEA P-307",
    rationale: "Heavy lifts carry fatal dropped-load risks. Verified rigging/load limits, qualified operators/riggers, clear fall zones, and avoiding overhead travel past aircraft or people are mandatory."
  },
  {
    id: "ah-49",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During aircraft spotting near an LHA/LHD ramp or hangar bay door, why must the ABHC verify that rotor blade fold-pins and gust locks are installed on parked helicopters?",
    options: [
      "Unsecured blades can sail, flex violently, and strike nearby aircraft or bulkheads",
      "Fold pins automatically activate the helicopter's built-in fire suppression system",
      "Installing gust locks eliminates the requirement for attaching any main-gear tie-downs",
      "Gust locks increase fuel transfer speed during internal hangar defueling evolutions"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-106 / 00-80T-120",
    rationale: "High relative wind or hangar drafts can whip unsecured rotor blades into violent flapping, causing severe structural damage and deadly injuries to deck personnel."
  },
  {
    id: "ah-50",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking support equipment (SE) staging pockets under NAVAIR 00-80T-96, you find an oil-soaked drip pan wedged under an energized mobile power unit beside parked aircraft. What should you do?",
    options: [
      "Leave the pan in place until the end of the deployment to monitor ongoing leak rates",
      "Remove the fire/FOD hazard, tag the leaking SE if downing, and initiate cleanup/repair",
      "Cover the oil pool with dry cardboard sheets to absorb moisture during flight quarters",
      "Move the power unit closer to the fuel manifold so maintenance can reach it faster"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 / 00-80T-120",
    rationale: "Oil accumulation under energized SE poses both ignition/fire and slip/FOD hazards. Address the leak source, remove contaminated pans, clean up promptly, and tag defective gear."
  },
  {
    id: "ah-51",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Before moving an aircraft whose brake-system accumulator pressure is depleted, what precaution protects the crew and surrounding aircraft?",
    options: [
      "Tie a loose tow rope between the aircraft tailhook and a nearby hangar bay stanchion",
      "Proceed at normal towing speed because the tractor brakes always stop the load alone",
      "Verify approved alternate braking procedures or restrict the move per the aircraft manual",
      "Station two sailors carrying wooden chocks beside the spinning tires to wedge while moving"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / Aircraft MIM",
    rationale: "Towing without functional cockpit braking defeats the primary emergency stop safeguard. Only approved, specially controlled procedures (if authorized) may be used—never improvised wedges."
  },
  {
    id: "ah-52",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When transitioning a shipboard aircraft from temporary 'initial' tie-down right after recovery to 'permanent' tie-down for overnight stowage, which leadership check prevents oversights?",
    options: [
      "Assume the plane captains upgraded all chains automatically after the last launch",
      "Inspect final chain count, symmetry, padeye seating, tension locks, and wheel chocks",
      "Verify only the forward nosewheel chain is tight because the brakes hold the main gear",
      "Remove wheel chocks once permanent chains are fitted so tires stay round overnight"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 / 00-80T-120",
    rationale: "Initial tie-down only arrests brief stops; permanent tie-down adds required counts, opposing angles, tension lock checks, and properly seated chocks for extended unattended stowage."
  },
  {
    id: "ah-53",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a busy CVN launch cycle, a tow-bar disconnect pin binds halfway out during uncoupling from a nose gear. What is the correct supervisory action?",
    options: [
      "Strike the nose-gear steering actuator directly with a heavy steel sledge hammer",
      "Leave the tow bar loosely hanging from the nosewheel while the jet taxis away",
      "Instruct the tractor driver to jerk the tractor backward to snap the pin free quickly",
      "Stop, keep crew clear of pinch points, relieve steering tension, and follow procedure"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-96 / 00-80T-120",
    rationale: "Forcing or jerking a bound tow bar risks serious crush injuries and nose-gear structural damage. Relieving load properly and following tech-manual release steps keeps crew and aircraft safe."
  },
  {
    id: "ah-54",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why do shipboard ABH supervisors enforce strict separation between chocked/chained aircraft and active maintenance stands positioned in rolling seas?",
    options: [
      "Unsecured stands can slide across slick non-skid and puncture aircraft skins or fuel cells",
      "Aluminum maintenance stands interfere with the ship's HF radio communications antennas",
      "Maintenance stands attract salt corrosion faster when parked beside painted yellow lines",
      "Separating stands keeps squadrons from seeing each other's daily maintenance schedules"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Loose stands become heavy projectiles during sudden ship rolls, causing major airframe damage and personnel injuries. Stands must be chocked, tied down, or stowed clear when not actively used."
  },
  {
    id: "ah-55",
    topic: "aircraft-handling",
    level: "E-7",
    question: "An inspection under NAVAIR 17-1-537 WP 005–009 reveals a tie-down device's identification tag is missing and its load-rating history is completely unverifiable. How must the ABHC handle it?",
    options: [
      "Keep it in daily deck rotation because visual cleanliness proves adequate strength",
      "Remove it from service until properly inspected, verified, and re-identified per manual",
      "Stamp an estimated load rating onto the hook housing using a shop center-punch",
      "Assign it exclusively to light helicopters where lower chain loads are always expected"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 (WP 005–009)",
    rationale: "Securing devices without traceable identification or inspection status cannot be trusted to hold rated dynamic loads. Quarantining them prevents unverified gear from entering service."
  },
  {
    id: "ah-56",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During night refueling of a parked helicopter on an LPD flight deck, what visual indicator confirms the Grape (Aviation Fuels) team has complete positive control of the fuel area?",
    options: [
      "Proper PPE, grounded nozzle/hose, clear fire-extinguisher watch, and marked perimeter",
      "The refueling hose is coiled completely around the helicopter's main landing gear strut",
      "The deck lights are turned completely off to reduce static electricity from fixtures",
      "All personnel wear dark blue rain jackets so they blend seamlessly with the night deck"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-109 / 00-80T-126",
    rationale: "Safe night fueling requires verified PPE, proper static grounding, manned firefighting standby, clear boundaries, and disciplined lighting—not improvisation."
  },
  {
    id: "ah-57",
    topic: "aircraft-handling",
    level: "E-7",
    question: "While overseeing an A/S32A-49 tow tractor pre-operational check under NAVAIR 19-1-163, a driver discovers the service brakes feel spongy and travel nearly to the floorboard. What is mandatory?",
    options: [
      "Compensate by pumping the brake pedal twice prior to every turn on the flight deck",
      "Swap the driver with a more experienced petty officer who knows how to use park early",
      "Use the tractor solely for short flat hangar moves until the next scheduled monthly PM",
      "Down the tractor immediately, affix an out-of-service tag, and report for maintenance"
    ],
    answer: 3,
    ref: "NAVAIR 19-1-163 / 00-80T-96",
    rationale: "Compromised brakes on a shipboard tow tractor endanger personnel and aircraft immediately. The tractor must be downed and tagged out until formally repaired and tested."
  },
  {
    id: "ah-58",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking hangar bay fire-curtain / conflagration station readiness during aircraft respots, why does the ABHC prohibit staging spare tires or chock boxes inside the curtain drop line?",
    options: [
      "Chock boxes block the view from the Hangar Deck Officer's computer workstation screen",
      "Staging gear near drop lines increases deck electrical resistance during routine welding",
      "Obstructions prevent the fire curtain from sealing cleanly to contain smoke and fire",
      "Spare rubber tires absorb moisture from the sprinkler system pipes directly overhead"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / 00-80R-14",
    rationale: "Fire curtains divide hangar bays into isolated compartments during a major conflagration. Anything blocking the drop line defeats compartmentalization and risks rapid fire spread."
  },
  {
    id: "ah-59",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a multi-ship amphibious deployment, your LHD receives an unfamiliar coalition utility helicopter requiring towing. Which step should occur before attaching any shipboard tow bar?",
    options: [
      "Tow the helicopter backward by wrapping a nylon strap around the main tail skid",
      "Skip using a brake rider because utility helicopters weigh less than fighter aircraft",
      "Force-fit the closest standard U.S. tow bar if the locking jaws nearly engage the lug",
      "Confirm authorized tow bar compatibility, steering limits, and approved attach points"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-96 / 00-80T-106",
    rationale: "Using an incompatible tow bar or unapproved attach point risks severe structural damage or detachment mid-move. Confirm exact compatibility and published towing procedures first."
  },
  {
    id: "ah-60",
    topic: "aircraft-handling",
    level: "E-7",
    question: "As Hangar Deck Chief mentoring a newly promoted ABH1, which daily habit best sustains long-term mishap prevention across aircraft handling, chocking, and SE dispatch?",
    options: [
      "Relax chock and chain discipline whenever the ship remains moored pier-side in fair weather",
      "Trust verbal assurances from senior sailors and inspect aircraft only during inspections",
      "Conduct visible deck walks, spot-check standards, and enforce immediate fair corrections",
      "Delegate every safety check permanently to the newest seamen so they memorize rules"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Visible Chief-level presence ('inspect what you expect'), consistent standards, and constructive immediate correction build a resilient safety culture that prevents mishaps before they occur."
  }
]);
