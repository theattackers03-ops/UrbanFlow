# ROOFTYX 3D Asset Shortlist

Purpose: lightweight, free-to-use assets for the Android prototype. This is a sourcing shortlist, not a record of assets already imported. Before shipping any downloaded file, preserve its license file and verify the exact downloaded variant.

## NPCs

### Recommended first crowd pack — 55 Low Poly Characters (CC0)
- Creator: Kayque Rotondo (kkyqr).
- Source: https://kkyqr.itch.io/low-poly-characters-rigged-animated
- License: CC0 1.0; commercial use allowed; attribution not required.
- Format: individual GLB files.
- Reported size: 231–378 KB per character.
- Reported mesh: 1,058–1,806 triangles.
- Shared 19-bone humanoid skeleton and 10 looping clips (idle, walk, run, push, celebrate, wave, jump, sit, cheer, point).
- Best use: crowd variants and selected named supporting NPCs after testing animation import and material reuse.

### Alternative — Quaternius Universal Base Characters
- Source: https://quaternius.com/packs/universalbasecharacters
- License shown by creator: CC0.
- Formats include glTF, FBX, OBJ and Blend.
- Six base models and interchangeable hairstyles; average about 13k triangles.
- Best use: higher-visibility named characters, not every background pedestrian. The pack page says only a portion is completely free; select only the free files and verify the download terms.

### Alternative — Quaternius Animated Men / Women
- Men: https://quaternius.com/packs/animatedmen.html
- Women: https://quaternius.com/packs/animatedwomen.html
- Creator pages show CC0 and allow personal/commercial use.
- The official pages list FBX, OBJ and Blend; Poly Pizza offers GLTF/GLB downloads for the Quaternius packs:
  - https://poly.pizza/bundle/Animated-Men-Pack-DAC9SDgMQT
  - https://poly.pizza/bundle/Animated-Women-Pack-HHSKxnk1mY
- Verify the exact GLB file and its included license before import.

## Police and traffic vehicles

### Quaternius Cars Bundle
- Source: https://poly.pizza/bundle/Cars-Bundle-FE5IWe6OMk
- License: Public Domain / CC0 shown on the bundle page.
- Formats: FBX and GLB.
- Includes eight vehicle models, including police car, taxi, SUV, sports cars and standard cars.
- Best use: first replacement for the procedural police car and a small traffic set.

### Quaternius Police Car (single model)
- Source: https://poly.pizza/m/BwwnUrWGmV
- License: Public Domain / CC0 shown on the model page.
- Format: OBJ / GLTF.
- Best use: quick single-vehicle test; inspect materials and scale before replacing the current procedural patrol vehicle.

### Kenney Car Kit
- Official source: https://kenney.nl/assets/car-kit
- License: CC0 1.0.
- Includes low-poly vehicle models and modular vehicle parts; the kit is listed with GLB/glTF, FBX and OBJ variants in catalogues.
- A direct GLB reference for a Kenney police vehicle is available at:
  https://raw.githubusercontent.com/Papyszoo/CC0-Public-Domain-Models/6eff5b79357bff6bf9b578f7a50b29d8cb42ed74/packs/kenney-car-kit/models/police/police.glb
- The mirror reports 207,660 bytes; prefer the official Kenney package where possible and keep its original license text.

## Import checklist

1. Download only the selected model files, not every pack by default.
2. Keep the original ZIP, license and source URL in `assets/licenses/`.
3. Inspect each GLB for mesh count, texture dimensions, triangle count, animation clips, scale and orientation.
4. Reuse shared materials and animation clips for crowds; do not create a unique expensive material per pedestrian.
5. Start with two crowd models, one named character, one police vehicle and two traffic vehicles.
6. Run `npm run build`, then test the Android APK and monitor frame time / memory before adding more.
7. Never replace every current pedestrian at once. Keep the procedural meshes as a fallback until the imported models pass runtime tests.

## Not yet imported

No asset from this shortlist is claimed to be downloaded or integrated by this document. Integration is a separate implementation step after the selected files are available and inspected.
