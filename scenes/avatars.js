// Original blocky characters for Bobo's Cube World, built from boxes in Three.js.
// Faces are painted on canvas textures so expressions can change on any beat.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.0, ...o });
const box = (w, h, d, m, r = 0) => {
  const g = r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
};

// ---------------------------------------------------------------- faces
export const EXPRESSIONS = ['happy', 'smug', 'shocked', 'scared', 'angry', 'laugh', 'sleepy', 'sad'];

function drawFace(ctx, expr, { skin = '#f6d3b3', eye = '#1b1b1b', blink = 0, fox = false, mustache = false, tears = false } = {}) {
  const S = 256;
  if (expr === 'cry') { expr = 'sad'; tears = true; }
  ctx.clearRect(0, 0, S, S);
  if (!fox) { ctx.fillStyle = skin; ctx.fillRect(0, 0, S, S); }
  ctx.fillStyle = eye; ctx.strokeStyle = eye; ctx.lineCap = 'round';
  const L = fox ? 88 : 84, R = fox ? 168 : 172, Y = fox ? 110 : 112;
  const eyeH = expr === 'shocked' || expr === 'scared' ? 34 : expr === 'sleepy' ? 4 : 26;
  const eyeW = expr === 'shocked' || expr === 'scared' ? 22 : 16;
  const h = Math.max(3, eyeH * (1 - blink));
  if (expr === 'laugh' || expr === 'happy' && blink > 0.9) {
    ctx.lineWidth = 9;
    for (const x of [L, R]) { ctx.beginPath(); ctx.arc(x, Y + 8, 16, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  } else {
    for (const x of [L, R]) {
      ctx.beginPath(); ctx.ellipse(x, Y, eyeW, h, 0, 0, Math.PI * 2); ctx.fill();
      if (h > 10) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 5, Y - h * 0.35, 5, 0, 7); ctx.fill(); ctx.fillStyle = eye; }
    }
  }
  ctx.lineWidth = 8;
  if (expr === 'angry' || expr === 'smug') { // brows
    ctx.beginPath(); ctx.moveTo(L - 22, Y - 40); ctx.lineTo(L + 18, Y - (expr === 'angry' ? 26 : 38)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(R + 22, Y - 40); ctx.lineTo(R - 18, Y - (expr === 'angry' ? 26 : 34)); ctx.stroke();
  }
  if (expr === 'scared' || expr === 'sad') {
    ctx.beginPath(); ctx.moveTo(L - 20, Y - 30); ctx.lineTo(L + 16, Y - 42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(R + 20, Y - 30); ctx.lineTo(R - 16, Y - 42); ctx.stroke();
  }
  const M = fox ? 178 : 182; ctx.lineWidth = 8;
  ctx.beginPath();
  switch (expr) {
    case 'happy': ctx.arc(128, M - 18, 28, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); break;
    case 'laugh': ctx.fillStyle = '#5a1a1a'; ctx.arc(128, M - 16, 32, 0, Math.PI); ctx.fill(); ctx.fillStyle = eye; break;
    case 'smug': ctx.moveTo(100, M); ctx.quadraticCurveTo(140, M + 6, 164, M - 14); ctx.stroke(); break;
    case 'shocked': ctx.fillStyle = '#5a1a1a'; ctx.ellipse(128, M, 16, 22, 0, 0, 7); ctx.fill(); ctx.fillStyle = eye; break;
    case 'scared': ctx.moveTo(100, M); for (let i = 0; i <= 6; i++) ctx.lineTo(100 + i * 9.5, M + (i % 2 ? -7 : 7)); ctx.stroke(); break;
    case 'angry': ctx.arc(128, M + 22, 26, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); break;
    case 'sad': ctx.arc(128, M + 18, 24, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); break;
    case 'sleepy': ctx.moveTo(112, M); ctx.lineTo(144, M); ctx.stroke(); break;
  }
  if (fox) { ctx.fillStyle = '#222'; ctx.beginPath(); ctx.ellipse(128, 146, 12, 8, 0, 0, 7); ctx.fill(); }
  if (mustache) {
    ctx.fillStyle = '#8f8f8f';
    ctx.beginPath(); ctx.ellipse(100, 152, 34, 14, -0.25, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(156, 152, 34, 14, 0.25, 0, 7); ctx.fill();
  }
  if (tears) {
    ctx.fillStyle = '#7fd4ff';
    for (const x of [L, R]) { ctx.beginPath(); ctx.ellipse(x, Y + 40, 7, 16, 0, 0, 7); ctx.fill(); }
  }
}

function faceDecal(size, opts) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: !!opts.fox, roughness: 0.5 });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m);
  let cur = '';
  plane.userData.set = (expr, blink = 0) => {
    const key = expr + blink.toFixed(2);
    if (key === cur) return; cur = key;
    drawFace(cv.getContext('2d'), expr, { ...opts, blink }); tex.needsUpdate = true;
  };
  plane.userData.set('happy');
  return plane;
}

// ---------------------------------------------------------------- humanoid avatar
// Joint groups (shoulders/hips/neck) so limbs swing naturally. Units: 1 = one stud-ish block.
export function makeAvatar({ shirt = '#2f7fd6', pants = '#1e2f6b', skin = '#f6d3b3', hair = '#1c1c1c', scarf = '#d8262c',
  hat = null, glow = false, mustache = false, eye = '#1b1b1b' } = {}) {
  const root = new THREE.Group();
  const mat = (c) => glow
    ? new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, transparent: true, opacity: 0.78, roughness: 0.3 })
    : new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 });
  const body = new THREE.Group(); root.add(body);
  const torso = box(2, 2, 1, mat(shirt), 0.08); torso.position.y = 3; body.add(torso);

  const limb = (x, y, color, len = 2, hand = null) => {
    const j = new THREE.Group(); j.position.set(x, y, 0);
    const m = box(0.95, len, 0.95, mat(color), 0.06); m.position.y = -len / 2; j.add(m);
    if (hand) { const hnd = box(0.9, 0.5, 0.9, mat(hand), 0.08); hnd.position.y = -len + 0.15; j.add(hnd); }
    body.add(j); return j;
  };
  const armL = limb(-1.5, 3.9, shirt, 1.9, skin), armR = limb(1.5, 3.9, shirt, 1.9, skin);
  const legL = limb(-0.5, 2, pants), legR = limb(0.5, 2, pants);

  const neck = new THREE.Group(); neck.position.y = 4; body.add(neck);
  const head = box(1.5, 1.5, 1.5, mat(skin), 0.22); head.position.y = 0.85; neck.add(head);
  const face = faceDecal(1.35, { skin, mustache, eye }); face.position.set(0, 0.85, 0.756); neck.add(face);
  if (glow) face.material.emissive = new THREE.Color('#9dffb0'), face.material.emissiveIntensity = 0.35, face.material.emissiveMap = face.material.map;
  // blocky hair (or a cap)
  const hm = mat(hat || hair);
  if (hat) {
    const crown = box(1.62, 0.55, 1.62, hm, 0.08); crown.position.set(0, 1.75, 0); neck.add(crown);
    const brim = box(1.62, 0.12, 0.7, hm, 0.03); brim.position.set(0, 1.5, 0.95); neck.add(brim);
  } else {
  const cap = box(1.62, 0.45, 1.62, hm, 0.05); cap.position.set(0, 1.62, -0.02); neck.add(cap);
  const back = box(1.62, 1.0, 0.3, hm, 0.04); back.position.set(0, 1.2, -0.68); neck.add(back);
  for (let i = 0; i < 5; i++) { // fringe blocks
    const f = box(0.34, 0.22 + (i % 2) * 0.16, 0.3, hm, 0.03); f.position.set(-0.64 + i * 0.32, 1.32 - (i % 2) * 0.08, 0.68); neck.add(f);
  }
  for (const s of [-1, 1]) { const side = box(0.22, 0.7, 1.4, hm, 0.03); side.position.set(s * 0.8, 1.3, -0.05); neck.add(side); }
  }

  // scarf: ring + waving tail
  const sm = mat(scarf || '#000');
  const ring = box(1.7, 0.42, 1.2, sm, 0.1); ring.position.y = 4.05; body.add(ring);
  const tails = [];
  let parent = body, px = 0.55, py = 3.95, pz = -0.55;
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group(); g.position.set(px, py, pz); parent.add(g);
    const seg = box(0.42, 0.34, 0.5, sm, 0.05); seg.position.z = -0.25; g.add(seg);
    tails.push(g); parent = g; px = 0; py = 0; pz = -0.48;
  }

  const scarfParts = [ring, tails[0]];
  if (!scarf) scarfParts.forEach(p => p.visible = false);
  root.userData = { body, torso, armL, armR, legL, legR, neck, face, tails, scarfParts, scarfMat: sm, kind: 'avatar' };
  return root;
}

// ---------------------------------------------------------------- blocky fox
export function makeFox({ fur = '#f08a24', white = '#fff4e6', bear = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const fm = mat(fur), wm = mat(white), dm = mat('#3a2418');
  const torso = box(1.1, 0.9, 1.7, fm, 0.1); torso.position.y = 1.05; body.add(torso);
  const chest = box(0.9, 0.6, 0.2, wm, 0.05); chest.position.set(0, 1.0, 0.86); body.add(chest);
  const legs = [];
  for (const [x, z] of [[-0.35, 0.6], [0.35, 0.6], [-0.35, -0.6], [0.35, -0.6]]) {
    const j = new THREE.Group(); j.position.set(x, 0.75, z);
    const l = box(0.32, 0.75, 0.32, fm, 0.04); l.position.y = -0.37; j.add(l);
    const paw = box(0.34, 0.18, 0.36, dm, 0.04); paw.position.y = -0.7; j.add(paw);
    body.add(j); legs.push(j);
  }
  const neck = new THREE.Group(); neck.position.set(0, 1.45, 0.75); body.add(neck);
  const head = box(1.15, 1.0, 1.0, fm, 0.14); head.position.y = 0.35; neck.add(head);
  const cheeks = box(1.17, 0.42, 0.6, wm, 0.08); cheeks.position.set(0, 0.08, 0.25); neck.add(cheeks);
  const snout = box(0.5, 0.36, 0.4, wm, 0.08); snout.position.set(0, 0.12, 0.62); neck.add(snout);
  for (const s of [-1, 1]) {
    if (bear) { const e = box(0.38, 0.38, 0.2, fm, 0.12); e.position.set(s * 0.42, 0.95, 0); neck.add(e); continue; }
    const ear = box(0.34, 0.5, 0.18, fm, 0.04); ear.position.set(s * 0.36, 1.05, 0.05); ear.rotation.z = -s * 0.15; neck.add(ear);
    const inner = box(0.18, 0.3, 0.05, dm); inner.position.set(s * 0.36, 1.02, 0.15); inner.rotation.z = -s * 0.15; neck.add(inner);
  }
  const face = faceDecal(1.0, { fox: true, eye: '#141414' }); face.position.set(0, 0.42, 0.505); neck.add(face);
  const tail = [];
  let parent = body, pos = [0, 1.25, -0.85];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
    const seg = box(0.5 - i * 0.03, 0.5 - i * 0.03, 0.55, i === 3 ? wm : fm, 0.08); seg.position.z = -0.27; g.add(seg);
    tail.push(g); parent = g; pos = [0, 0, -0.5];
  }
  tail[0].rotation.x = 0.6;
  if (bear) tail.slice(1).forEach(g => g.visible = false);
  const cap = new THREE.Group(); cap.visible = false; neck.add(cap);
  const cm = mat('#3d6fd1');
  const cr = box(0.8, 0.32, 0.8, cm, 0.06); cr.position.set(0, 0.98, 0); cap.add(cr);
  const cb = box(0.8, 0.07, 0.4, cm, 0.02); cb.position.set(0, 0.84, 0.55); cap.add(cb);
  root.userData = { body, legs, neck, face, tail, cap, kind: 'fox' };
  return root;
}

// ---------------------------------------------------------------- animation helpers
// t: seconds. walk: 0..1 amount of walking. scare: 0..1 trembling.
export function animateAvatar(a, t, { walk = 0, wave = 0, scare = 0, jump = 0, expr = 'happy', look = 0 } = {}) {
  const u = a.userData, s = Math.sin(t * 9);
  u.armL.rotation.x = s * 0.8 * walk; u.armR.rotation.x = -s * 0.8 * walk;
  u.legL.rotation.x = -s * 0.7 * walk; u.legR.rotation.x = s * 0.7 * walk;
  u.body.position.y = Math.abs(Math.sin(t * 9)) * 0.18 * walk + jump;
  if (wave) { u.armR.rotation.z = 2.6; u.armR.rotation.x = Math.sin(t * 12) * 0.4; } else { u.armR.rotation.z = 0; }
  const tr = scare ? Math.sin(t * 55) * 0.05 * scare : 0;
  u.body.position.x = tr; u.body.rotation.z = tr * 0.6;
  if (scare) { u.armL.rotation.z = -0.35 * scare; u.armR.rotation.z = 0.35 * scare; u.armL.rotation.x = -0.45 * scare + tr * 4; u.armR.rotation.x = -0.45 * scare - tr * 4; u.neck.position.y = 4 - 0.12 * scare; }
  u.neck.rotation.y = look + Math.sin(t * 1.3) * 0.08;
  u.neck.rotation.x = Math.sin(t * 2.1) * 0.04;
  u.torso.scale.y = 1 + Math.sin(t * 3) * 0.012;           // breathing
  u.tails.forEach((g, i) => { g.rotation.y = Math.sin(t * 6 - i * 0.9) * (0.25 + walk * 0.3); g.rotation.x = -0.25 - walk * 0.25 + Math.sin(t * 5 - i) * 0.1; });
  const blink = (t % 3.1) < 0.12 ? 1 : 0;
  u.face.userData.set(expr, expr === 'laugh' ? 0 : blink);
}

export function animateFox(f, t, { walk = 0, scare = 0, jump = 0, expr = 'happy', look = 0 } = {}) {
  const u = f.userData, s = Math.sin(t * 11);
  u.legs.forEach((l, i) => { l.rotation.x = (i === 0 || i === 3 ? s : -s) * 0.7 * walk; });
  u.body.position.y = Math.abs(s) * 0.1 * walk + jump;
  const tr = scare ? Math.sin(t * 60) * 0.04 * scare : 0;
  u.body.position.x = tr;
  u.neck.rotation.y = look + Math.sin(t * 1.7) * 0.1;
  u.neck.rotation.z = Math.sin(t * 0.9) * 0.06;
  u.tail.forEach((g, i) => { g.rotation.y = Math.sin(t * (scare ? 3 : 8) - i * 0.8) * (scare ? 0.1 : 0.35); if (i) g.rotation.x = scare ? 0.35 : -0.15; });
  u.tail[0].rotation.x = scare ? 1.4 : 0.6;
  const blink = (t % 2.7) < 0.12 ? 1 : 0;
  u.face.userData.set(expr, blink);
}
export { faceDecal };
