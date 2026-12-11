// ===== JON & TANK: Mirror -> Candy World -> Home (Parts 1-3)
import { drawFace, faceOnCylinder } from './rbx.js';
const CX = 200, FXX = 420; const PX = -26, PZ = 26;   // hot-chocolate pool (relative to CX)                         // candy world centre / falling tunnel
const CW = new THREE.Group(); scene.add(CW);
const S = (c, o = {}) => M(c, { roughness: 0.35, ...o });
// ---------------------------------------------------------------- ground, river, castle
const sprinkTex = canvasTex(256, 256, (g) => { g.fillStyle = '#9ee6b8'; g.fillRect(0, 0, 256, 256); const cols = ['#ff7eb6', '#ffd54f', '#7ec8ff', '#ffffff', '#c792ff'];
  for (let i = 0; i < 260; i++) { g.save(); g.translate(hash(i) * 256, hash(i + 5) * 256); g.rotate(hash(i + 9) * 3); g.fillStyle = cols[i % 5]; g.fillRect(-6, -2, 12, 4); g.restore(); } }, [40, 40]);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), M('#ffffff', { map: sprinkTex, roughness: 0.8 })); ground.rotation.x = -Math.PI / 2; ground.position.set(CX, 0, 0); ground.receiveShadow = true; CW.add(ground);
const choco = M('#6b3a1f', { roughness: 0.15, metalness: 0.1 });
const river = new THREE.Mesh(new THREE.PlaneGeometry(9, 300), choco); river.rotation.x = -Math.PI / 2; river.position.set(CX + 20, 0.04, 0); CW.add(river);
function castle(x, z, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); CW.add(g); const pink = S('#ff9fd0'), roof = S('#9b5cff'), wh = S('#fff4fb');
  B(26, 12, 6, pink, 0, 6, 0, g); for (let i = -2; i <= 2; i++) B(2.2, 1.6, 6.2, wh, i * 5.5, 12.6, 0, g);
  for (const [tx, h] of [[-14, 20], [14, 20], [-6, 26], [6, 26], [0, 32]]) { Cy(2.6, 2.8, h, pink, tx, h / 2, -1, g, 16); const c = mesh(new THREE.ConeGeometry(3.4, 7, 16), roof); c.position.set(tx, h + 3.5, -1); g.add(c);
    Sp(0.7, S('#ffd54f', { emissive: '#ffb300', emissiveIntensity: 0.5 }), tx, h + 7.4, -1, g, 10); }
  R(4, 6, 0.6, S('#8d4a2a'), 0, 3, 3.1, g, 0.3); return g; }
castle(CX - 4, -95, 1.4);
// ---------------------------------------------------------------- props
function swirlTex(c1, c2) { return canvasTex(256, 256, (g) => { g.fillStyle = c1; g.fillRect(0, 0, 256, 256); g.strokeStyle = c2; g.lineWidth = 22; g.beginPath();
  for (let a = 0; a < 26; a += 0.08) { const r = a * 4.6; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.stroke(); }); }
const stickM = S('#ffffff');
function lolli(x, z, c1 = '#ff4f9a', c2 = '#ffffff', s = 1, ry = 0, face = false) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = ry; CW.add(g);
  Cy(0.16, 0.16, 6, stickM, 0, 3, 0, g, 8);
  const tm = M('#ffffff', { map: swirlTex(c1, c2), roughness: 0.25 }); const disc = mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.5, 40), [S(c1), tm, tm]); disc.rotation.x = Math.PI / 2; disc.position.y = 7.4; g.add(disc);
  if (face) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); fp.position.set(0, 7.4, 0.27); fp.renderOrder = 3; g.add(fp);
    g.userData.face = (open) => { const k = Math.round(open * 10); if (g.userData.k === k) return; g.userData.k = k; const c = cv.getContext('2d'); c.clearRect(0, 0, 256, 256);
      c.fillStyle = '#111'; for (const ex of [90, 166]) { c.beginPath(); c.ellipse(ex, 96, 16, 20, 0, 0, 7); c.fill(); } c.lineWidth = 9; c.strokeStyle = '#111'; c.beginPath(); c.moveTo(64, 62); c.lineTo(112, 80); c.moveTo(192, 62); c.lineTo(144, 80); c.stroke();
      const h = 14 + open * 60; c.fillStyle = '#5a0f1f'; c.beginPath(); c.ellipse(128, 168, 70, h, 0, 0, 7); c.fill(); c.fillStyle = '#fff';
      for (let i = 0; i < 7; i++) { const x = 70 + i * 19; c.beginPath(); c.moveTo(x, 168 - h + 4); c.lineTo(x + 16, 168 - h + 4); c.lineTo(x + 8, 168 - h + 24); c.fill(); c.beginPath(); c.moveTo(x, 168 + h - 4); c.lineTo(x + 16, 168 + h - 4); c.lineTo(x + 8, 168 + h - 24); c.fill(); }
      tx.needsUpdate = true; }; g.userData.face(0); }
  return g; }
const stripeTex = (a, b, rep = [1, 6]) => canvasTex(64, 64, (g) => { g.fillStyle = a; g.fillRect(0, 0, 64, 64); g.fillStyle = b; g.beginPath(); g.moveTo(0, 0); g.lineTo(32, 0); g.lineTo(0, 32); g.fill(); g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 32); g.lineTo(32, 64); g.lineTo(0, 64); g.fill(); }, rep);
const caneM = M('#ffffff', { map: stripeTex('#ffffff', '#e53935'), roughness: 0.25 });
function cane(x, z, s = 1, ry = 0) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = ry; CW.add(g);
  Cy(0.35, 0.35, 7, caneM, 0, 3.5, 0, g, 12); const t = mesh(new THREE.TorusGeometry(1.0, 0.35, 10, 20, Math.PI), caneM); t.position.set(1.0, 7, 0); g.add(t); return g; }
function gumdrop(x, z, col, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); CW.add(g);
  const sug = canvasTex(128, 128, (c) => { c.fillStyle = col; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 300; i++) c.fillRect(hash(i) * 128, hash(i + 3) * 128, 2, 2); }, [4, 2]);
  const d = mesh(new THREE.SphereGeometry(4, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), M('#ffffff', { map: sug, roughness: 0.6 })); d.scale.y = 1.25; g.add(d);
  R(1.6, 2.6, 0.4, S('#5d3a1a'), 0, 1.3, 3.75, g, 0.3); for (const wx of [-2, 2]) { const w = mesh(new THREE.CircleGeometry(0.6, 20), S('#fff6b0', { emissive: '#ffe066', emissiveIntensity: 0.6 })); w.position.set(wx, 3, 3.1); w.rotation.y = wx * 0.13; g.add(w); }
  return g; }
function marsh(x, y, z, s = 1, parent = CW) { const m = Cy(0.8 * s, 0.8 * s, 1.1 * s, S('#fffaf4', { roughness: 0.9 }), x, y, z, parent, 18); return m; }
// scatter the town
const lolliCols = [['#ff4f9a', '#ffffff'], ['#7ec8ff', '#ffffff'], ['#ffd54f', '#ff7043'], ['#9b5cff', '#ffd1f0'], ['#4caf50', '#ffffff']];
for (let i = 0; i < 26; i++) { const a = hash(i + 40) * 6.283, r = 16 + hash(i + 41) * 44; const x = CX + Math.cos(a) * r, z = Math.sin(a) * r - 10; if (Math.abs(x - (CX + 20)) < 7 || Math.hypot(x - (CX + PX), z - PZ) < 12 || Math.hypot(x - (CX - 40), z + 2) < 9 || Math.hypot(x - CX, z - 2) < 9) continue; const c = lolliCols[i % 5]; lolli(x, z, c[0], c[1], 0.8 + hash(i) * 0.6, hash(i + 2) * 0.6 - 0.3); }
for (let i = 0; i < 10; i++) cane(CX - 30 + hash(i + 70) * 60, -14 - hash(i + 71) * 40, 0.9 + hash(i) * 0.5, hash(i + 3) * 6);
[['#ff7eb6', -18, -22], ['#7ec8ff', -8, -34], ['#ffd54f', 10, -30], ['#b388ff', 26, -40], ['#ff8a65', -30, -40], ['#81c784', 34, -22]].forEach(([c, x, z]) => gumdrop(CX + x, z, c, 1.1));
for (let i = 0; i < 6; i++) marsh(CX + 20 + (hash(i + 90) - 0.5) * 6, 0.25, -30 + i * 9, 1.1);
// the lollipop that bites
const lickCane = cane(CX - 2.5, 5.4, 0.72, Math.PI);
const biter = lolli(CX - 6, -8, '#ff4f9a', '#ffffff', 1.0, 0.25, true);
// ---------------------------------------------------------------- gummy bears
function gummyFaceDraw(g, expr) { g.clearRect(0, 0, 256, 256); g.fillStyle = '#111';
  const angry = expr !== 'happy'; for (const x of [92, 164]) { g.beginPath(); g.ellipse(x, 110, 15, 19, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 4, 103, 5, 0, 7); g.fill(); g.fillStyle = '#111'; }
  g.lineWidth = 9; g.lineCap = 'round'; g.strokeStyle = '#111';
  if (angry) { g.beginPath(); g.moveTo(66, 72); g.lineTo(112, 88); g.moveTo(190, 72); g.lineTo(144, 88); g.stroke(); g.fillStyle = '#5a0f1f'; g.beginPath(); g.moveTo(96, 170); g.quadraticCurveTo(128, 140, 160, 170); g.quadraticCurveTo(128, 186, 96, 170); g.fill();
    g.fillStyle = '#fff'; g.fillRect(108, 158, 12, 10); g.fillRect(136, 158, 12, 10); }
  else { g.beginPath(); g.moveTo(98, 160); g.quadraticCurveTo(128, 190, 158, 160); g.stroke(); } }
const GUMS = [];
function makeGummy(col) { const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); CW.add(root);
  const m = M(col, { roughness: 0.18, metalness: 0.05, transparent: true, opacity: 0.9, emissive: col, emissiveIntensity: 0.28 });
  const b = mesh(new THREE.SphereGeometry(0.8, 20, 16), m); b.scale.set(1, 1.15, 0.85); b.position.y = 1.05; body.add(b);
  const h = mesh(new THREE.SphereGeometry(0.66, 20, 16), m); h.position.y = 2.15; body.add(h);
  for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.25, 12, 10), m); e.position.set(s * 0.45, 2.7, 0); body.add(e);
    const a = mesh(new THREE.SphereGeometry(0.28, 12, 10), m); a.scale.set(1, 1.4, 1); a.position.set(s * 0.82, 1.35, 0.1); body.add(a);
    const l = mesh(new THREE.SphereGeometry(0.33, 12, 10), m); l.scale.set(1, 1.2, 1.2); l.position.set(s * 0.42, 0.3, 0.12); body.add(l); }
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); f.position.set(0, 2.18, 0.63); f.renderOrder = 3; body.add(f);
  let cur = ''; root.userData = { body, setFace: (e) => { if (e === cur) return; cur = e; gummyFaceDraw(cv.getContext('2d'), e); tx.needsUpdate = true; } }; root.userData.setFace('angry'); GUMS.push(root); return root; }
const gumCols = ['#ff3b5c', '#ffb300', '#43d17a', '#3fa9ff', '#c25bff', '#ff7a2e', '#ff3b5c', '#43d17a', '#3fa9ff', '#ffb300'];
gumCols.forEach(c => makeGummy(c));
function gummy(i, x, z, ry, T, { walk = 0, expr = 'angry', s = 1, jump = 0 } = {}) { const g = GUMS[i]; g.visible = true; g.position.set(CX + x, 0, z); g.rotation.set(0, ry, 0); g.scale.setScalar(s);
  const b = g.userData.body; b.rotation.set(0, 0, walk ? Math.sin(T * 9 + i) * 0.18 : Math.sin(T * 2 + i) * 0.04); b.position.y = walk ? Math.abs(Math.sin(T * 9 + i)) * 0.3 : 0; b.position.y += jump * Math.abs(Math.sin(T * 10 + i)) * 1.2; g.userData.setFace(expr); }
// ---------------------------------------------------------------- the Candy King (a giant cupcake)
const king = new THREE.Group(); CW.add(king);
const kingParts = {};
{ const wrapTex = canvasTex(256, 64, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#ff6fb1' : '#ffd1e6'; g.fillRect(i * 16, 0, 16, 64); } });
  const wrap = mesh(new THREE.CylinderGeometry(2.1, 1.75, 2.6, 32, 1), M('#ffffff', { map: wrapTex, roughness: 0.6 })); wrap.position.y = 1.3; king.add(wrap);
  const cake = mesh(new THREE.SphereGeometry(2.25, 28, 14), S('#8a5230')); cake.scale.y = 0.42; cake.position.y = 2.65; king.add(cake);
  const fm = S('#ffb3d9', { roughness: 0.3 });
  [[2.05, 0.62, 3.15], [1.55, 0.56, 3.95], [1.05, 0.5, 4.65]].forEach(([r, tb, y]) => { const t = mesh(new THREE.TorusGeometry(r, tb, 14, 32), fm); t.rotation.x = Math.PI / 2; t.position.y = y; king.add(t); });
  Sp(0.7, fm, 0, 5.2, 0, king, 16);
  const kf = faceOnCylinder(2.0, 2.2, { mustache: true, eyeColor: '#2b1a10' }); kf.position.y = 1.35; kf.scale.set(1.01, 1, 1.01); king.add(kf); kingParts.face = kf;
  const gold = M('#ffcc33', { metalness: 0.85, roughness: 0.25, emissive: '#b37400', emissiveIntensity: 0.35 });
  const crown = new THREE.Group(); crown.position.y = 5.75; king.add(crown); Cy(0.9, 0.9, 0.5, gold, 0, 0, 0, crown, 20);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; const c = mesh(new THREE.ConeGeometry(0.22, 0.6, 8), gold); c.position.set(Math.cos(a) * 0.82, 0.5, Math.sin(a) * 0.82); crown.add(c); }
  const gumball = Sp(0.42, M('#ffd700', { metalness: 0.6, roughness: 0.15, emissive: '#ffb300', emissiveIntensity: 1.0 }), 0, 0.75, 0, crown, 20); kingParts.gumball = gumball;
  const armM = M('#ffffff', { map: stripeTex('#ffffff', '#ff4f9a', [1, 3]) });
  for (const s of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(s * 2.0, 1.9, 0); king.add(sh); const a = Cy(0.22, 0.22, 2.4, armM, 0, -1.1, 0, sh, 10); Sp(0.45, S('#ffffff'), 0, -2.4, 0, sh, 12); kingParts[s < 0 ? 'armL' : 'armR'] = sh; }
  king.scale.setScalar(1.7); }
// mirror shard
const shardShape = new THREE.Shape(); shardShape.moveTo(0, 0.9); shardShape.lineTo(0.55, -0.6); shardShape.lineTo(-0.35, -0.75); shardShape.lineTo(0, 0.9);
const shard = new THREE.Mesh(new THREE.ShapeGeometry(shardShape), new THREE.MeshStandardMaterial({ color: '#d8f4ff', emissive: '#9be8ff', emissiveIntensity: 1.6, metalness: 0.6, roughness: 0.05, side: THREE.DoubleSide })); scene.add(shard);
const shardLight = new THREE.PointLight('#9be8ff', 0, 12); scene.add(shardLight);
// hot chocolate pool + steam
const pool = new THREE.Mesh(new THREE.CircleGeometry(7, 40), M('#5a2e14', { roughness: 0.1, metalness: 0.15 })); pool.rotation.x = -Math.PI / 2; pool.position.set(CX + PX, 0.06, PZ); CW.add(pool);
const poolRing = new THREE.Mesh(new THREE.TorusGeometry(7, 0.35, 8, 40), S('#3d1f0d')); poolRing.rotation.x = Math.PI / 2; poolRing.position.set(CX + PX, 0.08, PZ); CW.add(poolRing);
const floatMarsh = marsh(CX - 1, 0.3, 4.2, 0.9);
// gingerbread house (outside) + inside room
const ginger = new THREE.Group(); ginger.position.set(CX - 22, 0, -6); ginger.rotation.y = 0.5; CW.add(ginger);
const cookieTex = canvasTex(128, 128, (g) => { g.fillStyle = '#b06a32'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(80,40,10,0.3)'; for (let i = 0; i < 120; i++) g.fillRect(hash(i) * 128, hash(i + 4) * 128, 3, 3); }, [2, 2]);
const cookie = M('#ffffff', { map: cookieTex, roughness: 0.8 }), icing = S('#ffffff', { roughness: 0.5 });
{ B(9, 6, 7, cookie, 0, 3, 0, ginger); for (const s of [-1, 1]) { const r = B(5.6, 0.5, 8, cookie, s * 2.4, 7.6, 0, ginger); r.rotation.z = -s * 0.75; const ic = B(5.6, 0.3, 8.2, icing, s * 2.5, 7.95, 0, ginger); ic.rotation.z = -s * 0.75; ic.scale.x = 0.15; ic.position.x = s * 4.3; ic.position.y = 5.9; }
  R(2, 3.6, 0.3, S('#ff6fb1'), 0, 1.8, 3.6, ginger, 0.4); for (const wx of [-3, 3]) { R(1.8, 1.8, 0.2, S('#fff3a8', { emissive: '#ffd54f', emissiveIntensity: 0.7 }), wx, 3.8, 3.55, ginger, 0.2); R(2.1, 0.25, 0.3, icing, wx, 2.8, 3.6, ginger, 0.1); }
  for (let i = 0; i < 9; i++) Sp(0.3, S(['#ff3b5c', '#43d17a', '#3fa9ff'][i % 3]), -4 + i, 6.2, 3.6, ginger, 10); }
const room = new THREE.Group(); room.position.set(CX + 60, 0, 60); CW.add(room);
{ B(14, 0.3, 12, cookie, 0, -0.15, 0, room); B(14, 9, 0.4, cookie, 0, 4.5, -6, room); for (const s of [-1, 1]) B(0.4, 9, 12, cookie, s * 7, 4.5, 0, room); B(14, 0.4, 12, cookie, 0, 9, 0, room).castShadow = false; }
const roomLight = new THREE.PointLight('#ffb347', 0, 25); roomLight.position.set(CX + 60, 6, 62); scene.add(roomLight);
const gingerMen = [];
{ const gmTex = (eyes) => canvasTex(256, 320, (g) => { g.fillStyle = '#c47b3b'; const P = [[128, 70, 48], [128, 170, 60]]; P.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    g.fillRect(40, 140, 176, 40); g.fillRect(84, 200, 36, 110); g.fillRect(136, 200, 36, 110); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(50, 150); g.lineTo(80, 165); g.moveTo(206, 150); g.lineTo(176, 165); g.stroke();
    g.fillStyle = eyes ? '#ff2a2a' : '#fff'; for (const x of [110, 146]) { g.beginPath(); g.arc(x, 62, eyes ? 10 : 7, 0, 7); g.fill(); } g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(128, 82, 18, 0.2, Math.PI - 0.2); g.stroke(); });
  const tA = gmTex(false), tB = gmTex(true);
  for (const [x, z, ry] of [[-4, -5.75, 0], [0, -5.75, 0], [4, -5.75, 0], [-6.75, -1.5, Math.PI / 2], [6.75, -1.5, -Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.0), new THREE.MeshStandardMaterial({ map: tA, transparent: true, emissive: '#ffffff', emissiveMap: tA, emissiveIntensity: 0.05 }));
    p.position.set(x, 5, z); p.rotation.y = ry; room.add(p); p.userData = { tA, tB }; gingerMen.push(p); } }
// mirror frame standing in the candy field (portal home)
const fieldMirror = new THREE.Group(); fieldMirror.position.set(CX - 40, 0, -2); CW.add(fieldMirror);
const portalTex = swirlTex('#a874ff', '#ffffff');
const portal = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 6.8), new THREE.MeshBasicMaterial({ map: portalTex, transparent: true, opacity: 0 }));
{ const gm = M('#d4a63a', { metalness: 0.75, roughness: 0.3 }); for (const [w, h, x, y] of [[5.4, 0.5, 0, 7.6], [5.4, 0.5, 0, 0.6], [0.5, 7.4, -2.45, 4.1], [0.5, 7.4, 2.45, 4.1]]) R(w, h, 0.5, gm, x, y, 0, fieldMirror, 0.15);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 6.8), new THREE.MeshStandardMaterial({ color: '#2a2140', roughness: 0.1, metalness: 0.3 })); gl.position.set(0, 4.1, -0.05); fieldMirror.add(gl);
  portal.position.set(0, 4.1, 0.05); fieldMirror.add(portal); }
const holeMark = new THREE.Mesh(new THREE.ShapeGeometry(shardShape), new THREE.MeshBasicMaterial({ color: '#111' })); holeMark.position.set(0.6, 4.8, 0.06); holeMark.scale.setScalar(1.2); fieldMirror.add(holeMark);
// ---------------------------------------------------------------- candy hand (comes out of the hallway mirror)
const hand = new THREE.Group(); scene.add(hand);
{ const am = M('#ffffff', { map: stripeTex('#ffd1ec', '#ff4f9a', [1, 5]), roughness: 0.3 }); const arm = Cy(0.75, 0.9, 8, am, 0, 0, -4, hand, 18); arm.rotation.x = Math.PI / 2;
  const pm = S('#ff7eb6', { emissive: '#ff4f9a', emissiveIntensity: 0.3 }); const palm = Sp(1.2, pm, 0, 0, 0.4, hand, 18); palm.scale.set(1.2, 1, 0.7);
  for (let i = 0; i < 4; i++) { const f = mesh(new THREE.CapsuleGeometry(0.28, 1.3, 6, 10), pm); f.position.set(-0.9 + i * 0.6, 0.9, 1.1); f.rotation.x = 0.9; hand.add(f); hand.userData['f' + i] = f; }
  const th = mesh(new THREE.CapsuleGeometry(0.3, 1.0, 6, 10), pm); th.position.set(1.4, -0.2, 1.0); th.rotation.z = -1.0; hand.add(th); }
// ---------------------------------------------------------------- falling tunnel
const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 260, 40, 1, true), new THREE.MeshBasicMaterial({ map: canvasTex(512, 512, (g) => { g.fillStyle = '#ff9fd0'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#b388ff' : '#ffd1f0'; g.beginPath(); g.moveTo(i * 40 - 200, 0); g.lineTo(i * 40 - 160, 0); g.lineTo(i * 40 + 160, 512); g.lineTo(i * 40 + 120, 512); g.fill(); } }, [4, 3]), side: THREE.BackSide }));
tunnel.position.set(FXX, 0, 0); scene.add(tunnel);
const fallers = []; { const cols = ['#ff3b5c', '#ffd54f', '#43d17a', '#3fa9ff', '#ffffff', '#c25bff']; for (let i = 0; i < 40; i++) { const k = i % 3; const g = k === 0 ? new THREE.SphereGeometry(0.6, 12, 10) : k === 1 ? new THREE.TorusGeometry(0.5, 0.22, 8, 16) : new THREE.CylinderGeometry(0.5, 0.5, 0.7, 14);
  const m = mesh(g, S(cols[i % 6], { emissive: cols[i % 6], emissiveIntensity: 0.25 })); m.position.set(FXX + (hash(i) - 0.5) * 30, (hash(i + 1) - 0.5) * 200, (hash(i + 2) - 0.5) * 30); scene.add(m); fallers.push(m); } }
// lightbulb + text pops
const bulb = new THREE.Group(); scene.add(bulb); Sp(0.6, M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 1.5 }), 0, 0.4, 0, bulb, 16); Cy(0.3, 0.3, 0.45, M('#9e9e9e', { metalness: 0.6 }), 0, -0.3, 0, bulb, 12);
const popTxt = {}; for (const w of ['BOING!', 'CHOMP!', 'SLURP!', 'POW!', 'NOM!']) popTxt[w] = textSprite(w, { w: 4.6, color: '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#c2185b' });
function popWord(w, x, y, z, t, t0 = 0, s = 4.6) { const sp = popTxt[w]; if (t < t0) return; sp.visible = true; const k = pop(t, t0); sp.scale.set(s * k, s * k / 2, 1); sp.position.set(x, y, z); }
const mirrorEyes = new THREE.Group(); scene.add(mirrorEyes); for (const ex of [-0.55, 0.55]) Sp(0.22, new THREE.MeshBasicMaterial({ color: '#ff2a2a' }), ex, 0, 0, mirrorEyes, 12);
const bubbleTxt = textSprite('HOMEWORK?!', { w: 3.4, color: '#b71c1c' });

const CANDYDYN = [king, shard, bulb, hand, floatMarsh, bubbleTxt, mirrorEyes, lickCane, ...Object.values(popTxt)];
function resetN() {
  GUMS.forEach(g => g.visible = false); CANDYDYN.forEach(o => o.visible = false); shardLight.intensity = 0; roomLight.intensity = 0;
  tank.scale.setScalar(0.86); jon.scale.setScalar(1); jon.userData.body.position.y = 0;
  king.position.set(CX, 0, -20); king.rotation.set(0, 0, 0); kingParts.gumball.visible = true; kingParts.armR.rotation.set(0, 0, 0); kingParts.armL.rotation.set(0, 0, 0); king.scale.setScalar(1.7);
  portal.material.opacity = 0; holeMark.visible = true; biter.userData.face(0);
  gingerMen.forEach(p => { p.material.map = p.userData.tA; p.material.emissiveMap = p.userData.tA; p.material.emissiveIntensity = 0.05; });
}
// candy-world light (also re-used for the inside of the gingerbread house)
const candy = (o = {}) => env({ x: CX, z: 0, sunC: '#fff1e0', sunI: 3.0, hemiI: 1.25, exp: 1.08, top: '#ff8fcf', mid: '#ffc9ea', bot: '#fff1c9', fog: '#ffd6ee', fogN: 70, fogF: 170, sunOff: [-30, 34, 26], ...o });
const atc = (o, x, z, ry = 0, y = 0) => at(o, CX + x, z, ry, y);
const V2 = (x, y, z) => V(CX + x, y, z);
function holdShard(sh, T) { sh.visible = true; king.updateMatrixWorld(true); const p = kingParts.armR.localToWorld(V(0, -2.6, 0.2)); shard.position.copy(p); shard.rotation.set(0, T * 1.5, 0); shardLight.position.copy(p); shardLight.intensity = 8; }

const SHOTSC = {
  // ======================= PART 1 =======================
  m1_hook(t, T) { candy(); const z = 12 - t * 6; atc(jon, -1.2, z, Math.PI * 0.05); animJon(jon, T, { expr: 'scared', run: 1, scare: 0.4 }); atc(tank, 2.6, z - 2.2, 0); animTank(tank, T, { expr: 'scared', run: 1 });
    gummy(0, 0, z - 9, 0, T, { walk: 1, s: 3.2 }); gummy(1, -6, z - 6, 0.3, T, { walk: 1, s: 1.1 }); gummy(2, 6, z - 7, -0.3, T, { walk: 1, s: 1.1 });
    return { wide: rig(V2(0.5, 5.5, z + 16), V2(0, 5.0, z - 3), 44), close: rig(V2(1.2, 6.2, z + 11), V2(-0.4, 5.4, z - 2), 40), shake: rig(V2(0.5, 5.5, z + 16), V2(0, 5.0, z - 3), 44) }; },
  m1_begin(t, T, d) { const k = ease(t / d); at(jon, -0.8, -2, 0); animJon(jon, T, { expr: 'happy' }); at(tank, 2.4, -3.5, -0.2); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V(0, 6 + (1 - k) * 4, 22 - k * 6), V(0, 4, -4), 42), close: rig(V(0, 5.8, 13), V(0.4, 4.2, -3), 40) }; },
  m1_homework(t, T) { at(jon, -2.6, 4, 0.6); animJon(jon, T, { expr: t > 0.9 ? 'scared' : 'happy' }); if (t > 0.9) jon.userData.body.position.x = Math.sin(T * 50) * 0.05; at(tank, 3.6, -1.5, -0.9); animTank(tank, T, { expr: t > 1.2 ? 'laugh' : 'smug', laugh: t > 1.2 ? 1 : 0 });
    if (t > 0.3) { bubbleTxt.visible = true; bubbleTxt.position.set(-2.6, 8.2, 4); bubbleTxt.scale.set(3.4, 1.7, 1); }
    return { wide: rig(V(1.4, 5.6, 15.5), V(-0.6, 4.6, 3), 42), close: rig(V(1.0, 5.8, 12.5), V(-2.4, 5.4, 4), 34) }; },
  m1_legend(t, T, d) { const k = ease(t / d); mirrorLight.intensity = 4 + Math.sin(T * 6) * 3; at(jon, -1.2, ZB + 9, Math.PI); animJon(jon, T, { expr: 'scared' }); at(tank, 2.4, ZB + 10.5, Math.PI + 0.2); animTank(tank, T, { expr: 'scared' });
    sign.visible = false; mirrorEyes.visible = (T % 1.6) > 0.12; mirrorEyes.position.set(Math.sin(T * 0.7) * 0.6, 5.2, ZB - 6);
    return { wide: rig(V(0.4, 5.6, ZB + 17 - k * 3), V(0, 4.8, ZB), 40), close: rig(V(0, 5.3, ZB + 10 - k), V(0, 5.2, ZB - 6), 22) }; },
  m1_hand(t, T) { drawCracks(1); candyGlow.intensity = 40; glassM.emissiveIntensity = 1.2; glassM.emissive.set('#ff4fb8'); sign.visible = false;
    const k = ease(t / 0.8); hand.visible = true; hand.position.set(-0.3, 4.6, ZB - 2 + k * 5.5); hand.rotation.set(0, 0, 0);
    for (let i = 0; i < 4; i++) hand.userData['f' + i].rotation.x = 0.9 + (t > 0.9 ? 0.9 : 0);
    at(jon, -0.3, ZB + 5.8, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); at(tank, 5.2, ZB + 9.5, Math.PI + 0.7); animTank(tank, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(-3.6, 5.8, ZB + 15), V(0, 4.8, ZB + 2), 42), close: rig(V(-3.0, 5.4, ZB + 11), V(-0.3, 5.0, ZB + 3), 36) }; },
  m1_help(t, T) { drawCracks(1); candyGlow.intensity = 45; glassM.emissiveIntensity = 1.3; glassM.emissive.set('#ff4fb8'); sign.visible = false;
    const pull = Math.min(1, t * 0.6); hand.visible = true; hand.position.set(-0.3, 4.6, ZB + 3.5 - pull * 1.5); for (let i = 0; i < 4; i++) hand.userData['f' + i].rotation.x = 1.9;
    at(jon, -0.3, ZB + 5.2 - pull * 1.5, Math.PI + 0.3); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.body.rotation.x = -0.5; jon.userData.armL.rotation.set(-1.5, 0, 0.3); jon.userData.armR.rotation.set(-1.5, 0, -0.3);
    at(tank, 4.5, ZB + 7.5, Math.PI + 0.5); animTank(tank, T, { expr: 'shocked', stand: 1 });
    return { wide: rig(V(-6.0, 5.8, ZB + 15), V(-0.3, 4.6, ZB + 3), 44), close: rig(V(-4.4, 5.8, ZB + 11), V(-0.3, 5.0, ZB + 3.5), 36), shake: rig(V(-6.0, 5.8, ZB + 15), V(-0.3, 4.6, ZB + 3), 44) }; },
  m1_bite(t, T) { drawCracks(1); candyGlow.intensity = 45; glassM.emissiveIntensity = 1.3; glassM.emissive.set('#ff4fb8'); sign.visible = false;
    hand.visible = true; hand.position.set(-0.3, 4.6, ZB + 2); for (let i = 0; i < 4; i++) hand.userData['f' + i].rotation.x = 1.9;
    at(jon, -0.3, ZB + 3.8, Math.PI); animJon(jon, T, { expr: 'scared', scare: 0.5 }); jon.userData.body.rotation.x = -0.4;
    at(tank, 0.2, ZB + 7.9, Math.PI); animTank(tank, T, { expr: 'angry', walk: 0.6 }); tank.userData.body.rotation.x = -0.15; tank.userData.body.position.z = Math.sin(T * 10) * 0.2;
    return { wide: rig(V(-3.6, 5.4, ZB + 1.4), V(0, 4.0, ZB + 5.6), 46), close: rig(V(-2.8, 5.0, ZB + 2.0), V(0.1, 4.0, ZB + 5.4), 38) }; },
  m1_suck(t, T, d) { drawCracks(1); candyGlow.intensity = 60; glassM.emissiveIntensity = 1.6; glassM.emissive.set('#ff4fb8'); sign.visible = false;
    const k = ease(t / d); hand.visible = k < 0.5; hand.position.set(-0.3, 4.6, ZB + 2 - k * 6);
    at(jon, -0.3, ZB + 3.8 - k * 4.5, Math.PI, k * 2.5); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.z = k * 3;
    at(tank, 0.2, ZB + 7.9 - k * 8, Math.PI, k * 2); animTank(tank, T, { expr: 'scared', scare: 1 }); tank.rotation.z = -k * 3;
    jon.scale.setScalar(1 - k * 0.7); tank.scale.setScalar(0.86 * (1 - k * 0.7)); burst(0, 4.6, ZB + 1, t, 5, 50, 1.0);
    return { wide: rig(V(2.0, 5.4, ZB + 15), V(0, 4.6, ZB), 42), close: rig(V(2.0, 5.4, ZB + 15), V(0, 4.6, ZB), 42) }; },
  m1_fall(t, T) { env({ x: FXX, z: 0, hemiI: 1.6, sunI: 1.5, fog: '#ffc9ea', fogN: 30, fogF: 200 }); const y = -t * 18;
    at(jon, FXX - 1.6, 0, 0.4 + t * 0.5, y); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.x = 0.2 + Math.sin(T * 3) * 0.3; jon.rotation.z = Math.sin(T * 2) * 0.5;
    at(tank, FXX + 2.2, 1, -0.4 - t * 0.4, y - 1.2); animTank(tank, T, { expr: 'scared', scare: 1 }); tank.rotation.z = Math.sin(T * 2.4 + 1) * 0.5;
    fallers.forEach((m, i) => { m.position.y = ((hash(i + 1) - 0.5) * 120 + T * (12 + hash(i) * 10)) % 120 - 60 + y; m.rotation.set(T + i, T * 0.7 + i, 0); });
    return { wide: rig(V(FXX, y + 16, 9), V(FXX, y + 2, 0), 50), close: rig(V(FXX, y + 16, 9), V(FXX, y + 2, 0), 50) }; },
  m1_land(t, T, d) { candy(); const k = clamp01(t / 0.45); const fall = (1 - k) * 18; atc(jon, -1.2, 8, 0.2, fall); animJon(jon, T, { expr: k < 1 ? 'scared' : 'shocked' }); if (k >= 1) jon.userData.body.position.y = Math.max(0, Math.sin((t - 0.45) * 12) * 0.6 * Math.exp(-(t - 0.45) * 4));
    atc(tank, 3.0, 5.5, -0.5, fall * 1.1); animTank(tank, T, { expr: k < 1 ? 'scared' : 'shocked', stand: k < 1 ? 1 : 0 });
    if (k >= 1) popWord('BOING!', CX, 9.5, 8, t, 0.45, 4.2);
    const kk = ease((t - 0.6) / (d - 0.6));
    return { wide: rig(V2(0 + kk * 2, 6 + kk * 8, 22 + kk * 10), V2(0, 4 + kk * 2, -10), 46), close: rig(V2(0.4, 5.6, 16), V2(0.4, 4.6, 6), 42) }; },
  m1_awesome(t, T) { candy(); atc(jon, -1.2, 6, 0.2); animJon(jon, T, { expr: 'laugh', cheer: 1, talk: 1 }); atc(tank, 3.8, 3.4, -1.2); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V2(0.6, 5.4, 18), V2(0.4, 4.8, 2), 44), close: rig(V2(-0.6, 5.6, 12), V2(-1.0, 5.2, 6), 36) }; },
  m1_look(t, T, d) { candy({ hemiI: 0.9, sunI: 2.0, exp: 0.95 }); atc(jon, -1.2, 6, Math.PI); animJon(jon, T, { expr: 'scared' }); atc(tank, 3.2, 10.5, Math.PI + 0.3); animTank(tank, T, { expr: 'scared' });
    const turn = ease((t - 0.3) / 0.5);
    for (let i = 0; i < 7; i++) gummy(i, -9 + i * 3, -4 - (i % 2) * 2, Math.PI * (1 - turn), T, { expr: turn > 0.6 ? 'angry' : 'happy', s: 1.3 });
    return { wide: rig(V2(0.4, 6.0, 18), V2(0, 3.6, -3), 44), close: rig(V2(0, 3.2, 3), V2(0, 2.9, -4), 40) }; },
  m1_comment(t, T) { candy(); atc(jon, -1.8, 6, 0.3); animJon(jon, T, { expr: 'happy' }); atc(tank, 2.2, 3.4, -0.35); animTank(tank, T, { expr: 'happy', talk: 1 });
    return { wide: rig(V2(0.4, 5.6, 17), V2(0.4, 4.4, 4), 42), close: rig(V2(0.6, 5.0, 17), V2(0.8, 3.6, 5), 40) }; },
  m1_next(t, T, d) { candy({ hemiI: 0.8, sunI: 1.6, exp: 0.9 }); const k = ease(t / d); atc(jon, -1.4, 6, 0.1); animJon(jon, T, { expr: 'scared', scare: 1 }); atc(tank, 2.4, 3.6, -0.2); animTank(tank, T, { expr: 'scared' });
    for (let i = 0; i < 7; i++) gummy(i, -9 + i * 3, -2 - k * 2 - (i % 2), 0, T, { walk: 1, s: 1.3 });
    return { wide: rig(V2(0, 4.4, 19 - k * 4), V2(0, 3.8, 2), 44), close: rig(V2(0, 4.4, 15), V2(0, 3.8, 2), 40) }; },
  // ======================= PART 2 =======================
  c2_hook(t, T) { candy(); atc(jon, -1.6, 4, 0.2); animJon(jon, T, { expr: 'meh' }); atc(tank, 0.4, 5.4, -0.3); tank.scale.setScalar(0.2); animTank(tank, T, { expr: t > 1 ? 'angry' : 'happy', talk: 1 });
    gummy(0, 3.2, 3.2, -0.7, T, { expr: 'happy', s: 1.0 });
    return { wide: rig(V2(0.6, 4.0, 14.5), V2(0.2, 2.6, 4), 42), close: rig(V2(1.4, 1.3, 9.0), V2(0.4, 0.7, 5.4), 34) }; },
  c2_bears(t, T, d) { candy({ hemiI: 0.9, sunI: 2.2 }); const k = ease(t / d);
    for (let i = 0; i < 9; i++) gummy(i, -12 + i * 3, -14 + k * 5 - (i % 2) * 2, 0, T, { walk: 1, s: 1.3 });
    atc(jon, -1.6, 4, 0); animJon(jon, T, { expr: 'scared' }); atc(tank, 0.4, 5.4, -0.1); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V2(0.4, 4.6, 15), V2(0, 3.4, -4), 46), close: rig(V2(-1.0, 5.6, 11), V2(-1.6, 5.0, 4), 34) }; },
  c2_punch(t, T) { candy(); atc(jon, -1.6, 4, 0.6); animJon(jon, T, { expr: 'smug', talk: 1, punch: t > 0.8 ? 1 : 0 }); gummy(0, 1.4, 4.6, -2.2, T, { s: 1.6 }); atc(tank, -0.8, 6.2, 0.2); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'smug' });
    return { wide: rig(V2(0.0, 5.0, 15), V2(-0.2, 3.8, 4), 42), close: rig(V2(-1.6, 5.6, 11), V2(-1.6, 5.0, 4), 34) }; },
  c2_bounce(t, T) { candy(); const k = clamp01(t / 0.6); atc(jon, -1.6 - k * 7, 4 + k * 2, 0.6 + k * 2, Math.sin(k * Math.PI) * 4); animJon(jon, T, { expr: 'shocked', scare: 1 }); jon.rotation.x = -k * 6;
    gummy(0, 1.4, 4.6, -2.2, T, { s: 1.6 + Math.sin(t * 30) * 0.1 * Math.exp(-t * 4), expr: 'angry' }); popWord('BOING!', CX - 0.6, 7.5, 5, t, 0.05, 4.2);
    const r = rig(V2(0.0, 5.2, 19), V2(-3, 4.0, 4), 46); return { wide: r, close: r, shake: r }; },
  c2_weak(t, T) { candy(); atc(jon, -1.6, 4, 0); animJon(jon, T, { expr: 'angry', carry: 1, scare: 0.6 }); jon.userData.body.rotation.x = 0.35;
    gummy(5, -1.6, 6.1, 0, T, { s: 0.3, expr: 'happy' }); atc(tank, 0.9, 5.6, -0.6); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V2(0.2, 4.6, 14), V2(-0.4, 3.2, 4.5), 42), close: rig(V2(-0.6, 4.6, 10.5), V2(-1.4, 3.8, 5), 34) }; },
  c2_tiny(t, T) { candy(); atc(tank, 0.4, 5.4, -0.1); tank.scale.setScalar(0.2); animTank(tank, T, { expr: t > 0.8 ? 'angry' : 'sad', talk: 1 }); atc(jon, -1.6, 4, 0.3); animJon(jon, T, { expr: 'laugh' });
    return { wide: rig(V2(1.0, 1.6, 9.5), V2(0, 1.6, 4.5), 40), close: rig(V2(0.6, 0.95, 7.8), V2(0.4, 0.7, 5.4), 30) }; },
  c2_run(t, T) { candy(); const z = 8 - t * 7; atc(jon, -1.0, z, Math.PI, 0); animJon(jon, T, { expr: 'scared', run: 1 }); atc(tank, 1.2, z + 1, Math.PI); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared', run: 1 });
    for (let i = 0; i < 6; i++) gummy(i, -6 + i * 2.4, z + 9 + (i % 2) * 2, Math.PI, T, { walk: 1, s: 1.2 });
    return { wide: rig(V2(2.5, 5.5, z + 18), V2(0, 2.6, z - 2), 44), close: rig(V2(-4, 4.0, z - 6), V2(0, 3.4, z + 2), 44) }; },
  c2_lolli(t, T) { candy(); atc(jon, -6.6, -4.6, Math.PI - 0.1); animJon(jon, T, { expr: 'happy' }); jon.userData.neck.rotation.x = -0.4; atc(tank, -3.4, -2.8, Math.PI - 0.6); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'shocked' });
    if (t > 1.1) popWord('CHOMP!', CX - 6.2, 9.6, -5.4, t, 1.1, 3.8);
    return { wide: rig(V2(-3.0, 6.8, 7.5), V2(-6.0, 6.2, -7), 42), close: rig(V2(-4.8, 6.8, 1.2), V2(-6.2, 6.8, -7), 34) }; },
  c2_biteback(t, T) { candy(); biter.userData.face(Math.abs(Math.sin(t * 7))); atc(jon, -6.6 + Math.min(t, 0.5) * 6, -4.6 + Math.min(t, 0.5) * 5, Math.PI - 0.1); animJon(jon, T, { expr: 'scared', scare: 1 }); atc(tank, -3.4, -1.4, Math.PI - 0.6); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' });
    popWord('CHOMP!', CX - 6.0, 10.4, -6.6, t, 0.1, 4.0);
    return { wide: rig(V2(-3.2, 7.2, 8.5), V2(-6.0, 6.6, -8), 42), close: rig(V2(-4.6, 7.4, 1.0), V2(-6.0, 7.2, -8), 36), shake: rig(V2(-3.2, 7.2, 8.5), V2(-6.0, 6.6, -8), 42) }; },
  c2_remember(t, T, d) { candy({ hemiI: 0.7, sunI: 1.4, exp: 0.85, fog: '#c99ac0' }); const k = ease(t / d); atc(jon, 0, 3, Math.PI * k * 2); animJon(jon, T, { expr: 'scared', scare: 0.3 }); atc(tank, 1.0, 3.8, -0.4); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' });
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.3; gummy(i, Math.cos(a) * 10, 3 + Math.sin(a) * 10, 0, T, { s: 1.4, expr: 'angry' }); GUMS[i].lookAt(CX, 0, 3); }
    return { wide: rig(V2(0, 14 - k * 4, 18), V2(0, 2, 3), 46), close: rig(V2(0.4, 5.8, 10.5), V2(0, 5.0, 3), 34) }; },
  c2_ginger(t, T) { candy(); const g = ginger.position; at(jon, g.x + 1.4, g.z + 4.6, 0.5 + Math.PI); animJon(jon, T, { expr: 'scared', walk: t < 0.8 ? 1 : 0 }); at(tank, g.x + 3.2, g.z + 5.2, Math.PI + 0.4); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared', walk: 1 });
    return { wide: rig(V(g.x + 9, 6.5, g.z + 18), V(g.x, 4, g.z), 44), close: rig(V(g.x + 8, 5.6, g.z + 14), V(g.x + 1.5, 4.4, g.z + 3), 40) }; },
  c2_whisper(t, T, d) { candy({ sunI: 0.2, hemiI: 0.25, exp: 0.95, fog: '#2a1508', fogN: 10, fogF: 60 }); roomLight.intensity = 30; const r = room.position;
    at(jon, r.x - 1.2, r.z + 1.5, 0); animJon(jon, T, { expr: 'scared', scare: 0.6 }); at(tank, r.x + 1.4, r.z + 2.4, -0.3); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' });
    const on = t > d * 0.45; gingerMen.forEach((p, i) => { p.material.map = on ? p.userData.tB : p.userData.tA; p.material.emissiveMap = p.material.map; p.material.emissiveIntensity = on ? 0.6 : 0.05; p.position.y = 5 + (on ? Math.sin(T * 8 + i) * 0.1 : 0); });
    return { wide: rig(V(r.x, 5.2, r.z + 13), V(r.x, 4.6, r.z - 2), 50), close: rig(V(r.x - 0.6, 5.6, r.z + 7.5), V(r.x - 1.2, 5.0, r.z), 36) }; },
  c2_king(t, T, d) { candy({ hemiI: 0.9, sunI: 2.0 }); const k = ease(t / 0.8); king.visible = true; king.position.set(CX, -12 + k * 12, -10); kingParts.face.userData.set('angry', 0, 0);
    atc(jon, -1.6, 4, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); atc(tank, 0.4, 5.0, Math.PI); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' }); burst(CX, 1, -10, t - 0.3, 6, 50, 1.0);
    return { wide: rig(V2(0.6, 3.0, 16), V2(0, 7.5, -10), 46), close: rig(V2(0.6, 6.0, 11), V2(0, 6.5, -10), 42) }; },
  c2_shout(t, T) { candy({ hemiI: 0.9, sunI: 2.0 }); king.visible = true; king.position.set(CX, 0, -10); kingParts.face.userData.set('angry', 0, Math.sin(T * 26) > 0 ? 1 : 0); kingParts.armL.rotation.z = -1.2; kingParts.armR.rotation.z = 1.2;
    atc(jon, -2.6, 3, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.userData.body.rotation.x = -0.25;
    const w = rig(V2(3.0, 3.0, 7), V2(0, 6.0, -10), 48); return { wide: w, close: rig(V2(1.0, 4.0, -1), V2(0, 3.0, -10), 36), shake: w }; },
  c2_thousand(t, T) { candy(); king.visible = true; king.position.set(CX, 0, -10); kingParts.face.userData.set('angry', 0, 0); atc(jon, -1.6, 4, 0.2); animJon(jon, T, { expr: 'meh', talk: 1 }); jon.userData.armR.rotation.set(-0.3, 0, -0.6);
    atc(tank, 0.4, 5.4, -0.3); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V2(0.2, 5.6, 16), V2(0, 5, -2), 44), close: rig(V2(-1.0, 5.6, 11.5), V2(-1.6, 5.1, 4), 34) }; },
  c2_shard(t, T) { candy(); king.visible = true; king.position.set(CX, 0, -10); kingParts.armR.rotation.set(-2.4, 0, 0.3); kingParts.face.userData.set('smug', 0, 0); holdShard(shard, T);
    atc(jon, -1.6, 4, Math.PI); animJon(jon, T, { expr: 'shocked' }); atc(tank, 0.4, 5.0, Math.PI); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V2(-2, 4.6, 12), V2(1.2, 6.0, -8), 42), close: rig(V2(-1, 5.2, 6), V2(2.4, 6.0, -6), 34) }; },
  c2_deal(t, T) { candy(); king.visible = true; king.position.set(CX, 0, -10); kingParts.armR.rotation.set(-2.4, 0, 0.3); kingParts.face.userData.set('smug', 0, Math.sin(T * 24) > 0 ? 1 : 0); holdShard(shard, T);
    atc(jon, -1.6, 4, Math.PI); animJon(jon, T, { expr: 'happy' });
    return { wide: rig(V2(-2.6, 4.6, 11), V2(0, 5.6, -10), 44), close: rig(V2(0.4, 3.4, 1), V2(0, 2.8, -10), 44) }; },
  c2_easy(t, T) { candy(); atc(jon, -1.6, 4, 0.2); animJon(jon, T, { expr: 'smug', talk: 1, flex: 1 }); atc(tank, 0.4, 5.4, -0.3); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V2(-0.8, 5.6, 10), V2(-1.6, 5.0, 4), 38), close: rig(V2(-1.0, 5.6, 9), V2(-1.6, 5.1, 4), 32) }; },
  c2_lick(t, T) { candy(); lickCane.visible = true; atc(jon, -1.7, 4.4, -0.67); animJon(jon, T, { expr: t > 0.9 ? 'happyclosed' : 'smug' }); jon.userData.body.rotation.z = 0.12;
    king.visible = true; king.position.set(CX + 2, 0, -10); kingParts.face.userData.set(t > 1.3 ? 'angry' : 'smug', 0, 0); if (t > 1.0) popWord('SLURP!', CX - 2.4, 8.0, 5.2, t, 1.0, 3.6);
    return { wide: rig(V2(1.2, 5.4, 15), V2(-1.0, 4.4, 0), 42), close: rig(V2(0.8, 5.8, 12), V2(-2.0, 5.0, 4.8), 34) }; },
  c2_sink(t, T, d) { candy({ hemiI: 0.9, sunI: 2.1 }); const k = ease(t / d); atc(jon, PX, PZ, 0.3, -k * 3.4); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.userData.armL.rotation.set(Math.PI, 0, 0.3); jon.userData.armR.rotation.set(Math.PI, 0, -0.3);
    floatMarsh.visible = true; floatMarsh.position.set(CX + PX + 3, 0.3 + Math.sin(T * 2) * 0.08, PZ - 1.6); atc(tank, PX + 3, PZ - 1.6, -0.4, 0.85); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' });
    king.visible = true; king.position.set(CX + PX + 7, 0, PZ - 15); kingParts.face.userData.set('angry', 0, 0);
    const w = rig(V2(PX + 2, 7.5, PZ + 13), V2(PX + 1.5, 2.6, PZ - 2), 44); return { wide: w, close: rig(V2(PX + 1.4, 4.2, PZ + 7), V2(PX, 2.6, PZ), 36), shake: w }; },
  c2_comment(t, T) { candy(); atc(jon, PX, PZ, 0.3, -3.4); animJon(jon, T, { expr: 'meh' }); jon.userData.armR.rotation.set(Math.PI, 0, -0.3); floatMarsh.visible = true; floatMarsh.position.set(CX + PX + 3, 0.3, PZ - 1.6);
    atc(tank, PX + 3, PZ - 1.6, 0.1, 0.85); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'happy', talk: 1 });
    return { wide: rig(V2(PX + 3.4, 2.4, PZ + 4.5), V2(PX + 2, 1.4, PZ - 1.6), 40), close: rig(V2(PX + 3.6, 1.5, PZ + 1.8), V2(PX + 3, 1.15, PZ - 1.6), 30) }; },
  c2_next(t, T, d) { candy({ hemiI: 0.8, sunI: 1.6, exp: 0.9 }); const k = ease(t / d); atc(jon, PX, PZ, 0.3, -3.4 - k * 0.6); animJon(jon, T, { expr: 'scared' }); jon.userData.armR.rotation.set(Math.PI, 0, -0.3);
    floatMarsh.visible = true; floatMarsh.position.set(CX + PX + 3, 0.3, PZ - 1.6); atc(tank, PX + 3, PZ - 1.6, -0.4, 0.85); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'scared' });
    const r = rig(V2(PX + 1, 3 + k * 6, PZ + 10 + k * 6), V2(PX + 1, 1, PZ - 1), 42); return { wide: r, close: r }; },
  // ======================= PART 3 =======================
  c3_hook(t, T) { return SHOTSC.c2_sink(t + 1.5, T, 4); },
  c3_gumball(t, T, d) { candy(); king.visible = true; king.position.set(CX + PX + 7, 0, PZ - 15); kingParts.face.userData.set('angry', 0, 0); const k = ease(t / d);
    atc(jon, PX, PZ, 0.3, -3.4); animJon(jon, T, { expr: 'scared' }); floatMarsh.visible = true; floatMarsh.position.set(CX + PX + 3, 0.3, PZ - 1.6); atc(tank, PX + 3, PZ - 1.6, -0.6, 0.85); tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V2(PX + 3, 4 + k * 3, PZ + 4), V2(PX + 7, 10.6, PZ - 15), 36), close: rig(V2(PX + 5.4, 11.8, PZ - 7), V2(PX + 7, 11.0, PZ - 15), 30) }; },
  c3_swallow(t, T) { candy(); king.visible = true; king.position.set(CX + PX + 7, 0, PZ - 15); kingParts.face.userData.set(t > 0.6 ? 'shocked' : 'angry', 0, 0);
    const k = clamp01(t / 0.6); const p0 = V2(PX + 3, 0.85, PZ - 1.6), p1 = V2(PX + 7, 11.0, PZ - 15); atc(tank, 0, 0, 0.3); tank.position.lerpVectors(p0, p1, k); tank.position.y += Math.sin(k * Math.PI) * 4; tank.scale.setScalar(0.2); animTank(tank, T, { expr: 'angry', run: 1 });
    kingParts.gumball.visible = k < 0.95; if (t > 0.6) popWord('NOM!', CX + PX + 7, 13.2, PZ - 14, t, 0.6, 3.6);
    atc(jon, PX, PZ, 0.3, -3.6); animJon(jon, T, { expr: 'shocked' }); floatMarsh.visible = true; floatMarsh.position.set(CX + PX + 3, 0.3, PZ - 1.6);
    return { wide: rig(V2(PX + 1, 6, PZ + 14), V2(PX + 4, 6, PZ - 6), 48), close: rig(V2(PX + 5.6, 11.8, PZ - 8.6), V2(PX + 7, 11.0, PZ - 15), 32) }; },
  c3_grow(t, T, d) { candy({ hemiI: 1.3, sunI: 3.2 }); const k = ease(t / (d * 0.7)); atc(tank, PX + 5, PZ - 4, 0.1); tank.scale.setScalar(0.2 + k * 0.75); animTank(tank, T, { expr: k > 0.8 ? 'smug' : 'shocked', flex: k > 0.8 ? 1 : 0, stand: 1 });
    burst(CX + PX + 5, 3, PZ - 4, t - 0.2, 6, 60, 1.2); king.visible = true; king.position.set(CX + PX + 9, 0, PZ - 17); kingParts.face.userData.set('shocked', 0, 0); kingParts.gumball.visible = false;
    atc(jon, PX, PZ, 0.3, -3.4); animJon(jon, T, { expr: 'shocked' });
    const w = rig(V2(PX + 4, 4.6, PZ + 9), V2(PX + 5, 4.6 + k, PZ - 4), 46); return { wide: w, close: rig(V2(PX + 5.4, 5.8, PZ + 4), V2(PX + 5, 5.6, PZ - 4), 40), shake: w }; },
  c3_pull(t, T) { candy(); const k = ease(t / 0.9); atc(tank, PX + 3.6, PZ + 0.4, -Math.PI / 2); animTank(tank, T, { expr: 'smug', stand: 1 }); tank.userData.armR.rotation.set(-1.6 + k * 0.6, 0, 0);
    atc(jon, PX + k * 1.4, PZ, 0.3, -3.4 + k * 3.4); animJon(jon, T, { expr: 'shocked' }); jon.userData.armR.rotation.set(Math.PI, 0, -0.3); kingParts.gumball.visible = false;
    if (k > 0.98) popWord('POW!', CX + PX + 1.6, 8.2, PZ + 0.5, t, 0.9, 3.4);
    return { wide: rig(V2(PX + 1.5, 5.6, PZ + 15), V2(PX + 1.5, 3.8, PZ), 44), close: rig(V2(PX + 1.4, 5.4, PZ + 9), V2(PX + 1.4, 4.2, PZ), 38) }; },
  c3_hug(t, T) { candy(); atc(jon, -1.2, 4, 0.5); animJon(jon, T, { expr: 'laugh', talk: 1, carry: 1 }); atc(tank, 1.6, 3.4, -0.6); animTank(tank, T, { expr: 'happy', stand: 1 });
    return { wide: rig(V2(0, 5.6, 16), V2(0, 4.6, 3.6), 42), close: rig(V2(-0.2, 6.0, 12), V2(0, 5.6, 3.6), 38) }; },
  c3_iknow(t, T) { candy(); atc(tank, 1.6, 3.4, -0.2); animTank(tank, T, { expr: 'smug', stand: 1 }); atc(jon, -1.2, 4, 0.5); animJon(jon, T, { expr: 'happy' });
    return { wide: rig(V2(1.6, 6.2, 11.5), V2(1.6, 6.0, 3.4), 34), close: rig(V2(1.7, 6.2, 10.5), V2(1.6, 6.1, 3.4), 30) }; },
  c3_army(t, T, d) { candy({ hemiI: 0.9, sunI: 2.0 }); const k = ease(t / d); atc(jon, -1.6, 4, Math.PI); animJon(jon, T, { expr: 'scared' }); atc(tank, 2.4, 1.0, -0.25); animTank(tank, T, { expr: 'angry' });
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; gummy(i, Math.cos(a) * (13 - k * 4), 3 + Math.sin(a) * (13 - k * 4), 0, T, { walk: 1, s: 1.4 }); GUMS[i].lookAt(CX, 0, 3); }
    king.visible = true; king.position.set(CX, 0, -14); kingParts.face.userData.set('angry', 0, 0); kingParts.gumball.visible = false;
    return { wide: rig(V2(0, 16, 22), V2(0, 2, 2), 46), close: rig(V2(0, 6, 16), V2(0, 4, 2), 42) }; },
  c3_idea(t, T) { candy(); atc(jon, -1.6, 4, 0.1); animJon(jon, T, { expr: t > 0.9 ? 'happy' : 'meh' }); if (t > 0.9) { bulb.visible = true; bulb.position.set(CX - 1.6, 8.2 + Math.sin(T * 6) * 0.1, 4); bulb.scale.setScalar(pop(t, 0.9)); }
    atc(tank, 2.4, 1.0, -0.25); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V2(0, 6, 15), V2(-0.6, 5.6, 3), 42), close: rig(V2(-1.0, 7.4, 12), V2(-1.6, 7.0, 4), 36) }; },
  c3_offer(t, T) { candy(); atc(jon, -1.6, 4, Math.PI + 0.2); animJon(jon, T, { expr: 'happy', talk: 1, point: 1 }); king.visible = true; king.position.set(CX, 0, -14); kingParts.face.userData.set('shocked', 0, 0); kingParts.gumball.visible = false;
    atc(tank, 2.6, 6.0, Math.PI); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V2(-5, 5.6, 13), V2(0, 5.0, -5), 44), close: rig(V2(-1.4, 5.6, -1.5), V2(-1.6, 5.2, 4), 36) }; },
  c3_cheer(t, T) { candy({ hemiI: 1.3, sunI: 3.3 }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; gummy(i, Math.cos(a) * 9, 3 + Math.sin(a) * 9, 0, T, { s: 1.4, expr: 'happy', jump: 1 }); GUMS[i].lookAt(CX, 0, 3); }
    atc(jon, -1.6, 4, 0); animJon(jon, T, { expr: 'laugh', cheer: 1 }); atc(tank, 2.4, 1.0, -0.25); animTank(tank, T, { expr: 'laugh', laugh: 1 }); burst(CX, 6, 3, (t % 1.0), 7, 60, 1.0);
    return { wide: rig(V2(0, 11, 20), V2(0, 3, 3), 46), close: rig(V2(0, 5.5, 14), V2(0, 4.5, 3), 42) }; },
  c3_give(t, T) { candy(); king.visible = true; king.position.set(CX, 0, -4); kingParts.armR.rotation.set(-1.4, 0, 0.3); kingParts.face.userData.set('happy', 0, 0); holdShard(shard, T); kingParts.gumball.visible = false;
    atc(jon, 2.8, 2.4, Math.PI); animJon(jon, T, { expr: 'happy' }); jon.userData.armR.rotation.set(-1.5, 0, 0); atc(tank, -2.6, 7.0, Math.PI + 0.4); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V2(-5, 5.4, 12), V2(1, 4.6, -2), 44), close: rig(V2(-3, 4.6, 9), V2(2.2, 3.4, 0), 36) }; },
  c3_portal(t, T, d) { candy(); const k = ease(t / (d * 0.6)); const fm = fieldMirror.position;
    shard.visible = true; shard.position.lerpVectors(V(fm.x - 1.2, 4.2, fm.z + 3.6), V(fm.x + 0.6, 4.8, fm.z + 0.1), k); shard.rotation.set(0, (1 - k) * 4, 0); holeMark.visible = k < 0.98; shardLight.intensity = 8; shardLight.position.copy(shard.position);
    portal.material.opacity = clamp01((t - d * 0.6) / 0.4); portal.rotation.z = -T * 1.5; if (portal.material.opacity > 0) burst(fm.x, 4.1, fm.z + 0.5, t - d * 0.6, 4, 40, 0.8);
    at(jon, fm.x - 1.4, fm.z + 4.2, Math.PI); animJon(jon, T, { expr: 'happy' }); jon.userData.armR.rotation.set(-1.5 + k * 0.3, 0, 0); at(tank, fm.x + 3.0, fm.z + 8.0, Math.PI - 0.3); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V(fm.x + 3, 5.6, fm.z + 15), V(fm.x, 4.4, fm.z), 42), close: rig(V(fm.x + 2.2, 5.6, fm.z + 11), V(fm.x, 4.6, fm.z), 42) }; },
  c3_back(t, T) { if (t < 0.5) { candy(); const fm = fieldMirror.position; portal.material.opacity = 1; portal.rotation.z = -T * 1.5; const k = t / 0.5;
      at(jon, fm.x - 0.8, fm.z + 3 - k * 3, Math.PI, k * 2); animJon(jon, T, { expr: 'laugh', run: 1 }); at(tank, fm.x + 1.0, fm.z + 6.5 - k * 6.5, Math.PI, k * 1.6); animTank(tank, T, { expr: 'laugh', run: 1 });
      const r = rig(V(fm.x, 5, fm.z + 13), V(fm.x, 4.2, fm.z), 44); return { wide: r, close: r }; }
    const k = clamp01((t - 0.5) / 0.4); at(jon, -1.0, ZB + 6 + k * 3, 0.2, (1 - k) * 2); animJon(jon, T, { expr: 'laugh' }); at(tank, 2.8, ZB + 3.5 + k * 3, -0.35); animTank(tank, T, { expr: 'laugh' }); sign.visible = false;
    if (k >= 1) popWord('BOING!', 0, 9, ZB + 9, t, 0.9, 4);
    const r = rig(V(0.6, 5.6, ZB + 22), V(0.4, 4.4, ZB + 6), 44); return { wide: r, close: r }; },
  c3_home(t, T) { sign.visible = false; at(jon, -1.0, ZB + 9, 0.2); animJon(jon, T, { expr: 'laugh', cheer: 1, talk: 1 }); at(tank, 2.8, ZB + 6.5, -0.35); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V(0.6, 5.6, ZB + 22), V(0.4, 4.6, ZB + 8), 42), close: rig(V(-0.4, 5.6, ZB + 16), V(-1.0, 5.0, ZB + 9), 34) }; },
  c3_lesson(t, T) { sign.visible = false; at(jon, -1.0, ZB + 9, 0.2); animJon(jon, T, { expr: 'happyclosed' }); at(tank, 2.8, ZB + 6.5, -0.35); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V(0.4, 5.4, ZB + 20), V(0.4, 4.6, ZB + 9), 40), close: rig(V(-0.4, 5.6, ZB + 16), V(-1.0, 5.0, ZB + 9), 34) }; },
  c3_pocket(t, T) { sign.visible = false; at(jon, -1.0, ZB + 9, 0.2); animJon(jon, T, { expr: t > 1.2 ? 'happyclosed' : 'smug' }); jon.userData.armR.rotation.set(-1.6, 0, -0.2); jon.userData.armR.userData.elbow.rotation.set(-0.8, 0, 0);
    jon.updateMatrixWorld(true); const hp = jon.userData.armR.userData.elbow.localToWorld(V(0, -1.6, 0.4)); const gb = GUMS[0]; gummy(0, 0, 0, 0.2, T, { s: 0.22, expr: 'happy' }); gb.position.copy(hp); gb.visible = t < 1.4;
    at(tank, 2.8, ZB + 6.5, -0.35); animTank(tank, T, { expr: t > 0.5 ? 'meh' : 'happy' }); if (t > 1.4) popWord('CHOMP!', -1.0, 8.6, ZB + 9.5, t, 1.4, 3.4);
    return { wide: rig(V(0.4, 5.6, ZB + 19), V(-0.4, 4.8, ZB + 9), 40), close: rig(V(-0.2, 5.2, ZB + 14.5), V(-0.8, 4.6, ZB + 9.5), 32) }; },
  c3_again(t, T) { sign.visible = false; const k = clamp01((t - 0.2) / 0.5); drawCracks(k); candyGlow.intensity = 40 * k; glassM.emissiveIntensity = 0.15 + k * 1.2; glassM.emissive.set('#ff4fb8');
    at(jon, -1.0, ZB + 9, Math.PI * k + 0.2 * (1 - k)); animJon(jon, T, { expr: 'scared', scare: k }); at(tank, 2.8, ZB + 6.5, -0.35 + (Math.PI + 0.35) * k); animTank(tank, T, { expr: 'scared', scare: k > 0.5 ? 1 : 0 });
    if (t > 0.2) { crackTxt.visible = true; const s = 5 * pop(t, 0.2); crackTxt.scale.set(s, s / 2, 1); crackTxt.position.set(0, 6.7, ZB + 2.6); }
    const w = rig(V(1.0, 5.8, ZB + 21), V(0, 4.6, ZB), 44); return { wide: w, close: rig(V(1.0, 5.6, ZB + 17), V(0, 4.8, ZB), 40), shake: w }; },
  c3_comment(t, T) { drawCracks(1); candyGlow.intensity = 40; glassM.emissiveIntensity = 1.3; glassM.emissive.set('#ff4fb8'); sign.visible = false;
    at(jon, -1.0, ZB + 9, Math.PI); animJon(jon, T, { expr: 'scared' }); at(tank, 2.8, ZB + 6.5, -0.3); animTank(tank, T, { expr: 'happy', talk: 1 });
    return { wide: rig(V(1.0, 5.2, ZB + 19), V(0.6, 4.0, ZB + 8.5), 42), close: rig(V(2.2, 4.4, ZB + 16), V(1.6, 3.4, ZB + 9.5), 32) }; },
};
