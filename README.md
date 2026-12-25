# ROOFTYX: City Parkour

ROOFTYX is a mobile-first 3D city parkour game. The first Android test release packages the game locally inside an Android app, rather than relying on a browser tab.

## First playable build

The first test build includes:

- Third-person and first-person camera modes.
- Touch joystick, jump, sprint, vault, climb, slide and roll controls.
- A small city blockout with marked parkour obstacles.
- Green gem pickups and a local cosmetic store.
- Player profile, photo selection and daily reward wheel.
- Day/night cycle and changing weather.
- Adjustable graphics quality, frame-rate cap, and touch-control layout.
- Local play without signing in. Google, Facebook and Discord sign-in require the matching Supabase providers to be configured.
- Existing local UrbanFlow prototype progress is migrated to the ROOFTYX storage keys when the new build starts.

## Android build

The GitHub Actions workflow `.github/workflows/rooftyx-android.yml`:

1. Bundles Three.js and Supabase into the app, so the game engine itself does not need a CDN connection at startup.
2. Generates the Android wrapper using Capacitor.
3. Builds a test APK.
4. Reuses the same Android debug signing key from the signing-key workflow artifact for later builds.

Open the repository's **Actions** tab, choose **Build ROOFTYX Android APK**, and download the artifact named **ROOFTYX-Android-v1** after a successful run.

Keep a private copy of the **rooftyx-debug-signing-key** artifact. It is a test/debug key, not a production Play Store key. The workflow keeps it as an artifact for 90 days so future test builds can reuse the same signing identity.

## Run in a browser

Install dependencies and run:

```sh
npm install
npm run build
```

The built web assets are written to `www/`. For a local browser development server, use `npx vite --host 0.0.0.0`.

## Prototype limits

This is the first playable test build, not a finished open-world game. Public multiplayer, live matchmaking, teams, private rooms and synchronized online events are interface previews only; they need a multiplayer backend. Player progress is stored locally unless the player signs in and cloud profile tables/policies are configured in Supabase. The first release focuses on movement, touch controls, stability and Android device testing before expanding the city or adding multiplayer.
