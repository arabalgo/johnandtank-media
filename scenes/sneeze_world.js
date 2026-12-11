// ===== "My brother sneezes like a TORNADO!" (test episode t03): close-up, face-first shots
// Loaded after town_base + town_sets + town_shots. Defines resetR() (driver calls it) and SHOTSN.
const SK = ST.kitchen, SPK = ST.park, SST = 0;

// ---------- extra cast variants (swapped in at the gag moment)
const dadBald = makeRbx({ skin: '#d9a07a', shirt: '#26a69a', shirtStyle: 'tee', pants: '#37474f', hairStyle: 'bald', face: { glasses: true } }); scene.add(dadBald);
const babyBobo = makeRbx({ shirt: '#2f7fd6', shirtStyle: 'cube', pants: '#26324f', hair: '#151515', hairStyle: 'spiky', scarf: '#d8262c', scale: 0.42 }); scene.add(babyBobo);
const mayorNoHat = makeRbx({ shirt: '#333a4d', shirtStyle: 'suit', sleeves: 'long', pants: '#222831', pantsStyle: 'plain', hairStyle: 'bald', face: { mustache: true } }); scene.add(mayorNoHat);
const mayorBare = makeRbx({ shirt: '#333a4d', shirtStyle: 'suit', sleeves: 'long', pants: '#222831', pantsStyle: 'plain', hairStyle: 'bald' }); scene.add(mayorBare);
const szCars = ['#e53935', '#1e88e5', '#fdd835'].map(c => { const car = makeCar(c); car.scale.setScalar(1.45); scene.add(car); return car; });
const EXTRA = [dadBald, babyBobo, mayorNoHat, mayorBare];
EXTRA.forEach(c => c.userData.s0 = c.scale.x);

// ---------- props
const szProps = [];
const SZ = (o) => { scene.add(o); szProps.push(o); return o; };
const hairPiece = SZ(new THREE.Group()); { const hm = M('#3e2723', { roughness: 0.7 });
  R(1.4, 0.35, 1.3, hm, 0, 0, 0, hairPiece, 0.1); for (let i = 0; i < 5; i++) { const c = mesh(new THREE.ConeGeometry(0.25, 0.6, 4), hm); c.position.set(-0.5 + i * 0.25, 0.4, (i % 2) * 0.3 - 0.15); hairPiece.add(c); } }
const flyHat = SZ(new THREE.Group()); { const hm = M('#222222', { roughness: 0.4 }); Cy(0.62, 0.62, 1.3, hm, 0, 0.65, 0, flyHat, 20); Cy(1.0, 1.0, 0.08, hm, 0, 0.04, 0, flyHat, 24); Cy(0.64, 0.64, 0.22, M('#b71c1c'), 0, 0.25, 0, flyHat, 20); }
const flyStache = SZ(new THREE.Group()); { const sm = M('#3b2a20', { roughness: 0.8 }); for (const s of [-1, 1]) { const b = R(0.5, 0.16, 0.12, sm, s * 0.26, 0, 0, flyStache, 0.06); b.rotation.z = s * 0.25; } }
const pepper = SZ(new THREE.Group()); { Cy(0.26, 0.3, 0.75, M('#f5f5f5', { roughness: 0.25 }), 0, 0.38, 0, pepper, 18); Cy(0.27, 0.27, 0.25, M('#9e9e9e', { metalness: 0.6, roughness: 0.3 }), 0, 0.88, 0, pepper, 18);
  const lab = canvasTex(128, 64, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#111'; g.font = 'bold 34px DejaVu Sans'; g.fillText('PEPPER', 4, 44); });
  const l = mesh(new THREE.CylinderGeometry(0.285, 0.31, 0.32, 18, 1, true), new THREE.MeshStandardMaterial({ map: lab })); l.position.y = 0.36; pepper.add(l); }
const noPepper = SZ(textSprite('NO PEPPER!', { w: 3.4, color: '#ffffff', bg: '#d32f2f' }));
const belt = SZ(new THREE.Group()); { const bm = M('#212121', { roughness: 0.6 }); const s = R(0.32, 3.2, 0.12, bm, 0, 0, 0, belt, 0.04); s.rotation.z = 0.75; R(0.5, 0.36, 0.16, M('#cfd8dc', { metalness: 0.7, roughness: 0.25 }), 0, 0, 0.06, belt, 0.06); }
const highChair = SZ(new THREE.Group()); { R(2.6, 0.4, 2.2, M('#8d6e63'), 0, 2.4, 0, highChair, 0.08); for (const [x, z] of [[-1, -0.8], [1, -0.8], [-1, 0.8], [1, 0.8]]) B(0.25, 2.4, 0.25, M('#6d4c41'), x, 1.2, z, highChair); R(2.6, 2.4, 0.3, M('#8d6e63'), 0, 3.8, -1, highChair, 0.08); }
const helmet = SZ(new THREE.Group()); { const hm = M('#e53935', { roughness: 0.25, metalness: 0.1 }); const h = mesh(new THREE.SphereGeometry(1.25, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), hm); helmet.add(h);
  const st = mesh(new THREE.TorusGeometry(1.26, 0.09, 6, 24), M('#ffffff')); st.rotation.x = Math.PI / 2; helmet.add(st); B(0.2, 0.25, 2.2, M('#ffffff'), 0, 0.95, 0, helmet); }
const medal = SZ(new THREE.Group()); { const rm = M('#1e88e5'); for (const s of [-1, 1]) { const r = B(0.22, 1.2, 0.05, rm, s * 0.25, 0.55, 0, medal); r.rotation.z = -s * 0.35; }
  const disc = Cy(0.38, 0.38, 0.1, M('#ffc107', { metalness: 0.8, roughness: 0.25, emissive: '#7a5200', emissiveIntensity: 0.3 }), 0, 0, 0.04, medal, 24); disc.rotation.x = Math.PI / 2; }
const moon = SZ(new THREE.Group()); { Sp(14, M('#f1f3f6', { emissive: '#cfd6e6', emissiveIntensity: 0.55, roughness: 1, flatShading: true }), 0, 0, 0, moon, 14);
  for (let i = 0; i < 7; i++) { const c = Sp(2 + hash(i) * 2.2, M('#c5cbd6', { roughness: 1 }), 0, 0, 0, moon, 8); const a = hash(i + 4) * 6.28, b = (hash(i + 9) - 0.5) * 1.6; c.position.set(Math.cos(a) * Math.cos(b) * 13.2, Math.sin(b) * 13.2, Math.abs(Math.sin(a)) * 12 + 2); c.scale.z = 0.35; c.lookAt(0, 0, 0); } }
const homework = []; for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.0), new THREE.MeshStandardMaterial({ map: canvasTex(64, 84, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 84); g.fillStyle = '#90caf9'; for (let k = 0; k < 7; k++) g.fillRect(6, 12 + k * 10, 52, 2); g.fillStyle = '#e53935'; g.font = 'bold 20px DejaVu Sans'; g.fillText(i % 3 ? 'A+' : 'F', 30, 30); }), side: THREE.DoubleSide })); SZ(p); homework.push(p); }
// sneeze blast: white puffs + speed streaks + leaves + pepper specks
const puffM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, depthWrite: false });
const puffs = []; for (let i = 0; i < 46; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + hash(i) * 0.45, 0), puffM.clone()); SZ(s); puffs.push(s); }
const streaks = []; for (let i = 0; i < 30; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(2.6 + hash(i) * 3, 0.06, 0.06), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75, depthWrite: false })); SZ(s); streaks.push(s); }
const leaves = []; for (let i = 0; i < 34; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.05, 0.25), M(['#43a047', '#7cb342', '#fbc02d', '#2e7d32'][i % 4])); SZ(l); leaves.push(l); }
const specks = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.045), M('#2b2b2b')); SZ(s); specks.push(s); }

function resetR() {
  szProps.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  EXTRA.forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.setScalar(c.userData.s0); });
  szCars.forEach(c => { c.visible = false; c.rotation.set(0, 0, 0); });
  noPepper.scale.set(3.4, 3.4 * noPepper.scale.y / Math.max(noPepper.scale.x, 1e-6), 1);
  moon.scale.setScalar(1);
  plates.forEach(p => p.visible = false);   // the big table plates block close-ups
}

// ---------- helpers
const FACE = 4.9;                                    // face height of a standing avatar
function mcu(x, z, { y = FACE, dist = 5.4, fov = 40, dx = 0, dy = -0.2, lookDy = -1.05 } = {}) { const D = dist * 1.4; return rig(V(x + dx, y + dy, z + D), V(x, y + lookDy, z), fov); }   // head + chest, room for captions
// head back while breathing in (k 0..1), then snap forward on the CHOO; call AFTER animRbx
function sneezeHead(av, t, tA, tC) {
  const u = av.userData;
  if (t < tA) return 'happy';
  if (t < tC) { const k = ease((t - tA) / (tC - tA)); u.neck.rotation.x = -0.5 * k; u.body.rotation.x = -0.12 * k; return 'shocked'; }
  const j = t - tC; const k = Math.exp(-j * 5);
  u.neck.rotation.x = 0.45 * k; u.body.rotation.x = 0.25 * k; u.body.position.z += 0.25 * k;
  return j < 0.45 ? 'sleepy' : 'smug';
}
// blast of puffs from (x,y,z) along direction dir (unit Vector3)
function blast(x, y, z, t, dir, len = 9, spread = 1) {
  const right = V(-dir.z, 0, dir.x).normalize();
  puffs.forEach((p, i) => { const s = t - hash(i) * 0.25; if (s < 0 || s > 0.9) { p.visible = false; return; }
    p.visible = true; const d = (s / 0.9) * len * (0.5 + hash(i + 2) * 0.7); const r = d * 0.28 * spread;
    p.position.set(x + dir.x * d + right.x * (hash(i + 5) - 0.5) * r * 2, y + (hash(i + 7) - 0.4) * r * 1.6 + dir.y * d, z + dir.z * d + right.z * (hash(i + 5) - 0.5) * r * 2);
    p.scale.setScalar(0.6 + s * 2.2); p.material.opacity = 0.9 * (1 - s / 0.9); });
}
// speed streaks crossing frame around a center (cx,cy,cz) moving along dir
function wind(cx, cy, cz, T, dir, power = 1, w = 7, h = 5) {
  const right = V(-dir.z, 0, dir.x).normalize();
  streaks.forEach((s, i) => { if (power <= 0.02) { s.visible = false; return; }
    s.visible = hash(i + 3) < power + 0.1; const ph = ((T * (2.2 + hash(i) * 1.5) + hash(i + 1)) % 1);
    const along = (ph - 0.5) * w * 3; const off = (hash(i + 9) - 0.5) * w;
    s.position.set(cx + dir.x * along + right.x * off * 0.3, cy + (hash(i + 11) - 0.5) * h, cz + dir.z * along + right.z * off * 0.3);
    s.lookAt(s.position.clone().add(right)); s.rotateY(Math.PI / 2); s.material.opacity = 0.7 * power; });
}
function leafStorm(cx, cy, cz, T, dir, power = 1, fall = 0) {
  leaves.forEach((l, i) => { if (power <= 0.02 && fall <= 0) { l.visible = false; return; } l.visible = true;
    const ph = ((T * (1.2 + hash(i) * 1.4) + hash(i + 4)) % 1);
    const along = (ph - 0.5) * 14 * power; const y = cy + (hash(i + 2) - 0.5) * 6 - fall * ph * 3;
    l.position.set(cx + dir.x * along + (hash(i + 6) - 0.5) * 4 * Math.abs(dir.z), y, cz + dir.z * along + (hash(i + 6) - 0.5) * 4 * Math.abs(dir.x));
    l.rotation.set(T * 7 + i, T * 5 + i * 2, T * 3); });
}
function flyAway(o, t, t0, from, vel, spin = 6) { if (t < t0) { o.position.copy(from); return; } const s = t - t0; o.position.set(from.x + vel.x * s, from.y + vel.y * s - 4 * s * s * (vel.g || 0), from.z + vel.z * s); o.rotation.set(s * spin, s * spin * 0.7, s * spin * 0.4); }
const standBob = (av) => { av.position.y = 0; };
const streetDay = (z = -8) => day(SST, z);
const parkDay = (z = 0) => day(SPK, z);
const kitchenLight = () => day(SK, 0, { sunOff: [10, 30, 40], sunI: 1.6, hemiI: 1.5 });

const SHOTSN = {
  // 1. Ah... AH-CHOO!  (Bobo, street, face fills the frame)
  s_hook(t, T, d) { streetDay(-8); const tC = d * 0.48;
    put(bobo, SST, 0, -8, 0); animRbx(bobo, T, { talk: t < tC ? 1 : 0 });
    const e = sneezeHead(bobo, t + d * 0.12, 0, tC + d * 0.12); bobo.userData.face.userData.set(e, 0, t < tC ? (Math.sin(T * 20) > 0 ? 1 : 0) : 0);
    if (t > tC) { blast(SST + 0.3, FACE - 0.6, -7.3, t - tC, V(0.75, -0.05, 0.65).normalize(), 7, 0.9); wind(SST, 4.5, -9, T, V(1, 0, 0), 1); leafStorm(SST, 4.5, -9.5, T, V(1, 0, 0), 1); }
    const m = mcu(SST, -8, { dist: 4.6 }); return { wide: m, close: mcu(SST, -8, { dist: 3.6 }), shake: m }; },
  // 2. My brother sneezes like a TORNADO.
  s_premise(t, T, d) { streetDay(-8); put(bobo, SST, 0, -8, 0); animRbx(bobo, T, { expr: 'smug' });
    const u = bobo.userData; u.armR.rotation.set(-2.2, 0, 0.5);   // wipes his nose
    wind(SST, 4.5, -8, T, V(1, 0, 0), 0.9 - t * 0.2); leafStorm(SST, 4.5, -9, T, V(1, 0, 0), 0.9);
    for (const [i, c] of [[0, parked[0]]]) { }
    return { wide: mcu(SST, -8, { dist: 6.2 }), close: mcu(SST, -8, { dist: 4.2 }) }; },
  // 3. baby sneeze blows Dad's hair off
  s_dad(t, T, d) { kitchenLight(); show(kTable); const x = SK + 2.4, tH = d * 0.2;
    const who = t < tH ? dad : dadBald; put(who, x, 0, -2.3, -0.15); animRbx(who, T, { expr: t < tH ? 'happy' : (t < d * 0.6 ? 'shocked' : 'sad') });
    put(babyBobo, x - 1.7, 3.85, -0.6, 0.6); animRbx(babyBobo, T, { sit: 1, expr: 'happy' });
    const eb = sneezeHead(babyBobo, t, 0, tH); babyBobo.userData.face.userData.set(eb, 0, 0); babyBobo.position.y = 3.85 + 0.65;
    if (t > tH) { blast(x - 1.5, 5.0, -0.5, t - tH, V(0.9, 0.15, -0.35).normalize(), 5, 0.8); }
    hairPiece.visible = true; flyAway(hairPiece, t, tH + 0.05, V(x, 5.62, -2.3), { x: 4, y: 7, z: -2, g: 1 }, 9);
    if (t < tH + 0.05) hairPiece.visible = false;
    return { wide: rig(V(x - 1.0, 5.0, 6.2), V(x - 0.9, 4.3, -1.5), 44), close: mcu(x, -2.3, { dist: 3.4, dy: 0.15, lookDy: -0.35 }) }; },
  // 4. Dad is still wearing the birthday cake
  s_cake(t, T, d) { kitchenLight(); show(kTable); const x = SK + 2.4;
    put(dadBald, x, 0, -2.3, 0); animRbx(dadBald, T, { expr: 'meh' });
    put(cupcake, x, 5.25, -2.3); cupcake.scale.setScalar(0.62); cupcake.rotation.z = 0.25 + Math.sin(T * 3) * 0.04;
    if (t < d * 0.35) { const k = ease(t / (d * 0.35)); cupcake.position.set(lerp(x - 6, x, k), lerp(4.2, 5.25, k) + Math.sin(k * Math.PI) * 1.5, -2.3); cupcake.rotation.set(k * 6, 0, k * 3); }
    return { wide: mcu(x, -2.3, { dist: 4.6, y: 5.2, dy: 0.15, lookDy: -0.3 }), close: mcu(x, -2.3, { dist: 3.6, y: 5.2, dy: 0.15, lookDy: -0.3 }) }; },
  // 5. Pepper is illegal in our house
  s_pepper(t, T, d) { kitchenLight(); show(kTable); const x = SK - 2.4;
    put(mom, x, 0, -2.3, 0); animRbx(mom, T, { expr: 'angry', talk: 1 });
    const u = mom.userData; u.armR.rotation.set(-2.6, 0, -0.2); u.armL.rotation.set(-1.4 + Math.sin(T * 14) * 0.35, 0, 0.3);
    put(pepper, 0, 0, 0); mom.userData.armR.updateWorldMatrix(true, false); const hp = V(0, -1.05, 0.15); u.armR.localToWorld(hp); pepper.position.copy(hp); pepper.scale.setScalar(0.95);
    noPepper.visible = true; noPepper.position.set(x + 0.4, 6.7 + Math.sin(T * 4) * 0.05, -3.2); noPepper.scale.setScalar(pop(t, 0.05) * 1) ; noPepper.scale.set(3.0 * pop(t, 0.05), 3.0 * pop(t, 0.05) * 0.32, 1);
    if (t > d * 0.5) noPepper.rotation.z = Math.sin((t - d * 0.5) * 30) * 0.08 * Math.exp(-(t - d * 0.5) * 4);
    return { wide: rig(V(x + 0.4, 4.9, 5.4), V(x + 0.4, 4.9, -2.3), 42), close: mcu(x, -2.3, { dist: 4.2 }) }; },
  // 6. Reesha wears a seatbelt at dinner
  s_seatbelt(t, T, d) { kitchenLight(); show(kTable); const x = SK;
    put(highChair, x, 0, -3.2); put(reesha, x, 2.6, -3.0, 0); animFoxRbx(reesha, T, { expr: 'scared' });
    reesha.rotation.z = Math.sin(T * 9) * 0.03;
    reesha.userData.body.updateWorldMatrix(true, false); const bp = V(0, 1.55, 1.2); reesha.userData.body.localToWorld(bp); put(belt, bp.x, bp.y, bp.z); belt.scale.setScalar(0.85);
    return { wide: rig(V(x, 5.0, 3.8), V(x, 4.4, -3), 40), close: rig(V(x, 4.9, 2.4), V(x, 4.6, -3), 40) }; },
  // 7. The neighbors' dog wears a helmet
  s_dog(t, T, d) { streetDay(-20); put(puppy, SST + 1.4, 0, -20, -Math.PI / 2); puppyAnim(T);
    puppy.userData.head.updateWorldMatrix(true, false); const hp = V(0, 0.55, 0); puppy.userData.head.localToWorld(hp); put(helmet, hp.x, hp.y, hp.z);
    const bk = t - d * 0.5; if (bk > 0) { helmet.rotation.z = Math.sin(bk * 40) * 0.25 * Math.exp(-bk * 5); }
    return { wide: rig(V(SST + 0.8, 4.4, -9.5), V(SST + 1.3, 3.4, -20), 42) }; },
  // 8. homework flies, kids give him a medal
  s_school(t, T, d) { parkDay(0); const tM = d * 0.5;
    put(bobo, SPK, 0, 0, 0); animRbx(bobo, T, { expr: t < tM ? 'smug' : 'laugh', cheer: t > tM ? 0.4 : 0 });
    put(girl, SPK - 2.6, 0, -2.5, 0.35); animRbx(girl, T, { expr: t < tM ? 'shocked' : 'laugh', cheer: t > tM ? 1 : 0 });
    put(kidRocket, SPK + 2.6, 0, -2.5, -0.35); animRbx(kidRocket, T, { expr: t < tM ? 'shocked' : 'laugh', cheer: t > tM ? 1 : 0 });
    homework.forEach((p, i) => { const s = t - hash(i) * 0.4; if (s < 0 || t > tM + 0.6) { p.visible = false; return; } p.visible = true;
      p.position.set(SPK - 6 + s * (9 + hash(i + 1) * 6), 2.5 + hash(i + 2) * 5 + s * 2, -1.5 + hash(i + 3) * 4); p.rotation.set(s * 6 + i, s * 4, s * 5); });
    if (t > tM) { bobo.userData.torso.updateWorldMatrix(true, false); const mp = V(0, 0.75, 0.68); bobo.userData.torso.localToWorld(mp); put(medal, mp.x, mp.y, mp.z); medal.scale.setScalar(pop(t, tM)); }
    if (t < tM) wind(SPK, 4.5, 0, T, V(1, 0, 0), 0.8);
    return { close: rig(V(SPK, 4.9, 8.6), V(SPK, 3.9, -1), 42), wide: mcu(SPK, 0, { dist: 5.4 }) }; },
  // 9. a kid at the park dared him to sniff pepper
  s_dare(t, T, d) { parkDay(-6); put(kidBoy, SPK, 0, -6, 0); animRbx(kidBoy, T, { expr: 'smug', talk: 1 });
    const u = kidBoy.userData; u.armR.rotation.set(-1.45, 0, 0); kidBoy.updateWorldMatrix(true, true); const hp = V(0, -1.05, 0.1); u.armR.localToWorld(hp); put(pepper, SPK + 0.95, FACE * 0.85 - 0.4, -5.2); pepper.rotation.z = Math.sin(T * 6) * 0.15; pepper.scale.setScalar(0.9); u.armR.rotation.set(-2.0, 0, -0.25);
    const fy = FACE * 0.85; return { wide: mcu(SPK, -6, { y: fy, dist: 5.0 }), close: mcu(SPK, -6, { y: fy, dist: 3.8 }) }; },
  // 10. So my brother took one BIG sniff
  s_sniff(t, T, d) { parkDay(0); put(bobo, SPK, 0, 0, 0); animRbx(bobo, T, { expr: t < d * 0.4 ? 'smug' : 'shocked' });
    const k = ease((t - d * 0.4) / (d * 0.4)); bobo.userData.neck.rotation.x = 0.15 * (1 - k) - 0.3 * k;
    put(pepper, SPK + 0.75, FACE - 0.75, 1.0); pepper.rotation.set(2.6, 0, 0.3); pepper.scale.setScalar(0.55);
    specks.forEach((s, i) => { const p = ((T * 1.5 + hash(i)) % 1); s.visible = t > d * 0.3; s.position.set(SPK + 0.5 - p * 0.5 + (hash(i + 1) - 0.5) * 0.4, FACE - 1.0 + p * 0.7 + (hash(i + 2) - 0.5) * 0.3, 1.5 - p * 0.8); });
    return { close: mcu(SPK, 0, { dist: 3.4, dx: 0.4 }), wide: mcu(SPK, 0, { dist: 4.4 }) }; },
  // 11. Everyone in the park ran for their lives
  s_run(t, T, d) { parkDay(0); put(bobo, SPK, 0, -6, 0); animRbx(bobo, T, { expr: 'shocked' }); bobo.userData.neck.rotation.x = -0.3;
    [[girl, -1, 0.3], [kidRocket, 1, -0.2], [kidCastle, -1, 0.9], [dad, 1, 0.6]].forEach(([c, s, o], i) => { const run = t * 7 + o * 3;
      put(c, SPK + s * (-4 + ((t * 5.5 + o * 2) % 9)), 0, 0.5 + i * 0.8, s * Math.PI / 2); animRbx(c, T + i, { expr: 'scared', run: 1 }); });
    return { wide: rig(V(SPK, 4.4, 10.5), V(SPK, 3.4, -3), 46) }; },
  // 12. Ah... ahhh...
  s_ahh(t, T, d) { parkDay(0); put(bobo, SPK, 0, 0, 0); animRbx(bobo, T, { talk: 1 });
    const k = ease(t / d); bobo.userData.neck.rotation.x = -0.15 - 0.45 * k; bobo.userData.body.rotation.x = -0.1 * k; bobo.userData.face.userData.set('shocked', 0, Math.sin(T * 18) > 0 ? 1 : 0);
    put(kidBoy, SPK + 1.8, 0, -5 - k * 1.5, -0.3); animRbx(kidBoy, T, { expr: 'scared', scare: 1 });
    return { close: mcu(SPK, 0, { dist: 3.2, y: FACE + 0.1 }), wide: mcu(SPK, 0, { dist: 4.4 }) }; },
  // 13. AH-CHOOOO!  side view, kid blown away
  s_choo(t, T, d) { parkDay(0); put(bobo, SPK - 2.4, 0, 0, Math.PI / 2); animRbx(bobo, T, { expr: t < 0.15 ? 'shocked' : 'sleepy' });
    const u = bobo.userData; const j = Math.max(0, t - 0.1); u.neck.rotation.x = t < 0.1 ? -0.5 : 0.45 * Math.exp(-j * 4); u.body.rotation.x = t < 0.1 ? -0.1 : 0.25 * Math.exp(-j * 4);
    blast(SPK - 1.5, FACE - 0.4, 0, Math.max(0, t - 0.08), V(1, 0.05, 0), 12, 1.4); wind(SPK + 2, 4, 0, T, V(1, 0, 0), 1, 8, 6); leafStorm(SPK + 2, 4, 0.5, T, V(1, 0, 0), 1);
    put(kidBoy, SPK + 1.8, 0, 0, -Math.PI / 2); animRbx(kidBoy, T, { expr: 'scared' }); if (t > 0.15) { const s = t - 0.15; kidBoy.position.set(SPK + 1.8 + s * 14, s * 8, 0); kidBoy.rotation.set(0, -Math.PI / 2, -s * 8); }
    const m = rig(V(SPK - 0.2, 4.2, 13.5), V(SPK - 0.2, 3.6, 0), 46); return { wide: m, shake: m }; },
  // 14. The kid flew so far...
  s_kidfly(t, T, d) { parkDay(0); const k = t / d; put(kidBoy, SPK + 3 + k * 40, 9 + k * 30, -14 - k * 130, 0); kidBoy.rotation.set(T * 6, T * 3, T * 4); animRbx(kidBoy, T, { expr: 'scared' });
    const sc = Math.max(0.15, 1 - k * 0.8); kidBoy.scale.setScalar(0.85 * sc);
    return { wide: rig(V(SPK, 2.5, 12), V(SPK + 4 + k * 20, 12 + k * 14, -40 - k * 90), 48), close: rig(V(SPK, 2.5, 12), V(SPK + 6 + k * 28, 13 + k * 18, -40 - k * 100), 40) }; },
  // 15. Three cars rolled down the street
  s_cars(t, T, d) { streetDay(-30); szCars.forEach((c, i) => { c.visible = true; const s = t * (10 + i * 2); c.position.set(-3 + i * 3, 1.2 + Math.abs(Math.sin(s * 0.6 + i)) * 1.5, -14 - s - i * 5); c.rotation.set(s * 0.6 + i, i, 0); });
    wind(0, 4, -18, T, V(0, 0, -1), 0.9); leafStorm(0, 4, -18, T, V(0, 0, -1), 0.8);
    const m = rig(V(4, 6, 2), V(0, 2.5, -24), 50); return { wide: m, shake: m }; },
  // 16. The mayor lost his hat. And his mustache.
  s_mayor(t, T, d) { streetDay(-8); const tH = d * 0.12, tS = d * 0.6; const who = t < tH ? mayor : t < tS ? mayorNoHat : mayorBare;
    put(who, SST, 0, -8, 0); animRbx(who, T, { expr: t < tH ? 'smug' : t < tS ? 'shocked' : 'cry' });
    if (t > tH) { flyHat.visible = true; flyAway(flyHat, t, tH, V(SST, FACE + 0.75, -8), { x: 3, y: 9, z: -4, g: 1 }, 7); }
    if (t > tS) { flyStache.visible = true; flyAway(flyStache, t, tS, V(SST, FACE - 0.3, -7.3), { x: 5, y: 4, z: 1, g: 1 }, 12); }
    wind(SST, 4.6, -8, T, V(1, 0, 0), 0.8);
    return { wide: mcu(SST, -8, { dist: 6.6, y: 5.0 }), close: mcu(SST, -8, { dist: 4.4, y: 4.9 }) }; },
  // 17. Mom: bless you
  s_mom(t, T, d) { streetDay(-8); const tB = d * 0.78; put(mom, SST, 0, -8, 0); animRbx(mom, T, { expr: t < tB ? 'angry' : 'happy', talk: t > tB ? 1 : 0 });
    const u = mom.userData; if (t < tB) { u.armL.rotation.set(-1.3, 0, -0.9); u.armR.rotation.set(-1.3, 0, 0.9); }   // arms crossed
    wind(SST, 4.6, -9.5, T, V(1, 0, 0), t < tB ? 0.6 : 0);
    return { wide: mcu(SST, -8, { dist: 6.0 }), close: mcu(SST, -8, { dist: 4.2 }) }; },
  // 18. The wind stopped. Instantly.
  s_calm(t, T, d) { streetDay(-8); put(bobo, SST, 0, -8, 0); animRbx(bobo, T, { expr: t < d * 0.4 ? 'shocked' : 'meh' });
    leaves.forEach((l, i) => { l.visible = true; const y = Math.max(0.05, 4 + hash(i) * 3 - t * (2.5 + hash(i + 1) * 2)); l.position.set(SST + (hash(i + 2) - 0.5) * 7, y, -9.5 + (hash(i + 3) - 0.5) * 3); l.rotation.set(y > 0.06 ? T * 3 + i : 0, i, 0); });
    return { close: mcu(SST, -8, { dist: 4.0 }) }; },
  // 19. Reesha sneezed. One tiny little achoo.
  s_reesha(t, T, d) { streetDay(-8); const tC = d * 0.78; put(reesha, SST, 0, -8, 0); animFoxRbx(reesha, T, { expr: t < tC ? 'happy' : 'sleepy' });
    const u = reesha.userData; if (t > tC * 0.55 && t < tC) u.neck.rotation.x = -0.35 * ease((t - tC * 0.55) / (tC * 0.45)); else if (t >= tC) u.neck.rotation.x = 0.3 * Math.exp(-(t - tC) * 6);
    if (t > tC) blast(SST, 2.5, -6.9, t - tC, V(0, 0, 1), 1.6, 0.4);
    return { wide: rig(V(SST, 2.9, -1.6), V(SST, 2.7, -8), 40), close: rig(V(SST, 2.9, -3.1), V(SST, 2.75, -8), 40) }; },
  // 20. And my brother flew to the moon.
  s_moon(t, T, d) { streetDay(-8); const k = ease(t / d); put(moon, SST + 30, 160, -260); moon.scale.setScalar(1.6);
    put(bobo, SST + k * 27, 1 + k * 150, -6 - k * 240, 0); animRbx(bobo, T, { expr: 'shocked', cheer: 1 }); bobo.rotation.set(0, T * 4, 0);
    const m = rig(V(SST - 2, 2.2, 6), V(SST + 18, 70, -150), 44); return { wide: m, shake: m }; },
  // 21. CTA: Bobo + Reesha with 3D buttons
  s_cta(t, T, d) { streetDay(-8); put(bobo, SST - 1.3, 0, -8, 0.15); animRbx(bobo, T, { expr: 'laugh', wave: 1, talk: 1 });
    put(reesha, SST + 1.6, 0, -6.6, -0.25); animFoxRbx(reesha, T, { expr: 'happy' });
    put(like, SST - 1.9, 6.6, -8.5); like.scale.setScalar(0.34 * pop(t, 0.1)); put(subBtn, SST + 0.9, 6.6, -8.5); subBtn.scale.setScalar(0.34 * pop(t, d * 0.45));
    return { wide: rig(V(SST, 4.4, 4.5), V(SST, 4.1, -8), 44), close: rig(V(SST, 4.4, 2.8), V(SST, 4.2, -8), 44) }; },
  // 22. never give pepper to my brother (loops back to the hook)
  s_loop(t, T, d) { streetDay(-8); put(bobo, SST, 0, -8, 0); animRbx(bobo, T, { expr: 'scared' });
    const u = bobo.userData; const k = ease((t - d * 0.55) / (d * 0.45)); u.armR.rotation.set(-2.5 * (1 - k), 0, 0.4 * (1 - k)); u.neck.rotation.x = -0.12 * k;
    if (k > 0.3) u.face.userData.set('shocked', 0, 0);
    return { close: mcu(SST, -8, { dist: 4.0 }), wide: mcu(SST, -8, { dist: 4.6 }) }; },
};
