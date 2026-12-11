// ===== JON & TANK long video 2 (16:9): a night locked in a creepy carnival (clown statues, mirror maze, ghost train, Ferris wheel) + morning door twist
const KX = 500;                  // carnival centre
const MZX = 700;                 // mirror maze interior
const GTX = 800;                 // ghost train interior
const HSX = 300;                 // Jon's house (morning)
const CW = new THREE.Group(); scene.add(CW);
const Vk = (x, y, z) => V(KX + x, y, z), Vm = (x, y, z) => V(MZX + x, y, z), Vg2 = (x, y, z) => V(GTX + x, y, z), Vh2 = (x, y, z) => V(HSX + x, y, z);
const atk = (o, x, z, ry = 0, y = 0) => at(o, KX + x, z, ry, y);
const PK = (c, o = {}) => M(c, { roughness: 0.55, ...o });
const bulbM = M('#fff3c4', { emissive: '#ffd54f', emissiveIntensity: 1.6 });
const stripeTex = (a, b, n = 8) => canvasTex(128, 128, (g) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 128 / n, 0, 128 / n + 1, 128); } });

// ================================================================ CARNIVAL GROUNDS
{ const gr = canvasTex(256, 256, (g) => { g.fillStyle = '#5b7a3a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { g.fillStyle = ['#4f6d31', '#68883f', '#566f35'][i % 3]; g.fillRect(hash(i) * 256, hash(i + 3) * 256, 3, 6); } }, [40, 40]);
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M('#ffffff', { map: gr, roughness: 0.95 })); gnd.rotation.x = -Math.PI / 2; gnd.position.set(KX, 0, 0); gnd.receiveShadow = true; CW.add(gnd);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(9, 90), M('#c9b48a', { roughness: 0.9 })); path.rotation.x = -Math.PI / 2; path.position.set(KX, 0.03, -2); path.receiveShadow = true; CW.add(path); }
// gate (z = +30) with arch, fence, chain
const GATE = new THREE.Group(); GATE.position.set(KX, 0, 30); CW.add(GATE);
{ const pm = PK('#c62828'); for (const s of [-1, 1]) { R(1.6, 12, 1.6, pm, s * 6, 6, 0, GATE, 0.2); Sp(1.1, PK('#ffd54f'), s * 6, 12.8, 0, GATE, 16); }
  const arch = new THREE.Mesh(new THREE.TorusGeometry(6, 0.6, 10, 40, Math.PI), PK('#ffb300')); arch.position.y = 11; GATE.add(arch);
  for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; Sp(0.22, bulbM, Math.cos(a) * 6, 11 + Math.sin(a) * 6, 0.65, GATE, 8); }
  const sg = textSprite('CARNIVAL', { w: 7.6, color: '#ffeb3b', bg: '#b71c1c', font: 'bold 120px DejaVu Sans, sans-serif' }); sg.visible = true; sg.position.set(0, 14.6, 0.8); GATE.add(sg);
  const fm = PK('#424242', { metalness: 0.5, roughness: 0.4 }); for (const s of [-1, 1]) for (let i = 0; i < 16; i++) Cy(0.12, 0.12, 4.4, fm, s * (7 + i * 1.6), 2.2, 0, GATE, 6); for (const s of [-1, 1]) B(26, 0.2, 0.2, fm, s * 19.5, 4.2, 0, GATE); }
const gateL = new THREE.Group(), gateR = new THREE.Group(); gateL.position.set(KX - 5.2, 0, 30); gateR.position.set(KX + 5.2, 0, 30); CW.add(gateL); CW.add(gateR);
{ const fm = PK('#37474f', { metalness: 0.5, roughness: 0.4 }); for (const [g, s] of [[gateL, 1], [gateR, -1]]) { for (let i = 0; i < 7; i++) Cy(0.14, 0.14, 6.4, fm, s * (0.4 + i * 0.7), 3.2, 0, g, 6); B(5.2, 0.3, 0.3, fm, s * 2.6, 6.2, 0, g); B(5.2, 0.3, 0.3, fm, s * 2.6, 0.8, 0, g); } }
const chain = new THREE.Group(); chain.position.set(KX, 3.4, 30.3); CW.add(chain);
{ const cm = PK('#9e9e9e', { metalness: 0.8, roughness: 0.3 }); for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 8, 14), cm); l.position.set(-1.6 + i * 0.4, Math.sin(i / 8 * Math.PI) * -0.4, 0); l.rotation.y = i % 2 ? Math.PI / 2 : 0; l.castShadow = true; chain.add(l); }
  R(0.9, 1.0, 0.4, PK('#ffca28', { metalness: 0.7, roughness: 0.3 }), 0, -0.9, 0.1, chain, 0.1); const sh = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.08, 8, 14, Math.PI), cm); sh.position.set(0, -0.4, 0.1); chain.add(sh); }
const feedSign = new THREE.Group(); feedSign.position.set(KX + 9, 0, 33); feedSign.rotation.y = -0.3; CW.add(feedSign);
{ Cy(0.15, 0.15, 5, PK('#6d4c41'), 0, 2.5, 0, feedSign, 6); const p = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), M('#ffffff', { map: canvasTex(320, 200, (g) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, 320, 200); g.strokeStyle = '#c62828'; g.lineWidth = 12; g.strokeRect(6, 6, 308, 188); g.fillStyle = '#c62828'; g.font = 'bold 44px DejaVu Sans'; g.textAlign = 'center'; g.fillText('DO NOT', 160, 62); g.fillText('FEED THE', 160, 114); g.fillText('CLOWNS', 160, 166); }) })); p.position.set(0, 5.4, 0.1); feedSign.add(p); }
// tents, booth, carousel, Ferris wheel, funhouse, ghost-train front, string lights
const tent = (x, z, r, h, a, b) => { const g = new THREE.Group(); g.position.set(KX + x, 0, z); CW.add(g); const c = mesh(new THREE.CylinderGeometry(r, r, h * 0.45, 16, 1, true), M('#ffffff', { map: stripeTex(a, b, 12), side: THREE.DoubleSide })); c.position.y = h * 0.225; g.add(c); const t = mesh(new THREE.ConeGeometry(r * 1.15, h * 0.6, 16), M('#ffffff', { map: stripeTex(a, b, 12) })); t.position.y = h * 0.45 + h * 0.3; g.add(t); Sp(0.5, PK('#ffd54f'), 0, h * 1.07, 0, g, 10); return g; };
[[-26, 4, 6, 12, '#d32f2f', '#fff8e1'], [24, 10, 5, 10, '#1565c0', '#fff8e1'], [28, -18, 7, 14, '#6a1b9a', '#ffd54f'], [-30, -36, 6, 12, '#2e7d32', '#fff8e1'], [34, -40, 5, 10, '#d32f2f', '#ffd54f']].forEach(a => tent(...a));
const booth = new THREE.Group(); booth.position.set(KX - 11, 0, 14); booth.rotation.y = Math.PI / 2; CW.add(booth);
{ R(10, 3.4, 3, PK('#1e88e5'), 0, 1.7, 0, booth, 0.15); R(10, 0.4, 3.6, PK('#ffd54f'), 0, 3.5, 0, booth, 0.1); for (const s of [-1, 1]) B(0.4, 7, 0.4, PK('#ffd54f'), s * 4.8, 6.9, -1.2, booth); const roof = mesh(new THREE.BoxGeometry(11, 0.4, 5), M('#ffffff', { map: stripeTex('#e53935', '#ffffff', 10) })); roof.position.set(0, 10.4, -0.4); roof.rotation.x = -0.2; booth.add(roof);
  for (let i = 0; i < 6; i++) { const b = Cy(0.25, 0.35, 1.2, PK(['#43a047', '#00897b', '#7cb342'][i % 3], { metalness: 0.2, roughness: 0.2, transparent: true, opacity: 0.9 }), -3.5 + i * 1.4, 4.3, -0.4, booth, 10); }
  const sh = R(9, 0.3, 1.2, PK('#8d6e63'), 0, 7.4, -1.2, booth, 0.05); const sg = textSprite('RING TOSS', { w: 5, color: '#ffffff', bg: '#c62828', font: 'bold 110px DejaVu Sans, sans-serif' }); sg.visible = true; sg.position.set(0, 11.6, 0.4); booth.add(sg); }
function makeTeddy(s = 1) { const g = new THREE.Group(); const fm = PK('#a1673f', { roughness: 0.9 }), lm = PK('#e0b08a', { roughness: 0.9 }), dk = PK('#2b1a10');
  Sp(1.5, fm, 0, 1.6, 0, g, 16).scale.set(1, 1.15, 0.9); Sp(1.1, fm, 0, 3.6, 0, g, 16); for (const sx of [-1, 1]) { Sp(0.42, fm, sx * 0.85, 4.5, 0, g, 10); Sp(0.55, fm, sx * 1.4, 2.0, 0.3, g, 10).scale.set(0.8, 1.4, 0.8); Sp(0.6, fm, sx * 0.8, 0.4, 0.5, g, 10); Sp(0.13, dk, sx * 0.38, 3.85, 0.98, g, 8); }
  Sp(0.45, lm, 0, 3.35, 0.9, g, 10); Sp(0.14, dk, 0, 3.5, 1.3, g, 8); const bow = R(1.2, 0.5, 0.3, PK('#e53935'), 0, 2.7, 0.85, g, 0.15); g.scale.setScalar(s); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(g); return g; }
const teddy = makeTeddy(1.05), teddyShelf = makeTeddy(1.0); teddyShelf.position.set(KX - 12.2, 7.55, 14); teddyShelf.rotation.y = Math.PI / 2;
const rings = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.09, 8, 20), PK(['#ff4081', '#ffeb3b', '#40c4ff', '#ff4081'][i])); r.castShadow = true; scene.add(r); rings.push(r); }
const carousel = new THREE.Group(); carousel.position.set(KX - 15, 0, -18); CW.add(carousel); const carSpin = new THREE.Group(); carousel.add(carSpin);
{ Cy(7, 7, 0.8, PK('#f5f5f5'), 0, 0.4, 0, carousel, 32); const top = mesh(new THREE.ConeGeometry(8, 3.4, 24), M('#ffffff', { map: stripeTex('#e91e63', '#fff59d', 16) })); top.position.y = 9.7; carousel.add(top); Cy(0.6, 0.6, 8, PK('#ffd54f', { metalness: 0.5 }), 0, 4.8, 0, carousel, 12);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; const h = new THREE.Group(); h.position.set(Math.cos(a) * 5, 0, Math.sin(a) * 5); h.rotation.y = -a; carSpin.add(h); Cy(0.1, 0.1, 7.2, PK('#ffd54f', { metalness: 0.6 }), 0, 4.6, 0, h, 6); const hm = PK(['#ffffff', '#ffcc80', '#b39ddb'][i % 3]); R(0.9, 1.3, 3, hm, 0, 3.4, 0, h, 0.3); R(0.7, 1.4, 0.8, hm, 0, 4.4, 1.4, h, 0.2); for (const sz of [-1, 1]) for (const sx of [-1, 1]) B(0.25, 1.6, 0.25, hm, sx * 0.3, 2.2, sz * 1.1, h); }
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; Sp(0.18, bulbM, Math.cos(a) * 7.6, 8.1, Math.sin(a) * 7.6, carousel, 6); } }
// Ferris wheel (axle at y = 20, plane facing +z)
const FW = new THREE.Group(); FW.position.set(KX, 0, -36); CW.add(FW); const FWR = 15, FWY = 20; const wheel = new THREE.Group(); wheel.position.y = FWY; FW.add(wheel); const GONDS = [];
{ const sm = PK('#eceff1', { metalness: 0.6, roughness: 0.3 }); for (const z of [-1.4, 1.4]) { const r = new THREE.Mesh(new THREE.TorusGeometry(FWR, 0.3, 8, 64), sm); r.position.z = z; wheel.add(r); for (let i = 0; i < 12; i++) { const sp = Cy(0.12, 0.12, FWR, sm, 0, 0, z, wheel, 6); sp.rotation.z = i / 12 * 6.283; sp.translateY(FWR / 2); } }
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; Sp(0.25, bulbM, Math.cos(a) * FWR, Math.sin(a) * FWR, 1.8, wheel, 6); }
  for (const s of [-1, 1]) { const leg = Cy(0.5, 0.5, 23, sm, s * 5, 10, 2.4, FW, 8); leg.rotation.z = s * 0.25; const leg2 = Cy(0.5, 0.5, 23, sm, s * 5, 10, -2.4, FW, 8); leg2.rotation.z = s * 0.25; }
  for (let i = 0; i < 8; i++) { const g = new THREE.Group(); scene.add(g); const c = ['#e53935', '#1e88e5', '#fdd835', '#43a047'][i % 4]; R(4.2, 2.2, 3.2, PK(c), 0, -3.2, 0, g, 0.3); B(4.4, 0.3, 3.4, PK('#fafafa'), 0, -0.3, 0, g); for (const sx of [-1, 1]) Cy(0.08, 0.08, 2.8, sm, sx * 1.9, -1.6, 0, g, 6); GONDS.push(g); } }
function wheelAt(ang) { wheel.rotation.z = ang; GONDS.forEach((g, i) => { const a = ang + i / 8 * 6.283 - Math.PI / 2; g.position.set(KX + Math.cos(a) * FWR, FWY + Math.sin(a) * FWR, -36); }); }
const OURG = 0;  // our gondola index: bottom at ang = 0, top at ang = PI
const gondPos = () => GONDS[OURG].position.clone();
// funhouse (mirror maze) exterior and ghost-train front
const funhouse = new THREE.Group(); funhouse.position.set(KX - 18, 0, -2); funhouse.rotation.y = Math.PI / 2; CW.add(funhouse);
{ R(14, 11, 9, PK('#7b1fa2'), 0, 5.5, -2, funhouse, 0.2); R(4, 6, 0.4, PK('#1a1a1a'), 0, 3, 2.7, funhouse, 0.1); const fs = textSprite('MIRROR MAZE', { w: 7, color: '#fff59d', bg: '#4a148c', font: 'bold 100px DejaVu Sans, sans-serif' }); fs.visible = true; fs.position.set(0, 9.4, 3.0); funhouse.add(fs);
  for (const s of [-1, 1]) { const e = Sp(1.4, PK('#ffffff'), s * 3.6, 7.6, 2.6, funhouse, 16); Sp(0.6, PK('#111'), s * 3.6, 7.6, 3.6, funhouse, 10); } }
const ghostFront = new THREE.Group(); ghostFront.position.set(KX + 17, 0, -8); ghostFront.rotation.y = -Math.PI / 2; CW.add(ghostFront);
{ R(16, 10, 8, PK('#263238'), 0, 5, -2, ghostFront, 0.2); const mouth = R(6, 6, 0.4, PK('#050505'), 0, 3, 2.1, ghostFront, 0.3); for (const s of [-1, 1]) { Sp(1.3, PK('#e0e0e0'), s * 2.8, 8.0, 2.0, ghostFront, 12); Sp(0.6, PK('#ff1744', { emissive: '#ff1744', emissiveIntensity: 1 }), s * 2.8, 8.0, 3.1, ghostFront, 8); }
  for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.2, 4), PK('#fafafa')); t.rotation.x = Math.PI; t.position.set(-2.4 + i * 1.2, 5.6, 2.3); ghostFront.add(t); }
  const gs = textSprite('GHOST TRAIN', { w: 7, color: '#ff5252', bg: '#000000', font: 'bold 100px DejaVu Sans, sans-serif' }); gs.visible = true; gs.position.set(0, 11.6, 2.4); ghostFront.add(gs);
  for (let i = 0; i < 2; i++) B(0.3, 0.2, 12, PK('#5d4037'), -1 + i * 2, 0.1, 6, ghostFront); }
// string lights over the path + a few real lights
const STRING = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { const b = Sp(0.22, bulbM, KX - 9 + i * 18 / 13, 9 - Math.sin(i / 13 * Math.PI) * 1.4, 22 - r * 14, CW, 6); b.castShadow = false; STRING.push(b); }
for (let r = 0; r < 4; r++) for (const s of [-1, 1]) Cy(0.18, 0.18, 9.4, PK('#5d4037'), KX + s * 9.4, 4.7, 22 - r * 14, CW, 6);
const KL = [[0, 8, 18], [-13, 8, 14], [-15, 10, -18], [0, 22, -34], [15, 7, -6]].map(([x, y, z]) => { const l = new THREE.PointLight('#ffcf7a', 0, 34); l.position.set(KX + x, y, z); scene.add(l); return l; });
const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: '#fff8e1', fog: false })); moon.position.set(KX + 30, 70, -170); CW.add(moon);
// popcorn bucket
const popcorn = new THREE.Group(); scene.add(popcorn);
{ const b = mesh(new THREE.CylinderGeometry(0.95, 0.7, 2.0, 16, 1, true), M('#ffffff', { map: stripeTex('#e53935', '#ffffff', 10), side: THREE.DoubleSide })); popcorn.add(b); for (let i = 0; i < 22; i++) Sp(0.28, PK('#fff59d'), (hash(i) - 0.5) * 1.5, 1.0 + hash(i + 3) * 0.5, (hash(i + 5) - 0.5) * 1.5, popcorn, 6); }
const popBits = []; for (let i = 0; i < 40; i++) { const p = Sp(0.25, PK('#fff59d'), 0, 0, 0, scene, 6); p.visible = false; popBits.push(p); }
function popFly(c, t, spread = 6, up = 7) { popBits.forEach((p, i) => { p.visible = t > 0 && t < 2.2; const a = hash(i) * 6.283, r = hash(i + 1) * spread; p.position.set(c.x + Math.cos(a) * r * Math.min(1, t * 1.5), c.y + up * t - 6 * t * t + hash(i + 2), c.z + Math.sin(a) * r * Math.min(1, t * 1.5)); }); }
// crowd (the carnival's own people) and clowns
const CROWD = [ { shirt: '#ef5350', shirtStyle: 'tee', pants: '#263238', hair: '#3e2723', hairStyle: 'cap', hatColor: '#1e88e5' }, { skin: '#8d5a3b', shirt: '#ffca28', shirtStyle: 'star', pants: '#1a237e', hair: '#111', hairStyle: 'curly', face: { lashes: true } },
  { shirt: '#26a69a', shirtStyle: 'hoodie', pants: '#37474f', hair: '#e0b25c', hairStyle: 'pony', face: { lashes: true } }, { skin: '#c68642', shirt: '#7e57c2', shirtStyle: 'stripes', pants: '#212121', hair: '#111', hairStyle: 'spiky' },
  { shirt: '#ec407a', shirtStyle: 'tee', pants: '#4e342e', hair: '#6d4c41', hairStyle: 'long', face: { lashes: true, freckles: true } }, { skin: '#a1665e', shirt: '#29b6f6', shirtStyle: 'cube', pants: '#33691e', hair: '#1b1b1b', hairStyle: 'cap', hatColor: '#e53935' },
  { shirt: '#9ccc65', shirtStyle: 'stripes', pants: '#3e2723', hair: '#bdbdbd', hairStyle: 'bun', face: { glasses: true } }, { skin: '#f1c27d', shirt: '#ff7043', shirtStyle: 'hoodie', pants: '#263238', hair: '#ff7043', hairStyle: 'spiky', face: { freckles: true } } ].map(o => { const k = makeRbx(o); k.scale.setScalar(0.95); scene.add(k); return k; });
function crowd(T, t = 0) { CROWD.forEach((c, i) => { c.visible = true; const lane = i % 2 ? 2.6 : -2.6; const z = 26 - ((T * 2.2 + i * 7) % 56); atk(c, lane + Math.sin(i) * 1.2, z, i % 2 ? Math.PI : 0, 0); if (!(i % 2)) c.position.z = -30 + ((T * 2.2 + i * 7) % 56); animRbx(c, T + i, { walk: 1, expr: i % 3 ? 'happy' : 'laugh', talk: i % 3 === 0 ? 1 : 0 }); }); }
const CLOWN = []; const clownCols = [['#e53935', '#fdd835'], ['#1e88e5', '#ff7043'], ['#43a047', '#ec407a'], ['#8e24aa', '#26c6da'], ['#fb8c00', '#3949ab'], ['#e53935', '#43a047'], ['#fdd835', '#8e24aa'], ['#26c6da', '#e53935']];
for (let i = 0; i < 8; i++) { const [a, b] = clownCols[i]; const c = makeRbx({ skin: '#fafafa', shirt: a, shirtStyle: 'stripes', pants: b, pantsStyle: 'plain', shoes: '#d50000', hair: b, hairStyle: 'curly', face: { lashes: i % 2 === 0 } }); scene.add(c);
  const nose = Sp(0.2, PK('#ff1744', { roughness: 0.3 }), 0, 0, 0, c.userData.head || c, 12); c.userData.nose = nose; for (const lg of [c.userData.legL, c.userData.legR]) R(1.3, 0.7, 2.4, PK('#d50000'), 0, -2.1, 0.6, lg, 0.3);
  const ruff = mesh(new THREE.TorusGeometry(0.95, 0.16, 8, 20), PK('#ffffff')); ruff.rotation.x = Math.PI / 2; ruff.position.y = 3.98; c.userData.body.add(ruff); CLOWN.push(c); }
CLOWN.forEach(c => { c.userData.nose.position.set(0, -0.05, 0.64); });
const PED = []; for (let i = 0; i < 8; i++) { const p = R(2.6, 1.2, 2.6, PK('#9e9e9e'), 0, 0.6, 0, scene, 0.1); PED.push(p); }
const STATUE = [[7, 14], [7, 7], [7, 0], [7, -7], [-7, 10], [-7, 3], [-7, -4], [-7, -11]];
function clownAt(i, x, z, ry, T, o = {}) { const c = CLOWN[i]; c.visible = true; atk(c, x, z, ry, o.y || 0); animRbx(c, T + i * 0.37, { expr: 'happy', ...o }); return c; }
function statues(T, near = 0, o = {}, look = null) { STATUE.forEach(([x, z], i) => { const xx = x * (1 - near * 0.45); const ry = look ? Math.atan2(look.x - (KX + xx), look.z - z) : (x > 0 ? -Math.PI / 2 : Math.PI / 2); const c = clownAt(i, xx, z, ry, T * 0.0001, { expr: 'happy', y: near > 0 ? 0 : 1.2, ...o }); if (near <= 0) { PED[i].visible = true; PED[i].position.set(KX + xx, 0, z); } }); }
// stickers
const kst = {}; for (const w of ['HONK!', 'BONK!', 'POP!', 'WINK!', '???', 'KNOCK KNOCK', 'CHOMP!', 'SNAP!', 'GRR!']) kst[w] = textSprite(w, { w: 5, color: w === 'HONK!' ? '#ff5252' : '#ffe14d', bg: null, font: 'bold 140px DejaVu Sans, sans-serif', stroke: '#3e2723' });
function kstick(w, p, t, t0 = 0, s = 4) { const sp = kst[w]; if (t < t0) return; sp.visible = true; const k = pop(t, t0); sp.scale.set(s * k, s * k / 2, 1); sp.position.copy(p); }
const kbulb = new THREE.Group(); scene.add(kbulb); Sp(0.6, M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 1.5 }), 0, 0.4, 0, kbulb, 16); Cy(0.3, 0.3, 0.45, M('#9e9e9e', { metalness: 0.6 }), 0, -0.3, 0, kbulb, 12);

// ================================================================ MIRROR MAZE INTERIOR
const MAZE = new THREE.Group(); MAZE.position.set(MZX, 0, 0); CW.add(MAZE);
{ B(60, 0.2, 60, PK('#4527a0'), 0, -0.1, 0, MAZE); B(60, 0.3, 60, PK('#1a0f40'), 0, 14, 0, MAZE); for (const s of [-1, 1]) { B(60, 14, 0.4, PK('#5e35b1'), 0, 7, s * 22, MAZE); B(0.4, 14, 60, PK('#5e35b1'), s * 22, 7, 0, MAZE); }
  const mm = new THREE.MeshStandardMaterial({ color: '#b3e5fc', metalness: 0.9, roughness: 0.08, transparent: true, opacity: 0.28, depthWrite: false });
  for (let r = -2; r <= 2; r++) for (let c = -3; c <= 3; c++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 9), mm); p.position.set(c * 5, 4.5, r * 5 - 1.8); p.renderOrder = 3; MAZE.add(p); const f = B(4.6, 0.3, 0.3, PK('#e1bee7', { metalness: 0.6 }), c * 5, 9.1, r * 5 - 1.8, MAZE); }
  for (let i = 0; i < 6; i++) { const l = new THREE.PointLight(['#e040fb', '#40c4ff'][i % 2], 18, 26); l.position.set(-15 + i * 6, 12, 0); MAZE.add(l); } }
const CLONES = []; for (let i = 0; i < 14; i++) { const j = makeJonH(); scene.add(j); CLONES.push(j); }
let SMILEY = 5;   // index of the clone that smiles and waves
const CLPOS = []; for (let r = -2; r <= 1; r++) for (let c = -3; c <= 3; c++) if (!(r === 0 && c === 0)) CLPOS.push([c * 5, r * 5]); CLPOS.sort((a, b) => Math.hypot(a[0], a[1] + 1) - Math.hypot(b[0], b[1] + 1)); CLPOS.length = 14; SMILEY = CLPOS.findIndex(([x, z]) => x === 5 && z === -5); if (SMILEY < 0) { CLPOS[13] = [5, -5]; SMILEY = 13; }
function clones(T, o = {}) { const sm = CLPOS[SMILEY]; CLONES.forEach((j, i) => { const [x, z] = CLPOS[i]; j.visible = !(o.clear && i !== SMILEY); at(j, MZX + x, z, Math.atan2(-x, 6 - z) + (i % 2 ? 0.3 : -0.3)); const me = i === SMILEY && o.smile; animJon(j, T + i * 0.13, me ? { expr: 'smug', wave: o.wave ? 1 : 0 } : { expr: 'scared', talk: o.scream ? 1 : 0 }); }); }

// ================================================================ GHOST TRAIN INTERIOR
const GT = new THREE.Group(); GT.position.set(GTX, 0, 0); CW.add(GT);
{ B(16, 0.2, 90, PK('#120d0d'), 0, -0.1, -30, GT); for (const s of [-1, 1]) B(0.4, 12, 90, PK('#1c1414'), s * 8, 6, -30, GT); B(16, 0.4, 90, PK('#0d0909'), 0, 12, -30, GT); for (const s of [-1, 1]) B(0.3, 0.2, 90, PK('#5d4037'), s * 1.2, 0.1, -30, GT); }
const cart = new THREE.Group(); scene.add(cart); { R(5, 1.8, 6.2, PK('#b71c1c'), 0, 1.4, 0, cart, 0.3); R(5.2, 0.3, 6.4, PK('#ffd54f'), 0, 2.4, 0, cart, 0.1); for (const s of [-1, 1]) for (const z of [-2, 2]) Cy(0.6, 0.6, 0.4, PK('#212121'), s * 2.6, 0.6, z, cart, 12).rotation.z = Math.PI / 2; }
const SKEL = []; for (let i = 0; i < 4; i++) { const s = makeRbx({ skin: '#eeeeee', shirt: '#eeeeee', shirtStyle: 'tee', pants: '#eeeeee', pantsStyle: 'plain', shoes: '#eeeeee', hair: '#eeeeee', hairStyle: 'none' }); scene.add(s); SKEL.push(s); }
const BATS = []; for (let i = 0; i < 10; i++) { const b = new THREE.Group(); scene.add(b); const bm = PK('#111'); Sp(0.4, bm, 0, 0, 0, b, 8); const w1 = new THREE.Group(), w2 = new THREE.Group(); b.add(w1); b.add(w2); B(1.4, 0.08, 0.7, bm, 0.8, 0, 0, w1); B(1.4, 0.08, 0.7, bm, -0.8, 0, 0, w2); b.userData = { w1, w2 }; BATS.push(b); }
const glove = new THREE.Group(); scene.add(glove); { const gm = PK('#ffffff'); Cy(0.45, 0.4, 4, PK('#e53935'), 0, 0, -2, glove, 10).rotation.x = Math.PI / 2; Sp(0.75, gm, 0, 0, 0.4, glove, 12).scale.set(1, 0.7, 1.1); for (let i = 0; i < 4; i++) Cy(0.16, 0.16, 0.8, gm, -0.45 + i * 0.3, 0, 1.2, glove, 6).rotation.x = Math.PI / 2; }
const gtLight = new THREE.PointLight('#7c4dff', 0, 30); scene.add(gtLight);

// ================================================================ JON'S HOUSE (morning)
const HOUSE = new THREE.Group(); HOUSE.position.set(HSX, 0, 0); CW.add(HOUSE);
{ const fl = canvasTex(128, 128, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#a8754a' : '#9a6a41'; g.fillRect(0, i * 32, 128, 32); } }, [4, 4]);
  B(20, 0.2, 16, M('#ffffff', { map: fl }), 0, -0.1, -8, HOUSE); const wm = PK('#ffe0b2'); B(8, 10, 0.5, wm, -6, 5, 0, HOUSE); B(8, 10, 0.5, wm, 6, 5, 0, HOUSE); B(4, 2.6, 0.5, wm, 0, 8.7, 0, HOUSE); B(20, 10, 0.5, wm, 0, 5, -16, HOUSE);
  for (const s of [-1, 1]) B(0.5, 10, 16, wm, s * 10, 5, -8, HOUSE); B(20, 0.3, 16, PK('#fafafa'), 0, 10, -8, HOUSE);
  const st = canvasTex(64, 64, (g) => { g.fillStyle = '#9e9e9e'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#bdbdbd'; g.fillRect(0, 30, 64, 4); }, [10, 10]); const street = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), M('#ffffff', { map: st })); street.rotation.x = -Math.PI / 2; street.position.set(0, 0.01, 40); HOUSE.add(street);
  const hl = new THREE.PointLight('#fff1d6', 22, 30); hl.position.set(0, 8, -8); HOUSE.add(hl); for (let i = 0; i < 4; i++) { const hs = new THREE.Group(); hs.position.set(-36 + i * 24, 0, 46); HOUSE.add(hs); R(14, 10, 10, PK(['#ffccbc', '#c5e1a5', '#b3e5fc', '#fff59d'][i]), 0, 5, 0, hs, 0.2); const rf = mesh(new THREE.ConeGeometry(10.5, 5, 4), PK('#8d6e63')); rf.position.y = 12.5; rf.rotation.y = Math.PI / 4; hs.add(rf); } }
const hdoor = new THREE.Group(); hdoor.position.set(HSX - 2, 0, 0); scene.add(hdoor); R(4, 7.4, 0.3, PK('#6d4c41'), 2, 3.7, 0, hdoor, 0.05); Sp(0.2, MAT.gold, 3.5, 3.6, 0.25, hdoor, 8);

const CDYN = [...CROWD, ...CLOWN, ...PED, teddy, popcorn, ...popBits, ...rings, ...CLONES, cart, ...SKEL, ...BATS, glove, kbulb, ...Object.values(kst)];
function resetC() { CDYN.forEach(o => o.visible = false); KL.forEach(l => l.intensity = 0); gtLight.intensity = 0; STRING.forEach(b => b.visible = true); teddyShelf.visible = true; gateL.rotation.y = 0; gateR.rotation.y = 0; chain.visible = true;
  hdoor.rotation.y = 0; wheelAt(0); carSpin.rotation.y = 0; tank.scale.setScalar(0.86); jon.scale.setScalar(1); jon.userData.body.position.y = 0; teddy.scale.setScalar(1.05);
  CLOWN.forEach(c => { c.userData.body.rotation.set(0, 0, 0); }); }
const dusk = (o = {}) => { env({ x: KX, z: 0, sunC: '#ffb27a', sunI: 1.6, hemiI: 0.9, exp: 1.05, top: '#2a2f6b', mid: '#b8649c', bot: '#ffb36b', fog: '#8a5a7a', fogN: 70, fogF: 260, sunOff: [40, 14, -30], ...o }); KL.forEach(l => l.intensity = 26); };
const nightK = (o = {}) => { env({ x: KX, z: 0, sunC: '#9fb4ff', sunI: 0.7, hemiI: 0.55, exp: 1.0, top: '#060a1f', mid: '#141c45', bot: '#22285a', fog: '#0f1436', fogN: 50, fogF: 200, sunOff: [30, 50, -40], ...o }); STRING.forEach((b, i) => b.visible = i % 5 === 0); KL.forEach((l, i) => l.intensity = i === 0 ? 8 : 0); };
const morning = (o = {}) => env({ x: HSX, z: 0, sunC: '#ffe3b0', sunI: 2.8, hemiI: 1.2, exp: 1.06, top: '#5aa0e8', mid: '#bcdcf5', bot: '#ffe0b0', fog: '#e6eef5', fogN: 80, fogF: 300, sunOff: [-30, 30, 40], ...o });
function holdPop(av) { popcorn.visible = true; av.updateMatrixWorld(true); const el = av.userData.armR.userData.elbow; popcorn.position.copy(el ? el.localToWorld(V(0, -1.3, 0.6)) : av.userData.armR.localToWorld(V(0, -2.0, 0.6))); popcorn.rotation.set(0, av.rotation.y, 0); }
function holdTeddy(av, dy = 0) { teddy.visible = true; av.updateMatrixWorld(true); const p = av.position; teddy.position.set(p.x + Math.sin(av.rotation.y) * 1.8, 0.4 + dy + av.position.y, p.z + Math.cos(av.rotation.y) * 1.8); teddy.rotation.set(0, av.rotation.y, 0); }
const lk = (p, d, h, a, fov = 42, ly = 4) => rig(V(p.x + Math.sin(a) * d, h, p.z + Math.cos(a) * d), V(p.x, ly, p.z), fov);
const PAIR = (x, z, ry, T, jo = {}, to = {}, gap = 4) => { atk(jon, x - gap / 2 * Math.cos(ry), z + gap / 2 * Math.sin(ry), ry); animJon(jon, T, { expr: 'happy', ...jo }); atk(tank, x + gap / 2 * Math.cos(ry), z - gap / 2 * Math.sin(ry), ry); animTank(tank, T, { expr: 'meh', ...to }); };

const SHOTSK = {
  c_hook(t, T) { nightK(); statues(T, 0, { expr: 'happy' }, Vk(0, 0, 4)); PAIR(0, 4, 0, T, { expr: 'scared' }, { expr: 'scared', stand: 1 }); holdPop(jon);
    const w = rig(Vk(0, 7, 24), Vk(0, 4, 2), 44); return { wide: w, close: rig(Vk(-0.6, 5.6, 13), Vk(-1, 5, 4), 34), shake: w }; },
  c_bad(t, T, d) { dusk(); crowd(T); const k = ease(t / d); PAIR(0, 38, Math.PI, T, { expr: 'happy' }, { expr: 'meh' });
    return { wide: rig(Vk(6 - k * 4, 6, 48), Vk(0, 7, 22), 46), close: rig(Vk(6, 6, 48), Vk(0, 7, 22), 46) }; },
  c_go(t, T) { dusk(); crowd(T); PAIR(0, 37, 0.2, T, { expr: 'laugh', talk: 1, point: 1 }, { expr: 'meh' });
    return { wide: lk(Vk(0, 0, 37), 15, 6.4, 0.15, 42, 4.4), close: lk(Vk(-1.8, 0, 37), 9, 5.8, 0.1, 36, 4.8) }; },
  c_crowd(t, T, d) { dusk(); crowd(T); carSpin.rotation.y = T * 0.6; wheelAt(T * 0.12); const k = ease(t / d); PAIR(0, 22, Math.PI, T, { expr: 'happy', walk: 1 }, { walk: 1 });
    return { wide: rig(Vk(-24 + k * 14, 18, 40), Vk(0, 6, -10), 50), close: rig(Vk(-24, 18, 40), Vk(0, 6, -10), 50) }; },
  c_notscared(t, T) { dusk(); crowd(T); statues(T); PAIR(0, 10, 0, T, { expr: 'smug', flex: 1, walk: 0 }, { expr: 'meh' });
    return { wide: lk(Vk(0, 0, 10), 16, 7, 0.4, 42, 4.6), close: lk(Vk(-2, 0, 10), 9, 5.8, 0.2, 34, 5.0) }; },
  c_shoes(t, T) { dusk(); statues(T); const st = STATUE[1]; atk(jon, st[0] - 3.4, st[1] + 1.2, Math.PI / 2); animJon(jon, T, { expr: 'laugh', talk: 1, point: 1 }); atk(tank, st[0] - 3.4, st[1] - 3.4, Math.PI / 2 - 0.4); animTank(tank, T, { expr: 'meh' });
    if (t > 1.2) CLOWN[1].userData.neck.rotation.y = -0.5 * clamp01((t - 1.2) / 0.6);
    return { wide: rig(Vk(st[0] - 6, 6.5, st[1] + 13), Vk(st[0] - 1.6, 4.2, st[1]), 42), close: rig(Vk(st[0] - 6, 6.5, st[1] + 13), Vk(st[0] - 1.6, 4.2, st[1]), 42) }; },
  c_sign(t, T) { dusk(); crowd(T); PAIR(4, 36, 0.6, T, { expr: 'happy' }, {}); const p = feedSign.position;
    return { wide: rig(V(p.x - 10, 7, p.z + 14), V(p.x - 3, 4.4, p.z), 44), close: rig(V(p.x - 1.4, 5.5, p.z + 6), V(p.x, 5.4, p.z), 34) }; },
  c_popcorn(t, T) { dusk(); crowd(T); PAIR(0, 20, 0.2, T, { expr: 'laugh' }, { expr: 'happy', stand: 1 }); jon.userData.armR.rotation.set(-1.6, 0, -0.2); holdPop(jon); popcorn.scale.setScalar(1.2);
    return { wide: lk(Vk(0, 0, 20), 9.5, 6.4, 0.2, 46, 4.6), close: lk(Vk(-1.8, 0, 20), 8.5, 5.6, 0.15, 34, 5.0) }; },
  c_booth(t, T) { dusk(); crowd(T); const b = booth.position; at(jon, b.x + 4.6, b.z, -Math.PI / 2); animJon(jon, T, { expr: 'smug' }); jon.userData.armR.rotation.set(-1.2 - Math.abs(Math.sin(T * 3)) * 1.2, 0, -0.2); at(tank, b.x + 6, b.z + 4, Math.PI / 2 - 0.5); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(b.x + 15, 6, b.z + 10), V(b.x + 1, 4.6, b.z), 44), close: rig(V(b.x + 15, 6, b.z + 10), V(b.x + 1, 4.6, b.z), 44) }; },
  c_miss(t, T) { dusk(); const b = booth.position; at(jon, b.x + 4.6, b.z, -Math.PI / 2); animJon(jon, T, { expr: t > 1.4 ? 'sad' : 'smug' }); at(tank, b.x + 6, b.z + 4, Math.PI / 2 - 0.5); animTank(tank, T, { expr: 'laugh', laugh: t > 1.0 ? 1 : 0 });
    rings.forEach((r, i) => { const k = clamp01((t - i * 0.35) / 0.6); if (k <= 0) return; r.visible = true; r.position.set(b.x + 4 - k * 4, 5 + Math.sin(k * Math.PI) * 2 - (k > 0.9 ? 1 : 0), b.z - 2.5 + i * 1.6); r.rotation.set(T * 6, 0, i); }); kstick('BONK!', V(b.x + 0.8, 7, b.z), t, 0.5, 3.4);
    return { wide: rig(V(b.x + 13, 7, b.z + 8), V(b.x + 1, 4.8, b.z), 42), close: rig(V(b.x + 13, 7, b.z + 8), V(b.x + 1, 4.8, b.z), 42) }; },
  c_rigged(t, T) { dusk(); const b = booth.position; at(jon, b.x + 4.6, b.z, Math.PI / 2 - 0.8); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 }); at(tank, b.x + 6, b.z + 4, Math.PI / 2 - 0.5); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(b.x + 11, 6.4, b.z + 6), V(b.x + 4.6, 5, b.z), 36), close: rig(V(b.x + 11, 6.4, b.z + 6), V(b.x + 4.6, 5, b.z), 36) }; },
  c_win(t, T) { dusk(); crowd(T); const b = booth.position; const won = t > 0.9; at(tank, b.x + 5, b.z + 1.4, won ? Math.PI / 2 - 0.3 : -Math.PI / 2); animTank(tank, T, { expr: won ? 'smug' : 'meh', stand: 1, flex: won ? 1 : 0 }); at(jon, b.x + 6, b.z - 2.4, -Math.PI / 2 + 0.6); animJon(jon, T, { expr: won ? 'shocked' : 'sad' });
    const k = clamp01(t / 0.8); rings[0].visible = true; rings[0].position.set(b.x + 4 - k * 4, 5 + Math.sin(k * Math.PI) * 2 - k * 0.6, b.z); rings[0].rotation.set(Math.PI / 2, 0, 0); if (won) { teddyShelf.visible = false; teddy.visible = true; teddy.position.set(b.x + 5.4, 0.2, b.z + 4.6); teddy.rotation.y = Math.PI / 2 - 0.3; }
    return { wide: rig(V(b.x + 15, 7, b.z + 9), V(b.x + 3, 5, b.z + 1), 42), close: rig(V(b.x + 15, 6.6, b.z + 4), V(b.x + 5, 5.2, b.z + 2.6), 36) }; },
  c_sulk(t, T, d) { dusk(); crowd(T); teddyShelf.visible = false; const k = ease(t / d); const f = funhouse.position; atk(jon, -6 - k * 6, -2 + k * 0, -Math.PI / 2); animJon(jon, T, { expr: 'angry', walk: 1 }); atk(tank, -2 - k * 5, 1, -Math.PI / 2); animTank(tank, T, { expr: 'happy', walk: 1 }); holdTeddy(tank, 1.8);
    return { wide: rig(Vk(4, 8, 14), Vk(-12, 5, -2), 44), close: rig(Vk(4, 8, 14), Vk(-12, 5, -2), 44) }; },
  c_stop(t, T, d) { const k = clamp01(t / d); dusk({ hemiI: 0.9 - k * 0.4, exp: 1.05 - k * 0.2 }); STRING.forEach((b, i) => b.visible = i / STRING.length > k); KL.forEach((l, i) => l.intensity = 26 * (1 - k)); CROWD.forEach((c, i) => { c.visible = true; atk(c, (i % 2 ? 2.6 : -2.6), 20 - i * 5, i % 2 ? Math.PI : 0); animRbx(c, 0, { expr: 'shocked' }); }); teddyShelf.visible = false;
    return { wide: rig(Vk(0, 12, 34), Vk(0, 5, 0), 48), close: rig(Vk(0, 12, 34), Vk(0, 5, 0), 48) }; },
  c_dark(t, T, d) { nightK(); teddyShelf.visible = false; const k = ease(t / d); atk(jon, -12 + k * 4, -2, Math.PI / 2); animJon(jon, T, { expr: 'scared', walk: 1 }); atk(tank, -12 + k * 4, 1.6, Math.PI / 2); animTank(tank, T, { expr: 'shocked', walk: 1 }); holdTeddy(tank, 1.8);
    return { wide: rig(Vk(14, 14, 26), Vk(-6, 3, -4), 50), close: rig(Vk(14, 14, 26), Vk(-6, 3, -4), 50) }; },
  c_locked(t, T) { nightK(); teddyShelf.visible = false; atk(jon, -3.4, 28.4, Math.PI); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.armL.rotation.set(-1.6, 0, 0); jon.userData.armR.rotation.set(-1.6, 0, 0); gateL.rotation.y = Math.sin(T * 30) * 0.02; atk(tank, 3, 26.2, Math.PI + 0.4); animTank(tank, T, { expr: 'meh' }); holdTeddy(tank, 1.8);
    return { wide: rig(Vk(-6, 6.4, 18), Vk(0, 4.4, 28), 44), close: rig(Vk(-6, 6.4, 18), Vk(0, 4.4, 28), 44) }; },
  c_chain(t, T) { nightK(); const c = chain.position; atk(jon, -3.6, 28.4, Math.PI); animJon(jon, T, { expr: 'scared' }); gateL.rotation.y = Math.sin(T * 30) * 0.02;
    return { wide: rig(V(c.x + 1.0, c.y + 0.4, c.z - 4.4), V(c.x, c.y - 0.4, c.z), 40), close: rig(V(c.x + 0.6, c.y, c.z - 3.2), V(c.x, c.y - 0.5, c.z), 34) }; },
  c_honk(t, T) { nightK(); PAIR(0, 22, Math.PI, T, { expr: 'scared' }, { expr: 'shocked', stand: 1 }); holdPop(jon); jon.userData.neck.rotation.y = Math.sin(T * 2) * 0.5; kstick('HONK!', Vk(-5, 7, 12), t, 0.6, 4); kstick('???', Vk(0, 8.4, 22), t, 1.2, 2.8);
    return { wide: rig(Vk(0, 6.4, 11), Vk(0, 5, 22), 46), close: rig(Vk(0, 6.4, 11), Vk(0, 5, 22), 46) }; },
  c_statues(t, T, d) { nightK(); KL[0].intensity = 10; statues(T); const k = ease(t / d); PAIR(0, 20, Math.PI, T, { expr: 'scared' }, { expr: 'scared' }); holdPop(jon);
    return { wide: rig(Vk(-3, 4.4, 18 - k * 14), Vk(6, 5, 4 - k * 14), 40), close: rig(Vk(-3, 4.4, 18), Vk(6, 5, 4), 40) }; },
  c_closer(t, T) { nightK(); KL[0].intensity = 10; const near = t < 1.2 ? 0.0 : 1.0; statues(T, near, { expr: 'happy' }, Vk(0, 0, 18)); PAIR(0, 18, Math.PI, T, { expr: 'scared' }, { expr: 'scared' }); holdPop(jon);
    return { wide: rig(Vk(0, 7, 30), Vk(0, 4.4, 6), 44), close: rig(Vk(2.4, 5.8, 14), Vk(4, 5.6, 7), 32) }; },
  c_wink(t, T) { nightK(); KL[0].intensity = 10; statues(T, 1, { expr: 'happy' }, Vk(0, 0, 18)); const c = CLOWN[1]; animRbx(c, T, { expr: t > 1.0 && t < 1.5 ? 'happyclosed' : 'happy' }); kstick('WINK!', V(c.position.x, 8, c.position.z), t, 1.0, 3);
    PAIR(0, 18, Math.PI, T, { expr: 'scared', talk: 1 }, { expr: 'scared' });
    return { wide: rig(V(c.position.x - 4, 5.8, c.position.z + 10), V(c.position.x, 5.2, c.position.z), 34), close: rig(V(c.position.x - 4, 5.8, c.position.z + 10), V(c.position.x, 5.2, c.position.z), 34) }; },
  c_scream(t, T) { nightK(); KL[0].intensity = 10; statues(T, 1, { expr: 'happy' }, Vk(0, 0, 18)); PAIR(0, 18, Math.PI, T, { expr: 'shocked', talk: 1, cheer: 1 }, { expr: 'shocked', stand: 1 }); popFly(Vk(-2, 6, 18), t - 0.3); kstick('POP!', Vk(-3, 9, 18), t, 0.4, 3.4);
    const w = rig(Vk(0, 6.8, 6), Vk(0, 5, 18), 48); return { wide: w, close: rig(Vk(-1.6, 6, 11), Vk(-2, 5.4, 18), 36), shake: w }; },
  c_maze(t, T, d) { nightK(); const k = ease(t / d); const f = funhouse.position; atk(jon, -6 - k * 8, 2, -Math.PI / 2); animJon(jon, T, { expr: 'scared', run: 1 }); atk(tank, -3 - k * 8, 4, -Math.PI / 2); animTank(tank, T, { expr: 'scared', run: 1 });
    return { wide: rig(Vk(6, 9, 18), Vk(-14, 5, -2), 46), close: rig(Vk(6, 9, 18), Vk(-14, 5, -2), 46) }; },
  c_hundred(t, T, d) { env({ x: MZX, z: 0, sunI: 0.3, hemiI: 1.5, exp: 1.15, fog: '#2a1a5a', fogN: 40, fogF: 160 }); clones(T); at(jon, MZX, 4, Math.PI); animJon(jon, T, { expr: 'shocked' }); at(tank, MZX + 3, 6, Math.PI + 0.3); animTank(tank, T, { expr: 'shocked' }); const k = ease(t / d);
    return { wide: rig(Vm(0, 9 + k * 3, 20 + k * 4), Vm(0, 4, -4), 48), close: rig(Vm(0, 9, 20), Vm(0, 4, -4), 48) }; },
  c_smiling(t, T) { env({ x: MZX, z: 0, sunI: 0.3, hemiI: 1.5, exp: 1.15, fog: '#2a1a5a', fogN: 40, fogF: 160 }); clones(T, { scream: 1, smile: 1 }); at(jon, MZX, 4, Math.PI); animJon(jon, T, { expr: 'scared', talk: 1 }); at(tank, MZX + 3, 6, Math.PI + 0.3); animTank(tank, T, { expr: 'scared' });
    const s = CLONES[SMILEY].position; return { wide: rig(Vm(0, 8, 20), Vm(0, 4, -4), 48), close: rig(V(s.x + 0.6, 6.8, s.z + 11), V(s.x, 6.2, s.z), 40) }; },
  c_wave(t, T) { env({ x: MZX, z: 0, sunI: 0.3, hemiI: 1.2, exp: 1.05, fog: '#2a1a5a', fogN: 40, fogF: 160 }); clones(T, { smile: 1, wave: 1 }); at(jon, MZX, 4, Math.PI); animJon(jon, T, { expr: 'scared' }); at(tank, MZX + 3, 6, Math.PI + 0.3); animTank(tank, T, { expr: 'scared' });
    const s = CLONES[SMILEY].position; return { wide: rig(Vm(0, 8, 20), Vm(s.x - MZX, 4.6, s.z), 44), close: rig(Vm(0, 8, 20), Vm(s.x - MZX, 4.6, s.z), 44) }; },
  c_notme(t, T) { env({ x: MZX, z: 0, sunI: 0.3, hemiI: 1.5, exp: 1.15, fog: '#2a1a5a', fogN: 40, fogF: 160 }); clones(T, { smile: 1 }); at(jon, MZX, 6, 0.3); animJon(jon, T, { expr: 'scared', talk: 1 }); at(tank, MZX + 3.4, 6.6, -0.4); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(Vm(1.4, 6.4, 17), Vm(1.4, 4.6, 4), 40), close: rig(Vm(1.4, 6.4, 17), Vm(1.4, 4.6, 4), 40) }; },
  c_train(t, T, d) { nightK(); const g = ghostFront.position; const k = ease(t / d); atk(jon, 4 + k * 6, -9, Math.PI / 2); animJon(jon, T, { expr: 'scared', run: 1 }); atk(tank, 2 + k * 6, -6.6, Math.PI / 2); animTank(tank, T, { expr: 'scared', run: 1 });
    return { wide: rig(Vk(-8, 8, 10), Vk(16, 5, -8), 46), close: rig(Vk(-8, 8, 10), Vk(16, 5, -8), 46) }; },
  c_start(t, T, d) { env({ x: GTX, z: 0, sunI: 0.2, hemiI: 0.4, exp: 1.0, fog: '#0a0606', fogN: 20, fogF: 80 }); gtLight.intensity = 20; const z = -t * 4; cart.visible = true; cart.position.set(GTX, 0, z); gtLight.position.set(GTX, 8, z + 6);
    at(jon, GTX - 1.2, z - 1, Math.PI, 1.0); animJon(jon, T, { sit: 1, expr: 'scared' }); at(tank, GTX + 1.2, z + 0.4, Math.PI, 1.2); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(Vg2(3, 7, z + 12), Vg2(0, 3, z - 4), 46), close: rig(Vg2(3, 7, z + 12), Vg2(0, 3, z - 4), 46) }; },
  c_ride(t, T) { env({ x: GTX, z: 0, sunI: 0.2, hemiI: 0.4, exp: 1.0, fog: '#0a0606', fogN: 20, fogF: 80 }); const z = -8 - t * 5; cart.visible = true; cart.position.set(GTX, 0, z); gtLight.intensity = 26 + Math.sin(T * 25) * 8; gtLight.position.set(GTX, 8, z - 2);
    at(jon, GTX - 0.6, z - 0.4, Math.PI, 1.0); animJon(jon, T, { sit: 1, expr: 'scared', talk: 1 }); jon.userData.armL.rotation.set(-1.4, 0, -0.9); jon.userData.armR.rotation.set(-1.4, 0, -0.9); at(tank, GTX + 1.4, z + 0.4, Math.PI, 1.2); animTank(tank, T, { expr: 'scared', stand: 1 });
    SKEL.forEach((s, i) => { s.visible = true; const sz = z - 8 - i * 7; const up = clamp01((t - i * 0.6) / 0.25); at(s, GTX + (i % 2 ? 5 : -5), sz, i % 2 ? -Math.PI / 2 : Math.PI / 2, -6 + up * 6); animRbx(s, T + i, { expr: 'laugh', cheer: 1 }); });
    BATS.forEach((b, i) => { b.visible = true; const ph = (T * 0.6 + hash(i)) % 1; b.position.set(GTX + (hash(i + 1) - 0.5) * 12, 6 + hash(i + 2) * 5, z - 20 + ph * 26); b.userData.w1.rotation.z = Math.sin(T * 20 + i) * 0.7; b.userData.w2.rotation.z = -Math.sin(T * 20 + i) * 0.7; });
    const w = rig(Vg2(2, 5.4, z - 9), Vg2(0, 3.6, z), 50); return { wide: w, close: w, shake: w }; },
  c_hand(t, T) { env({ x: GTX, z: 0, sunI: 0.2, hemiI: 0.4, exp: 1.0, fog: '#0a0606', fogN: 20, fogF: 80 }); const z = -30; cart.visible = true; cart.position.set(GTX, 0, z); gtLight.intensity = 16; gtLight.position.set(GTX, 7, z - 4);
    at(jon, GTX - 0.6, z - 0.4, Math.PI, 1.0); animJon(jon, T, { sit: 1, expr: t > 1.6 ? 'shocked' : 'scared' }); jon.userData.armR.rotation.set(-1.2, 0, 0.2); holdPop(jon); at(tank, GTX + 1.4, z + 0.4, Math.PI, 1.2); animTank(tank, T, { expr: 'scared' });
    const k = t < 1.2 ? clamp01((t - 0.3) / 0.6) : 1 - clamp01((t - 1.4) / 0.5); glove.visible = true; const pp = popcorn.position; glove.position.set(pp.x - 6 + k * 5.4, pp.y + 1.2, pp.z); glove.rotation.set(0, Math.PI / 2, 0);
    return { wide: rig(V(pp.x + 2, pp.y + 2.4, pp.z - 7), V(pp.x - 1, pp.y + 0.4, pp.z), 40), close: rig(V(pp.x + 1.4, pp.y + 1.6, pp.z - 4.4), V(pp.x - 0.6, pp.y + 0.6, pp.z), 36) }; },
  c_remember(t, T) { nightK(); const p = feedSign.position; KL[0].intensity = 12; return { wide: rig(V(p.x - 1.4, 5.5, p.z + 6), V(p.x, 5.4, p.z), 34), close: rig(V(p.x - 1.4, 5.5, p.z + 6), V(p.x, 5.4, p.z), 34) }; },
  c_smell(t, T) { nightK(); KL[0].intensity = 10; CLOWN.forEach((c, i) => { const [x, z] = STATUE[i]; clownAt(i, x * 0.8, z, (x > 0 ? -1 : 1) * Math.PI / 2 + Math.sin(T + i) * 0.4, T, { expr: 'happy', walk: 0 }); c.userData.neck.rotation.x = -0.3; c.userData.body.position.y = Math.abs(Math.sin(T * 6 + i)) * 0.3; });
    return { wide: rig(Vk(14, 16, 30), Vk(0, 3, 2), 46), close: rig(Vk(14, 16, 30), Vk(0, 3, 2), 46) }; },
  c_wantjon(t, T, d) { nightK(); KL[4].intensity = 14; const k = ease(t / d); PAIR(10, -4, Math.PI / 2 + 0.6, T, { expr: 'scared' }, { expr: 'scared', stand: 1 }); holdPop(jon);
    CLOWN.forEach((c, i) => { const a = -0.9 + i * 0.26; const r = 18 - k * 8; clownAt(i, 10 - Math.cos(a) * r, -4 + Math.sin(a) * r, Math.PI / 2 - a, T, { expr: 'happy', walk: 1, y: Math.abs(Math.sin(T * 7 + i)) * 1.2, cheer: 1 }); }); kstick('HONK!', Vk(-2, 9, -4), t, 0.4, 3.6);
    return { wide: rig(Vk(20, 12, 18), Vk(0, 3, -4), 50), close: rig(Vk(20, 12, 18), Vk(0, 3, -4), 50) }; },
  c_takeit(t, T) { nightK(); KL[4].intensity = 14; atk(jon, 10, -4, -Math.PI / 2 + 0.4); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.armR.rotation.set(-2.8, 0, -0.2); holdPop(jon); atk(tank, 12.6, -1.6, -Math.PI / 2 + 0.4); animTank(tank, T, { expr: 'scared', stand: 1 });
    CLOWN.forEach((c, i) => { const a = -0.9 + i * 0.26; clownAt(i, 10 - Math.cos(a) * 10, -4 + Math.sin(a) * 10, Math.PI / 2 - a, T, { expr: 'happy', cheer: 1 }); });
    const w = rig(Vk(18, 7.4, 6), Vk(9, 5.6, -4), 40); return { wide: w, close: w, shake: w }; },
  c_throw(t, T, d) { nightK(); KL[4].intensity = 14; atk(jon, 10, -4, -Math.PI / 2 + 0.4); animJon(jon, T, { expr: t > 1.8 ? 'scared' : 'smug' }); atk(tank, 12.6, -1.6, -Math.PI / 2 + 0.4); animTank(tank, T, { expr: 'meh' }); popFly(Vk(4, 7, -4), t - 0.2, 10, 9);
    CLOWN.forEach((c, i) => { const a = -0.9 + i * 0.26; clownAt(i, 10 - Math.cos(a) * 10, -4 + Math.sin(a) * 10, (t > 1.8 ? Math.PI / 2 - a : Math.PI / 2 - a + Math.PI), T, { expr: t > 1.8 ? 'happy' : 'laugh', cheer: t < 1.8 ? 1 : 0, y: t < 1.8 ? Math.abs(Math.sin(T * 7 + i)) * 2 : 0 }); });
    return { wide: rig(Vk(22, 13, 18), Vk(2, 3, -4), 50), close: rig(Vk(22, 13, 18), Vk(2, 3, -4), 50) }; },
  c_climb(t, T, d) { nightK(); KL[3].intensity = 16; wheelAt(0); const g = gondPos(); const k = ease(t / d); at(jon, g.x - 1.2, g.z + 4 - k * 4, Math.PI, k * (g.y - 4)); animJon(jon, T, { expr: 'scared', walk: k < 1 ? 1 : 0 }); at(tank, g.x + 1.4, g.z + 5 - k * 5, Math.PI, k * (g.y - 4)); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(Vk(10, 8, -12), V(g.x, 6, g.z), 44), close: rig(Vk(10, 8, -12), V(g.x, 6, g.z), 44) }; },
  c_moving(t, T, d) { nightK(); KL[3].intensity = 16; const ang = ease(t / d) * 1.3; wheelAt(ang); const g = gondPos(); at(jon, g.x - 1.0, g.z, 0, g.y - 3.0); animJon(jon, T, { sit: 1, expr: 'shocked' }); at(tank, g.x + 1.4, g.z, 0, g.y - 3.6); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V(g.x + 3, g.y + 1, g.z + 14), V(g.x, g.y - 2, g.z), 40), close: rig(V(g.x + 1, g.y, g.z + 8), V(g.x - 0.6, g.y - 1.8, g.z), 34) }; },
  c_top(t, T, d) { nightK(); KL[3].intensity = 16; const ang = 1.3 + ease(clamp01(t / 1.2)) * (Math.PI - 1.3); wheelAt(ang); const g = gondPos(); GONDS[OURG].rotation.z = Math.sin(T * 3) * 0.08 * (t > 1.2 ? 1 : 0); at(jon, g.x - 1.0, g.z, 0, g.y - 3.0); animJon(jon, T, { sit: 1, expr: 'scared' }); at(tank, g.x + 1.4, g.z, 0, g.y - 3.6); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V(g.x + 18, g.y - 6, g.z + 30), V(g.x, g.y - 4, g.z), 44), close: rig(V(g.x + 18, g.y - 6, g.z + 30), V(g.x, g.y - 4, g.z), 44) }; },
  c_below(t, T) { nightK(); KL[3].intensity = 16; wheelAt(Math.PI); const g = gondPos(); CLOWN.forEach((c, i) => { clownAt(i, -6 + i * 1.8, -28 + (i % 2) * 2.4, Math.PI, T * 0.0001, { expr: 'happy' }); c.userData.neck.rotation.x = -0.6; });
    return { wide: rig(V(g.x, g.y - 2, g.z + 2), Vk(0, 0, -26), 50), close: rig(V(g.x, g.y - 2, g.z + 2), Vk(0, 0, -26), 50) }; },
  c_idea(t, T) { nightK(); wheelAt(Math.PI); const g = gondPos(); at(jon, g.x - 1.0, g.z, 0, g.y - 3.0); animJon(jon, T, { sit: 1, expr: 'happy', talk: 1 }); at(tank, g.x + 1.4, g.z, 0, g.y - 3.6); animTank(tank, T, { expr: 'meh' }); holdTeddy(tank, g.y - 3.6); teddy.scale.setScalar(0.5);
    kbulb.visible = true; kbulb.position.set(g.x - 1.0, g.y + 1.0, g.z); kbulb.scale.setScalar(pop(t, 0.2));
    return { wide: rig(V(g.x + 0.4, g.y - 0.4, g.z + 11), V(g.x, g.y - 1.8, g.z), 36), close: rig(V(g.x + 0.4, g.y - 0.4, g.z + 11), V(g.x, g.y - 1.8, g.z), 36) }; },
  c_dislike(t, T) { nightK(); wheelAt(Math.PI); const g = gondPos(); at(jon, g.x - 1.0, g.z, 0, g.y - 3.0); animJon(jon, T, { sit: 1, expr: 'smug' }); at(tank, g.x + 1.4, g.z, 0, g.y - 3.6); animTank(tank, T, { expr: 'meh' }); holdTeddy(tank, g.y - 3.6); teddy.scale.setScalar(0.5);
    return { wide: rig(V(g.x + 2, g.y - 0.6, g.z + 7.5), V(g.x + 1.2, g.y - 1.6, g.z), 32), close: rig(V(g.x + 2, g.y - 0.6, g.z + 7.5), V(g.x + 1.2, g.y - 1.6, g.z), 32) }; },
  c_teddy(t, T, d) { nightK(); wheelAt(Math.PI); const g = gondPos(); at(jon, g.x - 1.0, g.z, 0, g.y - 3.0); animJon(jon, T, { sit: 1, expr: 'laugh', cheer: 1 }); at(tank, g.x + 1.4, g.z, 0, g.y - 3.6); animTank(tank, T, { expr: 'shocked' });
    const k = clamp01((t - 0.4) / (d - 0.4)); teddy.visible = true; teddy.scale.setScalar(0.9); teddy.position.set(g.x, g.y - 2 - k * k * (g.y - 2), g.z + 2 + k * 4); teddy.rotation.set(T * 4, T * 3, 0);
    return { wide: rig(V(g.x + 14, g.y - 8, g.z + 26), V(g.x, g.y / 2, g.z + 4), 46), close: rig(V(g.x + 14, g.y - 8, g.z + 26), V(g.x, g.y / 2, g.z + 4), 46) }; },
  c_dance(t, T) { nightK(); KL[3].intensity = 16; wheelAt(Math.PI); teddy.visible = true; teddy.scale.setScalar(1.05); const tp = Vk(0, 0, -22); teddy.position.set(tp.x, Math.abs(Math.sin(T * 4)) * 1.5, tp.z); teddy.rotation.set(0, T * 2, 0);
    CLOWN.forEach((c, i) => { const a = i / 8 * 6.283 + T * 0.8; clownAt(i, Math.cos(a) * 5, -22 + Math.sin(a) * 5, -a, T, { expr: 'laugh', cheer: 1, y: Math.abs(Math.sin(T * 6 + i)) * 0.8 }); });
    return { wide: rig(Vk(0, 10, -4), Vk(0, 3, -22), 46), close: rig(Vk(0, 10, -4), Vk(0, 3, -22), 46) }; },
  c_forgot(t, T, d) { nightK(); KL[3].intensity = 16; wheelAt(Math.PI); const k = ease(t / d); teddy.visible = true; teddy.position.set(KX - 4 - k * 10, 2.4, -24); teddy.rotation.set(0, -Math.PI / 2, 0);
    CLOWN.forEach((c, i) => clownAt(i, -2 - k * 10 + (i % 4) * 1.6, -26 + Math.floor(i / 4) * 3, -Math.PI / 2, T, { expr: 'happy', walk: 1, cheer: i < 2 ? 1 : 0 }));
    const g = gondPos(); at(jon, g.x - 1.0, g.z, 0, g.y - 3.0); animJon(jon, T, { sit: 1, expr: 'happy' }); at(tank, g.x + 1.4, g.z, 0, g.y - 3.6); animTank(tank, T, { expr: 'smug' });
    return { wide: rig(Vk(14, 9, -6), Vk(-6, 4, -24), 46), close: rig(V(g.x + 0.4, g.y - 0.4, g.z + 11), V(g.x, g.y - 1.8, g.z), 36) }; },
  c_rungate(t, T, d) { nightK(); const k = ease(t / d); const z = -10 + k * 34; PAIR(0, z, 0, T, { expr: 'scared', run: 1 }, { expr: 'happy', run: 1 }); statues(T, 0); CLOWN.forEach(c => c.visible = false); PED.forEach(p => p.visible = true);
    return { wide: rig(Vk(6, 7, z + 16), Vk(0, 4, z), 44), close: rig(Vk(6, 7, z + 16), Vk(0, 4, z), 44) }; },
  c_break(t, T) { nightK({ hemiI: 0.7 }); KL[0].intensity = 14; const br = t > 1.1; chain.visible = !br; if (br) { burst(KX, 3.4, 30.3, t - 1.1, 3, 30, 0.8); gateL.rotation.y = -clamp01((t - 1.2) / 0.6) * 1.2; gateR.rotation.y = clamp01((t - 1.2) / 0.6) * 1.2; kstick('SNAP!', Vk(0, 7, 30.5), t, 1.1, 3.6); }
    atk(tank, 0, 27.8, Math.PI); animTank(tank, T, { expr: br ? 'smug' : 'angry', stand: 1, flex: br ? 1 : 0 }); atk(jon, -4, 25, Math.PI - 0.4); animJon(jon, T, { expr: br ? 'shocked' : 'scared' });
    return { wide: rig(Vk(-7, 7, 16), Vk(-1, 5, 28), 44), close: rig(Vk(-3.6, 8, 20), Vk(0, 7, 27.6), 34) }; },
  c_home(t, T, d) { morning(); const k = ease(t / d); at(jon, HSX - 1.6, 22 - k * 18, Math.PI); animJon(jon, T, { expr: 'happy', run: 1 }); at(tank, HSX + 1.8, 24 - k * 18, Math.PI); animTank(tank, T, { expr: 'happy', run: 1 }); hdoor.rotation.y = -1.4 * clamp01((t - d + 0.6) / 0.4);
    return { wide: rig(Vh2(12, 8, 34), Vh2(0, 5, 4), 46), close: rig(Vh2(12, 8, 34), Vh2(0, 5, 4), 46) }; },
  c_knock(t, T) { morning(); at(jon, HSX - 1.4, -4, Math.PI - 0.5, 0); animJon(jon, T, { expr: 'shocked' }); at(tank, HSX + 2.4, -6, Math.PI + 0.5); animTank(tank, T, { expr: 'meh' }); kstick('KNOCK KNOCK', Vh2(0, 8.4, -0.8), t, 0.5, 5);
    return { wide: rig(Vh2(4, 6.6, -14), Vh2(0, 4.4, 0), 44), close: rig(Vh2(4, 6.6, -14), Vh2(0, 4.4, 0), 44) }; },
  c_door(t, T) { morning(); hdoor.rotation.y = -1.6 * clamp01(t / 0.6); at(jon, HSX - 1.4, -3, Math.PI, 0); animJon(jon, T, { expr: t > 0.8 ? 'shocked' : 'happy' }); at(tank, HSX + 2.4, -6, Math.PI + 0.3); animTank(tank, T, { expr: t > 0.8 ? 'shocked' : 'meh' });
    const c = clownAt(0, HSX - KX, 2.6, Math.PI, T, { expr: 'happy', wave: 1 }); c.position.x = HSX; holdPop(c);
    return { wide: rig(Vh2(3, 6.4, -14), Vh2(0, 4.6, 0), 42), close: rig(Vh2(0.8, 6.2, -6.4), Vh2(0, 5.6, 2.6), 36) }; },
  c_tomorrow(t, T) { morning(); hdoor.rotation.y = -1.6; const c = clownAt(0, HSX - KX, 2.6, Math.PI, T, { expr: 'happy', talk: 1 }); c.position.x = HSX; holdPop(c); at(jon, HSX - 1.4, -3, Math.PI, 0); animJon(jon, T, { expr: 'shocked' }); kstick('HONK!', Vh2(1.8, 8, 2.6), t, 0.9, 3);
    return { wide: rig(Vh2(0.6, 6.2, -5.6), Vh2(0, 5.6, 2.6), 34), close: rig(Vh2(0.6, 6.2, -5.6), Vh2(0, 5.6, 2.6), 34) }; },
  c_faint(t, T) { morning(); hdoor.rotation.y = -1.6; const c = clownAt(0, HSX - KX, 2.6, Math.PI, T, { expr: 'happy', wave: 1 }); c.position.x = HSX; const k = clamp01(t / 0.5); at(jon, HSX - 1.4, -3 - k * 2.4, Math.PI, 0); animJon(jon, T, { expr: 'happyclosed' }); jon.rotation.x = -k * 1.5; jon.position.y = k * 1.2;
    at(tank, HSX + 1.6, -1.2, Math.PI + 0.3); animTank(tank, T, { expr: 'happy', stand: 1 }); holdPop(tank); kstick('CHOMP!', Vh2(2.6, 8.4, -1.2), t, 1.0, 3.4);
    return { wide: rig(Vh2(4, 7, -14), Vh2(0, 3.4, -2), 44), close: rig(Vh2(3.6, 7.4, -9), Vh2(1.6, 6.4, -1.2), 34) }; },
  c_comment(t, T) { morning(); hdoor.rotation.y = -1.6; at(tank, HSX + 1.6, -4, Math.PI); animTank(tank, T, { expr: 'happy', talk: 1 }); at(jon, HSX - 2.6, -5.8, 0, 1.2); animJon(jon, T, { expr: 'happyclosed' }); jon.rotation.x = -1.5;
    const c = clownAt(0, HSX - KX, 3.4, Math.PI, T, { expr: 'happy', wave: 1 }); c.position.x = HSX - 1;
    return { wide: rig(Vh2(1, 6.4, -15), Vh2(0.4, 4.2, -2), 42), close: rig(Vh2(1, 6.4, -15), Vh2(0.4, 4.2, -2), 42) }; },
  c_end(t, T) { morning(); hdoor.rotation.y = -1.6; at(tank, HSX + 1.6, -4, Math.PI); animTank(tank, T, { expr: 'smug', flex: 1 }); at(jon, HSX - 2.6, -5.8, 0, 1.2); animJon(jon, T, { expr: 'happyclosed' }); jon.rotation.x = -1.5;
    const c = clownAt(0, HSX - KX, 3.4, Math.PI, T, { expr: 'happy', wave: 1 }); c.position.x = HSX - 1; kstick('HONK!', Vh2(-1, 8.6, 3.4), t, 1.2, 3);
    return { wide: rig(Vh2(1, 6.4, -15), Vh2(0.4, 4.2, -2), 42), close: rig(Vh2(1, 6.4, -15), Vh2(0.4, 4.2, -2), 42) }; },
};
