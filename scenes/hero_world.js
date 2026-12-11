// SUPERHERO SERIES world: "My brother got SUPERPOWERS!" (needs part2-4 + food worlds)
const SY = 1080, SCT = 1250;
const HSET = { yard: SY, city: SCT };
// ---------- backyard + house exterior
B(40, 0.2, 40, M('#3f7d3a', { roughness: 1 }), SY, -0.1, -4);
for (let i = 0; i < 16; i++) B(0.4, 2.4, 2.3, M('#a1887f'), SY - 18 + i * 2.4, 1.2, -14).rotation.y = Math.PI / 2;
const house = new THREE.Group(); house.position.set(SY - 9, 0, 2); scene.add(house);
B(10, 8, 10, M('#e0c9a6'), 0, 4, 0, house); const roof = B(11, 1, 11, M('#8d3b2f'), 0, 8.5, 0, house);
const houseWin = B(2.5, 2, 0.1, M('#ffe9a8', { emissive: '#ffd36b', emissiveIntensity: 1.2 }), 3, 4.5, 5.05, house);
const houseDoor = B(2, 4, 0.1, M('#6d4c41'), -2, 2, 5.05, house);
const stars = []; for (let i = 0; i < 60; i++) { const s = B(0.15, 0.15, 0.05, M('#fff', { emissive: '#ffffff', emissiveIntensity: 2 }), SY - 30 + (i * 7.3) % 60, 12 + (i * 3.7) % 18, -30); s.castShadow = false; stars.push(s); }
const meteor = B(1.2, 1.2, 1.2, M('#b388ff', { emissive: '#8e44ff', emissiveIntensity: 2.5 }));
const meteorLight = new THREE.PointLight('#a96bff', 0, 18); scene.add(meteorLight);
const crater = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.4, 0.15, 20), M('#2b2b2b', { roughness: 1 })); crater.position.set(SY, 0.02, -4); scene.add(crater);
const bolts = []; for (let i = 0; i < 14; i++) { const b = B(0.08, 0.7, 0.08, M('#d1a3ff', { emissive: '#b066ff', emissiveIntensity: 3 })); b.castShadow = false; b.visible = false; bolts.push(b); }
const pillow = B(1.6, 0.4, 1.0, M('#ffffff')), sock1 = B(0.3, 0.6, 0.25, M('#e53935')), sock2 = B(0.3, 0.6, 0.25, M('#1e88e5'));
const pigeon = B(0.5, 0.4, 0.7, M('#9e9e9e'));
const toast = B(1.0, 0.15, 1.0, M('#e6b673')); const curtain = B(0.15, 5, 2.6, M('#7e57c2')); curtain.position.set(SK + 9.6, 6, 1);
const kWin = B(0.1, 3.5, 3, M('#bfe3ff', { emissive: '#9fd0ff', emissiveIntensity: 0.6 })); kWin.position.set(SK + 9.7, 6.5, -1.5);
const mirror = B(3, 5, 0.2, M('#cfd8dc', { metalness: 0.9, roughness: 0.05 })); mirror.position.set(SET.bed + 5, 4, -8.7);
// ---------- city
B(80, 0.2, 140, M('#3a3a42', { roughness: 0.95 }), SCT, -0.1, -30);
for (let i = 0; i < 14; i++) { const s = B(0.4, 0.05, 3, M('#f5f5f5'), SCT, 0.02, 30 - i * 8); s.castShadow = false; }
B(6, 0.4, 140, M('#9e9e9e'), SCT - 12, 0.2, -30); B(6, 0.4, 140, M('#9e9e9e'), SCT + 12, 0.2, -30);
const winTex = canvasTex(64, 128, (g) => { g.fillStyle = '#2b2f45'; g.fillRect(0, 0, 64, 128); for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { g.fillStyle = (x * 7 + y * 3) % 5 ? '#ffe9a8' : '#3a4060'; g.fillRect(6 + x * 20, 6 + y * 15, 12, 9); } }, [2, 3]);
const buildings = [];
for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1, h = 14 + (i * 7) % 22, w = 10 + (i % 3) * 2;
  const b = B(w, h, 10, M(['#5c6bc0', '#8d6e63', '#78909c', '#ab47bc', '#26a69a'][i % 5], { map: winTex, emissive: '#ffe9a8', emissiveMap: winTex, emissiveIntensity: 0.35 }), SCT + side * (21 + (i % 3)), h / 2, 20 - Math.floor(i / 2) * 12); buildings.push(b); }
const billboard = B(8, 4, 0.4, M('#ffeb3b', { emissive: '#ffd600', emissiveIntensity: 0.5 }), SCT - 14, 22, -6);
function makeCar(color) { const g = new THREE.Group(); B(3.2, 1.2, 6, M(color, { metalness: 0.4, roughness: 0.3 }), 0, 1.0, 0, g); B(2.8, 1.0, 3, M('#90caf9', { metalness: 0.3, roughness: 0.1 }), 0, 2.1, -0.3, g);
  for (const [x, z] of [[-1.6, 2], [1.6, 2], [-1.6, -2], [1.6, -2]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 12), M('#212121')); w.rotation.z = Math.PI / 2; w.position.set(x, 0.55, z); g.add(w); }
  scene.add(g); return g; }
const car = makeCar('#e53935'); const carLights = [B(0.6, 0.3, 0.1, M('#ffab00', { emissive: '#ffab00', emissiveIntensity: 0 }), -1.1, 1.2, 3.02, car), B(0.6, 0.3, 0.1, M('#ffab00', { emissive: '#ffab00', emissiveIntensity: 0 }), 1.1, 1.2, 3.02, car)];
const truck = new THREE.Group(); scene.add(truck); B(4, 4, 8, M('#f8bbd0'), 0, 2.4, 0, truck); { const c = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.8, 8), M('#ffe0b2')); c.position.set(0, 5.4, 0); truck.add(c); const s = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), M('#f48fb1')); s.position.set(0, 6.4, 0); truck.add(s); }
// ---------- giant robot
const robot = new THREE.Group(); scene.add(robot);
const rBody = new THREE.Group(); robot.add(rBody);
const rM = M('#90a4ae', { metalness: 0.7, roughness: 0.35 }), rD = M('#546e7a', { metalness: 0.7, roughness: 0.4 });
const rLegs = [-1, 1].map(s => { const j = new THREE.Group(); j.position.set(s * 2.6, 10, 0); rBody.add(j); B(3, 10, 3, rD, 0, -5, 0, j); B(4, 1.5, 5, rM, 0, -9.6, 0.6, j); return j; });
B(10, 8, 6, rM, 0, 14, 0, rBody); const rCore = B(2.4, 2.4, 0.3, M('#ffeb3b', { emissive: '#ffc400', emissiveIntensity: 2 }), 0, 14.5, 3.1, rBody);
const rArms = [-1, 1].map(s => { const j = new THREE.Group(); j.position.set(s * 6.2, 17, 0); rBody.add(j); B(2.4, 8, 2.4, rD, 0, -4, 0, j); const hand = B(3.2, 2.6, 3.2, rM, 0, -9, 0, j); j.userData.hand = hand; return j; });
const rHead = new THREE.Group(); rHead.position.set(0, 18, 0); rBody.add(rHead);
B(5.5, 4.2, 4.6, rM, 0, 2.1, 0, rHead);
const rEyeMat = M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 3 });
const rEyes = [-1, 1].map(s => B(1.2, 0.7, 0.2, rEyeMat, s * 1.3, 2.4, 2.35, rHead));
const rSpeaker = B(2.6, 0.8, 0.2, M('#263238'), 0, 1.0, 2.35, rHead);
B(0.25, 2, 0.25, rD, 0, 5.2, 0, rHead); const rTip = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 2 })); rTip.position.set(0, 6.4, 0); rHead.add(rTip);
const hatch = new THREE.Group(); hatch.position.set(0, 4.2, -1.6); rHead.add(hatch); B(3, 0.25, 3.2, rD, 0, 0, 1.6, hatch);
const cockpitGlass = B(2.8, 2.6, 2.8, new THREE.MeshStandardMaterial({ color: '#80d8ff', transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false }), 0, 5.4, 0, rHead);
const cockpitLight = new THREE.PointLight('#ffffff', 0, 8); cockpitLight.position.set(0, 6.5, 2.5); rHead.add(cockpitLight);
const robotLight = new THREE.PointLight('#ff1744', 0, 40); robotLight.position.set(0, 20, 6); rBody.add(robotLight);
// ---------- hero props
const cape = new THREE.Group(); bobo.userData.body.add(cape); cape.position.set(0, 4.0, -0.55);
const capeSegs = []; { let parent = cape; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.y = i ? -0.85 : 0; parent.add(g); B(2.1, 0.9, 0.08, M('#d32f2f'), 0, -0.45, 0, g); capeSegs.push(g); parent = g; } }
cape.visible = false;
const mask = B(1.56, 0.42, 0.06, M('#1a237e'), 0, 0.95, 0.79, bobo.userData.neck); mask.visible = false;
const rCape = B(0.9, 0.9, 0.06, M('#d32f2f')); reesha.userData.body.add(rCape); rCape.position.set(0, 1.4, -0.4); rCape.rotation.x = 0.4; rCape.visible = false;
const lasers = [0, 1].map(() => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 8), M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 4 })); b.visible = false; scene.add(b); return b; });
const speedLines = []; for (let i = 0; i < 26; i++) { const s = B(0.06, 0.06, 4, M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.5, transparent: true, opacity: 0.7 })); s.castShadow = false; s.visible = false; speedLines.push(s); }
const mathTex = ['7×8', '12−9', '½', '2+2', '9÷3', '¾'].map(txt => canvasTex(256, 128, (g) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, 256, 128); g.font = 'bold 96px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#4a148c'; g.strokeText(txt, 128, 98); g.fillStyle = '#ffeb3b'; g.fillText(txt, 128, 98); }));
const mathPlanes = []; for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.5), new THREE.MeshStandardMaterial({ map: mathTex[i % 6], transparent: true, emissive: '#ffeb3b', emissiveMap: mathTex[i % 6], emissiveIntensity: 1.2, side: THREE.DoubleSide })); m.visible = false; scene.add(m); mathPlanes.push(m); }
const bigMath = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), new THREE.MeshStandardMaterial({ map: mathTex[3], transparent: true, emissive: '#ffeb3b', emissiveMap: mathTex[3], emissiveIntensity: 1.4, side: THREE.DoubleSide })); scene.add(bigMath);
const crowd = [kids[0], kids[1], kids[2], kids[3], mom, dad];
ALL.push(meteor, pillow, sock1, sock2, pigeon, toast, car, truck, robot, bigMath);

function setOpacity(obj, a) { obj.traverse(o => { if (o.material) { const m = o.material; if (m.userData.origT === undefined) { m.userData.origT = m.transparent; m.userData.origO = m.opacity; } m.transparent = a < 1 ? true : m.userData.origT; m.opacity = a < 1 ? a : m.userData.origO; } }); }
function costume(on = true) { cape.visible = on; mask.visible = on; }
function capeWave(T, speed = 1) { capeSegs.forEach((g, i) => g.rotation.x = (i ? 0.15 : 0.3) * speed + Math.sin(T * 8 - i) * 0.12 * speed); }
function flyPose(T, o = {}) { const u = bobo.userData; animateAvatar(bobo, T, { expr: o.expr || 'smug' }); bobo.rotation.x = -1.25; u.armR.rotation.x = -3.0; u.armL.rotation.x = -0.2; u.legL.rotation.x = 0.15; u.legR.rotation.x = -0.1; capeWave(T, 2.2); }
function hover(T, o = {}) { animateAvatar(bobo, T, { expr: o.expr || 'smug', jump: Math.sin(T * 2) * 0.2 }); capeWave(T, 0.8); }
function laserFrom(target) { [-1, 1].forEach((s, i) => { const eye = bobo.userData.neck.localToWorld(V(s * 0.32, 1.0, 0.85)); const L = lasers[i]; L.visible = true; const d = target.clone().sub(eye); L.position.copy(eye).add(d.clone().multiplyScalar(0.5)); L.scale.set(1, d.length(), 1); L.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }); }
function speed(cx, cy, cz, T, dir = V(0, 0, 1)) { speedLines.forEach((s, i) => { s.visible = true; const ph = (T * 2.5 + i / speedLines.length) % 1; s.position.set(cx + ((i * 1.7) % 8) - 4, cy + ((i * 2.3) % 6) - 3, cz + (ph - 0.5) * 24 * dir.z); s.rotation.set(0, 0, 0); }); }
function robotAnim(T, { walk = 0, mega = 0, off = 0, arm = 0, hatchOpen = 0 } = {}) {
  rLegs.forEach((l, i) => l.rotation.x = Math.sin(T * 2 + i * Math.PI) * 0.35 * walk);
  rBody.position.y = Math.abs(Math.sin(T * 2)) * 0.6 * walk - off * 5; rBody.rotation.x = off * 0.15;
  rArms.forEach((a, i) => { a.rotation.x = Math.sin(T * 2 + i) * 0.25 * walk; a.rotation.z = 0; });
  rArms[1].rotation.x += -arm * 1.2;
  rEyeMat.color.set(mega ? '#d500f9' : '#ff1744'); rEyeMat.emissive.set(mega ? '#d500f9' : '#ff1744'); rEyeMat.emissiveIntensity = off ? 0.05 : 3;
  rCore.material.emissiveIntensity = off ? 0.05 : 2; rTip.material.emissiveIntensity = off ? 0 : 2 * (Math.sin(T * 6) > 0 ? 1 : 0.2);
  hatch.rotation.x = -1.9 * hatchOpen; robotLight.intensity = off ? 0 : 40;
}
function cityEnv(o = {}) { env({ x: SCT, z: -10, bg: '#3b1a5a', fog: [60, 160], hemiC: '#d1b3ff', hemiI: 1.0, sunC: '#ffd6f5', sunI: 1.2, ...o }); }
function cityDay(o = {}) { env({ x: SCT, z: -10, bg: '#8fd0ff', fog: [70, 180], hemiI: 1.6, sunI: 1.8, ...o }); }
function placeTeacherInCockpit(expr = 'angry', T = 0) { robot.updateMatrixWorld(true); teacher.visible = true; teacher.scale.setScalar(0.42 * robot.scale.x); const p = rHead.localToWorld(V(0, 4.15, 0)); teacher.position.copy(p); teacher.rotation.y = robot.rotation.y; animateAvatar(teacher, T, { expr }); }
const HC = (p, l, fov = 40) => rig(p, l, fov);

const SHOTSH = {
  h_yard(t, T, d, L) { env({ x: SY, z: -4, bg: '#0a0f24', hemiC: '#8fa8ff', hemiI: 0.7, sunC: '#aab8ff', sunI: 0.8 }); show(bobo, reesha, meteor);
    meteor.position.set(SY, 0.65, -4); meteorLight.position.set(SY, 2, -4); meteorLight.intensity = L.i === 1 ? 0 : 30; meteor.visible = L.i !== 1;
    bobo.position.set(SY - 1.5, 0, -1.2); bobo.rotation.y = 0.45; animateAvatar(bobo, T, { expr: L.i === 1 ? 'smug' : 'happy' }); if (L.i !== 1) bobo.userData.armR.rotation.x = -1.3;
    reesha.position.set(SY + 1.6, 0, -1); reesha.rotation.y = -2.3; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared' });
    if (L.i !== 1) { show(mom); mom.position.set(SY - 7, 0, 7.6); mom.rotation.y = 0.6; animateAvatar(mom, T, { expr: 'angry' }); mom.userData.armR.rotation.x = -1.4; }
    return { wide: HC(V(SY + 2, 4.5, 9), V(SY - 1, 2.5, -2), 42), close: HC(V(SY + 0.5, 4.4, 4.5), V(SY - 1.2, 4, -1.2), 34) }; },
  h_meteor(t, T, d) { env({ x: SY, z: -4, bg: '#0a0f24', hemiC: '#8fa8ff', hemiI: 0.6, sunI: 0.6 }); show(meteor);
    const k = Math.min(1, t / (d * 0.45)); meteor.position.set(SY + lerp(18, 0, k), lerp(30, 0.65, k), -4 + lerp(-20, 0, k)); meteor.rotation.set(T * 4, T * 3, 0); meteor.scale.setScalar(k < 1 ? 2.5 : 1);
    meteorLight.position.copy(meteor.position); meteorLight.intensity = 40 + (k >= 1 && t < d * 0.6 ? 200 : 0);
    sparkle(meteor.position.x, meteor.position.z, T, 26, 1.5, 3);
    return { wide: HC(V(SY + 3, 5, 14), V(SY + 3, 8, -6), 50), close: HC(V(SY + 1, 2.5, 4), V(SY, 1, -4), 38) }; },
  h_zap(t, T, d, L) { env({ x: SY, z: -4, bg: '#0a0f24', hemiC: '#b39ddb', hemiI: 0.8, sunI: 0.7 }); show(bobo, reesha, meteor); meteor.position.set(SY, 0.65, -4); meteorLight.position.set(SY, 2, -4); meteorLight.intensity = 60 + Math.sin(T * 40) * 30;
    bobo.position.set(SY - 0.9, 0, -2.6); bobo.rotation.y = 0.6; animateAvatar(bobo, T, { expr: L.i === 6 ? 'sleepy' : 'shocked', scare: L.fx === 'shake' ? 1 : 0 }); bobo.userData.armR.rotation.x = -1.0;
    if (L.i === 6) { bobo.rotation.x = -Math.PI / 2 * ease((t - d * 0.5) / 0.4); bobo.position.y = 0.4 * ease((t - d * 0.5) / 0.4); }
    bolts.forEach((b, i) => { b.visible = L.fx === 'shake'; b.position.set(SY - 0.9 + Math.sin(i * 2.1 + T * 30) * 1.4, 1 + (i % 7) * 0.7, -2.6 + Math.cos(i * 1.7 + T * 25) * 1); b.rotation.z = Math.sin(T * 50 + i) * 1.2; });
    reesha.position.set(SY + 1.8, 0, -1.8); reesha.rotation.y = -2.2; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: L.fx === 'punch' ? 'shocked' : 'scared', scare: 1 });
    if (L.fx === 'punch') puffs.forEach((p, i) => { p.visible = true; const ph = (T * 0.8 + i / puffs.length) % 1; p.position.set(SY + 2.6 + ph * 0.4, 1.4 + ph * 2.5, -0.6); p.scale.setScalar(0.4 + ph); p.material.opacity = 0.8 * (1 - ph); });
    return { wide: HC(V(SY + 2, 4.5, 7), V(SY, 2.5, -2.5), 42), close: L.fx === 'punch' ? HC(V(SY + 4, 2.4, 3.5), V(SY + 2, 1.5, -1.5), 34) : HC(V(SY + 0.5, 4.4, 3), V(SY - 0.9, 4.2, -2.6), 34) }; },
  h_morning(t, T, d, L) { env({ x: SET.bed, z: -3, bg: '#bcd4ff', hemiC: '#ffffff', hemiI: 1.6, sunC: '#fff2d6', sunI: 1.6 }); show(bobo, pillow, sock1, sock2, reesha);
    bobo.position.set(SET.bed - 1, 0, -1); animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'shocked' : 'sleepy' });
    pillow.position.set(SET.bed - 4, 3 + Math.sin(T * 2) * 0.4, -4); pillow.rotation.set(T * 0.5, T * 0.3, 0);
    sock1.position.set(SET.bed + 1.5, 5 + Math.sin(T * 2.4) * 0.5, -3); sock1.rotation.z = T; sock2.position.set(SET.bed + 2.6, 6 + Math.sin(T * 1.8) * 0.5, -4); sock2.rotation.x = T;
    reesha.position.set(SET.bed + 1.2, 2.5 + Math.sin(T * 2) * 0.5, -1.5); reesha.rotation.set(0, -0.4, Math.sin(T) * 0.3); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'shocked' });
    return { wide: HC(V(SET.bed + 0.5, 5, 10), V(SET.bed, 3.5, -2), 42), close: HC(V(SET.bed - 0.4, 4.6, 6.5), V(SET.bed - 1, 4.4, -1), 32) }; },
  h_fly(t, T, d, L) { env({ x: SY, z: 2, bg: '#8fd0ff', hemiI: 1.6, sunI: 1.8 }); show(bobo); const hx = SY - 9, hz = 2;
    const up = L.fx === 'punch' || L.i === 10 ? 1 : ease(t / (d * 0.6)); bobo.position.set(hx, lerp(4, 11, up) + Math.sin(T * 2) * 0.2, hz); bobo.rotation.y = 0.3;
    animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'scared' : 'shocked' }); bobo.userData.armL.rotation.z = -2.5 + Math.sin(T * 10) * 0.4; bobo.userData.armR.rotation.z = 2.5 - Math.sin(T * 10) * 0.4;
    if (L.i === 10) { pigeon.visible = true; pigeon.position.set(hx, bobo.position.y + 6.6, hz); }
    if (L.fx === 'punch') { show(mom); mom.position.set(hx + 3, 0, hz + 8); mom.rotation.y = Math.PI * 0.9; animateAvatar(mom, T, { expr: 'angry' }); mom.userData.armR.rotation.x = -2.6; }
    if (up < 1) sparkle(hx, hz, T, 20, 3, 10);
    return { wide: HC(V(hx + 6, 6, hz + 20), V(hx, 9, hz), 44), close: HC(V(hx + 2, bobo.position.y + 4.5, hz + 8), V(hx, bobo.position.y + 4.3, hz), 34) }; },
  h_strength(t, T, d, L) { kitchenDay(); show(bobo); kTable.visible = false; bobo.position.set(SK + 4.5, 0, -2.5); bobo.rotation.y = -0.6; animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'shocked' : 'smug' });
    if (L.i === 11) { show(dad); dad.position.set(SK - 7, 0, -8); dad.rotation.y = 0.5; animateAvatar(dad, T, { expr: 'shocked', walk: t > d * 0.5 ? 1 : 0 }); dad.rotation.y = t > d * 0.5 ? Math.PI + 0.5 : 0.5; }
    if (L.fx !== 'punch' && L.i !== 11) { bobo.userData.armR.rotation.x = -3.0; fridgeG.position.set(SK + 4.6, 7.6 + Math.sin(T * 2) * 0.15, -2.4); fridgeG.rotation.set(0, 0.9, Math.sin(T * 3) * 0.05); }
    else { fridgeG.position.set(SK + 7.2, 7.4, -7.6); fridgeG.rotation.set(0, 0, Math.PI); }
    return { wide: HC(V(SK - 1, 7, 9), V(SK + 4, 5, -3), 46), close: HC(V(SK + 1.5, 6, 3.5), V(SK + 4.5, 6, -2.5), 40) }; },
  h_laser(t, T, d, L) { kitchenDay(); show(bobo, toast); bobo.position.set(SK - 2, 0, 5); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'smug' });
    toast.position.set(SK - 2, 2.75, 2.2); toast.material.color.set(t > 0.6 ? '#7a4a1e' : '#e6b673');
    if (L.fx === 'punch') { bobo.rotation.y = Math.PI / 2 + 0.6; laserFrom(V(SK + 9.5, 6, 1)); curtain.material.color.set(t > 0.5 ? '#2b1b0e' : '#7e57c2'); sparkle(SK + 9.4, 1, T, 22, 1.2, 8); }
    else laserFrom(toast.position.clone().add(V(0, 0.1, 0)));
    return { wide: HC(V(SK + 2.5, 6, -4), V(SK - 1, 3.8, 3), 42), close: L.fx === 'punch' ? HC(V(SK + 3, 6, 9), V(SK + 7, 5, 1), 40) : HC(V(SK - 1.3, 4.6, -3.5), V(SK - 2, 4.2, 5), 32) }; },
  h_invis(t, T, d, L) { kitchenDay(); show(reesha); kTable.visible = false; reesha.position.set(SK, 0, 1); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 0.6 });
    setOpacity(reesha, 0.15 + 0.85 * Math.max(0, Math.sin(T * 1.6)) ** 6); if (L.i === 15) { show(bigCookie); bigCookie.scale.setScalar(0.5); bigCookie.position.set(SK + 0.2, 1.2, 2); bigCookie.rotation.set(Math.PI / 2, 0, T); }
    return { wide: HC(V(SK + 1, 3, 9), V(SK, 1.5, 1), 36), close: HC(V(SK + 0.6, 2.2, 6), V(SK, 1.5, 1), 32) }; },
  h_proud(t, T, d, L) {
    if (HERO_EP === 4) { cityDay({ bg: '#ffb27a', hemiC: '#ffd6a0', sunC: '#ffb27a' }); show(bobo); costume(); bobo.position.set(SCT - 21, 22, 2); bobo.rotation.y = 0.5; hover(T, { expr: L.fx === 'punch' ? 'sad' : 'smug' }); proud(bobo);
      return { wide: HC(V(SCT - 14, 24, 18), V(SCT - 21, 25, 2), 44), close: HC(V(SCT - 18, 26.5, 9), V(SCT - 21, 26.5, 2), 34) }; }
    env({ x: SET.bed, z: -3, bg: '#bcd4ff', hemiI: 1.6, sunI: 1.6 }); show(bobo); bobo.position.set(SET.bed + 5, 0, -4.5); bobo.rotation.y = 0.35; animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'shocked' : 'smug' }); proud(bobo);
    if (L.fx === 'punch') { bobo.rotation.y = 0.2; bobo.userData.body.rotation.x = t < 0.4 ? -0.3 : 0; sparkle(SET.bed + 5, -3, T, 10, 1, 6); }
    return { wide: HC(V(SET.bed + 1, 5, 3), V(SET.bed + 5, 4, -7), 40), close: HC(V(SET.bed + 3, 4.8, 0), V(SET.bed + 5, 4.6, -6), 34) }; },
  h_city_purple(t, T, d) { cityEnv(); show(robot); robot.position.set(SCT, 0, -70 + (t / d) * 10); robot.rotation.y = 0; robotAnim(T, { walk: 1 });
    return { wide: HC(V(SCT + 4, 3, 30), V(SCT, 14, -50), 46), close: HC(V(SCT + 2, 5, 0), V(SCT, 18, -60), 40) }; },
  h_robot(t, T, d, L) { cityEnv(); show(robot); robot.position.set(SCT, 0, -30); robotAnim(T, { walk: 0.3, hatchOpen: L.i === 12 || L.i === 11 ? ease(t / d) : 0 });
    if (L.i >= 11) placeTeacherInCockpit('smug', T);
    return { wide: HC(V(SCT + 6, 2, 8), V(SCT, 16, -30), 48), close: HC(V(SCT + 2, 18, -12), V(SCT, 20.5, -30), 38) }; },
  h_costume(t, T, d, L) { env({ x: SET.bed, z: -3, bg: '#bcd4ff', hemiI: 1.6, sunI: 1.6 }); show(bobo, reesha); costume(L.i > 5 || t > d * 0.4);
    bobo.position.set(SET.bed - 0.5, 0, -2); bobo.rotation.y = 0.2; animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'smug' : 'happy' }); proud(bobo); capeWave(T, 0.8);
    reesha.position.set(SET.bed + 2, 0, -1.4); reesha.rotation.y = -0.4; reesha.userData.cap.visible = false; rCape.visible = L.i === 8; animateFox(reesha, T, { expr: L.fx === 'punch' ? 'laugh' : 'happy' });
    return { wide: HC(V(SET.bed + 1, 4.5, 10), V(SET.bed + 0.5, 3.5, -2), 40), close: HC(V(SET.bed + 0.1, 4.8, 5.5), V(SET.bed - 0.5, 4.6, -2), 32) }; },
  h_fly_city(t, T, d, L) { cityEnv(); show(bobo, robot); costume(); robot.position.set(SCT, 0, -60); robotAnim(T, { walk: 0.6 });
    const z = 20 - (t / d) * 25; bobo.position.set(SCT - 3, 16 + Math.sin(T * 2) * 0.5, z); bobo.rotation.y = Math.PI; flyPose(T, { expr: 'smug' }); speed(SCT - 3, 17, z, T);
    if (L.i === 9) { pigeon.visible = true; pigeon.position.set(SCT - 1.2, 17.5, z - 2); }
    return { wide: HC(V(SCT + 6, 14, z + 14), V(SCT - 3, 16, z - 4), 46), close: HC(V(SCT + 4, 19, z - 11), V(SCT - 3, 16.5, z), 40) }; },
  h_laser_robot(t, T, d, L) { cityEnv(); show(bobo, robot); costume(); robot.position.set(SCT, 0, -30); robotAnim(T, { walk: 0.2 }); if (L.fx === 'punch') rArms[0].rotation.x = -2.6, rArms[0].rotation.z = -0.3;
    bobo.position.set(SCT - 4, 14, -6); bobo.rotation.y = Math.PI + 0.15; hover(T, { expr: 'angry' }); laserFrom(V(SCT, 14.5, -27)); sparkle(SCT, -27, T, 20, 2, 3);
    return { wide: HC(V(SCT + 8, 10, 8), V(SCT - 1, 15, -20), 46), close: HC(V(SCT - 10, 18, -13), V(SCT - 4, 17.5, -6), 40) }; },
  h_cockpit(t, T, d, L) { cityEnv(HERO_EP === 4 ? { bg: '#8fd0ff', hemiI: 1.5 } : {}); show(robot); robot.position.set(SCT, HERO_EP === 4 ? -5 : 0, -30); robotAnim(T, { hatchOpen: 1, off: HERO_EP === 4 ? 1 : 0, mega: HERO_EP === 3 });
    placeTeacherInCockpit(HERO_EP === 4 ? 'cry' : (L.fx === 'punch' ? 'laugh' : 'angry'), T); cockpitLight.intensity = 25; rTip.visible = false; teacher.userData.armR.rotation.x = -2.4 + Math.sin(T * 12) * 0.4;
    const hp = rHead.localToWorld(V(0, 5.0, 0));
    return { wide: HC(V(hp.x + 4, hp.y + 1, hp.z + 14), hp, 40), close: HC(V(hp.x + 1, hp.y + 0.8, hp.z + 9), hp, 26) }; },
  h_grab(t, T, d, L) { cityEnv(); show(robot, reesha, bobo); costume(); robot.position.set(SCT, 0, -30); robotAnim(T, { arm: 1 });
    const hand = rArms[1].userData.hand.getWorldPosition(V(0, 0, 0)); reesha.position.set(hand.x, hand.y + 1.3, hand.z + 1.2); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 }); setOpacity(reesha, HERO_EP === 2 && L.i === 14 ? 0.3 : 0.9);
    bobo.position.set(SCT - 5, 12, -10); bobo.rotation.y = Math.PI + 0.3; hover(T, { expr: 'angry' });
    return { wide: HC(V(SCT - 2, 8, 14), V(SCT + 2, 15, -25), 46), close: HC(V(hand.x - 3, hand.y + 2, hand.z + 9), V(hand.x, hand.y + 1, hand.z), 36) }; },
  h_angry(t, T, d, L) { cityEnv(); show(bobo, robot); costume(); robot.position.set(SCT, 0, -45); robot.scale.setScalar(HERO_EP >= 3 ? 1.5 : 1); robotAnim(T, { mega: HERO_EP >= 3 });
    bobo.position.set(SCT - 2, 12, 0); bobo.rotation.y = 0.1; hover(T, { expr: HERO_EP === 3 ? 'scared' : 'angry' });
    if (L.fx === 'punch') { [-1, 1].forEach((s, i) => { const eye = bobo.userData.neck.localToWorld(V(s * 0.32, 1.0, 0.85)); lasers[i].visible = true; lasers[i].position.copy(eye); lasers[i].scale.set(2.5, 0.3, 2.5); }); }
    return { wide: HC(V(SCT, 14, 12), V(SCT - 2, 15, 0), 40), close: HC(V(SCT - 1.5, 16.6, 7.5), V(SCT - 2, 16.6, 0), 32) }; },
  h_math(t, T, d, L) { cityEnv(); show(robot, bobo); costume(); robot.position.set(SCT, 0, -40); robot.scale.setScalar(HERO_EP === 4 ? 1.5 : 1); robotAnim(T, { mega: HERO_EP === 4 });
    bobo.position.set(SCT - 2, 13, -4); bobo.rotation.y = 0.3; hover(T, { expr: 'shocked' });
    if (HERO_EP === 4) { bigMath.visible = true; const k = ease(t / d); bigMath.position.set(SCT, 22 - k * 6, -34 + k * 22); bigMath.rotation.set(0, 0, Math.sin(T * 2) * 0.05); }
    else mathPlanes.forEach((m, i) => { m.visible = true; const ph = (t * 0.7 + i / mathPlanes.length) % 1; m.position.set(SCT + Math.sin(i * 2.3) * 6, 20 - ph * 6 + Math.cos(i) * 3, -36 + ph * 40); m.rotation.set(0, Math.sin(T + i) * 0.4, Math.sin(T * 3 + i) * 0.3); });
    return { wide: HC(V(SCT + 8, 9, 14), V(SCT, 17, -20), 50), close: HC(V(SCT + 2, 16, 4), V(SCT - 2, 16.5, -4), 40) }; },
  h_dodge(t, T, d, L) { cityEnv(); show(bobo); costume(); bobo.position.set(SCT - 2, 13, -4); bobo.rotation.set(0, Math.sin(T * 9) * 0.8, Math.sin(T * 6) * 0.4); hover(T, { expr: L.fx === 'punch' ? 'sleepy' : 'shocked' });
    mathPlanes.forEach((m, i) => { m.visible = true; const ph = (t * 1.2 + i / mathPlanes.length) % 1; m.position.set(SCT - 2 + Math.sin(i * 2.3) * 3, 16 + Math.cos(i * 1.7) * 2 - (L.fx === 'punch' ? ph * 6 : 0), -20 + ph * 28); m.rotation.set(0, T + i, 0); });
    if (L.fx === 'punch') sparkle(SCT - 2, -4, T, 16, 1.2, 4);
    return { wide: HC(V(SCT + 6, 14, 10), V(SCT - 2, 16, -4), 44), close: HC(V(SCT - 1.5, 17, 4), V(SCT - 2, 17, -4), 34) }; },
  h_lift_robot(t, T, d, L) { cityEnv(); show(robot, bobo, ...crowd); costume(); robot.position.set(SCT, 0, -30); robotAnim(T, {}); const k = ease(t / d); robot.rotation.z = 0.3 * k; robot.position.y = 3 * k;
    bobo.position.set(SCT + 3, 0, -25.5); bobo.rotation.y = 0.2; animateAvatar(bobo, T, { expr: 'angry' }); bobo.userData.armL.rotation.x = -3.0; bobo.userData.armR.rotation.x = -3.0; capeWave(T, 0.6);
    placeTeacherInCockpit('scared', T);
    crowd.forEach((c, i) => { c.position.set(SCT - 14 + i * 1.6, 0.4, -8 + (i % 2) * 1.5); c.rotation.y = 2.4; animateAvatar(c, T + i, { expr: 'laugh', jump: Math.abs(Math.sin(T * 6 + i)) * 0.5 }); c.userData.armL.rotation.z = -2.5; c.userData.armR.rotation.z = 2.5; });
    return { wide: HC(V(SCT - 8, 6, 6), V(SCT, 10, -28), 50), close: HC(V(SCT + 8, 6, -13), V(SCT + 3, 6, -25.5), 42) }; },
  h_bite(t, T, d, L) { cityEnv(); show(robot, reesha); robot.position.set(SCT, 0, -30); robotAnim(T, { arm: 1 }); rArms[1].rotation.z = Math.sin(T * 30) * 0.08;
    const hand = rArms[1].userData.hand.getWorldPosition(V(0, 0, 0)); const fall = L.fx === 'shake' ? ease(t / d) : 0;
    reesha.position.set(hand.x, hand.y + 1.3 - fall * 10, hand.z + 1.2); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: L.fx === 'shake' ? 'scared' : 'angry', scare: fall > 0 ? 1 : 0 }); reesha.userData.neck.rotation.x = 0.5;
    return { wide: HC(V(hand.x - 4, hand.y + 2, hand.z + 14), V(hand.x, hand.y - 2, hand.z), 44), close: HC(V(hand.x - 2, hand.y + 2, hand.z + 7), V(hand.x, hand.y + 1, hand.z), 34) }; },
  h_catch(t, T, d, L) { cityEnv(); show(bobo, reesha, car); costume(); car.position.set(SCT + 5, 0, -8); car.scale.set(1, L.fx === 'punch' ? 0.75 : 1, 1); carLights.forEach(l => l.material.emissiveIntensity = L.fx === 'punch' && Math.sin(T * 12) > 0 ? 3 : 0);
    const k = L.fx === 'punch' ? 1 : ease(t / d); bobo.position.set(SCT + 5, lerp(12, 2.6, k), lerp(-14, -8, k)); bobo.rotation.y = 0.4; animateAvatar(bobo, T, { expr: 'laugh' }); capeWave(T, 1.2);
    bobo.userData.armL.rotation.x = -1.2; bobo.userData.armR.rotation.x = -1.2; reesha.scale.setScalar(0.6); reesha.position.copy(bobo.position).add(V(0.2, 3.0, 1.0)); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: L.i === 13 ? 'smug' : 'happy' });
    return { wide: HC(V(SCT + 10, 5, 8), V(SCT + 5, 3.5, -8), 44), close: HC(V(SCT + 9, 7, 3), V(SCT + 5, 5, -8), 42) }; },
  h_mega(t, T, d, L) { cityEnv({ bg: '#2a0b3d' }); show(robot, truck); const grow = HERO_EP === 3 && L.fx === 'shake' ? ease(t / d) : 1; robot.scale.setScalar(1 + 0.5 * grow); robot.position.set(SCT, 0, -40); robotAnim(T, { walk: 0.8, mega: grow > 0.5 });
    truck.position.set(SCT + 8, 0, -12); truck.rotation.set(0, 0.4, HERO_EP === 4 ? 1.2 : 0);
    return { wide: HC(V(SCT - 6, 3, 18), V(SCT, 20, -40), 52), close: HC(V(SCT - 2, 10, -6), V(SCT, 30, -38), 44) }; },
  h_team(t, T, d, L) { cityEnv(); show(ghost, monster, king, bobo); costume(); scene.attach(cat); cat.visible = true;
    const k = ease(t / d); ghost.scale.setScalar(1.3); ghost.position.set(SCT - 6, 0.4 + Math.sin(T * 2) * 0.3, lerp(14, 4, k)); ghost.rotation.y = Math.PI; animateAvatar(ghost, T, { expr: 'angry' });
    monster.scale.setScalar(0.8); monster.position.set(SCT + 1, 0, lerp(18, 6, k)); monster.rotation.y = Math.PI; monsterAnim(T, { walk: 1, jawOpen: 0.2 });
    cat.scale.setScalar(0.7); cat.position.set(SCT + 1, 6.1 + mBody.position.y * 0.8, monster.position.z); cat.rotation.set(0, Math.PI, 0); animateFox(cat, T, { expr: 'smug' });
    king.position.set(SCT + 7, 0, lerp(16, 5, k)); king.rotation.y = Math.PI; animFood(king, T, { expr: 'angry', hop: 0.2 });
    bobo.position.set(SCT - 1.5, 4, -3); bobo.rotation.y = Math.PI; hover(T, { expr: 'laugh' }); proud(bobo);
    return { wide: HC(V(SCT + 1, 7, -22), V(SCT, 4, 6), 50), close: HC(V(SCT - 2, 7, -13), V(SCT - 1, 5, 3), 46) }; },
  h_team_attack(t, T, d, L) { cityEnv(); show(robot, ghost, monster, king); robot.position.set(SCT, 0, -30); robot.scale.setScalar(1.5); robotAnim(T, { mega: 1 }); robot.rotation.z = Math.sin(T * 6) * 0.05;
    ghost.scale.setScalar(1.3); ghost.position.set(SCT - 2, 26, -24); ghost.rotation.y = Math.PI; animateAvatar(ghost, T, { expr: 'laugh' }); ghost.userData.armL.rotation.x = -2.6; ghost.userData.armR.rotation.x = -2.6;
    sparkle(SCT, -26, T, 30, 4, 4); sparkles.forEach(s => { s.position.y += 26; s.material.emissive.set('#76ff03'); });
    monster.scale.setScalar(0.8); monster.position.set(SCT - 6, 0, -26); monster.rotation.y = Math.PI / 2; monsterAnim(T, { jawOpen: 0.5 + Math.sin(T * 14) * 0.4 });
    king.position.set(SCT + 6 - (t % 1.2) * 2, 0, -24); king.userData.body.rotation.x = T * 4; king.userData.face.userData.set('angry', 0);
    if (L.fx === 'punch') { show(chair); scene.attach(cat); cat.visible = true; cat.scale.setScalar(0.9); cat.position.set(SCT - 9, 0.3, -8); cat.rotation.set(0, 0.6, 0); animateFox(cat, T, { expr: 'smug' }); }
    return { wide: HC(V(SCT - 10, 6, 10), V(SCT, 14, -28), 52), close: L.fx === 'punch' ? HC(V(SCT - 7, 2.2, -2), V(SCT - 9, 1.4, -8), 34) : HC(V(SCT + 10, 6, 6), V(SCT, 14, -28), 50) }; },
  h_think(t, T, d, L) { cityEnv(); show(bobo); costume(); bobo.position.set(SCT - 2, 12, 0); bobo.rotation.y = 0.1; hover(T, { expr: L.fx === 'punch' ? 'laugh' : 'sad' });
    if (L.fx === 'punch') { bobo.userData.armL.rotation.z = -2.6; bobo.userData.armR.rotation.z = 2.6; sparkle(SCT - 2, 0, T, 24, 3, 20); }
    else puffs.forEach((p, i) => { p.visible = true; const ph = (T * 0.8 + i / puffs.length) % 1; const s = i % 2 ? 1 : -1; p.position.set(SCT - 2 + s * (0.95 + ph * 0.6), 16 + ph * 2.5, 0); p.scale.setScalar(0.5 + ph * 1.2); p.material.opacity = 0.85 * (1 - ph); });
    return { wide: HC(V(SCT - 1, 15.5, 11), V(SCT - 2, 15.5, 0), 38), close: HC(V(SCT - 1.6, 16.6, 7.5), V(SCT - 2, 16.6, 0), 32) }; },
  h_robot_off(t, T, d) { cityEnv({ bg: '#5a3a7a' }); show(robot); robot.position.set(SCT, 0, -32); robot.scale.setScalar(1.5); const k = ease(t / d); robotAnim(T, { off: k > 0.2 ? 1 : 0 });
    rBody.position.y = -6 * k; rLegs.forEach(l => l.rotation.x = -1.4 * k); rArms.forEach(a => a.rotation.x = 0.3 * k);
    return { wide: HC(V(SCT + 6, 4, 16), V(SCT, 16, -32), 52), close: HC(V(SCT + 2, 18, -6), V(SCT, 26 - 8 * k, -32), 42) }; },
  h_party(t, T, d, L) { cityDay(); show(robot, bobo, reesha, ghost, monster, king, ...crowd); costume(); robot.position.set(SCT, -6, -40); robot.scale.setScalar(1.5); robotAnim(T, { off: 1 }); rBody.position.y = -6;
    rArms.forEach((a, i) => { a.rotation.x = -1.6; a.rotation.z = (i ? -1 : 1) * (0.4 + Math.abs(Math.sin(T * 5)) * 0.4); }); rEyeMat.emissiveIntensity = 2; rEyeMat.color.set('#00e676'); rEyeMat.emissive.set('#00e676');
    bobo.position.set(SCT, 6, -4); hover(T, { expr: 'laugh' }); bobo.userData.armL.rotation.z = -2.6; bobo.userData.armR.rotation.z = 2.6;
    reesha.position.set(SCT + 2, 0, 0); reesha.userData.cap.visible = true; setOpacity(reesha, L.i === 16 ? 0.25 : 1); animateFox(reesha, T, { expr: 'laugh', jump: Math.abs(Math.sin(T * 7)) * 0.7 });
    ghost.scale.setScalar(1.2); ghost.position.set(SCT - 6, 0.4, -6); animateAvatar(ghost, T, { expr: 'laugh' });
    monster.scale.setScalar(0.6); monster.position.set(SCT + 7, 0, -8); monster.rotation.y = -0.4; monsterAnim(T, { happy: 1, jawOpen: 0.3 });
    king.position.set(SCT - 12, 0, -12); king.rotation.y = 0.6; animFood(king, T, { expr: 'laugh', hop: 0.3 });
    crowd.forEach((c, i) => { c.position.set(SCT - 5 + i * 2, 0.2, 3 + (i % 2) * 1.5); c.rotation.y = Math.PI; animateAvatar(c, T + i, { expr: 'laugh', jump: Math.abs(Math.sin(T * 6 + i)) * 0.5 }); c.userData.armL.rotation.z = -2.5; c.userData.armR.rotation.z = 2.5; });
    sparkle(SCT, -2, T, 40, 10, 14);
    return { wide: HC(V(SCT, 8, 22), V(SCT, 6, -8), 50), close: HC(V(SCT + 0.5, 10, 4), V(SCT, 10, -4), 36) }; },
};
