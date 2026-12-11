// ===== JON & TANK story 2: Jon's bedroom + cursed game console -> BLOCK QUEST game world -> home (Parts 1-3)
const HX = -140;                 // bedroom centre
const GX = 300;                  // game world centre
const PTX = -320;                // pixel tunnel
const GW = new THREE.Group(); scene.add(GW);
const Vh = (x, y, z) => V(HX + x, y, z), Vg = (x, y, z) => V(GX + x, y, z);
const ath = (o, x, z, ry = 0, y = 0) => at(o, HX + x, z, ry, y), atg = (o, x, z, ry = 0, y = 0) => at(o, GX + x, z, ry, y);
const P2 = (c, o = {}) => M(c, { roughness: 0.55, ...o });
const pxTex = (cols, n = 8, rep = [1, 1], seed = 1) => canvasTex(128, 128, (g) => { const s = 128 / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = cols[Math.floor(hash(x * 13 + y * 7 + seed) * cols.length)]; g.fillRect(x * s, y * s, s, s); } }, rep);
const pixelate = (t) => { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.anisotropy = 1; return t; };

// ================================================================ BEDROOM
const ROOM = new THREE.Group(); ROOM.position.set(HX, 0, 0); GW.add(ROOM);
const RWX = 12, RZB = -10, RZF = 12, RH = 12;
{ const fl = canvasTex(256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a8754a' : '#9a6a41'; g.fillRect(0, i * 32, 256, 32); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, i * 32, 256, 2); g.fillRect((i * 97) % 256, i * 32, 2, 32); } }, [4, 4]);
  B(RWX * 2, 0.2, RZF - RZB, M('#ffffff', { map: fl, roughness: 0.6 }), 0, -0.1, (RZF + RZB) / 2, ROOM);
  const wp = canvasTex(256, 256, (g) => { g.fillStyle = '#5b78b8'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256); g.fillStyle = '#e9e2cf'; g.fillRect(0, 214, 256, 42); g.fillStyle = '#3d4f7a'; g.fillRect(0, 208, 256, 6); }, [5, 1]);
  const wm = M('#ffffff', { map: wp, roughness: 0.8 });
  B(RWX * 2, RH, 0.4, wm, 0, RH / 2, RZB, ROOM); B(RWX * 2, RH, 0.4, wm, 0, RH / 2, RZF, ROOM);
  for (const s of [-1, 1]) B(0.4, RH, RZF - RZB, wm, s * RWX, RH / 2, (RZF + RZB) / 2, ROOM);
  B(RWX * 2, 0.3, RZF - RZB, M('#e8e4dc'), 0, RH, (RZF + RZB) / 2, ROOM).castShadow = false;
  // rug
  const rug = new THREE.Mesh(new THREE.CircleGeometry(5, 40), M('#ffffff', { map: canvasTex(256, 256, (g) => { for (let r = 8; r > 0; r--) { g.fillStyle = r % 2 ? '#e05a47' : '#f2c14e'; g.beginPath(); g.arc(128, 128, r * 16, 0, 7); g.fill(); } }), roughness: 0.95 }));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.02, -3); rug.receiveShadow = true; ROOM.add(rug);
  // window (left wall) with night sky + moon
  const nightTex = canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0b1240'); gr.addColorStop(1, '#2b3a7a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect(hash(i) * 256, hash(i + 3) * 200, 2, 2); g.fillStyle = '#fff8d0'; g.beginPath(); g.arc(180, 70, 30, 0, 7); g.fill(); g.fillStyle = '#18235a'; g.beginPath(); g.arc(194, 62, 26, 0, 7); g.fill(); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(5, 4.4), new THREE.MeshBasicMaterial({ map: nightTex })); win.position.set(-RWX + 0.22, 6.6, 1); win.rotation.y = Math.PI / 2; ROOM.add(win);
  const tm = P2('#f4f4f2'); for (const [w, h, z, y] of [[0.3, 5, -1.6, 6.6], [0.3, 5, 3.6, 6.6], [0.3, 0.3, 1, 9.05], [0.3, 0.3, 1, 4.15]]) B(0.3, h === 0.3 ? 0.3 : h, h === 0.3 ? 5.6 : 0.3, tm, -RWX + 0.3, y, z, ROOM);
  B(0.3, 4.4, 0.18, tm, -RWX + 0.3, 6.6, 1, ROOM); B(0.3, 0.18, 5, tm, -RWX + 0.3, 6.6, 1, ROOM);
  // posters
  const post = (draw, x, y, z, ry, w = 3, h = 4) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M('#ffffff', { map: canvasTex(192, 256, draw), roughness: 0.7 })); p.position.set(x, y, z); p.rotation.y = ry; ROOM.add(p); };
  post((g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 192, 256); g.fillStyle = '#ffeb3b'; g.font = 'bold 40px DejaVu Sans'; g.textAlign = 'center'; g.fillText('GAMER', 96, 70); g.fillText('4 LIFE', 96, 120); g.fillStyle = '#e53935'; g.fillRect(56, 150, 80, 60); g.fillStyle = '#fff'; g.fillRect(70, 170, 14, 14); g.fillRect(108, 170, 14, 14); }, RWX - 0.22, 7.2, -5, -Math.PI / 2);
  post((g) => { g.fillStyle = '#43a047'; g.fillRect(0, 0, 192, 256); g.fillStyle = '#fff'; g.font = 'bold 34px DejaVu Sans'; g.textAlign = 'center'; g.fillText('NO', 96, 90); g.fillText('HOMEWORK', 96, 140); g.fillText('ZONE', 96, 190); }, 7, 7.4, RZB + 0.22, 0);
}
// bed (right side, along z)
const bed = new THREE.Group(); bed.position.set(7.6, 0, -2.5); ROOM.add(bed);
{ R(5, 1.4, 9, P2('#6d4c41'), 0, 0.9, 0, bed, 0.15); R(4.8, 0.8, 8.8, P2('#f5f5f5'), 0, 1.9, 0, bed, 0.3); R(4.9, 0.5, 6, P2('#e53935'), 0, 2.35, 1.4, bed, 0.25); R(3, 0.7, 1.6, P2('#ffffff'), 0, 2.6, -3.4, bed, 0.35); R(5, 4, 0.5, P2('#5d4037'), 0, 2, -4.6, bed, 0.15);
  B(5, 0.5, 9, P2('#1b1b1b'), 0, 0.25, 0, bed); }
// sofa (faces the TV = -z)
const sofa = new THREE.Group(); ROOM.add(sofa);
{ const sm = P2('#2e7d6f', { roughness: 0.8 }), cm = P2('#3a9d8c', { roughness: 0.8 });
  R(8, 1.4, 3.4, sm, 0, 0.9, 0, sofa, 0.3); R(3.7, 0.7, 3.0, cm, -1.95, 1.85, -0.1, sofa, 0.3); R(3.7, 0.7, 3.0, cm, 1.95, 1.85, -0.1, sofa, 0.3);
  R(8, 3.0, 1.0, sm, 0, 2.6, 1.3, sofa, 0.35); for (const s of [-1, 1]) R(1.0, 2.2, 3.4, sm, s * 4.3, 1.8, 0, sofa, 0.35);
  const pil = R(1.6, 1.4, 0.6, P2('#ffca28'), 3.0, 2.8, 0.6, sofa, 0.3); pil.rotation.z = 0.25; sofa.userData.pillow = pil; }
const SOFA0 = V(0, 0, 1);
// TV + cabinet on the back wall
const TVW = 9.6, TVH = 5.4, TVY = 6.0, TVZ = RZB + 0.6;
R(11, 2.6, 2.2, P2('#37474f'), 0, 1.3, RZB + 1.3, ROOM, 0.12);
R(TVW + 0.6, TVH + 0.6, 0.5, P2('#111111', { roughness: 0.3 }), 0, TVY, TVZ, ROOM, 0.12);
const scrC = document.createElement('canvas'); scrC.width = 640; scrC.height = 360; const scrTex = new THREE.CanvasTexture(scrC); scrTex.colorSpace = THREE.SRGBColorSpace;
const screen = new THREE.Mesh(new THREE.PlaneGeometry(TVW, TVH), new THREE.MeshBasicMaterial({ map: scrTex })); screen.position.set(0, TVY, TVZ + 0.27); ROOM.add(screen);
const tvLight = new THREE.PointLight('#7fb8ff', 0, 30); tvLight.position.set(HX, TVY, TVZ + 3); scene.add(tvLight);
// console + game box + controller
R(2.2, 0.5, 1.4, P2('#eeeeee'), -3.4, 2.85, RZB + 1.3, ROOM, 0.1);
const coverTex = canvasTex(256, 320, (g) => { const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#2b6cff'); gr.addColorStop(1, '#8fd3ff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#43a047' : '#2e7d32'; g.fillRect(i * 32, 250, 32, 70); g.fillStyle = '#795548'; g.fillRect(i * 32, 276, 32, 44); }
  g.fillStyle = '#c62828'; g.fillRect(150, 120, 70, 50); g.fillRect(200, 100, 30, 30); g.fillStyle = '#ffeb3b'; g.fillRect(212, 106, 8, 8);
  g.fillStyle = '#ffd54f'; g.strokeStyle = '#3e2723'; g.lineWidth = 8; g.font = 'bold 54px DejaVu Sans'; g.textAlign = 'center'; g.strokeText('BLOCK', 128, 60); g.fillText('BLOCK', 128, 60); g.strokeText('QUEST', 128, 112); g.fillText('QUEST', 128, 112);
  g.save(); g.translate(70, 200); g.rotate(-0.25); g.fillStyle = '#d50000'; g.fillRect(-70, -28, 160, 56); g.fillStyle = '#fff'; g.font = 'bold 15px DejaVu Sans'; g.fillText('NEVER PLAY', 10, -6); g.fillText('AFTER MIDNIGHT', 10, 16); g.restore(); });
const gbox = new THREE.Group(); scene.add(gbox);
{ R(1.6, 2.0, 0.35, P2('#1e3a8a'), 0, 0, 0, gbox, 0.04); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), M('#ffffff', { map: coverTex, roughness: 0.6 })); f.position.z = 0.18; gbox.add(f); }
const gboxGlow = new THREE.PointLight('#7cf0ff', 0, 6); scene.add(gboxGlow);
const pad = new THREE.Group(); scene.add(pad);
{ R(1.2, 0.3, 0.7, P2('#263238'), 0, 0, 0, pad, 0.12); for (const s of [-1, 1]) R(0.45, 0.3, 0.7, P2('#263238'), s * 0.55, 0, 0.18, pad, 0.15);
  Sp(0.09, M('#e53935', { emissive: '#e53935', emissiveIntensity: 0.4 }), 0.35, 0.17, -0.05, pad, 8); Sp(0.09, M('#43a047', { emissive: '#43a047', emissiveIntensity: 0.4 }), 0.5, 0.17, 0.08, pad, 8); B(0.3, 0.05, 0.1, P2('#90a4ae'), -0.35, 0.17, 0, pad); B(0.1, 0.05, 0.3, P2('#90a4ae'), -0.35, 0.17, 0, pad); }
// clutter that flies into the TV
const clutter = [];
{ const pz = new THREE.Group(); R(2.4, 0.3, 2.4, P2('#c8a26b'), 0, 0, 0, pz, 0.05); const t = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), M('#ffffff', { map: canvasTex(64, 64, (g) => { g.fillStyle = '#c8a26b'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c62828'; g.font = 'bold 14px DejaVu Sans'; g.fillText('PIZZA', 10, 36); }) })); t.rotation.x = -Math.PI / 2; t.position.y = 0.16; pz.add(t); pz.userData.home = V(-3.5, 0.15, -2); ROOM.add(pz); clutter.push(pz);
  for (let i = 0; i < 3; i++) { const c = Cy(0.3, 0.3, 0.8, P2(['#e53935', '#1e88e5', '#43a047'][i], { metalness: 0.5, roughness: 0.3 }), 0, 0, 0, ROOM, 12); c.userData.home = V(-2 + i * 0.9, 0.4, -4.6 + (i % 2) * 0.7); clutter.push(c); }
  const sock = R(0.5, 1.2, 0.4, P2('#ffffff'), 0, 0, 0, ROOM, 0.15); sock.userData.home = V(3.0, 0.25, -5.5); sock.rotation.z = Math.PI / 2; clutter.push(sock); }
const vortexCubes = []; { const cols = ['#ff1744', '#ffea00', '#00e676', '#2979ff', '#d500f9', '#ffffff']; for (let i = 0; i < 46; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), new THREE.MeshBasicMaterial({ color: cols[i % 6] })); c.visible = false; scene.add(c); vortexCubes.push(c); } }
// wall clock (shows 12:00 = midnight)
const clockC = canvasTex(256, 256, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = '#212121'; g.stroke();
  g.fillStyle = '#212121'; g.font = 'bold 34px DejaVu Sans'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let h = 1; h <= 12; h++) { const a = h / 12 * 6.283 - Math.PI / 2; g.fillText(h, 128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88); }
  g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 62); g.stroke(); g.lineWidth = 7; g.strokeStyle = '#d32f2f'; g.beginPath(); g.moveTo(128, 138); g.lineTo(128, 40); g.stroke(); });
const clock = new THREE.Mesh(new THREE.CircleGeometry(1.3, 32), M('#ffffff', { map: clockC, roughness: 0.5 })); clock.position.set(HX - 7.5, 9.0, RZB + 0.25); scene.add(clock);
const roomLamp = new THREE.PointLight('#ffd9a0', 0, 34); roomLamp.position.set(HX + 1, RH - 1.5, 0); scene.add(roomLamp);
{ const lp = Cy(1.2, 1.6, 0.6, M('#fff6dc', { emissive: '#fff1c7', emissiveIntensity: 0.8 }), 0, RH - 0.4, 0, ROOM, 20); lp.castShadow = false; }

// TV screen drawing
const SCR = { mode: '', t: -1 };
function drawScreen(mode, t = 0) { const k = mode === 'swirl' || mode === 'game' ? Math.round(t * 12) : 0; if (SCR.mode === mode && SCR.t === k) return; SCR.mode = mode; SCR.t = k;
  const g = scrC.getContext('2d'); const Wd = 640, Hd = 360; g.textAlign = 'center'; g.textBaseline = 'middle';
  const big = (txt, col, sz = 92, y = 180, stroke = '#000') => { g.font = `bold ${sz}px DejaVu Sans`; g.lineWidth = 14; g.strokeStyle = stroke; g.strokeText(txt, Wd / 2, y); g.fillStyle = col; g.fillText(txt, Wd / 2, y); };
  if (mode === 'off') { g.fillStyle = '#0a0a0c'; g.fillRect(0, 0, Wd, Hd); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(40, 30, 200, 60); }
  else if (mode === 'game' || mode === 'over' || mode === 'p2') { const gr = g.createLinearGradient(0, 0, 0, Hd); gr.addColorStop(0, '#3a8dff'); gr.addColorStop(1, '#9fdcff'); g.fillStyle = gr; g.fillRect(0, 0, Wd, Hd);
    const off = (k * 6) % 40; for (let x = -40; x < Wd + 40; x += 40) { g.fillStyle = '#43a047'; g.fillRect(x - off, 290, 40, 16); g.fillStyle = '#8d5a3b'; g.fillRect(x - off, 306, 40, 54); g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(x - off, 290, 2, 70); }
    g.fillStyle = '#fff'; for (const [cx, cy] of [[120, 70], [420, 50]]) { g.fillRect(cx - off * 0.3, cy, 90, 24); g.fillRect(cx + 20 - off * 0.3, cy - 18, 50, 20); }
    for (let i = 0; i < 4; i++) { g.fillStyle = '#ffd600'; g.fillRect(260 + i * 50 - off, 180, 18, 24); }
    g.fillStyle = '#795548'; g.fillRect(230 - off, 220, 120, 26); g.fillStyle = '#43a047'; g.fillRect(230 - off, 214, 120, 8);
    g.fillStyle = '#3f9142'; g.fillRect(150, 236 - Math.abs(Math.sin(k * 0.7)) * 30, 30, 34); g.fillStyle = '#f0c29a'; g.fillRect(152, 214 - Math.abs(Math.sin(k * 0.7)) * 30, 26, 24); g.fillStyle = '#2f4f86'; g.fillRect(150, 268 - Math.abs(Math.sin(k * 0.7)) * 30, 30, 20);
    g.fillStyle = '#6d4c41'; g.fillRect(470, 254, 44, 36); g.fillStyle = '#fff'; g.fillRect(476, 262, 10, 10); g.fillRect(498, 262, 10, 10);
    g.fillStyle = '#fff'; g.font = 'bold 24px DejaVu Sans'; g.textAlign = 'left'; g.fillText('SCORE 000120', 18, 26); g.textAlign = 'center';
    if (mode === 'over') { g.fillStyle = 'rgba(0,0,0,0.65)'; g.fillRect(0, 0, Wd, Hd); big('GAME OVER', '#ff1744', 96); }
    if (mode === 'p2') { g.fillStyle = 'rgba(0,0,0,0.75)'; g.fillRect(0, 0, Wd, Hd); big('PLAYER 2', '#00e5ff', 84, 140); big('JOINED', '#00e5ff', 84, 236); } }
  else if (mode === 'title') { g.fillStyle = '#101a3f'; g.fillRect(0, 0, Wd, Hd); big('BLOCK QUEST', '#ffd54f', 76, 150, '#3e2723'); g.font = 'bold 30px DejaVu Sans'; g.fillStyle = '#fff'; g.fillText('PRESS START', Wd / 2, 260); }
  else if (mode === 'swirl') { g.fillStyle = '#12002e'; g.fillRect(0, 0, Wd, Hd); g.save(); g.translate(Wd / 2, Hd / 2); g.rotate(-k * 0.3);
    const cols = ['#ff1744', '#ffea00', '#00e676', '#2979ff', '#d500f9']; for (let i = 0; i < 26; i++) { g.fillStyle = cols[i % 5]; const a = i * 0.55, r = i * 14; g.fillRect(Math.cos(a) * r - 14, Math.sin(a) * r - 14, 28, 28); } g.restore();
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(Wd / 2, Hd / 2, 30, 0, 7); g.fill(); }
  else if (mode === 'win') { g.fillStyle = '#0d47a1'; g.fillRect(0, 0, Wd, Hd); for (let i = 0; i < 60; i++) { g.fillStyle = ['#ffea00', '#ff4081', '#69f0ae', '#fff'][i % 4]; g.fillRect(hash(i) * Wd, hash(i + 9) * Hd, 10, 10); } big('YOU WIN!', '#ffea00', 104, 180, '#e65100'); }
  else if (mode === 'lvl2') { g.fillStyle = '#1a0000'; g.fillRect(0, 0, Wd, Hd); big('LEVEL 2', '#ff1744', 110, 160); g.font = 'bold 30px DejaVu Sans'; g.fillStyle = '#ffcdd2'; g.fillText('PLAYER 2 IS WAITING...', Wd / 2, 270); }
  scrTex.needsUpdate = true; }

// ================================================================ PIXEL TUNNEL
const ptun = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 260, 40, 1, true), new THREE.MeshBasicMaterial({ map: pixelate(pxTex(['#12002e', '#2979ff', '#d500f9', '#00e676', '#ffea00', '#12002e', '#12002e'], 16, [6, 10], 5)), side: THREE.BackSide }));
ptun.position.set(PTX, 0, 0); scene.add(ptun);

// ================================================================ GAME WORLD (everything is blocks)
const grassTop = pixelate(pxTex(['#5ec43f', '#4fb035', '#6fd24c', '#58bb3a'], 8, [60, 60], 2));
const dirtSide = pixelate(canvasTex(64, 64, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = y < 2 ? ['#5ec43f', '#4fb035'][(x + y) % 2] : ['#8d5a3b', '#7a4c31', '#9c6643'][Math.floor(hash(x * 5 + y * 11) * 3)]; g.fillRect(x * 8, y * 8, 8, 8); } }, [1, 1]));
const dirtM = M('#ffffff', { map: dirtSide, roughness: 0.9 }), grassM = M('#ffffff', { map: grassTop, roughness: 0.9 });
const blockMats = (w, d, h) => { const s = dirtSide.clone(); s.needsUpdate = true; s.repeat.set(w / 2, h / 2); const t = grassTop.clone(); t.needsUpdate = true; t.repeat.set(w / 2, d / 2); const sm = M('#ffffff', { map: s, roughness: 0.9 }), tm = M('#ffffff', { map: t, roughness: 0.9 }); return [sm, sm, tm, sm, sm, sm]; };
const gground = new THREE.Mesh(new THREE.BoxGeometry(260, 4, 260), [dirtM, dirtM, grassM, dirtM, dirtM, dirtM]); gground.position.set(GX, -2, 0); gground.receiveShadow = true; GW.add(gground);
function gblock(x, y, z, w, h, d) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), blockMats(w, d, h)); b.position.set(GX + x, y, z); b.castShadow = b.receiveShadow = true; GW.add(b); return b; }
// floating platforms
const PLAT = [[9, 10, -16, 6, 2, 4], [-18, 12, -24, 8, 2, 4], [2, 15, -32, 10, 2, 4]];
PLAT.forEach(p => gblock(...p));
const JPX = -14, JPZ = 0, JPY = 5; const jumpPlat = gblock(JPX, JPY - 1, JPZ, 6, 2, 4);   // Jon's platform (top at y = 5)
// stepped hills + cube trees + cube clouds
for (let i = 0; i < 9; i++) { const x = -70 + i * 18 + hash(i) * 6, z = -60 - hash(i + 3) * 30, h = 8 + hash(i + 5) * 14; gblock(x, h / 2, z, 14, h, 12); gblock(x + 3, h + 3, z + 1, 8, 6, 8); }
const leafM = M('#ffffff', { map: pixelate(pxTex(['#2e7d32', '#388e3c', '#43a047', '#1b5e20'], 6, [1, 1], 9)), roughness: 0.9 }), trunkM = M('#6d4c41', { roughness: 0.9 });
function ctree(x, z, s = 1) { const g = new THREE.Group(); g.position.set(GX + x, 0, z); g.scale.setScalar(s); GW.add(g); B(1.2, 5, 1.2, trunkM, 0, 2.5, 0, g); B(5, 3, 5, leafM, 0, 6, 0, g); B(3, 2, 3, leafM, 0, 8.4, 0, g); return g; }
[[-26, -12], [-34, 4], [36, -30], [32, 2], [-18, 14], [28, 16], [-40, -30], [40, -34], [12, -40]].forEach(([x, z], i) => ctree(x, z, 0.9 + hash(i) * 0.5));
const cloudM = M('#ffffff', { roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.35 });
for (let c = 0; c < 10; c++) { const g = new THREE.Group(); g.position.set(GX + (hash(c + 20) - 0.5) * 180, 30 + hash(c + 21) * 25, -50 - hash(c + 22) * 80); GW.add(g); B(12, 3, 6, cloudM, 0, 0, 0, g); B(6, 3, 6, cloudM, -2, 3, 0, g); B(4, 2, 4, cloudM, 3, 2.5, 0, g); }
const psun = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ color: '#fff176', fog: false })); psun.position.set(GX + 50, 70, -160); GW.add(psun);
// coins
const coinM = M('#ffd600', { metalness: 0.7, roughness: 0.2, emissive: '#ffab00', emissiveIntensity: 0.55 });
const COINS = []; for (let i = 0; i < 34; i++) { const c = mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.22, 24), coinM); c.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(c); B(0.18, 0.8, 0.26, M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 0.6 }), 0, 0, 0, g); scene.add(g); COINS.push(g); }
const COINPOS = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) COINPOS.push([-8 + i * 2, 2.2 + Math.sin(i / 8 * Math.PI) * 2 + r * 2.2, -10 - r * 1.5]);
function showCoins(T, upto = 99, hideIdx = -1) { COINPOS.forEach((p, i) => { if (i >= upto || i < hideIdx) return; const c = COINS[i]; c.visible = true; c.position.set(GX + p[0], p[1] + Math.sin(T * 3 + i) * 0.15, p[2]); c.rotation.y = T * 3 + i * 0.4; }); }
// angry blocks
function blockFaceDraw(g, expr) { g.fillStyle = '#9e9e9e'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(0,0,0,0.15)'; for (let i = 0; i < 10; i++) g.fillRect(hash(i) * 220, hash(i + 4) * 220, 34, 34);
  g.fillStyle = '#111'; if (expr === 'sleep') { g.fillRect(56, 112, 54, 12); g.fillRect(146, 112, 54, 12); } else { g.fillRect(60, 92, 44, 52); g.fillRect(152, 92, 44, 52); g.fillStyle = '#fff'; g.fillRect(70, 100, 14, 14); g.fillRect(162, 100, 14, 14); g.fillStyle = '#111';
    g.save(); g.translate(82, 76); g.rotate(0.35); g.fillRect(-36, -8, 72, 16); g.restore(); g.save(); g.translate(174, 76); g.rotate(-0.35); g.fillRect(-36, -8, 72, 16); g.restore(); }
  g.fillStyle = expr === 'sleep' ? '#111' : '#5a0f1f'; if (expr === 'sleep') g.fillRect(104, 180, 48, 10); else { g.fillRect(70, 170, 116, 40); g.fillStyle = '#fff'; for (let x = 76; x < 180; x += 24) { g.fillRect(x, 170, 14, 14); g.fillRect(x + 8, 196, 14, 14); } } }
const BLOCKS = [];
for (let i = 0; i < 8; i++) { const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); scene.add(root);
  const col = ['#9e9e9e', '#8d6e63', '#7e57c2', '#9e9e9e', '#78909c', '#8d6e63', '#7e57c2', '#9e9e9e'][i];
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = THREE.NearestFilter;
  const sideM = M(col, { roughness: 0.8 }); const faceM = M('#ffffff', { map: tx, roughness: 0.8, color: col });
  const cube = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), [sideM, sideM, sideM, sideM, faceM, sideM]); cube.position.y = 1.75; cube.castShadow = true; body.add(cube);
  for (const s of [-1, 1]) { const f = B(0.9, 0.5, 1.2, P2('#3e2723'), s * 0.75, 0.25, 0.2, body); root.userData['f' + s] = f; }
  let cur = ''; root.userData = { ...root.userData, body, setFace: (e) => { if (e === cur) return; cur = e; blockFaceDraw(cv.getContext('2d'), e); tx.needsUpdate = true; } }; root.userData.setFace('angry'); BLOCKS.push(root); }
function blk(i, x, z, ry, T, { walk = 0, expr = 'angry', s = 1, hop = 0, y = 0 } = {}) { const b = BLOCKS[i]; b.visible = true; b.position.set(GX + x, y, z); b.rotation.set(0, ry, 0); b.scale.setScalar(s); b.userData.setFace(expr);
  const bd = b.userData.body; bd.position.y = hop * Math.abs(Math.sin(T * 7 + i)) * 1.4 + (walk ? Math.abs(Math.sin(T * 9 + i)) * 0.25 : 0); bd.rotation.z = walk ? Math.sin(T * 9 + i) * 0.12 : 0; return b; }
// the pixel dragon (built from boxes)
const DZ = -40; const dragon = new THREE.Group(); scene.add(dragon); const DR = {};
{ const red = M('#d32f2f', { roughness: 0.6 }), dark = M('#9a1b1b', { roughness: 0.6 }), belly = M('#ffb74d', { roughness: 0.7 }), horn = M('#fff3e0'), eyeM = M('#ffea00', { emissive: '#ffd600', emissiveIntensity: 1.2 }), blk2 = M('#111');
  const body = new THREE.Group(); body.position.y = 7; dragon.add(body); DR.body = body;
  B(7, 5.5, 10, red, 0, 0, 0, body); B(5.6, 4, 0.4, belly, 0, -0.6, 5.05, body); for (let i = 0; i < 5; i++) B(1.2, 1.2, 1.2, dark, 0, 3.2, -4 + i * 2, body);
  for (const [x, z] of [[-2.4, 3.2], [2.4, 3.2], [-2.4, -3.2], [2.4, -3.2]]) { B(2.2, 5, 2.2, red, x, -4.8, z, body); B(2.6, 1, 3, dark, x, -7, z + 0.4, body); }
  const neck = new THREE.Group(); neck.position.set(0, 2, 5); body.add(neck); DR.neck = neck; B(3.4, 3.4, 4, red, 0, 1.6, 1.4, neck); B(3.0, 3.0, 3, red, 0, 3.8, 2.8, neck);
  const head = new THREE.Group(); head.position.set(0, 5.6, 4.0); neck.add(head); DR.head = head;
  B(5, 4, 5, red, 0, 0, 0, head); B(3.8, 1.6, 3.4, red, 0, -0.4, 3.9, head); for (const s of [-1, 1]) { B(0.7, 0.7, 0.3, blk2, s * 1.0, 0.1, 5.65, head); const hn = B(0.8, 2.6, 0.8, horn, s * 1.8, 2.8, -1.4, head); hn.rotation.x = -0.4; }
  const jaw = new THREE.Group(); jaw.position.set(0, -1.6, 1.6); head.add(jaw); DR.jaw = jaw; B(3.6, 1.0, 4.4, dark, 0, -0.4, 2.0, jaw); for (let i = 0; i < 4; i++) B(0.4, 0.6, 0.4, horn, -1.2 + i * 0.8, 0.3, 3.9, jaw);
  for (let i = 0; i < 4; i++) B(0.4, 0.6, 0.4, horn, -1.2 + i * 0.8, -1.5, 5.4, head);
  DR.eyes = []; for (const s of [-1, 1]) { const e = B(1.2, 1.0, 0.3, eyeM, s * 1.35, 0.9, 2.55, head); const p = B(0.45, 0.8, 0.32, blk2, s * 1.35, 0.9, 2.62, head); const br = B(1.8, 0.45, 0.4, blk2, s * 1.35, 1.75, 2.6, head); br.rotation.z = s * -0.35; DR.eyes.push(e); }
  DR.wings = []; for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * 3.4, 2.4, -1); body.add(w); B(7, 0.5, 5, dark, s * 3.6, 0, 0, w); B(4.5, 0.5, 3, dark, s * 8.2, 0, -1, w); DR.wings.push(w); }
  DR.tail = []; let prev = body; let z0 = -5;
  for (let i = 0; i < 6; i++) { const t = new THREE.Group(); t.position.set(0, i === 0 ? -0.5 : 0, i === 0 ? -5 : -2.2); prev.add(t); const s = 2.8 - i * 0.38; B(s, s, 2.4, red, 0, 0, -1.1, t); DR.tail.push(t); prev = t; }
  B(1.8, 1.8, 1.0, horn, 0, 0, -2.4, prev); DR.tailTip = prev;
  dragon.scale.setScalar(1.25); }
const fireCubes = []; { const cols = ['#ffea00', '#ff9100', '#ff3d00', '#ffd600']; for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: cols[i % 4] })); c.visible = false; scene.add(c); fireCubes.push(c); } }
const fireLight = new THREE.PointLight('#ff6d00', 0, 40); scene.add(fireLight);
function breathe(T, k = 1, frozen = -1) { dragon.updateMatrixWorld(true); const o = DR.head.localToWorld(V(0, -0.6, 5.6)), d = DR.head.localToWorld(V(0, -7, 14)).sub(o).normalize();
  fireCubes.forEach((c, i) => { const tt = frozen >= 0 ? frozen : T; const ph = ((tt * 1.6 + hash(i)) % 1); c.visible = k > 0; const L = ph * 22 * k; c.position.copy(o).addScaledVector(d, L); c.position.x += (hash(i + 3) - 0.5) * ph * 6; c.position.y += (hash(i + 7) - 0.5) * ph * 5; c.scale.setScalar(0.6 + ph * 1.6); c.rotation.set(i, i * 2, 0); });
  fireLight.intensity = 60 * k; fireLight.position.copy(o).addScaledVector(d, 6); }
function animDragon(T, { roar = 0, flap = 1, frozen = false, look = 0 } = {}) { const tt = frozen ? 1.3 : T;
  DR.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (0.25 + Math.sin(tt * 4) * 0.45 * flap); });
  DR.tail.forEach((t, i) => { t.rotation.y = Math.sin(tt * 2 - i * 0.6) * 0.18; t.rotation.x = 0.08; });
  DR.neck.rotation.x = -0.1 + Math.sin(tt * 1.5) * 0.05 - roar * 0.25; DR.neck.rotation.y = look; DR.jaw.rotation.x = 0.1 + roar * 0.7; DR.body.position.y = 7 + Math.sin(tt * 2) * 0.2; }
const bigCoin = new THREE.Group(); scene.add(bigCoin);
{ const c = mesh(new THREE.CylinderGeometry(5, 5, 1.2, 48), coinM); c.rotation.x = Math.PI / 2; bigCoin.add(c); const st = new THREE.Mesh(new THREE.CircleGeometry(3.6, 5), M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 0.6 })); st.position.z = 0.62; st.rotation.z = Math.PI / 2; bigCoin.add(st); const st2 = st.clone(); st2.position.z = -0.62; st2.rotation.y = Math.PI; bigCoin.add(st2); }
// exit door
const exitDoor = new THREE.Group(); exitDoor.position.set(GX + 26, 0, -18); exitDoor.rotation.y = -0.5; scene.add(exitDoor);
const stoneM = M('#ffffff', { map: pixelate(pxTex(['#9e9e9e', '#8a8a8a', '#bdbdbd', '#757575'], 8, [1, 1], 4)), roughness: 0.9 });
{ for (const s of [-1, 1]) B(2, 10, 2, stoneM, s * 3.4, 5, 0, exitDoor); B(8.8, 2, 2, stoneM, 0, 11, 0, exitDoor); }
const doorPanel = new THREE.Group(); doorPanel.position.set(-2.4, 0, 0.2); exitDoor.add(doorPanel); B(4.8, 9.8, 0.6, P2('#5d4037'), 2.4, 4.9, 0, doorPanel); B(0.5, 0.5, 0.3, MAT.gold, 4.2, 4.9, 0.4, doorPanel);
const doorPortal = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 9.8), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#12002e'; g.fillRect(0, 0, 256, 256); const cols = ['#ff1744', '#ffea00', '#00e676', '#2979ff', '#d500f9']; for (let i = 0; i < 30; i++) { g.fillStyle = cols[i % 5]; const a = i * 0.55, r = i * 4.2; g.fillRect(128 + Math.cos(a) * r - 8, 128 + Math.sin(a) * r - 8, 16, 16); } }), transparent: true, opacity: 0 })); doorPortal.position.set(0, 4.9, 0.05); exitDoor.add(doorPortal);
const exitSign = textSprite('EXIT', { w: 4.4, color: '#ffffff', bg: '#2e7d32', font: 'bold 140px DejaVu Sans, sans-serif' }); exitSign.visible = true; exitSign.position.set(0, 13.6, 0.4); exitDoor.add(exitSign);
const priceSign = textSprite('10000 COINS', { w: 4.4, color: '#ffd600', bg: '#212121', font: 'bold 96px DejaVu Sans, sans-serif' }); priceSign.visible = true; priceSign.position.set(0, 7.8, 1.2); priceSign.scale.set(3.6, 1.8, 1); exitDoor.add(priceSign);
// HUD-style sprites
function heartsSprite(n, of = 3) { const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d');
  const heart = (x, full) => { g.fillStyle = full ? '#ff1744' : '#424242'; const px = 12; const map = ['01100110', '11111111', '11111111', '01111110', '00111100', '00011000']; map.forEach((row, y) => [...row].forEach((v, xx) => { if (v === '1') g.fillRect(x + xx * px, 30 + y * px, px, px); })); };
  for (let i = 0; i < of; i++) heart(40 + i * 150, i < n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t })); s.scale.set(3.6, 1.1, 1); s.visible = false; scene.add(s); return s; }
const hearts = heartsSprite(3), hearts2 = heartsSprite(2);
const livesTxt = textSprite('LIVES: 1', { w: 3.6, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#d50000' });
const bossTxt = textSprite('BOSS INCOMING!', { w: 6.2, color: '#ffea00', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#b71c1c' });
const pausedTxt = textSprite('PAUSED', { w: 6, color: '#ffffff', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#1a237e' });
const plus100 = textSprite('+100', { w: 3.4, color: '#ffea00', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#e65100' });
const cntA = textSprite('9999', { w: 3.4, color: '#ffd600', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#3e2723' });
const cntB = textSprite('10000!', { w: 3.8, color: '#ffd600', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#3e2723' });
const coinCnt = []; for (const n of [1, 5, 12, 27]) coinCnt.push(textSprite('COINS ' + n, { w: 3.6, color: '#ffd600', bg: null, font: 'bold 110px DejaVu Sans, sans-serif', stroke: '#3e2723' }));
const gpop = {}; for (const w of ['BOING!', 'DING!', 'POW!', 'BONK!', 'ZZZ']) gpop[w] = textSprite(w, { w: 4.4, color: '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#c2185b' });
function gWord(w, x, y, z, t, t0 = 0, s = 4.4) { const sp = gpop[w]; if (t < t0) return; sp.visible = true; const k = pop(t, t0); sp.scale.set(s * k, s * k / 2, 1); sp.position.set(x, y, z); }
const pauseIcon = new THREE.Group(); scene.add(pauseIcon); for (const s of [-1, 1]) B(0.9, 3, 0.2, new THREE.MeshBasicMaterial({ color: '#ffffff' }), s * 0.8, 0, 0, pauseIcon);
const gbulb = new THREE.Group(); scene.add(gbulb); Sp(0.6, M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 1.5 }), 0, 0.4, 0, gbulb, 16); Cy(0.3, 0.3, 0.45, M('#9e9e9e', { metalness: 0.6 }), 0, -0.3, 0, gbulb, 12);
const flyCoins = []; for (let i = 0; i < 8; i++) { const c = COINS[26 + i]; flyCoins.push(c); }

const GAMEDYN = [gbox, pad, dragon, bigCoin, hearts, hearts2, livesTxt, bossTxt, pausedTxt, plus100, cntA, cntB, pauseIcon, gbulb, ...coinCnt, ...Object.values(gpop), ...COINS, ...BLOCKS, ...fireCubes, ...vortexCubes];
function resetN() {
  GAMEDYN.forEach(o => o.visible = false); gboxGlow.intensity = 0; tvLight.intensity = 0; roomLamp.intensity = 0; fireLight.intensity = 0;
  tank.scale.setScalar(0.86); jon.scale.setScalar(1); jon.userData.body.position.y = 0;
  sofa.position.copy(SOFA0); sofa.rotation.set(0, 0, 0); sofa.visible = true; clutter.forEach(c => { c.visible = true; c.position.copy(c.userData.home); c.rotation.set(0, 0, c === clutter[4] ? Math.PI / 2 : 0); c.scale.setScalar(1); });
  dragon.position.set(GX, 0, DZ); dragon.rotation.set(0, 0, 0); dragon.scale.setScalar(1.25); DR.eyes.forEach(e => e.material.emissiveIntensity = 1.2);
  doorPanel.rotation.set(0, 0, 0); doorPortal.material.opacity = 0; priceSign.visible = true; drawScreen('game', 0);
}
// light helpers
const night = (o = {}) => env({ x: HX, z: 0, sunI: 0.0, hemiI: 0.55, exp: 1.05, fog: '#101830', fogN: 60, fogF: 200, ...o });
function roomOn(T, tv = 'game', lamp = 22) { night(); roomLamp.intensity = lamp; drawScreen(tv, T); tvLight.intensity = 18 + Math.sin(T * 9) * 3; tvLight.color.set(tv === 'over' || tv === 'lvl2' ? '#ff4040' : tv === 'win' ? '#ffd54f' : tv === 'swirl' ? '#d36bff' : '#7fb8ff'); }
const game = (o = {}) => env({ x: GX, z: 0, sunC: '#fff6e0', sunI: 3.2, hemiI: 1.35, exp: 1.08, top: '#2f8cff', mid: '#7ccfff', bot: '#d4f3ff', fog: '#bfe9ff', fogN: 80, fogF: 220, sunOff: [-30, 40, 26], ...o });
function holdPad(av, k = 1) { pad.visible = true; av.updateMatrixWorld(true); const a = av.userData.armL.userData.elbow.localToWorld(V(0, -1.2, 0.3)), b = av.userData.armR.userData.elbow.localToWorld(V(0, -1.2, 0.3)); pad.position.copy(a).add(b).multiplyScalar(0.5); pad.lookAt(pad.position.clone().add(V(Math.sin(av.rotation.y), 0.6, Math.cos(av.rotation.y)))); pad.rotateX(-Math.PI / 2); }
function gameArms(av, T) { const u = av.userData; u.armL.rotation.set(-1.1, 0, 0.35); u.armR.rotation.set(-1.1, 0, -0.35); u.armL.userData.elbow.rotation.set(-0.9 + Math.sin(T * 20) * 0.08, 0, 0); u.armR.userData.elbow.rotation.set(-0.9 + Math.cos(T * 23) * 0.08, 0, 0); }
function holdBox(av) { gbox.visible = true; av.updateMatrixWorld(true); const a = av.userData.armL.userData.elbow.localToWorld(V(0, -1.3, 0.2)), b = av.userData.armR.userData.elbow.localToWorld(V(0, -1.3, 0.2)); gbox.position.copy(a).add(b).multiplyScalar(0.5); gbox.rotation.set(0, av.rotation.y, 0); gbox.position.y += 0.6; }
const overHead = (sp, av, dy = 7.6, w = null) => { sp.visible = true; sp.position.set(av.position.x, av.position.y + dy, av.position.z); if (w) sp.scale.set(w, w / 2, 1); };
const SIT = (av, T, o = {}) => { animJon(av, T, { sit: 1, ...o }); };
// sofa seat world positions (sofa faces -z, so sitters face -z: ry = PI)
const seatL = () => [sofa.position.x - 1.9, sofa.position.z - 0.2], seatR = () => [sofa.position.x + 1.9, sofa.position.z - 0.2];

const SHOTSG = {
  // ======================= PART 1 =======================
  g1_hook(t, T) { game(); const z = 10 - t * 5; atg(jon, -1.4, z, 0.05); animJon(jon, T, { expr: 'scared', run: 1 }); atg(tank, 2.4, z - 2.4, 0); animTank(tank, T, { expr: 'scared', run: 1 });
    for (let i = 0; i < 5; i++) blk(i, -6 + i * 3, z - 9 - (i % 2) * 2, 0, T, { walk: 1, hop: 1 }); overHead(hearts, tank, 6.4);
    return { wide: rig(Vg(0.6, 5.6, z + 16), Vg(0, 4.6, z - 3), 46), close: rig(Vg(3.0, 4.8, z + 9.5), Vg(2.4, 4.6, z - 2.4), 40), shake: rig(Vg(0.6, 5.6, z + 16), Vg(0, 4.6, z - 3), 46) }; },
  g1_begin(t, T, d) { roomOn(T); const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'happy' }); gameArms(jon, T); holdPad(jon); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'meh' });
    const k = ease(t / d); return { wide: rig(Vh(-1.0, 4.8, -8.4), Vh(-1.4, 3.6, 1), 44), close: rig(Vh(-1.0, 4.4 + (1 - k), -5.8 - (1 - k) * 1.5), Vh(-1.9, 3.5, 1), 42) }; },
  g1_couch(t, T) { roomOn(T); const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'happy' }); gameArms(jon, T); holdPad(jon); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vh(2.0, 9.6, 9.5), Vh(-0.6, 4.4, -8), 46), close: rig(Vh(-1.4, 4.2, -5.6), Vh(-1.9, 3.5, 1), 40) }; },
  g1_best(t, T) { roomOn(T); const [x, z] = seatL(); ath(jon, x, z, Math.PI, 1.8); animJon(jon, T, { expr: 'smug', flex: 1, talk: 1 }); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vh(-6.4, 6.4, -8.4), Vh(-0.2, 4.4, 0.6), 44), close: rig(Vh(-1.4, 6.4, -6.0), Vh(-1.9, 6.2, 1), 38) }; },
  g1_over(t, T) { roomOn(T, t > 0.25 ? 'over' : 'game'); const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: t > 0.3 ? 'shocked' : 'happy' }); gameArms(jon, T); holdPad(jon); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: t > 0.5 ? 'laugh' : 'meh', laugh: t > 0.5 ? 1 : 0 });
    return { wide: rig(Vh(-3.4, 6.2, 8.5), Vh(0, 5.0, -8), 44), close: rig(Vh(-3.4, 6.2, 8.5), Vh(0, 5.0, -8), 44) }; },
  g1_find(t, T) { roomOn(T); ath(jon, -7, -4, 0); animJon(jon, T, { expr: t > 1.0 ? 'shocked' : 'happy', crouch: 1 }); jon.userData.armL.rotation.set(-1.2, 0, 0.2); jon.userData.armR.rotation.set(-1.2, 0, -0.2); const k = clamp01((t - 0.3) / 1.0);
    gbox.visible = true; gbox.position.set(HX - 7, 0.6 + k * 1.0, -2.6); gbox.rotation.set(-Math.PI / 2 * (1 - k), 0, 0); gboxGlow.intensity = 6 * k; gboxGlow.position.copy(gbox.position).add(V(0, 1, 1)); tank.visible = false;
    return { wide: rig(Vh(-3.4, 7.4, 6.0), Vh(-7, 2.4, -3.6), 46), close: rig(Vh(-6.6, 4.2, 3.6), Vh(-7, 2.8, -3.6), 46) }; },
  g1_box(t, T) { roomOn(T); ath(jon, 1.0, -1.0, Math.PI * 0.92); animJon(jon, T, { expr: 'happy' }); jon.userData.armL.rotation.set(-1.3, 0, 0.25); jon.userData.armR.rotation.set(-1.3, 0, -0.25); jon.userData.armL.userData.elbow.rotation.x = -0.6; jon.userData.armR.userData.elbow.rotation.x = -0.6; holdBox(jon);
    gboxGlow.intensity = 5; gboxGlow.position.copy(gbox.position).add(V(0, 0, -1.5)); ath(tank, 4.0, -0.4, Math.PI * 0.8); animTank(tank, T, { expr: 'meh' });
    const bp = gbox.position; return { wide: rig(Vh(0.2, 5.6, -8.6), Vh(1.6, 4.4, -1), 44), close: rig(V(bp.x - 0.2, bp.y + 0.1, bp.z - 3.6), V(bp.x, bp.y, bp.z), 36) }; },
  g1_noobs(t, T) { roomOn(T); ath(jon, 1.0, -1.0, Math.PI * 0.92); animJon(jon, T, { expr: 'smug', talk: 1 }); jon.userData.armR.rotation.set(-1.3, 0, -0.25); jon.userData.armL.rotation.set(-1.3, 0, 0.25); jon.userData.armL.userData.elbow.rotation.x = -0.6; jon.userData.armR.userData.elbow.rotation.x = -0.6; holdBox(jon); gbox.position.y -= 1.5;
    ath(tank, 4.0, -0.4, Math.PI * 0.8); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vh(0.4, 5.6, -6.6), Vh(1.0, 5.0, -1), 38), close: rig(Vh(0.4, 5.6, -6.6), Vh(1.0, 5.0, -1), 38) }; },
  g1_midnight(t, T) { roomOn(T, 'title', 4); const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'smug' }); gameArms(jon, T); holdPad(jon); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vh(3.4, 7.0, 10.0), Vh(-1.4, 5.4, -8), 46), close: rig(Vh(-7.0, 9.0, -4.0), Vh(-7.5, 9.0, RZB), 40) }; },
  g1_p2(t, T) { roomOn(T, 'p2', 4); const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'shocked' }); gameArms(jon, T); holdPad(jon); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(Vh(-6.4, 6.0, -8.4), Vh(-0.2, 3.8, 0.6), 44), close: rig(Vh(0, TVY, -1.4), Vh(0, TVY, RZB), 50) }; },
  g1_notme(t, T) { roomOn(T, 'p2', 4); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'shocked', stand: 1 }); tank.userData.armL.rotation.set(-0.4, 0, -0.9); tank.userData.armR.rotation.set(-0.4, 0, 0.9); tank.userData.armL.userData.elbow.rotation.set(0, 0, -0.6); tank.userData.armR.userData.elbow.rotation.set(0, 0, 0.6);
    const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'scared' }); gameArms(jon, T); holdPad(jon);
    return { wide: rig(Vh(5.0, 5.8, -8.6), Vh(2.9, 5.0, -1.2), 42), close: rig(Vh(5.0, 5.8, -8.6), Vh(2.9, 5.0, -1.2), 42) }; },
  g1_glow(t, T) { roomOn(T, 'swirl', 2); tvLight.intensity = 40 + Math.sin(T * 30) * 10; const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'scared' }); gameArms(jon, T); holdPad(jon); ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'scared', stand: 1 });
    const w = rig(Vh(2.0, 6.6, 9.0), Vh(0, 5.2, -8), 46); return { wide: w, close: w, shake: w }; },
  g1_suck(t, T) { roomOn(T, 'swirl', 2); tvLight.intensity = 50; const tvP = Vh(0, TVY, TVZ);
    clutter.forEach((c, i) => { const k = clamp01((t - i * 0.12) / 1.2); c.position.lerpVectors(Vh(c.userData.home.x, c.userData.home.y, c.userData.home.z), tvP, k * k); c.position.y += Math.sin(k * Math.PI) * 2; c.rotation.set(T * 4 + i, T * 3, 0); c.visible = k < 0.97; c.scale.setScalar(1 - k * 0.7); });
    vortexCubes.forEach((c, i) => { const ph = (T * 0.8 + hash(i)) % 1; c.visible = true; const a = hash(i + 1) * 6.283 + ph * 4; const r = (1 - ph) * 9; c.position.set(HX + Math.cos(a) * r, TVY + Math.sin(a) * r * 0.6, TVZ + (1 - ph) * 10); });
    const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'scared' }); gameArms(jon, T); holdPad(jon); jon.userData.body.rotation.x = -0.25; ath(tank, 3.0, -1.2, Math.PI * 0.85); animTank(tank, T, { expr: 'scared', stand: 1 });
    return { wide: rig(Vh(4.0, 6.0, 9.0), Vh(-0.5, 4.6, -6), 48), close: rig(Vh(-1.2, 4.8, -5.6), Vh(-1.9, 4.2, 1), 38) }; },
  g1_hold(t, T) { roomOn(T, 'swirl', 2); tvLight.intensity = 55; const k = clamp01(t / 1.4); ath(jon, -1.6, -1.0 - k * 3.0, Math.PI, 4.6); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.rotation.x = -1.1; jon.userData.armL.rotation.set(Math.PI - 0.3, 0, 0.3); jon.userData.armR.rotation.set(Math.PI - 0.3, 0, -0.3);
    ath(tank, -1.4, 2.6, Math.PI); animTank(tank, T, { expr: 'scared', stand: 1 }); tank.userData.armL.rotation.set(-1.6, 0, 0.2); tank.userData.armR.rotation.set(-1.6, 0, -0.2);
    vortexCubes.forEach((c, i) => { const ph = (T * 0.8 + hash(i)) % 1; c.visible = true; const a = hash(i + 1) * 6.283 + ph * 4; const r = (1 - ph) * 9; c.position.set(HX + Math.cos(a) * r, TVY + Math.sin(a) * r * 0.6, TVZ + (1 - ph) * 10); });
    clutter.forEach(c => c.visible = false);
    const w = rig(Vh(0.6, 9.4, 9.6), Vh(-0.8, 4.4, -3), 48); return { wide: w, close: w, shake: w }; },
  g1_couchfly(t, T, d) { roomOn(T, 'swirl', 2); tvLight.intensity = 55; clutter.forEach(c => c.visible = false); const k = clamp01((t - 0.6) / (d - 0.6));
    sofa.position.set(0, k * 3, 1 - k * 6); sofa.rotation.set(-k * 0.5, k * 0.6, 0);
    ath(tank, sofa.position.x, sofa.position.z + 0.2, Math.PI, 1.7 + sofa.position.y); animTank(tank, T, { expr: 'scared', stand: 1 }); tank.userData.armL.rotation.set(-0.6, 0, 0.3); tank.userData.armR.rotation.set(-0.6, 0, -0.3);
    ath(jon, -0.6, -4.0 - k * 2, Math.PI, 4.0 + k); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.x = -1.3; jon.rotation.z = T * 3;
    vortexCubes.forEach((c, i) => { const ph = (T * 0.8 + hash(i)) % 1; c.visible = true; const a = hash(i + 1) * 6.283 + ph * 4; const r = (1 - ph) * 9; c.position.set(HX + Math.cos(a) * r, TVY + Math.sin(a) * r * 0.6, TVZ + (1 - ph) * 10); });
    return { wide: rig(Vh(8.0, 7.0, 7.5), Vh(0, 4.2, -2), 48), close: rig(Vh(2.4, 5.6 + sofa.position.y, Math.max(-9.4, sofa.position.z - 7)), V(HX, 3.8 + sofa.position.y, sofa.position.z), 44) }; },
  g1_in(t, T, d) { roomOn(T, 'swirl', 2); tvLight.intensity = 70; clutter.forEach(c => c.visible = false); sofa.visible = false; const k = ease(t / d);
    ath(jon, -0.8, -3 - k * 6, Math.PI, 5 + k); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.scale.setScalar(1 - k * 0.85); jon.rotation.z = T * 5;
    ath(tank, 1.2, -1 - k * 8, Math.PI, 4 + k * 1.5); animTank(tank, T, { expr: 'scared', scare: 1 }); tank.scale.setScalar(0.86 * (1 - k * 0.85)); tank.rotation.z = -T * 5; burst(HX, TVY, TVZ + 1, t, 6, 60, 1.2);
    return { wide: rig(Vh(0, 6.2, 8), Vh(0, TVY, RZB), 46), close: rig(Vh(0, TVY, -3.5), Vh(0, TVY, RZB), 46) }; },
  g1_land(t, T, d) { if (t < 0.5) { env({ x: PTX, z: 0, hemiI: 1.6, sunI: 1.0, fog: '#12002e', fogN: 30, fogF: 200 }); const y = -t * 30;
      at(jon, PTX - 1.6, 0, 0.4, y); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.z = Math.sin(T * 3) * 0.6; at(tank, PTX + 2.2, 1, -0.4, y - 1.2); animTank(tank, T, { expr: 'scared', scare: 1 }); tank.rotation.z = Math.sin(T * 2.4 + 1) * 0.5;
      const r = rig(V(PTX, y + 16, 9), V(PTX, y + 2, 0), 52); return { wide: r, close: r }; }
    game(); const k = clamp01((t - 0.5) / 0.35); const fall = (1 - k) * 16; atg(jon, -1.4, 6, 0.15, fall); animJon(jon, T, { expr: k < 1 ? 'scared' : 'shocked' }); atg(tank, 2.6, 3.6, -0.4, fall * 1.1); animTank(tank, T, { expr: k < 1 ? 'scared' : 'shocked', stand: k < 1 ? 1 : 0 });
    if (k >= 1) gWord('BOING!', GX, 9.4, 6, t, 0.85, 4.2); const kk = ease((t - 0.9) / Math.max(0.1, d - 0.9));
    return { wide: rig(Vg(0.6, 6 + kk * 6, 20 + kk * 8), Vg(0, 4 + kk * 2, -6), 46), close: rig(Vg(0.4, 5.6, 16), Vg(0.4, 4.6, 4), 42) }; },
  g1_noway(t, T) { game(); atg(jon, -1.4, 6, 0.15); animJon(jon, T, { expr: 'laugh', cheer: 1, talk: 1 }); atg(tank, 3.0, 3.4, -0.9); animTank(tank, T, { expr: 'meh' }); showCoins(T);
    return { wide: rig(Vg(-0.6, 5.6, 14.5), Vg(-1.2, 5.2, 6), 38), close: rig(Vg(-0.6, 5.6, 13.5), Vg(-1.2, 5.3, 6), 36) }; },
  g1_lives(t, T) { game(); atg(jon, -1.4, 6, 0.15); animJon(jon, T, { expr: t > 1.2 ? 'scared' : 'happy' }); jon.userData.neck.rotation.x = t > 0.8 ? -0.45 : 0; atg(tank, 3.0, 3.4, -0.6); animTank(tank, T, { expr: t > 2.0 ? 'laugh' : 'shocked', laugh: t > 2.0 ? 1 : 0 });
    if (t > 0.4) { livesTxt.visible = true; const s = 3.4 * pop(t, 0.4); livesTxt.scale.set(s, s / 2, 1); livesTxt.position.set(GX - 1.4, 8.4 + Math.sin(T * 3) * 0.1, 6); } overHead(hearts, tank, 6.4); showCoins(T);
    return { wide: rig(Vg(0.6, 6.0, 18), Vg(0.4, 5.4, 4.5), 42), close: rig(Vg(-1.0, 7.4, 17.0), Vg(-1.4, 7.2, 6), 38) }; },
  g1_comment(t, T) { game(); atg(jon, -2.2, 5, 0.3); animJon(jon, T, { expr: 'meh' }); atg(tank, 1.6, 4.0, -0.2); animTank(tank, T, { expr: 'happy', talk: 1 }); overHead(hearts, tank, 6.2); showCoins(T);
    return { wide: rig(Vg(0, 5.6, 19), Vg(0, 4.4, 4), 42), close: rig(Vg(1.6, 4.4, 16), Vg(1.6, 3.6, 4), 34) }; },
  g1_next(t, T, d) { game({ hemiI: 1.0, sunI: 2.2, exp: 0.95 }); const k = ease(t / d); atg(jon, -1.4, 6, 0.1); animJon(jon, T, { expr: 'scared' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.05; atg(tank, 2.4, 3.8, -0.2); animTank(tank, T, { expr: 'scared' });
    for (let i = 0; i < 6; i++) blk(i, -10 + i * 4, -6 + k * 3 - (i % 2) * 2, 0, T, { walk: 1, hop: 1, s: 1.2 });
    return { wide: rig(Vg(0, 4.6, 20 - k * 4), Vg(0, 3.8, 0), 46), close: rig(Vg(0, 4.6, 18), Vg(0, 3.8, 0), 44) }; },
  // ======================= PART 2 =======================
  g2_hook(t, T) { game(); const jy = JPY + Math.abs(Math.sin(T * 4)) * 1.4; atg(jon, JPX + Math.sin(T * 1.3) * 2.0, JPZ, 0.2 + Math.sin(T * 2) * 0.6, jy); animJon(jon, T, { expr: 'laugh', cheer: 1 }); overHead(livesTxt, jon, 7.6, 3.0);
    atg(tank, JPX + 4.4, JPZ + 3.4, -0.5); animTank(tank, T, { expr: 'meh' }); overHead(hearts, tank, 6.2);
    return { wide: rig(Vg(JPX + 2, 7.0, JPZ + 18), Vg(JPX + 1.4, 6.4, JPZ), 44), close: rig(Vg(JPX + 4.6, 4.0, JPZ + 15), Vg(JPX + 4.4, 3.6, JPZ + 3.4), 36) }; },
  g2_world(t, T, d) { game(); const k = ease(t / d); atg(jon, -1.6, 6, 0); animJon(jon, T, { expr: 'happy' }); jon.userData.neck.rotation.y = Math.sin(T * 1.5) * 0.6; atg(tank, 2.4, 5.2, 0.2); animTank(tank, T, { expr: 'happy', look: Math.sin(T * 1.2 + 1) * 0.5 }); showCoins(T);
    return { wide: rig(Vg(-10 + k * 20, 16, 30), Vg(0, 8, -20), 52), close: rig(Vg(0.4, 5.6, 21), Vg(0.4, 4.8, 5.5), 40) }; },
  g2_jump(t, T) { game(); const up = t > 0.6 ? Math.sin(clamp01((t - 0.6) / 0.8) * Math.PI) * 4 : 0; atg(jon, JPX, JPZ, 0.2, JPY + up); animJon(jon, T, { expr: 'smug', talk: 1, crouch: t < 0.6 ? 0.5 : 0, cheer: t > 0.6 ? 1 : 0 });
    atg(tank, JPX + 4.4, JPZ + 3.4, -0.5); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vg(JPX + 2, 8.0, JPZ + 17), Vg(JPX + 1, 8.0, JPZ), 44), close: rig(Vg(JPX + 2, 8.0, JPZ + 17), Vg(JPX + 1, 8.0, JPZ), 44) }; },
  g2_fall(t, T, d) { game(); const k = clamp01(t / d); atg(jon, JPX + k * 4.0, JPZ + k * 3.0, 0.2, JPY + 3 * (1 - k) - k * k * 4); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.x = k * 1.2; jon.rotation.z = -k * 0.6;
    atg(tank, JPX + 4.4, JPZ + 3.4, -0.5); animTank(tank, T, { expr: 'shocked', stand: 1 });
    const w = rig(Vg(JPX + 3, 6.4, JPZ + 18), Vg(JPX + 2.4, 5.4, JPZ + 1), 46); return { wide: w, close: w, shake: w }; },
  g2_catch(t, T) { game(); atg(tank, JPX + 4.4, JPZ + 3.4, -0.3); animTank(tank, T, { expr: 'smug', stand: 1 }); tank.userData.armL.rotation.set(-1.3, 0, 0.4); tank.userData.armR.rotation.set(-1.3, 0, -0.4); tank.userData.armL.userData.elbow.rotation.x = -1.0; tank.userData.armR.userData.elbow.rotation.x = -1.0;
    tank.updateMatrixWorld(true); const hp = tank.userData.armR.userData.elbow.localToWorld(V(-2.4, -1.6, 1.2)); at(jon, hp.x, hp.z, -0.3, hp.y - 2.8); animJon(jon, T, { expr: 'shocked', sit: 1 });
    gWord('BONK!', GX + JPX + 4.4, 11.5, JPZ + 3.4, t, 0.0, 3.6);
    return { wide: rig(Vg(JPX + 3, 6.6, JPZ + 21), Vg(JPX + 4, 5.6, JPZ + 3), 42), close: rig(Vg(JPX + 5.4, 6.8, JPZ + 15), Vg(JPX + 4.6, 6.4, JPZ + 3.4), 36) }; },
  g2_coins(t, T, d) { game(); const k = ease(t / d); atg(jon, -1.4, 6, Math.PI); animJon(jon, T, { expr: 'shocked' }); atg(tank, 2.2, 7.0, Math.PI + 0.2); animTank(tank, T, { expr: 'shocked' }); showCoins(T);
    return { wide: rig(Vg(0, 6.2, 14), Vg(0, 4.6, -10), 50), close: rig(Vg(-0.8, 5.4, -1.0 - k), Vg(-1.2, 5.0, 6), 40) }; },
  g2_rich(t, T) { game(); const z = 5 - t * 4; atg(jon, -1.0, z, Math.PI); animJon(jon, T, { expr: 'laugh', run: 1, cheer: 1, talk: 1 }); atg(tank, 3.6, 3.0, Math.PI + 0.2); animTank(tank, T, { expr: 'meh' }); showCoins(T);
    return { wide: rig(Vg(0.6, 6.4, 18), Vg(0, 4.4, -8), 46), close: rig(Vg(-2.6, 5.4, z - 7), Vg(-1.0, 5.0, z), 40) }; },
  g2_ding(t, T, d) { game(); const n = Math.floor(t / d * 12); const x = -8 + t / d * 14; atg(jon, x, -9, Math.PI / 2, Math.abs(Math.sin(T * 7)) * 1.6); animJon(jon, T, { expr: 'laugh', cheer: 1 });
    COINPOS.forEach((p, i) => { if (p[0] < x - 0.6 && i < 9) return; const c = COINS[i]; c.visible = true; c.position.set(GX + p[0], p[1] + Math.sin(T * 3 + i) * 0.15, p[2]); c.rotation.y = T * 3 + i * 0.4; });
    burst(GX + x + 0.8, 3.8, -9.5, (t % 0.45), 2.5, 20, 0.45); const ci = Math.min(3, Math.floor(t / d * 4)); overHead(coinCnt[ci], jon, 7.6, 3.4); gWord('DING!', GX + x + 1.6, 6.4, -8, t % 0.6, 0, 3.0);
    atg(tank, 2.2, 4.0, Math.PI + 0.2); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vg(x + 1, 6.4, 6), Vg(x, 4.4, -9), 48), close: rig(Vg(x + 1.4, 5.8, 1.5), Vg(x, 5.2, -9), 40) }; },
  g2_wake(t, T) { game({ hemiI: 1.1, sunI: 2.6 }); atg(jon, 4.6, -9, -Math.PI / 2 + 0.3); animJon(jon, T, { expr: 'happy' }); overHead(coinCnt[3], jon, 7.6, 3.4);
    for (let i = 0; i < 6; i++) blk(i, -14 + i * 3.2, -20 - (i % 2) * 2.5, 0.2, T, { expr: t > 0.6 + i * 0.12 ? 'angry' : 'sleep' }); if (t < 0.6) gWord('ZZZ', GX - 8, 6.0, -19, t, 0.0, 3.2);
    return { wide: rig(Vg(-4, 5.4, -6), Vg(-6, 2.6, -21), 46), close: rig(Vg(-4.6, 2.6, -14.2), Vg(-4.4, 2.0, -20), 34) }; },
  g2_blocks(t, T, d) { game({ hemiI: 1.1, sunI: 2.6 }); const k = ease(t / d); for (let i = 0; i < 8; i++) blk(i, -12 + i * 3.2, -18 + k * 8 - (i % 2) * 2.5, 0, T, { walk: 1, hop: 1, s: 1.15 });
    atg(jon, -0.8, 2, Math.PI); animJon(jon, T, { expr: 'scared' }); atg(tank, 2.8, 3.0, Math.PI - 0.2); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(Vg(1.0, 6.0, 14), Vg(0, 3.4, -10), 48), close: rig(Vg(-1.0, 3.4, -6 + k * 3), Vg(-1.0, 2.6, -16 + k * 8), 44) }; },
  g2_thing(t, T) { game({ hemiI: 1.1, sunI: 2.6 }); atg(tank, 1.0, 3.0, Math.PI); animTank(tank, T, { expr: 'meh' }); atg(jon, 0.4, 5.6, Math.PI + 0.3); animJon(jon, T, { expr: 'scared', talk: 1, scare: 0.4 });
    for (let i = 0; i < 6; i++) blk(i, -9 + i * 3.4, -8 - (i % 2) * 2, 0, T, { walk: 1, hop: 1, s: 1.15 });
    const w = rig(Vg(4.6, 5.2, 13), Vg(0.6, 4.2, 2), 44); return { wide: w, close: w, shake: w }; },
  g2_punch(t, T) { game(); const hit = t > 0.75; atg(tank, 1.0, 3.0, Math.PI); animTank(tank, T, { expr: 'angry', stand: 1, punch: hit ? 1 : 0.2 });
    if (!hit || t < 0.95) blk(0, 1.0, -0.6, 0, T, { s: 1.2 }); else burst(GX + 1.0, 2.2, -0.6, t - 0.95, 5, 60, 0.9); if (hit) gWord('POW!', GX + 1.0, 7.0, -0.8, t, 0.75, 4.0);
    for (let i = 1; i < 6; i++) blk(i, -9 + i * 3.4, -8 - (i % 2) * 2, 0, T, { expr: hit ? 'sleep' : 'angry', s: 1.15 }); atg(jon, -2.2, 6.0, Math.PI + 0.3); animJon(jon, T, { expr: hit ? 'shocked' : 'scared' });
    return { wide: rig(Vg(17, 7.0, 2.0), Vg(0.8, 4.4, 1.0), 44), close: rig(Vg(12.5, 6.0, 1.4), Vg(1.0, 4.4, 0.9), 40) }; },
  g2_points(t, T) { game(); atg(tank, 1.0, 3.0, 0.2); animTank(tank, T, { expr: 'smug', flex: 1 }); if (t > 0.1) { plus100.visible = true; const s = 3.4 * pop(t, 0.1); plus100.scale.set(s, s / 2, 1); plus100.position.set(GX + 1.0, 6.8 + t * 0.4, 3); }
    atg(jon, -2.6, 2.0, 0.6); animJon(jon, T, { expr: 'happy' });
    return { wide: rig(Vg(0, 6.0, 17), Vg(0, 5.4, 2.5), 42), close: rig(Vg(1.0, 6.4, 13.4), Vg(1.0, 6.4, 3), 36) }; },
  g2_boss(t, T) { const fl = Math.sin(T * 14) > 0; game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: fl ? 1.4 : 0.9, sunI: 2.4, exp: fl ? 1.1 : 0.95 });
    bossTxt.visible = fl || t > 1.2; const s = 6.0 * pop(t, 0.05); bossTxt.scale.set(s, s / 2, 1); bossTxt.position.set(GX, 10.5, 2);
    atg(jon, -1.4, 4, 0); animJon(jon, T, { expr: 'scared' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.05; atg(tank, 2.2, 3.0, -0.2); animTank(tank, T, { expr: 'shocked', stand: 1 });
    const w = rig(Vg(0, 7.4, 19), Vg(0, 7.4, 2), 46); return { wide: w, close: rig(Vg(-1.2, 5.6, 12.6), Vg(-1.4, 5.4, 4), 34), shake: w }; },
  g2_dragon(t, T, d) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); const k = ease(t / 1.4); dragon.visible = true; dragon.position.set(GX, 30 * (1 - k), DZ); animDragon(T, { roar: t > 1.4 ? 0.5 : 0 }); if (k > 0.98) burst(GX, 1, DZ, t - 1.4, 8, 60, 1.0);
    showCoins(T); atg(jon, -1.4, 6, Math.PI); animJon(jon, T, { expr: 'scared' }); atg(tank, 2.2, 7.4, Math.PI + 0.2); animTank(tank, T, { expr: 'scared', stand: 1 });
    return { wide: rig(Vg(1.0, 3.2, 21), Vg(0, 11, -20), 54), close: rig(Vg(5, 17, -11), Vg(0, 18, -29), 42) }; },
  g2_who(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: 0.6 + Math.sin(T * 20) * 0.3 });
    atg(jon, -1.4, 6, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); atg(tank, 2.2, 7.4, Math.PI + 0.2); animTank(tank, T, { expr: 'scared', stand: 1 });
    const w = rig(Vg(-4, 15, -13), Vg(0, 18, -29), 46); return { wide: w, close: w, shake: w }; },
  g2_point(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, {});
    atg(jon, -3.0, 6, Math.PI / 2 + 0.3); animJon(jon, T, { expr: 'scared', point: 1 }); atg(tank, 3.6, 6.6, -Math.PI / 2 + 0.2); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(Vg(0.2, 6.6, 27), Vg(0.2, 5.0, 5), 40), close: rig(Vg(0.2, 6.6, 27), Vg(0.2, 5.0, 5), 40) }; },
  g2_comment(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.2, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, {});
    atg(tank, 1.6, 4.0, 0); animTank(tank, T, { expr: 'happy', talk: 1 }); atg(jon, -2.4, 3.4, 0.3); animJon(jon, T, { expr: 'scared' });
    return { wide: rig(Vg(0, 5.0, 20), Vg(0, 8.0, -6), 48), close: rig(Vg(1.6, 4.6, 19), Vg(1.6, 3.8, 4), 32) }; },
  g2_next(t, T, d) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.0, sunI: 2.4 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: ease(t / d) }); if (t > d * 0.5) breathe(T, (t - d * 0.5) / (d * 0.5));
    atg(jon, -1.4, 6, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); atg(tank, 2.2, 7.4, Math.PI + 0.2); animTank(tank, T, { expr: 'scared', stand: 1 });
    const r = rig(Vg(1.0, 6.0, 22), Vg(0, 12.5, -24), 50); return { wide: r, close: r }; },
  // ======================= PART 3 =======================
  g3_hook(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: 0.8 }); breathe(T, 1);
    atg(jon, -1.6, 6, 0.2); animJon(jon, T, { expr: 'scared', crouch: 1 }); atg(tank, 2.2, 7.4, Math.PI + 0.2); animTank(tank, T, { expr: 'scared' });
    const w = rig(Vg(6, 6, 22), Vg(0, 8, -6), 50); return { wide: w, close: rig(Vg(-1.4, 4.4, 13), Vg(-1.6, 4.0, 6), 34), shake: w }; },
  g3_throw(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, {});
    atg(jon, -1.6, 6, Math.PI); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.armR.rotation.set(-Math.PI + Math.sin(T * 12) * 0.8, 0, -0.2);
    flyCoins.forEach((c, i) => { const k = clamp01((t - 0.3 - i * 0.12) / 0.8); if (k <= 0 || k >= 1) return; c.visible = true; c.position.set(GX - 1.6 + (i - 4) * 0.4 * k, 6 + Math.sin(k * Math.PI) * 6 + k * 11, 6 - k * 33); c.rotation.set(T * 8, T * 6, 0); });
    atg(tank, 2.2, 7.4, Math.PI + 0.2); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vg(0.4, 5.0, 19), Vg(0, 9, -10), 48), close: rig(Vg(-2.2, 5.6, -0.6), Vg(-1.6, 5.4, 6), 38) }; },
  g3_bounce(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: t > 1.6 ? 0.6 : 0 }); dragon.updateMatrixWorld(true);
    const nose = DR.head.localToWorld(V(0, 0.6, 6));
    flyCoins.forEach((c, i) => { const k = clamp01((t - i * 0.15) / 0.9); if (k <= 0 || k >= 1) return; c.visible = true; const a = (i - 4) * 0.5; c.position.set(nose.x + Math.sin(a) * k * 8, nose.y + 2 + Math.sin(k * Math.PI) * 4 - k * 12, nose.z + Math.cos(a) * k * 6); c.rotation.set(T * 8, T * 6, 0); });
    gWord('BONK!', nose.x, nose.y + 3, nose.z + 1, t, 0.05, 4.4);
    return { wide: rig(Vg(-6, 12, 6), Vg(0, 17, -14), 46), close: rig(V(nose.x - 4, nose.y + 1, nose.z + 10), V(nose.x, nose.y - 0.5, nose.z - 2), 40) }; },
  g3_idea(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, {});
    atg(jon, -1.6, 6, 0.1); animJon(jon, T, { expr: t > 0.6 ? 'happy' : 'scared' }); if (t > 0.6) { gbulb.visible = true; gbulb.position.set(GX - 1.6, 8.2 + Math.sin(T * 6) * 0.1, 6); gbulb.scale.setScalar(pop(t, 0.6)); }
    atg(tank, 2.2, 4.4, -0.3); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(Vg(0, 6.2, 17), Vg(-0.6, 5.8, 5), 42), close: rig(Vg(-1.2, 6.4, 15.5), Vg(-1.6, 6.2, 6), 36) }; },
  g3_pausebtn(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, {});
    atg(jon, -1.6, 6, 0.1); animJon(jon, T, { expr: 'smug', talk: 1 }); jon.userData.armR.rotation.set(-2.6, 0, -0.2); jon.updateMatrixWorld(true); pad.visible = true; pad.position.copy(jon.userData.armR.userData.elbow.localToWorld(V(0, -1.6, 0.3))); pad.rotation.set(Math.PI / 2 - 0.3, 0, 0);
    atg(tank, 2.2, 4.4, -0.3); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(Vg(0, 6.6, 17), Vg(-0.4, 6.4, 5), 42), close: rig(Vg(-1.2, 6.6, 15.5), Vg(-1.6, 6.4, 6), 38) }; },
  g3_freeze(t, T) { const fr = t > 0.5; game({ top: fr ? '#3949ab' : '#7a0d0d', mid: fr ? '#7986cb' : '#d84315', bot: fr ? '#c5cae9' : '#ffab91', fog: fr ? '#9fa8da' : '#ff8a65', hemiI: 1.1, sunI: fr ? 1.4 : 2.6, exp: fr ? 0.9 : 1.05 });
    dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: 0.8, frozen: fr }); breathe(T, 1, fr ? 0.37 : -1); atg(jon, -1.6, 6, 0.1); animJon(jon, T, { expr: fr ? 'happy' : 'smug' }); jon.userData.armR.rotation.set(-1.3, 0, -0.2); jon.updateMatrixWorld(true); pad.visible = true; pad.position.copy(jon.userData.armR.userData.elbow.localToWorld(V(0, -1.3, 0.3))); pad.rotation.set(0.3, 0, 0);
    if (fr) { pausedTxt.visible = true; const s = 6 * pop(t, 0.5); pausedTxt.scale.set(s, s / 2, 1); pausedTxt.position.set(GX, 13, 0); pauseIcon.visible = true; pauseIcon.position.set(GX, 16.6, 0); }
    atg(tank, 2.2, 4.4, -0.3); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(Vg(0.6, 6, 22), Vg(0, 10, -6), 50), close: rig(Vg(-1.6, 5.2, 11.8), Vg(-1.6, 4.4, 6), 34) }; },
  g3_except(t, T) { game({ top: '#3949ab', mid: '#7986cb', bot: '#c5cae9', fog: '#9fa8da', hemiI: 1.1, sunI: 1.4, exp: 0.9 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: 0.8, frozen: true }); breathe(T, 1, 0.37);
    atg(jon, -2.4, 6, Math.PI / 2 - 0.3); animJon(jon, T, { expr: 'happy' }); atg(tank, 2.0, 5.4, -Math.PI / 2 + 0.3); animTank(tank, T, { expr: 'smug' }); pausedTxt.visible = true; pausedTxt.scale.set(6, 3, 1); pausedTxt.position.set(GX, 13, 0);
    return { wide: rig(Vg(-0.2, 6.4, 24), Vg(-0.2, 5.6, 5), 38), close: rig(Vg(-0.2, 6.4, 24), Vg(-0.2, 5.6, 5), 38) }; },
  g3_walk(t, T) { game({ top: '#3949ab', mid: '#7986cb', bot: '#c5cae9', fog: '#9fa8da', hemiI: 1.1, sunI: 1.4, exp: 0.9 }); dragon.visible = true; dragon.position.set(GX, 0, DZ); animDragon(T, { roar: 0.8, frozen: true }); breathe(T, 1, 0.37);
    const x = 6 + t * 3; atg(jon, x, -22, Math.PI / 2 - 0.5, 0); animJon(jon, T, { expr: 'smug', walk: 1 }); atg(tank, x - 2.6, -19.6, Math.PI / 2 - 0.5); animTank(tank, T, { expr: 'smug', walk: 1 });
    return { wide: rig(Vg(x + 6, 7, 2), Vg(x - 4, 9, -26), 52), close: rig(Vg(x + 6, 5.6, -14), Vg(x, 4.6, -22), 40) }; },
  g3_door(t, T) { game({ top: '#3949ab', mid: '#7986cb', bot: '#c5cae9', fog: '#9fa8da', hemiI: 1.2, sunI: 1.6, exp: 0.95 }); const d = exitDoor.position;
    at(jon, d.x - 3.0, d.z + 9, Math.PI - 0.5); animJon(jon, T, { expr: t > 0.9 ? 'shocked' : 'happy' }); at(tank, d.x + 1.8, d.z + 10, Math.PI - 0.5); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(d.x - 7, 7.5, d.z + 22), V(d.x, 6.5, d.z), 42), close: rig(V(d.x - 1.6, 7.8, d.z + 6.8), V(d.x, 7.8, d.z + 1.2), 34) }; },
  g3_count(t, T) { game({ top: '#3949ab', mid: '#7986cb', bot: '#c5cae9', fog: '#9fa8da', hemiI: 1.2, sunI: 1.6, exp: 0.95 }); const d = exitDoor.position;
    at(jon, d.x - 3.0, d.z + 9, 0.2); animJon(jon, T, { expr: t > 1.2 ? 'sad' : 'happy' }); overHead(cntA, jon, 7.8, 3.4); at(tank, d.x + 1.8, d.z + 10, -0.3); animTank(tank, T, { expr: t > 1.6 ? 'laugh' : 'meh', laugh: t > 1.6 ? 1 : 0 });
    return { wide: rig(V(d.x - 0.6, 6.2, d.z + 25), V(d.x - 0.6, 5.6, d.z + 9), 40), close: rig(V(d.x - 2.6, 6.6, d.z + 18.5), V(d.x - 3.0, 6.4, d.z + 9), 38) }; },
  g3_unpause(t, T) { game({ top: '#7a0d0d', mid: '#d84315', bot: '#ffab91', fog: '#ff8a65', hemiI: 1.1, sunI: 2.6 }); const d = exitDoor.position; dragon.visible = true; dragon.position.set(d.x - 10, 0, d.z - 14); dragon.rotation.y = 0.9; animDragon(T, { roar: 0.9 });
    at(jon, d.x - 3.0, d.z + 9, -0.9); animJon(jon, T, { expr: 'scared', scare: 1 }); at(tank, d.x + 1.8, d.z + 10, -0.9); animTank(tank, T, { expr: 'shocked', stand: 1 });
    const w = rig(V(d.x + 8, 6, d.z + 22), V(d.x - 6, 12, d.z - 4), 50); return { wide: w, close: w, shake: w }; },
  g3_spin(t, T, d) { game({ hemiI: 1.3, sunI: 3.0 }); const piv = Vg(4, 0, -4); atg(tank, 4, -4, 0); animTank(tank, T, { expr: 'smug', stand: 1 }); tank.userData.armL.rotation.set(-1.6, 0, 0.2); tank.userData.armR.rotation.set(-1.6, 0, -0.2);
    const ang = T * 7; dragon.visible = true; dragon.scale.setScalar(0.8); dragon.rotation.set(0, ang + Math.PI / 2, 0); const r = 10; dragon.position.set(piv.x + Math.cos(ang) * r, 3, piv.z - Math.sin(ang) * r); animDragon(T, { roar: 0.9, flap: 2 });
    tank.rotation.y = ang - Math.PI / 2; atg(jon, -12, 12, 0.6); animJon(jon, T, { expr: 'shocked' });
    const w = rig(Vg(0, 17, 19), Vg(4, 3, -4), 48); return { wide: w, close: rig(Vg(1, 13, 15), Vg(4, 4, -4), 46), shake: w }; },
  g3_coin(t, T) { game({ hemiI: 1.3, sunI: 3.0 }); poof(GX + 4, 6, -14, t, 8); burst(GX + 4, 6, -14, t, 8, 70, 1.2); bigCoin.visible = t > 0.15; const k = ease(clamp01((t - 0.15) / 0.8)); bigCoin.position.set(GX + 4, 14 - k * 7, -14); bigCoin.rotation.set(0, T * 3, 0); bigCoin.scale.setScalar(pop(t, 0.15));
    atg(tank, 1.0, -4, 0.1); animTank(tank, T, { expr: 'smug', flex: 1 }); atg(jon, -3.6, 0, 0.3); animJon(jon, T, { expr: 'shocked' });
    return { wide: rig(Vg(0, 6, 20), Vg(1.6, 6.6, -8), 46), close: rig(Vg(3, 7.5, 9), Vg(4, 7.5, -14), 40) }; },
  g3_open(t, T) { game({ hemiI: 1.3, sunI: 3.0 }); const d = exitDoor.position; const k = clamp01((t - 0.6) / 0.8); doorPanel.rotation.y = -k * 1.8; doorPortal.material.opacity = k; doorPortal.rotation.z = -T * 2; priceSign.visible = k < 0.2;
    at(jon, d.x - 3.0, d.z + 9, Math.PI - 0.5); animJon(jon, T, { expr: 'laugh', flex: 1 }); overHead(cntB, jon, 8.2, 3.4); at(tank, d.x + 1.8, d.z + 10, Math.PI - 0.5); animTank(tank, T, { expr: 'happy' });
    if (k > 0) burst(d.x, 5, d.z + 1, t - 0.6, 5, 50, 0.9);
    return { wide: rig(V(d.x - 8, 7.0, d.z + 23), V(d.x - 1, 6.0, d.z + 2), 44), close: rig(V(d.x - 2.0, 7.2, d.z + 17), V(d.x - 2.8, 7.4, d.z + 9), 36) }; },
  g3_home(t, T, d) { roomOn(T, 'win'); const k = clamp01(t / 0.45); const fall = (1 - k) * 6; const [x, z] = seatL(); const [x2, z2] = seatR();
    ath(jon, x, z, Math.PI, fall); if (k < 1) animJon(jon, T, { expr: 'shocked', scare: 1 }); else SIT(jon, T, { expr: 'shocked' }); ath(tank, x2, z2 - 0.2, Math.PI, 1.5 + fall); animTank(tank, T, { expr: 'shocked', stand: 1 });
    if (k >= 1) gWord('BOING!', HX, 8.4, 0, t, 0.45, 4.0);
    return { wide: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50), close: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50) }; },
  g3_told(t, T) { roomOn(T, 'win'); const [x, z] = seatL(); const [x2, z2] = seatR(); ath(jon, x, z, Math.PI, 1.8); animJon(jon, T, { expr: 'laugh', flex: 1, talk: 1 }); ath(tank, x2, z2 - 0.2, Math.PI, 1.5); animTank(tank, T, { expr: 'meh', stand: 1 });
    return { wide: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50), close: rig(Vh(-1.4, 6.4, -6.0), Vh(-1.9, 6.3, 1), 38) }; },
  g3_iwon(t, T) { roomOn(T, 'win'); const [x, z] = seatL(); const [x2, z2] = seatR(); ath(jon, x, z, Math.PI, 1.8); animJon(jon, T, { expr: 'laugh', cheer: 1 }); ath(tank, x2, z2 - 0.2, Math.PI, 1.5); animTank(tank, T, { expr: 'meh', talk: 1, stand: 1 });
    return { wide: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50), close: rig(Vh(2.4, 7.6, -9.2), Vh(1.9, 7.2, 0), 32) }; },
  g3_level2(t, T) { const on = t > 0.4; roomOn(T, on ? 'lvl2' : 'off', 6); if (!on) tvLight.intensity = 0; const [x, z] = seatL(); const [x2, z2] = seatR(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: on ? 'scared' : 'happyclosed' }); ath(tank, x2, z2 - 0.2, Math.PI, 1.5); animTank(tank, T, { expr: on ? 'shocked' : 'happy', stand: 1 });
    return { wide: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50), close: rig(Vh(0, TVY, -1.6), Vh(0, TVY, RZB), 50) }; },
  g3_comment(t, T) { roomOn(T, 'lvl2', 6); const [x2, z2] = seatR(); ath(tank, x2, z2 - 0.2, Math.PI, 1.5); animTank(tank, T, { expr: 'happy', talk: 1, stand: 1 }); ath(jon, -1.4, 3.2, Math.PI, 0); animJon(jon, T, { expr: 'scared', crouch: 1 });
    return { wide: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50), close: rig(Vh(2.4, 7.6, -9.2), Vh(1.9, 7.2, 0), 34) }; },
  g3_end(t, T) { roomOn(T, 'lvl2', 6); const [x2, z2] = seatR(); ath(tank, x2, z2 - 0.2, Math.PI, 1.5); animTank(tank, T, { expr: 'smug', flex: 1 }); const [x, z] = seatL(); ath(jon, x, z, Math.PI); SIT(jon, T, { expr: 'scared' }); gameArms(jon, T); holdPad(jon);
    return { wide: rig(Vh(0, 11, -9.4), Vh(0, 3.2, 1), 50), close: rig(Vh(2.4, 7.4, -9.2), Vh(1.9, 7.0, 0), 40) }; },
};
