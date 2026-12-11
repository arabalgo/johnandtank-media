// ===== JOHN & TANK: "In this town, SNOWMEN come alive" (11 Dec 2026). Prefix: snw. Reuses the Opposite Town plaza (opp_world.js), now snowy.
// Scarecrow formula: something comes alive + a chase + Tank wins. Cold open = the snowman chasing John; the end loops (now TANK chases John for the jacket).
const SNWV = [null, 'jon', 'sm', 'tank', 'tank', 'jon', 'sm', 'jon', 'sm', 'jon', 'tank', 'sm', 'jon', 'tank'];   // speaker by 1-based line, matches stories/snw1_snowman.yaml
const snwWho = (L) => { const v = L ? SNWV[L.i] : null; return { jon: v === 'jon', tank: v === 'tank', sm: v === 'sm' }; };

// ---------------------------------------------------------------- the snowman
const snowM = M('#f7fbff', { roughness: 0.85 });
const coalM = M('#1b1b1f', { roughness: 0.6 });
const snwMan = new THREE.Group(); scene.add(snwMan);
const snwBody = new THREE.Group(); snwMan.add(snwBody);
Sp(1.7, snowM, 0, 1.5, 0, snwBody, 22);                 // bottom ball
const snwMid = new THREE.Group(); snwBody.add(snwMid); snwMid.position.y = 3.65;
Sp(1.2, snowM, 0, 0, 0, snwMid, 20);
for (let i = 0; i < 3; i++) Sp(0.13, coalM, 0, 0.5 - i * 0.45, 1.13 - Math.abs(i - 1) * 0.06, snwMid, 8);   // buttons
const snwHead = new THREE.Group(); snwBody.add(snwHead); snwHead.position.y = 5.35;
Sp(0.92, snowM, 0, 0, 0, snwHead, 20);
const snwEyes = new THREE.Group(); snwHead.add(snwEyes);
const snwEyeL = Sp(0.15, coalM, -0.32, 0.22, 0.82, snwEyes, 10), snwEyeR = Sp(0.15, coalM, 0.32, 0.22, 0.82, snwEyes, 10);
const snwBrowL = B(0.36, 0.08, 0.08, coalM, -0.32, 0.5, 0.82, snwHead), snwBrowR = B(0.36, 0.08, 0.08, coalM, 0.32, 0.5, 0.82, snwHead);
const snwNose = mesh(new THREE.ConeGeometry(0.16, 0.9, 10), M('#ff7a1a', { roughness: 0.5 })); snwNose.rotation.x = Math.PI / 2; snwNose.position.set(0, 0.0, 1.25); snwHead.add(snwNose);
const snwMouth = Sp(0.26, M('#2a1416'), 0, -0.36, 0.8, snwHead, 12);
const snwScarf = mesh(new THREE.TorusGeometry(0.85, 0.24, 8, 20), M('#e53935', { roughness: 0.8 })); snwScarf.rotation.x = Math.PI / 2; snwScarf.position.y = 4.65; snwBody.add(snwScarf);
B(0.45, 1.4, 0.12, M('#e53935', { roughness: 0.8 }), 0.55, 3.95, 0.95, snwBody).rotation.z = 0.15;   // scarf tail
const snwArmL = new THREE.Group(), snwArmR = new THREE.Group(); snwMid.add(snwArmL); snwMid.add(snwArmR);
snwArmL.position.set(-1.05, 0.2, 0); snwArmR.position.set(1.05, 0.2, 0);
for (const [a, s] of [[snwArmL, -1], [snwArmR, 1]]) { const st = Cy(0.07, 0.09, 2.2, M('#5d4037'), s * 1.0, 0, 0, a, 6); st.rotation.z = s * -1.57;
  const tw = Cy(0.05, 0.05, 0.6, M('#5d4037'), s * 1.9, 0.25, 0, a, 6); tw.rotation.z = s * -0.7; }
// John's hat (he gives it to the snowman)
const snwHat = new THREE.Group(); scene.add(snwHat);
Cy(1.0, 1.0, 0.1, coalM, 0, 0, 0, snwHat, 18); Cy(0.62, 0.62, 1.1, coalM, 0, 0.6, 0, snwHat, 18); Cy(0.64, 0.64, 0.22, M('#c62828'), 0, 0.2, 0, snwHat, 18);
// puddle (melting)
const snwPud = Cy(1, 1, 0.06, M('#9fd3f5', { transparent: true, opacity: 0.75, roughness: 0.1, metalness: 0.2 }), 0, 0.12, 0, scene, 24);
// steam + snowfall
const snwSteam = []; for (let i = 0; i < 10; i++) { const s = Sp(0.35, M('#ffffff', { transparent: true, opacity: 0.6 }), 0, 0, 0, scene, 8); s.visible = false; snwSteam.push(s); }
const snwFlakes = []; for (let i = 0; i < 90; i++) { const f = Sp(0.09, M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.4 }), 0, 0, 0, scene, 6); f.visible = false; snwFlakes.push(f); }
// a little snow wall for the build scene + snow caps on the trees
const snwPile = new THREE.Group(); scene.add(snwPile); [[-1, 0], [0, 0.4], [1.1, 0]].forEach(([x, z], i) => Sp(0.9 - i * 0.12, snowM, x, 0.3, z, snwPile, 12));

// ---------------------------------------------------------------- big words
const snwTS = (s, stroke, w = 4.6, color = '#ffffff', px = 120) => textSprite(s, { w, color, bg: null, font: `bold ${px}px DejaVu Sans, sans-serif`, stroke });
const snwHook = snwTS('SNOW ATTACK!', '#1565c0', 6.4, '#ffe14d', 120);
const snwRew = snwTS('REWIND', '#1565c0', 4.6, '#ffffff', 130);
const snwRule = snwTS('SNOWMEN COME ALIVE', '#00838f', 6.6, '#ffffff', 100);
const snwBrr = snwTS('BRRR!', '#0277bd', 3.4, '#e1f5fe', 150);
const snwGive = snwTS('GIVE IT!', '#b71c1c', 4.0, '#ffe14d', 140);
const snwHelp = snwTS('HELP!', '#b71c1c', 3.4, '#ffffff', 150);
const snwHot = snwTS('HOT DOG!', '#bf360c', 4.4, '#ffe14d', 140);
const snwMelt = snwTS('MELTING!', '#0277bd', 4.4, '#ffffff', 130);
const snwPROPS = [snwMan, snwHat, snwPud, snwPile, ...snwSteam, ...snwFlakes, snwHook, snwRew, snwRule, snwBrr, snwGive, snwHelp, snwHot, snwMelt];

function resetC() {
  snwPROPS.forEach(o => { o.visible = false; });
  snwMan.scale.set(1, 1, 1); snwMan.rotation.set(0, 0, 0); snwBody.position.set(0, 0, 0); snwBody.rotation.set(0, 0, 0);
  snwEyes.scale.set(1, 1, 1); snwMouth.scale.set(1, 0.3, 0.6); snwArmL.rotation.set(0, 0, 0); snwArmR.rotation.set(0, 0, 0); snwHead.rotation.set(0, 0, 0);
  opGrass.material.color.set('#eef4fb'); opCloud.visible = false;
  env({ x: OX, z: OZ, sunC: '#eef3ff', sunI: 2.9, hemiI: 1.45, exp: 1.08, top: '#5f95d6', mid: '#c4dbf2', bot: '#f6f9ff', fog: '#e6eef7', fogN: 55, fogF: 260, sunOff: [-24, 26, 24] });
}
const snwTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(opP(x, y, z)); };
const snwSnow = (T, cx = 0) => snwFlakes.forEach((f, i) => { f.visible = true; const y = 16 - ((T * 1.6 + hash(i) * 16) % 16);
  f.position.copy(opP(cx - 13 + hash(i + 3) * 26 + Math.sin(T * 1.3 + i) * 0.4, y, -5 + hash(i + 7) * 14)); });
// snowman pose. o: talk, hop, shiver, reach, scared, angry, wave, melt (0-1), alive (0 = just a snowman)
function snwAt(T, x, z, ry, o = {}) {
  snwMan.visible = true; snwMan.position.copy(opP(x, 0, z)); snwMan.rotation.set(0, ry, 0);
  const alive = o.alive ?? 1, melt = o.melt || 0;
  const hop = o.hop ? Math.abs(Math.sin(T * 8)) : 0;
  snwBody.position.set(o.shiver ? Math.sin(T * 60) * 0.06 : 0, hop * 1.1, 0);
  const sq = o.hop ? 1 - (1 - hop) * 0.12 : 1;
  snwMan.scale.set(1 + melt * 0.5, Math.max(0.12, (1 - melt * 0.9)) * sq, 1 + melt * 0.5);
  snwBody.rotation.z = o.hop ? Math.sin(T * 8) * 0.08 : 0; snwBody.rotation.x = o.reach ? 0.15 : 0;
  // face
  const blink = alive && (Math.sin(T * 1.7 + 1.3) > 0.985) ? 0.1 : 1;
  const big = o.scared ? 1.45 : (o.shocked ? 1.3 : 1);
  snwEyes.scale.set(big, (alive ? big : 1) * blink, 1);
  const tk = o.talk ? (0.35 + Math.abs(Math.sin(T * 13)) * 0.65 + Math.abs(Math.sin(T * 5.3)) * 0.3) : 0.3;
  snwMouth.scale.set(o.scared ? 0.9 : 1.1, alive ? tk : 0.25, 0.6);
  const br = o.angry ? 0.35 : (o.scared ? -0.3 : 0); snwBrowL.rotation.z = -br; snwBrowR.rotation.z = br;
  snwBrowL.position.y = snwBrowR.position.y = o.scared ? 0.6 : 0.5; snwBrowL.visible = snwBrowR.visible = !!alive;
  snwHead.rotation.set(o.talk ? Math.sin(T * 7) * 0.06 : 0, o.shiver ? Math.sin(T * 40) * 0.05 : 0, o.scared ? Math.sin(T * 25) * 0.08 : 0);
  // arms
  if (o.reach) { snwArmL.rotation.set(0, -1.1, 0.35 + Math.sin(T * 10) * 0.15); snwArmR.rotation.set(0, 1.1, -0.35 - Math.sin(T * 10 + 1) * 0.15); }
  else if (o.scared) { snwArmL.rotation.set(0, 0, -0.9 + Math.sin(T * 20) * 0.2); snwArmR.rotation.set(0, 0, 0.9 - Math.sin(T * 20) * 0.2); }
  else if (o.shiver) { snwArmL.rotation.set(0, -0.9, 0.5); snwArmR.rotation.set(0, 0.9, -0.5); }
  else if (o.wave) { snwArmL.rotation.set(0, 0, 0); snwArmR.rotation.set(0, 0, -0.8 + Math.sin(T * 9) * 0.4); }
  else { snwArmL.rotation.set(0, 0, 0.25); snwArmR.rotation.set(0, 0, -0.25); }
  if (o.hat !== false) { snwHat.visible = true; const hp = new THREE.Vector3(0, 6.15, 0); snwHead.updateWorldMatrix(true, false); snwHat.position.copy(snwHead.localToWorld(new THREE.Vector3(0, 0.78, 0))); snwHat.rotation.set(0, ry, snwBody.rotation.z); snwHat.scale.setScalar(Math.max(0.35, snwMan.scale.y)); }
  if (melt > 0) { snwPud.visible = true; snwPud.position.copy(opP(x, 0.12, z)); const s = 0.4 + melt * 2.6; snwPud.scale.set(s, 1, s * 0.8); }
  return snwMan;
}
const snwSteamAt = (T, x, y, z, n = 10) => snwSteam.forEach((s, i) => { s.visible = i < n; const k = ((T * 1.2 + i / n) % 1); s.position.copy(opP(x + Math.sin(i * 2.3 + T * 2) * 1.3, y + k * 4, z + Math.cos(i * 1.7) * 0.6)); s.scale.setScalar(0.6 + k * 1.4); s.material.opacity = 0.65 * (1 - k); });
const snwCrowd = (T, ex = 'happy', cheer = 0) => opCrowdAt(T, cheer, ex);
const snwCamTrack = (x, y = 4.3, dist = 13, fov = 42) => opCam([x + 1.2, y + 1.2, dist], [x, y, 1.6], fov);

const SHOTSSNW = {
  // 0 COLD OPEN: John runs, the snowman hops after him, reaching. "WHY is a SNOWMAN chasing me?!" / "GIVE ME YOUR JACKET!"
  snw_cold(t, T, d, L) { const w = snwWho(L); const k = clamp01(t / d); const base = L.i === 1 ? 0 : 1.4; const x = base + k * 1.4;
    opAt(jon, x, 1.8, Math.PI / 2 - 0.9); animJon(jon, T, { expr: w.jon ? 'scared' : 'shocked', run: 1, talk: w.jon ? 1 : 0, hit: w.jon ? 1 : 0 });
    snwAt(T, x - 4.6, 1.6, Math.PI / 2 - 0.4, { hop: 1, reach: 1, angry: 1, talk: w.sm ? 1 : 0, hat: false });
    opAt(tank, x - 11, 3.2, Math.PI / 2); animTank(tank, T, { expr: 'shocked', run: 1 });
    snwSnow(T, x);
    if (L.i === 1) { snwHook.visible = true; const s = 6.4 * (0.94 + 0.06 * Math.sin(T * 9)); snwHook.scale.set(s, s / 2, 1); snwHook.position.copy(opP(x - 1.6, 7.0, 2.6));
      const c = opCam([x + 0.6, 5.4, 12.5], [x - 1.6, 4.9, 1.6], 46); return { wide: c, close: c, shake: c }; }
    snwTxt(snwGive, 3.0, t, 0.1, x - 4.2, 7.6, 2.0);
    return { wide: opCam([x - 1.5, 6.0, 20], [x - 2, 4.2, 1.6], 46), close: snwCamTrack(x - 4, 4.6, 12.5, 42), shake: opCam([x - 1.5, 6.0, 20], [x - 2, 4.2, 1.6], 46) }; },
  // 0b REWIND (freeze of the chase)
  snw_rewind(t, T, d, L) { const x = 2.2; opAt(jon, x, 1.8, Math.PI / 2 - 0.9); animJon(jon, 0.35, { expr: 'scared', run: 1 }); snwAt(0.35, x - 4.6, 1.6, Math.PI / 2 - 0.4, { hop: 1, reach: 1, angry: 1, hat: false });
    opAt(tank, 5.6, 3.4, -0.5); animTank(tank, T, { expr: 'wink', talk: 1, stand: 1 }); snwSnow(0.35, x);
    snwTxt(snwRew, 4.6, t, 0.05, 1.2, 8.2, 2.6); const r = opCam([1.2, 6.4, 21], [0.8, 4.4, 1.6], 48); return { wide: r, close: r }; },
  // 1 HOOK: snowy plaza, the rule
  snw_hook(t, T, d, L) { snwAt(T, 5.4, 0.4, -0.4, { alive: 0, hat: false }); opAt(jon, -2.6, 1.6, 0.3); animJon(jon, T, { expr: 'happy' }); opAt(tank, 1.2, 2.6, -0.2); animTank(tank, T, { expr: 'smug', talk: 1 });
    snwSnow(T); snwCrowd(T); snwTxt(snwRule, 7.0, t, 0.2, 2.0, 8.4, 1.8);
    return { wide: opWideRig(1), close: opCam([2.0, 6.0, 17], [2.0, 4.6, 1.0], 42) }; },
  // 2 BUILD: John puts his hat on the snowman. "Done! The best snowman ever!"
  snw_build(t, T, d, L) { const k = ease(clamp01(t / (d * 0.45))); snwAt(T, 2.4, 1.0, -0.3, { alive: 0, hat: false }); snwPile.visible = true; snwPile.position.copy(opP(5.6, 0, 0.6));
    opAt(jon, -0.4, 1.6, 0.9); animJon(jon, T, { expr: 'happy', talk: 1, carry: k < 1 ? 1 : 0, cheer: k >= 1 ? 1 : 0, hit: k >= 1 ? 0.5 : 0 });
    snwHat.visible = true; snwHat.rotation.set(0, 0, 0); snwHat.scale.setScalar(1);
    const top = opP(2.4, 6.13, 1.0), hand = opP(0.4, 4.4 + Math.sin(k * 3.14) * 2.4, 1.9); snwHat.position.lerpVectors(hand, top, k);
    if (k >= 1) burst(OX + 2.4, 6.6, OZ + 1, t - d * 0.45, 3, 30, 0.7);
    opAt(tank, -4.6, 3.2, 0.5); animTank(tank, T, { expr: 'happy' }); snwSnow(T);
    return { wide: opCam([1.2, 6.0, 18], [1.2, 4.0, 1.2], 44), close: opCam([1.0, 5.6, 12.5], [1.0, 4.6, 1.2], 40) }; },
  // 3 WAKE: the snowman blinks alive and shivers. "Brrr... I'm FREEZING!" / "Bro, you're made of SNOW!"
  snw_wake(t, T, d, L) { const w = snwWho(L); snwAt(T, 2.4, 1.0, -0.3, { shiver: 1, talk: w.sm ? 1 : 0, shocked: L.i === 6 && t < d * 0.3 });
    opAt(jon, -0.6, 1.6, 0.45); animJon(jon, T, { expr: 'shocked', talk: w.jon ? 1 : 0, hit: 1, scare: w.jon ? 0 : 1, point: w.jon ? 1 : 0 });
    opAt(tank, -4.6, 3.2, 0.5); animTank(tank, T, { expr: 'shocked' }); snwSnow(T);
    if (L.i === 6) snwTxt(snwBrr, 2.6, t, d * 0.25, 2.6, 8.2, 1.8);
    return w.sm ? { wide: opCam([1.6, 6.0, 17], [1.6, 4.2, 1.2], 44), close: opCam([2.6, 5.6, 11], [2.3, 5.2, 1.0], 38) }
                : { wide: opCam([0.6, 6.0, 17], [0.6, 4.2, 1.2], 44), close: opCam([-0.2, 5.4, 11], [-0.5, 4.8, 1.4], 38) }; },
  // 4 GRAB: the snowman reaches for John's jacket. "Nice jacket. GIVE IT!"
  snw_grab(t, T, d, L) { const k = ease(clamp01(t / d)); snwAt(T, 2.4 - k * 1.2, 1.0 + k * 0.3, -0.9, { reach: 1, angry: t > d * 0.45, talk: 1 });
    opAt(jon, -0.6 - k * 0.8, 1.6, 0.9); animJon(jon, T, { expr: 'scared', scare: 1, hit: t > d * 0.45 ? 1 : 0 });
    opAt(tank, -4.6, 3.2, 0.5); animTank(tank, T, { expr: 'sus' }); snwSnow(T);
    if (t > d * 0.45) snwTxt(snwGive, 3.0, t, d * 0.45, 1.4, 7.6, 2.0);
    return { wide: opCam([0.4, 6.0, 16], [0.4, 4.2, 1.2], 44), close: opCam([1.6, 5.6, 10.5], [1.4, 5.0, 1.2], 38), shake: opCam([0.4, 6.0, 16], [0.4, 4.2, 1.2], 44) }; },
  // 5 RUN: the chase across the plaza. "Tank! HELP!"
  snw_run(t, T, d, L) { const k = clamp01(t / d); const x = lerp(-6, 6, k);
    opAt(jon, x, 1.8, Math.PI / 2); animJon(jon, T, { expr: 'scared', run: 1, talk: 1, hit: 1 }); snwAt(T, x - 4.0, 1.6, Math.PI / 2, { hop: 1, reach: 1, angry: 1 });
    opAt(tank, 8.5, 3.0, -Math.PI / 2 + 0.4); animTank(tank, T, { expr: 'smug' }); snwSnow(T, x);
    snwTxt(snwHelp, 2.6, t, 0.1, x, 7.8, 1.8);
    return { wide: opCam([x - 1, 6.2, 21], [x - 1.5, 3.8, 1.8], 48), close: snwCamTrack(x - 2, 4.3, 12.5, 42), shake: opCam([x - 1, 6.2, 21], [x - 1.5, 3.8, 1.8], 48) }; },
  // 6 HOT DOG: Tank steps between them, cool and calm. "Relax. I'm a HOT dog."
  snw_hot(t, T, d, L) { const k = ease(clamp01(t / (d * 0.35))); const hot = t > d * 0.55;
    opAt(jon, 4.2, 2.6, -0.6); animJon(jon, T, { expr: 'shocked', scare: 1 }); snwAt(T, -2.6, 1.6, 0.9, { reach: !hot, scared: hot, shocked: hot, shiver: false });
    opAt(tank, lerp(4.4, 1.6, k), 2.2, -Math.PI / 2 + 0.95); animTank(tank, T, { expr: hot ? 'smug' : 'meh', talk: 1, stand: 1, hit: hot ? 0.6 : 0 });
    if (hot) { snwTxt(snwHot, 3.2, t, d * 0.55, 0.6, 7.8, 2.6); snwSteamAt(T, -2.6, 2.0, 1.6, 6); }
    snwSnow(T);
    return { wide: opCam([0.0, 6.0, 17], [-0.4, 4.0, 1.8], 44), close: opCam([-2.2, 5.2, 12], [-0.4, 4.4, 1.8], 40) }; },
  // 7 MELT: the snowman melts into a puddle, steam everywhere. "I'm MELTING! Noooo!"
  snw_melt(t, T, d, L) { const m = ease(clamp01((t - d * 0.1) / (d * 0.8)));
    snwAt(T, -2.6, 1.6, 0.9, { scared: 1, talk: 1, melt: m }); snwSteamAt(T, -2.6, 1.0 + (1 - m) * 3, 1.6, 10);
    opAt(tank, 1.6, 2.2, -Math.PI / 2 + 0.95); animTank(tank, T, { expr: 'smug', stand: 1 }); opAt(jon, 4.6, 2.6, -0.6); animJon(jon, T, { expr: 'shocked', hit: 0.6 });
    snwSnow(T); snwTxt(snwMelt, 3.2, t, 0.1, -2.4, 7.2, 2.2);
    return { wide: opCam([-1.0, 5.8, 16], [-0.8, 3.6, 1.6], 44), close: opCam([-4.0, 4.8, 11], [-2.4, 3.4, 1.6], 40) }; },
  // 8 THANKS: puddle + hat + carrot; John hugs the air. "Tank! You saved me!"
  snw_thanks(t, T, d, L) { snwAt(T, -2.6, 1.6, 0.9, { melt: 1, hat: true });
    opAt(tank, 1.0, 2.2, -0.2); animTank(tank, T, { expr: 'smug', stand: 1 }); opAt(jon, 3.6, 2.2, -0.5); animJon(jon, T, { expr: 'love', talk: 1, cheer: 1, hit: 0.5 });
    snwSnow(T); snwCrowd(T, 'happy', 1); burst(OX + 2, 6, OZ + 2, t - 0.1, 4, 40, 0.8);
    return { wide: opCam([0.8, 6.0, 17], [0.8, 4.0, 1.8], 44), close: opCam([2.2, 5.4, 11.5], [2.0, 4.6, 2.0], 38) }; },
  // 9 PUNCH + LOOP: Tank turns, shivers... "Now... give ME your jacket." John runs again (= cold open).
  snw_end(t, T, d, L) { const go = t > d * 0.7; const k = clamp01((t - d * 0.7) / (d * 0.3));
    snwAt(T, -2.6, 1.6, 0.9, { melt: 1, hat: true });
    opAt(jon, 3.4 + k * 4, 2.2, go ? Math.PI / 2 - 0.6 : -0.5); animJon(jon, T, { expr: go ? 'scared' : 'shocked', run: go ? 1 : 0, scare: go ? 0 : 1, hit: 1 });
    opAt(tank, 0.8 + k * 3, 2.0, go ? Math.PI / 2 : -0.2); animTank(tank, T, { expr: go ? 'angry' : 'smug', talk: go ? 0 : 1, stand: go ? 0 : 1, run: go ? 1 : 0, hit: t > d * 0.4 && !go ? 0.7 : 0 });
    if (!go) { tank.position.x += Math.sin(T * 50) * 0.04; }
    snwSnow(T);
    return { wide: opCam([1.8, 6.0, 17], [1.8, 4.0, 1.8], 44), close: opCam([1.6, 5.2, 11.5], [1.4, 4.2, 2.0], 38) }; },
};
