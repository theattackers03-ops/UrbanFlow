# ROOFTYX development plan

## Confirmed project identity
- Game title: **ROOFTYX**
- Full display title: **ROOFTYX: A Realistic Open World Action Adventure**
- Publisher / ecosystem: **THE TRACKERS**
- Target: Android APK first, with phone-friendly touch controls.
- Original project description: **A living city. A dangerous story. A world without boundaries.**.

## Features already in the prototype
- 3D city exploration with streets, buildings, parkland, obstacles and map.
- First-person and third-person cameras.
- Touch joystick, configurable touch buttons and desktop keyboard fallback.
- Run, sprint, jump, vault, climb, wall-run, ledge-grab, slide and roll.
- Dynamic day/night, sunrise/sunset, clouds, rain and fog.
- Gem pickups, outfit shop, six starter outfits and daily reward wheel.
- Player profile, profile photo, local progress, optional cloud profile save.
- Google, Facebook and Discord sign-in entry points.
- Low, Medium, High, Ultra and Extreme graphics presets.
- Frame-rate control from 30 to 120 FPS, plus Unlimited.
- Six ambient pedestrians in the city.
- Experimental public-city multiplayer using Supabase Realtime Presence and Broadcast to show online players and their movement.

## Multiplayer work still required
- Test the public-city channel with at least two real devices.
- Add stable player-name labels, reconnect handling and player interaction.
- Server-backed teams/crews, invitations and team member lists.
- Private rooms with shareable room codes.
- Matchmaking, room capacity, region selection and moderation/reporting.
- Server-side validation for rewards, currency, cosmetics and progression.

## World and gameplay expansion
- Larger districts and rooftop routes.
- More obstacle types, checkpoints and time trials.
- Missions, daily/weekly challenges, achievements and progression.
- More character customization, outfits and cosmetic rewards.
- Better environmental art, lighting, shadows, effects and optimized LOD.
- Footsteps, jumps, landings, wind, city ambience, weather and music settings.

## Performance and Android
- Keep a Low preset that works on entry-level Android devices.
- Add scalable render resolution, effects and crowd density.
- Offer 30–120 FPS targets and an Unlimited option while explaining that actual FPS depends on the phone's display and GPU.
- Monitor heat, battery, memory and crash behavior on real devices.
- Keep the same Android application ID and signing key for update-over-install testing.

## Automatic release delivery
- The game repository builds an APK and publishes a GitHub release after successful builds.
- The FunkShelf repository polls for the latest ROOFTYX APK release every five minutes.
- It updates `docs/rooftyx.json`; the THE TRACKERS Cloudflare Pages deployment then updates the direct APK link.
- Do not announce a new APK as ready until the Android build, release upload, catalog sync and portal deployment have all succeeded.

## Important scope distinction
The confirmed concept is a realistic open-world action-adventure. Parkour is one of several core gameplay systems; online multiplayer remains a later development stage. Specific features in the expansion lists above are the development plan, not claims that every system is already complete. The public multiplayer channel is experimental until tested with multiple real devices.
