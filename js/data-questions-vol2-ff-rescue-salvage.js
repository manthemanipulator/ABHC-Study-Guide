// Volume 2 E-7 (ABHC) Question Pack: Firefighting Afloat (31) + Rescue (20) + Salvage (20) = 71 new questions
// Original Chief-level supervisory/technical items — zero CUI or verbatim restricted text.

window.ABHC_QUESTIONS = (window.ABHC_QUESTIONS || []).concat([
  // ===================== FIREFIGHTING AFLOAT (ff-32 to ff-62) =====================
  {
    id: "ff-32",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During hangar bay aircraft fueling operations, why must both fixed AFFF deluge systems and staged mobile twin-agent units remain immediately ready?",
    options: [
      "Fixed deluge covers wide fuel pools rapidly, while mobile twin-agent units provide targeted knockdown near fuselage contours",
      "Fixed deluge cools overhead trusses exclusively, while mobile twin-agent units maintain pressurized drainage flow to scuppers",
      "Fixed deluge replaces manual hose teams entirely, while mobile twin-agent units serve solely as post-fire overhaul reserves",
      "Fixed deluge prevents Class C arcing hazards, while mobile twin-agent units eliminate oxygen inside sealed cargo compartments"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Fixed AFFF deluge provides rapid area blanket coverage, while mobile twin-agent units let crews aggressively knock down flames and seal vapor around shadowed aircraft surfaces."
  },
  {
    id: "ff-33",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the primary safety purpose of the pre-discharge alarm and time delay built into fixed Halon 1301 or clean-agent total-flooding systems?",
    options: [
      "To give ventilation dampers extra time to reopen and vent pressurized smoke into adjacent passageways",
      "To allow personnel to clear the compartment before oxygen-displacing agent discharges",
      "To equalize pressure between the agent manifold cylinders and the primary saltwater firemain header",
      "To trigger automatic sprinkler deluge heads inside neighboring machinery spaces prior to release"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "The pre-discharge alarm and delay warn watchstanders to clear the space immediately before total-flooding discharge creates an unsafe breathing atmosphere."
  },
  {
    id: "ff-34",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "How does incorrect AFFF concentrate proportioning (e.g., significantly lean or overly rich mixtures) affect shipboard firefighting performance?",
    options: [
      "Lean mixtures permanently neutralize PKP dry chemical, while rich mixtures corrode brass nozzle barrels immediately",
      "Lean mixtures double effective reach from fog tips, while rich mixtures eliminate thermal radiation feedback entirely",
      "Lean mixtures weaken the vapor-sealing aqueous film, while rich mixtures waste concentrate and shorten runtime",
      "Lean mixtures raise firemain static pressure sharply, while rich mixtures prevent hose-line friction loss completely"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Properly proportioned AFFF is required for optimal film formation and expansion; lean solutions compromise vapor sealing and rich solutions deplete limited concentrate tanks early."
  },
  {
    id: "ff-35",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why does NSTM 555 emphasize maintaining proper operating pressure (nominally 100 psi) at standard Navy vari-nozzles?",
    options: [
      "To reduce hose-team staffing requirements by eliminating the need for a backup nozzleman",
      "To convert Class A solid streams into electrical-safe mist without de-energizing circuits",
      "To prevent seawater check valves from closing inside upstream firemain riser stations",
      "To produce the designed fog pattern, reach, cooling rate, and safe reaction force"
    ],
    answer: 3,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Vari-nozzles rely on design nozzle pressure to produce effective atomization, stream reach, and predictable nozzle reaction for safe team handling."
  },
  {
    id: "ff-36",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When should an attack team leader direct short, indirect fog bursts into the upper thermal layer of a sealed burning compartment?",
    options: [
      "When the team must cool superheated overhead gases rapidly before advancing to avoid flashover",
      "When deep-seated embers are already exposed and ambient air temperature has dropped below normal",
      "When energized main switchboards remain active and clean-agent bottles are fully discharged",
      "When liquid fuel is actively running down deck framing toward open bilge transfer manifolds"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Indirect fog pulses directed into hot upper gases absorb heat and help prevent flashover before direct application on the seat of the fire."
  },
  {
    id: "ff-37",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What risk arises if an interior attack team applies continuous, excessive wide-angle water fog into a closed, superheated compartment?",
    options: [
      "It rapidly eliminates all radiant heat without creating any pressure differential across hatches",
      "It generates heavy steam expansion that can push hot gases and thermal burns back onto the team",
      "It immediately converts remaining Class B vapors into non-flammable foam across the deck",
      "It isolates smoldering bulkheads from conductive heat transfer into neighboring berthing spaces"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Excessive fog application disrupts thermal layering and creates large volumes of scalding steam, degrading visibility and risking team steam burns."
  },
  {
    id: "ff-38",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During overhaul of a deep-seated Class A shipboard fire in tightly packed stowage, what balanced objective should an ABHC enforce?",
    options: [
      "Flood the entire compartment to overhead height regardless of adjacent deck drainage capacity",
      "Seal the space immediately after surface flames vanish without inspecting recessed stowage voids",
      "Break apart and cool hidden embers thoroughly while minimizing excess water that affects stability",
      "Switch exclusively to carbon dioxide portables to prevent wetting combustible structural bulkheads"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Effective overhaul reaches buried embers to stop reflash while limiting unnecessary runoff that adds weight and free-surface hazards."
  },
  {
    id: "ff-39",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "On a slightly cambered or pitching flight deck, what tactical principle governs AFFF application to a leaking Class B fuel pool?",
    options: [
      "Aim a high-velocity straight stream directly into the deepest flame center to disperse rising vapors",
      "Apply foam solely from downwind edges so deck wind drives concentrated film across scupper grates",
      "Shut down upwind hose teams until fuel flows completely over the deck edge into surrounding water",
      "Bank foam off nearby wreckage or deck edges and apply gently ahead of the pool to prevent submerging"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Gentle banking or sweeping AFFF across the pool surface builds a cohesive vapor seal without plunging beneath burning fuel and breaking the blanket."
  },
  {
    id: "ff-40",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which sequencing rule applies when transitioning from clean-agent/CO2 attack to water fog on a stubborn shipboard Class C electrical fire?",
    options: [
      "Secure electrical power to the affected circuit first and verify de-energization before using water",
      "Apply straight-stream seawater first so ground faults trip upstream breakers faster than manual isolation",
      "Begin wide-fog cooling immediately while the power panel remains hot to keep adjacent wiring pliable",
      "Continue discharging carbon dioxide until deck temperatures cool completely without shutting down power"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Confirming electrical isolation before applying conductive water prevents fatal shock hazards to the hose team."
  },
  {
    id: "ff-41",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "When confronting a burning magnesium or titanium aircraft wheel assembly (Class D), which extinguishing approach is safest and most effective?",
    options: [
      "Surround the burning metal with AFFF blanket layers and maintain continuous straight-stream washing",
      "Apply approved dry-powder agent to smother the metal while cooling adjacent fuel",
      "Discharge high-pressure PKP directly beneath the hub to shatter molten droplets outward across deck",
      "Use repeated CO2 blasts at close range to starve the glowing metal of ambient atmospheric oxygen"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14",
    rationale: "Approved Class D dry powders smother burning metals without violent hydrogen reactions caused by water on molten magnesium or titanium."
  },
  {
    id: "ff-42",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What defines complete six-sided boundary cooling verification around a shipboard compartment fire?",
    options: [
      "Cooling the primary access hatch and adjacent passageway deck while leaving overhead voids dry",
      "Monitoring only the forward and aft watertight bulkheads with a single portable CO2 cylinder",
      "Checking and cooling all four surrounding bulkheads plus the deck above and the overhead below",
      "Applying intermittent fog solely to exterior hull plating visible from the hangar bay catwalk"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Steel conducts heat in every direction, so boundarymen must monitor and cool adjacent bulkheads as well as the decks above and below the fire space."
  },
  {
    id: "ff-43",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why must active desmoking fans or eductors only be energized after the firefighting team and scene leader approve the ventilation path?",
    options: [
      "Desmoking fans rapidly condense AFFF bubbles into hazardous vapors inside aircraft engine bays",
      "Early mechanical exhaust prevents watertight doors from latching against normal shipboard pressure",
      "Unscheduled fan startup drains emergency lighting batteries before primary attack teams exit",
      "Premature airflow can feed oxygen to smoldering fuel and push heat to uninvolved spaces"
    ],
    answer: 3,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Uncontrolled ventilation risks intensifying combustion or spreading smoke and toxic gases to clean evacuation routes and adjacent compartments."
  },
  {
    id: "ff-44",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Prior to crossing a smoke boundary during shipboard fire response, what mandatory SCBA buddy-check verifies individual readiness?",
    options: [
      "Confirming facepiece seal, adequate bottle pressure, open cylinder valve, and active PASS alarm",
      "Testing nozzle fog pattern, verifying hose coupling gaskets, and logging ship heading into the log",
      "Checking steel-toe boot polish, inspecting glove dye rating, and stowing flash hoods inside pockets",
      "Lowering cylinder valve halfway to conserve air and disabling warning bells to reduce radio noise"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "A pre-entry SCBA check confirms an airtight seal, full cylinder pressure, open air flow, and operational low-air/PASS alerts before entering IDLH smoke."
  },
  {
    id: "ff-45",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What hidden injury hazard occurs when wet firefighting ensemble (FFE) gear absorbs radiant heat or contacts a superheated steel deck?",
    options: [
      "Instant static discharge capable of igniting adjacent Class A berthing mattress assemblies",
      "Faster heat transfer through water causing contact or steam burns inside the suit",
      "Rapid freezing of outer shell fabric from endothermic evaporation during high-heat exposure",
      "Automatic hardening of inner thermal liners that blocks SCBA straps from releasing quickly"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Water conducts heat far faster than dry insulating air layers, so soaked turnout gear raises the risk of steam and scald burns inside the suit."
  },
  {
    id: "ff-46",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During low-visibility shipboard firefighting, what communication standard keeps scene leadership accurate without cluttering nets?",
    options: [
      "Continuous open-mic narration from every hose team member describing routine equipment steps",
      "Using informal nicknames and shorthand slang to shorten transmissions on crowded radio channels",
      "Brief reports stating location, status, progress, hazards, and support needed",
      "Waiting until final overhaul concludes before updating the scene leader on interior deck conditions"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Concise, standardized reports preserve situational awareness and keep emergency circuits clear for urgent safety calls such as low air or structural collapse."
  },
  {
    id: "ff-47",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "How does degraded or worn flight deck nonskid (covered under NSTM 634) directly impact aircraft firefighting safety?",
    options: [
      "It lowers deck steel melting points during brief exposure to sunlight between launch cycles",
      "It neutralizes AFFF expansion ratios by absorbing synthetic surfactant straight into raw steel",
      "It prevents deck lighting stanchions from grounding during routine hangar bay washdowns",
      "It raises slip hazards for teams and lengthens stopping distances for crash vehicles"
    ],
    answer: 3,
    ref: "NSTM 634, Rev 4",
    rationale: "Intact nonskid provides critical friction for firefighters managing heavy hose reaction and for crash trucks braking urgently on wet, foamy decks."
  },
  {
    id: "ff-48",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "After a jet-fuel pool fire is extinguished on a carrier flight deck, why must damaged nonskid areas be inspected before resuming flight ops?",
    options: [
      "Heat can blister or delaminate coatings, leaving slick steel and loose FOD chips",
      "Exposed steel reflects radar energy cleanly enough to interfere with aircrew visual landing cues",
      "Burned nonskid permanently binds AFFF film residue that increases aircraft arresting wire friction",
      "Charred deck coatings automatically release halon vapor whenever jet exhaust sweeps across them"
    ],
    answer: 0,
    ref: "NSTM 634, Rev 4",
    rationale: "Thermal blistering creates slippery surfaces and loose FOD chips that threaten both aircraft tires and personnel footing during recovery."
  },
  {
    id: "ff-49",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why are hydraulic fluid, fuel, and oil spills on flight deck nonskid treated as dual operational hazards under NSTM 634 maintenance principles?",
    options: [
      "They thicken deck plating temporarily while improving friction coefficients for heavy tow tractors",
      "They reduce mechanical traction sharply while providing flammable liquid fuel sources on deck",
      "They seal micro-pores in epoxy coatings and extend expected coating service life during deployments",
      "They prevent salt-spray corrosion inside adjacent hangar bay firemain riser isolation valves"
    ],
    answer: 1,
    ref: "NSTM 634, Rev 4",
    rationale: "Contaminated nonskid simultaneously causes footing/vehicle skids and elevates Class B fire risk near hot exhausts and sparks."
  },
  {
    id: "ff-50",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During a coordinated twin-agent attack on a wide pool fire, why must the AFFF operator follow closely behind the PKP knockdown sweep?",
    options: [
      "To cool the PKP nozzle barrel before nitrogen cylinder pressure drops below operating minimum",
      "To dilute excess dry chemical powder so deck scuppers remain clear of solid chemical cakes",
      "To seal volatile vapors before knocked-down flames flash back across bare fuel",
      "To shield the PKP operator from water-reactive Class D sparks inside the outer fuel perimeter"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "PKP knocks down flame fronts rapidly but leaves no lasting seal; immediate AFFF follow-up locks vapors down to stop reignition."
  },
  {
    id: "ff-51",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What preventive readiness check ensures twin-agent dry-chemical systems remain free-flowing during an unexpected flight deck casualty?",
    options: [
      "Mixing small quantities of fresh AFFF concentrate directly into the dry-chemical hopper weekly",
      "Running saltwater through the PKP discharge hose after every routine daily flight-quarters drill",
      "Keeping the dry-chemical fill cap loosened slightly to equalize humidity with ambient marine air",
      "Checking propellant pressure, moisture seals, and hoses for compaction or clumping"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Moisture contamination cakes PKP powder and low propellant pressure ruins reach, so daily checks verify dry seals, intact hoses, and charge levels."
  },
  {
    id: "ff-52",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What is the tactical function of hangar bay fire curtains and water curtains during a major aircraft fire?",
    options: [
      "To compartmentalize radiant heat, flames, and smoke so adjacent bays and aircraft stay protected",
      "To illuminate stalled evacuation lanes by reflecting emergency deck lights through dense smoke",
      "To supply pressurized fresh air directly into parked aircraft cockpits during hangar desmoking",
      "To wash loose hydraulic fluid across deck coamings directly into main potable water holding tanks"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Hangar bay curtains divide large open volumes into manageable fire zones, slowing radiant spread and protecting surrounding assets."
  },
  {
    id: "ff-53",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Why should an ABHC verify backup AFFF transfer pump or cross-connect readiness during high-tempo flight deck readiness reviews?",
    options: [
      "Cross-connect valves eliminate the need to inspect individual AFFF proportioner strainers quarterly",
      "Single-station pump failure could halt foam delivery across affected deck zones",
      "Backup transfer pumps reduce crew qualification requirements for flight deck crash-team operators",
      "Dual pump alignment lets dry-chemical powder feed directly through fixed overhead sprinkler risers"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Redundant AFFF supply and cross-connect capability guarantee continuous foam delivery if the primary station loses power or suffers mechanical failure."
  },
  {
    id: "ff-54",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "During prolonged hangar bay AFFF sprinkler activation, why must damage control teams actively track dewatering and scupper flow?",
    options: [
      "Trapped AFFF foam permanently softens structural aluminum bulkheads within twenty minutes",
      "Uncollected sprinkler runoff causes fixed Halon cylinders to auto-discharge across neighboring bays",
      "Accumulated water/foam impairs ship stability via added topside weight and free-surface effect",
      "Standing foam prevents portable radio waves from reaching watchstanders on the main bridge"
    ],
    answer: 2,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "High-flow deluge systems introduce massive liquid volume; clogged drains create topside weight and free-surface hazards that threaten ship stability."
  },
  {
    id: "ff-55",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which limitation must firefighters remember when scanning a fire scene with a Thermal Imaging Camera (TIC)?",
    options: [
      "TIC units cannot register temperature differences through thick black aviation fuel smoke layers",
      "TIC sensors automatically shut down whenever interior air temperature exceeds normal human body heat",
      "Thermal imagery measures exact atmospheric oxygen percentage alongside surface temperature readings",
      "Glossy surfaces, glass, and polished metal reflect ambient heat and can mask or mirror true hotspots"
    ],
    answer: 3,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Reflective surfaces act like infrared mirrors and glass blocks IR transmission, so TIC readings must always be paired with physical checks."
  },
  {
    id: "ff-56",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "What supervisory standard governs a dedicated fire watch assigned to hot work near shipboard aviation fuel lines?",
    options: [
      "The watch keeps gear ready during work and stays for a post-work cool-down period",
      "The watchstander may leave once welding arcs extinguish if the welding lead signs a verbal waiver",
      "The watch monitors smoke detectors remotely from the nearest air-conditioned mess deck console",
      "The watch replaces formal gas-free certification whenever outdoor wind velocity stays below ten knots"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Hot work sparks can smolder unseen; active fire watch coverage during work plus mandatory post-work inspection catches delayed ignition."
  },
  {
    id: "ff-57",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "If sudden electrical failure plunges a smoke-filled compartment into darkness, how should an attack team trace its way back to safety?",
    options: [
      "Drop charged hoses immediately and fan outward along overhead cabling toward the loudest sound",
      "Follow the charged hose line back toward the egress point by feeling couplings along the jacket",
      "Remove SCBA facepieces briefly to listen for shouted directions from the nearest unmanned passageway",
      "Advance deeper into the compartment until exterior hull daylight appears through ventilation louvers"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Charged hose lines serve as reliable physical lifelines in zero visibility, with coupling orientation guiding personnel back toward the source/exit."
  },
  {
    id: "ff-58",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "How should firefighting crews apply water when cooling glowing aircraft wheel brakes to avoid explosive rim or tire failure?",
    options: [
      "Direct a heavy solid stream onto one glowing brake edge until steam stops rising completely",
      "Stand directly outboard of the wheel hub so the cooling hose operator can inspect tire bead wear",
      "Use intermittent light fog bursts from a safe fore-or-aft angle rather than direct thermal shock",
      "Wrap wet wool blankets tightly around the brake caliper while keeping aircraft engines at full power"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Rapid uneven cooling cracks hot metal wheels and risks catastrophic tire failure; intermittent fog from fore/aft sectors protects responders."
  },
  {
    id: "ff-59",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which material-condition check confirms a shipboard AFFF station is aligned for immediate remote or local activation?",
    options: [
      "Running concentrate straight through empty fuel lines to verify viscosity before every port visit",
      "Painting pressure gauges solid red so watchstanders can ignore normal static line fluctuations",
      "Leaving remote manual actuation levers partially pulled halfway to reduce physical trigger force",
      "Verifying tank fill level, valve alignment, clean strainers, intact seals, and clear actuation paths"
    ],
    answer: 3,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Routine checks ensure adequate concentrate, aligned valves, unobstructed strainers, and unimpeded local/remote controls when seconds count."
  },
  {
    id: "ff-60",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Inside a cramped squadron compartment fire, why is clear role separation among Nozzleman, Hoseman, and Plugman critical?",
    options: [
      "It keeps hose advancement, kink management, and valve control synchronized without tripping hazards",
      "It allows each member to rotate out individually without notifying the attacking team leader",
      "It eliminates the need for an Investigator to report thermal conditions inside adjacent spaces",
      "It transfers full shipboard firefighting command authority from the scene leader to the Plugman"
    ],
    answer: 0,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Defined team duties keep heavy charged lines moving smoothly around tight corners while ensuring uninterrupted water supply and control."
  },
  {
    id: "ff-61",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "After high-heat firefighting evolution rounds, why must an ABHC enforce structured personnel rehab cycles?",
    options: [
      "To give aircraft maintenance crews uninterrupted space while firefighters stow nozzles permanently",
      "To allow rehydration, cooling, heart-rate recovery, and heat-stress screening",
      "To avoid logging minor respiratory irritation complaints inside the command medical readiness file",
      "To replace damaged turnout gear rivets with temporary deck tape prior to resuming general drills"
    ],
    answer: 1,
    ref: "NSTM 555 Vol 1, Rev 17",
    rationale: "Heat stress, dehydration, and fatigue rapidly degrade judgment and endurance; rehab rotation sustains safe, effective crew performance."
  },
  {
    id: "ff-62",
    topic: "firefighting-afloat",
    level: "E-7",
    question: "Which element makes an E-7 post-drill hotwash genuinely improve future flight deck firefighting readiness?",
    options: [
      "Focusing exclusively on assigning individual blame to slow response times without fixing processes",
      "Skipping timeline review whenever the drill concluded successfully without simulated casualties",
      "Reviewing objective timestamps, safety gaps, comms clarity, and concrete corrective training actions",
      "Delaying feedback documentation until the next semi-annual maintenance inspection cycle begins"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Constructive hotwashes compare actual execution against standard benchmarks and assign actionable follow-ups while details remain fresh."
  },

  // ===================== AIRCRAFT RESCUE (ar-21 to ar-40) =====================
  {
    id: "ar-21",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When approaching a fixed-wing jet whose engine may still be turning during rescue, which approach corridor avoids intake and exhaust hazards?",
    options: [
      "Approach directly along the centerline behind the tailpipe to remain shielded from lateral wind gusts",
      "Approach diagonally across the front lip of the engine intake to reach cockpit steps in shortest time",
      "Approach beneath the wing trailing edge immediately outboard of active jet-exhaust deflector vanes",
      "Approach slightly forward of the wing beam outside intake suction cones and clear of aft exhaust cones"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Entering from the side corridor well clear of intake suction forward and high-velocity hot exhaust aft minimizes catastrophic personnel hazard."
  },
  {
    id: "ar-22",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What unique hazard must rescue teams account for when approaching a tiltrotor aircraft (e.g., MV-22/CMV-22) with engines running?",
    options: [
      "High-intensity exhaust heat, variable nacelle tilt angles, and powerful proprotor downwash zones",
      "Complete absence of external cabin emergency release handles on main fuselage passenger doors",
      "Mandatory vertical roof-hatch extraction caused by permanent internal locking of side cargo ramps",
      "Low-voltage cabin air conditioning ducts that release cryogenic nitrogen during normal ground idle"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Tiltrotor nacelles pivot, redirecting intense exhaust heat and rotor wash; teams must follow aircraft-specific safe corridors and confirm shutdown."
  },
  {
    id: "ar-23",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why are rescue personnel strictly prohibited from walking behind a helicopter fuselage while rotors remain engaged or coasting?",
    options: [
      "Exhaust vents mounted inside tail booms emit continuous carbon dioxide vapor during rotor coast-down",
      "Tail-rotor blades rotate at high speed nearly invisible to the eye and create severe strike hazards",
      "Navigation antennas along the aft stabilizer carry lethal high-frequency radar current after shutdown",
      "Walking behind the tail boom blocks emergency crash-truck spotlights from illuminating cockpit steps"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Spinning tail rotors are nearly invisible and sit directly at head-and-torso height, making aft fuselage crossings extremely dangerous."
  },
  {
    id: "ar-24",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During helicopter rescue on a rolling ship deck or sloped terrain, what increases the danger of main-rotor blade strike as rotors spool down?",
    options: [
      "Slowing blades lose centrifugal rigidity and droop lower, mainly on the upslope side",
      "Landing-gear oleo struts retract downward automatically whenever hydraulic pressure bleeds off",
      "Tail-boom fuel cells automatically vent high-pressure mist directly into downward rotor wash",
      "Rotor tips bend sharply upward once rotational speed drops below fifty percent of normal idle"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "As RPM decays, main-rotor blades flex downward and can dip dangerously low—approach crouched and from the downslope side in pilot view."
  },
  {
    id: "ar-25",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When safing an ejection seat during cockpit rescue, why must rescuers visually confirm every required safety pin is fully seated?",
    options: [
      "Unseated pins interfere with aircrew radio headsets and block emergency locator beacon transmissions",
      "Loose seat pins automatically discharge cockpit fire-bottle halon directly into the pilot mask hose",
      "Partially inserted pins prevent canopy jettison bolts from locking back down after medical egress",
      "Partial pins can leave firing linkages armed, risking accidental seat ejection"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Only fully seated safety pins mechanically block firing mechanisms; an incomplete pin leaves explosive egress components potentially live."
  },
  {
    id: "ar-26",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What specialized canopy hazard requires full eye, face, and hand protection before cutting or shattering certain tactical jet canopies?",
    options: [
      "Embedded Miniature Detonating Cord (MDC) strips that shatter canopies if triggered",
      "Pressurized hydraulic lines woven inside canopy rubber seals to power automatic windshield wipers",
      "Internal oxygen-enrichment bladders bonded to canopy frames that ignite under normal flashlight heat",
      "Lead-lined radiation shields coating outer canopy surfaces that crumble into heavy metallic dust"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "MDC canopy-fracturing systems are explosive; accidental initiation or cutting near cords creates sharp fragmentation and blast hazards."
  },
  {
    id: "ar-27",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Before lifting an unconscious pilot from an ejection seat, why must rescuers systematically check and release all restraint points?",
    options: [
      "Releasing upper buckles first automatically resets ejection-seat leg-restraint snubber reels",
      "Missed torso, lap, or leg straps can cause spinal twist or drag injuries on lift",
      "Harness fittings dissolve rapidly when exposed to lingering AFFF foam inside damaged cockpits",
      "Aircraft survival radios remain locked in distress transmit mode until lap belts are fully cut"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Confirming lap, shoulder, parachute, leg-restraint, and communication/oxygen disconnects prevents jerking or injuring trapped aircrew."
  },
  {
    id: "ar-28",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should rescue personnel avoid grasping ruptured high-pressure hydraulic lines inside damaged wheel wells or cargo bays?",
    options: [
      "Ruptured steel hydraulic lines carry three-phase shore electrical current from cockpit generators",
      "Hydraulic fluid freezes exposed firefighting gloves immediately upon contact with ambient air",
      "Pressurized pinhole leaks can inject toxic fluid beneath skin, and misted fluid is highly flammable",
      "Damaged hydraulic manifolds vent pressurized liquid oxygen into enclosed landing-gear bays"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "High-pressure hydraulic injection causes severe tissue damage, and atomized hydraulic mist easily ignites near hot engines or sparks."
  },
  {
    id: "ar-29",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Which hazard requires extra caution when accessing electrical bays containing lithium-ion or high-voltage aircraft batteries after crash impact?",
    options: [
      "Complete loss of static bonding wires that allows dry nitrogen to leak into adjacent fuel bladders",
      "Immediate magnetic attraction that permanently locks crash axes against aluminum bulkhead frames",
      "Rapid cooling condensation that turns copper bus bars brittle inside intact cockpit circuit panels",
      "Shock, toxic off-gassing, and delayed thermal-runaway reignition after cooling"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Damaged high-energy batteries can arc, vent hazardous fumes, and re-enter thermal runaway long after surface flames appear extinguished."
  },
  {
    id: "ar-30",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When cockpit access is safely achieved on a burning fixed-wing jet, what coordinated actions help halt active engine fuel supply?",
    options: [
      "Activating the engine fire T-handle/fuel shutoff and discharging installed fire bottles if directed",
      "Cycling landing-gear selector levers twice to dump residual hydraulic pressure into wheel wells",
      "Resetting main avionics circuit breakers so ground crew can verify post-crash engine oil pressure",
      "Opening canopy defog valves completely to vent interior cabin pressure outward across wing roots"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Isolating fuel flow and firing onboard extinguishing bottles directly helps starve internal engine/nacelle fires during rescue."
  },
  {
    id: "ar-31",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "What critical risk must be managed before entering an overturned or inverted aircraft fuselage to extricate trapped personnel?",
    options: [
      "Inverse aerodynamic lift generated by parked wing flaps whenever hangar bay exhaust fans start up",
      "Unstabilized wreckage shift on entry and sudden drop when inverted belts are cut",
      "Complete reversal of battery polarity inside overhead instrument panels during inverted impact",
      "Accelerated evaporation of AFFF concentrate running uphill along curved fuselage belly plating"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Cribbing/stabilizing prevents rolling or collapse, and supporting aircrew weight stops head/neck drop when inverted restraints release."
  },
  {
    id: "ar-32",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During a multi-casualty transport or tiltrotor mishap, what principle governs initial triage before medical evacuation arrives?",
    options: [
      "Evacuate walking minor injuries first so entry doors remain uncluttered for later stretcher work",
      "Wait for full written identification tags on every occupant before moving anyone from the fuselage",
      "Assess airway, breathing, and circulation rapidly to prioritize immediate cases",
      "Keep all occupants seated inside the fuselage until structural engineers clear the cabin overhead"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Rapid triage prioritizes immediate life threats—such as airway compromise or severe hemorrhage—so limited rescuers save the most lives."
  },
  {
    id: "ar-33",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "How must hose teams support rescuers conducting an urgent aircrew extraction under active jet-fuel fire threat?",
    options: [
      "Secure all water and foam lines once canopy glass opens to prevent wetting cockpit radio panels",
      "Concentrate every nozzle solely on wingtip fuel tanks while ignoring pooled fuel under cockpit steps",
      "Direct high-pressure straight streams straight across the open cockpit to flush loose smoke rapidly",
      "Maintain a continuous protective foam/fog corridor around the entry team and egress path until clear"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14",
    rationale: "Continuous heat/vapor suppression creates and preserves a survivable corridor until both aircrew and rescuers are fully clear."
  },
  {
    id: "ar-34",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When removing an aircrew member with suspected spinal trauma from a narrow tandem cockpit, which handling rule takes priority?",
    options: [
      "Maintain inline head-and-neck stabilization while coordinating a controlled lift onto spine support",
      "Pull firmly by flight-suit shoulders to shorten exposure time near undamaged cockpit consoles",
      "Rotate the torso ninety degrees early so knees clear canopy sills before supporting the head",
      "Remove boots and flight gloves first so medical personnel can inspect peripheral nail-bed color"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Manual inline stabilization and coordinated movement minimize secondary spinal cord injury unless imminent lethal danger forces an emergency drag."
  },
  {
    id: "ar-35",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "If an unconscious pilot still wears an oxygen mask and helmet inside a smoke-hazed cockpit, what must rescuers evaluate carefully?",
    options: [
      "Strip the helmet upward aggressively before confirming head support or releasing chin straps",
      "Check whether pressurized oxygen supply and airway are clear, and avoid yanking helmets carelessly",
      "Cut the pilot's oxygen hose immediately even if clean breathable air continues flowing from the mask",
      "Tape the oxygen mask vents shut to block interior ambient cabin light from disturbing pupil checks"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Confirming intact mask airflow protects against toxic smoke, and careful helmet removal preserves cervical spine alignment."
  },
  {
    id: "ar-36",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Why should rescue teams avoid standing directly in front of nose radomes or emitter windows of an energized mishap aircraft?",
    options: [
      "Aircraft nose cones discharge compressed dry air continuously to clear debris off landing lights",
      "Standing forward of the nose blocks static grounding cables attached to the tailhook assembly",
      "Active radar, laser, or EW emitters can cause RF/optical injury or spark hazards",
      "Radome paint chips rapidly under handheld flashlight beams and creates acute inhalation hazards"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Energized aircraft radars and lasers pose radiation, eye-injury, and HERO hazards; confirm transmitters secured before close approach."
  },
  {
    id: "ar-37",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "When a mishap aircraft's intercom and radios fail, how should rescue crew leaders communicate immediate safety intent to alert aircrew?",
    options: [
      "Tap repeatedly on random cockpit canopy frames while standing hidden behind the fuselage wing root",
      "Throw absorbent pads onto the nose gear door to indicate engines should advance to maximum idle",
      "Shine high-intensity spotlights directly into cockpit gauges until pilots disengage main batteries",
      "Use standard NATOPS hand signals positioned clearly inside the pilot's view"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Standardized visual hand signals within pilot visibility avoid misunderstanding and prevent unsafe movement or unintended shutdown actions."
  },
  {
    id: "ar-38",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "During a flight deck rescue evolution, why must an ABHC keep adjacent transit lanes and elevator accesses clear of idle equipment?",
    options: [
      "Unobstructed lanes allow rapid stretcher movement, backup crash-team entry, and medical evacuation",
      "Clear lanes reduce deck wind drag enough to lower aircraft carrier fuel consumption during emergencies",
      "Empty deck lanes let hydraulic salvage cranes swing unchocked booms without signaling the deck officer",
      "Clear access paths ensure spare aircraft tow bars stay dry during overhead AFFF deluge activation"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-14",
    rationale: "Disciplined traffic and staging clearance prevents congestion that can delay life-saving medical transport or secondary fire attack."
  },
  {
    id: "ar-39",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "In a dual-cockpit aircraft with restricted hinge clearance after impact, how should rescuers coordinate simultaneous occupant access?",
    options: [
      "Extract the rear occupant by pulling straight forward across the occupied front ejection seat pan",
      "Assign separate rescuers to each cockpit under one coordinator to avoid conflict",
      "Remove canopy latches on both seats simultaneously without checking whether seat pins are engaged",
      "Focus every crew member solely on the rear seat until fuel pools evaporate naturally around both wings"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-14-1",
    rationale: "Single-point coordination prevents conflicting cutting, pin-installation, or lifting moves inside tight tandem cockpits."
  },
  {
    id: "ar-40",
    topic: "aircraft-rescue",
    level: "E-7",
    question: "Before recommending resumption of flight operations after a real-world rescue response, what immediate readiness check must Crash & Salvage complete?",
    options: [
      "Store damp rescue tools locked inside crew lockers until the following quarterly supply inventory",
      "Defer agent refilling until the aircraft mishap investigation board publishes its final causal report",
      "Inspect, clean, restock, and verify serviceability of rescue tools, safety pins, PPE, and medical kits",
      "Leave depleted AFFF hose reels coiled loosely on deck so incoming night crews can inspect wear"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-14",
    rationale: "Flight ops require full rescue readiness; replenishing agents, tools, pins, and PPE ensures the crew can respond immediately to another emergency."
  },

  // ===================== AIRCRAFT SALVAGE (as-21 to as-40) =====================
  {
    id: "as-21",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "When a crippled aircraft recovered afloat is craned pierside for further salvage ashore, which NATOPS manual transition governs operations?",
    options: [
      "Command transitions from ashore manual (00-80R-20) to afloat shipboard manual (00-80R-19) exclusively",
      "Both salvage manuals are suspended and replaced entirely by routine squadron line maintenance cards",
      "Shipboard crane rigging remains governed exclusively by local municipal highway transport ordinances",
      "Authority transitions from afloat salvage procedures (00-80R-19) to ashore procedures (00-80R-20)"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-19 / 00-80R-20",
    rationale: "00-80R-19 covers afloat aircraft firefighting/salvage while 00-80R-20 covers ashore salvage; roles and equipment standards transition accordingly."
  },
  {
    id: "as-22",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What happens to the tension in each leg of a two-leg rigging sling when the sling angle measured from horizontal decreases from 60° toward 30°?",
    options: [
      "Tension increases dramatically, multiplying structural load on both the sling legs and pick points",
      "Tension drops steadily by half because horizontal spreading shares weight evenly across the deck",
      "Tension remains identical at every angle because total suspended aircraft weight stays unchanged",
      "Tension transfers solely into the crane hook latch while relieving tension along synthetic webbing"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19",
    rationale: "Shallower sling angles multiply tension rapidly (at 30° from horizontal, leg tension doubles the half-load share), risking sling or airframe failure."
  },
  {
    id: "as-23",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why must a salvage supervisor verify legible Working Load Limit (WLL) tags on every wire rope, chain, and web sling prior to hooking up?",
    options: [
      "Legible tags are used strictly to verify manufacturer paint colors during annual hangar inspections",
      "Untagged rigging must be removed from service because load rating is unverified",
      "Slings without tags may safely lift damaged aircraft if the total hoist remains under two feet high",
      "WLL tags indicate maximum towing speed rather than vertical lifting capacity for shipboard cranes"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Unmarked rigging provides no reliable load rating; using untagged hardware risks catastrophic overload and dropped wreckage."
  },
  {
    id: "as-24",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What structural problem does a properly rated spreader bar solve when hoisting a damaged thin-skinned aircraft fuselage?",
    options: [
      "It lowers the total suspended weight by redistributing dead load into the crane boom counterweights",
      "It eliminates the need to attach control tag lines to either wingtip during breezy deck recoveries",
      "It converts angled inward sling forces into vertical pulls, preventing hull crushing or skin buckling",
      "It permanently locks collapsed landing gear struts into full-down position before cradle seating"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-19",
    rationale: "Spreader bars maintain near-vertical sling legs above wide fuselages, protecting delicate aluminum and composite skins from lateral compression."
  },
  {
    id: "as-25",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why must the salvage team recalculate an aircraft's Center of Gravity (CG) if engines, fuel cells, or wing sections are missing or flooded?",
    options: [
      "Missing engines automatically align the CG directly beneath the main nose landing-gear jack point",
      "Flooded fuselage bilges eliminate lateral swing forces by keeping crane hoist cables completely slack",
      "Updated CG calculations are only required after the aircraft arrives inside permanent shore storage",
      "Published intact-aircraft CG charts are no longer accurate and blind lifts can tip, swing, or drop loads"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-19",
    rationale: "Structural loss, shifted cargo, or trapped firefighting water alters balance sharply; compensating rigging prevents sudden load shifts on liftoff."
  },
  {
    id: "as-26",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "During a salvage crane evolution, what key verifications occur during the brief 'test lift' just inches off the deck or ground?",
    options: [
      "Level balance, sling seating, chafe protection, hook latch integrity, and crane brake holding power",
      "Full boom swing acceleration, rapid winch lowering speed, and removing tag lines from wingtips",
      "Disconnecting emergency radio links, painting permanent tow markings, and installing rotor covers",
      "Testing maximum lateral drag resistance while dragging the damaged aircraft clear of painted foul lines"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19",
    rationale: "A controlled test lift proves rigging stability, balance, and braking security before raising heavy wreckage to transport height."
  },
  {
    id: "as-27",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "How do shipboard roll, pitch, and relative wind affect crane lifting safety during afloat aircraft salvage?",
    options: [
      "Steady deck roll cancels lateral wind gusts automatically by keeping hoisted loads centered overhead",
      "Vessel motion introduces dynamic shock loads and pendulum swing that reduce safe effective lifting capacity",
      "Ship pitch increases hydraulic crane rated capacity whenever booms operate directly along the centerline",
      "Dynamic motion matters solely for helicopter rescues and never impacts stationary crane lift charts"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Wave-induced motion adds side-loading and acceleration forces beyond static weight, requiring tighter limits, tag lines, and coordinated timing."
  },
  {
    id: "as-28",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What critical rigging error occurs when connecting multiple angled sling legs directly onto a screw-pin shackle without centering?",
    options: [
      "Crossed sling legs polish galvanized finishes smoothly and raise overall safety factor margins",
      "Side-loading prevents screw pins from backing out during long-distance afloat deck crane transits",
      "Improper side-loading bends the shackle bow or pin and drastically reduces its rated lifting capacity",
      "Angled attachments automatically equalize load tension across unequal synthetic web sling lengths"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-20",
    rationale: "Shackles are rated for inline loading (or controlled angles within manufacturer limits); severe side-loading weakens pins and risks failure."
  },
  {
    id: "as-29",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Before booming out a mobile crane during ashore crash-site salvage, why must outrigger pads sit on properly sized cribbing?",
    options: [
      "Cribbing isolates crane chassis paint from spilled jet fuel draining across unpaved airfield soils",
      "Cribbing elevates crane tires completely so wind gusts push less laterally against hoisted fuselages",
      "Cribbing allows the operator to bypass published boom-radius load charts during urgent recoveries",
      "Cribbing distributes high point loads across unstable or soft ground to prevent sinking and tip-over"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-20",
    rationale: "Outriggers concentrate massive leverage forces; firm level cribbing prevents ground failure that causes catastrophic crane overturning."
  },
  {
    id: "as-30",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why should burned carbon-fiber or advanced composite aircraft debris be misted or wetted down prior to handling or cutting?",
    options: [
      "Moisture traps airborne micro-fibers and hazardous dust away from breathing zones",
      "Wet-down eliminates residual electrical charge stored permanently inside carbon-epoxy skin panels",
      "Water soaking softens fractured carbon weave cleanly so hand shears cut without generating sparks",
      "Dampening debris accelerates natural chemical breakdown of epoxy resins inside sealed waste bags"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19",
    rationale: "Wetting or applying approved fixative traps sharp, irritating composite fibers before crews disturb, cut, or bag wreckage."
  },
  {
    id: "as-31",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What PPE combination protects salvage personnel from splinters and respirable dust when moving crushed composite wreckage?",
    options: [
      "Standard cloth work gloves, short-sleeve coveralls, and open safety glasses without facial seals",
      "Approved respirator, coveralls, sealed eye protection, and cut-resistant gloves",
      "Leather flight gloves alone paired with standard ear protection whenever working upwind of debris",
      "Disposable paper aprons over bare forearms to speed post-shift decontamination inside hangar bays"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-20",
    rationale: "Fractured composites shed razor-sharp fibers and irritating dust requiring full dermal, ocular, and respiratory barrier protection."
  },
  {
    id: "as-32",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "When an ashore salvage crew spots suspected live or damaged ordnance mixed into scattered crash debris, what is the FIRST action?",
    options: [
      "Carefully carry the item by hand to the edge of the runway and tag it with orange engineer tape",
      "Cover the item lightly with dry soil berms so heavy forklifts can drive cleanly past the debris",
      "Stop work immediately, establish a safe standoff perimeter, and notify EOD/weapons safety authorities",
      "Hose the ordnance briefly with straight-stream water until exterior casings cool below ambient heat"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-20",
    rationale: "Damaged ordnance can be unstable; only qualified EOD personnel may assess, render safe, or authorize movement."
  },
  {
    id: "as-33",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "How must loose ejection-seat CAD/PAD pyrotechnic cartridges found in wreckage be treated by salvage personnel?",
    options: [
      "Submerge them immediately in empty AFFF buckets until transport trucks arrive at the mishap site",
      "Collect them together inside a single metal toolbox to prevent accidental scattering by rotor wash",
      "Discard undamaged-looking cartridges directly into general shipboard combustible trash receptacles",
      "Treat them as potentially armed explosives, avoid disturbing them, and wait for EOD clearance"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-19",
    rationale: "Cartridge- and propellant-actuated devices remain dangerous after impact or heat exposure until cleared by qualified EOD/ordnance specialists."
  },
  {
    id: "as-34",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "During ashore aircraft salvage with active fuel or hydraulic leaks, which environmental containment sequence prevents wider contamination?",
    options: [
      "Deploy berms, block storm drains, contain pools with absorbents, and segregate contaminated waste",
      "Flush leaked liquids rapidly down nearest tarmac storm drains using high-pressure fire hoses",
      "Allow jet fuel to evaporate naturally downwind while parking crane outriggers inside pooling slicks",
      "Cover oil-soaked turf with clean gravel fill so surface appearance stays uniform for inspectors"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-20",
    rationale: "Blocking drains and diking spills prevents fuel and chemicals from entering soil or waterways while enabling compliant hazardous-waste disposal."
  },
  {
    id: "as-35",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What proactive measure prevents oily fuel or hydraulic sheen from discharging overboard during afloat salvage hoisting?",
    options: [
      "Increasing ship speed ahead sharply so spilled sheen disperses rapidly astern beyond visual range",
      "Placing drip pans, absorbent pads, and temporary plugs around open lines/vents before lifting",
      "Using continuous straight-stream saltwater sprays to wash dripping wing tanks across open scuppers",
      "Disabling deck-edge coaming barriers temporarily to speed movement of trailing salvage tow cables"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Pre-lift containment and plugging stop fluids from leaking onto the deck and washing overboard during hoisting or deck motion."
  },
  {
    id: "as-36",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Which practice best protects mishap evidence such as fractured control linkages or flight data recorders during salvage?",
    options: [
      "Clean fractured metal faces with wire brushes so corrosion never obscures crack patterns during shipping",
      "Reassemble bent linkages roughly with shop pliers so parts occupy less space in quarantine crates",
      "Handle minimally, label/bag per instructions, and preserve documented chain of custody for investigators",
      "Store recovered cockpit recorders near shipboard welding transformers to keep exterior cases warm"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-20",
    rationale: "Minimal handling and unbroken chain of custody preserve microscopic fracture marks and electronic data essential to mishap investigation."
  },
  {
    id: "as-37",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Before heavy forklifts or flatbed trucks enter an ashore crash site, why must debris locations be mapped and photographed?",
    options: [
      "Photography automatically certifies crane sling ratings without requiring physical WLL tag checks",
      "Mapping debris grids replaces the requirement to notify environmental spill response coordinators",
      "Grid markings eliminate the need for EOD sweep teams prior to clearing scattered fuselage panels",
      "Tracks and moved parts destroy impact geometry used to reconstruct causal events"
    ],
    answer: 3,
    ref: "NAVAIR 00-80R-20",
    rationale: "Documenting undisturbed wreckage distribution preserves critical forensic evidence before recovery gear alters the site."
  },
  {
    id: "as-38",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "Why should residual fuel and stored accumulator pressure be safely reduced before moving damaged aircraft into hangar storage?",
    options: [
      "Stored energy and fuel vapors inside hangars elevate fire, leak, and motion risk",
      "Drained fuel cells stiffen broken composite wings enough to lift without any spreader-bar support",
      "Depressurized accumulators automatically re-energize cabin lighting inside dark hangar bay corners",
      "Removing fuel eliminates all requirements for grounding straps inside enclosed maintenance shelters"
    ],
    answer: 0,
    ref: "NAVAIR 00-80R-19",
    rationale: "Safing energy sources and fuel loads reduces latent fire and mechanical hazards while wreckage awaits investigation indoors."
  },
  {
    id: "as-39",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "After completing a demanding salvage lift, what mandatory hardware disposition step applies to any sling that suffered a shock load or cut?",
    options: [
      "Keep it stowed inside the ready locker but attach a yellow note advising lighter loads next time",
      "Tag it out immediately, remove it from service permanently, and document inspection/replacement",
      "Wash dirt off the fibers with deck degreaser and return it to active shipboard crane inventory",
      "Shorten the damaged section with an inline knot so intact web portions stay ready for quick lifts"
    ],
    answer: 1,
    ref: "NAVAIR 00-80R-19",
    rationale: "Damaged or shock-loaded rigging loses unpredictable strength and must be removed from service to prevent future fatal failure."
  },
  {
    id: "as-40",
    topic: "aircraft-salvage",
    level: "E-7",
    question: "What defines an effective E-7 salvage hotwash immediately following transfer of wreckage to the Aviation Mishap Board?",
    options: [
      "Bypassing crew debriefs entirely whenever no crane hardware visibly snapped during the evolution",
      "Publishing preliminary causal blame regarding pilot actions before investigators examine evidence",
      "Compiling rigging anomalies, near-misses, comms gaps, PPE lessons, and readiness restock actions",
      "Waiting until final squadron deployment ends before reviewing updated hoist angle charts with riggers"
    ],
    answer: 2,
    ref: "NAVAIR 00-80R-20",
    rationale: "A disciplined post-salvage hotwash captures practical safety improvements and ensures gear and crews return quickly to full operational readiness."
  }
]);
