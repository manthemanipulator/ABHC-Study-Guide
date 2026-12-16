// Expanded E-7 (ABHC) Question Pack 1: Flight Operations (25) + Aircraft Handling (24) = 49 new questions
// Original Chief-level supervisory/technical items — zero CUI or verbatim restricted text.

window.ABHC_QUESTIONS = (window.ABHC_QUESTIONS || []).concat([
  // ===================== FLIGHT OPERATIONS (fo-7 to fo-31) =====================
  {
    id: "fo-7",
    topic: "flight-ops",
    level: "E-7",
    question: "Before commencing CV/CVN fixed-wing launch operations, why must flight deck leadership verify the ship's relative wind-over-deck (WOD) envelope?",
    options: [
      "It establishes the minimum deck-edge elevator lockout speed required for concurrent weapons transfers",
      "It sets the mandatory launch-cycle interval between successive bow and waist catapult shots",
      "Out-of-limits crosswind or tailwind directly reduces catapult airspeed margins and recovery stability",
      "It determines whether the arresting gear engines must be shifted from normal to emergency tension"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-105 (Ch 3, 5)",
    rationale: "Launch and recovery envelopes depend on proper relative wind down the bow/angled deck. Out-of-limits WOD increases stall, deck-edge, and bolter/barrier risk."
  },
  {
    id: "fo-8",
    topic: "flight-ops",
    level: "E-7",
    question: "On a CVN, which watch station serves as the primary nerve center for tracking aircraft spots, fuel/ordnance status, and spotting moves across both flight and hangar decks?",
    options: [
      "Flight Deck Control (Ouija Board)",
      "Primary Flight Control (Pri-Fly)",
      "Combat Information Center (CIC)",
      "Air Operations Control Center (AOCC)"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Flight Deck Control maintains real-time visual status of every aircraft, spot, fuel/ordnance load, elevator, and downing discrepancy across the flight and hangar decks."
  },
  {
    id: "fo-9",
    topic: "flight-ops",
    level: "E-7",
    question: "During LHA/LHD amphibious flight operations, what defines a 'Green Deck' condition?",
    options: [
      "Aircraft may be respawned, fueled, and armed on deck, though launch and recovery remain suspended",
      "Only emergency medevac or priority logistics aircraft are authorized to depart from designated spots",
      "Ship's course is steady into the wind and recovery is authorized pending final crash-crew positioning",
      "The ship is clear, briefed, and ready for launch or recovery within wind and fire-party limits"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-106 (Ch 5, 6)",
    rationale: "A Green Deck signifies Pri-Fly/Bridge/Deck Control confirm all launch or recovery prerequisites—FOD, loose gear, winds, crash crew, lighting, and comms—are met."
  },
  {
    id: "fo-10",
    topic: "flight-ops",
    level: "E-7",
    question: "When an LHA/LHD shifts from 'Green Deck' to 'Red Deck' during an unscheduled emergency, what is the immediate supervisory expectation for flight deck crews?",
    options: [
      "Complete any aircraft launch already at the holdback point, then suspend further flight operations",
      "Halt launch/recovery evolutions, hold aircraft safely, clear hazards, and await Control direction",
      "Immediately tow all turning aircraft toward the deck edge elevators and secure electrical power",
      "Suspend crash-crew standby on the forward deck and consolidate personnel inside the hangar bay"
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
      "Compact spot footprint, superstructure air-wake, deck motion, and tight obstacle clearances",
      "Higher arresting-wire tension tolerances combined with wider landing-area foul-line margins",
      "Longer upwind deck run that shifts the relative wind envelope further aft of the island structure",
      "Reduced need for Bridge-to-Control course corrections during steady-state night approaches"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-126 (Ch 5, 6, 10)",
    rationale: "Air-capable ships like LPDs and ESBs operate with compact spots and pronounced superstructure air-wake/deck motion, demanding strict spot-briefing and obstacle-clearance discipline."
  },
  {
    id: "fo-12",
    topic: "flight-ops",
    level: "E-7",
    question: "Under Aircraft Signals NATOPS, what must a Plane Director confirm immediately before giving a pilot the 'chocks removed' or 'taxi forward' signal?",
    options: [
      "The Plane Captain has completed post-flight inspection paperwork and exited the catwalk area",
      "Adjacent aircraft engines are shut down and Flight Deck Control has logged the aircraft as airborne",
      "The incoming Plane Director has assumed taxi control and cleared the bow catapult tracks",
      "Tie-downs, chocks, grounding wires, and gear are clear, gaps are safe, and pilot contact is set"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-113",
    rationale: "Positive control and verified clearance of chains, chocks, cords, and personnel prevent FOD, dragged equipment, and collisions during taxi."
  },
  {
    id: "fo-13",
    topic: "flight-ops",
    level: "E-7",
    question: "Why does the ABHC closely monitor night-vision device (NVD) compatibility of flight deck lighting during night flight quarters?",
    options: [
      "Non-compatible lighting shifts optical landing system glidepath color cues from amber to green",
      "Excessive red deck-edge lighting prevents Bridge watchstanders from verifying relative wind speed",
      "Bright non-compatible white light blooms pilots' NVDs, degrading landing depth perception",
      "NVD-compatible deck lighting eliminates the need for horizon reference bars during shipboard pitch"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-106 / VLA-GSB-8-RT",
    rationale: "Stray bright white light blooms NVDs and strips pilot situational awareness on final approach. Enforcing approved lighting modes and dimming prevents glare hazards."
  },
  {
    id: "fo-14",
    topic: "flight-ops",
    level: "E-7",
    question: "In the Aircraft Signals NATOPS manual, when does control transfer during a hand-off between two Plane Directors?",
    options: [
      "As soon as the outgoing director drops arms to the sides, regardless of incoming director posture",
      "When the incoming director signals 'affirmative/assuming control' and the pilot acknowledges",
      "Once the aircraft crosses the painted spot boundary separating the two directors' assigned zones",
      "Immediately after the Plane Captain disconnects the ICS cord and displays the wheel chocks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-113",
    rationale: "Clean, positive transfer of control prevents conflicting directions and lost-director blind spots during tight deck evolutions."
  },
  {
    id: "fo-15",
    topic: "flight-ops",
    level: "E-7",
    question: "What is the primary purpose of Visual Landing Aids (VLA) certification requirements on CV/CVN aircraft carriers?",
    options: [
      "Ensuring deck-edge, centerline, lineup, and OLS lights meet alignment and intensity standards",
      "Verifying jet blast deflector cooling loops maintain required pressure during back-to-back launches",
      "Calibrating arresting-gear cross-deck pendant tension indicators for night recovery operations",
      "Confirming sound-powered phone and radio circuits meet clarity limits inside Primary Flight Control"
    ],
    answer: 0,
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
      "Touch-and-go",
      "Barricade engagement",
      "Bolter"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-105",
    rationale: "A bolter occurs when the aircraft touches down but fails to engage a wire and flies off the angled deck under full power to re-enter the pattern."
  },
  {
    id: "fo-17",
    topic: "flight-ops",
    level: "E-7",
    question: "When a wave-off is issued on approach, what immediate priority must flight deck supervisors enforce regarding the landing area?",
    options: [
      "Temporarily shift the foul line inward to let deck crews inspect the arresting wires sooner",
      "Hold all aircraft on the waist catapults until the waved-off aircraft completes its downwind turn",
      "Maintain foul-line discipline and clear the area before the next aircraft reaches final",
      "Switch the optical landing system to emergency standby until the LSO calls for deck reset"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Maintaining strict foul-line discipline protects both deck personnel and approaching aircraft during wave-offs and tight recovery intervals."
  },
  {
    id: "fo-18",
    topic: "flight-ops",
    level: "E-7",
    question: "What is the primary hazard to personnel positioned forward of or aft of an operating jet aircraft on deck during launch preparation?",
    options: [
      "Jet intake ingestion forward and high-velocity jet blast aft",
      "High-frequency radar radiation forward and static discharge buildup aft",
      "Exhaust carbon-monoxide pooling forward and acoustic hearing damage aft",
      "Hydraulic mist exposure forward and rotor-tip vortex downwash aft"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Intakes can instantaneously ingest personnel/loose gear, while jet blast can throw sailors, damage equipment, or blow personnel overboard."
  },
  {
    id: "fo-19",
    topic: "flight-ops",
    level: "E-7",
    question: "During LPD/ESB flight quarters under NAVAIR 00-80T-126, which factor most demands tight coordination between Bridge, Pri-Fly/Control, and LSEs during helicopter recovery?",
    options: [
      "Multiple simultaneous bow catapult tracks clearing the landing area at launch",
      "Compact landing spots, superstructure air-wake turbulence, and deck-motion limits",
      "High-pressure arresting wire retraction speeds across an angled steel flight deck",
      "Automated shore-based threshold lighting alignment during daytime deck landings"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-126 (Ch 5, 6, 10)",
    rationale: "LPD and ESB decks have limited spot footprints, pronounced superstructure air-wake, and strict pitch/roll/wind envelopes requiring disciplined LSE, Control, and Bridge coordination."
  },
  {
    id: "fo-20",
    topic: "flight-ops",
    level: "E-7",
    question: "You are briefing flight deck crews prior to a high-tempo Cyclic Ops cycle with newly reported sailors in the division. As ABHC, which pairing practice best manages risk?",
    options: [
      "Assign all newly reported sailors to the aft deck edge where launch tempo is lower than the bow",
      "Rotate junior sailors between catapults and arresting gear hourly without fixed spot ownership",
      "Restrict newly reported sailors to administrative watch logs in Flight Deck Control during daytime ops",
      "Pair junior sailors with qualified petty officers, verify spot checks, and assign stop-work observers"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Pairing junior sailors with experienced leaders and clear stop-work authority maintains safety margins while developing proficiency under tempo."
  },
  {
    id: "fo-21",
    topic: "flight-ops",
    level: "E-7",
    question: "During flight quarters, who has the authority to call an 'Emergency Stop' or 'Suspend Ops' upon observing an immediate life-safety hazard on deck?",
    options: [
      "Only the Air Boss or Mini-Boss stationed in Primary Flight Control",
      "Only the Aircraft Handling Officer after confirming with Flight Deck Control",
      "Any qualified deck crewmember who observes an imminent unsafe condition",
      "Only the Aviation Safety Officer or Division Chief on the affected deck zone"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Every sailor on deck is empowered and expected to halt an unsafe evolution immediately ('knock it off' / stop signal) to prevent mishaps or fatalities."
  },
  {
    id: "fo-22",
    topic: "flight-ops",
    level: "E-7",
    question: "Why is a disciplined FOD (Foreign Object Debris) walkdown scheduled before every major flight deck launch and recovery evolution?",
    options: [
      "To verify padeye alignment and tie-down chain stowage across all designated aircraft spots",
      "To remove loose hardware or debris that could damage engines or become blast projectiles",
      "To inspect deck-edge safety nets and confirm catwalk firefighting stations are fully manned",
      "To document nonskid wear patterns and report oil spills for scheduled maintenance availability"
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
      "Clear hover zones, static grounding, PPE, fire-party readiness, and Bridge–Control comms",
      "All hangar bay elevators lowered to the hangar deck and aircraft fuel trucks staged on the fantail",
      "Deck-edge safety nets rigged flat, optical landing system secured, and flight deck lighting dimmed",
      "Secondary wind-over-deck readings taken from the bow catwalk and arresting gear placed in bypass"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-106 (Ch 6, 7, 9)",
    rationale: "VERTREP and HIFR introduce static electricity, suspended loads, and rotor wash hazards; tight coordination, clear zones, and grounding protect the crew."
  },
  {
    id: "fo-24",
    topic: "flight-ops",
    level: "E-7",
    question: "Under Aircraft Signals NATOPS, how do illuminated wand signals distinguish 'SLOW DOWN' from a controlled 'TURN'?",
    options: [
      "Slow-down crosses both wands overhead; turns sweep both wands steadily back and forth at shoulder height",
      "Slow-down rotates one wand in a tight circle; turns point both wands downward toward the pivot wheel",
      "Slow-down lowers both wands steadily to the sides; turns wave one wand overhead toward the pilot",
      "Slow-down pumps wands downward from waist to knees; turns hold one wand up while beckoning the other"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-113",
    rationale: "Under Aircraft Signals NATOPS, steady downward motion slows the aircraft; holding the pivot-side arm extended/stationary while beckoning the opposite wing guides controlled turns. Crossed overhead wands mean emergency stop."
  },
  {
    id: "fo-25",
    topic: "flight-ops",
    level: "E-7",
    question: "What is the primary purpose of enforcing strict sound-powered phone and radio circuit discipline on flight deck nets (e.g., 5MC / Hydra / radio circuits)?",
    options: [
      "To permit simultaneous cross-channel patching between Pri-Fly and Hangar Deck Control at all times",
      "To keep urgent safety calls, foul-line status, and Air Boss directives clear of stepped-on traffic",
      "To standardize watch-turnover logs for post-deployment NATOPS evaluation board reviews",
      "To allow Plane Captains to confirm fueling quantities directly with Bridge navigation watchstanders"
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
      "Delegate spot assignment exclusively to the visiting squadron's maintenance control petty officer",
      "Verify deck-edge elevator lockouts and schedule a hangar bay FOD walkdown immediately after trap",
      "Review envelopes, spot clearances, tie-downs, fuel grade, and rescue data pre-arrival",
      "Wait until shutdown on the assigned spot to confirm tie-down chain count and fuel-nozzle adapter fit"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-106 / 00-80T-126 / 00-80R-14-1",
    rationale: "Proactive pre-arrival review catches spot, weight, fuel, tie-down, and rescue-access differences before the aircraft enters the landing pattern."
  },
  {
    id: "fo-27",
    topic: "flight-ops",
    level: "E-7",
    question: "When operating near the ship's flight deck edge in heavy wind or rolling seas, what non-negotiable safety posture must Chiefs enforce?",
    options: [
      "Full cranial/PPE, verified float coat, edge/net awareness, and man-overboard discipline",
      "Standard safety harness tied directly to aircraft padeyes whenever seas exceed moderate pitch limits",
      "Buddy-system positioning inside the painted foul line with cranial straps left unfastened for hearing",
      "Mandatory float coat removal in low-wind conditions to improve mobility near catwalk ladders"
    ],
    answer: 0,
    ref: "OPNAVINST 5100.19F / NAVAIR 00-80T-120",
    rationale: "Deck-edge hazards multiply in wind and jet blast. Proper PPE (cranial, goggles, hearing protection, float coat, steel-toe boots) and zero complacency save lives."
  },
  {
    id: "fo-28",
    topic: "flight-ops",
    level: "E-7",
    question: "What operational condition describes an aircraft that must land immediately on a CV/CVN using the emergency barricade?",
    options: [
      "An aircraft performing a scheduled night carrier-qualification touch-and-go evolution",
      "A fixed-wing aircraft executing a standard single-engine precautionary approach with intact hook",
      "An aircraft returning from a mission with residual fuel above normal maximum trap weight limits",
      "An aircraft unable to arrest normally due to damaged hook or gear where barricade is safest"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-105 / 00-80T-120",
    rationale: "Rigging the barricade is a high-coordination emergency evolution used when an aircraft cannot safely trap on the standard arresting wires or divert ashore."
  },
  {
    id: "fo-29",
    topic: "flight-ops",
    level: "E-7",
    question: "During hot-refueling operations afloat (aircraft turning while taking fuel), what supervisory controls are critical?",
    options: [
      "Securing shipboard grounding reels and positioning extra support carts upwind of the refueling nozzle",
      "Positive grounding/bonding, leak checks, active fire-party coverage, exit path, and minimal crew",
      "Shifting the aircraft to battery power only while maintaining normal launch-crew staffing around intakes",
      "Suspending Pri-Fly radio monitoring during fuel transfer to eliminate static spark hazards on deck"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-106 / 00-80T-120",
    rationale: "Hot refueling combines active propulsion, heat sources, and flammable vapor. Grounding, leak monitoring, standby firefighting, and tight perimeter control are mandatory."
  },
  {
    id: "fo-30",
    topic: "flight-ops",
    level: "E-7",
    question: "When extending flight quarters past normal watch length, what human-factor risk must an E-7 actively manage?",
    options: [
      "Over-reliance on automated catapult logs instead of manual verification in Flight Deck Control",
      "Excessive cross-training between blue-shirt and yellow-shirt watchstations during low-tempo periods",
      "Crew fatigue, dehydration, thermal stress, and task saturation requiring rotation and deliberate briefs",
      "Early turnover of spot supervision from senior petty officers to incoming relief watches before recovery"
    ],
    answer: 2,
    ref: "OPNAVINST 5100.19F / NAVAIR 00-80T-120",
    rationale: "Fatigue and thermal stress degrade reaction time and judgment, driving human-error mishaps late in long evolutions. Chief-level watch management prevents complacency."
  },
  {
    id: "fo-31",
    topic: "flight-ops",
    level: "E-7",
    question: "Which two NATOPS manuals pair together to govern CV/CVN versus LHA/LHD shipboard flight operations?",
    options: [
      "00-80T-105 (CV NATOPS) and 00-80T-106 (LHA/LHD NATOPS)",
      "00-80R-14 (Crash/Fire/Rescue) and 00-80R-19 (Afloat Salvage)",
      "00-80T-126 (LPD/ESB Ops) and 00-80T-113 (Aircraft Signals)",
      "17-1-537 (Aircraft Securing) and 19-1-163 (Tow Tractor Manual)"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-105 / 00-80T-106",
    rationale: "NAVAIR 00-80T-105 governs CV flight operations, while NAVAIR 00-80T-106 governs LHA/LHD amphibious flight operations."
  },

  // ===================== AIRCRAFT HANDLING (ah-7 to ah-30) =====================
  {
    id: "ah-7",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking tie-down chains on a parked aircraft, why should chains be rigged with symmetrical opposing angles rather than pulling in one direction?",
    options: [
      "To concentrate structural loading onto the forward nose-gear steering collar during heavy wind",
      "To resist pitch, roll, yaw, and sliding forces equally as the ship moves across multiple axes",
      "To allow quick-release mechanisms to disengage simultaneously during emergency respot evolutions",
      "To prevent chain tensioners from binding against the main wheel chocks during deck washdowns"
    ],
    answer: 1,
    ref: "NAVAIR 17-1-537 (WP 005 00–009 00)",
    rationale: "Opposing tie-down angles prevent slackening/shifting under rolling, pitching, and wind loads, keeping the aircraft locked solidly to the deck."
  },
  {
    id: "ah-8",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which inspection finding on a shipboard tie-down chain assembly (TD-1A/B style) requires pulling it from service immediately?",
    options: [
      "Minor surface scuffing on the painted tensioner barrel with all markings still legible",
      "Residual dry-film lubricant around the turnbuckle threads after routine deck washdown",
      "Slight discoloration on the outer link shoulders from prolonged salt-spray exposure",
      "Cracks, bent hooks, missing locking latches, stretched links, or inoperable tensioners"
    ],
    answer: 3,
    ref: "NAVAIR 17-1-537",
    rationale: "Any structural deformation, crack, damaged latch, or faulty tensioner compromises load rating. Pull, tag defective, and replace immediately."
  },
  {
    id: "ah-9",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During aircraft elevator operations on a CVN or LHA/LHD, what must be verified before the elevator platform begins moving vertically?",
    options: [
      "Aircraft clear of seams, chocked/chained, stanchions set, crew clear of shear points, comms positive",
      "Aircraft wings spread to verify clearance, chocks stowed, and elevator operator shifted to local mode",
      "Tow tractor coupled in neutral gear, safety chains removed, and Hangar Control notified post-motion",
      "Fire-lane stanchions stowed flat, tie-downs slackened slightly, and deck-edge strobe turned off"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / 00-80T-106",
    rationale: "Deck-edge elevators present extreme fall, crush, and aircraft-damage hazards. Complete clearance, tie-downs, stanchions, and positive comms are mandatory before motion."
  },
  {
    id: "ah-10",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why must a towed aircraft have a qualified brake rider seated in the cockpit during shipboard towing moves (unless an approved unmanned procedure applies)?",
    options: [
      "To maintain hydraulic steering pressure and counter-steer the nose gear during tight hangar turns",
      "To relay continuous deck-clearance measurements to the tractor driver over the aircraft radio net",
      "To apply emergency braking if the tow bar shears, disconnects, or an emergency stop is called",
      "To energize the auxiliary power unit and verify landing-gear strut extension while in motion"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "If a tow bar fails on a pitching deck, a runaway aircraft can cause catastrophic injury and damage. The brake rider provides immediate independent stopping capability."
  },
  {
    id: "ah-11",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is the primary purpose of the whistle carried by wing walkers and tail walkers during aircraft towing evolutions?",
    options: [
      "To signal the tractor driver to begin creeping forward after chocks and chains are cleared",
      "To give an instant audible stop warning when clearance drops or a hazard enters the path",
      "To notify the brake rider to release parking brakes before the director drops both arms",
      "To alert adjacent hangar bay crews that a routine wing-fold evolution is about to commence"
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
      "Engage the hydraulic steering lock fully forward before attaching the tow bar lunette ring",
      "Verify the brake rider holds maximum toe-brake pressure while turning the nosewheel past stops",
      "Set nosewheel steering to full manual mode and exceed placard turn limits only in low gear",
      "Confirm the steering bypass pin or scissor disconnect is properly set per the aircraft manual"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Bypassing steering limits or towing with the wrong pin configuration shears nose-gear steering stops, grounding the aircraft."
  },
  {
    id: "ah-13",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When spotting aircraft in the hangar bay, why must Chiefs enforce strict adherence to fire-lane, sprinkler-boundary, and egress-route clearances?",
    options: [
      "To preserve hose/AFFF team access, unobstructed emergency egress, and full deluge coverage",
      "To maintain balanced deck loading across the structural frames above the weapons magazines",
      "To ensure tow-tractor turning radii allow single-pass entry directly from the starboard elevators",
      "To prevent static electricity transfer between grounded aircraft and overhead foam piping"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / 00-80R-14",
    rationale: "Blocked hangar fire lanes delay rescue and hose teams and restrict escape paths in low-visibility smoke."
  },
  {
    id: "ah-14",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What does the phrase 'chocks in, chains on' reinforce during aircraft spotting and post-recovery shutdown?",
    options: [
      "Stowing wheel chocks on the tractor bumper immediately after temporary initial chains are installed",
      "Applying parking brakes first and deferring initial tie-downs until after maintenance sign-off",
      "Immediate mechanical restraint once halted so motion, blast, or brake bleed cannot cause rolling",
      "Rigging heavy-weather tie-down counts on every aircraft regardless of current sea-state conditions"
    ],
    answer: 2,
    ref: "NAVAIR 17-1-537 / 00-80T-120",
    rationale: "Hydraulic brake pressure bleeds off and ships roll unexpectedly. Immediate chocking and minimum initial chains secure the aircraft positively."
  },
  {
    id: "ah-15",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During aircraft jacking or maintenance moves in the hangar bay, why must loose support equipment (SE) near adjacent aircraft be verified and secured?",
    options: [
      "Unsecured SE blocks overhead sprinkler coverage even when positioned outside painted fire lanes",
      "Unchocked carts can slide in ship rolls into aircraft, fuel lines, or crew, causing damage or FOD",
      "Loose SE prevents aircraft grounding cables from equalizing static potential across the steel deck",
      "Adjacent carts interfere with nosewheel steering bypass pins during low-speed repositioning"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-96 (WP 005 00)",
    rationale: "All unattended SE aboard ship must be properly spotted, braked/chocked, and tied down as required by sea state."
  },
  {
    id: "ah-16",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which jersey color identifies Aviation Fuels personnel ('Grapes') responsible for aircraft fueling and defueling afloat?",
    options: [
      "Brown",
      "Green",
      "Red",
      "Purple"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "Purple jerseys identify aviation fuels personnel; Brown is Plane Captains/Line; Green is catapult/AG/maintenance/hook runners; White is safety/medical/QA/final checkers."
  },
  {
    id: "ah-17",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why must a shipboard tow tractor operator NEVER jump-start or bypass a malfunctioning safety interlock (such as a neutral-start or parking-brake switch)?",
    options: [
      "Bypassing interlocks overloads the tractor alternator and voids shipboard battery charging logs",
      "It prevents the tractor from coupling properly to heavy-weather nose-gear tow bar fittings",
      "It risks sudden uncontrolled movement, crushing injuries, and aircraft collisions on crowded decks",
      "Interlock bypasses invalidate the tractor's ballast certification during wet-deck towing moves"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-96 (WP 005 00)",
    rationale: "Defective SE with bypassed safety features must be tagged out of service immediately and reported through proper maintenance channels."
  },
  {
    id: "ah-18",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When transitioning a shipboard aircraft from 'Initial' to 'Permanent' or 'Heavy Weather Tie-Down', what must the Deck Chief physically spot-check?",
    options: [
      "Securing points, chain counts, quick-release orientation, tension, opposing angles, chocks, locks",
      "Only the logbook entry confirming the Plane Captain completed post-flight fueling coordination",
      "Primary nose-wheel chock alignment and the number of spare chains stowed in the nearest bin",
      "Radio confirmation from Flight Deck Control that heavy-weather watch stations are fully staffed"
    ],
    answer: 0,
    ref: "NAVAIR 17-1-537",
    rationale: "Deck Chiefs verify on-deck reality ('inspect what you expect') because missed chains or wrong tie-down points lead to catastrophic shifting in heavy seas."
  },
  {
    id: "ah-19",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What is the primary hazard when crewmembers step or linger between a moving aircraft nosewheel and a coupled tow tractor?",
    options: [
      "Static electrical arc discharge between the nose-gear strut and tractor grounding strap",
      "Severe pinch or crush injury if the tractor surges, rolls, or aircraft brakes release",
      "Unintended disengagement of the steering bypass pin during low-speed straight towing",
      "Loss of visual line-of-sight between the brake rider and the starboard wing walker"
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
      "To stabilize aircraft avionics bus voltage while external electrical carts remain connected",
      "To discharge residual hydraulic pressure before removing the refueling adapter dust cap",
      "To verify electrical continuity across the main landing-gear weight-on-wheels switches",
      "To equalize electrical potential so static sparks cannot ignite flammable fuel vapors"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-120 / OPNAVINST 5100.19F",
    rationale: "Fuel flowing through hoses generates static charge. Bonding/grounding dissipates potential safely before opening fuel caps or coupling nozzles."
  },
  {
    id: "ah-21",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During tight hangar deck moves around folded-wing aircraft and weapons elevators, what must a Director do if a wing walker disappears from sight?",
    options: [
      "Stop the move immediately until visual or positive radio contact is re-established",
      "Continue rolling at dead-slow speed while instructing the tail walker to check both sides",
      "Signal the tractor driver to hold steady brakes until the brake rider confirms clearance",
      "Have the opposite wing walker take over the blind side until the missing walker returns"
    ],
    answer: 0,
    ref: "NAVAIR 00-80T-120 / 00-80T-96",
    rationale: "Lost sightline with any safety walker is an automatic STOP condition—never guess clearances around expensive, fragile airframes."
  },
  {
    id: "ah-22",
    topic: "aircraft-handling",
    level: "E-7",
    question: "What technical function does `NAVAIR 17-1-537` govern alongside `NAVAIR 00-80T-120` during aircraft handling evolutions?",
    options: [
      "It defines the operational procedures for A/S32A-49 shipboard tow tractors and ballast plates",
      "It establishes visual landing aids alignment and certification standards for carrier decks",
      "It is the technical manual for aircraft securing procedures and approved restraining devices",
      "It sets shipboard crash, firefighting, and structural rescue response standards for aircraft"
    ],
    answer: 2,
    ref: "NAVAIR 17-1-537 (WP 005 00, 006 00, 007 00, 009 00)",
    rationale: "17-1-537 specifies exact approved restraining devices, inspection criteria, and securing techniques to keep aircraft safe afloat and ashore."
  },
  {
    id: "ah-23",
    topic: "aircraft-handling",
    level: "E-7",
    question: "During a hangar bay spotting move, you notice hydraulic fluid leaking beneath the main landing gear of the aircraft being repositioned. What is the correct Chief-level action?",
    options: [
      "Finish spotting the aircraft into its assigned lane first, then submit a routine maintenance chit",
      "Stop movement safely, notify Control/Maintenance, contain spill, and verify clearance",
      "Flush the affected deck section with seawater hose lines to prevent slip hazards during towing",
      "Direct the brake rider to pump toe brakes repeatedly to confirm whether system pressure holds"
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
      "Angled slightly outward from the tire sidewall to accommodate lateral rolling in heavy seas",
      "Centered beneath the wheel hub on the inboard side only to avoid interfering with tie-downs",
      "Spaced roughly two inches off the tread so tire expansion will not bind the chock line",
      "Snug fore and aft against the tire tread perpendicular to the direction of roll"
    ],
    answer: 3,
    ref: "NAVAIR 17-1-537",
    rationale: "Snug fore-and-aft placement prevents initial momentum from building before the tire climbs or pushes the chock."
  },
  {
    id: "ah-25",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Which jersey color identifies Plane Captains / Air Wing Line personnel responsible for pre-flight checks and aircraft servicing coordination?",
    options: [
      "Green",
      "Purple",
      "Brown",
      "White"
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
      "Providing required traction and weight balance when towing heavy aircraft on slick decks",
      "Reinforcing the front pintle mount to prevent nose-gear tow bar shear during sharp turns",
      "Balancing hydraulic steering pressure between forward and reverse towing gear ranges",
      "Protecting the tractor battery compartment from jet blast heat during flight deck staging"
    ],
    answer: 0,
    ref: "NAVAIR 19-1-163 (WP 003 00)",
    rationale: "Adequate tractor ballast prevents wheelspin, sliding, and jackknifing when towing heavy aircraft on slick steel decks. Verify exact specs once 19-1-163 is obtained."
  },
  {
    id: "ah-27",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Before towing an aircraft across flight deck catapult tracks, arresting gear cables, or elevator gaps, what operational rule should the director apply?",
    options: [
      "Tow slowly straight along the wire centerline so main wheels straddle the cross-deck pendant",
      "Cross smoothly at controlled speed with cables/shuttles safe, never parking on tracks or wires",
      "Increase tow speed briefly while approaching gaps to reduce shock loading on the nose gear",
      "Keep aircraft parking brakes partially dragged to prevent momentum over wet arresting wires"
    ],
    answer: 1,
    ref: "NAVAIR 00-80T-120",
    rationale: "Controlled crossing prevents tire/gear damage, tow-bar shock loads, and fouling of arresting/catapult hardware."
  },
  {
    id: "ah-28",
    topic: "aircraft-handling",
    level: "E-7",
    question: "When checking hangar bay crane or hoist rigging used for SE or aircraft support tasks, who is authorized to operate shipboard weight-handling equipment?",
    options: [
      "Any petty officer holding a basic flight deck taxi director or tractor driver qualification",
      "The Division Leading Petty Officer whenever the primary licensed operator is on watch relief",
      "Any division crewmember who has completed the annual hangar bay safety indoctrination brief",
      "Only qualified, licensed, briefed operators working under a designated rigger or signalman"
    ],
    answer: 3,
    ref: "NAVAIR 00-80T-96 / OPNAVINST 5100.19F",
    rationale: "Weight-handling qualification and pre-use inspections prevent dropped loads, rigging failures, and severe crushing casualties."
  },
  {
    id: "ah-29",
    topic: "aircraft-handling",
    level: "E-7",
    question: "Why should aircraft wings or rotor blades be folded and secured per the aircraft manual before lowering on a shipboard elevator?",
    options: [
      "To clear narrow hangar bay doors, overhead piping/sprinklers, and elevator shaft boundaries",
      "To shift the aircraft center of gravity forward away from the deck-edge stanchion assemblies",
      "To reduce structural loading on the tie-down chains during vertical platform acceleration",
      "To align the nose-gear steering collar with the hangar bay fire-lane guide markings below"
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
      "Conduct formal toolbox audits weekly and document missing items during end-of-month closeout",
      "Restrict open toolboxes to painted fire lanes outside the wingtip shadow of parked aircraft",
      "Require continuous TCP accountability before/after tasks with stop-and-search for missing items",
      "Delegate missing-tool searches to squadron quality assurance representatives after the move"
    ],
    answer: 2,
    ref: "NAVAIR 00-80T-120 / NAVEDTRA 14353A",
    rationale: "A single missing wrench or pin can cause catastrophic FOD or jammed flight controls. Chiefs enforce strict, blame-free immediate reporting of missing tools."
  }
]);
