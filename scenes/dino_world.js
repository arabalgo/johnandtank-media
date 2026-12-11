// ===== JON & TANK story 3: science lab + time machine -> DINOSAUR TIMES (jungle, cave village, T-rex) -> back to school (Parts 1-3)
// game camera: wide player-style framing above head height, places full of their own people, close-ups only on beats.
const LX = -140;                 // science lab centre
const DX = 300;                  // dino world centre
const TTX = -320;                // time tunnel
const DW = new THREE.Group(); scene.add(DW);
const Vl = (x, y, z) => V(LX + x, y, z), Vd = (x, y, z) => V(DX + x, y, z);
const atl = (o, x, z, ry = 0, y = 0) => at(o, LX + x, z, ry, y), atd = (o, x, z, ry = 0, y = 0) => at(o, DX + x, z, ry, y);
const P3 = (c, o = {}) => M(c, { roughness: 0.6, ...o });

// ================================================================ SCIENCE LAB
const LAB = new THREE.Group(); LAB.position.set(LX, 0, 0); DW.add(LAB);
const LWX = 14, LZB = -12, LZF = 14, LH = 12;
{ const fl = canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#e8e4da' : '#cfd8dc'; g.fillRect(x * 32, y * 32, 32, 32); } }, [6, 6]);
  B(LWX * 2, 0.2, LZF - LZB, M('#ffffff', { map: fl, roughness: 0.5 }), 0, -0.1, (LZF + LZB) / 2, LAB);
  const wm = M('#ffffff', { map: canvasTex(256, 256, (g) => { g.fillStyle = '#9fd3c7'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e8f5e9'; g.fillRect(0, 200, 256, 56); g.fillStyle = '#4db6ac'; g.fillRect(0, 194, 256, 6); }, [5, 1]), roughness: 0.8 });
  B(LWX * 2, LH, 0.4, wm, 0, LH / 2, LZB, LAB); B(LWX * 2, LH, 0.4, wm, 0, LH / 2, LZF, LAB);
  for (const s of [-1, 1]) B(0.4, LH, LZF - LZB, wm, s * LWX, LH / 2, (LZF + LZB) / 2, LAB);
  B(LWX * 2, 0.3, LZF - LZB, M('#f2f2ee'), 0, LH, (LZF + LZB) / 2, LAB).castShadow = false;
  for (let i = 0; i < 3; i++) { const lp = B(8, 0.2, 1.2, M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1 }), 0, LH - 0.2, -6 + i * 8, LAB); lp.castShadow = false; }
  // windows (left wall) with daylight
  const sky = canvasTex(128, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#6ec6ff'); gr.addColorStop(1, '#e1f5fe'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = '#81c784'; g.fillRect(0, 100, 128, 28); g.fillStyle = '#fff'; g.fillRect(20, 30, 40, 12); g.fillRect(30, 22, 20, 10); });
  for (const z of [-5, 5]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(6, 4.5), new THREE.MeshBasicMaterial({ map: sky })); w.position.set(-LWX + 0.22, 6.5, z); w.rotation.y = Math.PI / 2; LAB.add(w); B(0.3, 0.25, 6.2, P3('#ffffff'), -LWX + 0.3, 4.2, z, LAB); B(0.3, 0.25, 6.2, P3('#ffffff'), -LWX + 0.3, 8.8, z, LAB); B(0.3, 4.6, 0.25, P3('#ffffff'), -LWX + 0.3, 6.5, z, LAB); }
  // door (right wall, front)
  B(0.5, 8, 4.4, P3('#8d6e63'), LWX - 0.2, 4, 9, LAB); B(0.55, 0.5, 0.5, MAT.gold, LWX - 0.4, 4, 7.4, LAB);
  // dinosaur poster (right wall)
  const post = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.6), M('#ffffff', { map: canvasTex(320, 230, (g) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, 320, 230); g.fillStyle = '#558b2f'; g.fillRect(90, 80, 120, 60); g.fillRect(190, 40, 60, 50); g.fillRect(100, 140, 22, 50); g.fillRect(170, 140, 22, 50); g.fillRect(40, 96, 60, 24); g.fillStyle = '#fff'; g.fillRect(232, 52, 10, 10); g.fillStyle = '#3e2723'; g.font = 'bold 30px DejaVu Sans'; g.textAlign = 'center'; g.fillText('DINOSAURS', 160, 32); g.font = 'bold 18px DejaVu Sans'; g.fillText('T-REX: 12 m tall', 160, 218); }) }));
  post.position.set(LWX - 0.22, 6.8, -4); post.rotation.y = -Math.PI / 2; LAB.add(post);
  // teacher's table
  R(7, 0.4, 2.6, P3('#6d4c41'), 4, 2.8, -8.6, LAB, 0.08); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(0.3, 2.6, 0.3, P3('#4e342e'), 4 + sx * 3.2, 1.3, -8.6 + sz * 1.1, LAB);
  const flask = (x, c) => { const f = Sp(0.45, M(c, { transparent: true, opacity: 0.8, emissive: c, emissiveIntensity: 0.4 }), x, 3.45, -8.6, LAB, 14); Cy(0.15, 0.15, 0.6, M('#ffffff', { transparent: true, opacity: 0.6 }), x, 3.9, -8.6, LAB, 10); return f; };
  flask(2.2, '#76ff03'); flask(3.2, '#e040fb'); flask(5.6, '#00e5ff');
}
// whiteboard
const boardC = document.createElement('canvas'); boardC.width = 640; boardC.height = 320; const boardTx = new THREE.CanvasTexture(boardC); boardTx.colorSpace = THREE.SRGBColorSpace;
const board = new THREE.Mesh(new THREE.PlaneGeometry(13, 6.5), new THREE.MeshBasicMaterial({ map: boardTx })); board.position.set(LX + 3, 6.6, LZB + 0.25); scene.add(board);
B(13.6, 7.1, 0.3, P3('#b0bec5'), 3, 6.6, LZB + 0.15, LAB);
let boardMode = '';
function drawBoard(mode) { if (mode === boardMode) return; boardMode = mode; const g = boardC.getContext('2d'); g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, 640, 320);
  g.textAlign = 'center'; g.font = 'bold 50px DejaVu Sans'; g.fillStyle = '#c62828';
  if (mode === 'test') { g.fillText('DINOSAUR TEST', 320, 70); g.fillStyle = '#1565c0'; g.fillText('TOMORROW!', 320, 130); }
  else { g.fillText('TEST RESULTS', 320, 70); g.fillStyle = '#2e7d32'; g.fillText('JON: 100 !!!', 320, 130); }
  g.strokeStyle = '#2e7d32'; g.lineWidth = 6; g.beginPath(); g.moveTo(180, 260); g.lineTo(260, 200); g.lineTo(380, 200); g.lineTo(420, 160); g.lineTo(470, 170); g.lineTo(450, 210); g.lineTo(420, 215); g.lineTo(400, 260); g.moveTo(300, 200); g.lineTo(300, 260); g.moveTo(370, 200); g.lineTo(370, 260); g.stroke(); boardTx.needsUpdate = true; }
drawBoard('test');
// desks: 3 x 3 grid, chairs; Jon front row middle
const DESK = []; { const dm = P3('#bcaaa4'), lm = P3('#5d4037'), cm = P3('#1e88e5');
  for (const z of [-3, 3, 9]) for (const x of [-7, 0, 7]) { const d = new THREE.Group(); d.position.set(x, 0, z); LAB.add(d);
    R(4.4, 0.3, 2.4, dm, 0, 2.7, -0.4, d, 0.06); for (const sx of [-1, 1]) B(0.25, 2.6, 2.0, lm, sx * 2.0, 1.3, -0.4, d);
    R(2.2, 0.25, 2.0, cm, 0, 1.45, 1.6, d, 0.06); R(2.2, 1.2, 0.25, cm, 0, 2.2, 2.7, d, 0.06); for (const sx of [-1, 1]) B(0.2, 1.4, 0.2, lm, sx * 0.9, 0.7, 1.6, d);
    DESK.push([x, z]); } }
const seat = (i) => DESK[i];         // seat: x, z  (sitter at z + 1.6 facing -z)
const JDESK = 1;                      // Jon: front row middle
// students (the lab's own people)
const STU = [ { skin: '#8d5a3b', shirt: '#ff9800', shirtStyle: 'star', pants: '#3949ab', hair: '#2b1a10', hairStyle: 'curly', face: { lashes: true } },
  { shirt: '#26a69a', shirtStyle: 'stripes', pants: '#424242', hair: '#e0b25c', hairStyle: 'cap', hatColor: '#e53935', face: { freckles: true } },
  { skin: '#c68642', shirt: '#7e57c2', shirtStyle: 'hoodie', pants: '#263238', hair: '#111', hairStyle: 'pony', face: { lashes: true } },
  { shirt: '#ef5350', shirtStyle: 'tee', pants: '#1a237e', hair: '#6d4c41', hairStyle: 'spiky', face: { glasses: true } },
  { skin: '#f1c27d', shirt: '#ffee58', shirtStyle: 'cube', pants: '#37474f', hair: '#ff7043', hairStyle: 'long', face: { lashes: true, freckles: true } },
  { skin: '#a1665e', shirt: '#43a047', shirtStyle: 'stripes', pants: '#212121', hair: '#111', hairStyle: 'cap', hatColor: '#1e88e5' },
  { shirt: '#ec407a', shirtStyle: 'hoodie', pants: '#4e342e', hair: '#3e2723', hairStyle: 'bun', face: { lashes: true } },
  { skin: '#8d5a3b', shirt: '#29b6f6', shirtStyle: 'tee', pants: '#33691e', hair: '#1b1b1b', hairStyle: 'spiky' } ].map(o => { const k = makeRbx(o); k.scale.setScalar(0.9); scene.add(k); return k; });
const STU_SEATS = [0, 2, 3, 4, 5, 6, 7, 8];
const teacher = makeRbx({ shirt: '#f5f5f5', shirtStyle: 'suit', pants: '#455a64', hair: '#bdbdbd', hairStyle: 'curly', sleeves: 'long', face: { glasses: true, mustache: true } }); scene.add(teacher);
// time machine (back-left corner)
const TM = new THREE.Group(); TM.position.set(LX - 9.5, 0, -8); TM.rotation.y = 0.45; scene.add(TM);
const tmGlowM = M('#00e5ff', { emissive: '#00e5ff', emissiveIntensity: 1.2 });
{ R(5, 0.8, 5, P3('#546e7a', { metalness: 0.5, roughness: 0.35 }), 0, 0.4, 0, TM, 0.2); R(5, 0.8, 5, P3('#546e7a', { metalness: 0.5, roughness: 0.35 }), 0, 9.2, 0, TM, 0.2);
  for (const [x, z] of [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]]) Cy(0.3, 0.3, 8.4, P3('#90a4ae', { metalness: 0.6, roughness: 0.3 }), x, 4.8, z, TM, 12);
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.18, 10, 40), tmGlowM); r.rotation.x = Math.PI / 2; r.position.y = 2.6 + i * 2.6; TM.add(r); }
  const panel = R(2.6, 3.2, 0.6, P3('#37474f'), 3.4, 3.6, 2.0, TM, 0.1); panel.rotation.y = -0.6; }
const redBtn = Cy(0.45, 0.45, 0.35, M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 0.6 }), 0, 0, 0, scene, 20); redBtn.rotation.x = Math.PI / 2;
const tmSign = textSprite('DINOSAUR TIMES', { w: 3.4, color: '#ffffff', bg: '#c62828', font: 'bold 90px DejaVu Sans, sans-serif' }); tmSign.visible = true;
const tmSign2 = textSprite('DO NOT PRESS!', { w: 3.0, color: '#ffeb3b', bg: '#212121', font: 'bold 90px DejaVu Sans, sans-serif' }); tmSign2.visible = true;
{ TM.updateMatrixWorld(true); const p = TM.localToWorld(V(3.4, 3.6, 2.0)); const n = V(Math.sin(TM.rotation.y - 0.6), 0, Math.cos(TM.rotation.y - 0.6)); redBtn.position.copy(p).addScaledVector(n, 0.45); redBtn.lookAt(redBtn.position.clone().add(n)); redBtn.rotateX(Math.PI / 2);
  tmSign.position.copy(p).addScaledVector(n, 0.6).add(V(0, 2.6, 0)); tmSign2.position.copy(p).addScaledVector(n, 0.6).add(V(0, 1.6, 0)); }
const tmLight = new THREE.PointLight('#00e5ff', 0, 30); tmLight.position.set(LX - 9.5, 5, -6); scene.add(tmLight);
const BTN = () => redBtn.position.clone();
const vortex = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#004d40'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 160; i++) { const a = i * 0.32, r = i * 0.8; g.fillStyle = ['#00e5ff', '#76ff03', '#ffea00', '#ff6d00'][i % 4]; g.beginPath(); g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 6, 0, 7); g.fill(); } }), transparent: true, side: THREE.DoubleSide }));
vortex.visible = false; scene.add(vortex);
// props: sandwich, egg(s), stick, test paper, backpack, bone crown, meat
const sandwich = new THREE.Group(); scene.add(sandwich);
{ const br = P3('#e0b060'); R(1.4, 0.22, 1.2, br, 0, -0.22, 0, sandwich, 0.08); R(1.4, 0.22, 1.2, br, 0, 0.22, 0, sandwich, 0.08); B(1.5, 0.1, 1.3, P3('#f48fb1'), 0, 0.02, 0, sandwich); B(1.55, 0.06, 1.35, P3('#66bb6a'), 0, -0.07, 0, sandwich); }
const eggM = M('#ffffff', { map: canvasTex(128, 128, (g) => { g.fillStyle = '#f3ead2'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#8bc34a'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(hash(i) * 128, hash(i + 5) * 128, 5 + hash(i + 9) * 7, 0, 7); g.fill(); } }), roughness: 0.5 });
const mkEgg = () => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 18), eggM); e.scale.set(1, 1.3, 1); e.castShadow = true; scene.add(e); return e; };
const egg = mkEgg(), egg2 = mkEgg(), egg3 = mkEgg();
const stick = Cy(0.12, 0.16, 3.2, P3('#795548'), 0, 0, 0, scene, 8);
const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.1), M('#ffffff', { map: canvasTex(160, 210, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 160, 210); g.fillStyle = '#90a4ae'; for (let i = 0; i < 9; i++) g.fillRect(16, 60 + i * 15, 128 - (i % 3) * 20, 4); g.fillStyle = '#d50000'; g.font = 'bold 60px DejaVu Sans'; g.textAlign = 'center'; g.fillText('100', 80, 54); g.strokeStyle = '#d50000'; g.lineWidth = 5; g.beginPath(); g.arc(80, 34, 50, 0, 7); g.stroke(); }), side: THREE.DoubleSide })); scene.add(paper);
const bag = new THREE.Group(); scene.add(bag); { R(1.7, 1.8, 0.9, P3('#262626'), 0, 0.9, 0, bag, 0.25); R(1.2, 0.7, 0.3, P3('#3a3a3a'), 0, 0.7, 0.5, bag, 0.12); }
const crown = new THREE.Group(); scene.add(crown); { const bm = P3('#f5f0e1'); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; const b = Cy(0.12, 0.12, 1.1, bm, Math.cos(a) * 0.9, 0.5, Math.sin(a) * 0.9, crown, 8); Sp(0.2, bm, Math.cos(a) * 0.9, 1.1, Math.sin(a) * 0.9, crown, 8); } const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 8, 24), P3('#a1887f')); ring.rotation.x = Math.PI / 2; crown.add(ring); }
// baby T-rex and big T-rex (built the same way)
function makeRex(col = '#5d8a3a', belly = '#c5d86d', baby = false) {
  const g = new THREE.Group(); const u = {}; const m = P3(col), bm = P3(belly), white = P3('#fffde7'), dark = P3('#1b1b1b');
  const hip = new THREE.Group(); hip.position.y = 7; g.add(hip); u.hip = hip;
  R(5, 5, 8, m, 0, 0.6, 0, hip, 0.5); R(4.2, 3.6, 0.5, bm, 0, -0.1, 3.9, hip, 0.2);
  const neck = new THREE.Group(); neck.position.set(0, 2.2, 3.4); hip.add(neck); u.neck = neck; R(3.6, 4, 3.4, m, 0, 1.6, 0.6, neck, 0.4);
  const head = new THREE.Group(); head.position.set(0, 4.2, 1.4); neck.add(head); u.head = head;
  R(4.2, 3.2, 6, m, 0, 0.4, 2.2, head, 0.45); for (const s of [-1, 1]) { const e = Sp(baby ? 0.85 : 0.55, P3('#fff59d', { emissive: baby ? '#000000' : '#ffeb3b', emissiveIntensity: baby ? 0 : 0.5 }), s * 1.85, 1.2, 1.6, head, 14); Sp(baby ? 0.5 : 0.28, dark, s * 2.2, 1.2, 1.8, head, 10); R(1.6, 0.4, 0.6, P3('#3e5d27'), s * 1.5, 2.1, 1.6, head, 0.1).rotation.z = s * (baby ? 0.1 : -0.3); }
  for (const s of [-1, 1]) Sp(0.22, dark, s * 0.8, 0.9, 5.25, head, 8);
  if (!baby) for (let i = 0; i < 7; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.6, 6), white); t.rotation.x = Math.PI; t.position.set(-1.5 + i * 0.5, -1.0, 4.9 - Math.abs(i - 3) * 0.25); head.add(t); }
  const jaw = new THREE.Group(); jaw.position.set(0, -1.0, 0.6); head.add(jaw); u.jaw = jaw; R(3.8, 1.1, 5, m, 0, -0.4, 2.1, jaw, 0.35); R(3.2, 0.3, 4, P3('#c0392b'), 0, 0.15, 2.2, jaw, 0.1);
  if (!baby) for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 6), white); t.position.set(-1.25 + i * 0.5, 0.3, 4.3 - Math.abs(i - 2.5) * 0.25); jaw.add(t); }
  u.arms = []; for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * 2.4, 0.6, 3.0); hip.add(a); R(0.8, 2.0, 0.8, m, 0, -0.9, 0.3, a, 0.3); a.rotation.x = -0.9; u.arms.push(a); }
  u.legs = []; for (const s of [-1, 1]) { const l = new THREE.Group(); l.position.set(s * 2.2, -0.6, -0.6); hip.add(l); R(2.2, 4.4, 2.8, m, 0, -1.8, 0, l, 0.5); const sh = new THREE.Group(); sh.position.set(0, -3.8, -0.6); l.add(sh); R(1.4, 3.2, 1.4, m, 0, -1.2, 0.4, sh, 0.4); R(2.2, 0.8, 3, m, 0, -2.8, 1.0, sh, 0.3); u.legs.push([l, sh]); }
  u.tail = []; let prev = hip; for (let i = 0; i < 6; i++) { const t = new THREE.Group(); t.position.set(0, i === 0 ? 0.6 : 0, i === 0 ? -4 : -2.4); prev.add(t); const s = 4.2 - i * 0.6; R(s, s * 0.9, 2.8, m, 0, 0, -1.2, t, 0.3); u.tail.push(t); prev = t; }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.userData = u; scene.add(g); return g; }
const rex = makeRex(); rex.scale.setScalar(1.6);
const baby = makeRex('#7cb342', '#e6ee9c', true); baby.scale.setScalar(0.16);
function animRex(r, T, { walk = 0, roar = 0, look = 0, lean = 0, sniff = 0 } = {}) { const u = r.userData; const s = Math.sin(T * 5);
  u.legs.forEach(([l, sh], i) => { const k = (i ? 1 : -1) * s * walk; l.rotation.x = k * 0.5; sh.rotation.x = Math.max(0, -k) * 0.6; });
  u.hip.position.y = 7 + Math.abs(Math.cos(T * 5)) * 0.5 * walk; u.hip.rotation.x = lean * 0.4; u.hip.rotation.z = s * 0.04 * walk;
  u.neck.rotation.set(-0.1 - roar * 0.35 + lean * 0.3 + Math.sin(T * 20) * 0.05 * sniff, look, 0); u.jaw.rotation.x = 0.08 + roar * (0.6 + Math.sin(T * 30) * 0.1);
  u.tail.forEach((t, i) => { t.rotation.y = Math.sin(T * 3 - i * 0.6) * 0.12; t.rotation.x = 0.05 - lean * 0.08; }); u.arms.forEach((a, i) => a.rotation.z = Math.sin(T * 8 + i) * 0.15 * (walk + roar)); }

// ================================================================ TIME TUNNEL
const ttun = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 260, 40, 1, true), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#00332c'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 70; i++) { g.strokeStyle = ['#00e5ff', '#76ff03', '#ffea00'][i % 3]; g.lineWidth = 3; g.beginPath(); const x = hash(i) * 256; g.moveTo(x, hash(i + 2) * 256); g.lineTo(x + 30, hash(i + 2) * 256 + 60); g.stroke(); } g.fillStyle = '#ffffff'; g.font = 'bold 26px DejaVu Sans'; for (let i = 0; i < 8; i++) g.fillText(['1999', '1066', '-3000', '0', '1492', '-65000000', '1776', '2026'][i], hash(i + 30) * 200, hash(i + 40) * 256); }, [5, 8]), side: THREE.BackSide }));
ttun.position.set(TTX, 0, 0); scene.add(ttun);

// ================================================================ DINO WORLD (jungle + volcano + cave village)
const jg = canvasTex(256, 256, (g) => { g.fillStyle = '#6a9a3a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1400; i++) { g.fillStyle = ['#5f8f33', '#78aa44', '#55802c', '#8a7a4a'][i % 4]; g.fillRect(hash(i) * 256, hash(i + 7) * 256, 3, 7); } }, [40, 40]);
const dground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M('#ffffff', { map: jg, roughness: 0.95 })); dground.rotation.x = -Math.PI / 2; dground.position.set(DX, 0, 0); dground.receiveShadow = true; DW.add(dground);
const fernM = M('#3f8f2f', { roughness: 0.7, side: THREE.DoubleSide }), fernM2 = M('#2e7d32', { roughness: 0.7, side: THREE.DoubleSide });
function fern(x, z, s = 1, seed = 0) { const g = new THREE.Group(); g.position.set(DX + x, 0, z); g.scale.setScalar(s); DW.add(g);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + seed; const l = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 6), i % 2 ? fernM : fernM2); l.position.set(Math.cos(a) * 1.6, 2.4, Math.sin(a) * 1.6); l.rotation.set(0, -a + Math.PI / 2, 0); l.rotateX(-0.75); l.castShadow = true; g.add(l); } return g; }
function palm(x, z, h = 16, seed = 0) { const g = new THREE.Group(); g.position.set(DX + x, 0, z); DW.add(g); const tm = P3('#8d6e63');
  for (let i = 0; i < 7; i++) { const c = Cy(0.9 - i * 0.06, 1.0 - i * 0.06, h / 7 + 0.1, tm, Math.sin(i * 0.3 + seed) * 0.4, h / 7 * (i + 0.5), 0, g, 10); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + seed; const l = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 9), fernM); l.position.set(Math.cos(a) * 3.6, h + 0.2, Math.sin(a) * 3.6); l.rotation.set(0, -a + Math.PI / 2, 0); l.rotateX(-1.15); l.castShadow = true; g.add(l); } return g; }
const FERNS = []; for (let i = 0; i < 46; i++) { const a = hash(i) * 6.283, r = 14 + hash(i + 3) * 60; const x = Math.cos(a) * r, z = Math.sin(a) * r - 10; if (x > 26 && x < 58 && z > -30 && z < 6) continue; FERNS.push(fern(x, z, 0.8 + hash(i + 8) * 1.2, i)); }
const PALMS = []; for (let i = 0; i < 18; i++) { const a = hash(i + 50) * 6.283, r = 22 + hash(i + 53) * 50; const x = Math.cos(a) * r, z = Math.sin(a) * r - 20; if (x > 22 && x < 62 && z > -34 && z < 8) continue; PALMS.push(palm(x, z, 12 + hash(i + 55) * 10, i)); }
// volcano + smoke
{ const v = mesh(new THREE.ConeGeometry(40, 46, 20, 1, true), P3('#5d4037')); v.position.set(DX - 30, 23, -150); DW.add(v); const lava = Cy(9, 9, 1, M('#ff6d00', { emissive: '#ff3d00', emissiveIntensity: 1.5 }), DX - 30, 45.6, -150, DW, 20); }
const smoke = []; for (let i = 0; i < 8; i++) { const s = Sp(5 + i * 0.8, M('#9e9e9e', { transparent: true, opacity: 0.55, roughness: 1 }), DX - 30, 50, -150, DW, 12); s.castShadow = false; smoke.push(s); }
// footprints (3 toes)
const fpTex = canvasTex(128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = 'rgba(60,40,20,0.75)'; g.beginPath(); g.ellipse(64, 84, 26, 30, 0, 0, 7); g.fill(); for (const [x, a] of [[30, -0.4], [64, 0], [98, 0.4]]) { g.save(); g.translate(x, 40); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 10, 28, 0, 0, 7); g.fill(); g.restore(); } });
for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: fpTex, transparent: true, depthWrite: false })); f.rotation.x = -Math.PI / 2; f.rotation.z = 0.3; f.position.set(DX + 6 - i * 2.8 + (i % 2) * 2.6, 0.05, 2 - i * 6.5); DW.add(f); }
// rocks
for (let i = 0; i < 14; i++) { const r = mesh(new THREE.DodecahedronGeometry(1 + hash(i + 70) * 2.4, 0), P3('#8d8d84')); r.position.set(DX + (hash(i + 71) - 0.5) * 120, 0.6, -10 - hash(i + 72) * 60); DW.add(r); }
// pteranodons
const PTER = []; for (let i = 0; i < 4; i++) { const p = new THREE.Group(); scene.add(p); const pm = P3('#8d6e63'); R(0.8, 0.6, 3, pm, 0, 0, 0, p, 0.2); R(0.5, 0.5, 2.0, pm, 0, 0.2, 2.0, p, 0.2); const w1 = new THREE.Group(), w2 = new THREE.Group(); p.add(w1); p.add(w2); B(5, 0.15, 1.6, pm, 2.6, 0, 0, w1); B(5, 0.15, 1.6, pm, -2.6, 0, 0, w2); p.userData = { w1, w2 }; PTER.push(p); }
function pters(T, scare = 0) { PTER.forEach((p, i) => { const a = T * (0.25 + scare * 0.4) + i * 1.6; p.position.set(DX + Math.cos(a) * (30 + i * 8), 26 + i * 3 + Math.sin(T + i) * 2, -30 + Math.sin(a) * 20); p.rotation.y = -a; p.userData.w1.rotation.z = Math.sin(T * 6 + i) * 0.5; p.userData.w2.rotation.z = -Math.sin(T * 6 + i) * 0.5; p.visible = true; }); }
// small grazing dinos (stegosaurus-like)
const STEG = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); scene.add(g); const sm = P3(['#8e7cc3', '#ffb74d', '#4db6ac'][i]); R(5, 3, 7, sm, 0, 3.2, 0, g, 0.6); R(1.6, 1.4, 2.4, sm, 0, 2.6, 4.4, g, 0.3); for (let k = 0; k < 4; k++) { const pl = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.8, 4), P3('#d84315')); pl.position.set(0, 5.4, -2.4 + k * 1.6); g.add(pl); } for (const [x, z] of [[-1.8, 2.4], [1.8, 2.4], [-1.8, -2.4], [1.8, -2.4]]) B(1.2, 2.2, 1.2, sm, x, 1.1, z, g); R(1.2, 1.2, 5, sm, 0, 3, -5.4, g, 0.4); g.scale.setScalar(0.9); STEG.push(g); }
function stegs(T) { [[-34, -22, 0.6], [-46, -8, 2.4], [18, -44, -0.8]].forEach(([x, z, ry], i) => { const g = STEG[i]; g.visible = true; g.position.set(DX + x, 0, z); g.rotation.set(0, ry, 0); g.children[1].rotation.x = 0.2 + Math.sin(T * 2 + i) * 0.15; }); }
// cave village: cliff, cave mouth, huts, fire, bones, meat, throne, nest
const CVX = 40, CVZ = -12;
const rockM = M('#ffffff', { map: canvasTex(128, 128, (g) => { g.fillStyle = '#8a7f72'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 300; i++) { g.fillStyle = ['#7a7064', '#9a8f82', '#6e655a'][i % 3]; g.fillRect(hash(i) * 128, hash(i + 1) * 128, 8, 5); } }, [4, 2]), roughness: 0.95 });
{ for (let i = 0; i < 6; i++) { const r = mesh(new THREE.BoxGeometry(14, 20 + hash(i) * 10, 10), rockM); r.position.set(DX + CVX - 32 + i * 13, 11, CVZ - 18 - hash(i + 4) * 3); r.rotation.y = (hash(i + 6) - 0.5) * 0.3; DW.add(r); }
  const cm = new THREE.Mesh(new THREE.CircleGeometry(5, 24, 0, Math.PI), M('#1a1410', { roughness: 1 })); cm.position.set(DX + CVX, 0.02, CVZ - 12.9); DW.add(cm); }
const HUTS = []; for (const [x, z] of [[-10, -2], [11, -4], [-6, 8], [13, 7]]) { const h = new THREE.Group(); h.position.set(DX + CVX + x, 0, CVZ + z); DW.add(h); const c = mesh(new THREE.ConeGeometry(3.6, 7, 8, 1, true), M('#ffffff', { map: canvasTex(64, 64, (g) => { g.fillStyle = '#a1887f'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#6d4c41'; for (let i = 0; i < 6; i++) g.fillRect(i * 11, 0, 3, 64); }, [3, 1]), side: THREE.DoubleSide })); c.position.y = 3.5; h.add(c); for (let i = 0; i < 3; i++) { const p = Cy(0.12, 0.12, 2.4, P3('#4e342e'), Math.cos(i * 2) * 0.4, 7.4, Math.sin(i * 2) * 0.4, h, 6); p.rotation.z = (i - 1) * 0.4; } HUTS.push(h); }
const fireG = new THREE.Group(); fireG.position.set(DX + CVX, 0, CVZ + 1); DW.add(fireG); for (let i = 0; i < 8; i++) { const r = mesh(new THREE.DodecahedronGeometry(0.6, 0), P3('#757575')); r.position.set(Math.cos(i / 8 * 6.283) * 2, 0.3, Math.sin(i / 8 * 6.283) * 2); fireG.add(r); }
const flames = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.7 - i * 0.08, 2.6 - i * 0.3, 8), new THREE.MeshBasicMaterial({ color: ['#ff6d00', '#ffab00', '#ff3d00', '#ffd600', '#ff9100'][i] })); f.position.set((hash(i) - 0.5) * 1.2, 1.2, (hash(i + 2) - 0.5) * 1.2); fireG.add(f); flames.push(f); }
const fireLight = new THREE.PointLight('#ff8a3d', 4, 16); fireLight.position.set(DX + CVX, 3, CVZ + 1); scene.add(fireLight);
const boneM = P3('#f5f0e1'); for (let i = 0; i < 8; i++) { const b = new THREE.Group(); b.position.set(DX + CVX - 14 + hash(i + 80) * 28, 0.25, CVZ - 6 + hash(i + 81) * 16); b.rotation.y = hash(i + 82) * 6; DW.add(b); Cy(0.15, 0.15, 2, boneM, 0, 0, 0, b, 6).rotation.z = Math.PI / 2; for (const s of [-1, 1]) Sp(0.28, boneM, s * 1.05, 0, 0, b, 8); }
const throne = new THREE.Group(); throne.position.set(DX + CVX, 0, CVZ - 7); DW.add(throne); R(5, 2.2, 3.6, rockM, 0, 1.1, 0, throne, 0.3); R(5, 5, 1.2, rockM, 0, 3, -1.8, throne, 0.3);
const meat = new THREE.Group(); meat.position.set(DX + CVX + 4.6, 0, CVZ - 5); scene.add(meat);
for (let i = 0; i < 14; i++) { const d = new THREE.Group(); const lvl = i < 7 ? 0 : i < 11 ? 1 : i < 13 ? 2 : 3; const k = i - [0, 7, 11, 13][lvl]; d.position.set((k - [3, 1.5, 0.5, 0][lvl]) * 1.1, 0.6 + lvl * 1.0, (hash(i) - 0.5) * 1.2); d.rotation.set(0, hash(i + 3) * 3, 0.3); meat.add(d); Sp(0.6, P3('#8d4b2b'), 0, 0, 0, d, 12).scale.set(1.3, 0.9, 0.9); Cy(0.12, 0.12, 1.0, boneM, 0.9, 0, 0, d, 6).rotation.z = Math.PI / 2; }
const nest = new THREE.Group(); nest.position.set(DX + CVX - 20, 0, CVZ + 10); DW.add(nest); for (let i = 0; i < 16; i++) { const s = Cy(0.12, 0.12, 3.2, P3('#6d4c41'), Math.cos(i / 16 * 6.283) * 2.0, 0.4 + (i % 3) * 0.2, Math.sin(i / 16 * 6.283) * 2.0, nest, 6); s.rotation.set(Math.PI / 2, 0, i / 16 * 6.283 + 0.6); }
// cavemen (the village's own people)
const CAVE = []; const cavO = (i) => ({ skin: ['#c68642', '#8d5a3b', '#f1c27d', '#a1665e', '#e0ac69', '#8d5a3b', '#c68642'][i], shirt: ['#8d6e63', '#a1887f', '#795548', '#bcaaa4', '#8d6e63', '#6d4c41', '#a1887f'][i], shirtStyle: i % 2 ? 'stripes' : 'tee', pants: '#5d4037', pantsStyle: 'plain', shoes: '#4e342e', hair: '#1b1b1b', hairStyle: ['curly', 'long', 'spiky', 'curly', 'long', 'spiky', 'curly'][i], face: { mustache: i === 0 || i === 3, lashes: i === 1 || i === 4 } });
for (let i = 0; i < 7; i++) { const c = makeRbx(cavO(i)); scene.add(c); const club = new THREE.Group(); Cy(0.18, 0.32, 2.4, P3('#6d4c41'), 0, -1.0, 0, club, 8); Sp(0.5, P3('#6d4c41'), 0, -2.3, 0, club, 8); club.rotation.x = Math.PI; c.userData.armR.add(club); club.position.set(0, -1.6, 0.4); club.rotation.set(-1.4, 0, 0); c.userData.club = club; CAVE.push(c); }
const chief = CAVE[0]; { const hb = Cy(0.15, 0.15, 2.2, boneM, 0, 0, 0, chief, 6); hb.rotation.z = Math.PI / 2; hb.position.set(0, 6.4, 0.2); chief.scale.setScalar(1.1); }
const RING = [[-9, 2], [-7.5, 6.5], [-4.2, 9.5], [5, 9.5], [8.2, 6.5], [10, 2]];
function ringCave(T, o = {}, cx = 0, cz = -2) { for (let i = 1; i < 7; i++) { const [x, z] = RING[i - 1]; cave(i, CVX + x, CVZ + z, Math.atan2(cx - x, cz - z), T, typeof o === 'function' ? o(i) : o); } }
function cave(i, x, z, ry, T, o = {}) { const c = CAVE[i]; c.visible = true; atd(c, x, z, ry, o.y || 0); animRbx(c, T + i * 0.7, { expr: 'angry', ...o }); if (o.bow) { c.userData.body.rotation.x = 0.9 * o.bow; } if (o.club !== undefined) c.userData.club.visible = o.club; return c; }
// stickers
const stk = {}; for (const w of ['ZZZ', 'BOING!', 'MAMA?', 'ROAR!', '???', 'x2', 'BOOM!']) stk[w] = textSprite(w, { w: 4.4, color: w === 'ROAR!' || w === 'BOOM!' ? '#ff5252' : '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#3e2723' });
function sticker(w, p, t, t0 = 0, s = 3.6) { const sp = stk[w]; if (t < t0) return; sp.visible = true; const k = pop(t, t0); sp.scale.set(s * k, s * k / 2, 1); sp.position.copy(p); }
const dbulb = new THREE.Group(); scene.add(dbulb); Sp(0.6, M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 1.5 }), 0, 0.4, 0, dbulb, 16); Cy(0.3, 0.3, 0.45, M('#9e9e9e', { metalness: 0.6 }), 0, -0.3, 0, dbulb, 12);
const skyHole = new THREE.Mesh(new THREE.CircleGeometry(7, 48), vortex.material); skyHole.visible = false; scene.add(skyHole);

const DINODYN = [...STU, teacher, vortex, sandwich, egg, egg2, egg3, stick, paper, bag, crown, rex, baby, meat, ...PTER, ...STEG, ...CAVE, ...Object.values(stk), dbulb, skyHole];
function resetN() { DINODYN.forEach(o => o.visible = false); tank.scale.setScalar(0.86); jon.scale.setScalar(1); jon.userData.body.position.y = 0; tmLight.intensity = 0; tmGlowM.emissiveIntensity = 1.2;
  rex.scale.setScalar(1.6); rex.rotation.set(0, 0, 0); baby.scale.setScalar(0.16); HUTS.forEach(h => h.rotation.set(0, 0, 0)); drawBoard('test'); STU.forEach(s => { s.userData.body.rotation.set(0, 0, 0); s.rotation.set(0, 0, 0); });
  CAVE.forEach(c => { c.userData.body.rotation.set(0, 0, 0); c.userData.club.visible = true; }); }
const lab = (o = {}) => env({ x: LX, z: 0, sunI: 1.2, hemiI: 1.25, exp: 1.08, fog: '#dfe9ea', fogN: 80, fogF: 220, ...o });
const jungle = (o = {}) => env({ x: DX, z: 0, sunC: '#fff1d0', sunI: 3.1, hemiI: 1.2, exp: 1.06, top: '#4f9be8', mid: '#a9d6f5', bot: '#ffe0a8', fog: '#cfe3cf', fogN: 70, fogF: 260, sunOff: [-30, 42, 24], ...o });
// students sit at their desks; mode: 'study' | 'look' (turn to machine) | 'cheer' | 'run'
function students(T, mode = 'study', t = 0) { STU.forEach((s, i) => { const [x, z] = seat(STU_SEATS[i]); s.visible = true;
  if (mode === 'run') { const k = clamp01((t - i * 0.08) / 1.6); const sx = x + (12.5 - x) * k, sz = z + 1.6 + (9 - z - 1.6) * k; atl(s, sx, sz, Math.atan2(12.5 - x, 9 - z - 1.6)); animRbx(s, T + i, { expr: 'scared', run: 1, scare: 1 }); s.visible = k < 0.98; return; }
  atl(s, x, z + 1.6, Math.PI + (mode === 'look' ? 0.8 : 0)); animRbx(s, T + i * 0.6, { sit: 1, expr: mode === 'cheer' ? 'laugh' : mode === 'look' ? 'shocked' : 'meh', cheer: mode === 'cheer' ? 1 : 0, talk: mode === 'cheer' ? 1 : 0 });
  if (mode === 'study') s.userData.neck.rotation.x = 0.18; }); }
function jonSeat(T, o = {}) { const [x, z] = seat(JDESK); atl(jon, x, z + 1.6, Math.PI + (o.turn || 0)); animJon(jon, T, { sit: 1, expr: 'happy', ...o }); }
function tankBy(T, o = {}, dx = 3.0, dz = 1.0, ry = Math.PI * 0.85) { const [x, z] = seat(JDESK); atl(tank, x + dx, z + dz, ry); animTank(tank, T, { expr: 'meh', ...o }); }
function holdIn(av, obj, dx = 0, dy = -1.3, dz = 0.4) { obj.visible = true; av.updateMatrixWorld(true); obj.position.copy(av.userData.armR.userData.elbow.localToWorld(V(dx, dy, dz))); }
// game camera helper: high, looking down at subject point p; dist d, side angle a
const gcam = (p, d = 15, h = 9, a = 0, fov = 52, ly = 3.2) => rig(V(p.x + Math.sin(a) * d, h, p.z + Math.cos(a) * d), V(p.x, ly, p.z), fov);

const SHOTSD = {
  // ======================= PART 1 =======================
  d1_hook(t, T) { jungle(); pters(T, 1); atd(jon, -1.6, 6, 0.1); animJon(jon, T, { expr: 'scared' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.05; atd(tank, 2.2, 5.4, -0.1); animTank(tank, T, { expr: 'scared', stand: 1 });
    rex.visible = true; atd(rex, 0, -22, 0); animRex(rex, T, { roar: 0.9, lean: 0.4 }); sticker('ROAR!', Vd(0, 25, -8), t, 0.3, 5);
    const w = rig(Vd(0, 6, 25), Vd(0, 13, -6), 60); return { wide: w, close: rig(Vd(0.2, 6.4, 17), Vd(0.2, 7.6, 4), 46), shake: w }; },
  d1_begin(t, T, d) { lab(); students(T); jonSeat(T, { expr: 'sleepy' }); tankBy(T); teacher.visible = true; atl(teacher, 4, -10, 0); animRbx(teacher, T, { expr: 'happy', talk: 1, point: 1 }); const k = ease(t / d);
    return { wide: rig(Vl(0, 10.5 - k, 12.8 - k), Vl(0, 2.6, -2), 56), close: rig(Vl(0, 10, 12), Vl(0, 2.6, -2), 56) }; },
  d1_class(t, T) { lab(); students(T); jonSeat(T, { expr: 'sleepy' }); jon.userData.body.rotation.x = 0.25; tankBy(T, { expr: 'meh' }); teacher.visible = true; atl(teacher, 4, -10, 0); animRbx(teacher, T, { expr: 'happy', talk: 1 });
    const jp = jon.position; sticker('ZZZ', V(jp.x + 0.6, 6.8 + Math.sin(T * 2) * 0.2, jp.z), t, 0.4, 3.0);
    return { wide: rig(Vl(1.5, 6.4, -10.8), Vl(0.5, 3.6, 4), 54), close: rig(Vl(0.4, 4.0, -8.4), V(jp.x, 3.7, jp.z), 40) }; },
  d1_relax(t, T) { lab(); students(T); jonSeat(T, { expr: 'smug', talk: 1, turn: -0.9 }); tankBy(T, { expr: 'meh' }); const jp = jon.position;
    return { wide: gcam(V(jp.x + 1.6, 0, jp.z), 9.5, 8.0, Math.PI - 0.5, 54, 3.2), close: gcam(V(jp.x + 1.6, 0, jp.z), 9.5, 8.0, Math.PI - 0.5, 54, 3.2) }; },
  d1_sandwich(t, T) { lab(); students(T); jonSeat(T, { expr: t > 2.2 ? 'laugh' : 'happy', turn: -0.9 }); jon.userData.armR.rotation.set(-1.6, 0, -0.2); holdIn(jon, sandwich, 0, -1.4, 0.4);
    tankBy(T, { expr: t > 2.2 ? 'sad' : 'happy', stand: 1 }); const tp = tank.position;
    const w = gcam(V(jon.position.x + 1.6, 0, jon.position.z), 9.5, 8.0, Math.PI - 0.5, 54, 3.4); return { wide: w, close: w }; },
  d1_machine(t, T, d) { lab(); students(T, t > 0.4 ? 'look' : 'study'); jonSeat(T, { expr: 'shocked', turn: 0.8 }); tankBy(T, { expr: 'shocked' }); tmLight.intensity = 14 + Math.sin(T * 6) * 4; const k = ease(t / d);
    return { wide: rig(Vl(4 - k * 2, 11, 10), Vl(-8, 4.4, -7), 54), close: rig(Vl(4, 11, 10), Vl(-8, 4.4, -7), 54) }; },
  d1_rule(t, T) { lab(); students(T, 'look'); jonSeat(T, { expr: 'sleepy' }); tankBy(T); tmLight.intensity = 14; teacher.visible = true; atl(teacher, -4.6, -6.4, 0.6); animRbx(teacher, T, { expr: 'angry', talk: 1, point: 1 });
    return { wide: rig(Vl(2, 10, 8.6), Vl(-4.6, 4.2, -5), 52), close: rig(Vl(2, 10, 8.6), Vl(-4.6, 4.2, -5), 52) }; },
  d1_except(t, T) { lab(); students(T, 'look'); STU.forEach(s => s.userData.neck.rotation.x = Math.abs(Math.sin(T * 4)) * 0.3); jonSeat(T, { expr: 'sleepy' }); jon.userData.body.rotation.x = 0.25; tankBy(T); teacher.visible = true; atl(teacher, -4.6, -6.4, 0.6); animRbx(teacher, T, { expr: 'angry' });
    const jp = jon.position; sticker('ZZZ', V(jp.x + 0.6, 6.8 + Math.sin(T * 2) * 0.2, jp.z), t, 0.2, 3.0);
    return { wide: rig(Vl(1.5, 6.4, -10.8), Vl(0.5, 3.6, 4), 54), close: rig(Vl(0.4, 4.0, -8.4), V(jp.x, 3.7, jp.z), 40) }; },
  d1_walk(t, T, d) { lab(); students(T, 'study'); tmLight.intensity = 14; const k = ease(t / d); atl(jon, 0 - k * 4.4, -1.4 - k * 3.4, Math.PI + 0.9); animJon(jon, T, { expr: 'smug', walk: 1 }); atl(tank, 2.6 - k * 4.2, 0.2 - k * 3.0, Math.PI + 0.9); animTank(tank, T, { expr: 'meh', walk: 1 });
    return { wide: rig(Vl(5, 11, 9), Vl(-5, 3, -5), 54), close: rig(Vl(5, 11, 9), Vl(-5, 3, -5), 54) }; },
  d1_button(t, T) { lab(); students(T, 'study'); tmLight.intensity = 14; const b = BTN(); at(jon, b.x + 2.4, b.z + 2.0, Math.PI + 0.85); animJon(jon, T, { expr: 'smug', talk: 1, point: 1 }); at(tank, b.x + 5.0, b.z + 2.8, Math.PI + 0.9); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(b.x + 8, 9, b.z + 9), V(b.x, 3.8, b.z), 50), close: rig(V(b.x + 8, 9, b.z + 9), V(b.x, 3.8, b.z), 50) }; },
  d1_sign(t, T) { lab(); students(T, 'study'); tmLight.intensity = 14; const b = BTN(); at(jon, b.x + 2.4, b.z + 2.0, Math.PI + 0.85); animJon(jon, T, { expr: 'smug', point: 1 }); at(tank, b.x + 5.0, b.z + 2.8, Math.PI + 0.9); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V(b.x + 8, 9, b.z + 9), V(b.x, 3.8, b.z), 50), close: rig(V(b.x - 1.6, 5.4, b.z + 6.0), V(b.x + 0.2, 4.8, b.z), 46) }; },
  d1_press(t, T) { lab(); students(T, 'look'); const b = BTN(); const n = Math.floor(t / 0.35); at(jon, b.x + 2.0, b.z + 1.7, Math.PI + 0.85); animJon(jon, T, { expr: 'laugh', point: 1 }); at(tank, b.x + 5.0, b.z + 2.8, Math.PI + 0.9); animTank(tank, T, { expr: 'shocked', stand: 1 });
    tmLight.intensity = 20 + (n >= 2 ? 30 : 0); redBtn.scale.setScalar(t % 0.35 < 0.12 && n < 2 ? 0.6 : 1); if (t > 0.7) sticker('x2', V(b.x, b.y + 1.6, b.z + 0.6), t, 0.7, 2.6);
    return { wide: rig(V(b.x + 8, 8, b.z + 9), V(b.x, 4.2, b.z), 50), close: rig(V(b.x - 3, 6.4, b.z + 7.5), V(b.x + 1, 4.4, b.z + 1), 48) }; },
  d1_shake(t, T) { lab({ exp: 0.9 + Math.abs(Math.sin(T * 17)) * 0.5 }); students(T, 'look'); tmLight.intensity = 50; tmLight.color.setHSL((T * 2) % 1, 1, 0.5); tmGlowM.emissiveIntensity = 1 + Math.abs(Math.sin(T * 20)) * 2; TM.position.x = LX - 9.5 + Math.sin(T * 60) * 0.12;
    const b = BTN(); at(jon, b.x + 2.4, b.z + 2.0, Math.PI + 0.85); animJon(jon, T, { expr: 'scared' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.06; at(tank, b.x + 5.0, b.z + 2.8, Math.PI + 0.9); animTank(tank, T, { expr: 'scared', stand: 1 });
    const w = rig(Vl(2, 10, 8.6), Vl(-6, 4, -5), 54); return { wide: w, close: w, shake: w }; },
  d1_run(t, T) { lab({ exp: 1.0 + Math.abs(Math.sin(T * 17)) * 0.3 }); students(T, 'run', t); tmLight.intensity = 40; tmLight.color.setHSL((T * 2) % 1, 1, 0.5); tmGlowM.emissiveIntensity = 2;
    const b = BTN(); at(jon, b.x + 2.4, b.z + 2.0, Math.PI + 0.85); animJon(jon, T, { expr: 'scared' }); at(tank, b.x + 5.0, b.z + 2.8, -0.3); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vl(-6, 12, 0), Vl(6, 2.4, 6), 58), close: rig(Vl(-6, 12, 0), Vl(6, 2.4, 6), 58) }; },
  d1_sucked(t, T, d) { lab({ exp: 1.1 }); tmLight.intensity = 60; tmLight.color.set('#76ff03'); const k = ease(t / d); const c = V(LX - 9.5, 4.6, -8);
    vortex.visible = true; vortex.position.set(c.x + 1.6, 4.6, c.z + 1.4); vortex.lookAt(Vl(4, 4.6, 6)); vortex.rotateZ(-T * 3); vortex.scale.setScalar(0.4 + k);
    const b = BTN(); const jp = V(b.x + 2.4, 0, b.z + 2.0).lerp(c, k), tp = V(b.x + 5.0, 0, b.z + 2.8).lerp(c, k);
    at(jon, jp.x, jp.z, Math.PI + 0.85, k * 4); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.z = T * 5 * k; jon.scale.setScalar(1 - k * 0.8); at(tank, tp.x, tp.z, Math.PI + 0.9, k * 4); animTank(tank, T, { expr: 'scared', scare: 1 }); tank.rotation.z = -T * 5 * k; tank.scale.setScalar(0.86 * (1 - k * 0.8)); burst(c.x + 1.6, 4.6, c.z + 1.4, t, 6, 60, 1.2);
    return { wide: rig(Vl(4, 9, 8), V(c.x + 1.6, 4.6, c.z + 1.4), 52), close: rig(Vl(-2, 6, 0), V(c.x + 1.6, 4.6, c.z + 1.4), 50) }; },
  d1_land(t, T, d) { if (t < 0.6) { env({ x: TTX, z: 0, hemiI: 1.6, sunI: 1.0, fog: '#00332c', fogN: 30, fogF: 200 }); const y = -t * 30;
      at(jon, TTX - 1.6, 0, 0.4, y); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.z = Math.sin(T * 3) * 0.6; at(tank, TTX + 2.2, 1, -0.4, y - 1.2); animTank(tank, T, { expr: 'scared', scare: 1 }); tank.rotation.z = Math.sin(T * 2.4 + 1) * 0.5;
      const r = rig(V(TTX, y + 16, 9), V(TTX, y + 2, 0), 52); return { wide: r, close: r }; }
    jungle(); pters(T); stegs(T); const k = clamp01((t - 0.6) / 0.35); const fall = (1 - k) * 16; atd(jon, -1.6, 6, 0.2, fall); animJon(jon, T, { expr: k < 1 ? 'scared' : 'shocked' }); atd(tank, 2.2, 4.6, -0.3, fall * 1.1); animTank(tank, T, { expr: k < 1 ? 'scared' : 'shocked' });
    if (k >= 1) sticker('BOING!', Vd(0, 9.6, 5), t, 0.95, 3.8); const kk = ease((t - 0.95) / Math.max(0.1, d - 0.95));
    return { wide: rig(Vd(2, 9 + kk * 9, 18 + kk * 10), Vd(0, 3.6 + kk * 3, -2 - kk * 8), 56), close: rig(Vd(2, 9, 18), Vd(0, 3.6, -2), 56) }; },
  d1_gift(t, T) { jungle(); pters(T); stegs(T); atd(jon, -1.6, 6, 0.1); animJon(jon, T, { expr: 'laugh', cheer: 1, talk: 1 }); atd(tank, 2.2, 4.6, -0.3); animTank(tank, T, { expr: 'meh' });
    return { wide: gcam(Vd(0.3, 0, 5.4), 15, 8.6, 0, 50, 3.6), close: rig(Vd(-1.2, 6.4, 14.5), Vd(-1.6, 5.6, 6), 38) }; },
  d1_boom(t, T) { jungle(); pters(T, 1); stegs(T); const bt = (t % 0.9) < 0.12; atd(jon, -1.6, 6, 0.1); animJon(jon, T, { expr: 'scared' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.05; atd(tank, 2.2, 4.6, -0.3); animTank(tank, T, { expr: 'scared' });
    FERNS.forEach((f, i) => f.rotation.z = bt ? Math.sin(i) * 0.08 : 0); PALMS.forEach((p, i) => p.rotation.z = Math.sin(T * 30 + i) * 0.02); for (let i = 0; i < 3; i++) if (t > 0.3 + i * 0.9) sticker('BOOM!', Vd(-8 + i * 8, 16 + i * 2, -26), t, 0.3 + i * 0.9, 4.2);
    const w = rig(Vd(0, 8, 21), Vd(0, 7, -12), 56); return { wide: w, close: rig(Vd(2.6, 4.6, 19.5), Vd(2.2, 3.8, 4.6), 34), shake: w }; },
  d1_comment(t, T) { jungle(); pters(T); atd(tank, 1.4, 5, 0); animTank(tank, T, { expr: 'happy', talk: 1 }); atd(jon, -2.6, 2.6, 0.3); animJon(jon, T, { expr: 'scared' }); rex.visible = true; atd(rex, 6, -30, -0.3); animRex(rex, T, { look: Math.sin(T) * 0.3 });
    return { wide: gcam(Vd(0, 0, 4), 16, 8.4, 0, 54, 6.0), close: gcam(Vd(0, 0, 4), 16, 8.4, 0, 54, 6.0) }; },
  d1_next(t, T, d) { jungle(); atd(jon, -1.6, 6, Math.PI); animJon(jon, T, { expr: 'scared' }); atd(tank, 2.2, 4.6, Math.PI); animTank(tank, T, { expr: 'scared', stand: 1 }); rex.visible = true; atd(rex, 0, -18, 0); animRex(rex, T, { roar: 1, lean: 0.3 });
    const r = rig(Vd(0, 4, 18), Vd(0, 14, -10), 58); return { wide: r, close: r }; },
  // ======================= PART 2 =======================
  d2_hook(t, T) { jungle(); pters(T, 1); const z = 10 - t * 5; atd(jon, -1.6, z, 0.1); animJon(jon, T, { expr: 'scared', run: 1 }); atd(tank, 2.2, z - 1.6, 0); animTank(tank, T, { expr: 'scared', run: 1 });
    rex.visible = true; atd(rex, 0, z - 26, 0); animRex(rex, T, { walk: 1, roar: 0.7, lean: 0.4 });
    const w = rig(Vd(0, 8, z + 24), Vd(0, 12, z - 14), 60); return { wide: w, close: rig(Vd(-1.0, 5.8, z + 9.5), Vd(-1.6, 5.2, z), 42), shake: w }; },
  d2_tall(t, T) { jungle(); rex.visible = true; atd(rex, 0, -16, 0); animRex(rex, T, { roar: t > 0.8 ? 1 : 0.2, lean: 0.2 }); atd(jon, -1.6, 4, Math.PI); animJon(jon, T, { expr: 'scared' }); atd(tank, 2.2, 3, Math.PI); animTank(tank, T, { expr: 'scared', stand: 1 });
    const w = rig(Vd(0, 2, 16), Vd(0, 18, -12), 62); return { wide: w, close: w }; },
  d2_run(t, T) { jungle(); rex.visible = true; atd(rex, 0, -16, 0); animRex(rex, T, { roar: 0.6 }); atd(jon, -1.6, 4, 0); animJon(jon, T, { expr: 'scared', talk: 1, point: 1 }); atd(tank, 2.2, 3, 0.2); animTank(tank, T, { expr: 'shocked' });
    return { wide: gcam(Vd(0, 0, 4), 15, 7.6, 0.3, 54, 5.0), close: gcam(Vd(0, 0, 4), 15, 7.6, 0.3, 54, 5.0) }; },
  d2_wrong(t, T, d) { jungle(); pters(T, 1); rex.visible = true; atd(rex, 0, -18, 0); animRex(rex, T, { walk: 0.4, roar: 0.4 }); const ph = Math.floor(t / (d / 4)) % 2;
    atd(tank, 2.2 + t * 4, 3 + t * 2, 1.1); animTank(tank, T, { expr: 'scared', run: 1 }); atd(jon, -1.6 + (ph ? -1 : 1) * ((t % (d / 4)) * 3), 4 - (ph ? 0 : 2), ph ? Math.PI / 2 + 0.4 : Math.PI - 0.6); animJon(jon, T, { expr: 'scared', run: 1 }); sticker('???', V(jon.position.x, 8, jon.position.z), t, 0.5, 2.8);
    return { wide: rig(Vd(2, 22, 22), Vd(1, 2, -2), 52), close: rig(V(jon.position.x + 1, 6, jon.position.z + 9), V(jon.position.x, 5, jon.position.z), 42) }; },
  d2_cavemen(t, T) { jungle(); const c = Vd(CVX - 16, 0, CVZ + 14); at(jon, c.x - 1.4, c.z, 0.3); animJon(jon, T, { expr: 'shocked' }); at(tank, c.x + 2.6, c.z - 1, 0); animTank(tank, T, { expr: 'shocked' });
    for (let i = 0; i < 7; i++) { const a = -0.6 + i * 0.5, r = 7; const k = clamp01((t - i * 0.08) / 0.4); cave(i, CVX - 16 + Math.sin(a) * r, CVZ + 14 - Math.cos(a) * r, -a + Math.PI, T, { y: Math.sin(k * Math.PI) * 2.4, cheer: k < 1 ? 1 : 0 }); }
    return { wide: rig(V(c.x + 2, 11, c.z + 15), V(c.x, 3, c.z - 3), 56), close: rig(V(c.x + 2, 11, c.z + 15), V(c.x, 3, c.z - 3), 56) }; },
  d2_bow(t, T) { jungle(); const c = Vd(CVX - 16, 0, CVZ + 14); at(jon, c.x - 1.4, c.z, 0.3); animJon(jon, T, { expr: t > 2.6 ? 'meh' : 'happy' }); at(tank, c.x + 2.6, c.z - 1, 0); animTank(tank, T, { expr: t > 2.6 ? 'smug' : 'shocked' });
    const look = t < 1.2 ? 0 : 1; for (let i = 0; i < 7; i++) { const a = -0.6 + i * 0.5, r = 7; const cv = cave(i, CVX - 16 + Math.sin(a) * r, CVZ + 14 - Math.cos(a) * r, -a + Math.PI + (look ? 0.25 : -0.2), T, { expr: t > 2.0 ? 'laugh' : 'shocked', cheer: t > 2.0 ? 1 : 0, jump: t > 2.0 ? 1 : 0 }); }
    return { wide: rig(V(c.x + 2, 11, c.z + 15), V(c.x, 3, c.z - 3), 56), close: rig(V(c.x + 4.0, 5.4, c.z + 14), V(c.x + 2.6, 4.0, c.z - 1), 36) }; },
  d2_doggod(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); throne.visible = true; at(tank, c.x, c.z - 3.6, 0); animTank(tank, T, { expr: 'smug', flex: 1 }); at(jon, c.x - 5, c.z + 2, 0.6); animJon(jon, T, { expr: 'meh' });
    cave(0, CVX + 3, CVZ + 3, -2.6, T, { expr: 'laugh', talk: 1, cheer: 1 }); ringCave(T, { expr: 'laugh', cheer: 1, jump: 1 });
    return { wide: rig(V(c.x + 1, 14, c.z + 21), V(c.x, 3.6, c.z - 2), 54), close: rig(V(c.x + 1, 12, c.z + 20), V(c.x, 4, c.z - 2), 54) }; },
  d2_taste(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); at(tank, c.x, c.z - 3.6, 0); animTank(tank, T, { expr: 'smug' }); at(jon, c.x - 5, c.z + 2, 0.6); animJon(jon, T, { expr: 'meh' });
    ringCave(T, { expr: 'happy', bow: 1 });
    return { wide: rig(V(c.x + 1, 14, c.z + 21), V(c.x, 3.6, c.z - 2), 54), close: rig(V(c.x + 0.6, 5.0, c.z + 7.5), V(c.x, 4.2, c.z - 3.6), 40) }; },
  d2_feast(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); at(tank, c.x, c.z - 7, 0, 2.2); animTank(tank, T, { expr: 'laugh', laugh: 1 }); crown.visible = true; tank.updateMatrixWorld(true); crown.position.copy(tank.userData.head ? tank.userData.head.localToWorld(V(0, 1.2, 0)) : V(c.x, 6.8, c.z - 6)); meat.visible = true;
    at(jon, c.x - 5, c.z + 2, 0.6); animJon(jon, T, { expr: 'meh' }); ringCave(T, (i) => ({ expr: 'happy', cheer: i % 2 }), 0, -6);
    return { wide: rig(V(c.x + 2, 14, c.z + 19), V(c.x, 4, c.z - 5), 54), close: rig(V(c.x + 2, 12, c.z + 18), V(c.x, 4, c.z - 5), 54) }; },
  d2_stick(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); at(jon, c.x - 5, c.z + 2, 0.3); animJon(jon, T, { expr: 'sad' }); jon.userData.armR.rotation.set(-1.0, 0, -0.2); holdIn(jon, stick, 0, -1.3, 0.3); stick.rotation.set(0.4, 0, 0);
    return { wide: rig(V(c.x - 4.2, 5.6, c.z + 9.5), V(c.x - 5, 4.6, c.z + 2), 42), close: rig(V(c.x - 4.2, 5.6, c.z + 9.5), V(c.x - 5, 4.6, c.z + 2), 42) }; },
  d2_point(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); crown.visible = false; at(tank, c.x, c.z - 3.6, 0); animTank(tank, T, { expr: 'smug' }); at(jon, c.x - 4, c.z + 2, 0.6); animJon(jon, T, { expr: 'shocked' }); holdIn(jon, stick, 0, -1.3, 0.3);
    cave(0, CVX + 0.5, CVZ + 4, -2.3, T, { expr: 'shocked', point: 1 }); ringCave(T, { expr: 'shocked' }, -4, 2);
    return { wide: rig(V(c.x + 3, 14, c.z + 20), V(c.x - 2, 3.6, c.z + 1), 54), close: rig(V(c.x + 3, 11, c.z + 18), V(c.x - 2, 4, c.z + 1), 54) }; },
  d2_egg(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); at(tank, c.x + 1, c.z - 3.6, -0.3); animTank(tank, T, { expr: 'meh' }); at(jon, c.x - 4, c.z + 2, 0.9); animJon(jon, T, { expr: 'scared' });
    cave(0, CVX - 0.6, CVZ + 3.4, -2.3, T, { expr: 'angry', talk: 1, point: 1 }); ringCave(T, { expr: 'angry' }, -4, 2);
    return { wide: rig(V(c.x + 3, 14, c.z + 20), V(c.x - 2.6, 3.6, c.z + 2), 52), close: rig(V(c.x + 6, 12, c.z + 16), V(c.x - 2.6, 4, c.z + 2), 52) }; },
  d2_reveal(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); at(jon, c.x - 4, c.z + 2, 0.5); animJon(jon, T, { expr: t > 1.4 ? 'happy' : 'scared' }); jon.userData.armL.rotation.set(-1.4, 0, 0.3); jon.userData.armR.rotation.set(-1.4, 0, -0.3);
    if (t > 0.6) { egg.visible = true; jon.updateMatrixWorld(true); egg.position.copy(jon.userData.armR.userData.elbow.localToWorld(V(-0.9, -1.4, 0.9))); egg.position.y -= 0.6; egg.position.x += 1.0; }
    at(tank, c.x + 1, c.z - 3.6, -0.3); animTank(tank, T, { expr: t > 2.2 ? 'shocked' : 'meh' }); cave(0, CVX - 0.6, CVZ + 3.4, -2.3, T, { expr: 'shocked' }); ringCave(T, { expr: 'shocked' }, -4, 2);
    return { wide: rig(V(c.x + 3, 14, c.z + 20), V(c.x - 2.6, 3.6, c.z + 2), 52), close: rig(V(c.x - 2.6, 5.8, c.z + 10.5), V(c.x - 4, 5.0, c.z + 2), 42) }; },
  d2_mom(t, T) { jungle({ hemiI: 1.0, sunI: 2.4 }); const c = Vd(CVX, 0, CVZ); rex.visible = true; atd(rex, CVX + 26, CVZ - 8, -1.3); animRex(rex, T, { roar: 1, lean: 0.2 }); sticker('ROAR!', Vd(CVX + 20, 28, CVZ - 6), t, 0.2, 6);
    at(jon, c.x - 4, c.z + 2, Math.PI); animJon(jon, T, { expr: 'scared' }); egg.visible = true; egg.position.set(c.x - 4, 3.6, c.z + 3.2); at(tank, c.x + 1, c.z - 1.6, Math.PI); animTank(tank, T, { expr: 'scared', stand: 1 });
    for (let i = 0; i < 7; i++) { const a = i * 0.9; cave(i, CVX - 4 + Math.cos(a) * 5.4, CVZ + 2 + Math.sin(a) * 5.4, Math.PI, T, { expr: 'scared', scare: 1 }); }
    const w = rig(V(c.x - 8, 7, c.z + 18), V(c.x + 16, 14, c.z - 6), 60); return { wide: w, close: w, shake: w }; },
  d2_comment(t, T) { jungle(); const c = Vd(CVX, 0, CVZ); at(tank, c.x, c.z + 2, 0); animTank(tank, T, { expr: 'happy', talk: 1 }); at(jon, c.x - 4, c.z, 0.3); animJon(jon, T, { expr: 'scared' }); egg.visible = true; jon.updateMatrixWorld(true); egg.position.copy(jon.position).add(V(0.4, 3.4, 1.2));
    for (let i = 1; i < 7; i++) cave(i, CVX - 9 + i * 3, CVZ - 6, 0, T, { expr: 'scared' }); rex.visible = true; atd(rex, CVX + 34, CVZ - 26, -0.9); animRex(rex, T, { walk: 0.5 });
    return { wide: gcam(V(c.x - 1, 0, c.z + 1), 16, 8.6, 0, 54, 5.0), close: gcam(V(c.x - 1, 0, c.z + 1), 16, 8.6, 0, 54, 5.0) }; },
  d2_next(t, T, d) { jungle(); const c = Vd(CVX, 0, CVZ); rex.visible = true; const k = ease(t / d); atd(rex, CVX + 30 - k * 6, CVZ - 6, -1.4); animRex(rex, T, { walk: 1, roar: 0.8 }); at(jon, c.x - 4, c.z + 4, Math.PI); animJon(jon, T, { expr: 'scared' }); at(tank, c.x + 1, c.z + 3, Math.PI); animTank(tank, T, { expr: 'scared', stand: 1 });
    const r = rig(V(c.x - 6, 5, c.z + 17), V(c.x + 16, 13, c.z - 4), 60); return { wide: r, close: r }; },
  // ======================= PART 3 =======================
  d3_hook(t, T) { jungle({ hemiI: 1.0, sunI: 2.6 }); const c = Vd(CVX, 0, CVZ); rex.visible = true; atd(rex, CVX + 2, CVZ - 9, 0); animRex(rex, T, { roar: 0.9, lean: 0.4 }); at(jon, c.x - 2, c.z + 6, 0.2); animJon(jon, T, { expr: 'sad', talk: 0 }); jon.userData.body.position.x = Math.sin(T * 40) * 0.04;
    egg.visible = true; egg.position.copy(jon.position).add(V(0.3, 3.2, 1.2)); at(tank, c.x + 2.4, c.z + 5, 0); animTank(tank, T, { expr: 'meh' }); for (let i = 1; i < 7; i++) cave(i, CVX - 10 + i * 3.2, CVZ - 2 + (i % 2) * 3, 0.2, T, { expr: 'scared', scare: 1 });
    const w = rig(V(c.x, 8, c.z + 24), V(c.x, 12, c.z - 8), 58); return { wide: w, close: rig(V(c.x - 1.2, 6, c.z + 14.5), V(c.x - 2, 5.2, c.z + 6), 40), shake: w }; },
  d3_stomp(t, T, d) { jungle(); const c = Vd(CVX, 0, CVZ); const k = ease(t / d); rex.visible = true; atd(rex, CVX - 6 + k * 6, CVZ - 9, 0.3); animRex(rex, T, { walk: 1, roar: 0.5 }); HUTS[0].rotation.z = k * 1.3; HUTS[2].rotation.x = -k * 0.4; burst(DX + CVX - 10, 1, CVZ - 2, t - 0.6, 6, 40, 1.0);
    for (let i = 1; i < 7; i++) cave(i, CVX - 10 + i * 3.2, CVZ + 4 + t * 4, 0, T, { expr: 'scared', run: 1, scare: 1 }); at(jon, c.x - 2, c.z + 10, Math.PI); animJon(jon, T, { expr: 'scared' }); at(tank, c.x + 2.4, c.z + 9, Math.PI); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V(c.x + 10, 16, c.z + 26), V(c.x - 2, 6, c.z - 6), 56), close: rig(V(c.x + 10, 16, c.z + 26), V(c.x - 2, 6, c.z - 6), 56) }; },
  d3_ran(t, T, d) { jungle(); const k = t / d; for (let i = 1; i < 7; i++) cave(i, -10 + i * 1.6, 8 - k * 0 + (i % 3), -Math.PI / 2, T, { expr: 'scared', run: 1, scare: 1, x: 0 }); CAVE.forEach((cv, i) => { if (i) cv.position.x = DX + 10 - k * 16 - i * 1.8; });
    crown.visible = true; atd(tank, 14 - k * 30, 10, -Math.PI / 2); animTank(tank, T, { expr: 'scared', run: 1 }); tank.updateMatrixWorld(true); crown.position.copy(tank.position).add(V(-1.4, 4.4, 0)); atd(jon, 18 - k * 14, 12, -Math.PI / 2); animJon(jon, T, { expr: 'scared', run: 1 });
    const w = rig(Vd(0, 12, 34), Vd(0, 3, 9), 58); return { wide: w, close: w }; },
  d3_idea(t, T) { jungle(); atd(tank, -6, 8, 0.2); animTank(tank, T, { expr: t > 0.4 ? 'happy' : 'scared' }); if (t > 0.4) { dbulb.visible = true; dbulb.position.set(DX - 6, 7.4 + Math.sin(T * 6) * 0.1, 8.6); dbulb.scale.setScalar(pop(t, 0.4)); } atd(jon, -10, 9, 0.3); animJon(jon, T, { expr: 'sad' });
    return { wide: gcam(Vd(-7.6, 0, 8.6), 14, 8, 0, 50, 4.4), close: rig(Vd(-5.6, 5.6, 17.0), Vd(-6, 5.2, 8), 40) }; },
  d3_throw(t, T, d) { jungle(); atd(tank, -6, 8, -0.8); animTank(tank, T, { expr: 'smug', stand: 1 }); tank.userData.armR.rotation.set(-Math.PI + Math.min(1, t / 0.6) * 2.4, 0, -0.2); atd(jon, -10, 9, 0.3); animJon(jon, T, { expr: 'shocked' });
    const k = clamp01((t - 0.5) / (d - 0.5)); sandwich.visible = true; if (k <= 0) holdIn(tank, sandwich, 0, -1.6, 0.4); else { sandwich.position.set(DX - 6 + k * 50, 6 + Math.sin(k * Math.PI) * 18, 8 - k * 30); sandwich.rotation.set(T * 8, T * 5, 0); }
    return { wide: rig(Vd(-16, 10, 22), Vd(8, 8, -6), 58), close: rig(Vd(-16, 10, 22), Vd(8, 8, -6), 58) }; },
  d3_chase(t, T, d) { jungle(); const k = ease(t / d); rex.visible = true; atd(rex, 18 + k * 18, -14 - k * 10, 2.2); animRex(rex, T, { walk: 1, sniff: 1, lean: 0.4 }); sandwich.visible = true; sandwich.position.set(DX + 44, 0.6, -22);
    atd(tank, -6, 8, 0.9); animTank(tank, T, { expr: t > 2.2 ? 'sad' : 'happy' }); atd(jon, -10, 9, 0.9); animJon(jon, T, { expr: 'happy', cheer: 1 });
    const w = rig(Vd(-14, 12, 22), Vd(16, 6, -12), 56); return { wide: w, close: w }; },
  d3_nest(t, T, d) { jungle(); const n = nest.position; const k = ease(t / d); at(jon, n.x + 2.4, n.z + 2.0, -2.3); animJon(jon, T, { expr: 'happy', crouch: k }); egg.visible = true; egg.position.set(n.x + 1.4 - k * 1.4, 3.2 - k * 2.2, n.z + 1.2 - k * 1.2); egg2.visible = true; egg2.position.set(n.x + 0.8, 1.0, n.z - 0.6);
    at(tank, n.x - 3.4, n.z + 3, 1.6); animTank(tank, T, { expr: 'meh' });
    return { wide: gcam(V(n.x + 1.6, 0, n.z + 1), 13, 8.4, 0.5, 50, 2.4), close: gcam(V(n.x + 1.6, 0, n.z + 1), 13, 8.4, 0.5, 50, 2.4) }; },
  d3_sorry(t, T) { jungle(); const n = nest.position; at(jon, n.x + 2.4, n.z + 2.0, 0.6); animJon(jon, T, { expr: 'happy', wave: 1, talk: 1 }); egg.visible = true; egg.position.set(n.x, 1.0, n.z); egg2.visible = true; egg2.position.set(n.x + 0.8, 1.0, n.z - 0.6);
    at(tank, n.x + 5, n.z + 2, 0.2); animTank(tank, T, { expr: 'meh' });
    return { wide: gcam(V(n.x + 3.4, 0, n.z + 2), 14, 8, 0.2, 48, 4.4), close: gcam(V(n.x + 3.4, 0, n.z + 2), 14, 8, 0.2, 48, 4.4) }; },
  d3_hole(t, T) { jungle({ hemiI: 1.3 }); const c = Vd(CVX - 10, 0, CVZ + 10); skyHole.visible = true; skyHole.position.set(c.x, 22, c.z - 4); skyHole.rotation.set(0, 0, -T * 2); skyHole.scale.setScalar(pop(t, 0.2, 0.8));
    at(jon, c.x - 1.6, c.z + 2, Math.PI); animJon(jon, T, { expr: 'shocked' }); jon.userData.neck.rotation.x = -0.5; at(tank, c.x + 2, c.z + 1.4, Math.PI); animTank(tank, T, { expr: 'shocked', stand: 1 });
    for (let i = 1; i < 7; i++) cave(i, CVX - 22 + i * 3.4, CVZ + 4, Math.PI, T, { expr: 'shocked', club: false });
    return { wide: rig(V(c.x, 6, c.z + 20), V(c.x, 13, c.z - 4), 60), close: rig(V(c.x, 6, c.z + 20), V(c.x, 13, c.z - 4), 60) }; },
  d3_jump(t, T, d) { jungle(); const c = Vd(CVX - 10, 0, CVZ + 10); skyHole.visible = true; skyHole.position.set(c.x, 22, c.z - 4); skyHole.rotation.set(0, 0, -T * 2); const k = ease(t / d);
    at(jon, c.x - 1.6, c.z + 2 - k * 6, Math.PI, k * 20); animJon(jon, T, { expr: 'scared', scare: 1, talk: 1 }); at(tank, c.x + 2, c.z + 1.4 - k * 5, Math.PI, k * 19); animTank(tank, T, { expr: 'happy', stand: 1 });
    for (let i = 1; i < 7; i++) cave(i, CVX - 22 + i * 3.4, CVZ + 4, Math.PI, T, { expr: 'happy', wave: 1, club: false });
    return { wide: rig(V(c.x, 6, c.z + 20), V(c.x, 8 + k * 10, c.z - 2), 60), close: rig(V(c.x, 6, c.z + 20), V(c.x, 14, c.z - 4), 60) }; },
  d3_back(t, T) { lab(); tmLight.intensity = 10; const k = clamp01(t / 0.45); atl(jon, -3, 0, 0.3, (1 - k) * 10); animJon(jon, T, { expr: 'shocked' }); atl(tank, 1, -0.6, -0.2, (1 - k) * 10); animTank(tank, T, { expr: 'shocked' }); if (k >= 1) sticker('BOING!', Vl(-1, 8, 0), t, 0.45, 3.6);
    burst(LX - 9.5, 9, -7, t, 3, 30, 1.0); return { wide: gcam(Vl(-1, 0, -0.4), 15, 9, 0.2, 54, 3.6), close: gcam(Vl(-1, 0, -0.4), 15, 9, 0.2, 54, 3.6) }; },
  d3_test(t, T) { lab(); drawBoard('result'); students(T, 'cheer'); jonSeat(T, { expr: 'laugh' }); jon.userData.armR.rotation.set(-2.8, 0, -0.2); holdIn(jon, paper, 0, -1.6, 0.2); paper.rotation.set(0, 0, 0); paper.lookAt(Vl(0, 6, -10)); tankBy(T, { expr: 'shocked' });
    teacher.visible = true; atl(teacher, 4, -9.5, -0.3); animRbx(teacher, T, { expr: 'shocked' }); const pp = paper.position;
    return { wide: rig(Vl(1.5, 10.5, -10.6), Vl(0.5, 3.2, 3), 54), close: rig(V(pp.x - 0.4, pp.y, pp.z - 3.4), pp, 44) }; },
  d3_how(t, T) { lab(); drawBoard('result'); students(T, 'look'); jonSeat(T, { expr: 'smug' }); tankBy(T); teacher.visible = true; atl(teacher, 1.8, -6.2, -0.4); animRbx(teacher, T, { expr: 'happy', talk: 1 });
    return { wide: rig(Vl(4.5, 8.4, 5), Vl(1.4, 4.4, -5), 50), close: rig(Vl(4.5, 8.4, 5), Vl(1.4, 4.4, -5), 50) }; },
  d3_there(t, T) { lab(); drawBoard('result'); students(T, 'look'); jonSeat(T, { expr: 'smug', talk: 1 }); tankBy(T); const jp = jon.position;
    return { wide: rig(V(jp.x - 0.6, 5.2, jp.z - 7.2), V(jp.x, 4.6, jp.z), 40), close: rig(V(jp.x - 0.6, 5.2, jp.z - 7.2), V(jp.x, 4.6, jp.z), 40) }; },
  d3_moved(t, T) { lab(); drawBoard('result'); students(T, 'study'); jonSeat(T, { expr: 'shocked' }); tankBy(T, { expr: 'shocked' }); const [x, z] = seat(JDESK); bag.visible = true; bag.position.set(LX + x + 1.2, 2.85, z - 0.4); bag.rotation.set(0, 0, Math.sin(T * 30) * 0.12 * (t > 0.3 ? 1 : 0));
    return { wide: rig(Vl(x + 2.4, 6.4, z - 6.6), Vl(x + 1, 3.4, z), 46), close: rig(Vl(x + 2.4, 6.4, z - 6.6), Vl(x + 1, 3.4, z), 46) }; },
  d3_twice(t, T) { lab(); drawBoard('result'); students(T, 'look'); jonSeat(T, { expr: 'scared' }); tankBy(T, { expr: 'shocked', stand: 1 }); const [x, z] = seat(JDESK); bag.visible = true; bag.position.set(LX + x + 1.2, 2.85, z - 0.4);
    baby.visible = true; at(baby, LX + x + 1.2, z - 0.4, Math.PI, 2.85 + Math.min(1, t * 2) * 0.6); animRex(baby, T, { look: Math.sin(T * 2) * 0.4 }); sticker('x2', Vl(x + 1.2, 5.4, z - 0.4), t, 0.2, 2.4);
    return { wide: rig(Vl(x + 2.6, 6.4, z - 7), Vl(x + 1, 3.6, z), 46), close: rig(Vl(x + 1.4, 5.8, z - 5.6), Vl(x + 1.2, 5.2, z - 0.4), 44) }; },
  d3_mama(t, T) { lab(); drawBoard('result'); students(T, 'cheer'); jonSeat(T, { expr: 'laugh' }); tankBy(T, { expr: t > 0.8 ? 'shocked' : 'happy', stand: 1 }); const [x, z] = seat(JDESK); bag.visible = true; bag.position.set(LX + x + 1.2, 2.85, z - 0.4);
    baby.visible = true; at(baby, LX + x + 1.6, z - 0.4, Math.PI * 0.6, 3.45); animRex(baby, T, { roar: Math.sin(T * 8) > 0 ? 0.6 : 0 }); sticker('MAMA?', Vl(x + 1.6, 6.0, z - 0.4), t, 0.5, 3.2);
    const tp = tank.position; return { wide: rig(Vl(x + 3, 7.6, z - 9), Vl(x + 2, 4.4, z), 48), close: rig(V(tp.x + 0.4, 6.6, Math.max(LZB + 0.8, tp.z - 9)), V(tp.x, 6.0, tp.z), 40) }; },
  d3_comment(t, T) { lab(); drawBoard('result'); students(T, 'cheer'); const [x, z] = seat(JDESK); atl(tank, x + 3, z - 4, 0); animTank(tank, T, { expr: 'happy', talk: 1 }); baby.visible = true; tank.updateMatrixWorld(true); at(baby, tank.position.x, tank.position.z + 0.4, 0, 5.3); animRex(baby, T, {});
    jonSeat(T, { expr: 'laugh' });
    return { wide: rig(Vl(x + 3, 8.4, 7), Vl(x + 3, 4.6, z - 4), 50), close: rig(Vl(x + 3, 8.4, 7), Vl(x + 3, 4.6, z - 4), 50) }; },
  d3_end(t, T) { lab(); drawBoard('result'); students(T, 'cheer'); const [x, z] = seat(JDESK); atl(tank, x + 3, z - 4, 0); animTank(tank, T, { expr: 'smug', flex: 1 }); baby.visible = true; at(baby, tank.position.x, tank.position.z + 0.4, 0, 6.6); animRex(baby, T, { roar: 0.3 });
    jonSeat(T, { expr: 'laugh', cheer: 1 }); teacher.visible = true; atl(teacher, 6, -8, -0.6); animRbx(teacher, T, { expr: 'shocked' });
    return { wide: rig(Vl(x + 2, 9.4, 8), Vl(x + 2, 4.6, z - 4), 54), close: rig(Vl(x + 2, 9.4, 8), Vl(x + 2, 4.6, z - 4), 54) }; },
};

// keep jungle plants out of the lens: hide ferns/palms near the camera or on the line to the subject
for (const k of Object.keys(SHOTSD)) { const f = SHOTSD[k]; SHOTSD[k] = (t, T, d) => { const r = f(t, T, d); const cams = Object.values(r);
  const segD = (q, a, b) => { const ax = b.x - a.x, az = b.z - a.z; const L = ax * ax + az * az || 1; const u = Math.max(0, Math.min(0.8, ((q.x - a.x) * ax + (q.z - a.z) * az) / L)); return Math.hypot(a.x + ax * u - q.x, a.z + az * u - q.z); };
  for (const g of [...FERNS, ...PALMS]) g.visible = !cams.some(c => segD(g.position, c.p, c.l) < 4.5 * Math.max(1, g.scale.x)); return r; }; }
