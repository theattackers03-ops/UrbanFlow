# ROOFTYX — A Realistic Open World Action Adventure

ROOFTYX is a realistic open-world action-adventure set in Nova Heights, built for Android. Driving, exploration, missions, city life, combat and parkour are core systems; parkour is one way to move through the world, not the entire game.

## Current city-life test build

- Third-person and first-person camera.
- Touch joystick and mobile parkour controls: run, sprint, jump, vault, climb, wall-run, ledge-grab, slide and roll.
- A 3D city blockout with streets, buildings, rooftops, parkland, obstacles and a mini/full map.
- Six ambient pedestrians walking through the city.
- A public-city multiplayer experiment using Supabase Realtime Presence for online status and Broadcast for player movement. It needs testing with two or more devices; matchmaking, teams and private rooms are not yet complete.
- Dynamic day/night cycle, sunrise/sunset, clouds, rain and fog.
- Green gem pickups, a local outfit store, six starter outfits and a daily reward wheel.
- Player profile name and photo; Google, Facebook and Discord OAuth buttons; cloud profile save when the corresponding Supabase providers and profile table are configured.
- Graphics presets from Low to Extreme.
- A frame-rate slider from 30 to 120 FPS, plus an unlimited/no-game-side-cap option. These are targets; the device and screen determine actual FPS.
- Adjustable touch-button positions, button size, opacity and joystick size.
- Local play remains available without signing in.

## Android builds and direct portal publishing

The workflow `.github/workflows/rooftyx-android.yml` builds a test APK after changes to the game repository. It bundles the Three.js game engine and dependencies into the APK, builds with Capacitor, signs with the persistent test/debug key, uploads the APK artifact and publishes a GitHub release.

The FunkShelf repository contains the **Sync ROOFTYX release to The Trackers portal** workflow. It checks for the newest ROOFTYX APK release every five minutes, writes `docs/rooftyx.json`, and the portal deployment workflow publishes the updated download button to Cloudflare Pages. A successful new APK build therefore appears on THE TRACKERS automatically after the sync and site deployment complete.

The current test key is stored as a GitHub Actions artifact named `rooftyx-debug-signing-key`. Keep a private copy. It is a debug/test key, not a Play Store production signing key.

## Next development stages

1. Test the public city with multiple Android devices and verify that online avatars appear and move.
2. Complete matchmaking, teams, invitations and code-based private rooms.
3. Expand the city with more districts, rooftops, parkour routes, checkpoints and challenges.
4. Add missions, progression, achievements and more cosmetics.
5. Add sound effects, music controls and richer visual effects.
6. Optimize rendering, memory and thermal behavior on low-end Android phones.

## Known limitations

This is an evolving prototype, not a finished commercial open-world game. The public multiplayer experiment depends on the Supabase Realtime service being available for the project and still needs real multi-device testing. Team creation and private rooms are not yet server-backed. Frame-rate values are caps/targets, not guaranteed output. High/Extreme graphics can overheat or slow weaker devices.

## Run locally

```sh
npm install
npm run build
```

Vite writes the bundled assets to `www/`.
