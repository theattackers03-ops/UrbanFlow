# ROOFTYX — NOVA HEIGHTS World & Story Bible

Status: **approved design direction; not all content is implemented in the playable build.**
Game: ROOFTYX — A Realistic Open World Action Adventure
Developer credit: broken_crown_1
Setting: Nova Heights, a fictional coastal city.

## Core promise

ROOFTYX is a realistic open-world action-adventure set in Nova Heights. The city is the central experience: exploration, driving, missions, characters, combat, police response, economy, properties and environmental life are all core systems. Parkour is one movement system among several, not the game's identity or the only way to experience the world. Missions should support multiple solutions whenever practical: rooftop route, street route, driving route, stealth route or direct action.

## Story premise

Kai Reed, a young courier and rooftop runner, receives a fragment of a distress recording from his older brother Noah, who vanished while investigating VANTEX Corporation. VANTEX publicly funds urban safety technology; secretly, its Project SKYLINE network has been mapping residents' movement patterns and using predictive surveillance to pressure vulnerable neighbourhoods into accepting forced redevelopment.

Kai follows Noah's trail through Nova Heights. He is helped by Maya Cross, a close ally, fighter and trainer; Iris Chen, a technology and hacking specialist; and Elena Vale, an investigative journalist. Jax Morgan connects the investigation to the city's drivers and racing networks. The player discovers that Noah is alive but being held inside a hidden VANTEX research site after refusing to hand over the original SKYLINE evidence.

The central conflict is not simply to defeat a villain. Kai must decide how to expose the surveillance network without putting residents and sources at risk. Player choices determine which allies trust Kai, which districts cooperate, and which evidence survives.

## Main cast

| Character | Role | Story function |
|---|---|---|
| Kai Reed | Protagonist | The player-controlled lead who searches for his missing brother and uncovers PROJECT SKYLINE. |
| Noah Reed | Missing older brother | His disappearance and recorded clues drive the central mystery. |
| Maya Cross | Close ally, fighter and trainer | Helps Kai survive, trains him and becomes a trusted field ally. |
| Jax Morgan | Driver and racer | Connects the story to cars, racing and the city's driving networks. |
| Elena Vale | Journalist and investigator | Verifies evidence, protects sources and helps expose VANTEX. |
| Iris Chen | Technology and hacking specialist | Understands the digital systems behind PROJECT SKYLINE. |
| Rico Alvarez | Harbor contact and alliance builder | Connects Kai with dock workers, port routes and local groups. |
| Samir Haddad | Workshop owner and safehouse contact | Provides repairs, equipment support and safe places to regroup. |
| Lena Brooks | Paramedic and rescue specialist | Leads rescue, medical-supply and emergency-response missions. |
| Ethan Ward | Police investigator | Investigates the case and helps separate evidence from manufactured accusations. |
| Victor Hale | Main antagonist; VANTEX executive | Protects VANTEX and the PROJECT SKYLINE operation. |
| Dante Voss | VANTEX security leader | Enforces the corporation's interests; his loyalty and role can evolve as the story progresses. |
| Marcus Cole | Corrupt police officer | Uses his position to obstruct the investigation and protect VANTEX interests. |
| Tarek Mansour | Neutral port mechanic | A practical harbor contact whose help depends on how Kai treats the local community. |
| Sora Takahashi | Potential ally and route designer | Knows unusual ways through the city and can help open alternate mission approaches. |
| Deputy Carla Vance | Tactical police officer; partly honest antagonist | Can oppose Kai while still acting according to her own view of public safety. |
| Rami Darwish | Independent bakery and community-council owner | Connects neighborhood residents and supports community missions. |
| Noor Al-Khatib | Environmental researcher | Investigates environmental effects around the city and provides evidence beyond VANTEX's official claims. |

Characters enter gradually in the districts and chapters where their work and relationships make sense. Do not place the entire cast in the opening area or turn every character into a mission giver.

## Eight-chapter main campaign

The Claude story outline is the approved narrative foundation. The following chapter summaries define the campaign direction; individual mission scripts, dialogue, cinematics and gameplay triggers are still being implemented.

1. **Cold Rooftops** — Kai Reed begins tracing Noah's disappearance through the rooftops and first clues in Old Town.
2. **Harbor Shadows** — The investigation reaches the harbor, dock workers and criminal groups operating around suspicious shipments.
3. **Engines of Chaos** — Vehicles, mechanics, street races and rivalries open new routes through the city.
4. **Behind the Glass** — Kai, Maya and Elena investigate VANTEX Corporation and the hidden purpose of PROJECT SKYLINE.
5. **Broken Badge** — Police corruption and conflicting loyalties force Kai to distinguish real public danger from manipulation.
6. **Beyond the City** — The investigation moves into the forest and mountains, where Kai discovers that Noah is still alive.
7. **City Under Siege** — VANTEX escalates its operation; Kai must build alliances across districts and protect residents.
8. **The Last Dawn** — The final confrontation exposes PROJECT SKYLINE; player choices shape the city and the ending.

The story must preserve the original character relationships and motivations. Gemini's additional ideas are supporting material, not replacements for Claude's story foundation.

## Side-mission chains

- **Rico's Garage (5 missions):** recover parts, test a repaired vehicle, deliver a car, evade a staged theft, unlock a garage upgrade.
- **Elena's Evidence (4 missions):** verify a witness statement, photograph a public record, protect a source, publish a documented report.
- **Sofia's Clinic (4 missions):** supply run, rooftop evacuation, find missing medicine, restore clinic power.
- **Jax's Circuit (5 missions):** rooftop race, relay race, no-fall challenge, city checkpoint run, final rival rematch.
- **Tariq's Cases (4 missions):** locate a missing witness, distinguish false reports from real emergencies, recover a lost evidence drive, prevent an ambush.
- **Mina's City Radio (3 missions):** repair a relay, gather resident reports, broadcast a verified warning.
- **Dante's Routes (daily / weekly):** timed rooftop routes, courier deliveries and ghost-record challenges.
- **Neighbourhood Requests (repeatable):** lost items, escort, emergency supplies, photo proof and small rescue events.

Every authored mission should record: mission ID, giver, district, start condition, objective steps, optional approach, failure / retry rule, reward, unlocks and saved completion state.

## Nova Heights districts

The connected city is planned around eight major districts:

1. Downtown
2. Old Town
3. Harbor
4. Industrial Zone
5. Residential District
6. Rich District
7. Forest & Mountains
8. Underground

Each district needs a distinct street layout, architecture, population, activities, landmarks and story role. Interiors should be selected for gameplay purpose rather than added as empty shells.

## Districts and points of interest

| District | Landmarks and interiors | Activities / mission hooks |
|---|---|---|
| Old District | Rooftop market, clinic, small police post, apartments | Witnesses, deliveries, rooftop routes, resident requests. |
| Central City | Plaza, shopping mall, offices, garage | Time trials, shopping, public events, vehicle tests. |
| VANTEX Quarter | Corporate tower, public lobby, research annex | Evidence gathering, stealth entry, story missions. |
| Industrial Docks | Warehouses, cranes, marina service yard | Freight investigation, rescue, vehicle routes. |
| Green Park | Hillside paths, sports court, service tunnels | Natural terrain, exploration, survival challenges. |
| Underground | Utility corridors, old station, data access room | Hacking, hidden routes, story clues. |
| Skyline Heights | Tall towers, rooftop arena, helipad | Advanced parkour, races, late-game missions. |
| Residential Belt | Apartment blocks, shops, restaurants | NPC stories, safehouses, neighbourhood events. |
| Transit Hub | Train station, bus terminal, airport perimeter | Escort, timed deliveries, travel challenges. |

Buildings must become enterable one at a time with simple interiors and a clear gameplay purpose; do not create empty interior shells just to increase the count.

## City response / wanted design

The current prototype already creates pedestrian meshes, traffic vehicles and one procedural police car. The new wanted/dispatch layer in the current development branch is an **experimental foundation**, not a finished crime simulation.

Proposed fictional response levels:
- 1 star: local report; nearby pedestrians react and a patrol investigates.
- 2 stars: police car approaches the reported location.
- 3 stars: stronger pursuit pressure; escape routes and hiding matter.
- 4 stars: additional patrol response after the core system is validated.
- 5 stars: story-only high-alert response; no unrealistic endless spawning.

Crime categories are gameplay abstractions: disturbance, assault, theft, weapon discharge, major incident. The player should be able to de-escalate, hide, leave the search area or complete story objectives that clear a false alert. Avoid real-world police tactics or graphic violence.

## NPC and vehicle art direction

Current prototype pedestrians, traffic and police vehicle are procedural low-poly geometry. These are placeholders for later licensed art upgrades.

- Civilian NPCs: distinct silhouettes, clothing palettes, age-neutral stylisation, role-based idle / walk / flee / talk animations.
- Named characters: unique face, hair, clothing and a small set of readable animations; use lightweight GLB/GLTF.
- Police: one recognisable patrol vehicle and officer model first; add variants only after performance testing.
- Traffic: 2–3 low-poly vehicle families with shared materials and instancing where possible.
- Vehicles should not use copyrighted real-world badges, manufacturer logos or copied designs.
- Every imported asset must have a recorded source URL, creator, license, attribution requirement, file size and local path before shipping.

## Multiplayer staging

1. Keep the current Supabase Realtime prototype for presence and low-frequency position snapshots.
2. Test with two real devices before adding activities.
3. Add private rooms and race result submission only with server-side validation.
4. Do not trust client-submitted currency, mission rewards, wanted level or competitive results.
5. Co-op combat, vehicle physics authority and anti-cheat require a trusted server; defer them.

## Implementation guardrails

- Preserve application ID `com.thetrackers.rooftyx`, current signing key, authentication, profile, store, map and existing progress keys.
- Keep the Android APK build and website build green after every small change.
- Do not replace the current game with a static mockup.
- Do not claim a feature is complete until it is playable and tested.
- Add only a small number of new 3D assets per release; measure draw calls, memory and frame time.
- Current build is a prototype: campaign, named character chains, interiors, full wanted system, drivable cars and advanced multiplayer remain future work.
