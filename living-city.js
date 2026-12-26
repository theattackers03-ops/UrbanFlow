// ROOFTYX living-city population: family-safe children, pets and habitat wildlife.
export function createLivingCity({ THREE, scene, loader, getWantedState = () => ({ level: 0, position: null }) }) {
  const actors = [];
  const birds = [];
  const modelCache = new Map();
  const mat = (color, roughness = .9) => new THREE.MeshStandardMaterial({ color, roughness });
  const grass = mat(0x496b45), path = mat(0xb2ad9d), wood = mat(0x79583e), metal = new THREE.MeshStandardMaterial({ color: 0x46565b, metalness: .45, roughness: .55 });
  const greenLeaf = [mat(0x315d3c), mat(0x3f7044), mat(0x527c49)];
  const roots = new THREE.Group(); roots.name = 'ROOFTYX living city habitats'; scene.add(roots);

  const urls = {
    boy: 'https://cdn.mint.gg/owned-artifacts/7ef7f062e49f86770e4aa1f55f01d880d9e55bea8a2c045eba47acb43d260bff',
    girl: 'https://cdn.mint.gg/owned-artifacts/780129be86471020f5c88274d8d76abb986b725b581a3cce9be73aa777c3d7f8',
    kitten: 'https://cdn.mint.gg/owned-artifacts/7daec005f5842f33fff0ddf4cf91dd85456cbb12ae0990e8b16d0d841a84b06b',
    dog: 'https://cdn.mint.gg/owned-artifacts/6c8bc2350e7106190d53c1f3513b70e2cb0ca7d56f7340bed1b68ed8e1729d4b',
    deer: 'https://cdn.mint.gg/owned-artifacts/6df8e8e9972f2135ac60a65c1e23a3f5187e3f3cb7b230fe25e028e12de66aef',
    rabbit: 'https://cdn.mint.gg/owned-artifacts/5d7c5285b8ebf974d1e1ae3265fe3d88d28d86ae8ff2fa5a185eb3fdafd8b57f'
  };

  function load(url) {
    if (!modelCache.has(url)) modelCache.set(url, loader.loadAsync(url).then(g => g.scene).catch(err => { console.warn('ROOFTYX living asset unavailable:', url, err); return null; }));
    return modelCache.get(url);
  }
  function fitClone(source, targetHeight) {
    const model = source.clone(true);
    const box0 = new THREE.Box3().setFromObject(model), size0 = box0.getSize(new THREE.Vector3());
    model.scale.setScalar(targetHeight / Math.max(size0.y, .001));
    const box = new THREE.Box3().setFromObject(model), center = box.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -box.min.y, -center.z);
    model.traverse(n => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; n.frustumCulled = true; } });
    return model;
  }
  function box(parent, w, h, d, x, y, z, material) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  function tree(parent, x, z, scale = 1) {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.16 * scale, .25 * scale, 2.1 * scale, 7), wood);
    trunk.position.set(x, 1.05 * scale, z); trunk.castShadow = true; parent.add(trunk);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.05 * scale, 9, 7), greenLeaf[(Math.abs(Math.round(x * 3 + z)) % greenLeaf.length)]);
    crown.position.set(x, 2.25 * scale, z); crown.scale.set(1, 1.18, .94); crown.castShadow = true; crown.receiveShadow = true; parent.add(crown);
    const crown2 = new THREE.Mesh(new THREE.SphereGeometry(.68 * scale, 8, 6), greenLeaf[(Math.abs(Math.round(x + z * 2)) % greenLeaf.length)]);
    crown2.position.set(x + .45 * scale, 2.75 * scale, z - .12 * scale); crown2.castShadow = true; parent.add(crown2);
  }
  function buildPark(cx, cz, width, depth, school = false) {
    const park = new THREE.Group(); park.position.set(cx, 0, cz); park.name = school ? 'Nova Heights school grounds' : 'Nova Heights neighborhood park'; roots.add(park);
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), grass); lawn.rotation.x = -Math.PI / 2; lawn.position.y = .025; lawn.receiveShadow = true; park.add(lawn);
    box(park, width - 4, .1, 2.8, 0, .08, 0, path);
    box(park, 2.8, .1, depth - 4, 0, .08, 0, path);
    for (const side of [-1, 1]) {
      for (let x = -width / 2 + 3; x <= width / 2 - 3; x += 5) {
        box(park, .13, .8, .13, x, .4, side * (depth / 2 - 1), metal);
      }
      box(park, width - 4, .12, .12, 0, .68, side * (depth / 2 - 1), metal);
    }
    for (const side of [-1, 1]) {
      for (let z = -depth / 2 + 4; z <= depth / 2 - 4; z += 5) {
        box(park, .13, .8, .13, side * (width / 2 - 1), .4, z, metal);
      }
      box(park, .12, .12, depth - 4, side * (width / 2 - 1), .68, 0, metal);
    }
    for (const x of [-width * .36, width * .36]) for (const z of [-depth * .34, depth * .34]) tree(park, x, z, .8 + ((Math.abs(x + z) % 3) * .08));
    // Benches around the paths.
    for (const [x, z, rot] of [[-width * .28, 0, 0], [width * .28, 0, Math.PI], [0, depth * .31, Math.PI / 2]]) {
      const bench = new THREE.Group(); bench.position.set(x, 0, z); bench.rotation.y = rot; park.add(bench);
      box(bench, 1.9, .13, .55, 0, .55, 0, wood);
      box(bench, 1.9, .13, .12, 0, .95, -.22, wood);
      for (const sx of [-.72, .72]) box(bench, .12, .55, .12, sx, .28, 0, metal);
    }
    // Playground: slide, climbing frame, swing set and soft landing area.
    const playX = school ? 5 : -5, playZ = school ? -3 : 3;
    const rubber = mat(0x8a9a83);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(5.2, 20), rubber); pad.rotation.x = -Math.PI / 2; pad.position.set(playX, .09, playZ); park.add(pad);
    const slideFrame = new THREE.Group(); slideFrame.position.set(playX - 2, 0, playZ); park.add(slideFrame);
    box(slideFrame, .18, 2.1, .18, -.75, 1.05, -.8, metal);
    box(slideFrame, .18, 2.1, .18, .75, 1.05, -.8, metal);
    box(slideFrame, 1.7, .16, .18, 0, 2.05, -.8, metal);
    const slide = new THREE.Mesh(new THREE.BoxGeometry(1.05, .12, 3.2), new THREE.MeshStandardMaterial({ color: 0x318db2, metalness: .15, roughness: .35 }));
    slide.position.set(0, .82, .8); slide.rotation.x = -.28; slideFrame.add(slide);
    const swing = new THREE.Group(); swing.position.set(playX + 3.5, 0, playZ + 1.3); park.add(swing);
    for (const x of [-1.25, 1.25]) box(swing, .14, 2.7, .14, x, 1.35, 0, metal);
    box(swing, 2.7, .14, .14, 0, 2.65, 0, metal);
    for (const x of [-.65, .65]) {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.55, 6), metal); chain.position.set(x, 1.82, 0); swing.add(chain);
      box(swing, .7, .12, .42, x, 1.0, 0, wood);
    }
    if (school) {
      const building = new THREE.Group(); building.position.set(0, 0, depth * .34); park.add(building);
      const wall = new THREE.MeshStandardMaterial({ color: 0xc5bca8, roughness: .86 });
      box(building, 17, 5.8, 8, 0, 2.9, 0, wall);
      box(building, 18, .35, 9, 0, 5.85, 0, mat(0x52616a));
      box(building, 2.2, 3.1, .18, 0, 1.55, -4.1, wood);
      for (const x of [-6, -2.5, 2.5, 6]) box(building, 1.25, 1.35, .12, x, 3.3, -4.12, new THREE.MeshStandardMaterial({ color: 0x8cc5d1, metalness: .15, roughness: .25 }));
      box(building, 5.2, .6, .12, 0, 6.45, -4.12, new THREE.MeshStandardMaterial({ color: 0xf0d28d, emissive: 0x2a1b06 }));
    }
    return park;
  }

  const neighborhoodPark = buildPark(165, -100, 46, 38, false);
  const schoolGrounds = buildPark(-101, 158, 48, 38, true);

  // Two small wooded habitat pockets at the mountain edge.
  function buildForest(cx, cz, seed) {
    const forest = new THREE.Group(); forest.position.set(cx, 0, cz); forest.name = 'Nova Heights woodland habitat'; roots.add(forest);
    const rng = (() => { let v = seed >>> 0; return () => ((v = (v * 1664525 + 1013904223) >>> 0) / 4294967296); })();
    const floor = new THREE.Mesh(new THREE.CircleGeometry(31, 32), new THREE.MeshStandardMaterial({ color: 0x3f6040, roughness: 1 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = .02; forest.add(floor);
    for (let i = 0; i < 23; i++) {
      const a = rng() * Math.PI * 2, r = 5 + rng() * 25;
      tree(forest, Math.cos(a) * r, Math.sin(a) * r, .75 + rng() * .55);
    }
    for (let i = 0; i < 8; i++) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.5 + rng() * .9, 0), mat(0x777d72));
      rock.position.set((rng() - .5) * 48, .35, (rng() - .5) * 48); rock.scale.y = .6; rock.castShadow = true; forest.add(rock);
    }
    return forest;
  }
  buildForest(236, 232, 8121);
  buildForest(-236, 232, 7123);

  function addFamily({ x, z, childUrl, adultUrl, safeX, safeZ, phase = 0 }) {
    const group = new THREE.Group(); group.position.set(x, 0, z); group.name = 'Family group — children remain with guardian'; roots.add(group);
    const adultRoot = new THREE.Group(); adultRoot.position.x = -.9; group.add(adultRoot);
    const childRoot = new THREE.Group(); childRoot.position.set(.9, 0, .35); group.add(childRoot);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.19, 12, 10), new THREE.MeshStandardMaterial({ color: phase % 2 ? 0xe6a33a : 0x3c91c7, roughness: .55 }));
    ball.position.set(1.45, .19, .8); group.add(ball);
    const actor = { type: 'family', group, childRoot, ball, safeX, safeZ, homeX: x, homeZ: z, phase, mixer: null, safe: false, look: 0 };
    actors.push(actor);
    Promise.all([load(childUrl), load(adultUrl)]).then(([child, adult]) => {
      if (child) childRoot.add(fitClone(child, 1.08));
      if (adult) {
        const fitted = fitClone(adult, 1.72); adultRoot.add(fitted);
        const source = modelCache.get(adultUrl);
        source?.then(() => {});
        // Use any idle-like clip shipped with the adult crowd model.
        load(adultUrl).then(gltfScene => {
          if (!gltfScene) return;
        });
      } else {
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(.24, .72, 4, 8), mat(0x4c6470)); body.position.y = .98; adultRoot.add(body);
        const head = new THREE.Mesh(new THREE.SphereGeometry(.17, 12, 10), mat(0xc99a77)); head.position.y = 1.58; adultRoot.add(head);
      }
    });
  }
  addFamily({ x: 165, z: -100, childUrl: urls.boy, adultUrl: './assets/npc/crowd_spectator_man_blue_tshirt.glb', safeX: 177, safeZ: -113, phase: 0 });
  addFamily({ x: -101, z: 158, childUrl: urls.girl, adultUrl: './assets/npc/crowd_spectator_woman_green_polo.glb', safeX: -116, safeZ: 171, phase: 1 });
  addFamily({ x: -94, z: 155, childUrl: urls.boy, adultUrl: './assets/npc/crowd_mechanic_woman_orange_overalls.glb', safeX: -116, safeZ: 171, phase: 2 });

  async function addAnimal(kind, url, x, z, targetHeight, radius, speed, seed = 0) {
    const source = await load(url); if (!source) return;
    const group = new THREE.Group(); group.position.set(x, 0, z); group.name = 'Ambient wildlife: ' + kind; roots.add(group);
    group.add(fitClone(source, targetHeight));
    actors.push({ type: kind, group, homeX: x, homeZ: z, targetX: x, targetZ: z, radius, speed, seed, nextMove: 0, pause: 1.5 + (seed % 4), fleeUntil: 0 });
  }
  // Pets stay near homes and park paths; wild species remain in the woodland pockets.
  addAnimal('cat', urls.kitten, 151, -91, .42, 7, .38, 3);
  addAnimal('cat', urls.kitten, 176, -109, .42, 8, .32, 7);
  addAnimal('dog', urls.dog, 158, -108, .62, 10, .72, 5);
  addAnimal('deer', urls.deer, 226, 229, 1.32, 18, 1.05, 9);
  addAnimal('deer', urls.deer, -242, 230, 1.28, 15, .95, 11);
  addAnimal('rabbit', urls.rabbit, 244, 238, .34, 9, .75, 13);
  addAnimal('rabbit', urls.rabbit, -226, 220, .34, 10, .7, 17);

  // Small animated bird silhouettes: gulls follow the canal; woodland birds circle above the trees.
  const birdBodyMat = new THREE.MeshStandardMaterial({ color: 0xd8dedc, roughness: .9 });
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x59656a, roughness: .95, side: THREE.DoubleSide });
  for (let i = 0; i < 10; i++) {
    const g = new THREE.Group(); g.name = i < 6 ? 'Canal gull' : 'Woodland bird';
    const body = new THREE.Mesh(new THREE.SphereGeometry(.12, 7, 6), birdBodyMat); body.scale.set(1.6, .65, .55); g.add(body);
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0,0,0,-.48,.03,.12,-.12,0,.42, 0,0,0,.48,.03,.12,.12,0,.42], 3));
    wingGeo.setIndex([0,1,2,3,4,5]); wingGeo.computeVertexNormals();
    const left = new THREE.Mesh(wingGeo, wingMat), right = new THREE.Mesh(wingGeo, wingMat);
    left.position.x = -.12; right.position.x = .12; right.scale.x = -1; g.add(left,right);
    const a = i / 10 * Math.PI * 2;
    g.position.set(i < 6 ? Math.cos(a) * 48 : 236 + Math.cos(a) * 18, 7 + (i % 3) * 1.7, i < 6 ? 112 + Math.sin(a) * 8 : 232 + Math.sin(a) * 18);
    roots.add(g); birds.push({ group: g, left, right, angle: a, radius: i < 6 ? 48 : 18, centerX: i < 6 ? 0 : 236, centerZ: i < 6 ? 112 : 232, speed: .12 + (i % 4) * .025, phase: i });
  }

  let clock = 0;
  function update(dt) {
    clock += dt;
    const wanted = getWantedState() || { level: 0, position: null };
    for (const a of actors) {
      const px = a.group.position.x, pz = a.group.position.z;
      const distance = Math.hypot(px - (window.__rooftyxPlayerX ?? px), pz - (window.__rooftyxPlayerZ ?? pz));
      if (a.type === 'family') {
        const danger = wanted.level > 0 && wanted.position && Math.hypot(px - wanted.position.x, pz - wanted.position.z) < 34;
        a.safe = !!danger;
        const tx = a.safe ? a.safeX : a.homeX, tz = a.safe ? a.safeZ : a.homeZ;
        const dx = tx - px, dz = tz - pz, d = Math.hypot(dx, dz);
        if (d > .35) { const step = Math.min(d, (a.safe ? 2.2 : .18) * dt); a.group.position.x += dx / d * step; a.group.position.z += dz / d * step; a.group.rotation.y = Math.atan2(dx, dz); }
        a.childRoot.rotation.y = Math.sin(clock * .7 + a.phase) * .16;
        a.childRoot.position.y = Math.abs(Math.sin(clock * 2.1 + a.phase)) * .025;
        a.ball.position.x = 1.4 + Math.sin(clock * .8 + a.phase) * .35;
        a.ball.position.z = .8 + Math.cos(clock * .8 + a.phase) * .25;
        continue;
      }
      // Do not spend time updating distant animals outside the active play area.
      if (Math.hypot(px - (window.__rooftyxPlayerX ?? px), pz - (window.__rooftyxPlayerZ ?? pz)) > 115) continue;
      const playerX = window.__rooftyxPlayerX ?? px, playerZ = window.__rooftyxPlayerZ ?? pz;
      const playerDistance = Math.hypot(px - playerX, pz - playerZ);
      const wild = a.type === 'deer' || a.type === 'rabbit';
      if (wild && playerDistance < (a.type === 'deer' ? 16 : 8)) {
        const inv = 1 / Math.max(1, playerDistance);
        a.targetX = px + (px - playerX) * inv * (a.type === 'deer' ? 15 : 8);
        a.targetZ = pz + (pz - playerZ) * inv * (a.type === 'deer' ? 15 : 8);
        a.fleeUntil = clock + 4.5;
        a.pause = 0;
      }
      if (clock >= a.fleeUntil && (clock >= a.nextMove || Math.hypot(a.targetX - px, a.targetZ - pz) < .6)) {
        if (a.pause > 0) { a.pause = Math.max(0, a.pause - dt); }
        else {
          const angle = ((a.seed * 17 + Math.floor(clock * .2) * 31) % 360) * Math.PI / 180;
          a.targetX = a.homeX + Math.cos(angle) * a.radius;
          a.targetZ = a.homeZ + Math.sin(angle) * a.radius;
          a.nextMove = clock + 3 + (a.seed % 5);
          a.pause = a.type === 'cat' ? 2.5 : .4;
        }
      }
      const dx = a.targetX - px, dz = a.targetZ - pz, d = Math.hypot(dx, dz);
      if (d > .35 && a.pause <= 0) {
        const speed = a.speed * (clock < a.fleeUntil ? (a.type === 'deer' ? 2.5 : 1.8) : 1);
        const step = Math.min(d, speed * dt); a.group.position.x += dx / d * step; a.group.position.z += dz / d * step;
        a.group.rotation.y = Math.atan2(dx, dz);
      }
      if (a.type === 'rabbit') a.group.position.y = d > .5 && a.pause <= 0 ? Math.abs(Math.sin(clock * 9 + a.seed)) * .12 : 0;
      if (a.type === 'cat') a.group.rotation.y += Math.sin(clock * .8 + a.seed) * dt * .08;
    }
    for (const b of birds) {
      b.angle += dt * b.speed;
      b.group.position.x = b.centerX + Math.cos(b.angle) * b.radius;
      b.group.position.z = b.centerZ + Math.sin(b.angle) * b.radius;
      b.group.position.y = 7 + Math.sin(clock * 1.6 + b.phase) * .7;
      const flap = Math.sin(clock * 8 + b.phase) * .55;
      b.left.rotation.z = flap; b.right.rotation.z = -flap;
      b.group.rotation.y = -b.angle;
    }
  }
  return { update, actors, birds, group: roots };
}
