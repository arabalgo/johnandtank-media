// Roblox-Studio-style characters for Bobo's Cube World (original designs, built in code).
// Rounded-cylinder heads with classic painted faces, R15-like blocky bodies with clothing details,
// smooth accessory hair. Everything is smooth plastic like a Studio build.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const plastic = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0.0, ...o });   // Roblox SmoothPlastic
export function mesh(g, m) { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; }
export const rbox = (w, h, d, m, r = 0.05) => mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), m);

// ------------------------------------------------------------------ head shape (rounded cylinder)
export function headGeo(r = 0.62, h = 1.2, b = 0.2) {
  const pts = [new THREE.Vector2(0, -h / 2)];
  for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + (i / 6) * Math.PI / 2; pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b)); }
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b)); }
  pts.push(new THREE.Vector2(0, h / 2));
  return new THREE.LatheGeometry(pts, 36);
}

// ------------------------------------------------------------------ faces (classic painted style)
// natural eyes: blinks at irregular 2-4 s intervals (half-closed -> closed -> half-closed) and small saccades every ~1 s
export function eyeLife(T, seed = 0) {
  const h = n => { const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
  let start = 0.5 + h(0) * 1.5, i = 1; while (start + 0.18 < T && i < 400) { start += 2.0 + h(i) * 2.0; i++; }
  const dt = T - start; const blink = dt >= 0 && dt < 0.18 ? (dt < 0.05 || dt >= 0.12 ? 0.5 : 1) : 0;
  let s = 0, j = 0; while (j < 600) { const nx = s + 0.8 + h(1000 + j) * 1.0; if (nx > T) break; s = nx; j++; }
  const lx = h(2000 + j) < 0.4 ? 0 : (h(3000 + j) < 0.5 ? -1 : 1) * (0.5 + 0.5 * h(4000 + j));
  const ly = h(5000 + j) < 0.75 ? 0 : -0.6;
  return { blink, lx: Math.round(lx * 4) / 4, ly: Math.round(ly * 4) / 4 };
}
export function drawFace(g, expr, { lookX = 0, lookY = 0, blink = 0, talk = 0, lift = 0, fox = false, mustache = false, glasses = false, lashes = false, freckles = false, eyeColor = '#4a2e1c' } = {}) {
  const S = 256; g.clearRect(0, 0, S, S);
  const tears = expr === 'cry'; if (tears) expr = 'sad';
  const ink = '#151515'; g.fillStyle = ink; g.strokeStyle = ink; g.lineCap = 'round'; g.lineJoin = 'round';
  const L = 98, R = 158, Y = fox ? 104 : 108;
  const big = expr === 'shocked' || expr === 'scared';
  const line = (pts, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 4) g.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); g.stroke(); };
  const eye = (x, dir) => {                                  // dir -1 left eye, +1 right eye
    const open = 1 - blink * 0.9;
    if (open < 0.3) { line([x - 16, Y + 2, x, Y + 9, x + 16, Y + 2], 5); return; }
    const w = big ? 17 : 16, h = (big ? 19 : 14) * open;
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, Y, w, h, 0, 0, 7); g.fill();
    g.save(); g.beginPath(); g.ellipse(x, Y, w, h, 0, 0, 7); g.clip();
    const ir = big ? 7 : 10; g.fillStyle = eyeColor; g.beginPath(); g.ellipse(x + dir * 1 + lookX * 5, Y + 1 + lookY * 4, ir, ir * 1.15, 0, 0, 7); g.fill();
    g.fillStyle = '#0b0b0b'; g.beginPath(); g.ellipse(x + dir * 1 + lookX * 5, Y + 1 + lookY * 4, ir * 0.5, ir * 0.6, 0, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - 3, Y - 4, big ? 2.5 : 3.5, 0, 7); g.fill(); g.restore();
    g.strokeStyle = ink; line([x - w - 2, Y + 2, x - 2, Y - h - 6, x + w + 2, Y - 2 + dir * 1], 5.5);      // upper lash line
    g.lineWidth = 2; g.beginPath(); g.ellipse(x, Y, w, h, 0, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();  // lower lid
    if (lashes) line([x + dir * (w - 2), Y - h + 2, x + dir * (w + 4), Y - h - 4, x + dir * (w + 8), Y - h - 6], 3.5);
  };
  // eyes
  if (expr === 'laugh' || expr === 'happyclosed') { for (const x of [L, R]) line([x - 15, Y + 6, x, Y - 10, x + 15, Y + 6], 5.5); }
  else if (expr === 'sleepy') { for (const x of [L, R]) line([x - 15, Y + 2, x, Y + 10, x + 15, Y + 2], 5); }
  else if (expr === 'wink') { eye(L, -1); line([R - 15, Y + 6, R, Y - 10, R + 15, Y + 6], 5.5); }
  else if (expr === 'proud') { for (const x of [L, R]) line([x - 15, Y + 6, x, Y - 8, x + 15, Y + 6], 5.5); }
  else if (expr === 'love') { for (const x of [L, R]) { g.fillStyle = '#ff3d71'; g.beginPath(); g.moveTo(x, Y + 15); g.bezierCurveTo(x - 30, Y - 3, x - 14, Y - 26, x, Y - 8); g.bezierCurveTo(x + 14, Y - 26, x + 30, Y - 3, x, Y + 15); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - 8, Y - 8, 3, 0, 7); g.fill(); } g.fillStyle = ink; }
  else if (expr === 'dizzy') { for (const x of [L, R]) { g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i * 0.45, r = 1 + i * 0.4; const px = x + Math.cos(a) * r, py = Y + Math.sin(a) * r; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.stroke(); } }
  else if (expr === 'sus') { lookX = 1; eye(L, -1); eye(R, 1); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(L - 24, Y - 34, 48, 26); g.fillRect(R - 24, Y - 34, 48, 26); g.restore(); for (const x of [L, R]) line([x - 18, Y - 7, x, Y - 8, x + 18, Y - 7], 5.5); }
  else if (expr === 'evil') { eye(L, -1); eye(R, 1); }
  else if (expr === 'worried') { eye(L, -1); eye(R, 1); g.fillStyle = '#6ec6ff'; g.beginPath(); g.ellipse(R + 34, Y - 14, 5, 10, 0.2, 0, 7); g.fill(); g.fillStyle = ink; }
  else if (expr === 'meh') { eye(L, -1); eye(R, 1); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(L - 24, Y - 34, 48, 32); g.fillRect(R - 24, Y - 34, 48, 32); g.restore();
    for (const x of [L, R]) line([x - 18, Y - 2, x, Y - 4, x + 18, Y - 2], 5.5); }
  else { eye(L, -1); eye(R, 1); }
  // brows (thin)
  g.strokeStyle = ink; const by = Y - 28 - lift;
  const brow = (x1, y1, x2, y2, cx, cy) => line([x1, y1, cx ?? (x1 + x2) / 2, cy ?? (y1 + y2) / 2 - 2, x2, y2], 4.5);
  if (expr === 'angry') { brow(L - 18, by - 6, L + 14, by + 6); brow(R + 18, by - 6, R - 14, by + 6); }
  else if (expr === 'smug') { brow(L - 16, by, L + 14, by); brow(R - 14, by - 6, R + 16, by - 10); }
  else if (expr === 'evil') { brow(L - 18, by - 6, L + 14, by + 8); brow(R + 18, by - 6, R - 14, by + 8); }
  else if (expr === 'sus') { brow(L - 16, by + 2, L + 14, by + 2); brow(R - 14, by - 10, R + 16, by - 14); }
  else if (expr === 'worried') { brow(L - 16, by + 4, L + 14, by - 10); brow(R + 16, by + 4, R - 14, by - 10); }
  else if (expr === 'proud') { brow(L - 15, by - 6, L + 13, by - 8, L, by - 13); brow(R - 13, by - 8, R + 15, by - 6, R, by - 13); }
  else if (expr === 'dizzy') { /* no brows */ }
  else if (expr === 'scared' || expr === 'sad') { brow(L - 16, by + 2, L + 14, by - 8); brow(R + 16, by + 2, R - 14, by - 8); }
  else if (expr === 'shocked') { brow(L - 15, by - 8, L + 13, by - 10, L, by - 16); brow(R - 13, by - 10, R + 15, by - 8, R, by - 16); }
  else { brow(L - 15, by - 1, L + 13, by - 3, L, by - 7); brow(R - 13, by - 3, R + 15, by - 1, R, by - 7); }
  // mouth (small)
  const M = fox ? 168 : 160; g.strokeStyle = ink; g.lineWidth = 4.5;
  const open = (w, h, y = M + 2, teeth = true) => {
    g.fillStyle = '#5a1f1f'; g.beginPath(); g.ellipse(128, y, w, h, 0, 0, 7); g.fill();
    if (teeth) {   // Bobo's talking mouth: a white upper row of teeth inside the opening
      g.save(); g.beginPath(); g.ellipse(128, y, w, h, 0, 0, 7); g.clip();
      const th = Math.max(4, h * 0.52); g.fillStyle = '#ffffff'; g.fillRect(128 - w, y - h, w * 2, th);
      g.fillStyle = 'rgba(0,0,0,0.20)'; for (let i = -2; i <= 2; i++) g.fillRect(128 + i * w * 0.40 - 1, y - h, 2, th);
      g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(128 - w, y - h + th - 2, w * 2, 2);
      g.restore();
    }
    g.lineWidth = 3; g.strokeStyle = ink; g.beginPath(); g.ellipse(128, y, w, h, 0, 0, 7); g.stroke();
  };
  if (talk > 0.5 && expr !== 'laugh' && expr !== 'shocked') { const lv = Math.round(talk); if (lv >= 3) open(14, 20, M + 5); else if (lv === 2) open(20, 14); else open(16, 9); }
  else switch (expr) {
    case 'happy': case 'happyclosed': line([110, M - 2, 128, M + 12, 146, M - 2], 4.5); break;
    case 'laugh': g.fillStyle = '#5a1f1f'; g.beginPath(); g.moveTo(106, M - 6); g.lineTo(150, M - 6); g.quadraticCurveTo(148, M + 22, 128, M + 22); g.quadraticCurveTo(108, M + 22, 106, M - 6); g.fill();
      g.fillStyle = '#ffffff'; g.fillRect(111, M - 6, 34, 6); g.fillStyle = '#e46a7c'; g.beginPath(); g.ellipse(128, M + 16, 10, 5, 0, 0, 7); g.fill(); break;
    case 'smug': line([112, M + 4, 136, M + 8, 150, M - 6], 4.5); break;
    case 'wink': line([110, M, 130, M + 10, 150, M - 8], 4.5); break;
    case 'proud': line([108, M - 4, 128, M + 14, 148, M - 4], 5); break;
    case 'love': line([112, M - 2, 128, M + 10, 144, M - 2], 4.5); g.fillStyle = 'rgba(255,90,120,0.45)'; for (const x of [78, 178]) { g.beginPath(); g.ellipse(x, M - 8, 14, 8, 0, 0, 7); g.fill(); } break;
    case 'tongue': g.fillStyle = '#5a1f1f'; g.beginPath(); g.moveTo(104, M - 6); g.lineTo(152, M - 6); g.quadraticCurveTo(150, M + 16, 128, M + 16); g.quadraticCurveTo(106, M + 16, 104, M - 6); g.fill(); g.fillStyle = '#ff6b8a'; g.beginPath(); g.ellipse(132, M + 18, 13, 14, 0, 0, 7); g.fill(); g.strokeStyle = '#c84a62'; g.lineWidth = 3; g.beginPath(); g.moveTo(132, M + 10); g.lineTo(132, M + 26); g.stroke(); break;
    case 'dizzy': g.lineWidth = 4.5; g.beginPath(); g.moveTo(104, M + 4); for (let i = 0; i <= 10; i++) g.lineTo(104 + i * 4.8, M + 4 + (i % 2 ? -5 : 5)); g.stroke(); break;
    case 'sus': line([114, M + 4, 130, M + 3, 146, M + 1], 4.5); break;
    case 'evil': g.fillStyle = '#5a1f1f'; g.beginPath(); g.moveTo(98, M - 6); g.quadraticCurveTo(128, M + 26, 158, M - 6); g.quadraticCurveTo(128, M + 2, 98, M - 6); g.fill(); g.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) g.fillRect(106 + i * 9.5, M - 4, 7, 7); break;
    case 'worried': g.lineWidth = 4.5; g.beginPath(); g.moveTo(112, M + 6); g.quadraticCurveTo(120, M - 2, 128, M + 6); g.quadraticCurveTo(136, M + 14, 144, M + 6); g.stroke(); break;
    case 'shocked': open(9, 13, M + 4, false); break;
    case 'scared': g.lineWidth = 4; g.beginPath(); g.moveTo(108, M + 4); for (let i = 0; i <= 8; i++) g.lineTo(108 + i * 5, M + 4 + (i % 2 ? -4 : 4)); g.stroke(); break;
    case 'angry': case 'sad': line([112, M + 8, 128, M - 4, 144, M + 8], 4.5); break;
    case 'meh': line([114, M + 2, 128, M + 3, 142, M + 2], 4.5); break;
    case 'sleepy': line([120, M + 2, 128, M + 6, 136, M + 2], 4); break;
  }
  if (fox) { g.fillStyle = ink; g.beginPath(); g.ellipse(128, M - 26, 11, 8, 0, 0, 7); g.fill(); }
  if (mustache) { g.fillStyle = '#4a3020'; g.beginPath(); g.ellipse(112, M - 14, 18, 8, -0.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(144, M - 14, 18, 8, 0.2, 0, 7); g.fill(); }
  if (glasses) { g.lineWidth = 5; g.strokeStyle = '#222'; for (const x of [L, R]) { g.beginPath(); g.arc(x, Y, 23, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(L + 23, Y); g.lineTo(R - 23, Y); g.stroke(); }
  if (freckles) { g.fillStyle = '#c47a52'; for (const [x, y] of [[82, 138], [92, 143], [78, 147], [174, 138], [164, 143], [178, 147]]) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); } }
  if (tears) { g.fillStyle = '#6ec6ff'; for (const x of [L, R]) { g.beginPath(); g.ellipse(x + 4, Y + 30, 5, 12, 0, 0, 7); g.fill(); } }
}

export function faceOnCylinder(r, h, opts) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const g = new THREE.CylinderGeometry(r, r, h, 24, 1, true, -1.05, 2.1);
  const f = new THREE.Mesh(g, m); f.renderOrder = 2;
  let cur = '';
  f.userData.set = (expr, blink = 0, talk = 0, lookX = 0, lookY = 0, lift = 0) => {
    const key = expr + blink.toFixed(1) + talk + '|' + lookX + '|' + lookY + '|' + lift;
    if (key === cur) return; cur = key; drawFace(cv.getContext('2d'), expr, { ...opts, blink, talk, lookX, lookY, lift }); tex.needsUpdate = true;
  };
  f.userData.set('happy'); return f;
}
export function faceOnPlane(size, opts) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); f.renderOrder = 2;
  let cur = '';
  f.userData.set = (expr, blink = 0, talk = 0, lookX = 0, lookY = 0, lift = 0) => { const key = expr + blink.toFixed(1) + talk + '|' + lookX + '|' + lookY + '|' + lift; if (key === cur) return; cur = key; drawFace(cv.getContext('2d'), expr, { ...opts, fox: true, blink, talk, lookX, lookY }); tex.needsUpdate = true; };
  f.userData.set('happy'); return f;
}

// ------------------------------------------------------------------ clothing textures
function shirtTex(color, style) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, 256, 256);
  const shade = (a) => `rgba(0,0,0,${a})`;
  // soft folds
  g.fillStyle = shade(0.07); g.fillRect(0, 200, 256, 56); g.fillRect(0, 0, 20, 256); g.fillRect(236, 0, 20, 256);
  g.strokeStyle = shade(0.12); g.lineWidth = 3; for (const x of [70, 186]) { g.beginPath(); g.moveTo(x, 150); g.quadraticCurveTo(x + 8, 200, x - 4, 250); g.stroke(); }
  if (style === 'hoodie') { g.fillStyle = shade(0.15); g.beginPath(); g.moveTo(80, 0); g.quadraticCurveTo(128, 60, 176, 0); g.fill(); g.fillStyle = shade(0.1); g.fillRect(70, 160, 116, 50); g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.beginPath(); g.moveTo(112, 30); g.lineTo(108, 90); g.moveTo(144, 30); g.lineTo(148, 90); g.stroke(); }
  else if (style === 'suit') { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(96, 0); g.lineTo(128, 120); g.lineTo(160, 0); g.fill(); g.fillStyle = '#b71c1c'; g.beginPath(); g.moveTo(120, 10); g.lineTo(136, 10); g.lineTo(140, 110); g.lineTo(128, 125); g.lineTo(116, 110); g.fill(); g.fillStyle = shade(0.25); g.beginPath(); g.moveTo(96, 0); g.lineTo(128, 120); g.lineTo(108, 256); g.lineTo(86, 256); g.lineTo(80, 0); g.fill(); g.beginPath(); g.moveTo(160, 0); g.lineTo(128, 120); g.lineTo(148, 256); g.lineTo(170, 256); g.lineTo(176, 0); g.fill(); }
  else if (style === 'uniform') { g.fillStyle = '#ffd54f'; g.beginPath(); g.arc(80, 80, 16, 0, 7); g.fill(); g.fillStyle = shade(0.25); g.fillRect(124, 0, 8, 256); g.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) g.fillRect(138, 40 + i * 50, 8, 8); }
  else if (style === 'stripes') { g.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 6; i++) g.fillRect(0, 30 + i * 40, 256, 14); }
  else if (style === 'apron') { g.fillStyle = '#ffffff'; g.fillRect(64, 60, 128, 196); g.fillStyle = '#f48fb1'; g.fillRect(90, 140, 76, 40); }
  // ---- STYLE v5 real fabrics: the reference puts woven cloth on blocky bodies. Flat colour reads as cheap Roblox.
  else if (style === 'plaid') {
    g.fillStyle = 'rgba(0,0,0,0.20)'; g.fillRect(0, 0, 256, 256);
    const band = (a, w, off, vert) => { g.fillStyle = `rgba(255,255,255,${a})`; for (let i = off; i < 256; i += 64) vert ? g.fillRect(i, 0, w, 256) : g.fillRect(0, i, 256, w); };
    band(0.34, 26, 4, false); band(0.34, 26, 4, true); band(0.15, 9, 44, false); band(0.15, 9, 44, true);
    g.strokeStyle = 'rgba(0,0,0,0.30)'; g.lineWidth = 2;
    for (let i = 0; i < 256; i += 64) { g.beginPath(); g.moveTo(i + 38, 0); g.lineTo(i + 38, 256); g.moveTo(0, i + 38); g.lineTo(256, i + 38); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(119, 0, 18, 256);                                   // button placket
    g.fillStyle = '#f7f3e8'; for (let y = 28; y < 256; y += 52) { g.beginPath(); g.arc(128, y, 5, 0, 7); g.fill(); }
  }
  else if (style === 'floral') {
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, 0, 256, 256);
    const pet = ['#ffd3e2', '#fff6cf', '#cfe9ff', '#ffe0c2'];
    for (let i = 0; i < 44; i++) { const x = (i * 73) % 246 + 5, y = (i * 131) % 246 + 5, r = 5 + (i % 3) * 2;
      g.fillStyle = 'rgba(60,110,60,0.45)'; g.fillRect(x - 1, y + r, 2, r + 3);
      g.fillStyle = pet[i % 4]; for (let k = 0; k < 5; k++) { const a = k * 1.2566; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.72, 0, 7); g.fill(); }
      g.fillStyle = '#f6c667'; g.beginPath(); g.arc(x, y, r * 0.6, 0, 7); g.fill(); }
  }
  else if (style === 'knit') {
    g.strokeStyle = 'rgba(255,255,255,0.20)'; g.lineWidth = 3;
    for (let x = 5; x < 256; x += 12) { g.beginPath(); for (let y = 0; y <= 256; y += 8) g.lineTo(x + ((y / 8) % 2 ? 3 : -3), y); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.10)'; for (let y = 0; y < 256; y += 8) g.fillRect(0, y, 256, 2);
  }
  else { g.fillStyle = shade(0.18); g.beginPath(); g.moveTo(96, 0); g.quadraticCurveTo(128, 34, 160, 0); g.fill(); // tee collar
    if (style === 'star') { g.fillStyle = '#ffeb3b'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 18 : 40; g.lineTo(128 + Math.cos(a) * rr, 120 + Math.sin(a) * rr); } g.fill(); }
    if (style === 'cube') { g.fillStyle = '#ffffff'; g.fillRect(104, 96, 48, 48); g.fillStyle = color; g.fillRect(112, 104, 32, 32); } }
  if (['plaid','floral','knit'].includes(style)) weave(g, 256, 256);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// STYLE v5: a fine woven grain over every garment so cloth never reads as flat plastic.
function weave(g, w, h) {
  g.save(); g.globalAlpha = 0.07;
  for (let y = 0; y < h; y += 2) { g.fillStyle = (y % 4) ? '#000000' : '#ffffff'; g.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { g.fillStyle = (x % 6) ? '#000000' : '#ffffff'; g.fillRect(x, 0, 1, h); }
  g.restore();
}
function pantsTex(color, style) {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const g = cv.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, 64, 128);
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(28, 0, 4, 128); g.fillRect(0, 0, 6, 128);
  g.strokeStyle = 'rgba(0,0,0,0.15)'; g.lineWidth = 2; for (let y = 70; y < 120; y += 18) { g.beginPath(); g.moveTo(8, y); g.quadraticCurveTo(32, y + 6, 56, y); g.stroke(); }
  if (style === 'jeans') { g.strokeStyle = 'rgba(255,220,150,0.5)'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(10, 0); g.lineTo(10, 128); g.stroke(); g.setLineDash([]); }
  else if (style === 'cord') { g.fillStyle = 'rgba(0,0,0,0.13)'; for (let x = 0; x < 64; x += 4) g.fillRect(x, 0, 2, 128); }
  else if (style === 'plaid') { g.fillStyle = 'rgba(255,255,255,0.22)'; for (let i = 0; i < 64; i += 16) g.fillRect(i, 0, 6, 128); for (let i = 0; i < 128; i += 16) g.fillRect(0, i, 64, 6);
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1; for (let i = 10; i < 64; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.stroke(); } }
  else if (style === 'floral') { for (let i = 0; i < 30; i++) { const x = (i * 29) % 58 + 3, y = (i * 47) % 122 + 3;
    g.fillStyle = ['#ffd3e2', '#fff6cf', '#cfe9ff'][i % 3]; g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill();
    g.fillStyle = '#f6c667'; g.beginPath(); g.arc(x, y, 1.3, 0, 7); g.fill(); } }
  if (['cord','plaid','floral'].includes(style)) weave(g, 64, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ------------------------------------------------------------------ hair & hats
function addHair(neck, style, color, hy) {
  const m = plastic(color, { roughness: 0.32 }); const add = (o) => { neck.add(o); return o; };
  const capGeo = new THREE.SphereGeometry(0.68, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const cap = (sy = 0.62, y = hy + 0.38) => { const c = add(mesh(capGeo, m)); c.scale.set(1, sy, 1.02); c.position.y = y; return c; };
  if (style === 'spiky') {
    cap();
    // smooth sculpted hair like a Roblox accessory: full cap, bangs over the forehead, side locks, swept-up spikes
    const cone = (r, l, x, y, z, rx, rz, ry = 0) => { const c = add(mesh(new THREE.ConeGeometry(r, l, 20, 1), m)); c.position.set(x, y, z); c.rotation.set(rx, ry, rz); return c; };
    const full = add(mesh(new THREE.SphereGeometry(0.7, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), m)); full.scale.set(1.05, 0.8, 1.07); full.position.y = hy + 0.42;
    for (let i = 0; i < 6; i++) { const x = -0.5 + i * 0.2; cone(0.14, 0.38, x, hy + 0.42 - Math.abs(x) * 0.06, 0.6, Math.PI - 0.3, x * 0.5); }       // bangs, pointing down
    for (const sx of [-1, 1]) { cone(0.16, 0.62, sx * 0.64, hy + 0.22, 0.2, Math.PI, -sx * 0.12); cone(0.16, 0.56, sx * 0.62, hy + 0.24, -0.18, Math.PI, -sx * 0.1); }   // side locks
    for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 1.6; cone(0.2, 0.68, Math.sin(a) * 0.35, hy + 0.98, 0.05 - Math.cos(a) * 0.15, -0.55, -a * 0.6); }   // spikes swept up and back
    for (let i = 0; i < 3; i++) cone(0.2, 0.6, -0.3 + i * 0.3, hy + 0.66, -0.55, -1.2, (i - 1) * 0.3);
    const back = add(rbox(1.36, 0.6, 0.3, m, 0.12)); back.position.set(0, hy + 0.28, -0.52);
  } else if (style === 'curly') {
    for (let i = 0; i < 22; i++) { const a = i * 2.4, rr = 0.55 + (i % 3) * 0.08; const s = add(mesh(new THREE.SphereGeometry(0.27, 10, 8), m));
      s.position.set(Math.cos(a) * rr * (i < 14 ? 1 : 0.5), hy + 0.5 + (i < 14 ? Math.sin(i) * 0.15 : 0.3), Math.sin(a) * rr * (i < 14 ? 1 : 0.5) - 0.08); if (s.position.z > 0.45 && s.position.y < hy + 0.55) s.position.y += 0.2; }
  } else if (style === 'bun' || style === 'pony' || style === 'long') {
    cap(0.66);
    const back = add(rbox(1.38, style === 'long' ? 1.7 : 0.8, 0.38, m, 0.16)); back.position.set(0, hy + (style === 'long' ? -0.2 : 0.2), -0.5);
    if (style === 'bun') { const b = add(mesh(new THREE.SphereGeometry(0.38, 16, 12), m)); b.position.set(0, hy + 1.0, -0.25); }
    if (style === 'pony') { const p = add(rbox(0.4, 1.3, 0.4, m, 0.18)); p.position.set(0, hy + 0.1, -0.85); p.rotation.x = 0.3;
      const tie = add(mesh(new THREE.TorusGeometry(0.2, 0.07, 8, 16), plastic('#e91e63'))); tie.position.set(0, hy + 0.7, -0.78); tie.rotation.x = 1.3; }
  } else if (style === 'cap' || style === 'tophat' || style === 'police' || style === 'chef') {
    const hm = plastic(arguments[4] || '#d32f2f');
    if (style === 'cap') { const c = cap(0.55, hy + 0.42); c.material = hm; const brim = add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 20, 1, false, -Math.PI / 2, Math.PI), hm)); brim.position.set(0, hy + 0.44, 0.45); brim.scale.set(1, 1, 1.3); }
    if (style === 'tophat') { const b = add(mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.08, 24), hm)); b.position.y = hy + 0.6; const t = add(mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.1, 24), hm)); t.position.y = hy + 1.15;
      const band = add(mesh(new THREE.CylinderGeometry(0.635, 0.635, 0.18, 24), plastic('#b71c1c'))); band.position.y = hy + 0.75; }
    if (style === 'police') { const c = cap(0.5, hy + 0.42); c.material = hm; const top = add(mesh(new THREE.CylinderGeometry(0.8, 0.7, 0.32, 24), hm)); top.position.y = hy + 0.82;
      const brim = add(mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.06, 20, 1, false, -Math.PI / 2, Math.PI), plastic('#111'))); brim.position.set(0, hy + 0.5, 0.45);
      const badge = add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 6), plastic('#ffd54f', { metalness: 0.6, roughness: 0.3 }))); badge.rotation.x = Math.PI / 2; badge.position.set(0, hy + 0.84, 0.74); }
    if (style === 'chef') { const t = add(mesh(new THREE.CylinderGeometry(0.66, 0.6, 0.7, 24), plastic('#ffffff'))); t.position.y = hy + 0.85; const p = add(mesh(new THREE.SphereGeometry(0.8, 16, 10), plastic('#ffffff'))); p.position.y = hy + 1.35; p.scale.y = 0.6; }
    if (style !== 'chef' && arguments[5]) { /* hair under hat */ const back = add(rbox(1.36, 0.6, 0.3, m, 0.12)); back.position.set(0, hy + 0.2, -0.52); }
  }
}

// ------------------------------------------------------------------ avatar
export function makeRbx({ skin = '#f2c49b', shirt = '#2f7fd6', shirtStyle = 'tee', pants = '#26324f', pantsStyle = 'jeans', shoes = '#2b2b2b',
  hair = '#1b1b1b', hairStyle = 'spiky', hatColor = null, sleeves = 'short', scarf = null, face = {}, scale = 1 } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const skinM = plastic(skin, { roughness: 0.5 });
  const shirtM = plastic('#ffffff', { map: shirtTex(shirt, shirtStyle) });
  const sleeveM = plastic(shirt); const pantsM = plastic('#ffffff', { map: pantsTex(pants, pantsStyle) }); const shoeM = plastic(shoes, { roughness: 0.6 });
  // torso (shirt) + waist (pants + belt)
  const torso = rbox(2, 1.5, 1, shirtM, 0.02); torso.position.y = 3.25; body.add(torso);
  const waist = rbox(1.98, 0.52, 0.98, plastic(pants), 0.015); waist.position.y = 2.25; body.add(waist);
  const belt = rbox(2.01, 0.12, 1.01, plastic('#1a1a1a'), 0.01); belt.position.y = 2.45; body.add(belt);
  const limb = (x, y, top, topLen, bot, botLen, foot) => {
    const j = new THREE.Group(); j.position.set(x, y, 0);
    const a = rbox(0.98, topLen, 0.98, top, 0.02); a.position.y = -topLen / 2; j.add(a);
    const b = rbox(0.96, botLen, 0.96, bot, 0.02); b.position.y = -topLen - botLen / 2 + 0.02; j.add(b);
    if (foot) { const f = rbox(1.0, 0.34, 1.12, shoeM, 0.04); f.position.set(0, -topLen - botLen + 0.16, 0.1); j.add(f); }
    body.add(j); return j;
  };
  const sl = sleeves === 'long' ? 1.55 : 0.75;
  const armL = limb(-1.5, 3.95, sleeveM, sl, skinM, 1.95 - sl, false), armR = limb(1.5, 3.95, sleeveM, sl, skinM, 1.95 - sl, false);
  const legL = limb(-0.5, 2.0, pantsM, 1.64, pantsM, 0.01, true), legR = limb(0.5, 2.0, pantsM, 1.64, pantsM, 0.01, true);
  const neck = new THREE.Group(); neck.position.y = 4.0; body.add(neck);
  const head = mesh(headGeo(), skinM); head.position.y = 0.64; neck.add(head);
  const f = faceOnCylinder(0.628, 0.98, face); f.position.y = 0.64; neck.add(f);
  addHair(neck, hairStyle, hair, 0.66, hatColor, hatColor && hairStyle !== 'chef');
  if (scarf) { const sm = plastic(scarf, { roughness: 0.7 });
    const ring = mesh(new THREE.TorusGeometry(0.62, 0.2, 10, 24), sm); ring.rotation.x = Math.PI / 2; ring.scale.set(1.15, 0.85, 1); ring.position.y = 4.02; body.add(ring);
    const tail = new THREE.Group(); tail.position.set(0.45, 3.95, 0.5); body.add(tail); const tl = rbox(0.42, 1.05, 0.14, sm, 0.06); tl.position.y = -0.5; tail.add(tl); root.userData.scarfTail = tail; }
  root.scale.setScalar(scale);
  Object.assign(root.userData, { body, torso, armL, armR, legL, legR, neck, head, face: f, kind: 'rbx' });
  return root;
}

// ------------------------------------------------------------------ fox (Reesha)
export function makeFoxRbx({ fur = '#f07a22', white = '#fff4e6', cap = '#1e5bd6' } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const fm = plastic(fur), wm = plastic(white), dm = plastic('#2a1a12');
  const torso = rbox(1.5, 1.25, 2.3, fm, 0.22); torso.position.y = 1.55; body.add(torso);
  const chest = rbox(1.1, 1.0, 0.4, wm, 0.15); chest.position.set(0, 1.5, 1.05); body.add(chest);
  const legs = [[-0.45, 0.75], [0.45, 0.75], [-0.45, -0.75], [0.45, -0.75]].map(([x, z]) => { const j = new THREE.Group(); j.position.set(x, 1.1, z); body.add(j);
    const l = rbox(0.45, 1.0, 0.45, fm, 0.1); l.position.y = -0.5; j.add(l); const p = rbox(0.5, 0.3, 0.55, dm, 0.1); p.position.set(0, -1.0, 0.04); j.add(p); return j; });
  const neck = new THREE.Group(); neck.position.set(0, 2.15, 0.95); body.add(neck);
  const head = rbox(1.5, 1.3, 1.3, fm, 0.28); head.position.set(0, 0.45, 0.2); neck.add(head);
  const snout = rbox(0.8, 0.55, 0.5, wm, 0.18); snout.position.set(0, 0.2, 0.95); neck.add(snout);
  for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.3, 0.7, 4), fm); e.position.set(s * 0.48, 1.3, 0.1); e.rotation.y = Math.PI / 4; neck.add(e);
    const ei = mesh(new THREE.ConeGeometry(0.16, 0.4, 4), wm); ei.position.set(s * 0.48, 1.25, 0.2); ei.rotation.y = Math.PI / 4; neck.add(ei); }
  const f = faceOnPlane(1.4, {}); f.position.set(0, 0.5, 0.86); neck.add(f);
  let capG = null;
  if (cap) { capG = new THREE.Group(); neck.add(capG); const cm = plastic(cap);
    const c = mesh(new THREE.SphereGeometry(0.66, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), cm); c.scale.set(1.1, 0.55, 1); c.position.set(0, 1.05, 0.15); capG.add(c);
    const br = rbox(1.1, 0.07, 0.6, cm, 0.03); br.position.set(0, 1.07, 0.85); capG.add(br); }
  const tail = new THREE.Group(); tail.position.set(0, 1.9, -1.15); body.add(tail);
  const t1 = rbox(0.6, 0.6, 1.2, fm, 0.25); t1.position.set(0, 0.2, -0.5); tail.add(t1); const t2 = rbox(0.55, 0.55, 0.5, wm, 0.22); t2.position.set(0, 0.35, -1.25); tail.add(t2);
  Object.assign(root.userData, { body, neck, legs, tail, face: f, cap: capG, kind: 'fox' });
  return root;
}

// ------------------------------------------------------------------ animation

// ---- face acting (v2): varied mouth shapes, brow beats, head nods/tilts while talking, big "hit" reactions on punchlines
const hsh = (n) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
export function talkLevel(T, talk, seed = 0) { if (!talk) return 0; const n = Math.floor(T * 11 + seed); const r = hsh(n + seed * 7); return r < 0.18 ? 0 : r < 0.5 ? 1 : r < 0.85 ? 2 : 3; }
export function browLift(T, talk, seed = 0, hit = 0) { const beat = talk ? (hsh(Math.floor(T * 2.6) + seed) < 0.45 ? 7 : 0) : 0; return Math.max(beat, hit * 14); }
export function headActing(neck, T, talk, hit, seed = 0) {
  // Fikri 13 Dec: the characters' heads must NOT move while they talk. Only the mouth acts.
  if (hit) { const k = hit * (0.5 + 0.5 * Math.sin(T * 18)); neck.scale.set(1 + 0.12 * k, 1 + 0.18 * hit, 1 + 0.12 * k); neck.rotation.z += Math.sin(T * 11) * 0.12 * hit; }
  else neck.scale.set(1, 1, 1);
}
export function animRbx(a, T, o = {}) {
  const u = a.userData; const { expr = 'happy', walk = 0, run = 0, jump = 0, wave = 0, point = 0, cheer = 0, crouch = 0, draw = 0, talk = 0, scare = 0, look = 0, sit = 0 } = o;
  const E = eyeLife(T, a.id || 0);
  const tl = talkLevel(T, talk, a.id || 0), lf = browLift(T, talk, a.id || 0, o.hit || 0);
  u.face.userData.set(expr, expr === 'laugh' ? 0 : E.blink, tl, E.lx, E.ly, lf);
  const sp = run ? 13 : 8, amp = run ? 1.0 : walk ? 0.6 : 0;
  const s = Math.sin(T * sp) * amp;
  u.legL.rotation.set(s, 0, 0); u.legR.rotation.set(-s, 0, 0);
  u.armL.rotation.set(-s * 0.8, 0, 0.06); u.armR.rotation.set(s * 0.8, 0, -0.06);
  u.body.position.set(0, Math.abs(Math.cos(T * sp)) * 0.14 * (amp > 0 ? 1 : 0) + Math.max(0, jump), 0);
  u.body.rotation.set(run ? 0.18 : 0, 0, 0); u.neck.rotation.set(0, look, 0);
  u.neck.scale.set(1, 1, 1); if (talk || o.hit) headActing(u.neck, T, talk, o.hit || 0, a.id || 0);
  if (scare) { u.body.position.x = Math.sin(T * 60) * 0.05 * scare; u.armL.rotation.set(-2.2, 0, 0.5); u.armR.rotation.set(-2.2, 0, -0.5); }
  if (wave) { u.armR.rotation.set(Math.PI, 0, -0.3 + Math.sin(T * 10) * 0.35); }
  if (point) { u.armR.rotation.set(-1.55, 0, -0.1); }
  if (cheer) { const c = Math.sin(T * 9) * 0.3; u.armL.rotation.set(Math.PI - 0.2, 0, 0.35 + c); u.armR.rotation.set(Math.PI - 0.2, 0, -0.35 - c); u.body.position.y += Math.abs(Math.sin(T * 9)) * 0.5 * cheer; }
  if (crouch || draw) { const k = Math.max(crouch, draw); u.body.position.y -= 1.0 * k; u.legL.rotation.x = -1.3 * k; u.legR.rotation.x = -1.3 * k; u.legL.position.z = 0; u.body.rotation.x = 0.35 * k;
    if (draw) { u.armR.rotation.set(-1.0 + Math.sin(T * 7) * 0.25, Math.cos(T * 7) * 0.3, 0); u.armL.rotation.set(-0.4, 0, 0.2); } }
  if (sit) { u.legL.rotation.x = -1.57; u.legR.rotation.x = -1.57; u.body.position.y -= 1.6; }
  if (u.scarfTail) u.scarfTail.rotation.x = 0.1 + Math.sin(T * 5) * 0.08 + (run ? 0.5 : 0);
}
export function animFoxRbx(f, T, o = {}) {
  const u = f.userData; const { expr = 'happy', walk = 0, run = 0, jump = 0, talk = 0, scare = 0, look = 0, sit = 0 } = o;
  const E = eyeLife(T, f.id || 0);
  u.face.userData.set(expr, E.blink, talk ? (Math.sin(T * 24) > 0 ? 1 : 0) : 0, E.lx, E.ly);
  const sp = run ? 16 : 10, amp = run ? 0.9 : walk ? 0.55 : 0;
  u.legs.forEach((l, i) => l.rotation.x = Math.sin(T * sp + (i === 0 || i === 3 ? 0 : Math.PI)) * amp);
  u.body.position.set(scare ? Math.sin(T * 60) * 0.04 : 0, Math.max(0, jump) + Math.abs(Math.cos(T * sp)) * 0.1 * (amp ? 1 : 0), 0);
  u.body.rotation.set(sit ? -0.35 : 0, 0, 0);
  u.tail.rotation.set(0.2 + Math.sin(T * 3) * 0.1, Math.sin(T * (run ? 14 : 5)) * 0.45, 0);
  u.neck.rotation.set(sit ? 0.3 : 0, look, 0);
}
