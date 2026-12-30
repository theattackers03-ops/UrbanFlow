/* ROOFTYX master features: additive integrations only.
 * Does not create a second render loop or replace existing world, population, water or movement systems.
 */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finitePoint=p=>p&&Number.isFinite(Number(p.x))&&Number.isFinite(Number(p.z));
const clonePoint=p=>({x:Number(p.x),z:Number(p.z)});

export class CityMemorySystem {
  constructor({maxTraces=180,traceTTL=180, sightingTTL=60, onSighting=()=>{}}={}) {
    this.maxTraces=clamp(Math.floor(maxTraces)||180,20,1000);
    this.traceTTL=clamp(Number(traceTTL)||180,10,3600);
    this.sightingTTL=clamp(Number(sightingTTL)||60,5,600);
    this.onSighting=onSighting;
    this.traces=[];
    this.lastSighting=null;
    this.districtTrust=new Map();
    try{const saved=JSON.parse(localStorage.getItem('rooftyx_district_trust')||'{}');for(const [district,value] of Object.entries(saved))this.districtTrust.set(district,clamp(Number(value)||0,0,100))}catch{}
    this.clock=0;
    this.enabled=true;
  }
  recordTrace({pos,type='incident',district='Unknown',source='environment',ttl=this.traceTTL}={}) {
    if(!this.enabled||!finitePoint(pos)) return null;
    const life=clamp(Number(ttl)||this.traceTTL,1,3600);
    const trace={id:globalThis.crypto?.randomUUID?.()||('trace-'+Math.floor(this.clock*1000)+'-'+this.traces.length),pos:clonePoint(pos),type:String(type).slice(0,40),district:String(district).slice(0,60),source:String(source).slice(0,40),age:0,ttl:life};
    this.traces.push(trace);
    if(this.traces.length>this.maxTraces)this.traces.splice(0,this.traces.length-this.maxTraces);
    return trace;
  }
  reportSighting({pos,district='Unknown',source='witness'}={}) {
    if(!this.enabled||!finitePoint(pos))return null;
    const allowed=new Set(['witness','camera','patrol','dispatch','crime','unknown']);
    const safeSource=allowed.has(source)?source:'unknown';
    this.lastSighting={pos:clonePoint(pos),district:String(district).slice(0,60),source:safeSource,age:0,ttl:this.sightingTTL};
    this.recordTrace({pos,district,type:'sighting',source:safeSource,ttl:this.sightingTTL});
    this.adjustDistrictTrust(district,-1);
    this.onSighting({...this.lastSighting,pos:{...this.lastSighting.pos}});
    return this.lastSighting;
  }
  setDistrictTrust(district,value) {
    const key=String(district||'Unknown').slice(0,60);
    const next=clamp(Number(value)||0,0,100);
    this.districtTrust.set(key,next);
    try{localStorage.setItem('rooftyx_district_trust',JSON.stringify(Object.fromEntries(this.districtTrust)))}catch{}
    return next;
  }
  adjustDistrictTrust(district,delta) {
    const key=String(district||'Unknown').slice(0,60);
    return this.setDistrictTrust(key,(this.districtTrust.get(key)??50)+(Number(delta)||0));
  }
  getDistrictTrust(district){return this.districtTrust.get(String(district||'Unknown'))??50}
  update(dt) {
    const step=clamp(Number(dt)||0,0,.1);this.clock+=step;
    for(const t of this.traces)t.age+=step;
    this.traces=this.traces.filter(t=>t.age<t.ttl);
    if(this.lastSighting){this.lastSighting.age+=step;if(this.lastSighting.age>=this.lastSighting.ttl)this.lastSighting=null}
  }
  clear(){this.traces.length=0;this.lastSighting=null}
  dispose(){this.clear();this.districtTrust.clear();this.enabled=false}
}

export class MapRouteTracker {
  constructor({roadGraph=null,maxSnapDistance=90}={}) {
    this.roadGraph=roadGraph;this.maxSnapDistance=clamp(Number(maxSnapDistance)||90,10,500);
    this.destination=null;this.route=[];this.routeType='direct';this.lastError='';
  }
  setRoadGraph(graph){this.roadGraph=graph||null; if(this.destination)this.setDestination(this.destination)}
  _nodes(){return this.roadGraph?.nodes||[]}
  _nearestNode(point){
    let best=null,dist=Infinity;
    for(const n of this._nodes()){
      if(!n||n.id===undefined||!finitePoint(n))continue;
      const d=Math.hypot(n.x-point.x,n.z-point.z);
      if(d<dist){dist=d;best=n}
    }
    return dist<=this.maxSnapDistance?best:null;
  }
  _findPath(start,goal){
    const nodes=this._nodes(),byId=new Map(nodes.filter(n=>n&&n.id!==undefined&&finitePoint(n)).map(n=>[n.id,n]));
    if(!byId.has(start.id)||!byId.has(goal.id))return null;
    const open=new Set([start.id]),came=new Map(),g=new Map([[start.id,0]]),f=new Map([[start.id,Math.hypot(start.x-goal.x,start.z-goal.z)]]);
    while(open.size){
      let current=null,best=Infinity;
      for(const id of open){const score=f.get(id)??Infinity;if(score<best){best=score;current=id}}
      if(current===goal.id){
        const ids=[current];while(came.has(ids[0]))ids.unshift(came.get(ids[0]));
        return ids.map(id=>byId.get(id)).filter(Boolean).map(n=>({x:n.x,z:n.z}));
      }
      open.delete(current);
      const node=byId.get(current),edges=Array.isArray(node.edges)?node.edges:[];
      for(const edge of edges){
        const nextId=typeof edge==='object'?edge.to:edge,next=byId.get(nextId);if(!next)continue;
        const cost=typeof edge==='object'&&Number.isFinite(edge.cost)&&edge.cost>0?edge.cost:Math.hypot(next.x-node.x,next.z-node.z);
        const tentative=(g.get(current)??Infinity)+cost;
        if(tentative<(g.get(nextId)??Infinity)){
          came.set(nextId,current);g.set(nextId,tentative);
          // Euclidean heuristic is admissible when edge costs represent world distance or more.
          f.set(nextId,tentative+Math.hypot(next.x-goal.x,next.z-goal.z));open.add(nextId);
        }
      }
    }
    return null;
  }
  setDestination(destination,playerPosition=null){
    if(!finitePoint(destination)){this.clear();this.lastError='Invalid destination';return false}
    this.destination=clonePoint(destination);this.lastError='';
    if(finitePoint(playerPosition)&&this.roadGraph){
      const start=this._nearestNode(playerPosition),goal=this._nearestNode(destination);
      if(start&&goal){
        const path=this._findPath(start,goal);
        if(path?.length){this.route=[clonePoint(playerPosition),...path.slice(1,-1),clonePoint(destination)];this.routeType='road';return true}
      }
    }
    this.route=finitePoint(playerPosition)?[clonePoint(playerPosition),clonePoint(destination)]:[clonePoint(destination)];
    this.routeType='direct';this.lastError=this.roadGraph?'No connected road path; showing direct guidance.':'Road graph unavailable; showing direct guidance.';
    return true;
  }
  updatePlayer(position){if(this.destination)this.setDestination(this.destination,position)}
  getRoute(){return {points:this.route.map(p=>({...p})),type:this.routeType,destination:this.destination?{...this.destination}:null,message:this.lastError}}
  clear(){this.destination=null;this.route=[];this.routeType='direct';this.lastError=''}
  dispose(){this.clear();this.roadGraph=null}
}

export class SurfaceTrackSystem {
  constructor({THREE,scene,maxPoints=64,maxStrips=48}={}) {
    this.THREE=THREE;this.scene=scene;this.maxPoints=clamp(maxPoints|0,12,180);this.maxStrips=clamp(maxStrips|0,8,120);this.strips=new Map();this.finished=[];this.enabled=true;
    this.materials={dirt:new THREE.MeshBasicMaterial({color:0x4a392b,transparent:true,opacity:.62,side:THREE.DoubleSide,depthWrite:false}),sand:new THREE.MeshBasicMaterial({color:0x8a7654,transparent:true,opacity:.48,side:THREE.DoubleSide,depthWrite:false}),grass:new THREE.MeshBasicMaterial({color:0x344a31,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}),asphalt:new THREE.MeshBasicMaterial({color:0x15191b,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false})};
  }
  _finish(key){const s=this.strips.get(key);if(!s)return;this.strips.delete(key);this.finished.push(s);while(this.finished.length>this.maxStrips){const old=this.finished.shift();this.scene.remove(old.mesh);old.mesh.geometry.dispose()}}
  _newStrip(key,surface){
    const previous=this.strips.get(key);if(previous)this._finish(key);
    const geometry=new this.THREE.BufferGeometry();
    const mesh=new this.THREE.Mesh(geometry,this.materials[surface]||this.materials.asphalt);mesh.frustumCulled=false;mesh.renderOrder=3;mesh.name='ROOFTYX tyre trace';this.scene.add(mesh);
    const strip={key,surface,points:[],mesh};this.strips.set(key,strip);
    while(this.strips.size>this.maxStrips){const first=this.strips.keys().next().value;this._remove(first)}
    return strip;
  }
  _remove(key){const s=this.strips.get(key);if(!s)return;this.scene.remove(s.mesh);s.mesh.geometry.dispose();this.strips.delete(key)}
  pushSample(vehicleId,wheelIndex,sample){
    if(!this.enabled)return;
    const key=String(vehicleId)+':'+wheelIndex;
    if(!sample||sample.grounded===false||!finitePoint(sample.position)){this._finish(key);return}
    const surface=['dirt','sand','grass','asphalt'].includes(sample.surface)?sample.surface:'asphalt';
    let strip=this.strips.get(key);
    if(!strip||strip.surface!==surface)strip=this._newStrip(key,surface);
    const forward=finitePoint(sample.forward)?sample.forward:{x:0,z:1},len=Math.hypot(forward.x,forward.z)||1;
    const half=clamp(Number(sample.width)||.22,.08,.55)*.5;
    const side={x:forward.z/len*half,z:-forward.x/len*half};
    const p={x:sample.position.x,y:Number(sample.position.y)||.015,z:sample.position.z,side};
    const last=strip.points[strip.points.length-1];if(last&&Math.hypot(last.x-p.x,last.z-p.z)<.12)return;
    strip.points.push(p);if(strip.points.length>this.maxPoints)strip.points.shift();
    const vertices=[];for(const q of strip.points)vertices.push(q.x+q.side.x,q.y,q.z+q.side.z,q.x-q.side.x,q.y,q.z-q.side.z);
    const indices=[];for(let i=0;i<strip.points.length-1;i++){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2)}
    const old=strip.mesh.geometry;const geometry=new this.THREE.BufferGeometry();geometry.setAttribute('position',new this.THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();strip.mesh.geometry=geometry;old.dispose();
  }
  clear(){for(const key of [...this.strips.keys()])this._remove(key);for(const s of this.finished){this.scene.remove(s.mesh);s.mesh.geometry.dispose()}this.finished.length=0}
  dispose(){this.clear();for(const m of Object.values(this.materials))m.dispose();this.enabled=false}
}

export class SurfaceParticleBurst {
  constructor({THREE,scene,maxParticles=72}={}) {
    this.THREE=THREE;this.scene=scene;this.maxParticles=clamp(maxParticles|0,12,220);this.items=[];this.enabled=true;
    const positions=new Float32Array(this.maxParticles*3);for(let i=0;i<this.maxParticles;i++)positions[i*3+1]=-1000;this.geometry=new THREE.BufferGeometry();this.geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
    this.material=new THREE.PointsMaterial({color:0xc5b49a,size:.19,transparent:true,opacity:.78,depthWrite:false,sizeAttenuation:true});
    this.points=new THREE.Points(this.geometry,this.material);this.points.frustumCulled=false;this.points.visible=false;scene.add(this.points);
    this.velocities=Array.from({length:this.maxParticles},()=>new THREE.Vector3());this.life=new Float32Array(this.maxParticles);this.maxLife=new Float32Array(this.maxParticles);this.cursor=0;
  }
  emit(position,surface='dirt',count=8,intensity=1){
    if(!this.enabled||!finitePoint(position))return;
    const colors={dirt:0xb69a76,sand:0xd2bb8b,grass:0x8ba47a,asphalt:0x78858a,water:0x9ed9e9};
    this.material.color.setHex(colors[surface]||colors.dirt);
    for(let n=0;n<Math.min(count,this.maxParticles);n++){
      const i=this.cursor++%this.maxParticles;this.life[i]=.35+Math.random()*.4;this.maxLife[i]=this.life[i];
      const k=i*3,a=this.geometry.attributes.position.array;a[k]=position.x;a[k+1]=position.y??.15;a[k+2]=position.z;
      this.velocities[i].set((Math.random()-.5)*2*intensity,Math.random()*2.2*intensity,(Math.random()-.5)*2*intensity);
    }
    this.points.visible=true;this.geometry.attributes.position.needsUpdate=true;
  }
  clear(){this.life.fill(0);const a=this.geometry.attributes.position.array;for(let i=0;i<this.maxParticles;i++)a[i*3+1]=-1000;this.geometry.attributes.position.needsUpdate=true;this.points.visible=false}
  update(dt){
    if(!this.enabled)return;const a=this.geometry.attributes.position.array;let any=false;
    for(let i=0;i<this.maxParticles;i++){if(this.life[i]<=0)continue;any=true;this.life[i]=Math.max(0,this.life[i]-clamp(dt,0,.1));const k=i*3,v=this.velocities[i];v.y-=5*dt;a[k]+=v.x*dt;a[k+1]+=v.y*dt;a[k+2]+=v.z*dt;if(this.life[i]<=0){a[k+1]=-1000}}
    this.points.visible=any;this.geometry.attributes.position.needsUpdate=true;
  }
  dispose(){this.enabled=false;this.scene.remove(this.points);this.geometry.dispose();this.material.dispose();this.items.length=0}
}

export class TireSurfaceAudio {
  constructor(){this.context=null;this.gain=null;this.filter=null;this.source=null;this.muted=false;this.lastLevel=0;this.disposed=false}
  async unlock(){
    if(this.disposed)return false;
    const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return false;
    if(!this.context){
      this.context=new AC();this.gain=this.context.createGain();this.filter=this.context.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=900;this.gain.gain.value=0;
      const buffer=this.context.createBuffer(1,this.context.sampleRate*2,this.context.sampleRate),data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.22;
      this.source=this.context.createBufferSource();this.source.buffer=buffer;this.source.loop=true;this.source.connect(this.filter);this.filter.connect(this.gain);this.gain.connect(this.context.destination);this.source.start();
    }
    if(this.context.state==='suspended')await this.context.resume();
    this._apply();return true;
  }
  _apply(){if(this.gain&&this.context)this.gain.gain.setTargetAtTime(this.muted?0:this.lastLevel,this.context.currentTime,.08)}
  setMuted(value){this.muted=!!value;this._apply()}
  updateFromVehicle({speed=0,slip=0,surface='asphalt'}={}){
    const surfaceGain={asphalt:.08,dirt:.14,sand:.18,grass:.06,water:.12}[surface]??.08;
    this.lastLevel=clamp(Math.abs(speed)/12*surfaceGain+Math.abs(slip)*.16,0,.28);
    if(this.filter&&this.context)this.filter.frequency.setTargetAtTime(surface==='asphalt'?1100:surface==='water'?1500:650,this.context.currentTime,.1);
    this._apply();
  }
  dispose(){this.disposed=true;try{this.source?.stop()}catch{};this.context?.close?.();this.context=null;this.source=null;this.gain=null;this.filter=null}
}

export function attachGlassWater(existingWater,{enabled=false}={}) {
  const material=existingWater?.material,uniforms=material?.uniforms;
  if(!uniforms)return {available:false,setEnabled:()=>false,dispose:()=>{}};
  const saved={waterColor:uniforms.waterColor?.value?.clone?.(),alpha:uniforms.alpha?.value,distortionScale:uniforms.distortionScale?.value};
  let active=false;
  const setEnabled=value=>{
    active=!!value;
    if(active){
      if(uniforms.waterColor?.value?.setHex)uniforms.waterColor.value.setHex(0x0a536d);
      if(uniforms.alpha)uniforms.alpha.value=.985;
      if(uniforms.distortionScale)uniforms.distortionScale.value=2.25;
    }else{
      if(saved.waterColor&&uniforms.waterColor?.value?.copy)uniforms.waterColor.value.copy(saved.waterColor);
      if(uniforms.alpha&&saved.alpha!==undefined)uniforms.alpha.value=saved.alpha;
      if(uniforms.distortionScale&&saved.distortionScale!==undefined)uniforms.distortionScale.value=saved.distortionScale;
    }
    return true;
  };
  if(enabled)setEnabled(true);
  return {available:true,setEnabled,get enabled(){return active},tintGoldenHour(color,strength=0){if(!uniforms.waterColor?.value||!color)return false;const tint=uniforms.waterColor.value.clone();tint.lerp(color,clamp(strength,0,.16));uniforms.waterColor.value.copy(tint);return true},dispose:()=>setEnabled(false)};
}

export class RooftyxMasterController {
  constructor({THREE,scene,renderer,player,canal,legacyHooks={},roadGraph=null,getDistrictAt=()=> 'Unknown',qualityHooks={}}={}) {
    this.THREE=THREE;this.scene=scene;this.renderer=renderer;this.player=player;this.legacyHooks=legacyHooks;this.qualityHooks=qualityHooks;
    this.memory=new CityMemorySystem({onSighting:s=>{this.lastPlayerSighting={...s,pos:{...s.pos}};globalThis.dispatchEvent?.(new CustomEvent('rooftyx:city-memory-sighting',{detail:s}))}});
    this.routes=new MapRouteTracker({roadGraph});
    this.tracks=new SurfaceTrackSystem({THREE,scene});
    this.particles=new SurfaceParticleBurst({THREE,scene});
    this.audio=new TireSurfaceAudio();
    this.water=attachGlassWater(canal,{enabled:localStorage.getItem('rooftyx_glass_water')==='true'});
    this.getDistrictAt=getDistrictAt;this.vehicles=new Map();this.lastPlayerSighting=null;this.disposed=false;this.routeAccumulator=0;
    this.toggles={cityMemory:localStorage.getItem('rooftyx_city_memory')!=='false',glassWater:localStorage.getItem('rooftyx_glass_water')==='true',tireTracks:localStorage.getItem('rooftyx_tire_tracks')!=='false',tireParticles:localStorage.getItem('rooftyx_tire_particles')!=='false',tireAudio:localStorage.getItem('rooftyx_tire_audio')!=='false',routeGuidance:localStorage.getItem('rooftyx_route_guidance')!=='false',goldenHourWaterTint:localStorage.getItem('rooftyx_golden_water_tint')!=='false'};
    this.quality={
      get preset(){return qualityHooks.getQuality?.()||'high'},
      get fps(){return qualityHooks.getFPS?.()??60},
      get profiles(){return ['Low','Medium','High','Ultra','Extreme']},
      get fpsOptions(){return [30,60,90,120,0]},
      setPreset:value=>qualityHooks.setQuality?.(String(value).toLowerCase()),
      setFPS:value=>qualityHooks.setFPS?.(Number(value)),
      setToggle:(key,value)=>this.setToggle(key,value),
      get toggles(){return {...thisController.toggles}}
    };
    const thisController=this;
    this._unlock=()=>{this.audio.unlock().catch(()=>{});};
    globalThis.addEventListener?.('pointerdown',this._unlock,{once:true,passive:true});
    globalThis.addEventListener?.('keydown',this._unlock,{once:true});
  }
  setToggle(key,value){
    if(!(key in this.toggles))return false;
    this.toggles[key]=!!value;localStorage.setItem('rooftyx_'+({cityMemory:'city_memory',glassWater:'glass_water',tireTracks:'tire_tracks',tireParticles:'tire_particles',tireAudio:'tire_audio',routeGuidance:'route_guidance',goldenHourWaterTint:'golden_water_tint'}[key]),String(!!value));
    if(key==='glassWater')this.water.setEnabled(!!value);
    if(key==='cityMemory')this.memory.enabled=!!value;
    if(key==='tireTracks'){this.tracks.enabled=!!value;if(!value)this.tracks.clear()}
    if(key==='tireParticles'){this.particles.enabled=!!value;if(!value)this.particles.clear()}
    if(key==='tireAudio')this.audio.setMuted(!value);
    return true;
  }
  registerVehicle({id,isPlayerControlled=false,isActive=()=>true,getWheelSamples=()=>[],getAudioState=()=>null}={}){
    if(id===undefined||!isPlayerControlled||typeof getWheelSamples!=='function')return ()=>{};
    this.vehicles.set(id,{isActive,getWheelSamples,getAudioState});
    return ()=>{this.vehicles.delete(id)};
  }
  reportSighting(position,source='witness'){
    if(!finitePoint(position))return null;
    return this.memory.reportSighting({pos:position,district:this.getDistrictAt(position),source});
  }
  step(dt,context={}){
    if(this.disposed)return;
    const step=clamp(Number(dt)||0,0,.1);
    this.legacyHooks.onStreamUpdate?.(step,context);
    this.legacyHooks.onLivingCityUpdate?.(step,context);
    this.memory.update(step);this.particles.update(step);
    this.routeAccumulator+=step;if(this.toggles.routeGuidance&&this.routes.destination&&this.routeAccumulator>=.35){this.routeAccumulator=0;this.routes.updatePlayer(context.position||this.player?.position)}
    for(const [id,v] of this.vehicles){
      if(!v.isActive?.()){this.vehicles.delete(id);continue}
      const samples=v.getWheelSamples?.()||[];
      for(let i=0;i<samples.length;i++){
        const sample=samples[i];if(!sample)continue;
        if(this.toggles.tireTracks)this.tracks.pushSample(id,i,sample);
        if(this.toggles.tireParticles&&sample.grounded&&sample.slip>.18)this.particles.emit(sample.position,sample.surface||'dirt',3,clamp(sample.slip,0,2));
      }
      const audio=v.getAudioState?.();if(audio&&this.toggles.tireAudio)this.audio.updateFromVehicle(audio);
    }
    if(this.toggles.goldenHourWaterTint&&this.water.available&&context.sunColor){
      const c=context.sunColor;const warmth=clamp((c.r-c.b)*.18,0,.12);this.water.tintGoldenHour(c,warmth);
    }
  }
  dispose(){
    if(this.disposed)return;this.disposed=true;
    globalThis.removeEventListener?.('pointerdown',this._unlock);globalThis.removeEventListener?.('keydown',this._unlock);
    this.audio.dispose();this.tracks.dispose();this.particles.dispose();this.memory.dispose();this.routes.dispose();this.water.dispose();this.vehicles.clear();
  }
}
