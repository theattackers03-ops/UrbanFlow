# UrbanFlow

A mobile-first 3D open-city parkour game prototype, built in small testable steps.

## Prototype 02

The current playable browser prototype is in `index.html`.

- Lightweight Three.js 3D city blockout designed for mobile browsers.
- Touch joystick and keyboard movement.
- Sprinting, jumping and simple landing physics.
- First-person and third-person camera toggle.
- Contextual VAULT / CLIMB interaction near marked obstacles.
- Low-poly geometry and capped rendering pixel ratio for modest phones.

## Controls

| Action | Touch | Keyboard |
|---|---|---|
| Move | Left virtual joystick | WASD / arrow keys |
| Sprint | — | Shift |
| Jump | JUMP | Space |
| Vault / climb | VAULT near an obstacle | E |
| Change camera | CAM | C |

## Run

Open `index.html` in a modern browser or serve this repository using a static host. An internet connection is required to load Three.js from jsDelivr.

## Development roadmap

1. Improve parkour physics: obstacle detection, vault arcs, ledge grabs, wall runs and landing rolls.
2. Add a compact optimized city route and checkpoints.
3. Add character customization and animation states.
4. Test performance and controls on Android devices.
5. Investigate Android packaging after the core prototype is stable.
6. Add online multiplayer only after the movement foundation works.

This is an early prototype, not a finished game. The current VAULT / CLIMB interaction is a simple prototype assist, not yet a full animation-driven parkour system.