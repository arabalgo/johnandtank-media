// ===== JOHN & TANK: "Every time Tank BARKS, John gets a superpower" (11 Dec 2026). Prefix: sp. Plaza world (opp_world.js).
// No rewind. Hook = John flying straight at the camera. Tank wins: he needs no powers.
const SPV = [null, 'tank', 'jon', 'tank', 'tank', 'jon', 'tank', 'tank', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank', 'tank', 'vil', 'jon', 'tank', 'tank', 'jon', 'vil', 'tank', 'tank', 'tank', 'jon', 'tank', 'jon', 'tank'];
const spWho = (L) => { const v = L ? SPV[L.i] : null; return { jon: v === 'jon', tank: v === 'tank', vil: v === 'vil' }; };
const spVil = makeRbx({ skin: '#cfa06a', shirt: '#1b1b2a', shirtStyle: 'tee', sleeves: 'long', pants: '#111118', shoes: '#000000', hair: '#111', hairStyle: 'spiky', hatColor: '#0d0d14' }); scene.add(spVil);
const spLamp = new THREE.Group(); scene.add(spLamp);
{ Cy(0.22, 0.28, 9, M('#546e7a'), 0, 4.5, 0, spLamp, 10); Sp(0.8, M('#fff59d', { emissive: '#ffee58', emissiveIntensity: 0.7 }), 0, 9.3, 0, spLamp, 14); }
const spCar = new THREE.Group(); scene.add(spCar);
{ R(6.4, 1.8, 3.0, M('#e53935'), 0, 1.5, 0, spCar, 0.3); R(3.6, 1.5, 2.8, M('#90caf9'), -0.3, 2.9, 0, spCar, 0.3);
  for (const [x, z] of [[-2.1, 1.5], [2.1, 1.5], [-2.1, -1.5], [2.1, -1.5]]) { const w = Cy(0.75, 0.75, 0.45, M('#212121'), x, 0.75, z, spCar, 14); w.rotation.x = Math.PI / 2; } }
const spSand = new THREE.Group(); scene.add(spSand);
{ B(1.5, 0.3, 1.2, M('#e0a86a'), 0, 0, 0, spSand); B(1.5, 0.22, 1.2, M('#8bc34a'), 0, 0.26, 0, spSand); B(1.5, 0.3, 1.2, M('#e0a86a'), 0, 0.5, 0, spSand); }
const spBeams = []; for (const s of [-1, 1]) { const b = Cy(0.11, 0.3, 6, M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 1.2 }), 0, 0, 0, scene, 8); b.visible = false; spBeams.push(b); }
const spShoes = new THREE.Group(); scene.add(spShoes);
{ for (const s of [-0.45, 0.45]) R(1.0, 0.5, 1.9, M('#263238'), s, 0.25, 0, spShoes, 0.18); }
const spSmell = Sp(0.5, M('#81d4fa', { transparent: true, opacity: 0.65 }), 0, 0, 0, scene, 12); spSmell.visible = false;
const spTS = (s, stroke, w, color = '#ffffff', px = 124) => textSprite(s, { w, color, bg: null, font: `bold ${px}px DejaVu Sans, sans-serif`, stroke });
const spHook = spTS('SUPER JOHN?!', '#b71c1c', 6.2, '#ffe14d', 120);
const spP1 = spTS('FLYING!', '#1565c0', 3.8, '#ffffff', 140);
const spP2 = spTS('LASER EYES!', '#b71c1c', 5.2, '#ffe14d', 124);
const spP3 = spTS('SUPER STRONG!', '#2e7d32', 5.8, '#ffffff', 112);
const spP4 = spTS('INVISIBLE!', '#4a148c', 5.0, '#ffffff', 124);
const spP5 = spTS('SMELLS RAIN', '#0277bd', 5.4, '#ffffff', 112);
const spPart = spTS('PART 2?', '#b71c1c', 4.4, '#ffe14d', 140);
const SPPROPS = [spVil, spLamp, spCar, spSand, spShoes, spSmell, spHook, spP1, spP2, spP3, spP4, spP5, spPart, ...spBeams];

function resetC() {
  SPPROPS.forEach(o => { o.visible = false; }); opCloud.visible = false;
  spLamp.visible = true; spLamp.position.copy(opP(7.5, 0, -1)); spCar.position.copy(opP(-9, 0, -3)); spCar.rotation.set(0, 0.25, 0);
  env({ x: OX, z: OZ, sunC: '#fff0cf', sunI: 3.2, hemiI: 1.25, exp: 1.05, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe9c4', fog: '#dbe7f3', fogN: 60, fogF: 280, sunOff: [-26, 28, 24] });
}
const spTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(opP(x, y, z)); };
const spJon = (T, x, z, ry, o = {}, y = 0) => { opAt(jon, x, z, ry, y); animJon(jon, T, o); };
const spTank = (T, x, z, ry, o = {}) => { opAt(tank, x, z, ry); animTank(tank, T, { stand: 1, ...o }); };
const spCrowd = (T, ex = 'shocked') => opCrowdAt(T, 0, ex);
const spWide = (cx = 0) => opCam([cx + 1, 6.6, 25], [cx, 4.0, 1], 50);
const spFace = (x, z, h = 4.7, dist = 9.5, fov = 34) => rig(opP(x + 1.5, h + 0.5, z + dist), opP(x, h, z), fov);
const spTankFace = (x, z, fov = 32) => rig(opP(x + 1.9, 7.0, z + 11), opP(x, 6.4, z), fov);      // Tank stands: head ~6.8
const spJonFace = (x, z, fov = 34) => rig(opP(x + 1.5, 5.2, z + 9.5), opP(x, 4.7, z), fov);
const spFlyFace = (x, z, y, fov = 40) => rig(opP(x + 1.6, y + 2.6, z + 10), opP(x, y + 4.7, z), fov);   // flying: head is y + ~4.8

const SHOTSSP = {
  // 1 HOOK (1-3): John flying badly, straight at the camera
  sp_fly(t, T, d, L) { const w = spWho(L); const k = clamp01(t / d);
    spJon(T, -1.0 + k * 1.2, 2.4 + k * 2.2, 0.15, { expr: 'scared', scare: 1, talk: w.jon ? 1 : 0, hit: 1 }, 4.2 + Math.sin(T * 3) * 0.45);
    jon.rotation.z = Math.sin(T * 4) * 0.22; jon.rotation.x = -0.22;
    spTank(T, -5.5, 3.4, 0.35, { expr: 'smug', talk: w.tank ? 1 : 0 }); spCrowd(T);
    if (L.i === 1) { spHook.visible = true; const s = 6.2 * (0.95 + 0.05 * Math.sin(T * 9)); spHook.scale.set(s, s / 2, 1); spHook.position.copy(opP(0.2, 11.6, 3));
      const c = rig(opP(0.9, 2.0, 9.0), opP(-0.3, 7.9, 2.6), 54); return { wide: c, close: c, shake: c }; }
    return { wide: rig(opP(1.2, 3.4, 15), opP(-0.2, 8.6, 3), 52), close: spFlyFace(0, 4, 5.2, 42) }; },
  // 2 BARK ONE: flying -> lamp post (4-6)
  sp_bark1(t, T, d, L) { const w = spWho(L); const k = clamp01(t / d); const hit = L.i === 6;
    const x = hit ? 6.4 : -2 + k * 6; const y = hit ? 1.2 : 4.4 + Math.sin(T * 3) * 0.6;
    spJon(T, x, 0.6, Math.PI / 2 - 0.4, { expr: hit ? 'dizzy' : 'happy', talk: w.jon ? 1 : 0, scare: hit ? 1 : 0, hit: hit ? 1 : 0, cheer: hit ? 0 : 1 }, y);
    if (!hit) jon.rotation.x = -0.3;
    spTank(T, -6, 3.6, 0.3, { expr: w.tank ? 'smug' : 'laugh', talk: w.tank ? 1 : 0, laugh: hit ? 1 : 0 });
    spCrowd(T, hit ? 'laugh' : 'happy'); if (L.i === 4) spTxt(spP1, 3.4, t, d * 0.4, -1, 8.6, 2);
    if (hit) burst(OX + 6.9, 4, OZ + 0.6, t, 4, 35, 0.8);
    return { wide: spWide(1), close: hit ? spJonFace(x - 0.6, 1.4, 36) : spFlyFace(x - 1, 1.2, y, 42), shake: hit ? spWide(1) : undefined }; },
  // 3 LASER EYES (7-10)
  sp_laser(t, T, d, L) { const w = spWho(L); const fire = L.i === 9 || L.i === 10;
    spJon(T, -1.5, 1.6, 0.35, { expr: fire ? 'shocked' : 'happy', talk: w.jon ? 1 : 0, hit: L.i === 10 ? 1 : 0, cheer: L.i === 8 ? 1 : 0 });
    spSand.visible = true; spSand.position.copy(opP(3.6, 1.9, 1.2)); spSand.rotation.y = 0.4;
    if (fire) { spBeams.forEach((b, i) => { b.visible = true; b.position.copy(opP(0.9, 4.3 + i * 0.05, 1.5)); b.rotation.set(0, 0, -Math.PI / 2 + 0.22); b.scale.set(1, 1.2, 1); });
      burst(OX + 3.6, 2.4, OZ + 1.2, t, 2.5, 25, 0.6); }
    spTank(T, -6, 3.4, 0.3, { expr: 'meh', talk: w.tank ? 1 : 0 }); spCrowd(T);
    if (L.i === 7) spTxt(spP2, 4.4, t, d * 0.4, 0, 8.6, 2);
    return { wide: spWide(0), close: (L.i === 8 || L.i === 10) ? spJonFace(-1.5, 1.6) : (L.i === 9 ? rig(opP(1.0, 4.4, 11), opP(2.0, 2.6, 1.4), 36) : spTankFace(-6, 3.4)) }; },
  // 4 SUPER STRENGTH (11-14)
  sp_strong(t, T, d, L) { const w = spWho(L); const k = ease(clamp01(t / d)); const up = L.i >= 12;
    spJon(T, -4.5, 2.0, 0.3, { expr: up ? 'shocked' : 'happy', talk: w.jon ? 1 : 0, flex: up ? 1 : 0, hit: L.i === 14 ? 1 : 0 });
    spCar.visible = true; spCar.position.copy(opP(-4.5, up ? 6.4 + Math.sin(T * 2.5) * 0.15 : 0.9, -0.6)); spCar.rotation.set(0, 0.25, up ? Math.sin(T * 2) * 0.05 : 0);
    spTank(T, 2.5, 3.6, -0.3, { expr: 'sus', talk: w.tank ? 1 : 0 }); spCrowd(T);
    if (L.i === 11) spTxt(spP3, 4.8, t, d * 0.4, 0.5, 9.4, 2);
    return { wide: spWide(-2), close: (L.i === 12 || L.i === 14) ? spJonFace(-4.5, 2.0) : spTankFace(2.5, 3.6) }; },
  // 5 INVISIBLE (15-17)
  sp_invis(t, T, d, L) { const w = spWho(L);
    spJon(T, -1.8, 2.0, 0.35, { expr: 'shocked', talk: w.jon ? 1 : 0, scare: 1 }); jon.visible = L.i === 15 ? (Math.sin(T * 14) > -0.2) : false;
    spTank(T, 3.2, 3.2, -0.35, { expr: 'meh', talk: w.tank ? 1 : 0, look: Math.sin(T * 2) * 0.4 });
    opAt(opKid, -6.5, 4.2, 0.4); animRbx(opKid, T, { expr: 'shocked', look: Math.sin(T * 3) * 0.5 }); spCrowd(T);
    if (L.i === 15) spTxt(spP4, 4.6, t, d * 0.35, 0, 8.8, 2);
    return { wide: spWide(0), close: L.i === 16 ? spJonFace(-1.8, 2.0) : spTankFace(3.2, 3.2) }; },
  // 6 THE VILLAIN (18-20)
  sp_villain(t, T, d, L) { const w = spWho(L); const k = ease(clamp01(t / d));
    opAt(spVil, 6.5 - (L.i === 18 ? (1 - k) * 6 : 0), 2.4, -0.6); animRbx(spVil, T, { expr: 'angry', talk: w.vil ? 1 : 0, point: w.vil ? 1 : 0, walk: L.i === 18 ? 1 : 0 });
    spJon(T, -3.5, 2.2, 0.5, { expr: 'scared', scare: 1, talk: w.jon ? 1 : 0, hit: w.jon ? 1 : 0 });
    spTank(T, -0.5, 3.6, -0.2, { expr: 'angry', talk: w.tank ? 1 : 0 }); spCrowd(T, 'scared');
    return { wide: spWide(1), close: w.vil ? spJonFace(6.5, 2.4, 32) : (w.tank ? spTankFace(-0.5, 3.6) : spJonFace(-3.5, 2.2)) }; },
  // 7 THE USELESS POWER (21-24)
  sp_bark(t, T, d, L) { const w = spWho(L);
    opAt(spVil, 6.5, 2.4, -0.6); animRbx(spVil, T, { expr: L.i === 24 ? 'shocked' : 'angry', talk: w.vil ? 1 : 0, point: w.vil ? 1 : 0 });
    spJon(T, -3.5, 2.2, 0.45, { expr: L.i === 23 ? 'happy' : 'shocked', talk: w.jon ? 1 : 0, point: L.i === 23 ? 1 : 0 });
    spTank(T, -0.5, 3.6, -0.2, { expr: L.i === 21 ? 'angry' : 'meh', talk: w.tank ? 1 : 0 });
    if (L.i === 21) burst(OX - 0.5, 5, OZ + 3.6, t, 3, 30, 0.7);
    if (L.i >= 22) { spSmell.visible = true; spSmell.position.copy(opP(-3.1, 5.6 + Math.sin(T * 3) * 0.2, 2.6)); spSmell.scale.setScalar(0.8 + Math.sin(T * 4) * 0.1); }
    if (L.i === 22) spTxt(spP5, 4.6, t, d * 0.45, -1, 8.8, 2);
    spCrowd(T); return { wide: spWide(1), close: L.i === 24 ? spJonFace(6.5, 2.4, 32) : (w.tank ? spTankFace(-0.5, 3.6) : spJonFace(-3.5, 2.2)) }; },
  // 8 TANK HANDLES IT (25-27)
  sp_tank(t, T, d, L) { const k = ease(clamp01(t / d)); const gone = L.i === 27;
    if (!gone) { opAt(spVil, 6.5 + (L.i === 25 ? k * 2 : 0), 2.4, -0.6); animRbx(spVil, T, { expr: 'scared', scare: 1, run: L.i === 25 ? 1 : 0 }); }
    else { spShoes.visible = true; spShoes.position.copy(opP(8.5, 0.1, 2.4)); }
    spTank(T, L.i === 26 ? 0.5 : 1.5 + k * 2.5, 3.0, -Math.PI / 2 + 0.55, { expr: 'angry', talk: 1, flex: L.i === 26 ? 1 : 0, run: L.i === 25 ? 1 : 0 });
    spJon(T, -5, 2.6, 0.5, { expr: 'shocked' }); spCrowd(T, L.i === 27 ? 'happy' : 'shocked');
    if (L.i === 26) burst(OX + 0.5, 5.5, OZ + 3, t, 4, 40, 0.9);
    return { wide: spWide(1), close: L.i === 26 ? rig(opP(3.4, 7.0, 11.5), opP(0.6, 6.4, 3), 36) : spWide(2), shake: L.i === 26 ? spWide(1) : undefined }; },
  // 9 THE RAIN CALLBACK + PART 2 (28-31)
  sp_end(t, T, d, L) { const w = spWho(L); const rain = L.i >= 29;
    if (rain) { opRain.forEach((dp, i) => { dp.visible = true; dp.scale.set(1.4, 1.6, 1.4); const y = 18 - ((T * 11 + hash(i) * 18) % 18); dp.position.set(OX + 4 + hash(i + 5) * 10, y, OZ - 1 + hash(i + 9) * 7); });
      opCloud.visible = true; opCloud.position.copy(opP(9, 14, -4)); opCloud.scale.setScalar(0.8);
      spShoes.visible = true; spShoes.position.copy(opP(8.5, 0.1, 2.4));
      opAt(spVil, 9, 2.4, -0.7); animRbx(spVil, T, { expr: 'sad' }); }
    spJon(T, -3.2, 2.2, 0.35, { expr: w.jon ? 'happy' : 'shocked', talk: w.jon ? 1 : 0, cheer: L.i === 30 ? 1 : 0, point: L.i === 30 ? 1 : 0 });
    spTank(T, 0.6, 3.4, -0.25, { expr: 'smug', talk: w.tank ? 1 : 0, hit: L.i === 31 ? 0.6 : 0 }); spCrowd(T, 'happy');
    if (L.i === 31 && t > d * 0.4) spTxt(spPart, 4.0, t, d * 0.4, -1.2, 9.0, 2);
    return { wide: spWide(1), close: w.jon ? spJonFace(-3.2, 2.2) : spTankFace(0.6, 3.4) }; },
};
