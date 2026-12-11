// ===== JON & TANK long video: "A Night in the Haunted School" (16:9)
const CLX = -80, CFX = -160, GYX = -240;
const HWS = new THREE.Group(); scene.add(HWS);
const night = (x = 0, z = 0, o = {}) => env({ x, z, sunC: '#7d93d6', sunI: 0.3, hemiI: 0.32, exp: 1.15, top: '#05081a', mid: '#0e1636', bot: '#1b1a33', fog: '#0b1020', fogN: 18, fogF: 90, sunOff: [-20, 30, 10], ...o });
const dayIn = (x = 0, z = 0, o = {}) => env({ x, z, sunI: 1.6, hemiI: 1.5, exp: 1.08, sunOff: [-6, 40, 8], fog: '#f1e7cf', fogN: 60, fogF: 160, ...o });
// hallway ceiling lights (switch off at night)
const hallLamps = []; JT.traverse(o => { if (o.material && o.material.emissiveIntensity === 1.2) hallLamps.push(o); });
const lampsOn = (on) => hallLamps.forEach(o => o.material.emissiveIntensity = on ? 1.2 : 0.02);
// flashlight
const flash = new THREE.SpotLight('#fff3d6', 0, 45, 0.42, 0.55, 1.2); flash.castShadow = false; scene.add(flash); scene.add(flash.target);
const torch = new THREE.Group(); scene.add(torch); Cy(0.14, 0.14, 0.7, M('#212121', { metalness: 0.5 }), 0, 0, 0, torch, 10).rotation.x = Math.PI / 2;
function flashOn(who = jon, power = 80) { who.updateMatrixWorld(true); const el = who.userData.armR.userData.elbow; const p = el.localToWorld(V(0, -1.2, 0.5)); const tg = el.localToWorld(V(0, -1.2, 12));
  torch.visible = true; torch.position.copy(p); torch.lookAt(tg); flash.position.copy(p); flash.target.position.copy(tg); flash.intensity = power; }
// ---------------------------------------------------------------- locker doors (open by themselves)
const doors = [];
{ const dm = M('#ffffff', { map: canvasTex(128, 256, (g) => { g.fillStyle = '#2f6fbf'; g.fillRect(0, 0, 128, 256); g.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 0; i < 5; i++) g.fillRect(34, 26 + i * 10, 60, 4); g.fillStyle = '#d9d9d9'; g.fillRect(14, 120, 10, 26); }), roughness: 0.4, metalness: 0.2 });
  for (const s of [-1, 1]) for (let z = -15.5; z < 18; z += 2.9) { if (s < 0 && z > -2.5 && z < 3.5) continue; const hinge = new THREE.Group(); hinge.position.set(s * (HW - 0.72), 0.4, z - 0.66); HWS.add(hinge);
    const d = rbox(0.06, 5.0, 1.3, dm, 0.02); d.position.set(0, 2.6, 0.65); hinge.add(d); hinge.userData.s = s; doors.push(hinge); } }
const trash = new THREE.Group(); HWS.add(trash); Cy(0.7, 0.6, 1.8, M('#78909c', { metalness: 0.4, roughness: 0.4 }), 0, 0.9, 0, trash, 18); Cy(0.75, 0.75, 0.12, M('#546e7a', { metalness: 0.4 }), 0, 1.85, 0, trash, 18);
const puddle = new THREE.Mesh(new THREE.CircleGeometry(2.2, 28), M('#bfe6ff', { roughness: 0.02, metalness: 0.6, transparent: true, opacity: 0.6 })); puddle.rotation.x = -Math.PI / 2; puddle.position.set(0, 0.03, 6); HWS.add(puddle);
// ---------------------------------------------------------------- people + ghosts
const kidA = makeRbx({ skin: '#8d5a3b', shirt: '#ff9800', shirtStyle: 'star', pants: '#3949ab', hair: '#3b2412', hairStyle: 'curly', face: { lashes: true } }); kidA.scale.setScalar(0.9); scene.add(kidA);
const kidB = makeRbx({ shirt: '#26a69a', shirtStyle: 'stripes', pants: '#424242', hair: '#e0b25c', hairStyle: 'cap', hatColor: '#e53935', face: { freckles: true } }); kidB.scale.setScalar(0.9); scene.add(kidB);
const janOpts = { shirt: '#607d8b', shirtStyle: 'uniform', pants: '#455a64', hairStyle: 'cap', hatColor: '#37474f', sleeves: 'long', face: { mustache: true } };
const realJan = makeRbx(janOpts); scene.add(realJan);
const gJan = makeRbx(janOpts), gTeach = makeRbx({ shirt: '#8e24aa', shirtStyle: 'suit', pants: '#4a148c', hair: '#bdbdbd', hairStyle: 'bun', sleeves: 'long', face: { glasses: true, lashes: true } }),
  gLunch = makeRbx({ skin: '#c68642', shirt: '#e0e0e0', shirtStyle: 'apron', pants: '#616161', hairStyle: 'chef', face: { lashes: true } });
const GHOSTS = [gJan, gTeach, gLunch];
GHOSTS.forEach(g => { const gm = new THREE.MeshStandardMaterial({ color: '#e3f7ff', emissive: '#7fd7ff', emissiveIntensity: 0.55, transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.4 });
  g.traverse(o => { if (o.isMesh && !o.userData.set) { o.material = gm; o.castShadow = false; } }); g.userData.gm = gm; g.userData.face.material.opacity = 0.9;
  const gl = new THREE.PointLight('#8fdcff', 6, 12); gl.position.y = 4; g.add(gl); g.userData.glow = gl; scene.add(g); });
function ghost(g, x, z, ry, T, o = {}, fade = 1) { g.visible = fade > 0.01; g.position.set(x, 0.6 + Math.sin(T * 2 + x) * 0.25, z); g.rotation.set(0, ry, 0); animRbx(g, T, o);
  g.userData.legL.rotation.x = 0.25; g.userData.legR.rotation.x = -0.15; g.userData.gm.opacity = 0.6 * fade; g.userData.face.material.opacity = 0.9 * fade; g.userData.glow.intensity = 6 * fade; g.userData.face.visible = !o.noFace; }
const mop = new THREE.Group(); scene.add(mop); { Cy(0.07, 0.07, 4.2, M('#a1887f'), 0, -2.1, 0, mop, 8); R(1.4, 0.3, 0.6, M('#e0f7fa', { transparent: true, opacity: 0.7, emissive: '#7fd7ff', emissiveIntensity: 0.4 }), 0, -4.2, 0, mop, 0.1); }
function holdMop(g, T) { mop.visible = true; g.updateMatrixWorld(true); const p = g.userData.armR.userData ? null : null; const h = g.userData.armR.localToWorld(V(0, -1.8, 0.3)); mop.position.copy(h); mop.rotation.set(0.35, g.rotation.y, Math.sin(T * 3) * 0.35); }
const keys = new THREE.Group(); scene.add(keys); { const km = M('#ffd54f', { metalness: 0.8, roughness: 0.3 }); mesh(new THREE.TorusGeometry(0.25, 0.05, 8, 16), km).position.set(0, 0, 0); keys.add(mesh(new THREE.TorusGeometry(0.25, 0.05, 8, 16), km)); for (let i = 0; i < 3; i++) R(0.08, 0.5, 0.03, km, -0.15 + i * 0.15, -0.4, 0, keys, 0.02); }
// ---------------------------------------------------------------- classroom
function roomBox(x0, w, d, h, wallM, floorM, z0 = 0) { const g = new THREE.Group(); g.position.set(x0, 0, z0); HWS.add(g);
  B(w, 0.2, d, floorM, 0, -0.1, 0, g); B(w, h, 0.4, wallM, 0, h / 2, -d / 2, g); B(w, h, 0.4, wallM, 0, h / 2, d / 2, g); for (const s of [-1, 1]) B(0.4, h, d, wallM, s * w / 2, h / 2, 0, g);
  const c = B(w, 0.3, d, M('#2b2b33'), 0, h, 0, g); c.castShadow = false; return g; }
const classWall = M('#ffffff', { map: canvasTex(256, 256, (g) => { g.fillStyle = '#d8e4c8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#b8c7a5'; g.fillRect(0, 200, 256, 56); }, [4, 1]) });
const woodFloor = M('#ffffff', { map: TX.wood, roughness: 0.55 });
const classroom = roomBox(CLX, 26, 24, 10, classWall, woodFloor, 0);
const boardCv = document.createElement('canvas'); boardCv.width = 1024; boardCv.height = 384; const boardTex = new THREE.CanvasTexture(boardCv); boardTex.colorSpace = THREE.SRGBColorSpace;
const board = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.4), M('#ffffff', { map: boardTex, roughness: 0.9 })); board.position.set(CLX, 5.6, -11.75); HWS.add(board);
R(9.6, 0.25, 0.4, M('#8d6e63'), CLX, 3.8, -11.6, HWS, 0.05);
let boardKey = ''; function boardText(txt, prog = 1, color = '#f5f5f5') { const k = txt + Math.round(prog * 40); if (k === boardKey) return; boardKey = k; const g = boardCv.getContext('2d');
  g.fillStyle = '#1f3d2b'; g.fillRect(0, 0, 1024, 384); g.strokeStyle = '#6d4c41'; g.lineWidth = 18; g.strokeRect(0, 0, 1024, 384);
  const n = Math.round(txt.length * clamp01(prog)); g.font = 'bold 190px DejaVu Sans, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = color; const full = g.measureText(txt).width; g.fillText(txt.slice(0, n), 512 - full / 2, 200); boardTex.needsUpdate = true; }
boardText('');
const desks = []; { const tm = M('#c8a27a', { roughness: 0.6 }), lm = M('#616161', { metalness: 0.5, roughness: 0.4 }), cm = M('#1e88e5');
  for (const dx of [-6, 0, 6]) for (const dz of [-3, 2, 7]) { const d = new THREE.Group(); d.position.set(CLX + dx, 0, dz); HWS.add(d); R(2.4, 0.15, 1.5, tm, 0, 2.5, 0, d, 0.05);
    for (const [lx, lz] of [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]]) Cy(0.06, 0.06, 2.45, lm, lx, 1.25, lz, d, 6);
    R(1.3, 0.12, 1.2, cm, 0, 1.6, 1.5, d, 0.05); R(1.3, 1.2, 0.12, cm, 0, 2.2, 2.1, d, 0.05); d.userData.p0 = d.position.clone(); desks.push(d); } }
const tDesk = R(5, 2.4, 2, M('#8d6e63'), CLX, 1.2, -8, HWS, 0.08);
for (const z of [-6, 2]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#7c95d6' })); w.position.set(CLX - 12.75, 6, z); w.rotation.y = Math.PI / 2; HWS.add(w); }
const classMoon = new THREE.PointLight('#8fa7ff', 18, 40); classMoon.position.set(CLX - 9, 8, -2); scene.add(classMoon);
// ---------------------------------------------------------------- cafeteria
const cafeWall = M('#ffffff', { map: canvasTex(256, 256, (g) => { g.fillStyle = '#f3e1c8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e57373'; g.fillRect(0, 180, 256, 14); }, [5, 1]) });
const cafeFloor = M('#ffffff', { map: canvasTex(128, 128, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? '#d7ccc8' : '#8d6e63'; g.fillRect(x * 64, y * 64, 64, 64); } }, [12, 10]), roughness: 0.4 });
roomBox(CFX, 34, 28, 10, cafeWall, cafeFloor, 0);
R(16, 3.0, 1.8, M('#b0bec5', { metalness: 0.5, roughness: 0.3 }), CFX, 1.5, -9.2, HWS, 0.06); R(16, 0.2, 2.0, M('#cfd8dc', { metalness: 0.6, roughness: 0.2 }), CFX, 3.05, -9.2, HWS, 0.04);
for (const tx of [-9, 9]) for (const tz of [0, 7]) { R(8, 0.3, 2.6, M('#ff8a65'), CFX + tx, 2.4, tz, HWS, 0.06); for (const s of [-1, 1]) R(8, 0.25, 0.9, M('#5d4037'), CFX + tx, 1.4, tz + s * 2.0, HWS, 0.05); for (const lx of [-3.4, 3.4]) Cy(0.12, 0.12, 2.3, M('#616161'), CFX + tx + lx, 1.15, tz, HWS, 6); }
const tray = R(1.6, 0.12, 1.1, M('#90a4ae'), CFX + 0.8, 3.2, -8.8, HWS, 0.04);
const cafeLight = new THREE.PointLight('#bfe3ff', 0, 30); cafeLight.position.set(CFX, 8, -6); scene.add(cafeLight);
// blobs with eyes (mystery meat, jelly monster, mini jellies)
function eyesOn(parent, r, sep = 0.35, size = 0.16, y = 0.25) { for (const s of [-1, 1]) { const w = Sp(size, M('#ffffff'), s * sep * r, y * r, r * 0.92, parent, 10); Sp(size * 0.55, M('#111'), s * sep * r, y * r, r * 0.92 + size * 0.6, parent, 8); } }
const meat = new THREE.Group(); scene.add(meat); { const m = Sp(0.5, M('#7b4a2e', { roughness: 0.5 }), 0, 0.35, 0, meat, 14); m.scale.set(1.3, 0.7, 1.1); eyesOn(meat, 0.55, 0.4, 0.13, 1.0); }
const jellyM = M('#5be36a', { roughness: 0.15, transparent: true, opacity: 0.82, emissive: '#2db84a', emissiveIntensity: 0.35 });
const jelly = new THREE.Group(); scene.add(jelly);
{ for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; const b = mesh(new THREE.SphereGeometry(0.9, 18, 14), jellyM); b.position.set(Math.cos(a) * 0.8, 0.9 + (i % 2) * 0.4, Math.sin(a) * 0.6); jelly.add(b); }
  Sp(1.3, jellyM, 0, 1.6, 0, jelly, 20); Sp(1.0, jellyM, 0, 2.7, 0, jelly, 18); eyesOn(jelly, 1.05, 0.38, 0.26, 2.65 / 1.05);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.45, 20, 0, Math.PI), M('#1b5e20')); mouth.rotation.z = Math.PI; mouth.position.set(0, 2.3, 1.0); jelly.add(mouth);
  [[0.5, 1.2, 0.9, '#ff7043'], [-0.6, 0.7, 0.85, '#fff176'], [0.2, 2.0, 0.85, '#8d6e63']].forEach(([x, y, z, c]) => R(0.35, 0.35, 0.35, M(c), x, y, z, jelly, 0.08)); }
const minis = []; for (let i = 0; i < 24; i++) { const g = new THREE.Group(); scene.add(g); const b = Sp(0.4, jellyM, 0, 0.4, 0, g, 12); b.scale.y = 0.85; eyesOn(g, 0.42, 0.4, 0.1, 0.9); minis.push(g); }
// ---------------------------------------------------------------- gym
const gymWall = M('#ffffff', { map: canvasTex(256, 256, (g) => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#1565c0'; g.fillRect(0, 170, 256, 30); }, [6, 1]) });
const gymFloor = M('#ffffff', { map: canvasTex(512, 512, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#d9a35b' : '#cf9a52'; g.fillRect(0, i * 32, 512, 32); } g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 70, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, 256); g.lineTo(512, 256); g.stroke(); g.strokeStyle = '#e53935'; g.strokeRect(150, 0, 212, 120); }), roughness: 0.4 });
const gym = roomBox(GYX, 42, 36, 16, gymWall, gymFloor, 0);
const gymWins = []; for (let i = -2; i <= 2; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), new THREE.MeshBasicMaterial({ color: '#2a3a7a' })); w.position.set(GYX + 20.75, 12, i * 6.5); w.rotation.y = -Math.PI / 2; HWS.add(w); gymWins.push(w); }
for (let i = 0; i < 4; i++) R(3 + i * 0.01, 0.9, 30, M('#90a4ae'), GYX - 19 + i * 1.6, 0.45 + i * 0.9, 0, HWS, 0.05);
const hoop = new THREE.Group(); hoop.position.set(GYX, 0, -16.6); HWS.add(hoop);
{ Cy(0.25, 0.25, 9, M('#455a64', { metalness: 0.6 }), 0, 4.5, -1, hoop, 10); R(5, 3.2, 0.25, M('#ffffff'), 0, 10.6, 0, hoop, 0.05); R(1.8, 1.3, 0.27, M('#e53935'), 0, 10.2, 0, hoop, 0.03);
  const rim = mesh(new THREE.TorusGeometry(0.9, 0.07, 8, 24), M('#ff6d00', { metalness: 0.5 })); rim.rotation.x = Math.PI / 2; rim.position.set(0, 9.5, 1.1); hoop.add(rim);
  const net = mesh(new THREE.CylinderGeometry(0.9, 0.55, 1.2, 14, 1, true), new THREE.MeshStandardMaterial({ color: '#ffffff', wireframe: true })); net.position.set(0, 8.9, 1.1); hoop.add(net); }
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 16), M('#ffffff', { map: canvasTex(256, 128, (g) => { g.fillStyle = '#ef6c00'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#212121'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 64); g.lineTo(256, 64); g.moveTo(128, 0); g.lineTo(128, 128); g.moveTo(64, 0); g.quadraticCurveTo(90, 64, 64, 128); g.moveTo(192, 0); g.quadraticCurveTo(166, 64, 192, 128); g.stroke(); }) })); ball.castShadow = true; scene.add(ball);
const gymLight = new THREE.PointLight('#9fd0ff', 0, 60); gymLight.position.set(GYX, 12, 0); scene.add(gymLight);
const ghostHand = new THREE.Group(); scene.add(ghostHand);
const HDYN = [kidA, kidB, realJan, gJan, gTeach, gLunch, mop, keys, meat, jelly, ball, torch, ghostHand, ...minis];
function resetR() {
  sign.visible = false; HDYN.forEach(o => o.visible = false); flash.intensity = 0; lampsOn(true); classMoon.intensity = 0; cafeLight.intensity = 0; gymLight.intensity = 0;
  doors.forEach(d => d.rotation.set(0, 0, 0)); trash.visible = false; puddle.visible = false; desks.forEach(d => { d.position.copy(d.userData.p0); d.rotation.set(0, 0, 0); });
  jon.scale.setScalar(1); jon.userData.body.position.y = 0; hoop.position.set(GYX, 0, -16.6); hoop.rotation.set(0, 0, 0); jelly.scale.setScalar(1); gymWins.forEach(w => w.material.color.set('#2a3a7a'));
}
const nightHall = () => { night(0, 0); lampsOn(false); };
const atg = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); return o; };
function lockersOpen(t, t0 = 0, spread = 0.8) { doors.forEach((d, i) => { const k = ease((t - t0 - hash(i) * spread) / 0.25); d.rotation.y = d.userData.s * -1.7 * k + (k > 0.99 ? Math.sin(t * 7 + i) * 0.05 : 0); }); }

const SHOTSH = {
  // ---------------- day hallway
  h_hook(t, T) { nightHall(); atg(jon, 0, ZB + 12, 0); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.body.position.x = Math.sin(T * 50) * 0.05; jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 60); ghost(gJan, 0.6, ZB + 6.5, 0, T, { expr: 'meh', noFace: true }); holdMop(gJan, T);
    atg(tank, 3.4, ZB + 8, -0.25); animTank(tank, T, { expr: 'smug' });
    const w = rig(V(0.8, 5.2, ZB + 24), V(0.6, 4.4, ZB + 9), 36); return { wide: w, close: rig(V(0.2, 5.4, ZB + 19), V(0.2, 5, ZB + 11), 28), shake: w }; },
  h_day(t, T, d) { const k = ease(t / d); atg(jon, -1.2, 2, 0.3); animJon(jon, T, { expr: 'happy' }); atg(kidA, 1.6, 1.2, -0.7); animRbx(kidA, T, { expr: 'smug' }); atg(kidB, 3.4, 2.6, -0.9); animRbx(kidB, T, { expr: 'happy' });
    atg(tank, -4.4, -2.0, 0.6); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V(0, 6.5 - k, 18 - k * 3), V(0, 4, 0), 40), close: rig(V(0, 5.6, 13), V(0, 4.2, 1), 36) }; },
  h_bet(t, T) { atg(jon, -1.2, 2, 0.6); animJon(jon, T, { expr: 'meh' }); atg(kidA, 1.6, 1.2, -0.9); animRbx(kidA, T, { expr: 'smug', talk: 1, point: 1 }); atg(kidB, 3.4, 2.6, -0.9); animRbx(kidB, T, { expr: 'scared' });
    atg(tank, -4.4, -2.0, 0.6); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(-0.5, 5.2, 12), V(1.2, 4.2, 1.5), 36), close: rig(V(-1.0, 4.8, 8.5), V(1.6, 4.4, 1.2), 28) }; },
  h_brave(t, T) { atg(jon, -1.2, 2, 0.4); animJon(jon, T, { expr: 'smug', talk: 1, flex: 1 }); atg(kidA, 1.6, 1.2, -0.9); animRbx(kidA, T, { expr: 'meh' }); atg(kidB, 3.4, 2.6, -0.9); animRbx(kidB, T, { expr: 'laugh' });
    atg(tank, -4.4, -2.0, 0.6); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(0.6, 5.4, 12), V(0, 4.4, 1.5), 36), close: rig(V(0.4, 5.6, 8.5), V(-1.0, 5.0, 2), 30) }; },
  h_list(t, T) { atg(jon, -1.2, 2, 0.4); animJon(jon, T, { expr: t > 1.2 ? 'scared' : 'smug', flex: t < 1.2 ? 1 : 0 }); if (t > 1.2) jon.position.x += Math.sin(T * 60) * 0.06; atg(kidA, 1.6, 1.2, -0.9); animRbx(kidA, T, { expr: 'laugh' }); atg(kidB, 3.4, 2.6, -0.9); animRbx(kidB, T, { expr: 'laugh', cheer: 1 });
    atg(tank, -4.4, -2.0, 0.6); animTank(tank, T, { expr: 'smug', talk: 1 });
    return { wide: rig(V(-0.4, 5.2, 13), V(-0.8, 4.0, 0.5), 38), close: rig(V(-0.6, 5.2, 14), V(-0.6, 4.4, 1.2), 30) }; },
  h_locker(t, T) { const d = doors.find(x => x.userData.s < 0 && Math.abs(x.position.z + 6.6) < 1.5) || doors[1]; d.rotation.y = 1.2 - Math.min(t, 1) * 0.5;
    atg(jon, -HW + 1.2, d.position.z + 0.66, Math.PI / 2 - 0.2); jon.scale.set(0.62, 1, 1); animJon(jon, T, { expr: 'angry', scare: 0.4 });
    atg(tank, 3.8, d.position.z + 2.4, -1.4); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(2.0, 5.2, d.position.z + 9), V(-3.6, 4.0, d.position.z), 40), close: rig(V(0.2, 5.4, d.position.z + 5.2), V(-4.6, 4.8, d.position.z + 0.6), 34) }; },
  h_trash(t, T) { trash.visible = true; trash.position.set(3.2, 0, -1.4); trash.scale.setScalar(1.2); atg(tank, 3.6, -5.6, -0.15); animTank(tank, T, { expr: t > 1.2 ? 'smug' : 'happy' });
    const d = doors.find(x => x.userData.s < 0 && Math.abs(x.position.z + 6.6) < 1.5) || doors[1]; d.rotation.y = 0.7; atg(jon, -HW + 1.2, d.position.z + 0.66, Math.PI / 2 - 0.2); jon.scale.set(0.62, 1, 1); animJon(jon, T, { expr: 'angry' });
    return { wide: rig(V(0.4, 5.0, 9), V(1.2, 3.2, -3.6), 40), close: rig(V(2.2, 4.0, 4.5), V(3.4, 3.0, -2.5), 32) }; },
  h_lightsoff(t, T, d) { const off = t > d * 0.45; if (off) { nightHall(); } atg(realJan, 0.5, ZB + 5, Math.PI); animRbx(realJan, T, { expr: 'meh', walk: off ? 0 : 1 }); keys.visible = true; realJan.updateMatrixWorld(true); keys.position.copy(realJan.userData.armR.localToWorld(V(0, -2.0, 0.3)));
    if (off) realJan.visible = false;
    return { wide: rig(V(0, 6, 18), V(0, 4.2, ZB + 4), 40), close: rig(V(0, 6, 18), V(0, 4.2, ZB + 4), 40) }; },
  // ---------------- night hallway
  h_dark1(t, T) { nightHall(); atg(jon, 0, 2, 0); animJon(jon, T, { expr: 'smug', talk: 1 }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 70); atg(tank, 3.0, -1.6, -0.35); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(0.6, 5.2, 12.5), V(0.6, 4.2, 0.5), 38), close: rig(V(0.2, 5.4, 8.5), V(0, 5.0, 2), 30) }; },
  h_lockers(t, T, d) { nightHall(); lockersOpen(t, d * 0.45); atg(jon, -0.8, 6, Math.PI); animJon(jon, T, { expr: t > d * 0.5 ? 'scared' : 'happy', scare: t > d * 0.5 ? 1 : 0 }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 90);
    atg(tank, 2.2, 7.2, Math.PI); animTank(tank, T, { expr: 'shocked', scare: t > d * 0.5 ? 1 : 0 });
    const w = rig(V(0.4, 5.8, 15), V(0, 3.8, -8), 44); return { wide: w, close: rig(V(0.4, 5.8, 13), V(0, 3.8, -8), 40), shake: w }; },
  h_scream(t, T) { nightHall(); lockersOpen(10); atg(jon, 0, 2, 0); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.body.position.x = Math.sin(T * 50) * 0.06; jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 50);
    const w = rig(V(0, 5.2, 9), V(0, 5.0, 1.5), 30); return { wide: w, close: w, shake: w }; },
  h_wind(t, T) { nightHall(); doors.forEach((d, i) => d.rotation.y = d.userData.s * -(1.0 + Math.sin(T * 1.5 + i) * 0.5)); atg(jon, -0.8, 2, 0.2); animJon(jon, T, { expr: 'scared' }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 60);
    atg(tank, 2.8, -1.4, -0.4); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(0.4, 5.4, 13), V(0.4, 4.2, 0), 40), close: rig(V(3.6, 4.0, 7), V(1.8, 3.0, 1.4), 32) }; },
  h_tail(t, T) { nightHall(); lockersOpen(10); atg(tank, 1.6, -1.0, -1.45); animTank(tank, T, { expr: 'meh', walk: 0.6 }); atg(jon, 4.4, -1.4, -1.3); animJon(jon, T, { expr: 'scared', crouch: 0.5 }); jon.userData.armR.rotation.set(-1.4, 0, 0); jon.userData.armL.rotation.set(-1.4, 0, 0);
    return { wide: rig(V(1.6, 5.0, 13), V(1.6, 3.4, -1), 38), close: rig(V(3.4, 4.4, 8), V(3.6, 3.6, -1.2), 32) }; },
  h_hum(t, T, d) { nightHall(); lockersOpen(10); const k = ease(t / d); atg(jon, -0.8, 6, Math.PI); animJon(jon, T, { expr: 'scared' }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 70); atg(tank, 2.2, 7.4, Math.PI); animTank(tank, T, { expr: 'scared' });
    mirrorLight.intensity = 4 + k * 6; mirrorLight.color.set('#8fdcff');
    return { wide: rig(V(0.6, 5.4, 16 - k * 2), V(0, 4.6, ZB), 40), close: rig(V(0.6, 5.4, 16 - k * 2), V(0, 4.6, ZB), 34) }; },
  h_janitor(t, T, d) { nightHall(); lockersOpen(10); const k = t / d; const jz = ZB + 2 + k * 7; ghost(gJan, 0, jz, Math.PI, T, { expr: 'meh' }); holdMop(gJan, T);
    atg(jon, -0.8, 5, Math.PI); animJon(jon, T, { expr: 'scared', scare: 0.6 }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 70); atg(tank, 2.2, 6.4, Math.PI); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V(2.0, 5.6, 14), V(0, 4.6, ZB + 5), 38), close: rig(V(1.4, 5.6, jz + 9), V(0, 5.2, jz), 32) }; },
  h_challenge(t, T) { nightHall(); lockersOpen(10); ghost(gJan, 0, ZB + 9, Math.PI, T, { expr: 'meh' }); holdMop(gJan, T); atg(jon, -0.4, 4, Math.PI); animJon(jon, T, { expr: 'smug', talk: 1, flex: 1 });
    atg(tank, 2.6, 5.6, Math.PI); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(-1.6, 5.4, -3), V(-0.2, 4.8, 4), 38), close: rig(V(-0.8, 5.6, -0.8), V(-0.4, 5.2, 4), 30) }; },
  h_noface(t, T, d) { nightHall(); lockersOpen(10); const k = ease((t - 0.3) / 0.6); ghost(gJan, 0, ZB + 9, Math.PI * (1 - k), T, { expr: 'meh', noFace: true }); holdMop(gJan, T); atg(jon, -0.4, 4, Math.PI); animJon(jon, T, { expr: 'scared', scare: k });
    return { wide: rig(V(0.4, 5.6, 6), V(0, 5.4, ZB + 9), 34), close: rig(V(0.3, 5.8, ZB + 14.5), V(0, 5.6, ZB + 9), 26) }; },
  h_run(t, T) { nightHall(); lockersOpen(10); const z = -4 + t * 9; atg(jon, -0.6, z, 0); animJon(jon, T, { expr: 'scared', run: 1 }); atg(tank, 2.2, z - 3.5, 0); animTank(tank, T, { expr: 'shocked', run: 1 }); ghost(gJan, 0, z - 9, 0, T, { expr: 'meh', noFace: true }); holdMop(gJan, T);
    return { wide: rig(V(0.4, 4.8, 21), V(0.2, 4.0, 4), 42), close: rig(V(0.4, 4.8, 21), V(0.2, 4.0, 4), 36) }; },
  h_slip(t, T) { nightHall(); puddle.visible = true; const k = clamp01((t - 0.3) / 0.5); atg(jon, -0.4, 6 + Math.min(t, 0.5) * 2, 0, Math.sin(k * Math.PI) * 1.6); animJon(jon, T, { expr: 'shocked', scare: 1 }); jon.rotation.x = -k * 1.5;
    const w = rig(V(5.4, 3.8, 11.5), V(0, 2.4, 7), 42); return { wide: w, close: w, shake: w }; },
  h_carry(t, T) { nightHall(); const z = 4 + t * 1.6; atg(tank, 0, z, 0); animTank(tank, T, { expr: 'smug', stand: 1, walk: 1 }); tank.userData.armL.rotation.set(-1.25, 0, 0.3); tank.userData.armR.rotation.set(-1.25, 0, -0.3);
    atg(jon, 0, z + 2.0, 0, 2.6); jon.rotation.set(0, Math.PI / 2, Math.PI / 2); animJon(jon, T, { expr: 'happyclosed' });
    return { wide: rig(V(1.2, 5.2, z + 13), V(0, 4.0, z), 38), close: rig(V(0.6, 5.0, z + 9), V(0, 4.4, z + 1), 32) }; },
  h_behind(t, T) { nightHall(); const z = 6 + t * 1.2; atg(tank, 0.4, z, 0); animTank(tank, T, { expr: 'meh', stand: 1, walk: 1 }); tank.userData.armL.rotation.set(-1.25, 0, 0.3); tank.userData.armR.rotation.set(-1.25, 0, -0.3);
    atg(jon, 0.4, z + 2.0, 0, 2.6); jon.rotation.set(0, Math.PI / 2, Math.PI / 2); animJon(jon, T, { expr: 'scared' }); ghost(gJan, -0.4, -10, 0, T, { expr: 'meh' }); holdMop(gJan, T);
    return { wide: rig(V(-3.6, 4.8, 17), V(0, 4.4, -4), 40), close: rig(V(-0.8, 5.2, -4), V(-0.4, 5.0, -10), 32) }; },
  // ---------------- classroom
  h_class(t, T) { night(CLX, 0); classMoon.intensity = 18; const z = 10 - t * 2; atg(jon, CLX + 1, z, Math.PI + 0.3); animJon(jon, T, { expr: 'scared', walk: 1 }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 70);
    atg(tank, CLX + 3.6, z + 1.4, Math.PI + 0.3); animTank(tank, T, { expr: 'scared', walk: 1 });
    return { wide: rig(V(CLX + 8, 6.4, 11), V(CLX, 3.6, -2), 44), close: rig(V(CLX + 6, 5.6, 11), V(CLX + 1.5, 4.6, z), 36) }; },
  h_chalk(t, T, d) { night(CLX, 0); classMoon.intensity = 18; boardText('GET OUT', t / (d * 0.8), '#eaffea'); atg(jon, CLX - 3.4, 2, Math.PI + 0.3); animJon(jon, T, { expr: 'scared' }); jon.userData.armR.rotation.set(-1.0, 0, 0); flashOn(jon, 60);
    atg(tank, CLX + 3.6, 3.6, Math.PI - 0.2); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V(CLX + 1, 5.6, 8), V(CLX, 5.2, -11), 36), close: rig(V(CLX + 0.4, 5.6, -3), V(CLX, 5.6, -11.7), 34) }; },
  h_read(t, T) { night(CLX, 0); classMoon.intensity = 18; boardText('GET OUT'); atg(jon, CLX - 1, -3.5, Math.PI); animJon(jon, T, { expr: 'happy', talk: 1, point: 1 });
    return { wide: rig(V(CLX - 0.6, 5.4, -10), V(CLX - 1, 5.0, -3.5), 34), close: rig(V(CLX - 0.8, 5.4, -9), V(CLX - 1, 5.1, -3.5), 30) }; },
  h_notwhat(t, T) { night(CLX, 0); classMoon.intensity = 18; boardText('GET OUT'); atg(tank, CLX + 3, -1.8, Math.PI - 0.3); animTank(tank, T, { expr: 'meh' }); atg(jon, CLX - 1, -3.5, Math.PI); animJon(jon, T, { expr: 'happy' });
    return { wide: rig(V(CLX + 1.4, 4.6, -10.5), V(CLX + 1.6, 3.4, -3), 36), close: rig(V(CLX + 2.4, 4.2, -9.5), V(CLX + 2.0, 3.3, -4.4), 30) }; },
  h_desks(t, T, d) { night(CLX, 0); classMoon.intensity = 18; boardText('GET OUT'); const k = ease(t / d); desks.forEach((dk, i) => { dk.position.y = k * (2 + hash(i) * 2) + Math.sin(T * 2 + i) * 0.3 * k; dk.rotation.set(Math.sin(T + i) * 0.3 * k, k * hash(i + 3), Math.cos(T * 1.3 + i) * 0.3 * k); });
    atg(jon, CLX - 1, 8.0, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); atg(tank, CLX + 3.0, 9.6, Math.PI); animTank(tank, T, { expr: 'scared' });
    return { wide: rig(V(CLX + 9, 6.6, 11), V(CLX, 4, -1), 44), close: rig(V(CLX + 4, 5.4, 11), V(CLX, 4.6, 2), 40) }; },
  h_teacher(t, T, d) { night(CLX, 0); classMoon.intensity = 18; boardText('GET OUT'); const k = ease(t / d); desks.forEach((dk, i) => { dk.position.y = 3 + hash(i) * 2 + Math.sin(T * 2 + i) * 0.3; });
    ghost(gTeach, CLX, -9.5, 0, T, { expr: 'angry' }); gTeach.position.y = -6 + k * 6.6;
    return { wide: rig(V(CLX + 1.4, 5.2, 4), V(CLX, 5.0, -8), 38), close: rig(V(CLX + 0.6, 5.6, -1), V(CLX, 5.4, -9), 32) }; },
  h_quiz(t, T) { night(CLX, 0); classMoon.intensity = 18; boardText('POP QUIZ!', 1, '#ffeb3b'); ghost(gTeach, CLX, -9.5, 0, T, { expr: 'angry', talk: 1, cheer: 1 }); desks.forEach((dk, i) => { dk.position.y = 3 + hash(i) * 2 + Math.sin(T * 2 + i) * 0.3; });
    const w = rig(V(CLX + 0.6, 6.0, -2), V(CLX, 5.8, -9.5), 34); return { wide: w, close: rig(V(CLX + 0.4, 6.2, -4), V(CLX, 6.0, -9.5), 30), shake: w }; },
  h_scariest(t, T) { night(CLX, 0); classMoon.intensity = 18; atg(jon, CLX - 1, 2, 0); animJon(jon, T, { expr: 'cry' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.06; flashOn(jon, 40); atg(tank, CLX + 2.4, -1.2, -0.3); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V(CLX + 0.4, 5.2, 11), V(CLX + 0.4, 4.2, 1), 38), close: rig(V(CLX - 0.6, 5.4, 8), V(CLX - 1, 5.0, 2), 28) }; },
  h_q1(t, T) { night(CLX, 0); classMoon.intensity = 18; boardText('2 + 2 = ?', 1, '#ffffff'); ghost(gTeach, CLX + 2.5, -9.5, -0.3, T, { expr: 'smug', talk: 1, point: 1 });
    return { wide: rig(V(CLX + 1.6, 5.6, 2), V(CLX + 1, 5.4, -10), 36), close: rig(V(CLX + 2.6, 5.8, -3.5), V(CLX + 2.5, 5.6, -9.5), 30) }; },
  h_a1(t, T) { night(CLX, 0); classMoon.intensity = 18; atg(jon, CLX - 1, 2, Math.PI); animJon(jon, T, { expr: 'meh', talk: 1 }); jon.userData.armR.rotation.set(-0.3, 0, -0.5);
    return { wide: rig(V(CLX - 0.6, 5.4, -4.5), V(CLX - 1, 5.0, 2), 32), close: rig(V(CLX - 0.8, 5.4, -3.5), V(CLX - 1, 5.1, 2), 28) }; },
  h_faint(t, T) { night(CLX, 0); classMoon.intensity = 18; boardText('2 + 2 = 22', 1, '#ff8a80'); const k = ease((t - 0.2) / 0.6); ghost(gTeach, CLX + 2.5, -9.5, -0.3, T, { expr: 'shocked' }); gTeach.rotation.x = -k * 1.4; gTeach.position.y -= k * 1.2;
    atg(jon, CLX - 1, 2, Math.PI); animJon(jon, T, { expr: 'happy' }); atg(tank, CLX + 3, 4, Math.PI); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V(CLX + 8, 6.2, 9), V(CLX + 1, 4, -5), 40), close: rig(V(CLX + 6, 5.8, 4), V(CLX + 2, 4, -7), 38) }; },
  h_tiptoe(t, T) { night(CLX, 0); classMoon.intensity = 18; boardText('2 + 2 = 22', 1, '#ff8a80'); ghost(gTeach, CLX + 2.5, -9.5, -0.3, T, { expr: 'sleepy' }); gTeach.rotation.x = -1.4; gTeach.position.y -= 1.2;
    const x = CLX - 1 + t * 2.2; atg(jon, x, 4 + t * 1.5, 0.9); animJon(jon, T, { expr: 'meh', walk: 0.4, crouch: 0.3 }); atg(tank, x - 2.4, 1.6 + t * 1.5, 0.9); animTank(tank, T, { expr: 'smug', walk: 0.4 });
    return { wide: rig(V(CLX - 5, 6, 11), V(CLX + 2, 3.6, 1), 44), close: rig(V(CLX - 3, 5.2, 11), V(x, 4, 4), 36) }; },
  // ---------------- cafeteria
  h_hungry(t, T) { night(CFX, 0); cafeLight.intensity = 14; const z = 10 - t * 2; atg(jon, CFX - 1, z, Math.PI); animJon(jon, T, { expr: 'sad', walk: 1 }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 70); atg(tank, CFX + 1.8, z + 2.6, Math.PI); animTank(tank, T, { expr: 'meh', walk: 1 });
    return { wide: rig(V(CFX + 6, 6, 13), V(CFX, 4, 3), 44), close: rig(V(CFX - 0.6, 5.4, z - 6), V(CFX - 1, 5, z), 32) }; },
  h_lunch(t, T, d) { night(CFX, 0); cafeLight.intensity = 14; const k = clamp01(t / (d * 0.6)); ghost(gLunch, CFX, -11, 0, T, { expr: 'smug' }, k); gLunch.position.y = 0.4 + Math.sin(T * 2) * 0.2;
    atg(jon, CFX - 1, 1, Math.PI); animJon(jon, T, { expr: 'scared' }); jon.userData.armR.rotation.set(-1.25, 0, 0); flashOn(jon, 60);
    return { wide: rig(V(CFX + 2.4, 5.4, 6), V(CFX, 4.6, -10), 38), close: rig(V(CFX + 0.8, 5.6, -3), V(CFX, 5.4, -11), 32) }; },
  h_offer(t, T) { night(CFX, 0); cafeLight.intensity = 14; ghost(gLunch, CFX, -11, 0, T, { expr: 'happy', talk: 1 }); gLunch.position.y = 0.4; gLunch.userData.armR.rotation.set(-1.4, 0, 0); meat.visible = true; meat.position.set(CFX + 0.8, 3.3, -8.8);
    return { wide: rig(V(CFX + 1.6, 5.4, -1), V(CFX + 0.4, 4.6, -10), 36), close: rig(V(CFX + 0.8, 5.6, -4), V(CFX + 0.3, 5.0, -10), 30) }; },
  h_crawl(t, T, d) { night(CFX, 0); cafeLight.intensity = 14; const k = t / d; ghost(gLunch, CFX, -11, 0, T, { expr: 'happy' }); gLunch.position.y = 0.4; meat.visible = true;
    const p = k < 0.4 ? V(CFX + 0.8 - k * 2, 3.3, -8.8 + k * 2.5) : V(CFX + 0.0, k < 0.55 ? 3.3 - (k - 0.4) * 20 : 0.05, -7.8 + Math.max(0, k - 0.4) * 8); meat.position.copy(p); meat.position.y = Math.max(0.05, p.y); meat.scale.set(1 + Math.sin(T * 10) * 0.12, 1 - Math.sin(T * 10) * 0.1, 1);
    atg(jon, CFX - 1, 1, Math.PI); animJon(jon, T, { expr: 'shocked' }); flashOn(jon, 50);
    return { wide: rig(V(CFX + 3.4, 3.0, -1), V(CFX + 0.3, 2.0, -7), 40), close: rig(V(CFX + 1.8, 1.8, -2.5), V(CFX, 0.8, -6), 34) }; },
  h_jelly(t, T, d) { night(CFX, 0); cafeLight.intensity = 16; const k = ease(t / d); jelly.visible = true; jelly.position.set(CFX, 0, -5); jelly.scale.setScalar(0.3 + k * 1.9); jelly.rotation.y = Math.sin(T) * 0.2;
    atg(jon, CFX - 1.6, 3, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); atg(tank, CFX + 1.6, 4.2, Math.PI); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V(CFX + 4, 4.8, 12.5), V(CFX, 4, -5), 44), close: rig(V(CFX + 2, 4.2, 11), V(CFX, 4.6, -5), 42) }; },
  h_dosomething(t, T) { night(CFX, 0); cafeLight.intensity = 16; jelly.visible = true; jelly.position.set(CFX, 0, -5); jelly.scale.setScalar(2.2); atg(jon, CFX - 1.4, 2, 0.3); animJon(jon, T, { expr: 'scared', talk: 1 }); jon.userData.body.position.x = Math.sin(T * 50) * 0.06;
    const w = rig(V(CFX - 0.4, 5.4, 9.5), V(CFX - 1.2, 5.0, 1), 34); return { wide: w, close: w, shake: w }; },
  h_punch(t, T, d) { night(CFX, 0); cafeLight.intensity = 16; const k = ease(t / 0.5), hit = t > d * 0.7; jelly.visible = true; jelly.position.set(CFX, 0, -5); jelly.scale.set(2.2 * (hit ? 1.2 : 1), 2.2 * (hit ? 0.8 : 1), 2.2);
    atg(tank, CFX + 0.6, 0.6, Math.PI); animTank(tank, T, { expr: 'angry', stand: k, punch: t > d * 0.55 ? 1 : 0 }); atg(jon, CFX - 3.4, 3.6, Math.PI - 0.4); animJon(jon, T, { expr: 'shocked' });
    return { wide: rig(V(CFX + 11, 5.6, 2), V(CFX + 0.2, 4.4, -2.6), 42), close: rig(V(CFX + 9, 5.8, 1), V(CFX + 0.2, 4.8, -2.6), 36) }; },
  h_split(t, T, d) { night(CFX, 0); cafeLight.intensity = 16; const k = ease(t / (d * 0.6)); minis.forEach((m, i) => { const a = i / minis.length * 6.283 + hash(i); const r = 1 + k * (3 + hash(i + 2) * 6); m.visible = true; m.position.set(CFX + Math.cos(a) * r, Math.sin(k * Math.PI) * 3 * hash(i + 5), -5 + Math.sin(a) * r * 0.8); m.lookAt(CFX, 0.5, 6); });
    atg(tank, CFX + 0.6, 0.6, Math.PI); animTank(tank, T, { expr: 'shocked', stand: 1 }); atg(jon, CFX - 3.4, 3.6, Math.PI - 0.4); animJon(jon, T, { expr: 'shocked' }); burst(CFX, 2, -5, t, 6, 60, 0.9);
    return { wide: rig(V(CFX + 3, 6.4, 12), V(CFX, 1.8, -3), 44), close: rig(V(CFX + 4, 3.8, 9), V(CFX, 1.4, -3), 42) }; },
  h_ankles(t, T) { night(CFX, 0); cafeLight.intensity = 16; atg(jon, CFX - 1, 2, 0.2, Math.abs(Math.sin(T * 9)) * 0.6); animJon(jon, T, { expr: 'scared', scare: 1 });
    minis.forEach((m, i) => { const a = i / minis.length * 6.283; const r = 1.3 + hash(i) * 2.4; m.visible = true; m.position.set(CFX - 1 + Math.cos(a + T * 0.8) * r, Math.abs(Math.sin(T * 8 + i)) * 0.4, 2 + Math.sin(a + T * 0.8) * r); m.lookAt(CFX - 1, 0.4, 2); });
    return { wide: rig(V(CFX + 1.6, 3.4, 10), V(CFX - 1, 2.4, 2), 38), close: rig(V(CFX + 0.4, 2.0, 7), V(CFX - 1, 1.2, 2), 34) }; },
  h_dance(t, T) { night(CFX, 0); cafeLight.intensity = 16; atg(jon, CFX - 1, 2, 0.2, Math.abs(Math.sin(T * 9)) * 0.5); animJon(jon, T, { expr: 'angry' }); jon.userData.legL.rotation.x = Math.sin(T * 12) * 1.1; jon.userData.legR.rotation.x = -Math.sin(T * 12) * 1.1; jon.userData.armL.rotation.set(0, 0, -1.2); jon.userData.armR.rotation.set(0, 0, 1.2);
    minis.forEach((m, i) => { const a = i / minis.length * 6.283; const r = 2 + hash(i) * 3; m.visible = true; m.position.set(CFX - 1 + Math.cos(a) * r, Math.abs(Math.sin(T * 6 + i)) * 0.5, 2 + Math.sin(a) * r); m.lookAt(CFX - 1, 0.4, 2); });
    atg(tank, CFX + 3.6, -1.6, -0.6); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V(CFX + 1, 5.2, 12.5), V(CFX, 3.6, 1), 42), close: rig(V(CFX - 0.6, 5.2, 9.5), V(CFX - 1, 4.4, 2), 36) }; },
  // ---------------- gym
  h_gym(t, T) { night(GYX, 0); gymLight.intensity = 10; const z = 17 - Math.min(t, 1.2) * 5; atg(jon, GYX - 1, z, Math.PI); animJon(jon, T, { expr: 'scared', run: t < 1.2 ? 1 : 0 }); atg(tank, GYX + 2, z + 2, Math.PI); animTank(tank, T, { expr: 'scared', run: t < 1.2 ? 1 : 0 });
    return { wide: rig(V(GYX + 1, 5.6, 2), V(GYX, 4, 16), 42), close: rig(V(GYX, 5.4, 6), V(GYX - 1, 4.8, 13), 34) }; },
  h_allghosts(t, T, d) { night(GYX, 0); gymLight.intensity = 10; const k = ease(t / d); ghost(gJan, GYX - 4, -2, 0.3, T, { expr: 'meh' }); holdMop(gJan, T); ghost(gTeach, GYX, -4, 0, T, { expr: 'smug' }); ghost(gLunch, GYX + 4, -2, -0.3, T, { expr: 'happy' });
    minis.forEach((m, i) => { m.visible = true; m.position.set(GYX - 7 + (i % 8) * 2, Math.abs(Math.sin(T * 4 + i)) * 0.3, 1 + Math.floor(i / 8) * 1.4); m.lookAt(GYX, 0.4, 12); });
    atg(jon, GYX - 1, 11, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); atg(tank, GYX + 2, 12.5, Math.PI); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V(GYX + 6, 8 - k, 17), V(GYX, 3.5, -2), 46), close: rig(V(GYX + 3, 6.6, 16), V(GYX, 4.4, -3), 40) }; },
  h_closer(t, T, d) { night(GYX, 0); gymLight.intensity = 10; const k = ease(t / d) * 5; ghost(gJan, GYX - 3, -2 + k, 0.3, T, { expr: 'meh' }); holdMop(gJan, T); ghost(gTeach, GYX, -4 + k, 0, T, { expr: 'smug' }); ghost(gLunch, GYX + 3, -2 + k, -0.3, T, { expr: 'happy' });
    atg(jon, GYX - 1, 11, Math.PI); animJon(jon, T, { expr: 'scared' }); jon.userData.body.position.x = Math.sin(T * 50) * 0.05; atg(tank, GYX + 2, 12.5, Math.PI); animTank(tank, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(GYX + 12, 5.5, 6), V(GYX, 4.4, 5), 42), close: rig(V(GYX + 3.6, 5.4, 4), V(GYX - 0.6, 5.0, 11), 32) }; },
  h_ball(t, T) { night(GYX, 0); gymLight.intensity = 12; ghost(gJan, GYX, 5.5, 0, T, { expr: 'happy' }); gJan.userData.armR.rotation.set(-1.4, 0, 0); gJan.userData.armL.rotation.set(-1.4, 0, 0); gJan.updateMatrixWorld(true);
    ball.visible = true; ball.position.copy(gJan.userData.armR.localToWorld(V(0.9, -1.9, 0.4))); atg(jon, GYX - 0.4, 9.2, Math.PI); animJon(jon, T, { expr: 'shocked' }); atg(tank, GYX + 2.6, 10.6, Math.PI); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V(GYX + 9, 5.6, 12), V(GYX + 0.4, 4.4, 6.5), 38), close: rig(V(GYX + 4, 5.2, 13), V(GYX + 0.4, 4.6, 7), 30) }; },
  h_play(t, T) { night(GYX, 0, { hemiI: 0.6 }); gymLight.intensity = 14; ghost(gJan, GYX - 3, 2, 0.3, T, { expr: 'happy', wave: 1 }); ghost(gTeach, GYX, 0, 0, T, { expr: 'happy' }); ghost(gLunch, GYX + 3, 2, -0.3, T, { expr: 'laugh', cheer: 1 });
    minis.forEach((m, i) => { m.visible = true; m.position.set(GYX - 7 + (i % 8) * 2, Math.abs(Math.sin(T * 6 + i)) * 0.8, 4 + Math.floor(i / 8) * 1.4); m.lookAt(GYX, 0.4, 12); });
    atg(jon, GYX - 1, 10, Math.PI); animJon(jon, T, { expr: 'happy' }); atg(tank, GYX + 2, 11.5, Math.PI); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V(GYX + 5, 7, 17), V(GYX, 3.6, 2), 46), close: rig(V(GYX + 6, 5.6, 15), V(GYX, 4.4, 4), 40) }; },
  h_letsgo(t, T) { night(GYX, 0, { hemiI: 0.6 }); gymLight.intensity = 14; atg(jon, GYX - 1, 6, 0.2); animJon(jon, T, { expr: 'laugh', talk: 1, cheer: 1 }); jon.updateMatrixWorld(true); ball.visible = true; ball.position.copy(jon.userData.armR.localToWorld(V(0, -2.2, 0)));
    atg(tank, GYX + 2.4, 3.6, -0.3); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V(GYX, 5.4, 16), V(GYX, 4.6, 5), 38), close: rig(V(GYX - 0.6, 5.8, 13.5), V(GYX - 1, 5.4, 6), 32) }; },
  h_miss(t, T) { night(GYX, 0, { hemiI: 0.6 }); gymLight.intensity = 14; atg(jon, GYX - 0.5, -5, Math.PI); animJon(jon, T, { expr: t % 1.2 > 0.8 ? 'sad' : 'happy', cheer: (t % 1.2) < 0.25 ? 1 : 0 });
    const s = (t % 1.2) / 1.2, p0 = V(GYX - 0.5, 6, -5.6), top = V(GYX - 0.2 + (Math.floor(t / 1.2) % 2 ? 1.4 : -1.2), 12.5, -11), rim = V(GYX + (Math.floor(t / 1.2) % 2 ? 1.6 : -1.4), 9.6, -15.4);
    ball.visible = true; if (s < 0.6) { const k = s / 0.6; ball.position.set(lerp(p0.x, rim.x, k), lerp(p0.y, rim.y, k) + Math.sin(k * Math.PI) * 4, lerp(p0.z, rim.z, k)); } else { const k = (s - 0.6) / 0.4; ball.position.set(rim.x + k * 3 * Math.sign(rim.x - GYX), rim.y - k * k * 9, rim.z + k * 5); }
    ghost(gTeach, GYX + 6, -6, -0.8, T, { expr: 'laugh' }); atg(tank, GYX + 3.2, -1, -0.5); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V(GYX + 13, 7, -3), V(GYX, 7, -10), 42), close: rig(V(GYX + 9, 7.6, -8), V(GYX, 8.6, -14), 36) }; },
  h_dunk(t, T, d) { night(GYX, 0, { hemiI: 0.6 }); gymLight.intensity = 14; const k = clamp01(t / 0.6); const p0 = V(GYX + 0.4, 0, -6), p1 = V(GYX + 0.2, 4.6, -14.8);
    atg(tank, 0, 0, Math.PI); tank.position.lerpVectors(p0, p1, k); tank.position.y += Math.sin(k * Math.PI) * 2; animTank(tank, T, { expr: k < 1 ? 'angry' : 'smug', stand: 1 }); tank.userData.armR.rotation.set(-Math.PI + 0.2, 0, 0);
    ball.visible = true; tank.updateMatrixWorld(true); ball.position.copy(tank.userData.armR.userData.elbow.localToWorld(V(0, -2.0, 0)));
    if (t > 0.65) { const h = t - 0.65; hoop.position.set(GYX + h * 2, h * h * 30, -16.6); hoop.rotation.set(h * 3, h * 2, h * 4); }
    atg(jon, GYX - 4, -4, -0.6); animJon(jon, T, { expr: 'shocked' });
    const w = rig(V(GYX + 11, 7, -1), V(GYX, 8, -12), 46); return { wide: w, close: rig(V(GYX + 6, 6, -6), V(GYX, 9, -15), 44), shake: w }; },
  h_cheer(t, T) { night(GYX, 0, { hemiI: 0.6 }); gymLight.intensity = 14; ghost(gJan, GYX - 4, -2, 0.3, T, { expr: 'laugh', cheer: 1 }); ghost(gTeach, GYX, -4, 0, T, { expr: 'laugh', cheer: 1 }); ghost(gLunch, GYX + 4, -2, -0.3, T, { expr: 'laugh', cheer: 1 });
    minis.forEach((m, i) => { m.visible = true; m.position.set(GYX - 7 + (i % 8) * 2, Math.abs(Math.sin(T * 7 + i)) * 1.2, 1 + Math.floor(i / 8) * 1.4); m.lookAt(GYX, 0.4, 12); });
    atg(jon, GYX - 1, 6, 0.2); animJon(jon, T, { expr: 'laugh', cheer: 1 }); atg(tank, GYX + 2.4, 3.6, -0.3); animTank(tank, T, { expr: 'smug', flex: 1 }); burst(GYX, 7, 0, t % 1, 8, 60, 1);
    return { wide: rig(V(GYX + 5, 7.5, 17), V(GYX, 3.8, 0), 46), close: rig(V(GYX + 2, 6, 15), V(GYX + 1, 4.6, 3), 38) }; },
  h_clap(t, T) { night(GYX, 0, { hemiI: 0.6 }); gymLight.intensity = 14; ghost(gJan, GYX - 4, -2, 0.3, T, { expr: 'laugh' }); const c = Math.sin(T * 14) * 0.35; gJan.userData.armL.rotation.set(-1.3, 0, 0.5 + c); gJan.userData.armR.rotation.set(-1.3, 0, -0.5 - c); mop.visible = false;
    return { wide: rig(V(GYX - 2.6, 5.6, 5), V(GYX - 4, 5.0, -2), 34), close: rig(V(GYX - 3.2, 5.6, 3.5), V(GYX - 4, 5.4, -2), 30) }; },
  h_sunrise(t, T, d) { const k = ease(t / d); env({ x: GYX, z: 0, sunC: '#ffb070', sunI: 0.4 + k * 2.6, hemiI: 0.45 + k * 0.9, exp: 1.15, top: '#3b5fa8', mid: '#e7a77c', bot: '#ffb36b', fog: '#e9b88f', fogN: 40, fogF: 140, sunOff: [40, 14, 0] });
    gymWins.forEach(w => w.material.color.setRGB(lerp(0.16, 1.0, k), lerp(0.23, 0.72, k), lerp(0.48, 0.38, k))); gymLight.intensity = 14 * (1 - k);
    ghost(gJan, GYX - 4, -2, 0.3, T, { expr: 'happy' }, 1 - k); ghost(gTeach, GYX, -4, 0, T, { expr: 'happy' }, 1 - k); ghost(gLunch, GYX + 4, -2, -0.3, T, { expr: 'happy' }, 1 - k);
    minis.forEach((m, i) => { m.visible = k < 0.8; m.position.set(GYX - 7 + (i % 8) * 2, 0, 1 + Math.floor(i / 8) * 1.4); m.scale.setScalar(Math.max(0.01, 1 - k)); });
    atg(jon, GYX - 1, 7, Math.PI); animJon(jon, T, { expr: 'happy' }); atg(tank, GYX + 2.4, 8.4, Math.PI); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(V(GYX + 4, 6.5, 17), V(GYX, 4.4, -2), 46), close: rig(V(GYX + 2, 6.5, 16), V(GYX, 4.4, -2), 42) }; },
  h_wave(t, T, d) { env({ x: GYX, z: 0, sunC: '#ffb070', sunI: 3.0, hemiI: 1.3, exp: 1.12, top: '#3b5fa8', mid: '#e7a77c', bot: '#ffb36b', fog: '#e9b88f', fogN: 40, fogF: 140, sunOff: [40, 14, 0] }); gymWins.forEach(w => w.material.color.set('#ffb862'));
    ghost(gJan, GYX - 2, 0, 0.2, T, { expr: 'happy', wave: 1 }, 0.6 * (1 - t / d) + 0.05);
    return { wide: rig(V(GYX - 1, 5.8, 8), V(GYX - 2, 5.2, 0), 34), close: rig(V(GYX - 1.4, 5.8, 6), V(GYX - 2, 5.4, 0), 30) }; },
  h_morning(t, T) { dayIn(GYX, 0); gymWins.forEach(w => w.material.color.set('#cfe8ff')); hoop.visible = false; atg(jon, GYX, 2, 0, 0.4); jon.rotation.set(-Math.PI / 2, 0, 0.3); animJon(jon, T, { expr: 'sleepy' });
    atg(tank, GYX + 3.4, 1, -0.5); animTank(tank, T, { expr: 'sleepy' }); tank.userData.body.position.y -= 0.6;
    const z = 17 - t * 3; atg(kidA, GYX - 2, z, Math.PI); animRbx(kidA, T, { expr: 'shocked', walk: 1 }); atg(kidB, GYX + 0.4, z + 1, Math.PI); animRbx(kidB, T, { expr: 'shocked', walk: 1 });
    return { wide: rig(V(GYX + 8, 8, 14), V(GYX, 1.5, 4), 40), close: rig(V(GYX - 2.6, 3.6, 7), V(GYX, 0.8, 2), 36) }; },
  h_told(t, T) { dayIn(GYX, 0); hoop.visible = false; atg(jon, GYX, 4, 0); animJon(jon, T, { expr: 'smug', talk: 1, flex: 1 }); atg(kidA, GYX - 3.2, 7, 2.4); animRbx(kidA, T, { expr: 'meh' }); atg(kidB, GYX + 3.2, 7, -2.4); animRbx(kidB, T, { expr: 'laugh' });
    atg(tank, GYX + 3.4, 0.4, -0.5); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(GYX, 5.4, 14), V(GYX, 4.4, 4), 38), close: rig(V(GYX + 0.4, 5.6, 10), V(GYX, 5.2, 4), 30) }; },
  h_tap(t, T) { dayIn(GYX, 0); hoop.visible = false; atg(jon, GYX, 4, 0); animJon(jon, T, { expr: t > 0.6 ? 'scared' : 'smug' }); atg(realJan, GYX + 1.8, 2.8, -0.2); animRbx(realJan, T, { expr: 'angry' }); realJan.userData.armR.rotation.set(-1.25, 0, 0.35); realJan.visible = true;
    return { wide: rig(V(GYX - 0.3, 5.3, 9.2), V(GYX + 0.1, 5.0, 3.6), 28), close: rig(V(GYX - 0.4, 5.3, 8.8), V(GYX + 0.1, 5.0, 3.6), 26) }; },
  h_realjanitor(t, T) { dayIn(GYX, 0); hoop.visible = false; atg(jon, GYX, 4, 0); animJon(jon, T, { expr: 'scared' }); atg(realJan, GYX + 1.8, 2.8, -0.2); animRbx(realJan, T, { expr: 'angry', talk: 1 }); realJan.userData.armR.rotation.set(-1.25, 0, 0.35);
    realJan.userData.armL.rotation.set(-0.6, 0, 0.2); keys.visible = true; realJan.updateMatrixWorld(true); keys.position.copy(realJan.userData.armL.localToWorld(V(0, -2.0, 0.3)));
    atg(kidA, GYX - 3.2, 7, 2.4); animRbx(kidA, T, { expr: 'shocked' }); atg(kidB, GYX + 3.2, 7, -2.4); animRbx(kidB, T, { expr: 'shocked' });
    return { wide: rig(V(GYX + 1.6, 5.6, 14), V(GYX + 0.8, 4.6, 3), 38), close: rig(V(GYX + 3.4, 6.2, 9.5), V(GYX + 1.8, 6.0, 2.8), 28) }; },
  h_faintagain(t, T) { dayIn(GYX, 0); hoop.visible = false; const k = ease(t / 0.5); atg(jon, GYX, 4 + k * 0.8, 0, 0.4 * k); jon.rotation.x = -k * Math.PI / 2; animJon(jon, T, { expr: 'sleepy' });
    atg(realJan, GYX + 1.8, 2.8, -0.2); animRbx(realJan, T, { expr: 'shocked' }); atg(kidA, GYX - 3.2, 7, 2.4); animRbx(kidA, T, { expr: 'laugh', cheer: 1 }); atg(kidB, GYX + 3.2, 7, -2.4); animRbx(kidB, T, { expr: 'laugh' });
    atg(tank, GYX + 3.4, 0.4, -0.5); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    const w = rig(V(GYX + 1, 6, 15), V(GYX, 3.6, 3), 38); return { wide: w, close: w, shake: w }; },
  h_comment(t, T) { dayIn(GYX, 0); hoop.visible = false; atg(jon, GYX - 1.6, 5.2, 0, 0.4); jon.rotation.set(-Math.PI / 2, 0, 0); animJon(jon, T, { expr: 'sleepy' }); atg(tank, GYX + 1.6, 1.6, -0.2); animTank(tank, T, { expr: 'happy', talk: 1 });
    return { wide: rig(V(GYX + 0.6, 5.0, 14), V(GYX + 0.4, 3.4, 3), 36), close: rig(V(GYX + 1.4, 4.6, 12.5), V(GYX + 1.2, 3.4, 4.6), 32) }; },
  h_end(t, T) { dayIn(GYX, 0); hoop.visible = false; atg(jon, GYX - 1.6, 5.2, 0, 0.4); jon.rotation.set(-Math.PI / 2, 0, 0); animJon(jon, T, { expr: 'sleepy' }); atg(tank, GYX + 1.6, 1.6, -0.2); animTank(tank, T, { expr: 'smug', stand: ease((t - 0.8) / 0.5), flex: t > 1.4 ? 1 : 0 });
    return { wide: rig(V(GYX + 0.6, 5.4, 15), V(GYX + 0.6, 4.2, 2), 38), close: rig(V(GYX + 1.0, 5.4, 13.5), V(GYX + 1.2, 3.9, 2), 36) }; },
};
