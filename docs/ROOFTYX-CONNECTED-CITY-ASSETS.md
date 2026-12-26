# ROOFTYX Connected City Asset Plan

Status: researched asset candidates and proposed layout. The source models listed below are NOT bundled in this commit and are NOT yet active in gameplay. Each binary must be downloaded, validated, licensed, and placed under assets/world before it is enabled.

## Design target

Build Nova Heights as one continuous drivable/walkable city assembled from complete scene kits plus individual buildings and modular connectors. Keep the existing player character, existing central-city assets, and current world-streaming behavior. Do not replace realistic assets with voxel/Roblox-style geometry.

## Candidate complete scenes

| District role | Scene | Published footprint / contents | License | Source |
|---|---|---|---|---|
| Residential west | American Suburb Street | 180 x 194 m; 20 detached houses, roads, gardens, parked cars, trees | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/american-suburb-street |
| Commercial core | Small-Town Main Street | 120.01 x 84 m; two-lane road, 20 shopfronts, bank, diner, park, parking | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/small-town-main-street |
| Apartment quarter | Apartment Courtyard | Four mid-rise apartment blocks around shared courtyard, playground, paths and parking | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/apartment-courtyard |
| Civic square | Town Square and Market | Market square, old houses, town hall, stalls, cafes and streets | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/town-square-market |
| Coast / promenade | Beach Boardwalk | Boardwalk, beach, pier, huts, lifeguard towers, volleyball court and coastal road | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/beach-boardwalk |
| Retail outskirts | Strip Mall | Shops, large car park, fast-food drive-through and fuel stop | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/strip-mall |
| Service / industrial edge | Construction Site | Tower crane, unfinished building, excavation, materials yard and site cabins | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/construction-site |
| Pedestrian shopping lane | Pedestrian High Street | Shop terraces, pedestrian street, arcade, cafes and rear service lane | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/pedestrian-high-street |
| Back-lot connector | Backyards and Alley | Rear house rows, fenced gardens, garages, sheds and service alley | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/backyards-and-alley |
| Neighborhood green | Neighbourhood Park | Paths, pond, playground, basketball court, picnic lawn and cafe kiosk | CC BY 4.0 | https://vinish.dev/free-3d-models/town-and-suburb-scenes/neighbourhood-park |

## Additional individual architecture / environment sources

- Mint city collection: 48 CC0 GLB city models, including realistic buildings, apartment blocks, skyscrapers, police station, hospital, hotel, mall and street pieces. https://mint.gg/free-3d-city-models
- Mint urban street collection: 167 CC0 GLB models for buildings and street details. https://mint.gg/free-3d-models/collection/urban-street-and-city-assets
- Mint realistic street scenes: 14 CC0 GLB scenes including European square, Middle Eastern bazaar, Arabian old town, London street, Paris street, Istanbul street and night market. https://mint.gg/free-3d-models/collection/street-scenes/realistic
- Mint environment collection: 63 CC0 GLB environments, including forest clearings, river valleys, rocky terrain, cliffs, trees and landscape pieces. https://mint.gg/free-3d-environment-models
- Grab3D Neighborhood Diorama: CC0 GLB neighborhood with five houses, fenced gardens, trees and paths. https://grab3d.com/models/buildings/neighborhood-diorama/
- Eclair/Kenney Suburban City pack: 40 GLB suburban buildings and houses, CC0. Use only for distant/background or stylized areas where the style matches. https://eclair-assets.itch.io/suburban-city-glb-pack-40-free-cc0-3d-models
- Eclair/Kenney Commercial City pack: 41 GLB commercial buildings and street props, CC0. Use only where the style matches. https://eclair-assets.itch.io/commercial-city-glb-pack-41-free-cc0-3d-models

## Proposed connected layout

The coordinates below are a planning grid, not final transforms. Final placement must be derived from each downloaded GLB's measured bounds and road exits.

- Central Downtown remains the anchor.
- West: residential suburb; connect its avenue to the west arterial road.
- North-west: apartment courtyard and neighborhood park; connect via two-lane collector roads.
- North: civic square / market, transitioning into older mixed-use streets.
- East: commercial main street and pedestrian high street; pedestrian-only interior with vehicle access around its perimeter.
- South-east: strip mall, fuel station and service roads.
- South: construction / industrial transition, then future harbor.
- South-west: beach boardwalk and coast, with a continuous coastal road.
- Alleys, parking lots, bridges, tunnels and landscaped buffers fill seams between scene footprints.

## Integration rules

1. Download and store local copies in `assets/world/<district>/`; do not depend on third-party hotlinks at runtime.
2. Preserve source files and a per-asset license/credit record. CC BY 4.0 assets require visible credit; CC0 assets do not.
3. Inspect every GLB for actual bounds, origin, scale, material count, texture dimensions, triangle count, ground plane and road exits before placement.
4. Remove or trim duplicate ground planes and overlapping road segments at scene seams. Align road centerlines, curb heights, lane widths and terrain elevations. Add short connector road pieces only where needed.
5. Use whole-scene GLBs for distinctive districts, then separate house/building GLBs to fill gaps and create varied blocks. Do not repeat one house in obvious patterns.
6. Register scene bounds and collision proxies with the world streamer. A district must load/unload as a unit with a safety margin; prefetch farther ahead while driving fast.
7. Avoid synchronous heavy scene construction in the movement loop. Queue district loads, show a distant silhouette while loading, and dispose only resources owned by the unloaded district.
8. Keep detailed scenes near the player and use authored LODs or distant silhouettes farther away. This is not permission to reduce the quality of the existing player character.
9. Validate the first connected pair in-game before adding the rest. Then connect districts incrementally, checking road continuity, collision, spawn position, streaming, memory and mobile frame pacing.

## Suggested order

1. American Suburb Street + Small-Town Main Street (first real connected drive loop).
2. Apartment Courtyard + Neighbourhood Park.
3. Pedestrian High Street + Town Square and Market.
4. Strip Mall + Construction Site.
5. Beach Boardwalk and future harbor/coastal extension.
6. Add Mint CC0 buildings, homes, shops, trees and road props to fill visual gaps and diversify blocks.

## Current implementation facts

The existing `world-streaming.js` creates nearby 66 m cells and unloads distant generated cells. Its outer cells currently use procedural block buildings, not these complete scenes. The current `index.html` also loads a small set of separate external building GLBs, but it does not yet assemble the complete scenes above into connected districts. This document records the researched expansion plan; it does not claim that the maps have been imported or tested.
