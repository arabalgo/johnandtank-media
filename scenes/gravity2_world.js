// ===== JOHN & TANK: "GRAVITY DISCO" (gf2, ~32 s, 11 Dec 2026). Prefix: g2. Needs town_base + jt_world + opp_world.
// Princess' Gravity Disco: every beat (= every line) gravity points at a new surface. John tumbles, guests tumble, Princess floats.
// From beat 9 Tank is "heavy": he stays on the floor. Beat 13 he sits on the DJ button, beat 14 gravity stops and Princess lands in her own cake.
const G2X = 4000, G2Z = 0;
const G2P = (x, y, z) => V(G2X + x, y, G2Z + z);
const G2W = 7, G2H = 22, G2Z0 = -9, G2Z1 = 5;
const G2FALL = 0.45;
//                 1        2       3       4        5        6       7       8        9       10       11      12      13      14       15       16
const G2SURF = [null, 'floor', 'ceil', 'left', 'floor', 'right', 'ceil', 'left', 'floor', 'ceil', 'right', 'ceil', 'left', 'ceil', 'floor', 'floor', 'floor'];
const G2WHO = [null, 'prin', 'prin', 'jon', 'jon', 'jon', 'tank', 'prin', 'jon', 'tank', 'prin', 'tank', 'jon', 'tank', 'prin', 'jon', 'tank'];
const G2WORD = { floor: 'DOWN!', ceil: 'UP!', left: 'LEFT!', right: 'RIGHT!' };
const G2ARR = { floor: '↓', ceil: '↑', left: '←', right: '→' };
const G2TH = { floor: 0, ceil: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 };
const g2Up = (th) => [-Math.sin(th), Math.cos(th)];
const g2Tank9 = (k) => k >= 9 && k <= 13;                         // Tank is heavy: planted on the floor

// ---- room
const g2Room = new THREE.Group(); scene.add(g2Room);
const g2Check = (a, b) => canvasTex(128, 128, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } }, [7, 7]);
const g2Mat = { floor: M('#ffffff', { map: g2Check('#4aa3ff', '#2c7be0'), roughness: 0.6 }), ceil: M('#ffffff', { map: g2Check('#ffb347', '#ff8a1f'), roughness: 0.6 }),
  left: M('#ffffff', { map: g2Check('#66e08a', '#33c466'), roughness: 0.6 }), right: M('#ffffff', { map: g2Check('#ff7ab8', '#e8458f'), roughness: 0.6 }) };
const g2BackM = M('#ffffff', { map: g2Check('#efe6ff', '#d7c8f7'), roughness: 0.9 });
B(G2W * 2 + 0.8, 0.4, G2Z1 - G2Z0, g2Mat.floor, 0, -0.2, (G2Z0 + G2Z1) / 2, g2Room);
const g2Others = [B(G2W * 2 + 0.8, 0.4, G2Z1 - G2Z0, g2Mat.ceil, 0, G2H + 0.2, (G2Z0 + G2Z1) / 2, g2Room), B(0.4, G2H, G2Z1 - G2Z0, g2Mat.left, -G2W - 0.2, G2H / 2, (G2Z0 + G2Z1) / 2, g2Room),
  B(0.4, G2H, G2Z1 - G2Z0, g2Mat.right, G2W + 0.2, G2H / 2, (G2Z0 + G2Z1) / 2, g2Room), B(G2W * 2, G2H, 0.4, g2BackM, 0, G2H / 2, G2Z0 - 0.2, g2Room)];
g2Others.forEach(o => { o.castShadow = false; o.receiveShadow = false; });
g2Room.position.set(G2X, 0, G2Z);
const g2Glow = (surf) => { for (const k of Object.keys(g2Mat)) { const m = g2Mat[k]; m.emissive = new THREE.Color(k === surf ? '#ffffff' : '#000000'); m.emissiveIntensity = k === surf ? 0.28 : 0; } };
const g2Void = B(200, 200, 2, M('#1c1633', { roughness: 1 }), G2X, 11, G2Z - 40); g2Void.castShadow = false;
// DJ button (floor, right side) + sign
const g2BtnBase = Cy(1.5, 1.5, 0.25, M('#37474f'), G2X + 5.0, 0.12, G2Z + 2.2, scene, 24);
const g2BtnM = M('#e53935', { emissive: '#e53935', emissiveIntensity: 0.5 }); const g2Btn = Cy(1.1, 1.1, 0.4, g2BtnM, G2X + 5.0, 0.45, G2Z + 2.2, scene, 24);

// ---- cast: Princess (+crown) and three guest dogs
const g2Prin = makeTank({ fur: '#f3ece0', white: '#ffffff', collar: '#ff4fa3', spike: '#ffd54f', scale: 0.7 }); scene.add(g2Prin);
const g2Crown = new THREE.Group(); scene.add(g2Crown); Cy(0.55, 0.45, 0.45, M('#ffd54f', { roughness: 0.3 }), 0, 0, 0, g2Crown, 10); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; Sp(0.14, M('#ffd54f'), Math.sin(a) * 0.5, 0.32, Math.cos(a) * 0.5, g2Crown, 8); }
const g2Guest = [makeTank({ fur: '#6d4c41', white: '#d7ccc8', collar: '#1565c0', spike: '#bdbdbd', scale: 0.4 }), makeTank({ fur: '#fbc02d', white: '#fff8e1', collar: '#43a047', spike: '#bdbdbd', scale: 0.4 }), makeTank({ fur: '#424242', white: '#bdbdbd', collar: '#e53935', spike: '#bdbdbd', scale: 0.4 })];
g2Guest.forEach(g => scene.add(g));
const G2OBJ = { jon, tank, prin: g2Prin, g1: g2Guest[0], g2: g2Guest[1], g3: g2Guest[2] };
const G2C = { jon: { s: -4.2, z: 0.4, h: 2.9 }, prin: { s: -0.6, z: 1.3, h: 1.35 }, tank: { s: 3.0, z: 2.2, h: 1.65 }, g1: { s: -5.6, z: -3.2, h: 0.85 }, g2: { s: 1.9, z: -4.0, h: 0.85 }, g3: { s: 5.6, z: -3.0, h: 0.85 } };

// ---- props: 8 party toys + golden bone + cake
const G2PROPS = [];
{ const cols = ['#ff4d4d', '#ffe14d', '#4d9bff', '#5be07a', '#ff9a3c', '#ff7ab8', '#b07cff', '#ffffff'];
  for (let i = 0; i < 8; i++) { const isBall = i % 2 === 1, r = isBall ? 0.75 : 0.65;
    const m = isBall ? Sp(r, M(cols[i], { roughness: 0.35 }), 0, 0, 0, scene, 16) : B(r * 2, r * 2, r * 2, M(cols[i], { roughness: 0.45 }), 0, 0, 0, scene);
    m.visible = false; G2PROPS.push({ m, r, i }); } }
const g2Bone = new THREE.Group(); scene.add(g2Bone); { const gm = M('#ffc107', { roughness: 0.25, metalness: 0.4 }); B(2.0, 0.4, 0.4, gm, 0, 0, 0, g2Bone); for (const sx of [-1, 1]) for (const sy of [-0.22, 0.22]) Sp(0.3, gm, sx * 1.05, sy, 0, g2Bone, 10); }
const g2Cake = new THREE.Group(); scene.add(g2Cake); { Cy(2.1, 2.1, 0.9, M('#f6c8d8', { roughness: 0.7 }), 0, 0.45, 0, g2Cake, 20); Cy(1.5, 1.5, 0.7, M('#fff3e0', { roughness: 0.7 }), 0, 1.25, 0, g2Cake, 20); Sp(0.3, M('#e53935'), 0, 1.75, 0, g2Cake, 10); }
const g2Cream = []; for (let i = 0; i < 7; i++) { const c = Sp(0.35 + hash(i) * 0.3, M('#fff3e0', { roughness: 0.6 }), 0, 0, 0, scene, 10); c.visible = false; g2Cream.push(c); }

// ---- HUD
const g2Font = 'bold 150px DejaVu Sans, sans-serif';
const g2WordS = {}; for (const [k, w] of Object.entries(G2WORD)) { g2WordS[k] = textSprite(w, { w: 5, color: '#ffffff', bg: null, font: g2Font, stroke: '#7b1fa2' }); g2WordS[k].visible = false; }
const g2ArrS = {}; for (const [k, a] of Object.entries(G2ARR)) { g2ArrS[k] = textSprite(a, { w: 3, color: '#ffe14d', bg: null, font: 'bold 260px DejaVu Sans, sans-serif', stroke: '#b71c1c' }); g2ArrS[k].visible = false; }
const g2Hook = textSprite('GRAVITY DISCO!', { w: 7, color: '#ffe14d', bg: null, font: g2Font, stroke: '#b71c1c' }); g2Hook.visible = false;
const g2Stop = textSprite('GRAVITY OFF!', { w: 7, color: '#7CFC8A', bg: null, font: g2Font, stroke: '#1b5e20' }); g2Stop.visible = false;
const g2P2 = textSprite('PART 2?', { w: 7, color: '#ffffff', bg: null, font: g2Font, stroke: '#d81b60' }); g2P2.visible = false;

// ---- poses
const g2Surf = (who, k) => (who === 'tank' && g2Tank9(k)) ? 'floor' : G2SURF[k];
function g2Spot(surf, who, kk) {
  const c = G2C[who], jit = (hash(kk * 3 + c.h * 11 + who.length * 5) - 0.5) * 1.6, th = G2TH[surf], u = g2Up(th); let x, y, z = c.z;
  if (surf === 'floor') { x = c.s + jit; y = 0; } else if (surf === 'ceil') { x = c.s + jit; y = G2H; } else if (surf === 'left') { x = -G2W; y = 11 + c.s * 1.5 + jit; } else { x = G2W; y = 11 + c.s * 1.5 + jit; }
  if (surf === 'floor') {
    if (who === 'tank') x = kk >= 11 ? 5.0 : (kk >= 8 ? 3.0 : x);
    if (kk >= 14) { if (who === 'jon') x = kk >= 15 ? 2.8 : -4.2; if (who === 'prin') { x = -0.6; z = 1.3; y = 0.6; } if (who === 'g1') x = -5.6; if (who === 'g2') x = 1.0; if (who === 'g3') x = 5.6; }
  }
  return { c: V(x + u[0] * c.h, y + u[1] * c.h, z), th, h: c.h, surf };
}
const g2Spin = (k, who) => who === 'jon' ? (k % 2 ? 1 : -1) * Math.PI * 2 : 0;
function g2Place(who, k, tb, delay = 0) {
  const o = G2OBJ[who], pk = k === 1 ? 16 : k - 1, ps = k === 1 ? 'ceil' : g2Surf(who, k - 1), ns = g2Surf(who, k);
  const A = g2Spot(ps, who, pk), Bn = g2Spot(ns, who, k), same = A.surf === Bn.surf;
  const dur = (who === 'tank' && k === 11) ? 1.6 : (who === 'jon' && k === 15) ? 1.1 : (same ? 0.7 : G2FALL);
  const u = clamp01((tb + (k === 1 ? 0.3 : 0) - delay) / dur), eu = same ? ease(u) : u * u;
  let d = Bn.th - A.th; d = ((d + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  const th = same ? Bn.th : A.th + (d + g2Spin(k, who)) * ease(u);
  const c = A.c.clone().lerp(Bn.c, eu), up = g2Up(th), h = Bn.h; if (same) c.y += Math.sin(u * Math.PI) * 0.45;
  o.visible = true; o.rotation.set(0, 0, th); o.position.set(G2X + c.x - up[0] * h, c.y - up[1] * h, G2Z + c.z);
  return { u, c, th };
}
function g2PropSpot(p, surf, kk) {
  const a = (hash(p.i * 5 + kk * 11) - 0.5) * 2, b = hash(p.i * 7 + kk * 3 + 1), r = p.r, th = G2TH[surf], u = g2Up(th); let x, y;
  if (surf === 'floor') { x = a * 5.8; y = r; } else if (surf === 'ceil') { x = a * 5.8; y = G2H - r; } else if (surf === 'left') { x = -G2W + r; y = 11 + a * 9; } else { x = G2W - r; y = 11 + a * 9; }
  return { p: V(x, y, G2Z0 + 1.5 + b * 10), u };
}
// generic falling thing (props, bone, cake, crown): spotFn(surf, kk) -> {p, u}
function g2Fall(obj, spotFn, k, tb, delay, spin = 1) {
  const ps = k === 1 ? 'ceil' : G2SURF[k - 1], pk = k === 1 ? 16 : k - 1, A = spotFn(ps, pk), Bn = spotFn(G2SURF[k], k);
  const uu = clamp01((tb + (k === 1 ? 0.3 : 0) - delay) / G2FALL), p = A.p.clone().lerp(Bn.p, uu * uu), tl = tb - delay - G2FALL;
  if (uu >= 1 && tl > 0) { const bn = 0.9 * Math.exp(-tl * 4.5) * Math.abs(Math.sin(tl * 10)); p.x += Bn.u[0] * bn; p.y += Bn.u[1] * bn; }
  obj.visible = true; obj.position.set(G2X + p.x, p.y, G2Z + p.z); obj.rotation.set(uu < 1 ? uu * 3 * spin : 0, 0, uu < 1 ? uu * 4 * spin : 0);
  return uu;
}
const g2CakeSpot = (surf, kk) => { if (kk >= 14) return { p: V(-0.6, 0, 1.3), u: [0, 1] }; const q = g2PropSpot({ r: 1.0, i: 11 }, surf, kk); q.p.y += surf === 'floor' ? -0.35 : 0; return q; };
const g2BoneSpot = (surf, kk) => { if (kk >= 14) return { p: V(-2.4, 0.5, 2.6), u: [0, 1] }; return g2PropSpot({ r: 0.5, i: 10 }, surf, kk); };
const g2CrownSpot = (surf, kk) => { if (kk >= 14) return { p: V(1.0, 0.3, 2.8), u: [0, 1] }; return g2PropSpot({ r: 0.4, i: 12 }, surf, kk); };

function resetC() {
  G2PROPS.forEach(p => { p.m.visible = false; }); g2Bone.visible = false; g2Cake.visible = false; g2Crown.visible = false; g2Cream.forEach(c => { c.visible = false; });
  [g2Prin, ...g2Guest].forEach(c => { c.visible = false; });
  Object.values(g2WordS).forEach(s => { s.visible = false; }); Object.values(g2ArrS).forEach(s => { s.visible = false; }); g2Hook.visible = false; g2Stop.visible = false; g2P2.visible = false;
  JT.visible = false; sign.visible = false; jonR.visible = false;
  env({ x: G2X, z: G2Z, sunC: '#fff4e0', sunI: 1.6, hemiI: 1.9, exp: 1.06, top: '#2a1f4d', mid: '#2a1f4d', bot: '#2a1f4d', fog: '#1c1633', fogN: 120, fogF: 400, sunOff: [-10, 40, 30] });
}
const g2Txt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.22); s.scale.set(k, k / 2, 1); s.position.copy(G2P(x, y, z)); };

const SHOTSG2 = {
  g2_beat(t, T, d, L) {
    const k = L.i, surf = G2SURF[k], who = G2WHO[k], calm = k >= 14;
    g2Glow(surf);
    // John
    const pj = g2Place('jon', k, t), jl = pj.u >= 1, jonFalling = !jl && !(k === 15);
    animJon(jon, T, { expr: k >= 15 ? 'happy' : (jonFalling ? 'shocked' : (t - G2FALL < 0.35 ? 'dizzy' : 'scared')), scare: (jl || k >= 14) ? 0.3 : 1, talk: who === 'jon' ? 1 : 0, hit: who === 'jon' ? 1 : 0 });
    jon.userData.legL.rotation.x = Math.sin(T * 14) * (jl ? 0.2 : 0.9); jon.userData.legR.rotation.x = -Math.sin(T * 14) * (jl ? 0.2 : 0.9);
    // Tank
    const pt = g2Place('tank', k, t, g2Tank9(k) ? 0 : 0.06), tl = pt.u >= 1;
    if (k === 11 && !tl) tank.position.y += Math.abs(Math.sin(T * 9)) * 0.25;
    animTank(tank, T, { expr: g2Tank9(k) ? 'smug' : (tl ? (who === 'tank' ? 'smug' : 'meh') : 'shocked'), talk: who === 'tank' ? 1 : 0, scare: 0 });
    // Princess
    const pp = g2Place('prin', k, t, 0.03); animTank(g2Prin, T, { expr: k >= 14 ? 'sad' : (pp.u < 1 ? 'shocked' : 'smug'), talk: who === 'prin' ? 1 : 0, scare: 0 });
    // guests
    ['g1', 'g2', 'g3'].forEach((gk, i) => { const pg = g2Place(gk, k, t, 0.08 + i * 0.05); animTank(G2OBJ[gk], T, { expr: calm ? 'sad' : (pg.u < 1 ? 'shocked' : 'laugh'), talk: 0, scare: 0 }); });
    // props
    G2PROPS.forEach(pr => g2Fall(pr.m, (s, kk) => g2PropSpot(pr, s, kk), k, t, 0.04 + hash(pr.i + 20) * 0.16));
    g2Fall(g2Bone, g2BoneSpot, k, t, 0.1, 0.6);
    if (k >= 15) { g2Bone.position.set(jon.position.x + 0.9, 2.0, jon.position.z + 1.1); g2Bone.rotation.set(0, 0, 0.5); }
    const uc = g2Fall(g2Cake, g2CakeSpot, k, t, 0.05, 0.3); if (k >= 14) { const sq = uc >= 1 ? 0.45 + 0.55 * Math.exp(-(t - G2FALL) * 6) : 1; g2Cake.scale.set(1 + (1 - sq) * 0.5, sq, 1 + (1 - sq) * 0.5); g2Cake.rotation.set(0, 0, 0); } else g2Cake.scale.set(1, 1, 1);
    if (k < 14) { const up = g2Up(pp.th); g2Crown.visible = true; g2Crown.position.set(G2X + pp.c.x + up[0] * 1.55, pp.c.y + up[1] * 1.55, G2Z + pp.c.z); g2Crown.rotation.set(0, 0, pp.th); }
    else g2Fall(g2Crown, g2CrownSpot, k, t, 0.0, 1);
    if (k >= 14) g2Cream.forEach((c, i) => { c.visible = t > G2FALL; const a = i * 0.9; c.position.set(G2X - 0.6 + Math.cos(a) * (1.6 + (i % 3) * 0.5), 0.35 + Math.abs(Math.sin(t * 6 + i)) * 0.15 * Math.exp(-(t - G2FALL) * 4), G2Z + 1.3 + Math.sin(a) * 1.4); });
    // button: pressed when Tank sits on it (beat 13 second half)
    g2Btn.position.y = (k >= 13 && (k > 13 || t > 0.9)) ? 0.22 : 0.45; g2BtnM.emissiveIntensity = (k >= 13 && (k > 13 || t > 0.9)) ? 0.1 : 0.5 + 0.3 * Math.sin(T * 8);
    // HUD
    const part = L.parts.find(q => T >= q.start && T < q.end) || L.parts[L.parts.length - 1], isClose = part.kind === 'close';
    if (!calm) { g2ArrS[surf].visible = true; const kk = 6.5 * pop(t, 0, 0.2); g2ArrS[surf].scale.set(kk, kk / 2, 1); g2ArrS[surf].position.copy(G2P(0, 11, G2Z0 + 0.6)); if (!isClose) g2Txt(g2WordS[surf], 4.6, t, 0.02, 0, 19.5, 2.5); }
    if (k === 1 && !isClose) { g2Hook.visible = true; const kk = 10 * (0.94 + 0.06 * Math.sin(T * 9)); g2Hook.scale.set(kk, kk / 2, 1); g2Hook.position.copy(G2P(0, 16.5, 4)); }
    if (k === 14 && !isClose) g2Txt(g2Stop, 5.4, t, 0.3, 0, 17, 4);
    // camera
    const sh = t > G2FALL ? 0.5 * Math.exp(-(t - G2FALL) * 9) * (calm ? 0.3 : 1) : 0, sx = Math.sin(T * 61) * sh, sy = Math.cos(T * 53) * sh;
    const wide = rig(G2P(sx, 10.0 + sy, 29), G2P(0, 9.8, 0), 54);
    const foc = who === 'jon' ? pj : who === 'tank' ? pt : pp, fc = foc.c, cx = Math.max(-5, Math.min(5, fc.x)), cy = Math.max(5, Math.min(17, fc.y));
    const close = rig(G2P(cx * 0.4 + sx, cy + 1.5 + sy, 24), G2P(cx * 0.8, cy, 0), 46);
    return { wide, close };
  },
};
