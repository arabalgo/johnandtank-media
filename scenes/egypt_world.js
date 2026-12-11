// ===== JOHN & TANK in EGYPT (6 Dec 2026): set 1 = Giza (stepped pyramid to climb, big pyramids, Sphinx), set 2 = Cairo koshari street.
// Everything is built in code (no downloads, no licences). Needs town_base.js + jt_world.js. Prefix: eg
const EP = { x: 2000, z: 0 };   // Giza
const EK = { x: 2300, z: 0 };   // Cairo street
const egAt = (o, b, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(b.x + x, y, b.z + z); o.rotation.set(0, ry, 0); return o; };
const egCam = (b, p, l, fov = 40) => rig(V(b.x + p[0], p[1], b.z + p[2]), V(b.x + l[0], l[1], b.z + l[2]), fov);
const egG = (parent) => { const g = new THREE.Group(); (parent || scene).add(g); return g; };

// ---------------------------------------------------------------- textures
const egSand = noiseTex('#e6c68a', ['#ddb878', '#efd39c', '#d6b06c', '#f2dcaa'], 6000, 256, [40, 40], 4);
const egBlockTex = (base, rep) => canvasTex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); let k = 0;
  for (let y = 0; y < 256; y += 32) for (let x = (y / 32 % 2) * -24; x < 256; x += 48) { const v = hash(k++); g.fillStyle = `rgba(${v > 0.5 ? '255,240,200' : '90,60,20'},${0.05 + v * 0.09})`; g.fillRect(x, y, 48, 32); }
  g.strokeStyle = 'rgba(80,50,15,0.35)'; g.lineWidth = 3; for (let y = 0; y <= 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let y = 0; y < 256; y += 32) for (let x = (y / 32 % 2) * -24; x < 256; x += 48) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } }, rep);
const egStone = M('#ffffff', { map: egBlockTex('#dcb978', [4, 1]), roughness: 0.9 });
const egStoneBig = (rep) => M('#ffffff', { map: egBlockTex('#d7b272', rep), roughness: 0.9 });

// ---------------------------------------------------------------- SET 1: Giza
const PG = egG();
const pgGround = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), M('#ffffff', { map: egSand, roughness: 1 })); pgGround.rotation.x = -Math.PI / 2; pgGround.position.set(EP.x, 0, EP.z - 100); pgGround.receiveShadow = true; PG.add(pgGround);
// far smooth pyramids
function egPyramid(x, z, r, h, parent) { const m = mesh(new THREE.ConeGeometry(r, h, 4), M('#ffffff', { map: egBlockTex('#d9b676', [8, 5]), roughness: 0.9 })); m.rotation.y = Math.PI / 4; m.position.set(EP.x + x, h / 2, z); parent.add(m); return m; }
egPyramid(34, -105, 52, 42, PG); egPyramid(-26, -135, 44, 35, PG); egPyramid(70, -85, 24, 19, PG);
// the stepped pyramid John climbs: 14 layers, front face toward the camera (+z)
const FP = { cx: 5, cz: -13, layers: 14, step: 0.85, h: 1.1, hw0: 13 };
const fpHW = (i) => FP.hw0 - FP.step * i;
const fpTop = (i) => (i + 1) * FP.h;                       // y of the top of layer i
const fpFront = (i) => FP.cz + fpHW(i);                    // z of the front edge of layer i
const fpG = egG(PG);
for (let i = 0; i < FP.layers; i++) { const w = fpHW(i) * 2; const b = B(w, FP.h, w, M('#ffffff', { map: egBlockTex(i % 2 ? '#dbb675' : '#d3ad6d', [Math.max(1, w / 6), 1]), roughness: 0.9 }), EP.x + FP.cx, FP.h / 2 + i * FP.h, FP.cz, fpG); }
const egCap = mesh(new THREE.ConeGeometry(fpHW(FP.layers - 1) * 1.45, 2.4, 4), M('#e9c46a', { roughness: 0.5, metalness: 0.3 })); egCap.rotation.y = Math.PI / 4; egCap.position.set(EP.x + FP.cx, FP.layers * FP.h + 1.2, FP.cz); fpG.add(egCap);
// Sphinx (faces +z)
function egSphinx() { const g = new THREE.Group(); const sm = M('#d9b36e', { roughness: 0.9 }), dk = M('#2b2118', { roughness: 0.6 }), st = M('#ffffff', { map: canvasTex(64, 64, (c) => { for (let y = 0; y < 64; y += 8) { c.fillStyle = (y / 8) % 2 ? '#2f5fa8' : '#e8c15a'; c.fillRect(0, y, 64, 8); } }), roughness: 0.7 });
  R(4.6, 2.6, 8.4, sm, 0, 1.4, -1.0, g, 0.5); R(4.2, 3.2, 3.4, sm, 0, 2.2, -3.6, g, 0.5);   // body + haunch
  R(2.2, 3.0, 2.0, sm, 0, 3.6, 2.4, g, 0.3);                                             // chest riser
  R(2.7, 2.9, 2.5, sm, 0, 5.3, 3.0, g, 0.4);                                             // head
  R(3.5, 3.4, 1.2, st, 0, 5.4, 2.1, g, 0.2); for (const s of [-1, 1]) R(0.7, 3.6, 2.4, st, s * 1.7, 4.7, 3.2, g, 0.15);   // headdress
  for (const s of [-1, 1]) { B(0.5, 0.26, 0.2, dk, s * 0.6, 5.6, 4.27, g); R(1.1, 0.8, 4.2, sm, s * 1.1, 0.9, 5.6, g, 0.3); }   // eyes + paws
  B(0.4, 0.8, 0.5, M('#c79f5c'), 0, 5.1, 4.35, g); B(0.9, 0.18, 0.2, dk, 0, 4.55, 4.28, g);  // nose + mouth
  return g; }
const egSph = egSphinx(); egSph.position.set(EP.x - 15, 0, -24); egSph.scale.setScalar(1.9); PG.add(egSph);
function egPalm(x, z, s = 1, parent = PG) { const g = new THREE.Group(); g.position.set(EP.x + x, 0, z); g.scale.setScalar(s); parent.add(g);
  const tr = mesh(new THREE.CylinderGeometry(0.28, 0.42, 7, 8), M('#8a6a3d')); tr.position.y = 3.5; tr.rotation.z = 0.08; g.add(tr);
  for (let i = 0; i < 8; i++) { const l = R(0.5, 0.12, 4.2, M(i % 2 ? '#3f8a3c' : '#4a9a45'), Math.sin(i * 0.785) * 1.9, 7.1, Math.cos(i * 0.785) * 1.9, g, 0.05); l.rotation.y = i * 0.785; l.rotation.x = -0.35; l.position.y = 6.9; }
  return g; }
[[-30, -8], [24, -2], [-42, -30], [40, -30], [-6, -44]].forEach(([x, z], i) => egPalm(x, z, 1.3 + hash(i) * 0.5));
for (let i = 0; i < 18; i++) { const r = Sp(0.5 + hash(i) * 0.9, M('#c9a46b', { roughness: 1, flatShading: true }), EP.x - 45 + hash(i + 3) * 90, 0.2, -4 - hash(i + 9) * 50, PG, 6); r.scale.y = 0.6; }
const egSignNC = textSprite('NO CLIMBING', { w: 3.6, color: '#b71c1c', bg: '#fff59d' });

// ---------------------------------------------------------------- SET 2: Cairo koshari street
const KG = egG();
const kgGround = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), M('#ffffff', { map: noiseTex('#c9a779', ['#bc9a6b', '#d4b685', '#b08e60'], 5000, 256, [30, 30], 3), roughness: 1 })); kgGround.rotation.x = -Math.PI / 2; kgGround.position.set(EK.x, 0, EK.z - 20); kgGround.receiveShadow = true; KG.add(kgGround);
const egFacade = (c, rep) => canvasTex(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(0,0,0,0.07)'; for (let y = 0; y < 256; y += 64) g.fillRect(0, y, 256, 4);
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const x = 20 + q * 80, y = 20 + r * 78; g.fillStyle = '#6d4c2f'; g.fillRect(x - 4, y - 4, 48, 64); g.fillStyle = (r + q) % 2 ? '#2a3a55' : '#ffd37a'; g.beginPath(); g.moveTo(x, y + 56); g.lineTo(x, y + 18); g.arc(x + 20, y + 18, 20, Math.PI, 0); g.lineTo(x + 40, y + 56); g.fill(); } }, rep);
function egBuilding(x, z, w, d, h, color, sideSign) { const g = egG(KG); g.position.set(EK.x + x, 0, z);
  B(w, h, d, M(color, { roughness: 0.95 }), 0, h / 2, 0, g);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.96, h * 0.96), M('#ffffff', { map: egFacade(color, [Math.max(1, Math.round(w / 9)), Math.max(1, Math.round(h / 9))]), roughness: 0.9 })); f.position.set(-sideSign * (w / 2 + 0.04), h / 2, 0); f.rotation.y = -sideSign * Math.PI / 2; g.add(f);
  B(w + 0.6, 0.6, d + 0.6, M('#6d4c2f'), 0, h + 0.3, 0, g);
  for (let k = 0; k < 2; k++) { B(1.4, 0.3, d * 0.5, M('#5d4037'), -sideSign * (w / 2 + 0.7), 6 + k * 5.5, 0, g); B(0.12, 1.1, d * 0.5, M('#5d4037'), -sideSign * (w / 2 + 1.35), 6.6 + k * 5.5, 0, g); }
  return g; }
[[-12, 10, 8, 14, 14, '#e8b86d'], [-12, -4, 8, 14, 17, '#d98a5a'], [-12, -18, 8, 14, 13, '#f0d9a8'], [12, 10, 8, 14, 16, '#c97b63'], [12, -4, 8, 14, 12, '#e9c98b'], [12, -18, 8, 14, 15, '#d9a15f']].forEach(([x, z, w, d, h, c]) => egBuilding(x, z, w, d, h, c, Math.sign(x)));
B(34, 18, 2, M('#e3b97b'), EK.x, 9, -27, KG);   // back wall
{ const arch = new THREE.Mesh(new THREE.CircleGeometry(4, 24, 0, Math.PI), M('#3a2b20')); arch.position.set(EK.x, 7, -25.9); KG.add(arch); B(8, 7, 0.1, M('#3a2b20'), EK.x, 3.5, -25.9, KG); }
// bunting + lanterns
const egFlags = ['#e53935', '#fdd835', '#43a047', '#1e88e5', '#fb8c00', '#8e24aa'];
for (const zz of [8, -6, -14]) for (let i = 0; i < 16; i++) { const t = i / 15; const f = mesh(new THREE.ConeGeometry(0.45, 0.9, 3), M(egFlags[i % 6])); f.rotation.x = Math.PI; f.rotation.y = Math.PI / 6; f.position.set(EK.x - 8.5 + t * 17, 13.6 - Math.sin(t * Math.PI) * 1.4 - 0.45, zz); KG.add(f); }
function egLantern(x, y, z, c = '#ffb300') { const g = egG(KG); g.position.set(EK.x + x, y, z); Cy(0.04, 0.04, 1.5, M('#333'), 0, 1.2, 0, g, 6); Cy(0.35, 0.45, 1.1, M(c, { emissive: c, emissiveIntensity: 0.9, roughness: 0.4 }), 0, 0, 0, g, 8); Cy(0.1, 0.38, 0.35, M('#b71c1c'), 0, 0.72, 0, g, 8); return g; }
[[-5, 11.5, 6, '#ffb300'], [5, 11.8, 3, '#e53935'], [-2, 12.2, -9, '#ffb300'], [6, 11.5, -10, '#43a047'], [-6, 11.8, -2, '#e53935']].forEach(([x, y, z, c]) => egLantern(x, y, z, c));
// the koshari stall (counter along x, at z = -3)
const KS = egG(KG); KS.position.set(EK.x, 0, -3);
R(11, 3.4, 2.6, M('#ffffff', { map: noiseTex('#b07a4a', ['#a46f41', '#bd8855', '#9a6639'], 1200, 128, [2, 1], 3), roughness: 0.7 }), 0, 1.7, 0, KS, 0.12); B(11.4, 0.3, 3.0, M('#6d4c2f'), 0, 3.5, 0, KS);
// striped awning
{ const aw = canvasTex(128, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#d32f2f'; g.fillRect(i * 16, 0, 16, 64); } }, [1, 1]); const a = new THREE.Mesh(new THREE.PlaneGeometry(12, 4), M('#ffffff', { map: aw, side: THREE.DoubleSide })); a.position.set(0, 9.6, 0.2); a.rotation.x = -0.65; a.castShadow = false; a.receiveShadow = false; KS.add(a); for (const s of [-1, 1]) Cy(0.12, 0.12, 8.6, M('#5d4037'), s * 5.8, 4.3, -1.4, KS, 8); }
const egPotCols = ['#fff1c9', '#6d4c2f', '#e6c36b', '#c62828', '#8d5a2b'];
const egPotLbl = ['RICE', 'LENTILS', 'PASTA', 'SAUCE', 'ONIONS'];
egPotCols.forEach((c, i) => { const x = -4.2 + i * 2.1; Cy(0.95, 0.85, 1.5, M('#c4c9d1', { metalness: 0.7, roughness: 0.3 }), x, 4.4, -0.1, KS, 18); Cy(0.88, 0.88, 0.1, M(c, { roughness: 0.8 }), x, 5.12, -0.1, KS, 18); });
// bowls
const egBowlMat = M('#f4f4f2', { roughness: 0.35 });
function egBowl(full = true, s = 1) { const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.95, 0.55, 0.7, 20), egBowlMat); b.position.y = 0.35; g.add(b);
  const fill = new THREE.Group(); g.add(fill); fill.position.y = 0.7;
  Cy(0.88, 0.88, 0.12, M('#fff1c9'), 0, 0, 0, fill, 18); const ring = mesh(new THREE.TorusGeometry(0.6, 0.18, 6, 16), M('#6d4c2f')); ring.rotation.x = Math.PI / 2; ring.position.y = 0.1; fill.add(ring);
  for (let i = 0; i < 14; i++) { const p = B(0.4, 0.1, 0.12, M('#e6c36b'), Math.cos(i * 2.1) * 0.55, 0.12 + (i % 3) * 0.04, Math.sin(i * 2.1) * 0.55, fill); p.rotation.y = i; }
  const sc = Sp(0.34, M('#c62828'), 0, 0.2, 0, fill, 10); sc.scale.y = 0.6;
  for (let i = 0; i < 9; i++) B(0.2, 0.1, 0.07, M('#7a4a1b'), Math.cos(i * 1.4) * 0.35, 0.34 + (i % 2) * 0.04, Math.sin(i * 1.4) * 0.35, fill).rotation.y = i;
  for (let i = 0; i < 5; i++) Sp(0.09, M('#d9a441'), Math.cos(i * 2.4) * 0.5, 0.2, Math.sin(i * 2.4) * 0.5, fill, 6);
  fill.visible = full; g.userData.fill = fill; g.scale.setScalar(s); g.visible = false; scene.add(g); return g; }
const egBowls = [egBowl(true, 1.1), egBowl(true, 1.1), egBowl(false, 1.1), egBowl(false, 1.1), egBowl(false, 1.1), egBowl(false, 1.1)];
const egSignK = textSprite('KOSHARI', { w: 4.2, color: '#ffffff', bg: '#b71c1c' });
// tarboosh (red fez) for Amm Hassan
function egFez(av) { const f = new THREE.Group(); Cy(0.5, 0.62, 0.75, M('#c62828', { roughness: 0.6 }), 0, 0.37, 0, f, 16); const tas = B(0.05, 0.6, 0.05, M('#111'), 0.3, 0.55, 0.1, f); f.position.set(0, 1.55, 0); av.userData.neck.add(f); return f; }

// ---------------------------------------------------------------- cast
const omar = makeRbx({ skin: '#c68a5b', shirt: '#f3efe6', shirtStyle: 'tee', sleeves: 'long', pants: '#f3efe6', shoes: '#6d4c2f', hair: '#1a1a1a', hairStyle: 'curly', face: { mustache: true } }); scene.add(omar);
{ const robe = rbox(2.1, 2.7, 1.2, plastic('#f3efe6'), 0.1); robe.position.y = 1.4; omar.userData.body.add(robe); }   // galabeya over the legs
const hassan = makeRbx({ skin: '#b9774a', shirt: '#fafafa', shirtStyle: 'apron', pants: '#37474f', shoes: '#3e2723', hair: '#9e9e9e', hairStyle: 'curly', face: { mustache: true }, scale: 1.0 }); scene.add(hassan); egFez(hassan);
const EGDYN = [egSignNC, egSignK, ...egBowls];
function resetN() { EGDYN.forEach(o => { o.visible = false; }); omar.visible = false; hassan.visible = false; egBowls.forEach((b, i) => { b.userData.fill.visible = i < 2; }); }
function egEnvG() { env({ x: EP.x, z: EP.z, sunC: '#ffe2b0', sunI: 3.4, hemiI: 1.2, exp: 1.05, top: '#3d8fe0', mid: '#a9d6f2', bot: '#ffe6bd', fog: '#f1dfbd', fogN: 140, fogF: 520, sunOff: [-40, 45, 25] }); PG.visible = true; KG.visible = false; }
function egEnvK() { env({ x: EK.x, z: EK.z, sunC: '#ffd9a0', sunI: 3.0, hemiI: 1.35, exp: 1.05, top: '#4b92dc', mid: '#b9dcf2', bot: '#ffe6bd', fog: '#f1dfbd', fogN: 90, fogF: 300, sunOff: [-26, 40, 20] }); PG.visible = false; KG.visible = true; }
const egSay = (o, T, v) => animRbx(o, T, v);
function egBowlAt(i, b, x, y, z, ry = 0) { const o = egBowls[i]; o.visible = true; o.position.set(b.x + x, y, b.z + z); o.rotation.y = ry; return o; }
const fpPos = (L, dx = 0) => [FP.cx - 3 + dx, fpFront(L) - 0.7, fpTop(L)];   // [x, z, y] of John on layer L

// ---------------------------------------------------------------- shots: E1 pyramids
const SHOTSEG = {
  eg_p_hook(t, T) { egEnvG(); const [x, z, y] = fpPos(0, 2);
    egAt(jon, EP, x - 4, 5.5, 2.7); animJon(jon, T, { expr: 'happy', look: 0.4 }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: 'meh', talk: 1 }); egAt(omar, EP, -5.0, 7.0, 0.5); egSay(omar, T, { expr: 'happy' });
    egSignNC.visible = true; egSignNC.position.set(EP.x + 1.8, 5.2, 3.2); egSignNC.scale.set(3.6, 1.8, 1);
    return { wide: egCam(EP, [3, 7, 24], [4, 6.5, -4], 44), close: egCam(EP, [2.7, 6.2, 17], [2.7, 4.4, 6], 40) }; },
  eg_p_climb(t, T) { egEnvG(); const k = ease(t / 0.8); const L = 4; const [x, z, y] = fpPos(L); const [x0, z0, y0] = fpPos(0);
    egAt(jon, EP, lerp(x0, x, k), lerp(z0 + 1, z, k), 2.5, lerp(y0, y, k)); animJon(jon, T, { expr: 'happy', talk: 1, cheer: 0.6 }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: 'meh' }); egAt(omar, EP, -5.0, 7.0, 0.5); egSay(omar, T, { expr: 'happy' });
    return { wide: egCam(EP, [3, 8, 24], [4, 7, -4], 44), close: egCam(EP, [x + 4, y + 3.6, z + 13], [x, y + 3.2, z], 36) }; },
  eg_p_omar(t, T) { egEnvG(); const L = 6; const [x, z, y] = fpPos(L);
    egAt(jon, EP, x, z, 2.5, y); animJon(jon, T, { expr: 'worried', scare: 0.4 }); jon.userData.body.rotation.x = 0.1; egAt(omar, EP, -2.0, 6.0, 0.6); egSay(omar, T, { expr: 'worried', talk: 1, point: 1 }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: 'meh' });
    return { wide: egCam(EP, [3, 8, 24], [3, 7, -4], 44), close: egCam(EP, [0, 6.0, 17], [-2.0, 4.6, 6.0], 34) }; },
  eg_p_slide(t, T, d) { egEnvG(); const k = ease(t / (d * 0.75)); const [x, z, y] = fpPos(6); const gx = x + 3, gz = fpFront(0) + 4.5;
    egAt(jon, EP, lerp(x, gx, k), lerp(z, gz, k), 2.7, lerp(y, 0, k)); animJon(jon, T, { expr: k < 1 ? 'scared' : 'dizzy', scare: k < 1 ? 1 : 0 }); jon.userData.body.rotation.x = -0.5 * (1 - Math.max(0, k - 0.8) * 5);
    egAt(omar, EP, -2.0, 6.0, 0.6); egSay(omar, T, { expr: 'shocked' }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: t > d * 0.6 ? 'laugh' : 'smug', laugh: t > d * 0.6 ? 1 : 0, talk: t < d * 0.6 ? 1 : 0 });
    return { wide: egCam(EP, [3, 8, 25], [4, 5.5, -2], 46), close: egCam(EP, [3.5, 6.0, 18], [3.5, 3.4, 5.5], 38) }; },
  eg_p_intro(t, T) { egEnvG(); egAt(omar, EP, -3.2, 7.0, 0.35); egSay(omar, T, { expr: 'happy', talk: 1, wave: 1 }); egAt(jon, EP, 2.2, 7.6, -0.4); animJon(jon, T, { expr: 'happy' }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: 'meh' });
    return { wide: egCam(EP, [2, 7, 23], [2, 5.5, 2], 44), close: egCam(EP, [-0.2, 6.0, 17], [-0.8, 4.8, 7.0], 34) }; },
  eg_p_no(t, T) { egEnvG(); egAt(omar, EP, -1.6, 6.6, 0.5); egSay(omar, T, { expr: 'shocked', talk: 1, point: 1 }); egAt(jon, EP, 2.2, 7.4, -0.8); animJon(jon, T, { expr: 'worried' }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: egCam(EP, [2, 7.5, 24], [-1, 6, -1], 46), close: egCam(EP, [-0.6, 6.2, 17], [-1.6, 4.8, 6.6], 34) }; },
  eg_k_fact(t, T) { egEnvK(); egBowlAt(0, EK, 0.4, 3.65, -0.9); egBowls[0].userData.fill.visible = false; egAt(tank, EK, 2.8, 1.6, -0.6); animTank(tank, T, { expr: 'happyclosed', stand: 1, talk: 1 }); egAt(omar, EK, -3.4, 2.8, 0.5); egSay(omar, T, { expr: 'happy' }); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'happy' });
    return { wide: egCam(EK, [0.8, 8, 22], [0.8, 5, 0], 44), close: egCam(EK, [3.4, 6.4, 13.5], [2.2, 5.0, 1.2], 34) }; },
  eg_p_cat(t, T) { egEnvG(); egAt(jon, EP, 2.2, 7.4, -0.9); animJon(jon, T, { expr: 'happy', talk: 1, point: 1 }); egAt(omar, EP, -2.0, 6.2, 0.6); egSay(omar, T, { expr: 'shocked' }); egAt(tank, EP, 8.2, 6.6, -0.6); animTank(tank, T, { expr: 'meh' });
    return { wide: egCam(EP, [2, 8, 24], [-3, 6.5, -2], 46), close: egCam(EP, [3.5, 6.0, 17], [2.5, 4.6, 7.0], 36) }; },
  eg_p_end(t, T) { egEnvG(); egAt(tank, EP, 8.0, 7.0, -0.3); animTank(tank, T, { expr: 'angry', talk: t < 0.8 ? 1 : 0, point: 0 }); egAt(omar, EP, -4.5, 6.4, 0.5); egSay(omar, T, { expr: 'shocked', cheer: 0 }); egAt(jon, EP, -0.8, 6.8, 0.4); animJon(jon, T, { expr: 'smug' });
    return { wide: egCam(EP, [2, 6.5, 19], [2, 5, 6], 44), close: egCam(EP, [3, 6.0, 17], [3, 4.2, 7.0], 36) }; },
  // ---------------------------------------------------------------- E2 koshari
  eg_k_hook(t, T) { egEnvK(); egBowlAt(0, EK, 0.4, 3.65, -0.9); egAt(tank, EK, 2.8, 1.6, -0.6); animTank(tank, T, { expr: 'shocked', stand: 1, talk: 1 }); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'happy', wave: 0 }); egAt(omar, EK, -3.4, 2.6, 0.5); egSay(omar, T, { expr: 'happy' }); egAt(jon, EK, -5.2, 4.6, 0.5); animJon(jon, T, { expr: 'happy' });
    egSignK.visible = true; egSignK.position.set(EK.x, 10.3, -2.2); egSignK.scale.set(4.2, 2.1, 1);
    return { wide: egCam(EK, [0, 8, 24], [0, 5.2, -3], 44), close: egCam(EK, [1.8, 6.4, 14.5], [1.5, 4.8, 1.4], 38) }; },
  eg_k_hassan(t, T) { egEnvK(); egBowlAt(0, EK, 0.4, 3.65, -0.9); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'laugh', talk: 1, wave: 1 }); egAt(tank, EK, 2.8, 1.6, -0.6); animTank(tank, T, { expr: 'meh', stand: 1 }); egAt(omar, EK, -3.4, 2.6, 0.5); egSay(omar, T, { expr: 'happy' });
    egSignK.visible = true; egSignK.position.set(EK.x, 10.3, -2.2); egSignK.scale.set(4.2, 2.1, 1);
    return { wide: egCam(EK, [0, 8, 24], [0, 5.2, -3], 44), close: egCam(EK, [0.4, 6.8, 9.5], [0, 5.4, -5.8], 30) }; },
  eg_k_omar(t, T) { egEnvK(); egBowlAt(0, EK, 0.4, 3.65, -0.9); egAt(omar, EK, -1.4, 3.0, 0.45); egSay(omar, T, { expr: 'happy', talk: 1, point: 1 }); egAt(tank, EK, 2.8, 1.6, -0.6); animTank(tank, T, { expr: 'meh', stand: 1 }); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'happy' });
    return { wide: egCam(EK, [0, 8, 22], [0, 5.2, -2], 44), close: egCam(EK, [-1.5, 6.4, 14], [-3.4, 4.8, 2.6], 34) }; },
  eg_k_bite(t, T, d) { egEnvK(); const k = t / d; egBowlAt(0, EK, 0.4, 3.65, -0.9); egBowls[0].userData.fill.visible = k < 0.55; egAt(tank, EK, 2.8, 1.6, -0.6);
    animTank(tank, T, { expr: k < 0.4 ? 'meh' : k < 0.7 ? 'shocked' : 'happyclosed', stand: 1, talk: k > 0.7 ? 1 : 0, laugh: k > 0.85 ? 1 : 0 });
    egAt(omar, EK, -3.4, 2.8, 0.5); egSay(omar, T, { expr: 'laugh' }); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'happy' });
    return { wide: egCam(EK, [1, 8, 20], [2, 5, 0], 44), close: egCam(EK, [3.4, 6.4, 13.5], [2.2, 5.0, 1.2], 34) }; },
  eg_k_john(t, T) { egEnvK(); egAt(jon, EK, 6.4, 5.2, -0.5); animJon(jon, T, { expr: 'worried', talk: 1, look: -0.5 }); egBowlAt(1, EK, 1.4, 3.65, -0.9); egBowls[1].userData.fill.visible = false; egAt(tank, EK, 3.0, 1.8, -0.5); animTank(tank, T, { expr: 'smug', stand: 1 }); egAt(omar, EK, -3.4, 2.8, 0.5); egSay(omar, T, { expr: 'happy' }); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'happy' });
    return { wide: egCam(EK, [1, 8, 22], [2, 5, 0], 44), close: egCam(EK, [4.2, 6.6, 15], [4.6, 4.8, 4.4], 34) }; },
  eg_k_end(t, T) { egEnvK(); for (let i = 0; i < 5; i++) { const b = egBowlAt(i + 1, EK, -0.4 + i * 1.5, 3.8, -1.0); b.userData.fill.visible = false; } egAt(tank, EK, 2.4, 1.8, -0.3); animTank(tank, T, { expr: 'smug', stand: 1, talk: t < 0.6 ? 1 : 0 }); egAt(jon, EK, 6.6, 5.2, -0.5); animJon(jon, T, { expr: 'shocked' }); egAt(omar, EK, -3.4, 3.0, 0.5); egSay(omar, T, { expr: 'laugh' }); egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'laugh' });
    return { wide: egCam(EK, [1.5, 8, 22], [1.5, 5, 0], 44), close: egCam(EK, [1.8, 6.4, 14.5], [1.8, 4.8, 1.8], 36) }; },
};

// ---------------------------------------------------------------- E3: shaabi dance on the Cairo street (rug + dance moves)
const edRug = new THREE.Mesh(new THREE.PlaneGeometry(17, 10), M('#ffffff', { map: canvasTex(256, 160, (g) => {
  g.fillStyle = '#9c1f2b'; g.fillRect(0, 0, 256, 160); g.strokeStyle = '#f2c14e'; g.lineWidth = 6; g.strokeRect(8, 8, 240, 144);
  g.strokeStyle = '#1f5f7a'; g.lineWidth = 4; g.strokeRect(22, 22, 212, 116);
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#f2c14e' : '#1f5f7a'; g.save(); g.translate(40 + i * 44, 80); g.rotate(Math.PI / 4); g.fillRect(-14, -14, 28, 28); g.restore(); }
  g.fillStyle = '#f7e6c4'; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(30 + i * 22, 40, 4, 0, 7); g.arc(30 + i * 22, 120, 4, 0, 7); g.fill(); } }, [1, 1]), roughness: 1 }));
edRug.rotation.x = -Math.PI / 2; edRug.position.set(EK.x + 1.5, 0.04, EK.z + 7.8); edRug.receiveShadow = true; KG.add(edRug);
function egDance(o, T, a = 1, ph = 0, tank = false) {   // overrides the arms/legs/body after animJon/animRbx/animTank
  const u = o.userData, w = T * 7.2 + ph, s = Math.sin(w), sg = tank ? -1 : 1;
  const torso = tank ? u.torsoG : u.body;
  u.body.position.y += Math.abs(s) * 0.3 * a; torso.rotation.z = s * 0.17 * a;
  u.legL.rotation.x = Math.max(0, s) * 0.8 * a; u.legR.rotation.x = Math.max(0, -s) * 0.8 * a;
  const up = o.userData.kind === 'rbx' || !tank && !u.isJon ? 1 : 1;
  if (tank || u.isJon) { u.armL.rotation.set(2.2 + s * 0.9 * a, 0, -0.3); u.armR.rotation.set(2.2 - s * 0.9 * a, 0, 0.3); }
  else { u.armL.rotation.set(2.2 + s * 0.9 * a, 0, 0.35); u.armR.rotation.set(2.2 - s * 0.9 * a, 0, -0.35); }
  if (u.neck) u.neck.rotation.z = s * 0.14 * a;
}
const edPos = { omar: [-3.4, 7.6], jon: [1.2, 7.8], tank: [5.8, 7.4] };
function edCast(T, o = {}) {   // everyone on the rug; o.skip = names not to place
  egEnvK(); egBowlAt(0, EK, 0.4, 3.65, -0.9);
  egAt(hassan, EK, 0.0, -5.8, 0, 1.7); egSay(hassan, T, { expr: 'laugh', cheer: 1 });
  if (!o.noOmar) { egAt(omar, EK, edPos.omar[0], edPos.omar[1], 0.15); egSay(omar, T, { expr: o.omarExpr || 'happy', talk: o.omarTalk || 0 }); egDance(omar, T, o.omarA ?? 1, 0); }
  if (!o.noJon) { egAt(jon, EK, edPos.jon[0], edPos.jon[1], -0.1); animJon(jon, T, { expr: o.jonExpr || 'happy', talk: o.jonTalk || 0 }); if (o.jonA !== 0) egDance(jon, T, o.jonA ?? 0.8, 2); }
  if (!o.noTank) { egAt(tank, EK, edPos.tank[0], edPos.tank[1], -0.25); animTank(tank, T, { expr: o.tankExpr || 'happy', stand: 1, talk: o.tankTalk || 0 }); if (o.tankA !== 0) egDance(tank, T, o.tankA ?? 1, 4, true); }
}
const SHOTSED = {
  eg_d_hook(t, T) { edCast(T, { tankTalk: 1, tankExpr: 'happy' });
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [5.6, 6.6, 25], [6.0, 4.8, 7.2], 36) }; },
  eg_d_omar(t, T) { edCast(T, { omarTalk: 1, omarA: 1.2 });
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [-3.0, 6.8, 29], [-3.4, 4.8, 7.4], 38) }; },
  eg_d_john(t, T, d) { const k = Math.max(0, (t / d - 0.62) / 0.3);   // bad dancing, then a trip
    edCast(T, { jonA: 0, jonExpr: k > 0 ? 'dizzy' : 'worried', jonTalk: t < 0.8 ? 1 : 0, omarA: 0.8, tankA: 1 });
    const u = jon.userData, w = T * 9; u.armL.rotation.set(1.6 + Math.sin(w) * 1.5, 0, -0.5); u.armR.rotation.set(1.6 + Math.cos(w * 1.3) * 1.5, 0, 0.5); u.legL.rotation.x = Math.sin(w * 1.4); u.legR.rotation.x = Math.cos(w * 1.1); u.body.rotation.z = Math.sin(w * 0.7) * 0.25;
    if (k > 0) { const f = Math.min(1, k); jon.rotation.z = -1.45 * f; jon.position.y = 0.9 * f; jon.position.x += 0.6 * f; }
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [1.2, 6.8, 29], [1.2, 4.7, 7.8], 38) }; },
  eg_d_fact(t, T) { edCast(T, { tankTalk: 1, tankA: 0.6, omarA: 0.6, jonA: 0.5, tankExpr: 'happyclosed' });
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [5.0, 6.8, 29], [5.8, 4.8, 7.2], 38) }; },
  eg_d_tank(t, T, d) { edCast(T, { tankA: 1.6, omarExpr: 'laugh', omarA: 1.3, jonA: 0, jonExpr: 'shocked' });
    tank.rotation.y = -0.25 + t * 9; jon.userData.armL.rotation.set(0, 0, -0.2); jon.userData.armR.rotation.set(0, 0, 0.2); jon.userData.legL.rotation.x = 0; jon.userData.legR.rotation.x = 0;
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [5.0, 6.8, 29], [5.8, 4.8, 7.2], 38) }; },
  eg_d_jline(t, T) { edCast(T, { jonA: 0, jonExpr: 'angry', jonTalk: 1, tankA: 1.2, omarA: 1 });
    jon.userData.armL.rotation.set(0, 0, -0.4); jon.userData.armR.rotation.set(0, 0, 0.4); jon.userData.legL.rotation.x = 0; jon.userData.legR.rotation.x = 0;
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [1.2, 6.8, 29], [1.2, 4.7, 7.8], 38) }; },
  eg_d_end(t, T, d) { const dn = t > d * 0.45;   // Tank drops to four legs for the joke
    edCast(T, { tankA: 0, tankTalk: dn ? 0 : 1, tankExpr: dn ? 'laugh' : 'smug', jonA: 0, jonExpr: 'sus', omarA: 0.8 });
    animTank(tank, T, { expr: dn ? 'laugh' : 'smug', stand: dn ? 0 : 1, laugh: dn ? 1 : 0, talk: dn ? 0 : 1 });
    return { wide: egCam(EK, [1.2, 7.6, 34], [1.2, 4.4, 6], 50), close: egCam(EK, [5.0, 6.8, 29], [5.8, 4.8, 7.2], 38) }; },
};
