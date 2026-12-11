// ===== JOHN & TANK: "Gravity flips on every beat" (visual-wow Short, 11 Dec 2026). Prefix: gf. Needs town_base + jt_world + opp_world.
// One room, 8 beats. On every beat gravity points at a new surface (floor, ceiling, left wall, right wall):
// John, Tank and the props fall across the room and land on it. John tumbles, Tank lands on his paws, bored.
const GFX = 4000, GFZ = 0;                                   // far away from the hallway and the plaza
const GP = (x, y, z) => V(GFX + x, y, GFZ + z);
const GRW = 7, GRH = 22, GRZ0 = -9, GRZ1 = 5;               // room: x -7..7, y 0..22, z -9..5 (front open to the camera)
const GFALL = 0.45;                                           // seconds a fall takes
const GFSURF = [null, 'floor', 'ceil', 'left', 'right', 'floor', 'ceil', 'left', 'ceil'];   // surface that is "down" on beat L.i (beat 8 = start of beat 1 = loop)
const GFWHO = [null, 'tank', 'jon', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank'];             // speaker per line (matches stories/gf1_gravity.yaml)
const GFWORD = { floor: 'DOWN!', ceil: 'UP!', left: 'LEFT!', right: 'RIGHT!' };
const GFARR = { floor: '↓', ceil: '↑', left: '←', right: '→' };
const GFTH = { floor: 0, ceil: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 };         // body rotation (about z) so the feet touch that surface
const gfUp = (th) => [-Math.sin(th), Math.cos(th)];

// ---- room (each surface its own colour; the "down" one glows)
const gfRoom = new THREE.Group(); scene.add(gfRoom);
const gfCheck = (a, b) => canvasTex(128, 128, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); } }, [7, 7]);
const gfMat = { floor: M('#ffffff', { map: gfCheck('#4aa3ff', '#2c7be0'), roughness: 0.6 }), ceil: M('#ffffff', { map: gfCheck('#ffb347', '#ff8a1f'), roughness: 0.6 }),
  left: M('#ffffff', { map: gfCheck('#66e08a', '#33c466'), roughness: 0.6 }), right: M('#ffffff', { map: gfCheck('#ff7ab8', '#e8458f'), roughness: 0.6 }) };
const gfBack = M('#ffffff', { map: gfCheck('#efe6ff', '#d7c8f7'), roughness: 0.9 });
const gfFloorB = B(GRW * 2 + 0.8, 0.4, GRZ1 - GRZ0, gfMat.floor, 0, -0.2, (GRZ0 + GRZ1) / 2, gfRoom);
const gfCeilB = B(GRW * 2 + 0.8, 0.4, GRZ1 - GRZ0, gfMat.ceil, 0, GRH + 0.2, (GRZ0 + GRZ1) / 2, gfRoom);
const gfLeftB = B(0.4, GRH, GRZ1 - GRZ0, gfMat.left, -GRW - 0.2, GRH / 2, (GRZ0 + GRZ1) / 2, gfRoom);
const gfRightB = B(0.4, GRH, GRZ1 - GRZ0, gfMat.right, GRW + 0.2, GRH / 2, (GRZ0 + GRZ1) / 2, gfRoom);
const gfBackB = B(GRW * 2, GRH, 0.4, gfBack, 0, GRH / 2, GRZ0 - 0.2, gfRoom);
[gfCeilB, gfLeftB, gfRightB, gfBackB].forEach(o => { o.castShadow = false; o.receiveShadow = false; });
const gfSurfB = { floor: gfFloorB, ceil: gfCeilB, left: gfLeftB, right: gfRightB };
gfRoom.position.set(GFX, 0, GFZ);
const gfGlow = (surf) => { for (const k of Object.keys(gfMat)) { const m = gfMat[k]; m.emissive = new THREE.Color(k === surf ? '#ffffff' : '#000000'); m.emissiveIntensity = k === surf ? 0.28 : 0; } };
// big dark void around the room (so the frame outside the room is a calm colour, captions stay readable)
const gfVoid = B(200, 200, 2, M('#1c1633', { roughness: 1 }), GFX, 11, GFZ - 40); gfVoid.castShadow = false;

// ---- props that fall with us
const GFPROPS = [];
{ const cols = ['#ff4d4d', '#ffe14d', '#4d9bff', '#5be07a', '#ff9a3c', '#ff7ab8', '#b07cff', '#ffffff'];
  for (let i = 0; i < 8; i++) { const isBall = i % 2 === 1; const r = isBall ? 0.75 : 0.65;
    const m = isBall ? Sp(r, M(cols[i], { roughness: 0.35 }), 0, 0, 0, scene, 16) : B(r * 2, r * 2, r * 2, M(cols[i], { roughness: 0.45 }), 0, 0, 0, scene);
    m.visible = false; GFPROPS.push({ m, r, i }); } }
// ---- HUD sprites: current gravity word + arrow + hook
const gfFont = 'bold 150px DejaVu Sans, sans-serif';
const gfWordS = {}; for (const [k, w] of Object.entries(GFWORD)) { gfWordS[k] = textSprite(w, { w: 5, color: '#ffffff', bg: null, font: gfFont, stroke: '#7b1fa2' }); gfWordS[k].visible = false; }
const gfArrS = {}; for (const [k, a] of Object.entries(GFARR)) { gfArrS[k] = textSprite(a, { w: 3, color: '#ffe14d', bg: null, font: 'bold 260px DejaVu Sans, sans-serif', stroke: '#b71c1c' }); gfArrS[k].visible = false; }
const gfHook = textSprite('GRAVITY FLIPS!', { w: 7, color: '#ffe14d', bg: null, font: gfFont, stroke: '#b71c1c' }); gfHook.visible = false;

// ---- geometry of a standing pose: spot = where the BODY CENTRE is when standing on `surf` (and the rotation)
function gfSpot(surf, who, kk) {
  const j = who === 'jon', jit = (hash(kk * 3 + (j ? 1 : 7)) - 0.5) * 2.2, h = j ? 2.9 : 1.65, th = GFTH[surf], u = gfUp(th);
  let x, y;
  if (surf === 'floor') { x = (j ? -2.8 : 3.2) + jit; y = 0; }
  else if (surf === 'ceil') { x = (j ? 3.0 : -3.2) + jit; y = GRH; }
  else if (surf === 'left') { x = -GRW; y = (j ? 14.5 : 6.5) + jit * 1.6; }
  else { x = GRW; y = (j ? 6.5 : 15) + jit * 1.6; }
  return { c: V(x + u[0] * h, y + u[1] * h, j ? 0.3 : 1.8), th, h, u };
}
const gfSpin = (k, who) => who === 'jon' ? (k % 2 ? 1 : -1) * Math.PI * 2 : 0;
// place a character mid-fall / landed for beat k at time tb
function gfPlace(o, who, k, tb, extraPhase = 0) {
  const prevSurf = k === 1 ? GFSURF[8] : GFSURF[k - 1], pk = k === 1 ? 8 : k - 1;
  const A = gfSpot(prevSurf, who, pk), Bn = gfSpot(GFSURF[k], who, k);
  const u = clamp01((tb + (k === 1 ? 0.3 : 0) - extraPhase) / GFALL);
  const eu = u * u;
  let d = Bn.th - A.th; d = ((d + Math.PI * 3) % (Math.PI * 2)) - Math.PI;      // shortest turn
  const th = A.th + (d + gfSpin(k, who)) * ease(u);
  const c = A.c.clone().lerp(Bn.c, eu);
  const up = gfUp(th), h = Bn.h;
  o.visible = true; o.rotation.set(0, 0, th);
  o.position.set(GFX + c.x - up[0] * h, c.y - up[1] * h, GFZ + c.z);
  return { u, c, th };
}
// landing spot for a prop
function gfPropSpot(p, surf, kk) {
  const a = (hash(p.i * 5 + kk * 11) - 0.5) * 2, b = hash(p.i * 7 + kk * 3 + 1), r = p.r, th = GFTH[surf], u = gfUp(th);
  let x, y;
  if (surf === 'floor') { x = a * 5.8; y = r; } else if (surf === 'ceil') { x = a * 5.8; y = GRH - r; }
  else if (surf === 'left') { x = -GRW + r; y = 11 + a * 9; } else { x = GRW - r; y = 11 + a * 9; }
  return { p: V(x, y, GRZ0 + 1.5 + b * 10), u };
}
function gfProps(T, k, tb) {
  const prevSurf = k === 1 ? GFSURF[8] : GFSURF[k - 1], pk = k === 1 ? 8 : k - 1;
  GFPROPS.forEach(pr => { const A = gfPropSpot(pr, prevSurf, pk), Bn = gfPropSpot(pr, GFSURF[k], k);
    const delay = 0.04 + hash(pr.i + 20) * 0.16, uu = clamp01((tb + (k === 1 ? 0.3 : 0) - delay) / GFALL), p = A.p.clone().lerp(Bn.p, uu * uu);
    const tl = tb - delay - GFALL; if (uu >= 1 && tl > 0) { const bn = 0.9 * Math.exp(-tl * 4.5) * Math.abs(Math.sin(tl * 10)); p.x += Bn.u[0] * bn; p.y += Bn.u[1] * bn; }
    pr.m.visible = true; pr.m.position.set(GFX + p.x, p.y, GFZ + p.z); pr.m.rotation.set(uu < 1 ? uu * (2 + pr.i) : 0, uu < 1 ? uu * (3 - pr.i * 0.2) : 0, uu < 1 ? uu * 4 : 0); });
}
function resetC() {
  GFPROPS.forEach(p => { p.m.visible = false; });
  Object.values(gfWordS).forEach(s => { s.visible = false; }); Object.values(gfArrS).forEach(s => { s.visible = false; }); gfHook.visible = false;
  JT.visible = false; sign.visible = false; jonR.visible = false;
  env({ x: GFX, z: GFZ, sunC: '#fff4e0', sunI: 1.6, hemiI: 1.9, exp: 1.06, top: '#2a1f4d', mid: '#2a1f4d', bot: '#2a1f4d', fog: '#1c1633', fogN: 120, fogF: 400, sunOff: [-10, 40, 30] });
}
const gfTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.22); s.scale.set(k, k / 2, 1); s.position.copy(GP(x, y, z)); };

const SHOTSGF = {
  gf_beat(t, T, d, L) {
    const k = L.i, surf = GFSURF[k], who = GFWHO[k];
    gfGlow(surf);
    // John: tumbling, flailing, then dizzy -> scared
    const pj = gfPlace(jon, 'jon', k, t); const landed = pj.u >= 1;
    animJon(jon, T, { expr: !landed ? 'shocked' : (t - GFALL < 0.35 ? 'dizzy' : 'scared'), scare: landed ? 0.4 : 1, talk: who === 'jon' ? 1 : 0, hit: who === 'jon' ? 1 : 0 });
    jon.userData.legL.rotation.x = Math.sin(T * 14) * (landed ? 0.2 : 0.9); jon.userData.legR.rotation.x = -Math.sin(T * 14) * (landed ? 0.2 : 0.9);
    // Tank: always lands on his paws, calm
    const pt = gfPlace(tank, 'tank', k, t, 0.06); const tl = pt.u >= 1;
    animTank(tank, T, { expr: tl ? (who === 'tank' ? 'smug' : 'meh') : 'shocked', talk: who === 'tank' ? 1 : 0, scare: 0 });
    gfProps(T, k, t);
    // HUD: arrow on the back wall, word pops on every beat, hook on beat 1
    gfArrS[surf].visible = true; { const kk = 6.5 * pop(t, 0, 0.2); gfArrS[surf].scale.set(kk, kk / 2, 1); gfArrS[surf].position.copy(GP(0, 11, GRZ0 + 0.6)); }
    const part = L.parts.find(q => T >= q.start && T < q.end) || L.parts[L.parts.length - 1], isClose = part.kind === 'close';
    if (!isClose) gfTxt(gfWordS[surf], 4.6, t, 0.02, 0, 19.5, 2.5);
    if (k === 1 && !isClose) { gfHook.visible = true; const kk = 10 * (0.94 + 0.06 * Math.sin(T * 9)); gfHook.scale.set(kk, kk / 2, 1); gfHook.position.copy(GP(0, 16.5, 4)); }
    // camera: whole room (shake on every landing); close = follow John
    const sh = t > GFALL ? 0.5 * Math.exp(-(t - GFALL) * 9) : 0, sx = Math.sin(T * 61) * sh, sy = Math.cos(T * 53) * sh;
    const wide = rig(GP(sx, 10.0 + sy, 29), GP(0, 9.8, 0), 54);
    const jc = pj.c, cx = clamp01(0.5 + jc.x / 14) * 14 - 7, cy = Math.max(5, Math.min(17, jc.y));
    const close = rig(GP(cx * 0.4 + sx, cy + 1.5 + sy, 24), GP(cx * 0.8, cy, 0), 46);
    return { wide, close };
  },
};
