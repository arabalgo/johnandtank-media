// Jon & Tank: characters for the new channel (original designs, same Roblox-Studio look as rbx.js).
// Jon: huge muscular teen with a tiny head and a blond quiff. Tank: a buff, flat-faced bulldog who laughs at him.
import * as THREE from 'three';
import { plastic, mesh, rbox, headGeo, faceOnCylinder, faceOnPlane, animRbx, animFoxRbx, eyeLife, talkLevel, headActing } from './rbx.js';

function tankTopTex(color, logo = '#ffd54f') {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(0, 210, 256, 46);
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.beginPath(); g.moveTo(84, 0); g.quadraticCurveTo(128, 70, 172, 0); g.fill();     // deep neckline
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 6; g.beginPath(); g.moveTo(84, 0); g.quadraticCurveTo(128, 70, 172, 0); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 5; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(128, 70); g.quadraticCurveTo(128 + sx * 60, 128, 128 + sx * 112, 92); g.stroke(); }
  g.fillStyle = logo; g.beginPath();                                    // lightning bolt logo
  [[136, 92], [104, 150], [126, 150], [112, 200], [154, 134], [132, 134], [146, 92]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeJon({ skin = '#e8b48a', tank = '#e53935', shorts = '#37474f', hair = '#f2c14e', band = '#1565c0', shoes = '#f5f5f5', scale = 1 } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const skinM = plastic(skin, { roughness: 0.45 }); const tankM = plastic('#ffffff', { map: tankTopTex(tank) }); const tankS = plastic(tank);
  const shortsM = plastic(shorts); const shoeM = plastic(shoes, { roughness: 0.55 }); const accent = plastic(band);
  // legs: thick, shorts over skin calves
  const leg = (x) => { const j = new THREE.Group(); j.position.set(x, 2.25, 0); body.add(j);
    const up = rbox(1.2, 1.0, 1.2, shortsM, 0.06); up.position.y = -0.5; j.add(up);
    const lo = rbox(1.02, 0.95, 1.02, skinM, 0.08); lo.position.y = -1.42; j.add(lo);
    const sock = rbox(1.05, 0.18, 1.05, plastic('#ffffff'), 0.04); sock.position.y = -1.85; j.add(sock);
    const f = rbox(1.12, 0.36, 1.35, shoeM, 0.08); f.position.set(0, -2.07, 0.14); j.add(f);
    const stripe = rbox(1.14, 0.08, 1.2, accent, 0.02); stripe.position.set(0, -2.0, 0.14); j.add(stripe); return j; };
  const legL = leg(-0.62), legR = leg(0.62);
  // V-shaped torso
  const hips = rbox(2.5, 0.62, 1.25, shortsM, 0.08); hips.position.y = 2.5; body.add(hips);
  const belly = rbox(2.3, 0.8, 1.15, tankS, 0.1); belly.position.y = 3.15; body.add(belly);
  const chest = rbox(3.2, 1.15, 1.45, tankM, 0.14); chest.position.y = 4.05; body.add(chest);
  const traps = rbox(1.9, 0.45, 0.95, skinM, 0.2); traps.position.y = 4.68; body.add(traps);
  // arms with elbows (for flexing)
  const arm = (s) => { const sh = new THREE.Group(); sh.position.set(s * 2.0, 4.35, 0); body.add(sh);
    const delt = mesh(new THREE.SphereGeometry(0.72, 20, 14), skinM); delt.scale.set(1, 0.85, 1); sh.add(delt);
    const up = rbox(1.2, 1.15, 1.2, skinM, 0.22); up.position.y = -0.7; sh.add(up);
    const bi = mesh(new THREE.SphereGeometry(0.5, 18, 12), skinM); bi.position.set(0, -0.72, 0.42); bi.scale.set(1, 0.9, 0.7); sh.add(bi);
    const el = new THREE.Group(); el.position.y = -1.25; sh.add(el);
    const fo = rbox(1.08, 1.0, 1.08, skinM, 0.2); fo.position.y = -0.5; el.add(fo);
    const wb = rbox(1.12, 0.2, 1.12, accent, 0.06); wb.position.y = -0.95; el.add(wb);
    const fist = rbox(0.98, 0.55, 0.98, skinM, 0.22); fist.position.y = -1.3; el.add(fist);
    sh.userData = { elbow: el, bicep: bi }; return sh; };
  const armL = arm(-1), armR = arm(1);
  // small head on a big body
  const neck = new THREE.Group(); neck.position.y = 4.78; body.add(neck);
  const nk = mesh(new THREE.CylinderGeometry(0.5, 0.58, 0.4, 20), skinM); nk.position.y = 0.02; neck.add(nk);
  const head = mesh(headGeo(0.6, 1.15, 0.2), skinM); head.position.y = 0.62; neck.add(head);
  const face = faceOnCylinder(0.608, 0.94, { eyeColor: '#2d6fd8' }); face.position.y = 0.6; neck.add(face);
  // blond quiff + headband
  const hm = plastic(hair, { roughness: 0.3 });
  const cap = mesh(new THREE.SphereGeometry(0.66, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), hm); cap.scale.set(1, 0.62, 1.03); cap.position.y = 1.04; neck.add(cap);
  const sides = rbox(1.3, 0.42, 1.0, hm, 0.18); sides.position.set(0, 1.0, -0.2); neck.add(sides);
  const pomp = rbox(1.24, 0.42, 0.95, hm, 0.2); pomp.position.set(0, 1.2, 0.26); pomp.rotation.x = -0.28; neck.add(pomp);
  const tip = rbox(1.08, 0.3, 0.5, hm, 0.14); tip.position.set(0, 1.33, 0.66); tip.rotation.x = -0.75; neck.add(tip);
  const hb = mesh(new THREE.CylinderGeometry(0.63, 0.63, 0.15, 32, 1, true), accent); hb.position.y = 0.97; neck.add(hb); hb.material.side = THREE.DoubleSide;
  root.scale.setScalar(scale);
  Object.assign(root.userData, { body, torso: chest, armL, armR, legL, legR, neck, head, face, kind: 'jon' });
  return root;
}

export function animJon(j, T, o = {}) {
  animRbx(j, T, o);
  const u = j.userData; const { flex = 0, punch = 0, carry = 0 } = o;
  u.armL.userData.elbow.rotation.set(0, 0, 0); u.armR.userData.elbow.rotation.set(0, 0, 0);
  u.armL.userData.bicep.scale.set(1, 0.9, 0.7); u.armR.userData.bicep.scale.set(1, 0.9, 0.7);
  if (flex) {   // double biceps pose
    const k = flex, pulse = 1 + Math.max(0, Math.sin(T * 6)) * 0.25 * k;
    u.armL.rotation.set(0, 0, -1.45 * k); u.armR.rotation.set(0, 0, 1.45 * k);
    u.armL.userData.elbow.rotation.set(0, 0, -1.75 * k); u.armR.userData.elbow.rotation.set(0, 0, 1.75 * k);
    for (const a of [u.armL, u.armR]) a.userData.bicep.scale.set(1.15 * pulse, 1.1 * pulse, 0.85 * pulse);
  }
  if (carry) { u.armL.rotation.set(-1.4 * carry, 0, 0.15); u.armR.rotation.set(-1.4 * carry, 0, -0.15); u.armL.userData.elbow.rotation.x = -0.5 * carry; u.armR.userData.elbow.rotation.x = -0.5 * carry; }
  if (punch) { u.armR.rotation.set(-1.57, 0, 0); u.body.rotation.y = -0.25 * punch; }
}

export function makeDog({ fur = '#9b7653', light = '#f3e6d6', collar = '#212121', spikes = '#ffca28', scale = 1 } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const fm = plastic(fur, { roughness: 0.55 }), lm = plastic(light, { roughness: 0.55 }), pm = plastic('#3b2a20');
  // wedge body: huge chest, small hips
  const chest = rbox(2.5, 1.75, 1.6, fm, 0.35); chest.position.set(0, 2.05, 0.55); body.add(chest);
  const bib = rbox(1.15, 1.0, 0.2, lm, 0.1); bib.position.set(0, 1.9, 1.32); body.add(bib);
  const hips = rbox(1.7, 1.3, 1.5, fm, 0.32); hips.position.set(0, 1.95, -0.85); body.add(hips);
  for (const s of [-1, 1]) { const sh = mesh(new THREE.SphereGeometry(0.62, 18, 12), fm); sh.position.set(s * 1.05, 2.15, 0.85); body.add(sh); }   // shoulder muscles
  const legs = [[-0.85, 0.85, 0.78, 1.45], [0.85, 0.85, 0.78, 1.45], [-0.55, -1.1, 0.58, 1.3], [0.55, -1.1, 0.58, 1.3]].map(([x, z, w, y]) => {
    const j = new THREE.Group(); j.position.set(x, y, z); body.add(j);
    const l = rbox(w, y - 0.25, w, fm, 0.18); l.position.y = -(y - 0.25) / 2; j.add(l);
    const p = rbox(w + 0.12, 0.3, w + 0.25, lm, 0.12); p.position.set(0, -y + 0.15, 0.08); j.add(p); return j; });
  // head: big, square, flat face with an underbite
  const neck = new THREE.Group(); neck.position.set(0, 2.75, 1.25); body.add(neck);
  const head = rbox(2.05, 1.3, 1.35, fm, 0.32); head.position.set(0, 0.35, 0.15); neck.add(head);
  const jowl = rbox(1.35, 0.36, 0.62, lm, 0.16); jowl.position.set(0, -0.36, 0.62); neck.add(jowl);
  for (const s of [-1, 1]) { const tooth = mesh(new THREE.ConeGeometry(0.08, 0.22, 6), plastic('#ffffff', { roughness: 0.3 })); tooth.position.set(s * 0.38, -0.1, 0.86); neck.add(tooth); }
  for (const s of [-1, 1]) { const e = rbox(0.5, 0.55, 0.16, fm, 0.08); e.position.set(s * 0.85, 1.1, -0.05); e.rotation.set(0.3, 0, s * 0.9); neck.add(e);
    const ei = rbox(0.3, 0.32, 0.05, plastic('#d7a08a'), 0.04); ei.position.set(s * 0.86, 1.08, 0.04); ei.rotation.set(0.3, 0, s * 0.9); neck.add(ei); }
  const face = faceOnPlane(1.4, {}); face.position.set(0, 0.5, 0.835); neck.add(face);
  // spiked collar
  const col = mesh(new THREE.TorusGeometry(0.82, 0.15, 10, 28), plastic(collar)); col.rotation.x = Math.PI / 2 - 0.25; col.position.set(0, 2.62, 1.12); body.add(col);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const sp = mesh(new THREE.ConeGeometry(0.09, 0.26, 8), plastic(spikes, { metalness: 0.6, roughness: 0.3 }));
    sp.position.set(Math.cos(a) * 0.98, Math.sin(a) * 0.98, 0); sp.rotation.z = a - Math.PI / 2; col.add(sp); }
  const tag = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 16), plastic(spikes, { metalness: 0.6, roughness: 0.3 })); tag.rotation.x = Math.PI / 2; tag.position.set(0, 2.2, 1.62); body.add(tag);
  const tail = new THREE.Group(); tail.position.set(0, 2.35, -1.6); body.add(tail);
  const t1 = rbox(0.32, 0.32, 0.55, fm, 0.14); t1.position.set(0, 0.12, -0.2); t1.rotation.x = 0.6; tail.add(t1);
  root.scale.setScalar(scale);
  Object.assign(root.userData, { body, neck, legs, tail, face, kind: 'dog' });
  return root;
}
export const animDog = (d, T, o = {}) => { animFoxRbx(d, T, o); if (o.laugh) { d.userData.body.rotation.x = -0.12 + Math.sin(T * 14) * 0.06; d.userData.neck.rotation.x = -0.25 + Math.sin(T * 14) * 0.1; } };

// =====================================================================================
// v2 (matches Fikri's reference picture): Jon in a green hoodie + ripped jeans + backpack, messy brown hair;
// Tank = huge upright bodybuilder bulldog, white chest with abs, droopy ears, laughing mouth, spiked collar.
function canvasT(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function hoodieTex(c) { return canvasT(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(0,0,0,0.16)'; g.beginPath(); g.moveTo(70, 0); g.quadraticCurveTo(128, 70, 186, 0); g.fill();          // hood opening
  g.strokeStyle = '#f2f2f2'; g.lineWidth = 5; g.beginPath(); g.moveTo(112, 34); g.lineTo(106, 104); g.moveTo(144, 34); g.lineTo(150, 104); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.13)'; g.beginPath(); g.moveTo(62, 150); g.lineTo(194, 150); g.lineTo(206, 230); g.lineTo(50, 230); g.fill();   // kangaroo pocket
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(62, 150); g.lineTo(50, 230); g.moveTo(194, 150); g.lineTo(206, 230); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, 232, 256, 24); }); }
function jeansTex(c, skin, rips) { return canvasT(128, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)'; g.fillRect(Math.random() * 128, Math.random() * 256, 2, 4); }
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(30, 60, 60, 60);                                    // faded thigh
  g.strokeStyle = 'rgba(255,220,150,0.5)'; g.setLineDash([3, 3]); g.lineWidth = 2; g.beginPath(); g.moveTo(14, 0); g.lineTo(14, 256); g.stroke(); g.setLineDash([]);
  for (const [x, y, w] of rips) { g.fillStyle = '#e9e4da'; g.beginPath(); g.ellipse(x, y, w, 9, 0, 0, 7); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(x, y, w * 0.7, 5, 0, 0, 7); g.fill();
    g.strokeStyle = '#f5f2ea'; g.lineWidth = 2; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x - w, y + k * 3); g.lineTo(x + w, y + k * 3); g.stroke(); } } }); }

export function makeJonH({ skin = '#f0c29a', hoodie = '#3f9142', jeans = '#2f4f86', hair = '#8a5a34', pack = '#262626', scale = 1 } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const skinM = plastic(skin, { roughness: 0.45 }), hoodM = plastic('#ffffff', { map: hoodieTex(hoodie) }), sleeveM = plastic(hoodie, { roughness: 0.7 });
  const shoeM = plastic('#1d1d1d', { roughness: 0.5 }), soleM = plastic('#f2f2f2');
  const torso = rbox(2.3, 1.6, 1.1, hoodM, 0.08); torso.position.y = 3.3; body.add(torso);
  const cuff = rbox(2.32, 0.2, 1.12, plastic(hoodie, { roughness: 0.8, color: new THREE.Color(hoodie).multiplyScalar(0.85) }), 0.05); cuff.position.y = 2.55; body.add(cuff);
  const hood = rbox(1.6, 0.55, 0.6, sleeveM, 0.25); hood.position.set(0, 4.05, -0.45); hood.rotation.x = 0.3; body.add(hood);
  const waist = rbox(2.2, 0.4, 1.05, plastic(jeans), 0.04); waist.position.y = 2.3; body.add(waist);
  const leg = (x, rips) => { const j = new THREE.Group(); j.position.set(x, 2.1, 0); body.add(j); const jm = plastic('#ffffff', { map: jeansTex(jeans, skin, rips) });
    const l = rbox(1.08, 1.75, 1.08, jm, 0.05); l.position.y = -0.87; j.add(l);
    const s = rbox(1.14, 0.38, 1.3, shoeM, 0.1); s.position.set(0, -1.88, 0.12); j.add(s); const so = rbox(1.16, 0.12, 1.32, soleM, 0.05); so.position.set(0, -2.02, 0.12); j.add(so);
    const lace = rbox(0.6, 0.06, 0.5, soleM, 0.02); lace.position.set(0, -1.68, 0.45); j.add(lace); return j; };
  const legL = leg(-0.56, [[64, 120, 22], [50, 200, 16]]), legR = leg(0.56, [[70, 150, 20]]);
  const arm = (s) => { const sh = new THREE.Group(); sh.position.set(s * 1.68, 3.95, 0); body.add(sh);
    const up = rbox(1.05, 1.1, 1.05, sleeveM, 0.12); up.position.y = -0.5; sh.add(up);
    const el = new THREE.Group(); el.position.y = -1.0; sh.add(el);
    const lo = rbox(1.02, 0.85, 1.02, sleeveM, 0.12); lo.position.y = -0.4; el.add(lo);
    const cf = rbox(1.04, 0.14, 1.04, plastic(new THREE.Color(hoodie).multiplyScalar(0.8)), 0.04); cf.position.y = -0.82; el.add(cf);
    const hand = rbox(0.9, 0.55, 0.9, skinM, 0.2); hand.position.y = -1.14; el.add(hand);
    sh.userData = { elbow: el, bicep: up }; return sh; };
  const armL = arm(-1), armR = arm(1);
  // backpack + straps
  const pm = plastic(pack, { roughness: 0.6 }); const bp = rbox(1.7, 1.7, 0.75, pm, 0.2); bp.position.set(0, 3.35, -0.92); body.add(bp);
  const bpp = rbox(1.3, 0.7, 0.3, plastic('#363636'), 0.12); bpp.position.set(0, 3.0, -1.35); body.add(bpp);
  for (const s of [-1, 1]) { const st = rbox(0.26, 1.7, 0.12, pm, 0.05); st.position.set(s * 0.62, 3.3, 0.57); body.add(st); const top = rbox(0.26, 0.12, 1.2, pm, 0.05); top.position.set(s * 0.62, 4.12, 0); body.add(top); }
  // head + messy hair
  const neck = new THREE.Group(); neck.position.y = 4.1; body.add(neck);
  const head = mesh(headGeo(0.66, 1.25, 0.22), skinM); head.position.y = 0.66; neck.add(head);
  const face = faceOnCylinder(0.668, 1.02, { eyeColor: '#3b2414' }); face.position.y = 0.63; neck.add(face);
  const hm = plastic(hair, { roughness: 0.35 });
  const cap = mesh(new THREE.SphereGeometry(0.72, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), hm); cap.scale.set(1.04, 0.7, 1.06); cap.position.y = 1.08; neck.add(cap);
  const back = rbox(1.42, 0.7, 0.4, hm, 0.15); back.position.set(0, 0.95, -0.52); neck.add(back);
  const cone = (r, l, x, y, z, rx, rz) => { const c = mesh(new THREE.ConeGeometry(r, l, 12), hm); c.position.set(x, y, z); c.rotation.set(rx, 0, rz); neck.add(c); };
  const rnd = (i) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, rr = 0.42 + rnd(i) * 0.25; cone(0.16 + rnd(i + 3) * 0.05, 0.55 + rnd(i + 5) * 0.3, Math.cos(a) * rr, 1.4 + rnd(i + 9) * 0.1, Math.sin(a) * rr, -Math.sin(a) * (0.5 + rnd(i) * 0.4), Math.cos(a) * (0.5 + rnd(i + 1) * 0.4)); }
  for (let i = 0; i < 5; i++) cone(0.16, 0.7, (rnd(i + 20) - 0.5) * 0.5, 1.7, (rnd(i + 30) - 0.5) * 0.5, (rnd(i + 40) - 0.5) * 0.7, (rnd(i + 50) - 0.5) * 0.7);
  for (let i = 0; i < 6; i++) { const x = -0.55 + i * 0.22; cone(0.16, 0.5, x, 1.14, 0.6, Math.PI - 0.55, x * 0.6 + (i % 2 ? 0.25 : -0.25)); }   // fringe
  for (const s of [-1, 1]) cone(0.17, 0.6, s * 0.7, 0.95, 0.15, Math.PI, -s * 0.25);
  root.scale.setScalar(scale);
  Object.assign(root.userData, { body, torso, armL, armR, legL, legR, neck, head, face, kind: 'jon' });
  return root;
}

// ---- Tank v2 face: eyes/brows/blaze on the head, nose + big mouth on the muzzle
function drawTankEyes(g, expr, b) {
  const [blink, lx, ly] = String(b).split('|').map(Number); const half = blink > 0 && blink < 1;
  const S = 256; g.clearRect(0, 0, S, S); const ink = '#1b1410';
  g.fillStyle = '#fbf6ee'; g.beginPath(); g.moveTo(104, 256); g.quadraticCurveTo(110, 130, 128, 40); g.quadraticCurveTo(146, 130, 152, 256); g.fill();   // white blaze
  const L = 80, R = 176, Y = 150; g.lineCap = 'round'; g.strokeStyle = ink; g.fillStyle = ink;
  const closed = expr === 'laugh' || expr === 'happyclosed' || blink >= 1; let closedR = false;
  const eye = (x, d) => { if (closed || (closedR && x > 128)) { g.lineWidth = 9; g.beginPath(); g.moveTo(x - 22, Y + 8); g.quadraticCurveTo(x, Y - 16, x + 22, Y + 8); g.stroke(); return; }
    const big = expr === 'shocked' || expr === 'scared'; const eh = (big ? 25 : 19) * (half ? 0.45 : 1), px = x + d * 2 + lx * 7, py = Y + 2 + ly * 5;
    g.save(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, Y, 21, eh, 0, 0, 7); g.fill(); g.clip();
    g.fillStyle = '#3a2416'; g.beginPath(); g.ellipse(px, py, big ? 9 : 12, big ? 10 : 13, 0, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(px, py, 6, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(px - 6, py - 7, 4, 0, 7); g.fill(); g.restore(); g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.ellipse(x, Y, 21, eh, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); };
  const heart = (x) => { g.fillStyle = '#ff3d71'; g.beginPath(); g.moveTo(x, Y + 20); g.bezierCurveTo(x - 38, Y - 4, x - 18, Y - 34, x, Y - 10); g.bezierCurveTo(x + 18, Y - 34, x + 38, Y - 4, x, Y + 20); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 10, Y - 10, 4, 0, 7); g.fill(); g.fillStyle = ink; };
  const spiral = (x) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, Y, 21, 21, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i * 0.5, r = 1 + i * 0.48; const px = x + Math.cos(a) * r, py = Y + Math.sin(a) * r; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.stroke(); };
  if (expr === 'love') { heart(L); heart(R); }
  else if (expr === 'dizzy') { spiral(L); spiral(R); }
  else if (expr === 'sus') { eye(L, -1); eye(R, 1); g.save(); g.fillStyle = '#b06a3b'; g.fillRect(L - 26, Y - 26, 52, 22); g.fillRect(R - 26, Y - 26, 52, 22); g.restore(); g.lineWidth = 6; for (const x of [L, R]) { g.beginPath(); g.moveTo(x - 22, Y - 4); g.lineTo(x + 22, Y - 6); g.stroke(); } }
  else if (expr === 'wink') { const c0 = closed; eye(L, -1); closedR = true; eye(R, 1); } else { eye(L, -1); eye(R, 1); }
  g.strokeStyle = '#4a2a16'; g.lineWidth = 12; const by = Y - 42;                   // thick bulldog brows
  const br = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 10, x2, y2); g.stroke(); };
  if (expr === 'angry') { br(L - 26, by - 8, L + 22, by + 10); br(R + 26, by - 8, R - 22, by + 10); }
  else if (expr === 'scared' || expr === 'sad') { br(L - 24, by + 6, L + 22, by - 10); br(R + 24, by + 6, R - 22, by - 10); }
  else if (expr === 'smug' || expr === 'wink') { br(L - 24, by + 2, L + 22, by + 2); br(R - 22, by - 8, R + 26, by - 12); }
  else { br(L - 24, by, L + 22, by - 4); br(R - 22, by - 4, R + 24, by); }
}
function drawTankMouth(g, expr, talk) {
  const S = 256; g.clearRect(0, 0, S, S); const ink = '#1b1410';
  // nose
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.moveTo(84, 50); g.quadraticCurveTo(128, 30, 172, 50); g.quadraticCurveTo(170, 100, 128, 104); g.quadraticCurveTo(86, 100, 84, 50); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(112, 52, 14, 7, -0.3, 0, 7); g.fill();
  g.strokeStyle = ink; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(128, 104); g.lineTo(128, 130); g.stroke();
  const wide = (h, tongue = true) => { g.fillStyle = '#5b1a1a'; g.beginPath(); g.moveTo(52, 130); g.quadraticCurveTo(128, 120, 204, 130); g.quadraticCurveTo(190, 130 + h, 128, 130 + h); g.quadraticCurveTo(66, 130 + h, 52, 130); g.fill();
    g.fillStyle = '#ffffff'; for (const x of [62, 194]) { g.beginPath(); g.moveTo(x - 9, 133); g.lineTo(x + 9, 133); g.lineTo(x, 155); g.fill(); }
    if (tongue) { g.fillStyle = '#ef6f86'; g.beginPath(); g.ellipse(128, 130 + h * 0.78, 34, h * 0.42, 0, 0, 7); g.fill(); g.strokeStyle = '#c84a62'; g.lineWidth = 3; g.beginPath(); g.moveTo(128, 130 + h * 0.5); g.lineTo(128, 130 + h * 0.95); g.stroke(); }
    g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.moveTo(52, 130); g.quadraticCurveTo(128, 120, 204, 130); g.stroke(); };
  if (talk > 0.5 && expr !== 'laugh') { wide(talk >= 3 ? 70 : talk >= 2 ? 50 : 30, talk >= 2); return; }
  switch (expr) {
    case 'laugh': wide(96); break;
    case 'shocked': case 'scared': g.fillStyle = '#5b1a1a'; g.beginPath(); g.ellipse(128, 168, 26, 34, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 5; g.stroke(); break;
    case 'angry': g.fillStyle = '#ffffff'; g.fillRect(70, 140, 116, 30); g.strokeStyle = ink; g.lineWidth = 4; g.strokeRect(70, 140, 116, 30); for (let x = 84; x < 186; x += 16) { g.beginPath(); g.moveTo(x, 140); g.lineTo(x, 170); g.stroke(); } break;
    case 'sad': g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.moveTo(80, 170); g.quadraticCurveTo(128, 140, 176, 170); g.stroke(); break;
    default: g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.moveTo(66, 136); g.quadraticCurveTo(128, 186, 190, 136); g.stroke();       // big grin with underbite fangs
      g.fillStyle = '#fff'; for (const x of [88, 168]) { g.beginPath(); g.moveTo(x - 8, 160); g.lineTo(x + 8, 160); g.lineTo(x, 140); g.fill(); }
  }
}
function facePlane(w, h, drawer) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.renderOrder = 2; let cur = '';
  p.userData.draw = (a, b) => { const k = a + '|' + b; if (k === cur) return; cur = k; drawer(cv.getContext('2d'), a, b); tex.needsUpdate = true; }; return p; }
function absTex(c) { return canvasT(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(150,100,60,0.5)'; g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.moveTo(128, 10); g.lineTo(128, 250); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128, 70); g.quadraticCurveTo(128 + s * 70, 96, 128 + s * 118, 60); g.stroke(); }       // pecs
  for (const y of [126, 170, 212]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128 + s * 10, y); g.quadraticCurveTo(128 + s * 45, y + 6, 128 + s * 72, y - 4); g.stroke(); } }); }

export function makeTank({ fur = '#b06a3b', white = '#f6efe4', collar = '#1c1c1c', spike = '#d9d9d9', scale = 1 } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const fm = plastic(fur, { roughness: 0.55 }), wm = plastic(white, { roughness: 0.55 });
  // hind legs in a squat
  const hl = (s) => { const j = new THREE.Group(); j.position.set(s * 1.1, 2.0, -0.2); body.add(j);
    const th = rbox(1.35, 1.5, 1.6, fm, 0.4); th.position.set(0, -0.45, 0.25); th.rotation.x = -0.5; j.add(th);
    const sh = rbox(1.0, 1.0, 1.0, fm, 0.3); sh.position.set(0, -1.35, -0.25); j.add(sh);
    const paw = rbox(1.3, 0.55, 1.6, wm, 0.25); paw.position.set(0, -1.75, 0.15); j.add(paw);
    for (const t of [-0.35, 0, 0.35]) { const c = rbox(0.05, 0.35, 0.1, plastic('#9e8f80'), 0.02); c.position.set(t, -1.75, 0.96); j.add(c); } return j; };
  const legL = hl(-1), legR = hl(1);
  // torso (leans forward), white chest with abs
  const torsoG = new THREE.Group(); torsoG.position.set(0, 2.3, 0); torsoG.rotation.x = 0.22; body.add(torsoG);
  const hips = rbox(2.6, 1.2, 1.9, fm, 0.4); hips.position.set(0, 0.2, -0.1); torsoG.add(hips);
  const chest = rbox(3.6, 2.4, 2.2, fm, 0.5); chest.position.set(0, 1.9, 0.1); torsoG.add(chest);
  const front = rbox(2.2, 2.6, 0.24, plastic('#ffffff', { map: absTex(white) }), 0.11); front.position.set(0, 1.45, 1.15); torsoG.add(front);
  for (const s of [-1, 1]) { const tr = mesh(new THREE.SphereGeometry(1.0, 20, 14), fm); tr.position.set(s * 1.85, 2.6, 0); tr.scale.set(1, 0.9, 1); torsoG.add(tr); }   // shoulders
  const traps = rbox(2.6, 0.8, 1.6, fm, 0.4); traps.position.set(0, 3.1, -0.2); torsoG.add(traps);
  // gorilla arms (knuckles near the ground)
  const arm = (s) => { const sh = new THREE.Group(); sh.position.set(s * 2.25, 2.55, 0.1); torsoG.add(sh);
    const up = rbox(1.35, 1.5, 1.35, fm, 0.4); up.position.y = -0.6; sh.add(up);
    const bi = mesh(new THREE.SphereGeometry(0.62, 16, 12), fm); bi.position.set(0, -0.6, 0.45); bi.scale.set(1, 1, 0.8); sh.add(bi);
    const el = new THREE.Group(); el.position.y = -1.3; sh.add(el);
    const fo = rbox(1.45, 1.35, 1.45, fm, 0.42); fo.position.y = -0.55; el.add(fo);
    const fist = rbox(1.45, 0.85, 1.5, wm, 0.36); fist.position.set(0, -1.55, 0.05); el.add(fist);
    sh.userData = { elbow: el, bicep: bi }; return sh; };
  const armL = arm(-1), armR = arm(1);
  // spiked collar
  const col = mesh(new THREE.TorusGeometry(1.3, 0.22, 12, 32), plastic(collar)); col.rotation.x = Math.PI / 2 - 0.15; col.position.set(0, 3.55, 0.35); torsoG.add(col);
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; const sp = mesh(new THREE.ConeGeometry(0.12, 0.42, 10), plastic(spike, { metalness: 0.7, roughness: 0.25 })); sp.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0); sp.rotation.z = a - Math.PI / 2; col.add(sp); }
  // head
  const neck = new THREE.Group(); neck.position.set(0, 4.0, 0.75); torsoG.add(neck);
  const head = rbox(2.4, 2.0, 1.9, fm, 0.55); head.position.set(0, 0.55, 0); neck.add(head);
  const eyes = facePlane(2.2, 1.8, (g, e, b) => drawTankEyes(g, e, b)); eyes.position.set(0, 0.75, 0.955); neck.add(eyes);
  const muz = rbox(1.95, 1.15, 1.0, wm, 0.42); muz.position.set(0, -0.15, 1.05); neck.add(muz);
  for (const s of [-1, 1]) { const j = mesh(new THREE.SphereGeometry(0.55, 16, 12), wm); j.position.set(s * 0.72, -0.42, 1.12); j.scale.set(1, 0.9, 0.9); neck.add(j); }    // jowls
  const mouth = facePlane(1.8, 1.25, (g, e, t) => drawTankMouth(g, e, t)); mouth.position.set(0, -0.12, 1.56); neck.add(mouth);
  for (const s of [-1, 1]) { const ear = new THREE.Group(); ear.position.set(s * 1.05, 1.42, 0.1); ear.rotation.set(0.2, 0, s * -0.9); neck.add(ear);
    const e = rbox(0.75, 0.25, 0.85, plastic(new THREE.Color(fur).multiplyScalar(0.8)), 0.1); e.position.set(s * 0.32, -0.1, 0); ear.add(e); }
  const tail = new THREE.Group(); tail.position.set(0, 2.2, -1.2); body.add(tail); const tt = rbox(0.45, 0.45, 0.6, fm, 0.2); tt.position.z = -0.25; tail.add(tt);
  const face = { userData: { set: (expr, blink = 0, talk = 0, lx = 0, ly = 0) => { eyes.userData.draw(expr, blink + '|' + lx + '|' + ly); mouth.userData.draw(expr, talk); } } };
  face.userData.set('happy');
  root.scale.setScalar(scale);
  Object.assign(root.userData, { body, torsoG, armL, armR, legL, legR, neck, head, tail, face, kind: 'tank' });
  return root;
}

export function animTank(d, T, o = {}) {
  // stand: 0 = on all fours like a real dog (default), 1 = up on two legs. Flexing, punching and scared poses stand up automatically.
  const u = d.userData; const { expr = 'happy', walk = 0, run = 0, laugh = 0, flex = 0, talk = 0, scare = 0, look = 0, jump = 0, punch = 0 } = o;
  const guns = o.guns || 0;
  const st = Math.max(0, Math.min(1, o.stand ?? ((flex || punch || scare || guns) ? 1 : 0)));
  const E = eyeLife(T, d.id || 0);
  u.face.userData.set(expr, expr === 'laugh' ? 0 : E.blink, talkLevel(T, talk, d.id || 0), E.lx, E.ly);
  const sp = run ? 11 : 7, amp = run ? 0.8 : walk ? 0.45 : 0, s = Math.sin(T * sp) * amp;
  const breathe = Math.sin(T * 2.2) * 0.03;
  const tilt = 0.22 + (1 - st) * 0.98 + (run ? 0.2 * st : 0);               // fours: chest tipped forward so the arms become front legs
  u.body.position.set(scare ? Math.sin(T * 50) * 0.05 : 0, Math.max(0, jump) + Math.abs(Math.cos(T * sp)) * 0.15 * (amp ? 1 : 0) + (1 - st) * 0.12, 0);
  u.torsoG.rotation.set(tilt + breathe, 0, 0); u.torsoG.scale.set(1 + breathe, 1 + breathe, 1 + breathe);
  const armBase = (1 - st) * (0.08 - tilt);                                     // keeps the front legs vertical on fours
  const fs = (1 - st) * 0.7 + st * 0.9;
  u.legL.rotation.set(s, 0, 0); u.legR.rotation.set(-s, 0, 0);
  u.armL.rotation.set(armBase - s * fs, 0, 0.12 * st); u.armR.rotation.set(armBase + s * fs, 0, -0.12 * st);   // diagonal gait on fours
  u.armL.userData.elbow.rotation.set(0, 0, 0); u.armR.userData.elbow.rotation.set(0, 0, 0);
  u.neck.rotation.set(-(1 - st) * (tilt - 0.22) * 0.95, look, 0); u.tail.rotation.set(0.3 + (1 - st) * 0.5, Math.sin(T * (run ? 16 : 6)) * 0.5, 0);
  u.neck.scale.set(1, 1, 1); if (talk || o.hit) headActing(u.neck, T, talk, o.hit || 0, d.id || 0);
  if (laugh) { u.neck.rotation.x += -0.3 - Math.abs(Math.sin(T * 12)) * 0.15; u.torsoG.rotation.x += -0.12 * st + Math.sin(T * 12) * 0.05;
    if (st > 0.5) { u.armR.rotation.set(-0.7, 0, -0.5); u.armR.userData.elbow.rotation.x = -1.4; } else { u.body.position.y += Math.abs(Math.sin(T * 12)) * 0.12; } }
  if (flex) { u.armL.rotation.set(0, 0, -1.5 * flex); u.armR.rotation.set(0, 0, 1.5 * flex); u.armL.userData.elbow.rotation.set(0, 0, -1.7 * flex); u.armR.userData.elbow.rotation.set(0, 0, 1.7 * flex); }
  if (scare) { u.armL.rotation.set(-2.0, 0, 0.4); u.armR.rotation.set(-2.0, 0, -0.4); }
  if (punch) { u.armR.rotation.set(-1.6 * punch, 0, 0); }
  if (guns) {   // signature 'finger guns' at the camera with a cocky head tilt (Tank's roast-line move)
    const pump = Math.max(0, Math.sin(T * 9)) * 0.18 * guns;
    u.armL.rotation.set(-1.45 * guns - pump, 0, 0.42 * guns); u.armR.rotation.set(-1.45 * guns - pump, 0, -0.42 * guns);
    u.armL.userData.elbow.rotation.set(-0.15 * guns, 0, 0); u.armR.userData.elbow.rotation.set(-0.15 * guns, 0, 0);
    u.neck.rotation.z = 0.2 * guns; u.neck.rotation.x -= 0.12 * guns; u.torsoG.rotation.z = -0.07 * guns;
  }
}
