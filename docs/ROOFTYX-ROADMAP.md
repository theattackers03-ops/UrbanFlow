# ROOFTYX development roadmap

## Official identity
- **Game:** ROOFTYX
- **Genre:** Realistic Open World Action Adventure
- **Developer:** `broken_crown_1`
- **World:** Nova Heights
- **Android package:** `com.thetrackers.rooftyx`
- Parkour is one movement system, not the overall genre or identity.

## Foundations currently present
- Three.js / Vite / Capacitor Android project.
- Third-person player controller and touch controls, with run, sprint, jump, vault, climb, wall-run, ledge-grab, slide and roll.
- Central city prototype, map UI, selected detailed building assets and dynamic world streaming.
- Frame-paced streamed-cell creation to reduce large synchronous world-generation spikes.
- Day/night cycle, weather, clouds, rain, fog and reflective canal/waterfront.
- Ambient pedestrians and an experimental police/wanted-response foundation.
- First living-city pass: family groups with adult guardians, park and school grounds, pets, woodland animals and birds. Child/animal GLBs are currently CDN-loaded and static, with group-level movement.
- Early local mission prototypes, Noah clue chain, cash wallet and outfit progression.
- Supabase authentication/profile foundation and experimental Realtime presence/position updates.

## Story and characters
- The approved story foundation is the eight-chapter Kai Reed / Noah Reed / VANTEX / PROJECT SKYLINE campaign.
- The world bible records the main cast and chapter direction.
- Only starter mission prototypes and the Noah clue chain are currently playable; the full eight-chapter campaign, named-character scenes, complete dialogue, cinematic sequences and all side-mission chains are not implemented yet.
- Mission progress is currently local-first; durable server-backed campaign saves and trusted reward validation remain future work.

## World and city
Nova Heights is planned as eight connected districts: Downtown, Old Town, Harbor, Industrial Zone, Residential District, Rich District, Forest & Mountains, and Underground.

Next world steps:
1. Acquire and validate the first complete residential and commercial GLB scenes.
2. Store approved scene assets locally with license records.
3. Align their scale, ground height, road exits, collisions and bounds.
4. Connect the scenes to the current world streamer with queued loading and unloading.
5. Validate a continuous walking and driving route before expanding to the remaining districts.
6. Replace outer procedural blockout buildings with realistic authored buildings without downgrading the player model or existing art.

## Gameplay systems to complete
1. Driving, vehicle handling, traffic and garages.
2. Named story characters and the eight-chapter mission campaign.
3. Combat and stealth, with safe civilian and child behavior.
4. Police response and wanted escalation.
5. Economy, stores, properties and district influence.
6. Side activities, secrets, deliveries, races and challenges.
7. Multiplayer only after the single-player world is stable.

## Android delivery
- Keep application ID `com.thetrackers.rooftyx` and the preserved signing key.
- Do not announce an APK until build, package/signature verification, release upload, portal sync and Cloudflare deployment all succeed.
- A web/Vite build is not a substitute for Android installation and gameplay testing.

## Development gates
- Keep the web production build green.
- Audit production dependencies.
- Preserve Supabase Row Level Security and never trust client-submitted currency, mission rewards or competitive results.
- Test real Android performance, memory, thermal behavior, installation and update-over-install.
- Mark a feature complete only after it is playable and tested.
