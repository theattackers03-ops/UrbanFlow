# ROOFTYX — Open World Action Adventure

**Developer:** broken_crown_1  
**World:** Nova Heights  
**Platform target:** Android APK  
**Engine:** Three.js + Vite + Capacitor

ROOFTYX is a realistic open-world action-adventure. Parkour is one movement system among several; it is not the game's overall identity. The intended experience combines city exploration, driving, missions, characters, combat, police response, economy, properties and a living environment.

## Implemented foundations

- Third-person player controller with running, sprinting, jumping, vaulting, climbing, wall-running, ledge-grabbing, sliding and rolling.
- Existing player model pipeline and Android touch controls.
- A central 3D city prototype, minimap/full map, rooftops, roads, buildings and selected detailed building assets.
- Dynamic time of day, sunrise/sunset, clouds, rain, fog and reflective canal/waterfront.
- Dynamic world streaming with paced chunk creation to reduce large synchronous frame spikes.
- Ambient pedestrians, a starter police/wanted-response foundation, and a living-city pass with family groups, guardians, park/school grounds, pets, woodland animals and birds.
- Starter story objectives, a separate Noah clue chain, a cash wallet and local outfit progression.
- Supabase authentication/profile foundation and an early online presence/player-position experiment.

## Story and mission status

The approved story bible defines the eight-chapter Kai Reed / Noah Reed / VANTEX / PROJECT SKYLINE campaign and its main and supporting cast. The lobby identifies Kai Reed as the protagonist, and Samir Haddad is the first named story contact. The playable code currently contains a three-objective Cold Rooftops starter sequence and a separate three-step Noah clue chain. The full eight-chapter campaign, full cast, cinematic scenes, dialogue trees and designed side-mission chains are **not yet fully playable**. See [the campaign and side-mission register](docs/ROOFTYX-CAMPAIGN-AND-SIDE-MISSIONS.md).

## World design and planned districts

Nova Heights is planned as eight connected areas: Downtown, Old Town, Harbor, Industrial Zone, Residential District, Rich District, Forest & Mountains, and Underground. The current build remains a prototype city; complete imported district scenes, realistic connected roads and all eight finished areas have not yet been integrated.

## Android builds and publishing

- The Android project is built with Capacitor.
- The package ID is com.thetrackers.rooftyx.
- Builds are signed using the preserved project key; compatible in-place updates depend on retaining that key.
- The Android workflow builds and verifies the APK, publishes a direct GitHub release asset and requests synchronization to The Trackers portal after the relevant checks succeed.

## Audit status

A repository/CI snapshot is recorded in [ROOFTYX project audit](docs/ROOFTYX-PROJECT-AUDIT.md). The latest inspected main-branch Android workflow completed successfully, including dependency audit, APK signing verification, release upload and portal-sync request. This does not replace physical Android gameplay testing or separate verification of the live Cloudflare/Supabase services.

## Known limitations / next work

1. Import and connect real district scene kits locally; the current outer streaming cells still include procedural blockout buildings.
2. Vendor the family and wildlife GLBs locally; the current first pass loads them from a publisher CDN and uses static meshes with group-level movement.
3. Implement the full Kai/Noah/VANTEX campaign, named character appearances, dialogue, cinematic sequences and authored missions.
4. Expand driving, traffic, police, combat, economy and property systems into complete playable features.
5. Add server-backed mission progress and richer multiplayer only after the single-player world is stable.
6. Test the Android APK on real devices for gameplay, performance, memory, installation and in-place updates.

## Development checks

\`\`\`sh
npm install
npm run build
npm audit --audit-level=high
\`\`\`

The web build validates the Vite bundle; it does not replace real Android gameplay testing.
