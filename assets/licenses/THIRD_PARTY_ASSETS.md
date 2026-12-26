# Third-party 3D asset provenance

## NPC crowd models
- Creator: Kayque Rotondo (kkyqr)
- Source repository: https://github.com/kayquer/low-poly-characters-rigged-animated
- Original itch.io pack: https://kkyqr.itch.io/low-poly-characters-rigged-animated
- License: CC0 1.0 Universal.
- Bundled crowd models: twelve GLB variants under assets/npc/.
- Shared rig and animation clips are described in the creator's catalog.json.

## Police and traffic vehicles
- Original creator: Quaternius.
- Source collection: https://github.com/Papyszoo/CC0-Public-Domain-Models/tree/main/packs/quaternius-cars
- License: CC0 / Public Domain as indicated by the model collection and listing.
- Bundled models: assets/vehicles/quaternius_police_car.glb and quaternius_sedan.glb.

Keep this provenance notice with the redistributed assets.

## ROOFTYX living-city children and wildlife assets

The following externally hosted GLB models are loaded by `living-city.js` from their publishers' CDN. All Mint models below are CC0 1.0 Universal (commercial use, modification and redistribution permitted, no attribution required). Keep this record with the project.

| In-game role | Asset | Source / license |
|---|---|---|
| Child NPC — boy | Realistic Kid | https://mint.gg/free-3d-models/realistic-kid — CC0 1.0 |
| Child NPC — girl | Realistic Little Girl | https://mint.gg/free-3d-models/realistic-little-girl — CC0 1.0 |
| Residential pet | Realistic Kitten | https://mint.gg/free-3d-models/realistic-kitten — CC0 1.0 |
| Residential dog | Cane Corso Dog | https://mint.gg/free-3d-models/cane-corso-dog — CC0 1.0 |
| Woodland wildlife | White-Tailed Deer Buck | https://mint.gg/free-3d-models/white-tailed-deer-buck — CC0 1.0 |
| Woodland wildlife | Domestic Rabbit | https://mint.gg/free-3d-models/domestic-rabbit — CC0 1.0 |

The child meshes are static posed GLBs; the first implementation uses gentle group-level idle/turn motion and keeps each child in a family group with an adult guardian. They are not yet full skeletal child locomotion. Animal meshes are also static source meshes; initial behavior is driven by ambient root movement, pausing, hopping for rabbits and fleeing for wild animals. Replace with rigged animation variants in a later pass.

The child and animal GLBs are fetched from the publisher CDN at runtime rather than bundled in this repository. They therefore require network access on first load; a future packaging pass should vendor validated GLBs locally for reliable offline play.
