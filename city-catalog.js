/**
 * ROOFTYX — Multi-city world registry (data only).
 *
 * This module is intentionally limited to canonical city and intercity data.
 * It does not create meshes or start another streaming loop. The existing
 * world-streaming controller remains the owner of runtime chunk lifecycle.
 */

export const CITY_CATALOG = Object.freeze({
  arab_old_medina: {
    id: 'CITY_ARAB_MEDINA', nameAr: 'المدينة العربية القديمة', nameEn: 'Old Arab Medina',
    origin: { x: 0, y: 0, z: 0 }, radius: 620, style: 'medina',
    theme: { ground: 0x3b352e, road: 0x6e6253, buildingA: 0xe6dac3, buildingB: 0xd9c7a8, accent: 0x2f6f7e },
    heightRange: [7, 18], density: 1.25, landmarks: ['minaret', 'souq_arch'],
  },
  arab_coastal_maghreb: {
    id: 'CITY_ARAB_COASTAL', nameAr: 'مدينة ساحلية متوسطية', nameEn: 'Coastal Maghreb City',
    origin: { x: -1600, y: 0, z: 200 }, radius: 700, style: 'coastal',
    theme: { ground: 0x33414d, road: 0x2b3036, buildingA: 0xf1f5f9, buildingB: 0xe2e8f0, accent: 0x0284c7 },
    heightRange: [8, 28], density: 0.95, landmarks: ['lighthouse', 'promenade'],
  },
  arab_desert_oasis: {
    id: 'CITY_ARAB_OASIS', nameAr: 'واحة الصحراء الحديثة', nameEn: 'Modern Desert Oasis',
    origin: { x: 1650, y: 0, z: 900 }, radius: 680, style: 'oasis',
    theme: { ground: 0x8f7350, road: 0x3d3832, buildingA: 0xcfb08a, buildingB: 0xbfa07a, accent: 0x15803d },
    heightRange: [10, 34], density: 0.72, landmarks: ['palm_plaza', 'wind_tower'],
  },
  arab_gulf_skyline: {
    id: 'CITY_ARAB_GULF', nameAr: 'مدينة خليجية حديثة (أبراج)', nameEn: 'Modern Gulf Skyline',
    origin: { x: 1400, y: 0, z: -1350 }, radius: 820, style: 'skyline',
    theme: { ground: 0x252b33, road: 0x181c22, buildingA: 0x334155, buildingB: 0x475569, accent: 0xf59e0b },
    heightRange: [32, 165], density: 0.9, landmarks: ['mega_tower', 'glass_bridge'],
  },
  world_nova_heights: {
    id: 'CITY_NOVA_HEIGHTS', nameAr: 'نوفا هايتس (حديثة)', nameEn: 'Nova Heights',
    origin: { x: 0, y: 0, z: -1750 }, radius: 760, style: 'modern',
    theme: { ground: 0x22272e, road: 0x181c22, buildingA: 0x3b4d63, buildingB: 0x5c6b7a, accent: 0xd98a4e },
    heightRange: [18, 120], density: 1.0, landmarks: ['beacon_tower'],
  },
  world_harbor_port: {
    id: 'CITY_HARBOR_PORT', nameAr: 'ميناء الشحن', nameEn: 'Harbor Port',
    origin: { x: -1650, y: 0, z: 1400 }, radius: 600, style: 'port',
    theme: { ground: 0x2c353d, road: 0x23282e, buildingA: 0x475569, buildingB: 0x64748b, accent: 0x0ea5e9 },
    heightRange: [10, 38], density: 0.78, landmarks: ['crane'],
  },
  world_industrial_basin: {
    id: 'CITY_INDUSTRIAL_BASIN', nameAr: 'الحوض الصناعي', nameEn: 'Industrial Basin',
    origin: { x: 1850, y: 4, z: -200 }, radius: 640, style: 'industrial',
    theme: { ground: 0x2e2a27, road: 0x24211e, buildingA: 0x4b423c, buildingB: 0x5c5046, accent: 0xc97a38 },
    heightRange: [12, 42], density: 0.82, landmarks: ['smokestack'],
  },
  world_ridge_outpost: {
    id: 'CITY_RIDGE_OUTPOST', nameAr: 'قاعدة الجبل', nameEn: 'Ridge Outpost',
    origin: { x: -1350, y: 80, z: -1550 }, radius: 480, style: 'mountain',
    theme: { ground: 0x3b4248, road: 0x2a2f34, buildingA: 0x576169, buildingB: 0x6d7780, accent: 0xe0a96d },
    heightRange: [8, 26], density: 0.55, landmarks: ['relay_dish'],
  },
});

// Graph metadata only. Terrain-aware route geometry is deliberately not generated here.
export const INTERCITY_LINKS = Object.freeze([
  { id: 'LINK_MEDINA_TO_COAST', fromCity: 'CITY_ARAB_MEDINA', toCity: 'CITY_ARAB_COASTAL', type: 'coastal_highway', width: 20, lanes: 4 },
  { id: 'LINK_MEDINA_TO_OASIS', fromCity: 'CITY_ARAB_MEDINA', toCity: 'CITY_ARAB_OASIS', type: 'desert_expressway', width: 22, lanes: 4 },
  { id: 'LINK_OASIS_TO_INDUSTRIAL', fromCity: 'CITY_ARAB_OASIS', toCity: 'CITY_INDUSTRIAL_BASIN', type: 'industrial_highway', width: 22, lanes: 4 },
  { id: 'LINK_INDUSTRIAL_TO_GULF', fromCity: 'CITY_INDUSTRIAL_BASIN', toCity: 'CITY_ARAB_GULF', type: 'elevated_expressway', width: 24, lanes: 6 },
  { id: 'LINK_GULF_TO_NOVA', fromCity: 'CITY_ARAB_GULF', toCity: 'CITY_NOVA_HEIGHTS', type: 'urban_expressway', width: 22, lanes: 4 },
  { id: 'LINK_NOVA_TO_RIDGE', fromCity: 'CITY_NOVA_HEIGHTS', toCity: 'CITY_RIDGE_OUTPOST', type: 'mountain_tunnel_pass', width: 16, lanes: 2 },
  { id: 'LINK_COAST_TO_HARBOR', fromCity: 'CITY_ARAB_COASTAL', toCity: 'CITY_HARBOR_PORT', type: 'port_causeway', width: 18, lanes: 2 },
  { id: 'LINK_HARBOR_TO_RIDGE', fromCity: 'CITY_HARBOR_PORT', toCity: 'CITY_RIDGE_OUTPOST', type: 'coastal_causeway', width: 14, lanes: 2 },
]);

const CITY_BY_ID = new Map(Object.values(CITY_CATALOG).map(city => [city.id, city]));

export function getCityDefinition(cityKeyOrId) {
  return CITY_CATALOG[cityKeyOrId] || CITY_BY_ID.get(cityKeyOrId) || null;
}

export function getConnectedCities(cityId) {
  if (!CITY_BY_ID.has(cityId)) return [];
  return INTERCITY_LINKS
    .filter(link => link.fromCity === cityId || link.toCity === cityId)
    .map(link => ({ link, city: CITY_BY_ID.get(link.fromCity === cityId ? link.toCity : link.fromCity) }));
}

export function validateCityCatalog() {
  const errors = [];
  const cityIds = new Set();
  const linkIds = new Set();

  for (const [key, city] of Object.entries(CITY_CATALOG)) {
    if (!city.id || cityIds.has(city.id)) errors.push('Invalid or duplicate city id: ' + city.id);
    cityIds.add(city.id);
    if (!city.nameEn || !city.nameAr) errors.push('Missing localized name: ' + key);
    if (![city.origin?.x, city.origin?.y, city.origin?.z].every(Number.isFinite)) errors.push('Invalid origin: ' + key);
    if (!Number.isFinite(city.radius) || city.radius <= 0) errors.push('Invalid radius: ' + key);
    if (!Number.isFinite(city.density) || city.density <= 0) errors.push('Invalid density: ' + key);
    if (!Array.isArray(city.heightRange) || city.heightRange.length !== 2 || !city.heightRange.every(Number.isFinite) || city.heightRange[0] <= 0 || city.heightRange[1] < city.heightRange[0]) errors.push('Invalid height range: ' + key);
  }

  for (const link of INTERCITY_LINKS) {
    if (!link.id || linkIds.has(link.id)) errors.push('Invalid or duplicate link id: ' + link.id);
    linkIds.add(link.id);
    if (!CITY_BY_ID.has(link.fromCity) || !CITY_BY_ID.has(link.toCity)) errors.push('Unknown city endpoint: ' + link.id);
    if (link.fromCity === link.toCity) errors.push('Self-link is not allowed: ' + link.id);
    if (!Number.isFinite(link.width) || link.width <= 0) errors.push('Invalid road width: ' + link.id);
    if (!Number.isInteger(link.lanes) || link.lanes < 1) errors.push('Invalid lane count: ' + link.id);
  }

  return { valid: errors.length === 0, errors, cityCount: cityIds.size, linkCount: linkIds.size };
}
