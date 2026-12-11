// ===== JOHN & TANK: "In this town, everyone lives on a sleeping giant dog" (11 Dec 2026). Prefix: tw. Needs town_base + jt_world + opp_world.
// Giant Tank lies asleep (built from primitives); a tiny town lives on his back. Mayor evicts the baker -> Tank wakes, scratches, the mayor slides into the pond.
const TWF = plastic('#b06a3b', { roughness: 0.55 }), TWW = plastic('#f6efe4', { roughness: 0.55 }), TWD = plastic('#8e5329', { roughness: 0.6 });
const TWINK = M('#1b1410');
const GS = 1.8;                                                    // giant body scale (the town on his back stays human-sized)
const gt = new THREE.Group(); scene.add(gt); const gtB = new THREE.Group(); gtB.scale.setScalar(GS); gt.add(gtB);                      // giant Tank, local coords: faces +z, lies on his belly, back top at y = 14
const gtAdd = (m, x, y, z, p = gtB) => { m.position.set(x, y, z); p.add(m); return m; };
gtAdd(rbox(19, 14, 30, TWF, 6), 0, 7, 2);                                            // body
for (const s of [-1, 1]) { const h = gtAdd(new THREE.Mesh(new THREE.SphereGeometry(8.5, 24, 16), TWF), s * 7.6, 7.2, -9); h.scale.set(0.8, 1, 1.1);
  gtAdd(rbox(5.2, 3.2, 9, TWW, 1.4), s * 8.2, 1.6, -2.5);                            // hind paws
  gtAdd(rbox(5.4, 4.2, 12, TWW, 1.8), s * 5.4, 2.1, 29.5); }                         // front paws
const gtHead = new THREE.Group(); gtHead.position.set(0, 0, 0); gtB.add(gtHead);
gtAdd(rbox(15, 13, 13, TWF, 4.5), 0, 8.8, 21, gtHead);                               // head
gtAdd(rbox(10.4, 6.6, 7.4, TWW, 3), 0, 5.6, 29.6, gtHead);                           // white muzzle
gtAdd(new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 12), TWINK), 0, 8.2, 33.2, gtHead).scale.set(1.3, 0.9, 0.8);   // nose
for (const s of [-1, 1]) { const e = gtAdd(rbox(4, 8.5, 1.3, TWD, 0.5), s * 7.8, 12.4, 19.5, gtHead); e.rotation.z = -s * 0.55; e.rotation.x = 0.15; }   // floppy ears
const twCol = gtAdd(new THREE.Mesh(new THREE.TorusGeometry(8.6, 0.9, 10, 36), plastic('#1c1c1c')), 0, 7.6, 16.8);       // spiked collar
for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; const sp = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 8), plastic('#d9d9d9', { metalness: 0.7, roughness: 0.25 })); sp.position.set(Math.cos(a) * 9.4, Math.sin(a) * 9.4, 0); sp.rotation.z = a - Math.PI / 2; twCol.add(sp); }
const gtTail = new THREE.Group(); gtTail.position.set(0, 9, -15.5); gtB.add(gtTail); gtAdd(rbox(3.6, 3.6, 9, TWF, 1.5), 0, 2.4, -3.5, gtTail).rotation.x = 0.5;
// face: closed arcs / open eyes / brows / mouth
const twEyes = []; for (const s of [-1, 1]) {
  const g = new THREE.Group(); g.position.set(s * 3.7, 11.2, 27.6); gtHead.add(g);
  const closed = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.38, 8, 18, Math.PI), TWINK); closed.position.set(0, -0.6, 0.1); g.add(closed);
  const open = new THREE.Group(); g.add(open); const w = new THREE.Mesh(new THREE.SphereGeometry(2.1, 16, 12), M('#ffffff')); w.scale.set(1, 1.1, 0.35); open.add(w);
  const pu = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 10), TWINK); pu.position.set(0, 0, 0.55); pu.scale.set(1, 1.15, 0.45); open.add(pu);
  const brow = rbox(4.6, 0.8, 0.7, plastic('#4a2a16'), 0.3); brow.position.set(0, 2.9, 0.2); g.add(brow);
  twEyes.push({ g, closed, open, pu, brow, s }); }
const twMouth = rbox(5.2, 0.5, 0.8, TWINK, 0.2); gtAdd(twMouth, 0, 3.7, 33.1, gtHead);
const twZzz = []; for (let i = 0; i < 3; i++) { const z = textSprite('Z', { w: 3, color: '#ffffff', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#1565c0' }); z.visible = false; twZzz.push(z); scene.add(z); }
// ---- the town on his back (children of gt, so they tilt with him)
const twTown = new THREE.Group(); gt.add(twTown); const TY = 14 * GS + 0.7;
gtAdd(rbox(17.5, 1.0, 26, M('#6cbf4b', { roughness: 1 }), 0.4), 0, TY - 0.6, -1, twTown);
gtAdd(B(5, 0.1, 25, M('#d7d2c4', { roughness: 0.9 }), 0, 0, 0), 0, TY - 0.1, -1, twTown);                 // street
function twHouse(c, x, z, ry, w = 6.6, h = 6.4, d = 6.0, label) { const g = new THREE.Group(); g.position.set(x, TY - 0.5, z); g.rotation.y = ry; twTown.add(g);
  B(w, h, d, M(c), 0, h / 2, 0, g); B(w + 0.8, 0.9, d + 0.8, M('#455a64'), 0, h + 0.45, 0, g); B(1.6, 3.0, 0.2, M('#4e342e'), 0, 1.5, d / 2 + 0.1, g);
  for (const s of [-1, 1]) B(1.5, 1.5, 0.2, M('#b3e5fc'), s * (w / 2 - 1.2), h * 0.62, d / 2 + 0.1, g);
  if (label) { const t = textSprite(label, { w: 3.8, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#6d4c41' }); t.visible = true; t.position.set(0, h + 1.9, d / 2 + 0.3); g.add(t); }
  return g; }
twHouse('#ef5350', -5.4, 6, Math.PI / 2); twHouse('#fdd835', -5.4, -1, Math.PI / 2); twHouse('#ab47bc', -5.4, -8, Math.PI / 2, 6.6, 7.4);
const twBakery = twHouse('#ff9800', 5.4, -3, -Math.PI / 2, 6.8, 6.4, 6.2, 'BAKERY');
twHouse('#42a5f5', 5.4, 5, -Math.PI / 2); twHouse('#26a69a', 5.4, -10, -Math.PI / 2, 6.0, 5.6, 5.6);
for (const [x, z] of [[-6.2, -11.5], [6.4, 9.6]]) { const t = new THREE.Group(); t.position.set(x, TY - 0.4, z); twTown.add(t); Cy(0.35, 0.45, 2.6, M('#6d4c41'), 0, 1.3, 0, t, 8); Sp(1.9, M('#388e3c'), 0, 3.8, 0, t, 10); }
// the mayor's golden throne on Tank's head ("best view")
const twThrone = new THREE.Group(); gtHead.add(twThrone); twThrone.position.set(0, 15.2, 20); { const gm = M('#ffca28', { metalness: 0.8, roughness: 0.25, emissive: '#ff8f00', emissiveIntensity: 0.25 }); B(3.4, 0.6, 3, gm, 0, 0.3, 0, twThrone); B(3.4, 3.2, 0.6, gm, 0, 2.0, -1.2, twThrone); B(0.5, 1.4, 3, gm, -1.5, 1.1, 0, twThrone); B(0.5, 1.4, 3, gm, 1.5, 1.1, 0, twThrone); }
const twBakeryOnNose = twHouse('#ff9800', 0, 0, Math.PI, 6.8, 6.4, 6.2, 'BAKERY'); twTown.remove(twBakeryOnNose); scene.add(twBakeryOnNose); twBakeryOnNose.visible = false;
const twGround = B(700, 0.2, 700, M('#6cbf4b', { roughness: 1 }), OX, -0.1, OZ, scene);
const twPond = Cy(12, 12, 0.14, M('#4fc3f7', { roughness: 0.2, metalness: 0.1 }), OX, 0.07, OZ - 62, scene, 36);
const twSplash = Sp(2.2, M('#e1f5fe', { transparent: true, opacity: 0.8 }), 0, 0, 0, scene, 12); twSplash.visible = false;
const twT = (s, stroke, w, color = '#ffffff', px = 124) => textSprite(s, { w, color, bg: null, font: `bold ${px}px DejaVu Sans, sans-serif`, stroke });
const twHook = twT('TOWN ON TANK?!', '#b71c1c', 7.6, '#ffe14d', 112), twR1 = twT('1: PAY RENT', '#1565c0', 5.4, '#ffffff', 112), twR2 = twT('2: NO WAKING!', '#b71c1c', 5.6, '#ffe14d', 112), twR3 = twT('3: BEST VIEW', '#6a1b9a', 5.4, '#ffffff', 112);
const twOut = twT('OUT!', '#b71c1c', 3.6, '#ffe14d', 150), twItch = twT('ITCHY!', '#e65100', 4.4, '#ffffff', 140), twWa = twT('WAAAH!', '#b71c1c', 4.6, '#ffe14d', 140), twRub = twT('RENT = 1 BELLY RUB', '#2e7d32', 7.4, '#ffffff', 100), twPart = twT('PART 2?', '#b71c1c', 5.0, '#ffe14d', 140);
const twMayor = opMayor, twBaker = opVendor;
const TWPROPS = [twHook, twR1, twR2, twR3, twOut, twItch, twWa, twRub, twPart, twSplash, twBakeryOnNose, ...twZzz];

// ---- helpers
const twW = (x, y, z) => { gt.updateMatrixWorld(true); return gt.localToWorld(new THREE.Vector3(x, y, z)); };             // giant-local -> world
const twOn = (o, x, z, ry = 0, y = TY) => { o.visible = true; o.position.copy(twW(x, y, z)); o.quaternion.copy(gt.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry)); return o; };
const twPose = (T, o = {}) => {       // sleep / wake state of the giant
  const { eyes = 0, talk = 0, brow = 0, look = 0, tilt = 0, lift = 0, tailWag = 0 } = o;     // eyes: 0 closed, 1 open, 0.5 left open only
  gt.position.set(OX, 0, OZ); gt.rotation.set(-tilt, 0, 0);
  const br = Math.sin(T * 1.6) * 0.012; gt.scale.set(1 + br, 1 + br * 1.4, 1 + br); gt.position.y += lift;
  gtHead.rotation.x = -lift * 0.04; gtTail.rotation.y = Math.sin(T * 7) * tailWag;
  twEyes.forEach((e, i) => { const on = eyes >= 1 || (eyes === 0.5 && i === 0); e.closed.visible = !on; e.open.visible = on; e.pu.position.x = look * 0.7;
    e.brow.rotation.z = e.s * brow * 0.3; e.brow.position.y = 2.9 - Math.max(0, brow) * 0.3 - (eyes ? 0 : 0.4); });
  twMouth.scale.set(0.8, 0.6 + talk * Math.abs(Math.sin(T * 13)) * 3.2, 1);
  if (!eyes) twZzz.forEach((z, i) => { const k = ((T * 0.55 + i / 3) % 1); z.visible = true; z.position.copy(twW(5 + k * 8, 34 + k * 14, 50 + k * 6)); const sc = (1.1 + k) * 2.4; z.scale.set(sc, sc / 2, 1); z.material.opacity = 1 - k * 0.8; });
};
const twAll = [jon, twMayor, twBaker, ...opCrowd];
function resetC() {
  opG.visible = false; twGround.visible = true; twPond.visible = true; twZzz.forEach(z => { z.visible = false; }); TWPROPS.forEach(o => { o.visible = false; });
  twBakeryOnNose.visible = false; twBakery.visible = true; twThrone.visible = true;
  env({ x: OX, z: OZ, sunC: '#fff0cf', sunI: 3.2, hemiI: 1.25, exp: 1.05, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe9c4', fog: '#dbe7f3', fogN: 140, fogF: 560, sunOff: [-26, 40, 30] });
}
const twTxt = (s, w, t, t0, x, y, z, local = true) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(local ? twW(x, y, z) : opP(x, y, z)); };
const twCrew = (T, ex = 'happy', cheer = 0, skip = -1) => opCrowd.forEach((c, i) => { if (i === skip) return; twOn(c, [-3.6, 3.4, -2.8, 2.2][i], [4.5, 5.8, -7.2, -6.0][i], Math.PI + [0.2, -0.2, 0.1, -0.15][i]); animRbx(c, T + i, { expr: ex, cheer, talk: cheer ? 1 : 0 }); });
// cameras: from behind the tail looking along his back (the giant's head fills the background)
const twBack = (x, z, h = 1.0, dist = 24, fov = 56, up = 15) => { const a = twW(x + 1.0, TY + up, z - dist), b = twW(x, TY + h, z); return rig(a, b, fov); };
const twFace = (x, z, h = 4.7, dist = 10.5, fov = 36) => rig(twW(x + 1.2, TY + h + 0.4, z - dist), twW(x, TY + h, z), fov);
const twHeadCam = (fov = 46, d = 26, x = -8, y = 12) => rig(opP(x, y, 52 + d), opP(0, 17, 48), fov);

const SHOTSTW = {
  // 1-3 HOOK: the whole giant asleep, tiny town on his back
  tw_hook(t, T, d, L) { const w1 = L.i === 1;
    twPose(T, { eyes: L.i === 3 && t > d * 0.35 ? 0.5 : 0, talk: L.i === 3 ? 1 : 0, brow: L.i === 3 ? 1 : 0 });
    twOn(jon, -1.2, 3.5, Math.PI + 0.3); animJon(jon, T, { expr: L.i === 2 ? 'scared' : 'happy', talk: L.i === 2 ? 1 : 0 }); twOn(twMayor, 1.6, -3, Math.PI - 0.2); animRbx(twMayor, T, { expr: 'smug' }); twCrew(T);
    if (w1) twTxt(twHook, 12, t, 0.1, -4, 66, 18, false);
    const wide = rig(opP(-70, 34, 120), opP(4, 21, 10), 54);
    return { wide, close: L.i === 2 ? twFace(-1.2, 3.5, 4.7, 9, 38) : (L.i === 3 ? twHeadCam(42, 55, -22, 20) : rig(opP(-40, 30, 95), opP(0, 22, 20), 48)), shake: wide }; },
  // 4-7 THE THREE RULES
  tw_rules(t, T, d, L) { twPose(T); const w = L.i >= 5 ? 'm' : '';
    twOn(twMayor, 0, -1.5, Math.PI + 0.1); animRbx(twMayor, T, { expr: 'angry', talk: 1, point: L.i === 7 ? 0 : 1 });
    twOn(jon, -3.2, 3.5, Math.PI + 0.35); animJon(jon, T, { expr: 'scared', scare: 1 }); twOn(twBaker, 3.2, 4.2, Math.PI - 0.3); animRbx(twBaker, T, { expr: 'sad' }); twCrew(T, 'scared', 0, 0);
    if (L.i === 5) twTxt(twR1, 5.2, t, 0.05, 0, 11.2, -1.5); if (L.i === 6) twTxt(twR2, 5.4, t, 0.05, 0, 11.2, -1.5); if (L.i === 7) twTxt(twR3, 5.2, t, 0.05, 0, 11.2, -1.5);
    return { wide: twBack(0, 0), close: twFace(0, -1.5, 4.7, 9, 34) }; },
  // 8-11 THE EVICTION
  tw_evict(t, T, d, L) { twPose(T); const k = ease(clamp01(t / d));
    const slide = L.i >= 10 ? k : 0;
    twOn(twMayor, 0.5, -1.2, Math.PI + 0.35); animRbx(twMayor, T, { expr: 'angry', talk: L.i === 10 ? 1 : 0, point: L.i >= 10 ? 1 : 0 });
    twOn(twBaker, -0.9, L.i >= 10 ? -2.4 - slide * 4.5 : -2.4, Math.PI - 0.5, TY); animRbx(twBaker, T, { expr: L.i === 9 ? 'scared' : 'sad', talk: L.i === 9 ? 1 : 0, scare: 1 });
    twOn(jon, -1.6, 2.0, Math.PI + 0.4); animJon(jon, T, { expr: L.i === 11 ? 'scared' : 'shocked', talk: L.i === 11 ? 1 : 0, scare: 1 }); twCrew(T, 'scared');
    if (L.i === 10 && t > d * 0.45) twTxt(twOut, 3.4, t, d * 0.45, 0.5, 11.6, -1.2);
    const faceCam = L.i === 11 ? twFace(-1.6, 2.0, 4.7, 9, 34) : (L.i === 10 ? twFace(0.5, -1.2, 4.7, 9, 34) : twFace(-0.9, -2.4, 4.4, 10.5, 36));
    return { wide: twBack(1, 0), close: faceCam }; },
  // 12-14 TANK WAKES UP
  tw_wake(t, T, d, L) { const k = ease(clamp01(t / d));
    twPose(T, { eyes: L.i === 12 && t < d * 0.3 ? 0.5 : 1, talk: L.i <= 13 ? 1 : 0, brow: L.i === 12 ? 1 : 0.4, look: Math.sin(T * 1.5) * 0.5, lift: L.i === 13 ? ease(clamp01(t / (d * 0.6))) * 3 : 0, tilt: L.i === 13 ? 0.05 : 0 });
    twOn(twMayor, 0.5, -1.2, Math.PI + 0.3); animRbx(twMayor, T, { expr: L.i === 14 ? 'scared' : 'shocked', talk: L.i === 14 ? 1 : 0, scare: 1 }); twOn(twBaker, 3.2, -2.2, Math.PI - 0.6); animRbx(twBaker, T, { expr: 'happy', cheer: 1 });
    twOn(jon, -1.6, 2.0, Math.PI + 0.4); animJon(jon, T, { expr: 'happy', cheer: 1 }); twCrew(T, 'shocked');
    const wide = L.i === 14 ? twBack(0.5, 0) : twHeadCam(46, 62, -22, 22);
    return { wide, close: L.i === 14 ? twFace(0.5, -1.2) : twHeadCam(36, 40, -12, 19), shake: wide }; },
  // 15-17 THE SCRATCH: tilt, the mayor slides
  tw_scratch(t, T, d, L) { const k = ease(clamp01(t / d)); const sl = L.i === 17 ? k : 0;
    twPose(T, { eyes: 1, talk: L.i === 15 ? 1 : 0, brow: -0.5, tilt: L.i === 15 ? 0 : (L.i === 16 ? ease(clamp01(t / (d * 0.5))) * 0.38 : 0.38), lift: 0 });
    const my = L.i === 17 ? TY - sl * 6 : TY; const mz = L.i === 17 ? -1.2 - sl * 14 : -1.2; twOn(twMayor, 0.5, mz, Math.PI + 0.3 + sl * 2, my); animRbx(twMayor, T, { expr: 'scared', talk: L.i === 17 ? 1 : 0, scare: 1 });
    twOn(twBaker, 3.2, -2.2, Math.PI - 0.6); animRbx(twBaker, T, { expr: 'happy' }); twOn(jon, -1.6, 2.0, Math.PI + 0.4); animJon(jon, T, { expr: 'happy', cheer: 1 }); twCrew(T, 'happy');
    if (L.i === 15) twTxt(twItch, 5, t, 0.2, 9, 30, -22); if (L.i === 17 && t > d * 0.1) twTxt(twWa, 5, t, d * 0.1, 1, 33, -8);
    const wide = rig(opP(42, 38, -4), opP(0, 25, -6), 62);
    return { wide, close: L.i === 17 ? twFace(0.5, mz, 4.7, 9, 38) : rig(opP(46, 34, 30), opP(0, 24, 12), 46), shake: L.i === 16 ? wide : undefined }; },
  // 18 THE POND
  tw_pond(t, T, d, L) { const k = clamp01(t / d); twPose(T, { eyes: 1, talk: 1, brow: -0.6, tilt: 0.38 * (1 - ease(clamp01(t / (d * 0.5)))) });
    const a = twW(0.5, TY - 7, -27), b = V(OX, 0, OZ - 62), kk = clamp01(k * 1.3);
    const p = a.clone().lerp(b, kk); p.y = lerp(a.y, 0.2, kk * kk) + Math.sin(kk * Math.PI) * 6; twMayor.visible = k < 0.72; twMayor.position.copy(p); twMayor.rotation.set(0, 0, kk * 5);
    animRbx(twMayor, T, { expr: 'scared', scare: 1 });
    if (k > 0.7) { twSplash.visible = true; const q = (k - 0.7) / 0.3; twSplash.position.set(OX, 1 + q * 6, OZ - 62); twSplash.scale.setScalar(1 + q * 3); burst(OX, 1.5, OZ - 62, q * 0.8, 5, 40, 0.8); }
    twOn(twBaker, 3.2, -2.2, Math.PI - 0.6); animRbx(twBaker, T, { expr: 'happy', cheer: 1 }); twOn(jon, -1.6, 2.0, Math.PI + 0.4); animJon(jon, T, { expr: 'happy', cheer: 1 }); twCrew(T, 'laugh', 1);
    const wide = rig(opP(64, 30, -34), opP(0, 8, -48), 58);
    return { wide, close: rig(opP(26, 14, -90), opP(0, 4, -62), 48), shake: wide }; },
  // 19-25 HAPPY ENDING: bakery on the nose, rent = belly rub, back to sleep, PART 2?
  tw_end(t, T, d, L) { const sleepy = L.i >= 24; const bw = Math.sin(T * 5) * 0.4;
    twPose(T, { eyes: sleepy && t > d * 0.5 ? 0 : 1, talk: [20, 21, 24, 25].includes(L.i) ? 1 : 0, brow: -0.3, look: 0, tailWag: L.i === 25 ? 0.5 : 0.15 });
    const NZ = 29.6 * GS - 1, NY = 8.9 * GS;   // top of the muzzle (world-ish, giant-local units)
    twBakeryOnNose.visible = true; twBakeryOnNose.position.copy(twW(0, NY, NZ + 1.0)); twBakeryOnNose.quaternion.copy(gt.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI)); twBakeryOnNose.scale.setScalar(0.6);
    twBakery.visible = false;
    twOn(twBaker, 4.4, NZ - 2.5, Math.PI - 0.6, NY); animRbx(twBaker, T, { expr: L.i === 19 ? 'shocked' : 'happy', talk: L.i === 19 || L.i === 23 ? 1 : 0, cheer: L.i >= 20 ? 1 : 0 });
    twOn(jon, -4.4, NZ - 2.5, Math.PI + 0.6, NY); animJon(jon, T, { expr: 'happy', talk: L.i === 22 ? 1 : 0, cheer: L.i === 22 ? 1 : 0 });
    opCrowd.forEach((c, i) => { twOn(c, [-6, 6, -2.5, 2.6][i], [37, 38, 41, 35][i], Math.PI + 0.1, 15.3 * GS); animRbx(c, T + i, { expr: 'happy', cheer: L.i >= 22 ? 1 : 0 }); });
    if (L.i === 21 && t > d * 0.2) twTxt(twRub, 8, t, d * 0.2, 0, 44, 64, true);
    if (L.i === 25) twTxt(twPart, 6, t, d * 0.1, 1, 40, 40, false);
    const hc = twHeadCam(48, 64, -26, 24);
    const bc = rig(opP(-16, 25, 100), opP(1, 21, 54), 40);
    return { wide: hc, close: (L.i === 19 || L.i === 20 || L.i === 23) ? bc : twHeadCam(40, 45, -16, 20) }; },
};

// new line index (31 lines) -> the beat index the shots above were written for (25 lines); 0 = filler beat
const TWMAP = [0, 1, 2, 3, 4, 5, 6, 7, 0, 0, 8, 9, 10, 11, 11, 12, 13, 14, 15, 16, 17, 18, 18, 19, 20, 21, 22, 23, 22, 23, 24, 25];
for (const k of Object.keys(SHOTSTW)) { const f = SHOTSTW[k]; SHOTSTW[k] = (t, T, d, L) => f(t, T, d, Object.assign({}, L, { i: TWMAP[L.i] ?? 0 })); }
