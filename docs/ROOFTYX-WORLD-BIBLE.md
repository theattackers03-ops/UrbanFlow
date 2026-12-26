# ROOFTYX — NOVA HEIGHTS World & Story Bible

Status: **approved design direction; not all content is implemented in the playable build.**
Game: ROOFTYX — A Realistic Open World Action Adventure
Developer credit: broken_crown_1
Setting: Nova Heights, a fictional coastal city.

## Core promise

ROOFTYX is a realistic open-world action-adventure. The city, its people, vehicles, investigations, missions, combat, economy and choices all matter. Parkour is one important traversal system among several, not the sole focus. Players can spend long sessions driving, exploring, meeting residents, working, investigating, racing or following the story without needing to complete parkour challenges. Missions should support multiple solutions whenever practical: rooftop route, street route, stealth route or direct action.

## Story premise

Kai Reed, a young courier and rooftop runner, receives a fragment of a distress recording from his older brother Noah, who vanished while investigating VANTEX Corporation. VANTEX publicly funds urban safety technology; secretly, its Project SKYLINE network has been mapping residents' movement patterns and using predictive surveillance to pressure vulnerable neighbourhoods into accepting forced redevelopment.

Kai follows Noah's trail through Nova Heights. He is helped by Maya Cross, a self-taught systems engineer, and Elena Vale, an investigative journalist. He is challenged by Jax Morgan, a rival runner whose family has ties to VANTEX. The player discovers that Noah is alive but being held inside a hidden VANTEX research site after refusing to hand over the original SKYLINE evidence.

The central conflict is not simply to defeat a villain. Kai must decide how to expose the surveillance network without putting residents and sources at risk. Player choices determine which allies trust Kai, which districts cooperate, and which evidence survives.

## Main cast

| Character | Role | Motivation and story function |
|---|---|---|
| Kai Reed | Protagonist | A resourceful runner searching for Noah; player-controlled. |
| Noah Reed | Missing brother | Left route recordings and encrypted clues; his trail drives the main story. |
| Maya Cross | Hacker / engineer | Wants to dismantle SKYLINE without harming ordinary users. |
| Jax Morgan | Rival runner | Competitive, proud, and initially distrustful; can become an ally. |
| Elena Vale | Journalist | Needs verifiable evidence and protection for her sources. |
| Victor Hale | VANTEX executive | Wants to preserve Project SKYLINE and his control over the city narrative. |
| Rico Alvarez | Mechanic | Maintains vehicles and helps Kai reach restricted districts. |
| Sgt. Tariq Shaw | Police investigator | Separates genuine public danger from VANTEX manipulation; not every officer is corrupt. |
| Dr. Sofia Blake | Emergency physician | Runs a community clinic and gives rescue / supply missions. |
| Dr. Evelyn Hart | Research scientist | Knows the medical and ethical consequences of SKYLINE experiments. |
| Leon Cross | Harbour coordinator | Knows the dock workers and the hidden freight routes. |
| Axel Stone | Street racer | Organises legal and illegal races; offers driving challenges. |
| Nadia Vance | Neighbourhood organiser | Connects residents and coordinates evacuation / community support. |
| Mina Al-Mansoor | Radio host | Broadcasts verified reports and gives city-wide leads. |
| Dante “Fuse” Cole | Rooftop courier | Knows hidden routes, shortcuts and rooftop time trials. |

## Three-act main campaign

### Act I — The City Has Eyes
1. **First Jump** — Kai tests a delivery route in Old District; teaches movement and safe landings.
2. **A Voice in Static** — Maya extracts a damaged recording that contains Noah's voice.
3. **Old District Witness** — Kai finds a resident who saw a VANTEX vehicle near Noah's last known route.
4. **Rival on the Roof** — Jax challenges Kai to a rooftop time trial; winning earns access to his courier network.
5. **The Quiet Camera** — Reach a rooftop relay and photograph a hidden surveillance camera without triggering an alert.
6. **The Journalist** — Escort Elena through a crowded market while preserving her source's anonymity.

### Act II — Beneath the Skyline
7. **Ghost Signal** — Follow Noah's recorded route using a ghost replay and identify a signal dead zone.
8. **No Trespass** — Enter an abandoned warehouse using a roof hatch, loading entrance or distraction.
9. **Night Shift** — Infiltrate a VANTEX service floor; disable fictional security relays or avoid guards.
10. **The Clinic Run** — Deliver medical supplies across a district under a temporary road closure.
11. **Dockside Echoes** — Help Leon trace a suspicious shipment; choose stealth, evidence gathering or a timed chase.
12. **False Alarm** — Help Sgt. Shaw identify a staged emergency and stop panic spreading through the district.
13. **The Broken Key** — Rico repairs a vehicle and gives Kai access to an industrial service road.
14. **Jax's Choice** — Jax must choose between a VANTEX contract and protecting the runner community.
15. **The Deep Archive** — Maya and Kai enter an underground data room to recover a copy of Noah's evidence.

### Act III — Open the City
16. **The Safe Route** — Coordinate residents and create safe routes around a VANTEX lockdown.
17. **Glass and Gravity** — Reach the upper levels of the VANTEX tower using exterior parkour and interior service passages.
18. **Noah Found** — Rescue Noah from a hidden research site; combat is avoidable with preparation and stealth.
19. **Broadcast Window** — Protect Elena and Mina while evidence is transmitted to independent outlets.
20. **Project SKYLINE** — Disable the system's control core and choose what evidence to release.
21. **A City Decides** — The final choice affects public trust, district support and which allies remain close.
22. **After the Signal** — Epilogue reflecting the player's decisions; unlocks free-roam activities and advanced Noah route challenges.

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
