// ===== JON & TANK: school hallway + the old mirror (sample / Part 1 opening)
import { makeJonH, animJon, makeTank, animTank } from './jon.js';

// ---------------------------------------------------------------- hallway (runs along z, mirror on the back wall at z = -20)
const HW = 6.5, HH = 12, ZB = -20, ZF = 26;
const JT = new THREE.Group(); scene.add(JT);
const floorTex = canvasTex(128, 128, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? '#e8e2d4' : '#b7c6d8'; g.fillRect(x * 64, y * 64, 64, 64); } }, [6, 22]);
const floor = B(HW * 2, 0.2, ZF - ZB, M('#ffffff', { map: floorTex, roughness: 0.35 }), 0, -0.1, (ZF + ZB) / 2, JT);
const wallTex = canvasTex(256, 256, (g) => { g.fillStyle = '#f1e7cf'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d6c7a6'; g.fillRect(0, 200, 256, 56); g.fillStyle = '#8e3b3b'; g.fillRect(0, 194, 256, 8); }, [6, 1]);
for (const s of [-1, 1]) { const w = B(0.4, HH, ZF - ZB, M('#ffffff', { map: wallTex }), s * (HW + 0.2), HH / 2, (ZF + ZB) / 2, JT); }
const ceil = B(HW * 2 + 1, 0.3, ZF - ZB, M('#f4f1ea'), 0, HH + 0.15, (ZF + ZB) / 2, JT); ceil.castShadow = false;
for (let z = ZB + 4; z < ZF; z += 7) { const lp = B(2.2, 0.12, 4, M('#ffffff', { emissive: '#fff6dc', emissiveIntensity: 1.2 }), 0, HH - 0.05, z, JT); lp.castShadow = false; }
// lockers along both walls
const lockerTex = (c) => canvasTex(128, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 128, 256); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, 4, 256); g.fillRect(124, 0, 4, 256);
  for (let i = 0; i < 5; i++) g.fillRect(34, 26 + i * 10, 60, 4); g.fillStyle = '#d9d9d9'; g.fillRect(96, 120, 10, 26); }, [1, 1]);
const lockA = M('#ffffff', { map: lockerTex('#2f6fbf'), roughness: 0.4, metalness: 0.2 }), lockB = M('#ffffff', { map: lockerTex('#c43d3d'), roughness: 0.4, metalness: 0.2 });
for (const s of [-1, 1]) for (let z = ZB + 2.5; z < ZF - 6; z += 1.45) { if (s < 0 && z > -2 && z < 3) continue; const l = R(0.7, 5.2, 1.35, (Math.round(z) % 3 === 0) ? lockB : lockA, s * (HW - 0.35), 2.6 + 0.4, z, JT, 0.04); }
// posters
const poster = (txt, col, x, z, ry) => { const tx = canvasTex(256, 320, (g) => { g.fillStyle = col; g.fillRect(0, 0, 256, 320); g.fillStyle = '#fff'; g.font = 'bold 44px DejaVu Sans'; g.textAlign = 'center'; txt.split('|').forEach((t, i) => g.fillText(t, 128, 120 + i * 56)); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.5), M('#ffffff', { map: tx })); p.position.set(x, 7.6, z); p.rotation.y = ry; JT.add(p); };
poster('GO|TEAM!', '#1e88e5', -HW + 0.02, 6, Math.PI / 2); poster('NO|RUNNING', '#e53935', HW - 0.02, 2, -Math.PI / 2); poster('SCIENCE|FAIR', '#43a047', HW - 0.02, -9, -Math.PI / 2);
// vending machine (left wall gap)
const vend = new THREE.Group(); JT.add(vend);
{ R(2.6, 4.6, 1.6, M('#d32f2f', { roughness: 0.35 }), 0, 2.3, 0, vend, 0.12); R(1.7, 3.3, 0.1, M('#9fd3ff', { roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.55 }), -0.3, 2.7, 0.81, vend, 0.04);
  const snackC = ['#ffca28', '#8e24aa', '#43a047', '#fb8c00', '#29b6f6'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) R(0.3, 0.5, 0.3, M(snackC[(r + c) % 5]), -0.85 + c * 0.38, 1.5 + r * 0.8, 0.5, vend, 0.05);
  R(0.5, 1.2, 0.12, M('#212121'), 0.95, 2.9, 0.82, vend, 0.04); R(1.7, 0.5, 0.12, M('#212121'), -0.3, 0.6, 0.82, vend, 0.05);
  const lbl = textSprite('SNACKS', { w: 2.2, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif' }); lbl.visible = true; lbl.position.set(0, 4.35, 0.9); vend.add(lbl); }
const VEND0 = V(-HW + 1.15, 0, 0.5);
// ---------------------------------------------------------------- the old mirror (opening in the back wall + a dark room behind the glass)
const MW = 4.6, MH = 7.0, MY = 1.0;
B(HW - MW / 2, HH, 0.5, M('#ffffff', { map: wallTex }), -(HW + MW / 2) / 2, HH / 2, ZB, JT); B(HW - MW / 2, HH, 0.5, M('#ffffff', { map: wallTex }), (HW + MW / 2) / 2, HH / 2, ZB, JT);
B(MW, HH - MY - MH, 0.5, M('#ffffff', { map: wallTex }), 0, MY + MH + (HH - MY - MH) / 2, ZB, JT); B(MW, MY, 0.5, M('#ffffff', { map: wallTex }), 0, MY / 2, ZB, JT);
const goldM = M('#d4a63a', { metalness: 0.75, roughness: 0.3 });
for (const [w, h, x, y] of [[MW + 0.9, 0.5, 0, MY + MH + 0.2], [MW + 0.9, 0.5, 0, MY - 0.2], [0.5, MH + 0.8, -MW / 2 - 0.2, MY + MH / 2], [0.5, MH + 0.8, MW / 2 + 0.2, MY + MH / 2]]) R(w, h, 0.5, goldM, x, y, ZB + 0.35, JT, 0.15);
{ const crest = mesh(new THREE.TorusGeometry(0.9, 0.18, 10, 24, Math.PI), goldM); crest.position.set(0, MY + MH + 0.45, ZB + 0.35); JT.add(crest);
  const gem = mesh(new THREE.OctahedronGeometry(0.35), M('#d81b60', { emissive: '#ff4fa3', emissiveIntensity: 0.6, roughness: 0.2 })); gem.position.set(0, MY + MH + 1.1, ZB + 0.45); JT.add(gem); }
const darkRoom = new THREE.Group(); JT.add(darkRoom);
{ const dm = M('#2a2140', { roughness: 0.9 }); B(MW + 3, 0.2, 10, dm, 0, MY - 0.1, ZB - 5.2, darkRoom); B(MW + 3, MH + 3, 0.3, dm, 0, MY + MH / 2, ZB - 10, darkRoom);
  for (const s of [-1, 1]) B(0.3, MH + 3, 10, dm, s * (MW / 2 + 1.5), MY + MH / 2, ZB - 5.2, darkRoom); }
const mirrorLight = new THREE.PointLight('#c8b6ff', 6, 14); mirrorLight.position.set(0, MY + MH * 0.6, ZB - 3); scene.add(mirrorLight);
const glassM = new THREE.MeshStandardMaterial({ color: '#b9c9ff', roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.28, emissive: '#5a4a9a', emissiveIntensity: 0.15 });
glassM.depthWrite = false; const glass = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), glassM); glass.position.set(0, MY + MH / 2, ZB + 0.12); glass.renderOrder = 3; JT.add(glass);
const crackTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 768; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.userData = { c, prog: -1 }; return t; })();
function drawCracks(p) { const { c } = crackTex.userData; const k = Math.round(p * 40) / 40; if (k === crackTex.userData.prog) return; crackTex.userData.prog = k;
  const g = c.getContext('2d'); g.clearRect(0, 0, 512, 768); if (k <= 0) { crackTex.needsUpdate = true; return; }
  const cx = 250, cy = 330; g.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + hash(i) * 0.4; let x = cx, y = cy; const L = (180 + hash(i + 3) * 260) * k;
    g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { const l = L / 6; x += Math.cos(a + (hash(i * 7 + s) - 0.5) * 0.7) * l; y += Math.sin(a + (hash(i * 9 + s) - 0.5) * 0.7) * l; g.lineTo(x, y); }
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 6; g.shadowColor = '#ff6fd8'; g.shadowBlur = 18; g.stroke(); }
  for (let r = 1; r <= 3; r++) { g.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.283; const rr = r * 55 * k * (0.8 + hash(i + r) * 0.4); g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.lineWidth = 4; g.stroke(); }
  crackTex.needsUpdate = true; }
const crack = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, depthWrite: false })); crack.position.set(0, MY + MH / 2, ZB + 0.16); crack.renderOrder = 4; JT.add(crack);
const candyGlow = new THREE.PointLight('#ff4fb8', 0, 30); candyGlow.position.set(0, MY + MH / 2, ZB + 2); scene.add(candyGlow);
// rope barrier + sign
for (const x of [-3.2, 3.2]) { Cy(0.12, 0.16, 2.6, goldM, x, 1.3, ZB + 3.2, JT, 10); Sp(0.22, goldM, x, 2.65, ZB + 3.2, JT, 10); }
{ const rope = mesh(new THREE.TorusGeometry(3.2, 0.09, 6, 30, Math.PI), M('#b71c1c', { roughness: 0.7 })); rope.rotation.z = Math.PI; rope.scale.y = 0.25; rope.position.set(0, 2.55, ZB + 3.2); JT.add(rope); }
const sign = textSprite('DO NOT TOUCH', { w: 3.2, color: '#b71c1c' }); sign.position.set(0, 3.25, ZB + 3.3);
// ---------------------------------------------------------------- cast
const jon = makeJonH(); scene.add(jon);
const tank = makeTank({ scale: 0.86 }); scene.add(tank);
// Tank's roast line: angry talk, then finger guns + wink on the last beat
const roastOpts = (t, d) => { const k = t / Math.max(0.01, d); return k > 0.6 ? { expr: 'wink', guns: 1 } : { expr: 'angry', talk: 1, stand: 1, guns: k > 0.45 ? Math.min(1, (k - 0.45) / 0.15) : 0 }; };
const jonR = makeJonH(); jonR.scale.x = -1; jonR.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); scene.add(jonR);
const crackTxt = textSprite('CRACK!', { w: 5, color: '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#c2185b' });
const bubble = textSprite('', { w: 3 });
const JTCAST = [jon, tank, jonR];

function reset() {
  JTCAST.forEach(c => { c.visible = true; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); });
  jonR.visible = false; vend.position.copy(VEND0); vend.rotation.set(0, Math.PI / 2, 0);
  drawCracks(0); candyGlow.intensity = 0; mirrorLight.intensity = 6; glassM.emissiveIntensity = 0.15; crackTxt.visible = false; sign.visible = true;
  sparks.forEach(s => s.visible = false); poofRing.visible = false;
  env({ sunI: 1.6, hemiI: 1.5, exp: 1.08, sunOff: [-6, 40, 8], fog: '#f1e7cf', fogN: 60, fogF: 140 });
}
const at = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); return o; };
function reflect(T, o) { // mirror image of Jon: same pose, flipped through the glass plane
  jonR.visible = true; const z = ZB - (jon.position.z - ZB); jonR.position.set(jon.position.x, jon.position.y, z); jonR.rotation.set(0, -jon.rotation.y + Math.PI, 0);
  jonR.rotation.y = Math.PI - jon.rotation.y; animJon(jonR, T, o); }
function holdVendOverhead(k) { tank.updateMatrixWorld(true); const el = tank.userData.armR.userData.elbow; const p = el.localToWorld(V(0, -1.9, 0)); vend.rotation.set(0, 0, Math.PI / 2 * k); vend.position.set(p.x + 2.3 * k, p.y + 1.4 * k, p.z); }

const SHOTSJ = {
  j_intro(t, T) { const z = -6 + t * 2.4; at(jon, -0.8, z, 0); animJon(jon, T, { expr: 'happy', walk: 1 }); at(tank, 3.0, z - 4.5, -0.15); animTank(tank, T, { expr: 'smug', walk: 1 });
    return { wide: rig(V(0.6, 5.6, z + 14), V(0.4, 4.2, z - 1), 42), close: rig(V(-0.2, 5.4, z + 5.5), V(-0.8, 4.9, z), 36) }; },
  j_brain(t, T) { at(jon, -1.0, 0, 0.25); animJon(jon, T, { expr: 'smug', flex: 1 }); at(tank, 5.2, -5.0, -1.1); animTank(tank, T, { expr: t > 0.9 ? 'laugh' : 'smug', laugh: t > 0.9 ? 1 : 0 });
    return { wide: rig(V(0.8, 5.4, 13), V(0.6, 4.3, 0), 42), close: rig(V(0.6, 5.6, 8.6), V(0.5, 4.9, 0), 40) }; },
  j_lift(t, T) { at(jon, VEND0.x + 2.0, VEND0.z, -Math.PI / 2 + 0.2); animJon(jon, T, { expr: 'angry', talk: 1, carry: 1, scare: 0.5 }); jon.userData.body.rotation.x = 0.25;
    at(tank, 5.0, -3.8, -1.3); animTank(tank, T, { expr: 'smug' });
    return { wide: rig(V(2.2, 5.0, 10.5), V(-3.6, 3.4, 0.4), 44), close: rig(V(-0.6, 5.0, 6.2), V(-3.8, 4.0, 0.4), 40), shake: rig(V(2.2, 5.0, 10.5), V(-3.6, 3.4, 0.4), 44) }; },
  j_tank(t, T) { const k = ease(t / 0.5); at(tank, -1.4, 1.2, 0.3); animTank(tank, T, { expr: 'smug', stand: k }); tank.userData.armR.rotation.set(-Math.PI * k + 0.1, 0, -0.15 * k); tank.userData.armR.userData.elbow.rotation.set(0, 0, 0);
    holdVendOverhead(k); at(jon, 2.6, 3.4, -0.3); animJon(jon, T, { expr: t > 0.8 ? 'happy' : 'shocked', flex: t > 0.8 ? 1 : 0 });
    return { wide: rig(V(0.6, 6.4, 19), V(0.4, 5.6, 1.5), 46), close: rig(V(0.8, 6.6, 14), V(0.2, 6.2, 1.5), 42) }; },
  j_rule(t, T, d) { const k = ease(t / d); at(jon, -1.2, ZB + 9, Math.PI); animJon(jon, T, { expr: 'happy' }); at(tank, 2.4, ZB + 10.5, Math.PI + 0.2); animTank(tank, T, { expr: 'meh' });
    mirrorLight.intensity = 6 + Math.sin(T * 3) * 2;
    return { wide: rig(V(0.4, 5.6 - k * 0.5, ZB + 22 - k * 5), V(0, 4.4, ZB), 42), close: rig(V(0.6, 6.0, ZB + 16 - k * 2), V(0, 4.8, ZB), 38) }; },
  j_mirror(t, T) { sign.visible = false; at(jon, -0.3, ZB + 4.6, Math.PI); animJon(jon, T, { expr: 'smug', flex: 1, talk: 1 }); reflect(T, { expr: 'smug', flex: 1, talk: 1 });
    at(tank, 4.5, ZB + 6.0, Math.PI + 0.5); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(1.6, 5.6, ZB + 13), V(0, 4.4, ZB), 42), close: rig(V(1.4, 5.4, ZB + 8.2), V(-0.2, 4.6, ZB - 2), 36) }; },
  j_wink(t, T) { sign.visible = false; at(jon, -0.3, ZB + 4.6, Math.PI); animJon(jon, T, { expr: 'shocked' }); reflect(T, { expr: t > 0.35 ? 'smug' : 'happy' });
    if (t > 0.35 && t < 0.75) jonR.userData.face.userData.set('meh', 0, 0);   // one eye half shut = wink feel
    at(tank, 4.5, ZB + 6.0, Math.PI + 0.5); animTank(tank, T, { expr: 'shocked', scare: t > 0.55 ? 1 : 0, stand: ease((t - 0.35) / 0.3) }); mirrorLight.intensity = 9;
    return { wide: rig(V(1.6, 5.4, ZB + 9.4), V(-0.3, 4.9, ZB - 4.6), 30), close: rig(V(1.4, 5.25, ZB + 6.9), V(-0.3, 5.0, ZB - 4.6), 22) }; },
  j_crack(t, T, d) { sign.visible = false; const k = clamp01((t - 0.15) / 0.6); drawCracks(k); candyGlow.intensity = 40 * k; glassM.emissiveIntensity = 0.15 + k * 1.2; glassM.emissive.set('#ff4fb8');
    at(jon, -0.3, ZB + 4.6 + k * 1.2, Math.PI); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.userData.body.rotation.x = -0.3 * k;
    reflect(T, { expr: 'laugh' }); at(tank, 4.5, ZB + 6.0, Math.PI + 0.5); animTank(tank, T, { expr: 'scared', scare: 1 });
    if (t > 0.2) { crackTxt.visible = true; const s = 5 * pop(t, 0.2); crackTxt.scale.set(s, s / 2, 1); crackTxt.position.set(0, 6.7, ZB + 2.6); }
    burst(0, 4.5, ZB + 1.5, t - 0.3, 5, 60, 1.2);
    return { wide: rig(V(1.2, 5.8, ZB + 14), V(0, 4.8, ZB), 44), close: rig(V(2.6, 5.4, ZB + 10), V(0, 4.6, ZB), 40), shake: rig(V(1.2, 5.8, ZB + 14), V(0, 4.8, ZB), 44) }; },
};
const SHOTS = SHOTSJ;
