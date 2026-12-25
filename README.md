# UrbanFlow

A mobile-first 3D open-city parkour prototype, developed in incremental playable milestones.

## Prototype 03 — green gems, cosmetics and parkour

The current browser prototype is in `index.html`.

### Core movement
- Touch joystick and keyboard movement.
- Sprinting, jumping and simple gravity / landing physics.
- First-person and third-person camera switching.
- Contextual vault and climb actions near marked obstacles.
- Slide and roll actions.
- Experimental wall-run assist near a marked wall while sprinting.
- Landing impact particles and movement feedback.

### Green gem economy
- Green gems (💎) are the in-game currency.
- Collect glowing green crystals in the city to earn 10 gems each.
- A new player starts with 250 gems for testing.
- The Urban Store lets players unlock and equip cosmetic outfits.
- Gem balance, owned cosmetics and equipped outfit are saved locally in the browser.

### Current cosmetic collection
- Street Runner (free)
- Crimson Rush (120 gems)
- Arctic Flow (180 gems)
- Neon Pulse (260 gems)
- Golden Ghost (350 gems)
- Night Shadow (420 gems)

### Controls

| Action | Touch | Keyboard |
|---|---|---|
| Move | Left virtual joystick | WASD / arrows |
| Sprint | — | Shift |
| Jump | JUMP | Space |
| Vault / climb | PARKOUR | E |
| Slide | SLIDE | Q |
| Roll | ROLL | R |
| Camera | CAM | C |
| Store | SHOP | M |

## Run

Open `index.html` in a modern browser or serve this repository using a static host. An internet connection is required to load Three.js from jsDelivr.

## Important prototype limits

This is an early playable blockout, not a finished realistic game. Some parkour actions are prototype assists rather than fully motion-captured animation systems. The gem wallet and purchases are stored locally on one browser/device; they are not yet connected to an online account or server, so balances do not synchronize between devices and can be cleared with browser data.

## Roadmap

1. Replace parkour assists with animation-driven vaulting, ledge grabbing, wall-running, sliding and rolls.
2. Improve collision detection, momentum, camera response, sound and impact effects.
3. Add more outfits, hair, accessories and character customization.
4. Build a larger optimized city test district and performance-test on Android.
5. Add secure account-based gem saving and multiplayer only after the movement foundation is stable.
## Player profile and daily events (local prototype)

- A player profile has a locally generated UrbanFlow ID and editable display name.
- Players can choose a square-cropped profile photo from their device gallery; it is resized and stored locally in the browser.
- The Events panel includes one daily lucky-wheel spin with green-gem rewards or cosmetic outfit unlocks. Duplicate outfit rewards convert to 60 green gems.
- The daily spin status, profile and rewards are stored in local browser storage. They are not synced across devices and are not protected against clock changes or local-storage editing. A live server/account system is required before treating IDs, rewards, friends or events as online/shared features.
