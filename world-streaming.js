// ROOFTYX dynamic district streaming.
// Builds only the nearby outer-city cells, preloads cells in the direction of travel,
// and removes distant cells (including their GPU geometry and collision records).
export function createWorldStreamer({
  THREE, scene, player, solidBuildings,
  cellSize = 66, loadRadius = 2.15, unloadRadius = 3.6, coreBounds = 280, excludeObjects = []
}) {
  const origin = -264;
  const active = new Map();
  const pendingLoads = new Map();
  let desiredKeys = new Set();
  let lastPlayerCell = '';
  const coreCells = new Map();
  const coreGeometryRefs = new Map();
  const materials = {
    ground: new THREE.MeshStandardMaterial({ color: 0x59665d, roughness: 1 }),
    road: new THREE.MeshStandardMaterial({ color: 0x303a3e, roughness: 1 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0x9a9b91, roughness: 1 }),
    buildings: [
      new THREE.MeshStandardMaterial({ color: 0x78878a, roughness: .92 }),
      new THREE.MeshStandardMaterial({ color: 0x667982, roughness: .9 }),
      new THREE.MeshStandardMaterial({ color: 0x927e70, roughness: .94 }),
      new THREE.MeshStandardMaterial({ color: 0x586b73, roughness: .88 })
    ],
    roof: new THREE.MeshStandardMaterial({ color: 0x35454b, roughness: .95 }),
    windows: new THREE.MeshStandardMaterial({ color: 0x9bd7e2, emissive: 0x183d4a, roughness: .25, metalness: .12 }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x63452e, roughness: 1 }),
    leaves: new THREE.MeshStandardMaterial({ color: 0x477d50, roughness: 1 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0x263238, roughness: .9 }),
    bulb: new THREE.MeshStandardMaterial({ color: 0xffd995, emissive: 0x9b6a2a, emissiveIntensity: .35 })
  };

  function seededRandom(ix, iz) {
    let state = (Math.imul(ix + 4099, 374761393) ^ Math.imul(iz + 8191, 668265263)) >>> 0;
    return () => {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      return (state >>> 0) / 4294967296;
    };
  }

  function addBox(group, width, height, depth, x, y, z, material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    mesh.frustumCulled = true;
    group.add(mesh);
    return mesh;
  }

  function isInsideOriginalCity(minX, minZ) {
    return minX >= -coreBounds && minX + cellSize <= coreBounds &&
      minZ >= -coreBounds && minZ + cellSize <= coreBounds;
  }

  function buildCell(ix, iz) {
    const minX = origin + ix * cellSize;
    const minZ = origin + iz * cellSize;
    if (isInsideOriginalCity(minX, minZ)) return null;

    const key = ix + ':' + iz;
    const random = seededRandom(ix, iz);
    const centerX = minX + cellSize / 2;
    const centerZ = minZ + cellSize / 2;
    const group = new THREE.Group();
    group.name = 'ROOFTYX streamed district ' + key;
    const colliders = [];

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(cellSize, cellSize), materials.ground);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(centerX, -.13, centerZ);
    group.add(ground);

    // The west and south streets continue the existing 66-unit city grid.
    addBox(group, 7, .07, cellSize, minX + 3.5, .015, centerZ, materials.road);
    addBox(group, cellSize, .07, 7, centerX, .016, minZ + 3.5, materials.road);
    addBox(group, 1.6, .12, cellSize, minX + 8, .025, centerZ, materials.sidewalk);
    addBox(group, cellSize, .12, 1.6, centerX, .026, minZ + 8, materials.sidewalk);

    const sites = [
      [minX + 23, minZ + 23],
      [minX + 47, minZ + 23],
      [minX + 23, minZ + 47]
    ];
    for (let index = 0; index < sites.length; index++) {
      const [x, z] = sites[index];
      const width = 11 + random() * 4;
      const depth = 11 + random() * 4;
      const height = 12 + random() * 27;
      addBox(group, width, height, depth, x, height / 2, z, materials.buildings[Math.floor(random() * materials.buildings.length)]);
      addBox(group, width + .5, .38, depth + .5, x, height + .18, z, materials.roof);

      const columns = 3, rows = Math.max(2, Math.min(5, Math.floor(height / 5)));
      const windows = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1.15, 1.05, .08), materials.windows, columns * rows * 2
      );
      const dummy = new THREE.Object3D();
      let instance = 0;
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const wx = x + (column - 1) * Math.min(3.1, width / 3.4);
          const wy = 3.2 + row * 4.1;
          for (const side of [-1, 1]) {
            dummy.position.set(wx, wy, z + side * (depth / 2 + .045));
            dummy.rotation.set(0, side < 0 ? Math.PI : 0, 0);
            dummy.scale.set(1, 1, 1);
            dummy.updateMatrix();
            windows.setMatrixAt(instance++, dummy.matrix);
          }
        }
      }
      windows.count = instance;
      windows.instanceMatrix.needsUpdate = true;
      group.add(windows);
      colliders.push({ x, z, w: width, h: height, d: depth, streamedChunk: key });
    }

    // A small tree and street lamp give each streamed block a recognizable silhouette.
    const treeX = minX + 53, treeZ = minZ + 53;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.2, .3, 2.1, 6), materials.trunk);
    trunk.position.set(treeX, 1.05, treeZ);
    group.add(trunk);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), materials.leaves);
    crown.position.set(treeX, 2.75, treeZ);
    group.add(crown);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.055, .085, 4, 6), materials.lamp);
    pole.position.set(minX + 12, 2, minZ + 52);
    group.add(pole);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.16, 7, 6), materials.bulb);
    bulb.position.set(minX + 12.45, 3.95, minZ + 52);
    group.add(bulb);

    scene.add(group);
    for (const collider of colliders) solidBuildings.push(collider);
    return { key, group, colliders, ix, iz };
  }

  function unloadCell(cell) {
    scene.remove(cell.group);
    const remove = new Set(cell.colliders);
    for (let index = solidBuildings.length - 1; index >= 0; index--) {
      if (remove.has(solidBuildings[index])) solidBuildings.splice(index, 1);
    }
    cell.group.traverse(object => {
      if (object.isMesh && object.geometry) object.geometry.dispose();
    });
    active.delete(cell.key);
  }

  // Partition the original central-city meshes into cells too. Their CPU geometry
  // remains available for re-upload, while distant GPU buffers are released.
  function collectCoreCity() {
    const excluded = new Set(excludeObjects);
    const buckets = new Map();
    for (const object of [...scene.children]) {
      if (excluded.has(object)) continue;
      const isLight = !!object.isLight;
      if (!isLight && !object.isMesh && !object.isInstancedMesh && !object.isGroup) continue;
      if (object.isGroup && object.children.length === 0) continue;

      let center;
      if (isLight) {
        center = object.getWorldPosition(new THREE.Vector3());
      } else {
        const bounds = new THREE.Box3().setFromObject(object);
        if (bounds.isEmpty()) continue;
        const size = bounds.getSize(new THREE.Vector3());
        if (size.x > cellSize * 1.55 || size.z > cellSize * 1.55 || size.y > 120) continue;
        center = bounds.getCenter(new THREE.Vector3());
      }
      if (Math.abs(center.x) > coreBounds || Math.abs(center.z) > coreBounds) continue;

      const ix = Math.floor((center.x - origin) / cellSize);
      const iz = Math.floor((center.z - origin) / cellSize);
      const key = ix + ':' + iz;
      let cell = buckets.get(key);
      if (!cell) {
        cell = { key, ix, iz, group: new THREE.Group(), geometries: new Set(), active: false };
        cell.group.name = 'ROOFTYX central city cell ' + key;
        buckets.set(key, cell);
      }
      scene.remove(object);
      cell.group.add(object);
      object.traverse?.(node => {
        if (node.isMesh && node.geometry) cell.geometries.add(node.geometry);
      });
      if (object.isMesh && object.geometry) cell.geometries.add(object.geometry);
    }

    for (const [key, cell] of buckets) {
      scene.add(cell.group);
      cell.group.visible = false;
      coreCells.set(key, cell);
    }
  }

  function setCoreCellActive(cell, enabled) {
    if (cell.active === enabled) return;
    cell.active = enabled;
    cell.group.visible = enabled;
    for (const geometry of cell.geometries) {
      const count = (coreGeometryRefs.get(geometry) || 0) + (enabled ? 1 : -1);
      if (count <= 0) {
        coreGeometryRefs.delete(geometry);
        geometry.dispose();
      } else {
        coreGeometryRefs.set(geometry, count);
      }
    }
  }

  function updateCoreCells(position, movement) {
    const px = position.x, pz = position.z;
    const dx = Number(movement.x) || 0, dz = Number(movement.z) || 0;
    const speed = Number(movement.speed) || 0;
    const length = Math.hypot(dx, dz);
    const dirX = length > .01 ? dx / length : 0;
    const dirZ = length > .01 ? dz / length : 0;
    for (const cell of coreCells.values()) {
      const cx = origin + cell.ix * cellSize + cellSize / 2;
      const cz = origin + cell.iz * cellSize + cellSize / 2;
      const ox = cx - px, oz = cz - pz;
      const distance = Math.hypot(ox, oz);
      let wanted = distance <= loadRadius * cellSize;
      if (!wanted && speed > 2 && length > .01) {
        const forward = ox * dirX + oz * dirZ;
        const lateral = Math.abs(ox * dirZ - oz * dirX);
        wanted = forward > 0 && forward < cellSize * 3.5 && lateral < cellSize * 1.45;
      }
      if (wanted) setCoreCellActive(cell, true);
      else if (cell.active && distance > unloadRadius * cellSize) setCoreCellActive(cell, false);
    }
  }

  function update(position, movement = {}) {
    updateCoreCells(position, movement);
    const px = position.x, pz = position.z;
    const ix = Math.floor((px - origin) / cellSize);
    const iz = Math.floor((pz - origin) / cellSize);
    const dx = Number(movement.x) || 0;
    const dz = Number(movement.z) || 0;
    const speed = Number(movement.speed) || 0;
    const directionLength = Math.hypot(dx, dz);
    const dirX = directionLength > .01 ? dx / directionLength : 0;
    const dirZ = directionLength > .01 ? dz / directionLength : 0;
    const desired = new Set();
    const scan = Math.ceil(loadRadius) + 2;

    for (let x = ix - scan; x <= ix + scan; x++) {
      for (let z = iz - scan; z <= iz + scan; z++) {
        const minX = origin + x * cellSize, minZ = origin + z * cellSize;
        if (isInsideOriginalCity(minX, minZ)) continue;
        const cx = minX + cellSize / 2, cz = minZ + cellSize / 2;
        const offsetX = cx - px, offsetZ = cz - pz;
        const distance = Math.hypot(offsetX, offsetZ);
        let wanted = distance <= loadRadius * cellSize;
        if (!wanted && speed > 2 && directionLength > .01) {
          const forward = offsetX * dirX + offsetZ * dirZ;
          const lateral = Math.abs(offsetX * dirZ - offsetZ * dirX);
          wanted = forward > 0 && forward < cellSize * 3.5 && lateral < cellSize * 1.45;
        }
        if (wanted) desired.add(x + ':' + z);
      }
    }

    desiredKeys = desired;
    pendingLoads.clear();
    for (const key of desired) {
      if (active.has(key)) continue;
      const [x, z] = key.split(':').map(Number);
      const cx = origin + x * cellSize + cellSize / 2;
      const cz = origin + z * cellSize + cellSize / 2;
      pendingLoads.set(key, { x, z, distance: Math.hypot(cx - px, cz - pz) });
    }

    const unloadDistance = unloadRadius * cellSize;
    for (const cell of [...active.values()]) {
      const cx = origin + cell.ix * cellSize + cellSize / 2;
      const cz = origin + cell.iz * cellSize + cellSize / 2;
      if (!desired.has(cell.key) && Math.hypot(cx - px, cz - pz) > unloadDistance) unloadCell(cell);
    }
    lastPlayerCell = ix + ':' + iz;
  }

  // Build at most one new chunk per rendered frame. This spreads geometry creation
  // over time instead of causing a large main-thread spike when the player travels.
  function tick() {
    if (pendingLoads.size === 0) return;
    let nextKey = null, next = null;
    for (const [key, item] of pendingLoads) {
      if (!desiredKeys.has(key) || active.has(key)) {
        pendingLoads.delete(key);
        continue;
      }
      if (!next || item.distance < next.distance) {
        nextKey = key;
        next = item;
      }
    }
    if (!next) return;
    pendingLoads.delete(nextKey);
    const cell = buildCell(next.x, next.z);
    if (cell && desiredKeys.has(nextKey)) active.set(nextKey, cell);
    else if (cell) unloadCell(cell);
  }

  function dispose() {
    pendingLoads.clear();
    desiredKeys.clear();
    for (const cell of [...active.values()]) unloadCell(cell);
    for (const material of Object.values(materials)) {
      if (Array.isArray(material)) material.forEach(item => item.dispose());
      else material.dispose();
    }
  }

  collectCoreCity();
  updateCoreCells(player.position, {});

  return {
    update,
    tick,
    dispose,
    get activeChunkCount() { return active.size + [...coreCells.values()].filter(cell => cell.active).length; }
  };
}
