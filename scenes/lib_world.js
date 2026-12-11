// ===== LIBRARY v1 (6 Dec 2026): reusable rooms + props for John & Tank. Everything is built in code (no downloads, no licences).
// Include after town_base.js + jt_world.js.  Rooms live far from the town:  kitchen at x = 1200, living room at x = 1300.
// Use:  LB.mk.fridge() -> THREE.Group   |   LB.put('mug', scene, x, y, z, ry, scale)   |   shots: SHOTSLB (see bottom)
const LBK = { x: 1200, z: 0 }, LBL = { x: 1300, z: 0 };
const lbM = (c, o = {}) => M(c, { roughness: 0.55, ...o });
const lbG = (parent) => { const g = new THREE.Group(); (parent || scene).add(g); return g; };
const LB = { mk: {}, all: [] };

// ---------------------------------------------------------------- textures (canvas, so nothing to download)
const LBT = {};
LBT.checker = canvasTex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#f6f1e7' : '#d7cdb8'; g.fillRect(x * 64, y * 64, 64, 64); } }, [6, 5]);
LBT.planks = canvasTex(256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#b9814f', '#ae7747', '#c18b58', '#b27c4b'][i % 4]; g.fillRect(0, i * 32, 256, 32); g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, i * 32, 256, 2); for (let k = 0; k < 3; k++) { g.fillStyle = 'rgba(0,0,0,0.07)'; g.fillRect(hash(i * 3 + k) * 256, i * 32 + 6, 60, 3); } } }, [5, 4]);
LBT.wallK = canvasTex(256, 256, (g) => { g.fillStyle = '#f9e8c4'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,0.35)'; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 32, 256); }, [8, 2]);
LBT.wallL = canvasTex(256, 256, (g) => { g.fillStyle = '#cfe3ef'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,0.4)'; for (let y = 0; y < 256; y += 64) for (let x = (y / 64 % 2) * 32; x < 256; x += 64) { g.beginPath(); g.arc(x + 16, y + 16, 5, 0, 6.3); g.fill(); } }, [6, 3]);
LBT.tvBars = canvasTex(128, 96, (g) => { const c = ['#ffffff', '#f4e24a', '#4ad8e8', '#5be05b', '#e85be8', '#e84a4a', '#4a5ae8']; c.forEach((k, i) => { g.fillStyle = k; g.fillRect(i * 18.3, 0, 19, 96); }); }, [1, 1]);
LBT.tvCartoon = canvasTex(128, 96, (g) => { g.fillStyle = '#6fd3ff'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#5bbd4e'; g.fillRect(0, 62, 128, 34); g.fillStyle = '#ffe14d'; g.beginPath(); g.arc(98, 22, 14, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(30, 24, 11, 0, 6.3); g.arc(42, 22, 13, 0, 6.3); g.arc(55, 25, 10, 0, 6.3); g.fill(); g.fillStyle = '#ef5350'; g.fillRect(50, 48, 28, 24); }, [1, 1]);
LBT.picture = (a, b, c) => canvasTex(128, 96, (g) => { g.fillStyle = a; g.fillRect(0, 0, 128, 96); g.fillStyle = b; g.beginPath(); g.moveTo(0, 96); g.lineTo(40, 40); g.lineTo(80, 96); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(50, 96); g.lineTo(92, 34); g.lineTo(128, 96); g.fill(); g.fillStyle = '#fff59d'; g.beginPath(); g.arc(104, 20, 10, 0, 6.3); g.fill(); }, [1, 1]);
LBT.clock = canvasTex(128, 128, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 6.3); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(64 + Math.sin(a) * 50, 64 - Math.cos(a) * 50); g.lineTo(64 + Math.sin(a) * 58, 64 - Math.cos(a) * 58); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 28); g.stroke(); g.beginPath(); g.moveTo(64, 64); g.lineTo(90, 74); g.stroke(); }, [1, 1]);
LBT.bowl = canvasTex(128, 64, (g) => { g.fillStyle = '#d32f2f'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#fff'; g.font = 'bold 34px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('TANK', 64, 44); }, [1, 1]);

// ---------------------------------------------------------------- props  (each returns a Group; origin = floor point under the prop's centre)
const lbMat = { wood: lbM('#a9703f'), woodD: lbM('#7a4e2c'), white: lbM('#f4f4f2'), steel: lbM('#c4c9d1', { metalness: 0.6, roughness: 0.3 }), dark: lbM('#2b2b30'), glass: lbM('#bfe3ff', { transparent: true, opacity: 0.4, roughness: 0.05, depthWrite: false }) };
const lbMug = (c) => lbM(c, { roughness: 0.3 });
LB.mk.fridge = (o = {}) => { const g = new THREE.Group(); const c = o.color || '#f2f4f7';
  R(4.4, 9.2, 3.8, lbM(c, { roughness: 0.35 }), 0, 4.6, 0, g, 0.18); B(4.5, 0.12, 0.1, lbM('#9aa3ad'), 0, 6.3, 1.93, g);
  for (const y of [4.2, 7.9]) R(0.18, 2.0, 0.3, lbMat.steel, -1.7, y, 2.05, g, 0.06);
  [['#e53935', -0.6, 8.3], ['#fdd835', 0.2, 7.7], ['#43a047', 1.0, 8.4], ['#1e88e5', -1.2, 7.2]].forEach(([k, x, y]) => R(0.4, 0.4, 0.12, lbM(k), x, y, 1.96, g, 0.05));
  B(1.1, 1.4, 0.04, lbM('#fffde7'), 0.5, 8.2, 1.93, g); return g; };
LB.mk.stove = () => { const g = new THREE.Group();
  R(4.6, 3.7, 3.6, lbM('#e9e9ee', { roughness: 0.35 }), 0, 1.85, 0, g, 0.12); B(4.7, 0.2, 3.7, lbMat.dark, 0, 3.75, 0, g);
  for (const [x, z] of [[-1.0, -0.8], [1.0, -0.8], [-1.0, 0.8], [1.0, 0.8]]) { const t = mesh(new THREE.TorusGeometry(0.5, 0.08, 6, 16), lbM('#666')); t.rotation.x = Math.PI / 2; t.position.set(x, 3.88, z); g.add(t); }
  B(3.4, 1.8, 0.1, lbM('#1b1b20', { roughness: 0.1, metalness: 0.4 }), 0, 1.6, 1.82, g); B(3.6, 0.14, 0.2, lbMat.steel, 0, 2.7, 1.9, g);
  for (const x of [-1.5, -0.5, 0.5, 1.5]) Cy(0.16, 0.16, 0.2, lbMat.dark, x, 3.3, 1.8, g, 10).rotation.x = Math.PI / 2; return g; };
LB.mk.pot = (o = {}) => { const g = new THREE.Group(); Cy(0.8, 0.7, 1.0, lbMat.steel, 0, 0.5, 0, g, 18); Cy(0.82, 0.82, 0.08, lbM(o.soup || '#e8a33c'), 0, 0.95, 0, g, 18); B(0.9, 0.12, 0.14, lbMat.dark, 1.15, 0.8, 0, g); return g; };
LB.mk.sink = () => { const g = new THREE.Group();
  R(4.4, 3.8, 3.3, lbM('#a9703f'), 0, 1.9, 0, g, 0.06); B(4.5, 0.3, 3.4, lbM('#5a4a42', { roughness: 0.3 }), 0, 3.9, 0, g); B(2.6, 0.05, 2.0, lbMat.steel, 0, 4.07, 0.2, g);
  Cy(0.1, 0.1, 1.5, lbMat.steel, 0, 4.8, -1.1, g, 8); const sp = mesh(new THREE.TorusGeometry(0.45, 0.09, 6, 12, Math.PI), lbMat.steel); sp.position.set(0, 5.5, -0.65); sp.rotation.y = Math.PI / 2; g.add(sp);
  for (const x of [-0.6, 0.6]) R(0.8, 0.9, 0.12, lbM('#8e5e35'), x, 1.9, 1.7, g, 0.05); return g; };
LB.mk.counter = (o = {}) => { const g = new THREE.Group(); const w = o.w || 6;
  R(w, 3.8, 3.3, lbM('#a9703f'), 0, 1.9, 0, g, 0.06); B(w + 0.1, 0.3, 3.4, lbM('#5a4a42', { roughness: 0.3 }), 0, 3.9, 0, g);
  for (let i = 0; i < Math.max(1, Math.round(w / 2.2)); i++) { const x = -w / 2 + (i + 0.5) * w / Math.max(1, Math.round(w / 2.2)); R(w / Math.max(1, Math.round(w / 2.2)) - 0.2, 3.0, 0.1, lbM('#bd8450'), x, 1.9, 1.7, g, 0.05); B(0.6, 0.12, 0.12, lbMat.steel, x, 3.1, 1.8, g); } return g; };
LB.mk.upper = (o = {}) => { const g = new THREE.Group(); const w = o.w || 6; R(w, 3.0, 1.9, lbM('#f4f4f2'), 0, 0, 0, g, 0.06);
  const n = Math.max(1, Math.round(w / 2.2)); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; R(w / n - 0.2, 2.6, 0.1, lbM('#e9dcc2'), x, 0, 1.0, g, 0.04); B(0.12, 0.7, 0.12, lbMat.steel, x + 0.5, -0.4, 1.1, g); } return g; };
LB.mk.table = (o = {}) => { const g = new THREE.Group(); const w = o.w || 10, d = o.d || 6;
  R(w, 0.5, d, lbM('#ffffff', { map: TX.wood }), 0, 3.6, 0, g, 0.1); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(0.5, 3.4, 0.5, lbM('#8d5a32'), sx * (w / 2 - 0.6), 1.7, sz * (d / 2 - 0.6), g); return g; };
LB.mk.coffeeTable = () => { const g = new THREE.Group(); R(7, 0.4, 3.6, lbM('#ffffff', { map: TX.wood }), 0, 1.7, 0, g, 0.1); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(0.4, 1.6, 0.4, lbM('#7a4e2c'), sx * 3.1, 0.8, sz * 1.4, g); R(6.0, 0.15, 2.6, lbM('#5d4037'), 0, 0.7, 0, g, 0.04); return g; };
LB.mk.chair = (o = {}) => { const g = new THREE.Group(); const c = lbM(o.color || '#c0392b');
  R(2.4, 0.4, 2.4, c, 0, 2.2, 0, g, 0.1); R(2.4, 2.6, 0.35, c, 0, 3.6, -1.1, g, 0.1); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(0.3, 2.1, 0.3, lbM('#8d5a32'), sx * 1.0, 1.05, sz * 1.0, g); return g; };
LB.mk.sofa = (o = {}) => { const g = new THREE.Group(); const c = lbM(o.color || '#3f7fbf', { roughness: 0.85 }), c2 = lbM(o.color2 || '#4a8fd0', { roughness: 0.85 });
  R(10, 1.6, 4, c, 0, 1.2, 0, g, 0.3); R(10, 3.4, 1.2, c, 0, 3.0, -1.4, g, 0.3); for (const sx of [-1, 1]) R(1.2, 2.8, 4, c, sx * 4.7, 2.3, 0, g, 0.3);
  for (const x of [-2.2, 2.2]) R(4.0, 0.9, 3.0, c2, x, 2.3, 0.35, g, 0.25); for (const x of [-2.2, 2.2]) R(3.8, 2.2, 0.8, c2, x, 3.5, -0.9, g, 0.25);
  for (const sx of [-1, 1]) B(0.6, 0.4, 0.6, lbM('#6d4c41'), sx * 4.5, 0.2, 1.6, g); return g; };
LB.mk.pillow = (o = {}) => { const g = new THREE.Group(); R(1.6, 1.6, 0.5, lbM(o.color || '#ffd54f', { roughness: 0.9 }), 0, 0.8, 0, g, 0.22); return g; };
LB.mk.tv = (o = {}) => { const g = new THREE.Group();
  R(5.4, 3.3, 0.5, lbM('#16161a', { roughness: 0.3 }), 0, 1.7, 0, g, 0.1);
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 2.9), new THREE.MeshBasicMaterial({ map: o.cartoon ? LBT.tvCartoon : LBT.tvBars })); sc.position.set(0, 1.7, 0.27); g.add(sc); g.userData.screen = sc;
  B(0.6, 0.35, 0.5, lbM('#16161a'), 0, -0.1, 0, g); B(2.2, 0.15, 1.1, lbM('#16161a'), 0, -0.25, 0, g); return g; };
LB.mk.tvStand = () => { const g = new THREE.Group(); R(8, 2.2, 2.4, lbM('#6d4c41'), 0, 1.1, 0, g, 0.08); for (const x of [-2, 2]) R(3.4, 1.7, 0.1, lbM('#7d5a4f'), x, 1.1, 1.24, g, 0.04); return g; };
LB.mk.lamp = (o = {}) => { const g = new THREE.Group(); Cy(0.8, 0.9, 0.3, lbMat.dark, 0, 0.15, 0, g, 16); Cy(0.1, 0.1, 6.2, lbMat.steel, 0, 3.2, 0, g, 8);
  const sh = mesh(new THREE.CylinderGeometry(0.9, 1.4, 1.5, 16, 1, true), lbM(o.shade || '#fff4c2', { emissive: '#ffd77a', emissiveIntensity: 0.55, side: THREE.DoubleSide })); sh.position.y = 6.6; g.add(sh); return g; };
LB.mk.bookshelf = () => { const g = new THREE.Group(); const w = 6, h = 8, d = 1.6;
  B(0.3, h, d, lbMat.woodD, -w / 2, h / 2, 0, g); B(0.3, h, d, lbMat.woodD, w / 2, h / 2, 0, g); B(w, h, 0.15, lbM('#5d3a22'), 0, h / 2, -d / 2, g);
  for (let i = 0; i <= 4; i++) B(w, 0.25, d, lbMat.woodD, 0, 0.12 + i * (h - 0.25) / 4, 0, g);
  const cols = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#8e24aa', '#fb8c00', '#00acc1']; let k = 0;
  for (let r = 0; r < 4; r++) { let x = -w / 2 + 0.6; while (x < w / 2 - 0.5) { const bw = 0.3 + hash(k + 3) * 0.3, bh = 1.1 + hash(k) * 0.6; B(bw, bh, 1.0, lbM(cols[k % 7]), x + bw / 2, 0.3 + r * (h - 0.25) / 4 + bh / 2, 0.1, g); x += bw + 0.04; k++; } } return g; };
LB.mk.rug = (o = {}) => { const g = new THREE.Group(); const r = o.r || 5;
  Cy(r, r, 0.08, lbM(o.a || '#e57373', { roughness: 1 }), 0, 0.05, 0, g, 40); Cy(r * 0.72, r * 0.72, 0.1, lbM(o.b || '#fff3e0', { roughness: 1 }), 0, 0.06, 0, g, 40); Cy(r * 0.4, r * 0.4, 0.12, lbM(o.a || '#e57373', { roughness: 1 }), 0, 0.07, 0, g, 40); return g; };
LB.mk.plant = (o = {}) => { const g = new THREE.Group(); Cy(0.9, 0.65, 1.3, lbM('#c0623a'), 0, 0.65, 0, g, 14); Cy(0.95, 0.95, 0.12, lbM('#4e342e'), 0, 1.3, 0, g, 14);
  for (let i = 0; i < 9; i++) { const l = mesh(new THREE.ConeGeometry(0.42, 2.2 + hash(i) * 1.2, 5), lbM(i % 2 ? '#2e8b3d' : '#43a047', { flatShading: true })); const a = i * 0.7; l.position.set(Math.cos(a) * 0.4, 2.3 + hash(i + 4) * 0.6, Math.sin(a) * 0.4); l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(l); } return g; };
LB.mk.clock = () => { const g = new THREE.Group(); const f = Cy(1.5, 1.5, 0.3, lbM('#37474f'), 0, 0, 0, g, 24); f.rotation.x = Math.PI / 2; const fc = new THREE.Mesh(new THREE.CircleGeometry(1.35, 24), new THREE.MeshBasicMaterial({ map: LBT.clock })); fc.position.z = 0.16; g.add(fc); return g; };
LB.mk.picture = (o = {}) => { const g = new THREE.Group(); const w = o.w || 3.6, h = o.h || 2.7; R(w + 0.5, h + 0.5, 0.25, lbM('#6d4c41'), 0, 0, 0, g, 0.05);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: LBT.picture(...(o.cols || ['#90caf9', '#66bb6a', '#2e7d32'])) })); p.position.z = 0.14; g.add(p); return g; };
LB.mk.window = (o = {}) => { const g = new THREE.Group(); const w = o.w || 6, h = o.h || 5;
  B(w + 0.8, h + 0.8, 0.3, lbM('#ffffff'), 0, 0, 0, g); B(w, h, 0.34, lbM('#bfe6ff', { emissive: '#aee0ff', emissiveIntensity: 0.9 }), 0, 0, 0.02, g);
  B(0.18, h, 0.4, lbM('#ffffff'), 0, 0, 0.05, g); B(w, 0.18, 0.4, lbM('#ffffff'), 0, 0, 0.05, g); B(w + 1.2, 0.3, 0.8, lbM('#ffffff'), 0, -h / 2 - 0.5, 0.3, g);
  if (o.curtains !== false) for (const s of [-1, 1]) R(1.2, h + 0.8, 0.35, lbM(o.curtain || '#ef9a9a', { roughness: 0.95 }), s * (w / 2 + 0.2), 0, 0.35, g, 0.12); return g; };
LB.mk.door = (o = {}) => { const g = new THREE.Group(); B(4.2, 8.6, 0.4, lbM('#ffffff'), 0, 4.3, 0, g); R(3.6, 8.0, 0.3, lbM(o.color || '#8d5a32'), 0, 4.2, 0.1, g, 0.06); Sp(0.18, lbMat.steel, 1.3, 4.1, 0.35, g, 10); return g; };
LB.mk.cookieJar = () => { const g = new THREE.Group(); Cy(0.8, 0.8, 1.6, lbMat.glass, 0, 0.8, 0, g, 16); Cy(0.85, 0.85, 0.2, lbM('#d32f2f'), 0, 1.7, 0, g, 16);
  for (let i = 0; i < 5; i++) { const c = Cy(0.4, 0.4, 0.12, lbM('#c98a45'), Math.sin(i * 2.3) * 0.2, 0.15 + i * 0.25, Math.cos(i * 2.3) * 0.2, g, 14); c.rotation.set(0.25 * Math.sin(i), i, 0.2 * Math.cos(i)); } return g; };
LB.mk.pizza = (o = {}) => { const g = new THREE.Group(); const box = R(3.4, 0.25, 3.4, lbM('#d7b98a'), 0, 0.13, 0, g, 0.04); Cy(1.45, 1.45, 0.14, lbM('#e8a33c'), 0, 0.3, 0, g, 24); Cy(1.3, 1.3, 0.1, lbM('#ffcc4d'), 0, 0.36, 0, g, 24);
  for (let i = 0; i < 7; i++) Cy(0.24, 0.24, 0.08, lbM('#c62828'), Math.cos(i * 0.9) * 0.75, 0.43, Math.sin(i * 0.9) * 0.75, g, 10);
  if (o.slice !== false) { const wedge = new THREE.Mesh(new THREE.CylinderGeometry(1.46, 1.46, 0.16, 24, 1, false, 0, 0.7), lbM('#1b1b1b')); wedge.visible = false; }
  return g; };
LB.mk.burger = () => { const g = new THREE.Group(); Cy(1.05, 1.15, 0.5, lbM('#e0a458'), 0, 0.25, 0, g, 18); Cy(1.2, 1.2, 0.2, lbM('#6d3b1f'), 0, 0.6, 0, g, 18); Cy(1.25, 1.25, 0.09, lbM('#ffd54f'), 0, 0.74, 0, g, 18); Cy(1.22, 1.22, 0.1, lbM('#4caf50'), 0, 0.84, 0, g, 18);
  const top = mesh(new THREE.SphereGeometry(1.1, 18, 8, 0, 6.3, 0, 1.4), lbM('#e0a458')); top.position.y = 0.9; g.add(top); return g; };
LB.mk.mug = (o = {}) => { const g = new THREE.Group(); Cy(0.45, 0.4, 0.8, lbMug(o.color || '#1e88e5'), 0, 0.4, 0, g, 14); Cy(0.38, 0.38, 0.05, lbM('#5d4037'), 0, 0.76, 0, g, 14); const h = mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 10), lbMug(o.color || '#1e88e5')); h.position.set(0.5, 0.4, 0); g.add(h); return g; };
LB.mk.milk = () => { const g = new THREE.Group(); R(0.9, 1.5, 0.9, lbM('#ffffff'), 0, 0.75, 0, g, 0.05); const t = mesh(new THREE.ConeGeometry(0.64, 0.5, 4), lbM('#42a5f5')); t.position.y = 1.7; t.rotation.y = Math.PI / 4; g.add(t); B(0.92, 0.5, 0.92, lbM('#42a5f5'), 0, 0.9, 0, g); return g; };
LB.mk.remote = () => { const g = new THREE.Group(); R(0.55, 0.15, 1.8, lbM('#2b2b30'), 0, 0.08, 0, g, 0.05); [['#e53935', 0.55], ['#43a047', 0.2], ['#fdd835', -0.15], ['#1e88e5', -0.5]].forEach(([c, z]) => Cy(0.11, 0.11, 0.06, lbM(c), 0, 0.17, z, g, 8)); return g; };
LB.mk.ball = (o = {}) => { const g = new THREE.Group(); Sp(0.7, lbM(o.color || '#e53935', { roughness: 0.4 }), 0, 0.7, 0, g, 16); const s = mesh(new THREE.TorusGeometry(0.7, 0.06, 6, 20), lbM('#fff')); s.position.y = 0.7; g.add(s); return g; };
LB.mk.fruitBowl = () => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(1.2, 18, 8, 0, 6.3, 1.57, 1.57), lbM('#ffffff', { side: THREE.DoubleSide })); b.position.y = 1.0; g.add(b); Cy(0.5, 0.5, 0.12, lbM('#fff'), 0, 0.06, 0, g, 12);
  [['#e53935', -0.4, 0.5], ['#43a047', 0.4, 0.2], ['#fdd835', 0.0, -0.45]].forEach(([c, x, z], i) => Sp(0.42, lbM(c, { roughness: 0.35 }), x, 1.15 + (i === 2 ? 0.25 : 0), z, g, 12)); return g; };
LB.mk.dogBed = () => { const g = new THREE.Group(); Cy(3.2, 3.2, 0.5, lbM('#c9a37a', { roughness: 1 }), 0, 0.25, 0, g, 32); const r = mesh(new THREE.TorusGeometry(3.0, 0.65, 10, 32), lbM('#8d6e63', { roughness: 1 })); r.rotation.x = Math.PI / 2; r.position.y = 0.7; g.add(r); Cy(2.5, 2.5, 0.35, lbM('#ef9a9a', { roughness: 1 }), 0, 0.55, 0, g, 32); return g; };
LB.mk.dogBowl = () => { const g = new THREE.Group(); Cy(0.9, 0.65, 0.5, new THREE.MeshStandardMaterial({ map: LBT.bowl, roughness: 0.4 }), 0, 0.25, 0, g, 18); Cy(0.7, 0.7, 0.05, lbM('#8d6e63'), 0, 0.5, 0, g, 18); return g; };
LB.mk.toaster = () => { const g = new THREE.Group(); R(1.8, 1.1, 1.1, lbMat.steel, 0, 0.55, 0, g, 0.18); for (const x of [-0.4, 0.4]) B(0.5, 0.06, 0.12, lbMat.dark, x, 1.12, 0, g); B(0.12, 0.3, 0.3, lbMat.dark, 1.0, 0.7, 0, g); return g; };
LB.mk.microwave = () => { const g = new THREE.Group(); R(3.0, 1.9, 2.0, lbM('#e6e6ea'), 0, 0.95, 0, g, 0.1); R(1.9, 1.3, 0.1, lbM('#1b1b20', { roughness: 0.1 }), -0.35, 0.95, 1.02, g, 0.05); for (const y of [0.5, 1.0, 1.4]) B(0.5, 0.15, 0.1, lbMat.dark, 1.1, y, 1.02, g); return g; };
LB.mk.trash = () => { const g = new THREE.Group(); Cy(0.9, 0.75, 2.2, lbM('#78909c'), 0, 1.1, 0, g, 14); Cy(0.95, 0.95, 0.15, lbM('#546e7a'), 0, 2.28, 0, g, 14); return g; };
LB.mk.cake = () => { const g = new THREE.Group(); Cy(1.2, 1.2, 0.7, lbM('#f8bbd0'), 0, 0.35, 0, g, 20); Cy(0.8, 0.8, 0.6, lbM('#fff3e0'), 0, 1.0, 0, g, 20); Sp(0.18, lbM('#d32f2f'), 0, 1.45, 0, g, 8); Cy(0.04, 0.04, 0.5, lbM('#fdd835'), 0.0, 1.5, 0.3, g, 5); return g; };
LB.mk.backpack = () => { const g = new THREE.Group(); R(1.6, 2.0, 0.9, lbM('#212121'), 0, 1.0, 0, g, 0.18); R(1.2, 0.8, 0.3, lbM('#37474f'), 0, 0.6, 0.55, g, 0.08); return g; };
LB.mk.shoeRack = () => { const g = new THREE.Group(); B(3.4, 0.2, 1.4, lbMat.woodD, 0, 0.5, 0, g); B(3.4, 0.2, 1.4, lbMat.woodD, 0, 1.2, 0, g); for (const x of [-1.6, 1.6]) B(0.2, 1.3, 1.4, lbMat.woodD, x, 0.65, 0, g); return g; };
LB.names = Object.keys(LB.mk);
LB.placed = [];   // every prop placed with LB.put: { name, g, room } (stories hide or move them, e.g. the living-room cake)
LB.put = (name, parent, x, y, z, ry = 0, s = 1, o) => { const g = LB.mk[name](o); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); (parent || scene).add(g); LB.placed.push({ name, g, room: parent }); return g; };
LB.find = (name, room) => LB.placed.filter(p => p.name === name && (!room || p.room === room)).map(p => p.g);

// ---------------------------------------------------------------- ROOM SHELL (floor + 3 walls; front open for the camera)
function lbShell(ox, { w = 44, d = 32, h = 32, floor, wall, base = '#ffffff' }) {
  const g = lbG(); g.position.set(ox, 0, 0);
  B(w, 0.3, d, floor, 0, -0.15, 0, g); B(w, h, 0.5, wall, 0, h / 2, -d / 2 + 1, g); B(0.5, h, d, wall, -w / 2, h / 2, 0, g); B(0.5, h, d, wall, w / 2, h / 2, 0, g);
  B(w, 0.7, 0.2, lbM(base), 0, 0.35, -d / 2 + 1.3, g); B(0.2, 0.7, d, lbM(base), -w / 2 + 0.3, 0.35, 0, g); B(0.2, 0.7, d, lbM(base), w / 2 - 0.3, 0.35, 0, g);
  return g;
}
// ---------------------------------------------------------------- KITCHEN  (back wall z = -15, counters run along it)
const lbKit = lbShell(LBK.x, { floor: lbM('#ffffff', { map: LBT.checker, roughness: 0.35 }), wall: lbM('#ffffff', { map: LBT.wallK }) });
{ const BZ = -13.3, P = (n, x, y, z, ry, s, o) => LB.put(n, lbKit, x, y, z, ry, s, o);
  P('fridge', -17, 0, BZ + 0.2); P('counter', -12.4, 0, BZ, 0, 1, { w: 5.6 }); P('sink', -6.6, 0, BZ); P('counter', -1.6, 0, BZ, 0, 1, { w: 5.6 }); P('stove', 3.6, 0, BZ + 0.2);
  P('counter', 9.2, 0, BZ, 0, 1, { w: 7 }); P('counter', 15.6, 0, BZ, 0, 1, { w: 5.2 });
  P('window', -6.6, 9.6, BZ - 0.8, 0, 1, { w: 6, h: 4.4 }); P('upper', -12.4, 10.2, BZ - 0.1, 0, 1, { w: 5.6 }); P('upper', 9.2, 10.2, BZ - 0.1, 0, 1, { w: 7 }); P('upper', 15.6, 10.2, BZ - 0.1, 0, 1, { w: 5.2 });
  P('clock', 3.6, 11.2, BZ - 0.6); P('picture', 3.6, 8.4, BZ - 0.6, 0, 0.8);
  P('pot', 3.6 - 1.0, 3.9, BZ - 0.6, 0, 1); P('toaster', 8.4, 4.05, BZ, 0.2); P('microwave', 11.2, 4.05, BZ); P('cookieJar', 15.6, 4.05, BZ, 0, 1.2); P('mug', -1.0, 4.05, BZ, 0, 1, { color: '#ef5350' }); P('fruitBowl', -3.0, 4.05, BZ);
  P('door', 21.4, 0, BZ + 6.5, -Math.PI / 2, 0.9);
  P('table', 0, 0, 3.0, 0, 1, { w: 10, d: 6 }); [[-3.2, 0.2, 0], [3.2, 0.2, 0], [-3.2, 6.3, Math.PI], [3.2, 6.3, Math.PI]].forEach(([x, z, ry], i) => P('chair', x, 0, z, ry, 1, { color: ['#c0392b', '#2e86c1', '#27ae60', '#f39c12'][i] }));
  P('pizza', -1.8, 3.9, 2.9); P('mug', 2.6, 3.9, 2.2, 0, 1, { color: '#43a047' }); P('milk', 3.6, 3.9, 3.8);
  P('dogBed', -14.5, 0, 4.0, 0.2, 1); P('dogBowl', -10.5, 0, 6.2); P('ball', -11.2, 0, 3.0); P('trash', 18.4, 0, 2.0); P('rug', 0, 0, 3.0, 0, 1, { r: 7.2, a: '#90caf9', b: '#fffde7' }); }
// ---------------------------------------------------------------- LIVING ROOM  (sofa on the back wall, TV on the right wall)
const lbLiv = lbShell(LBL.x, { floor: lbM('#ffffff', { map: LBT.planks, roughness: 0.5 }), wall: lbM('#ffffff', { map: LBT.wallL }), base: '#f5f5f5' });
{ const BZ = -13.3, P = (n, x, y, z, ry, s, o) => LB.put(n, lbLiv, x, y, z, ry, s, o);
  P('rug', 0, 0, -1.5, 0, 1, { r: 9, a: '#ef9a9a', b: '#fff3e0' }); P('sofa', 0, 0, BZ + 2.2, 0, 1.15); P('pillow', -3.6, 3.0, BZ + 3.4, 0.3, 1, { color: '#ffd54f' }); P('pillow', 3.6, 3.0, BZ + 3.4, -0.3, 1, { color: '#ef5350' });
  P('window', -11.5, 9.6, BZ - 0.8, 0, 1, { w: 7, h: 6, curtain: '#a5d6a7' }); P('picture', 0, 10.4, BZ - 0.6, 0, 1.2, { cols: ['#ffcc80', '#8d6e63', '#5d4037'] }); P('picture', 5.6, 9.6, BZ - 0.6, 0, 0.8); P('clock', -5.2, 11.4, BZ - 0.6, 0, 0.9);
  P('bookshelf', 12.6, 0, BZ + 0.4, 0, 1.3); P('lamp', -8.6, 0, BZ + 1.8); P('plant', -17.8, 0, BZ + 1.2, 0, 1.3); P('plant', 8.2, 0, BZ + 1.0, 0, 1);
  P('coffeeTable', 0, 0, -3.0); P('remote', -1.8, 1.9, -3.0, 0.4); P('pizza', 1.2, 1.9, -3.1); P('mug', 2.8, 1.9, -3.4, 0, 1, { color: '#fb8c00' }); P('cake', -3.0, 1.9, -2.7, 0, 0.8);
  const stand = P('tvStand', 20.2, 0, -2.5, -Math.PI / 2, 1); P('tv', 20.4, 2.6, -2.5, -Math.PI / 2, 1.5, { cartoon: true });
  P('dogBed', -15.6, 0, 3.0, 0.3, 1); P('dogBowl', -11.2, 0, 5.6); P('ball', -9.8, 0, 2.4); P('backpack', 14.0, 0, 4.0, 0.5); P('door', -21.4, 0, -6, Math.PI / 2, 0.9); }
const lbEnv = (room, dim = 0) => env({ x: room.x, z: room.z, sunC: '#fff0d8', sunI: 2.0 - dim, hemiI: 1.45, exp: 1.1, top: '#7fb4ee', mid: '#bddcf5', bot: '#f7efe0', fog: '#f6ecd8', fogN: 90, fogF: 260, sunOff: [-12, 24, 16] });

// ---------------------------------------------------------------- cast for library shots
const lbMom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(lbMom);
const lbPut = (o, room, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(room.x + x, y, room.z + z); o.rotation.set(0, ry, 0); return o; };
function resetLB() { lbMom.visible = false; }
const lbP = (room, x, y, z) => V(room.x + x, y, room.z + z);
const lbCam = (room, px, py, pz, lx, ly, lz, fov = 42) => rig(lbP(room, px, py, pz), lbP(room, lx, ly, lz), fov);

// ---------------------------------------------------------------- showcase shots (also the template for real stories)
const SHOTSLB = {
  lb_k_wide(t, T) { lbEnv(LBK); lbPut(jon, LBK, -14.4, -7.4, 0); animJon(jon, T, { expr: 'happy' }); lbPut(tank, LBK, -13.8, 3.6, 0.4); animTank(tank, T, { expr: 'smug' }); lbPut(lbMom, LBK, 3.6, -9.8, 0); animRbx(lbMom, T, { expr: 'happy' });
    return { wide: lbCam(LBK, 1.5, 7.5, 31, 0, 3.4, -4, 48), close: lbCam(LBK, -12, 5.6, 4, -14.4, 4.4, -7.4, 38) }; },
  lb_k_fridge(t, T) { lbEnv(LBK); lbPut(jon, LBK, -16.8, -9.6, 0.15); animJon(jon, T, { expr: 'love', talk: 0 }); lbPut(tank, LBK, -12.6, -7.2, -0.6); animTank(tank, T, { expr: 'sus' });
    return { wide: lbCam(LBK, -13, 6.2, 10, -15, 4.6, -9.6, 42), close: lbCam(LBK, -15.4, 5.6, -1.8, -16.8, 5.0, -9.6, 34) }; },
  lb_k_table(t, T) { lbEnv(LBK); lbPut(jon, LBK, 3.2, 0.2, 0, 1.7); animJon(jon, T, { expr: 'tongue', sit: 1 }); lbPut(lbMom, LBK, -3.2, 6.3, Math.PI, 1.7); animRbx(lbMom, T, { expr: 'worried', sit: 1 });
    lbPut(tank, LBK, 7.6, 3.4, -Math.PI / 2); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: lbCam(LBK, 0.5, 8.8, 19, 0, 3.4, 3, 46), close: lbCam(LBK, 5.2, 6.4, 8.4, 3.2, 5.0, 0.2, 34) }; },
  lb_k_mom(t, T) { lbEnv(LBK); lbPut(lbMom, LBK, 3.6, -8.8, 0); animRbx(lbMom, T, { expr: 'evil', talk: 1 }); lbPut(jon, LBK, 0, -3.0, Math.PI); animJon(jon, T, { expr: 'scared', scare: 0.6 });
    return { wide: lbCam(LBK, 1.5, 7, 14, 2.5, 4.2, -9, 44), close: lbCam(LBK, 3.8, 5.4, -2.6, 3.6, 5.0, -8.8, 30) }; },
  lb_l_wide(t, T) { lbEnv(LBL); lbPut(jon, LBL, -3, -9.4, 0, 1.2); animJon(jon, T, { expr: 'dizzy', sit: 1 }); lbPut(tank, LBL, 6.5, 1.2, -0.6); animTank(tank, T, { expr: 'wink' });
    return { wide: lbCam(LBL, 1.5, 8.5, 26, 0, 3.8, -6, 50), close: lbCam(LBL, -2, 6.0, -1.5, -3, 5.0, -9.4, 34) }; },
  lb_l_tv(t, T) { lbEnv(LBL); lbPut(jon, LBL, 4.0, -9.0, Math.PI / 2 - 0.35, 1.2); animJon(jon, T, { expr: 'proud', sit: 1 }); lbPut(lbMom, LBL, 11, -2.0, Math.PI / 2 + 0.2); animRbx(lbMom, T, { expr: 'sus' });
    return { wide: lbCam(LBL, -6, 7.5, 18, 8, 3.8, -4, 46), close: lbCam(LBL, 6.2, 6.2, -1.6, 4.0, 5.0, -9.0, 34) }; },
  lb_l_pizza(t, T) { lbEnv(LBL); lbPut(jon, LBL, -4.2, -6.2, 0.9, 0); animJon(jon, T, { expr: 'love' }); lbPut(tank, LBL, 7.5, 1.5, -0.6); animTank(tank, T, { expr: 'shocked' });
    return { wide: lbCam(LBL, 0, 9.0, 12, 0, 2.0, -3, 46), close: lbCam(LBL, 0.6, 5.2, 1.8, 0.4, 2.0, -3.1, 38) }; },
};

// face gallery: one close-up per expression (John). Names: happy smug scared angry shocked sad laugh meh sleepy wink proud love tongue dizzy sus evil worried
for (const e of ['wink', 'proud', 'love', 'tongue', 'dizzy', 'sus', 'evil', 'worried', 'smug', 'angry']) SHOTSLB['lb_f_' + e] = (t, T) => { lbEnv(LBK); lbPut(jon, LBK, 0, 0, 0); animJon(jon, T, { expr: e }); return { wide: lbCam(LBK, 0.2, 5.2, 9, 0, 4.7, 0, 30), close: lbCam(LBK, 0.2, 5.0, 7.5, 0, 4.7, 0, 26) }; };
