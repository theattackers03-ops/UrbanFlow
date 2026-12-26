# ROOFTYX — Open World Action Adventure

**Developer:** `broken_crown_1`  
**World:** Nova Heights  
**Platform target:** Android APK  
**Engine:** Three.js + Vite + Capacitor

ROOFTYX is a realistic open-world action-adventure. Parkour is one movement system among several; it is not the game's overall identity. The intended experience combines city exploration, driving, missions, characters, combat, police response, economy, properties and a living environment.

## Implemented foundations

- Third-person player controller with running, sprinting, jumping, vaulting, climbing, wall-running, ledge-grabbing, sliding and rolling.
- Existing realistic player model and Android touch controls.
- A central 3D city prototype, minimap/full map, rooftops, roads, buildings and selected detailed building assets.
- Dynamic time of day, sunrise/sunset, clouds, rain, fog and an expanded reflective canal/waterfront.
- Dynamic world streaming: nearby outer-city cells are loaded, distant cells are unloaded, and new chunks are paced across frames to reduce large synchronous frame spikes.
- Ambient pedestrians, a starter police/wanted-response foundation, and a living-city pass with family groups, guardians, park/school grounds, pets, woodland animals and birds.
- Starter story objectives, a separate Noah clue chain, a cash wallet and local outfit progression.
- Supabase authentication/profile foundation and an early online presence/player-position experiment.

## Story and mission status

The project has a written story bible with the eight-chapter Kai Reed / Noah Reed / VANTEX storyline and a larger cast. The playable build currently contains only a small prologue prototype and Samir Haddad as its first named story contact. It does **not** yet contain the full eight-chapter campaign, all planned characters, cinematic scenes, dialogue trees or the complete mission set. Kai Reed is identified as the story protagonist, but his final unique character appearance is still pending. The current in-game mission logic is an early prototype and must not be confused with the full written campaign.

## World design and planned districts

Nova Heights is planned as eight connected areas: Downtown, Old Town, Harbor, Industrial Zone, Residential District, Rich District, Forest & Mountains, and Underground. The current build is still a prototype city; complete imported district scenes, realistic connected roads and all eight finished areas have not yet been integrated.

## Android builds and publishing

- The Android project is built with Capacitor.
- The package ID is `com.thetrackers.rooftyx`.
- Builds are signed using the preserved project key; compatible in-place updates depend on retaining that key.
- The FunkShelf repository synchronizes published ROOFTYX APK releases to The Trackers Cloudflare Pages portal after the APK and metadata checks succeed.

## Known limitations / next work

1. Import and connect real district scene kits locally; the current outer streaming cells still include procedural blockout buildings.
2. Vendor the family and wildlife GLBs locally; the current first pass loads them from a publisher CDN and uses static meshes with group-level movement.
3. Build the full Kai/Noah/VANTEX campaign, named character appearances, dialogue, cinematic sequences and authored missions.
4. Expand driving, traffic, police, combat, economy and property systems into complete playable features.
5. Add server-backed mission progress and richer multiplayer only after the single-player world is stable.
6. Test the Android APK on real devices for gameplay, performance, memory, installation and in-place updates.

## Development checks

```sh
npm install
npm run build
```

The web build validates the Vite bundle; it does not replace real Android gameplay testing.
