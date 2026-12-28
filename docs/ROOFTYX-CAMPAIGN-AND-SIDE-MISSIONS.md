# ROOFTYX — Campaign, Characters & Side-Mission Register

Status: approved narrative content and implementation reference. This document does not claim that the full campaign is playable yet.

## Identity
- Game: ROOFTYX — A Realistic Open World Action Adventure
- World: Nova Heights
- Developer credit: broken_crown_1
- Main protagonist: Kai Reed
- Main mystery: the disappearance of Kai's older brother, Noah Reed, and the PROJECT SKYLINE operation run by VANTEX Corporation.

## Protagonist: Kai Reed
Kai is a young courier and rooftop runner who knows Nova Heights through its rooftops, alleys and delivery routes. His search for Noah turns a personal mystery into an investigation of VANTEX's surveillance and forced-redevelopment scheme. Kai should be presented as a grounded, expressive human character, not a generic placeholder. His clothing, face, proportions and animations must remain consistent across gameplay, dialogue scenes and promotional material. The existing customizable player system must not silently erase story identity: story scenes identify Kai, while player cosmetics remain a separate layer.

## Eight-chapter campaign
1. **Cold Rooftops** — Introduce Kai, establish his relationship with Noah, investigate the last signal and meet the first trusted contact in Old Town.
2. **Harbor Shadows** — Follow evidence to the docks, meet Rico and harbor contacts, investigate suspicious shipments and choose which local groups to trust.
3. **Engines of Chaos** — Use garages, mechanics and racing networks to trace a VANTEX vehicle and unlock driving-based routes.
4. **Behind the Glass** — Work with Maya, Elena and Iris to investigate VANTEX, obtain verifiable evidence and uncover PROJECT SKYLINE's purpose.
5. **Broken Badge** — Navigate police corruption, conflicting reports and Ethan Ward's investigation; distinguish public safety from deliberate intimidation.
6. **Beyond the City** — Follow the trail into the forest and mountains and discover that Noah is alive.
7. **City Under Siege** — VANTEX escalates its operation; build alliances across districts, protect residents and make decisions that affect district trust.
8. **The Last Dawn** — Confront Victor Hale's operation, expose or contain PROJECT SKYLINE, and resolve the story through choices that shape Nova Heights.

Chapter names and central beats are fixed narrative direction. Mission scripts, cutscenes, dialogue trees, branching conditions and final endings still require implementation and testing.

## Character register
### Core story cast
- **Kai Reed** — protagonist; searches for Noah and investigates PROJECT SKYLINE.
- **Noah Reed** — missing older brother; his recording and evidence drive the mystery.
- **Maya Cross** — close ally, fighter and trainer.
- **Jax Morgan** — driver and racer; opens access to the city's vehicle networks.
- **Elena Vale** — investigative journalist; verifies evidence and protects sources.
- **Iris Chen** — technology and hacking specialist.
- **Rico Alvarez** — harbor contact and alliance builder.
- **Samir Haddad** — workshop owner and safehouse contact; currently the first named story contact represented in the playable prototype.
- **Lena Brooks** — paramedic and rescue specialist.
- **Ethan Ward** — police investigator.
- **Victor Hale** — VANTEX executive and main antagonist.
- **Dante Voss** — VANTEX security leader.
- **Marcus Cole** — corrupt police officer.
- **Tariq Shaw** — approved character name; final role and chapter placement must be confirmed before scripting.
- **Nadia Wells** — approved character name; final role and chapter placement must be confirmed before scripting.
- **Adrian Cross** — approved character name; final role and relationship details must be confirmed before scripting.

### Additional Nova Heights characters
- **Tarek Mansour** — neutral port mechanic; his help depends on how Kai treats the harbor community.
- **Sora Takahashi** — route designer and potential ally; knows unusual paths through the city.
- **Deputy Carla Vance** — tactical police officer with her own view of public safety; can oppose Kai without being a simple villain.
- **Rami Darwish** — bakery and community-council owner; connects residents and neighborhood requests.
- **Noor Al-Khatib** — environmental researcher; investigates effects around the city and supplies independent evidence.

Characters must enter naturally in the districts and chapters where their work belongs. Do not crowd the opening with the whole cast or turn every character into a quest giver.

## Side-mission chains
These are the current authored design chains in the world bible. Their count is 25 planned missions; they are not all playable in the current build.

| Chain | Planned missions | Design focus |
|---|---:|---|
| Rico's Garage | 5 | Recover parts, test a repair, deliver a vehicle, investigate a staged theft, unlock a garage upgrade. |
| Elena's Evidence | 4 | Verify a witness, photograph a public record, protect a source, publish a documented report. |
| Sofia's Clinic | 4 | Supply run, rooftop evacuation, recover missing medicine, restore clinic power. |
| Jax's Circuit | 5 | Rooftop race, relay race, no-fall challenge, city checkpoint run, rival rematch. |
| Tariq's Cases | 4 | Locate a missing witness, verify reports, recover an evidence drive, prevent an ambush. |
| Mina's City Radio | 3 | Repair a relay, gather resident reports, broadcast a verified warning. |

Sofia and Mina are currently mission-chain names in the design notes but do not yet have complete entries in the main cast register. Their identities and links to existing characters must be reconciled before implementation; do not silently rename them or invent relationships.

Repeatable activities are separate from the authored 25-mission chains: neighborhood requests, deliveries, rescue events, timed routes and daily/weekly challenges.

## Mission implementation contract
Every playable mission must define:
- Stable mission ID and chapter/chain ID.
- Giver, location/district and unlock prerequisites.
- Start interaction and objective steps.
- At least one optional approach where practical (street, rooftop, driving, stealth or direct).
- Progress events tied to real gameplay actions, not UI button presses alone.
- Failure, retry and checkpoint rules.
- Reward and unlocks, validated by trusted server logic before online currency or competitive progression is introduced.
- Saved active/completed state, with migration-safe storage keys.
- English and Arabic text authored separately and checked for correct LTR/RTL display.
- Accessibility and civilian-safety rules; children are never targets and move away from danger.

## Current playable implementation snapshot
- The lobby identifies Kai Reed as the story protagonist.
- Samir Haddad is the first named story contact.
- The current game entry contains a three-objective Cold Rooftops starter sequence and a separate three-step Noah clue chain.
- Both sequences currently use local browser storage for progress and rewards.
- The full eight-chapter campaign, full named-character cast, side-mission chains, cinematic scenes and dialogue trees are not implemented in gameplay yet.
- This register is the approved content reference for the next small playable implementation steps; do not mark a chapter complete merely because its design is documented.
