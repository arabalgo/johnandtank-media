// ===== JOHN & TANK: "In this town, every SNEEZE sends you into the future" (9 Dec 2026). Prefix: fu. Reuses the Opposite Town plaza (opp_world.js).
// Viral source pattern: "Sneezing Sent Me To The Future!" (His Story, 622K views/day). Cold open = 2050 (night, snow, flying car); ending loops back to it.
const FUV = [null, 'jon', 'kid', 'tank', 'tank', 'omar', 'jon', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank', 'jon', 'jon', 'tank', 'tank'];   // speaker by 1-based line index, matches stories/fu1_future.yaml
const fuWho = (L) => { const v = L ? FUV[L.i] : null; return { jon: v === 'jon', tank: v === 'tank', kid: v === 'kid', ven: v === 'omar' }; };
const fuSnow = []; for (let i = 0; i < 90; i++) { const s = Sp(0.16, M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.3 }), 0, 0, 0, scene, 6); s.visible = false; fuSnow.push(s); }
const fuCar = makeCar('#00bcd4'); fuCar.visible = false;
const fuGlow = Cy(1.6, 2.4, 0.2, M('#80deea', { emissive: '#00e5ff', emissiveIntensity: 1.2, transparent: true, opacity: 0.6 }), 0, 0, 0, scene, 18); fuGlow.visible = false;
const fuPepper = new THREE.Group(); scene.add(fuPepper);
{ Cy(0.32, 0.36, 1.0, M('#eceff1'), 0, 0.5, 0, fuPepper, 12); Sp(0.33, M('#90a4ae', { metalness: 0.7, roughness: 0.3 }), 0, 1.05, 0, fuPepper, 12); }
const fuDust = []; for (let i = 0; i < 12; i++) { const d = Sp(0.07, M('#3e2723'), 0, 0, 0, scene, 5); d.visible = false; fuDust.push(d); }
const fuAchoo = textSprite('ACHOO!', { w: 4.6, color: '#ffffff', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#00838f' });
const fuRew = textSprite('⏪ REWIND', { w: 5.2, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#1565c0' });
const fuYear = textSprite('2050', { w: 4.0, color: '#00e5ff', bg: null, font: 'bold 160px DejaVu Sans, sans-serif', stroke: '#004d40' });
const fuTonight = textSprite('TONIGHT', { w: 4.6, color: '#ffe14d', bg: null, font: 'bold 130px DejaVu Sans, sans-serif', stroke: '#4a148c' });
const fuWinter = textSprite('NEXT WINTER', { w: 5.6, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#0277bd' });
const fuRule = textSprite('SNEEZE = FUTURE', { w: 6.2, color: '#ffffff', bg: null, font: 'bold 115px DejaVu Sans, sans-serif', stroke: '#00838f' });
const fuHook = textSprite('WHAT YEAR IS IT?!', { w: 6.4, color: '#ffe14d', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#b71c1c' });
const fuAlone = textSprite('ALONE?!', { w: 4.0, color: '#ffffff', bg: null, font: 'bold 140px DejaVu Sans, sans-serif', stroke: '#b71c1c' });
const FUPROPS = [fuHook, fuAlone, ...fuSnow, fuCar, fuGlow, fuPepper, ...fuDust, fuAchoo, fuRew, fuYear, fuTonight, fuWinter, fuRule];
const FUENV = {
  day: { x: OX, z: OZ, sunC: '#fff0cf', sunI: 3.2, hemiI: 1.2, exp: 1.05, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe9c4', fog: '#dbe7f3', fogN: 60, fogF: 280, sunOff: [-26, 28, 24] },
  dusk: { x: OX, z: OZ, sunC: '#ffb27a', sunI: 2.4, hemiI: 0.9, exp: 1.0, top: '#2b2f6b', mid: '#e0785a', bot: '#ffc38a', fog: '#c98a7a', fogN: 50, fogF: 240, sunOff: [-30, 10, 26] },
  snow: { x: OX, z: OZ, sunC: '#dfe9ff', sunI: 2.2, hemiI: 1.3, exp: 1.08, top: '#8fa6c4', mid: '#c9d6e6', bot: '#eef3f8', fog: '#e3eaf2', fogN: 30, fogF: 200, sunOff: [-26, 28, 24] },
  future: { x: OX, z: OZ, sunC: '#9fd8ff', sunI: 1.8, hemiI: 1.0, exp: 1.05, top: '#0b1340', mid: '#2a3a8a', bot: '#5ad1e6', fog: '#33407a', fogN: 40, fogF: 220, sunOff: [-26, 20, 24] },
};
function resetC() { FUPROPS.forEach(o => { o.visible = false; }); env(FUENV.day); }
const fuTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(opP(x, y, z)); };
const fuSnowAt = (T) => fuSnow.forEach((s, i) => { s.visible = true; const y = 18 - ((T * 2.2 + hash(i) * 18) % 18); s.position.copy(opP(-10 + hash(i + 3) * 20 + Math.sin(T + i) * 0.4, y, -4 + hash(i + 7) * 10)); });
const fuCarFly = (T, x0 = -16) => { fuCar.visible = true; const x = x0 + ((T * 5) % 34); fuCar.position.copy(opP(x, 10.5 + Math.sin(T * 2) * 0.4, -3)); fuCar.rotation.set(0, Math.PI / 2, Math.sin(T * 2) * 0.08);
  fuGlow.visible = true; fuGlow.position.copy(opP(x, 10.0, -3)); };
const fuSneezeFx = (t, t0, x, z) => { if (t < t0) return; fuTxt(fuAchoo, 3.0, t, t0, x, 7.4, z); burst(OX + x, 4.6, OZ + z + 1, t - t0, 5, 40, 0.8); };
const fuCams = (c = 0.8) => ({ wide: opCam([c, 6.2, 21], [c, 3.8, 1.8], 48), close: opCam([c, 5.4, 13], [c, 4.2, 1.8], 42) });
// the 2050 look (cold open + ending share it so the loop is seamless)
const fu2050 = (t, T, L, talk) => { env(FUENV.future); fuSnowAt(T); fuCarFly(T);
  opAt(jon, -0.6, 1.8, 0.35); animJon(jon, T, { expr: 'shocked', talk: talk.jon ? 1 : 0, look: Math.sin(T * 2) * 0.3 });
  opAt(opKid, 4.2, 2.6, -0.5); animRbx(opKid, T, { expr: 'happy', talk: talk.kid ? 1 : 0, point: talk.kid ? 1 : 0 }); opCrowdAt(T, 0, 'happy'); };

const SHOTSFU = {
  // 0 COLD OPEN: 2050, snow, a flying car. "What YEAR is it?!" / kid: "Twenty-fifty!"
  fu_cold(t, T, d, L) { const w = fuWho(L); fu2050(t, T, L, w); if (w.kid) fuTxt(fuYear, 3.2, t, 0.1, 0.4, 7.6, 2.6);
    if (L && L.i === 1) { fuHook.visible = true; const k = 4.6 * (0.94 + 0.06 * Math.sin(T * 9)); fuHook.scale.set(k, k / 2, 1); fuHook.position.copy(opP(-0.35, 6.9, 2.6)); jon.position.y = Math.abs(Math.sin(T * 10)) * 0.25;
      const c = opCam([-0.2, 5.4, 9.5], [-0.5, 4.8, 1.8], 40); return { wide: c, close: c, shake: c }; }
    return { wide: opCam([1.2, 6.8, 22], [1.2, 5.2, 1.8], 50), close: opCam([0.6, 5.6, 13], [0.6, 4.6, 1.8], 42) }; },
  // 0b REWIND (freeze in 2050)
  fu_rewind(t, T, d, L) { fu2050(t, 0.4, L, {}); opAt(tank, -4.6, 3.0, 0.5); animTank(tank, T, { expr: 'wink', talk: 1, stand: 1 }); fuTxt(fuRew, 5.2, t, 0.05, 0.5, 10.6, 1.8);
    const r = opCam([0.6, 6.6, 22], [0.4, 4.6, 1.8], 50); return { wide: r, close: r }; },
  // 1 HOOK: the rule, sunny plaza
  fu_hook(t, T, d, L) { opAt(jon, -0.8, 1.8, 0.3); animJon(jon, T, { expr: 'happy' }); opAt(tank, 4.2, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: 1 }); opCart0(); opCrowdAt(T, 0, 'happy');
    fuTxt(fuRule, 6.2, t, 0.2, 1.2, 10.0, 1.8); return fuCams(1.2); },
  // 2 VENDOR sneezes and vanishes
  fu_vendor(t, T, d, L) { const gone = t > d * 0.55; opCart0(); if (!gone) { opAt(opVendor, 6.5, -2.4, 0); animRbx(opVendor, T, { expr: t > d * 0.3 ? 'shocked' : 'happy', talk: 1 }); }
    fuSneezeFx(t, d * 0.35, 6.5, -2.4); if (gone) burst(OX + 6.5, 3, OZ - 1.4, t - d * 0.55, 6, 50, 1.0);
    opAt(jon, 1.6, 1.6, 0.5); animJon(jon, T, { expr: gone ? 'shocked' : 'happy' }); opAt(tank, -2.6, 2.4, 0.4); animTank(tank, T, { expr: 'meh' });
    return { wide: opCam([3.5, 6.4, 20], [3.5, 3.6, 0], 46), close: opCam([5.6, 5.6, 11], [5.6, 4.2, -1.5], 40) }; },
  // 3 PEPPER: "No way. Pass me that pepper."
  fu_pepper(t, T, d, L) { opCart0(); opAt(jon, 1.6, 1.6, 0.3); animJon(jon, T, { expr: 'sus', talk: 1, point: 1 }); opAt(tank, 5.2, 2.6, -0.5); animTank(tank, T, { expr: 'shocked' });
    fuPepper.visible = true; fuPepper.position.copy(opP(1.6 + 1.0, 3.1, 2.5)); return fuCams(2.2); },
  // 4 FIRST SNEEZE: pepper dust, ACHOO, whoosh to dusk
  fu_sneeze1(t, T, d, L) { const s = d * 0.55; opAt(jon, 1.6, 1.6, 0.3); animJon(jon, T, { expr: t > s ? 'shocked' : 'scared', talk: 1 }); fuPepper.visible = t < s; fuPepper.position.copy(opP(2.6, 3.4, 2.5));
    fuDust.forEach((p, i) => { p.visible = t < s; const k = ((t * 1.5 + i / 12) % 1); p.position.copy(opP(2.6 - k * 0.9, 3.6 + k * 1.2, 2.5)); });
    opAt(tank, 5.2, 2.6, -0.5); animTank(tank, T, { expr: t > s ? 'shocked' : 'smug' }); fuSneezeFx(t, s, 1.6, 1.6); if (t > s + 0.25) env(FUENV.dusk);
    return { wide: opCam([2.6, 6.2, 19], [2.4, 3.8, 1.6], 46), close: opCam([1.8, 5.4, 10], [1.6, 4.6, 1.6], 38), shake: opCam([2.6, 6.2, 19], [2.4, 3.8, 1.6], 46) }; },
  // 5 DUSK: "One sneeze: same day, tonight."
  fu_night(t, T, d, L) { env(FUENV.dusk); opAt(jon, 1.0, 1.8, 0.3); animJon(jon, T, { expr: 'happy', cheer: 1 }); opAt(tank, 4.8, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: 1 }); opCrowdAt(T, 0, 'shocked');
    fuTxt(fuTonight, 4.0, t, 0.15, 1.4, 7.8, 1.8); return fuCams(1.6); },
  // 6 SECOND SNEEZE: "So cool! ACHOO!" -> snow
  fu_snow1(t, T, d, L) { const s = d * 0.5; const snowy = t > s + 0.2; env(snowy ? FUENV.snow : FUENV.dusk); if (snowy) fuSnowAt(T);
    opAt(jon, 1.0, 1.8, 0.3); animJon(jon, T, { expr: snowy ? 'shocked' : 'happy', talk: 1, cheer: snowy ? 0 : 1 }); opAt(tank, 4.8, 2.6, -0.5); animTank(tank, T, { expr: 'meh' }); fuSneezeFx(t, s, 1.0, 1.8);
    return fuCams(1.6); },
  // 7 SNOW: Tank "Two sneezes: next winter." / John "I want to go BACK!" / Tank "Sneezes only go forward."
  fu_snow(t, T, d, L) { const w = fuWho(L); const idea = L && L.i === 11; env(FUENV.snow); fuSnowAt(T); opAt(jon, 0.6, 1.8, 0.3); animJon(jon, T, idea ? { expr: 'happy', talk: 1, cheer: 1 } : { expr: w.jon ? 'scared' : 'sad', talk: w.jon ? 1 : 0, scare: w.jon ? 1 : 0 }); if (idea) jon.position.y = Math.abs(Math.sin(T * 7)) * 0.5;
    opAt(tank, 4.6, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: w.tank ? 1 : 0, point: w.tank ? 1 : 0 }); opCrowdAt(T, 0, 'meh');
    if (L && L.i === 10) fuTxt(fuWinter, 4.4, t, 0.15, 1.6, 7.6, 1.8); return fuCams(1.4); },
  // 8 TRIPLE SNEEZE: three ACHOOs, the sky turns 2050
  fu_triple(t, T, d, L) { const n = Math.min(3, Math.floor(t / (d * 0.28))); const fut = n >= 3; env(fut ? FUENV.future : FUENV.snow); fuSnowAt(T); if (fut) fuCarFly(T, -6);
    opAt(jon, 0.6, 1.8, 0.3); animJon(jon, T, { expr: fut ? 'shocked' : 'scared', talk: 1, scare: 1 }); jon.position.y = n > 0 && !fut ? Math.abs(Math.sin(t * 12)) * 0.4 : 0;
    opAt(tank, 4.6, 2.6, -0.5); animTank(tank, T, { expr: fut ? 'shocked' : 'laugh', laugh: fut ? 0 : 1 });
    for (let k = 0; k < n; k++) burst(OX + 0.6, 4.6, OZ + 2.6, t - d * 0.28 * (k + 1), 4, 30, 0.6); if (n > 0) fuSneezeFx(t, d * 0.28 * n, 0.6, 1.8);
    return { wide: opCam([1.6, 6.4, 20], [1.4, 4.4, 1.8], 48), close: opCam([0.8, 5.4, 11], [0.6, 4.6, 1.8], 40), shake: opCam([1.6, 6.4, 20], [1.4, 4.4, 1.8], 48) }; },
  // 8b ALONE: "Tank? TANK?! I'm alone in the future!"
  fu_alone(t, T, d, L) { env(FUENV.future); fuSnowAt(T); fuCarFly(T); opAt(jon, -0.6, 1.8, 0.2 + Math.sin(T * 3) * 0.6); animJon(jon, T, { expr: 'scared', talk: 1, scare: 1 }); opCrowdAt(T, 0, 'meh');
    fuTxt(fuAlone, 2.6, t, d * 0.4, -0.4, 7.0, 2.4); const c = opCam([-0.2, 5.6, 11], [-0.5, 4.7, 1.8], 40); return { wide: opCam([1.2, 6.8, 22], [1.2, 5.2, 1.8], 50), close: c, shake: c }; },
  // 8c FOLLOW: Tank sneezes and pops in next to him
  fu_follow(t, T, d, L) { const inT = d * 0.3; fu2050(t, T, L, {}); animJon(jon, T, { expr: t > inT ? 'happy' : 'scared' });
    if (t > inT) { opAt(tank, 3.0, 2.4, -0.5); animTank(tank, T, { expr: 'smug', talk: 1 }); burst(OX + 3.0, 2.5, OZ + 2.4, t - inT, 7, 60, 1.0); }
    fuSneezeFx(t, inT * 0.6, 1.4, 2.4); return { wide: opCam([1.4, 6.4, 19], [1.2, 4.2, 2], 46), close: opCam([1.4, 5.6, 12], [1.4, 4.4, 2.2], 42) }; },
  // 9 PUNCH + LOOP: Tank "And that's how he got to 2050. Bless you." ends on the cold-open frame
  fu_end(t, T, d, L) { fu2050(t, T, L, {}); opAt(tank, -4.6, 3.0, 0.5); animTank(tank, T, { expr: 'smug', talk: 1, stand: 1 });
    return { wide: opCam([1.2, 6.8, 22], [1.2, 5.2, 1.8], 50), close: opCam([-1.6, 6.0, 15], [-1.8, 4.6, 2.4], 44) }; },
};
