// ===== JOHN & TANK: "The Secret Weights" (9 Dec 2026). Prefix: ew. Reuses the Opposite Town plaza (opp_world.js).
// Idea learned from the "1,000-pound weights for 10 years" video: a hidden handicap, a humiliating losing streak, one band off = superhuman payoff.
const EWV = [null, 'hassan', 'tank', 'tank', 'hassan', 'jon', 'tank', 'jon', 'jon', 'hassan', 'kid', 'tank'];   // speaker by 1-based line index (L.i), matches stories/ew1_weights.yaml
const ewWho = (L) => { const v = L ? EWV[L.i] : null; return { jon: v === 'jon', tank: v === 'tank', ann: v === 'hassan', kid: v === 'kid' }; };
// four iron bands (2 ankles + 2 wrists)
const ewBands = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); scene.add(g); Cy(0.75, 0.75, 0.7, M('#4a525a', { metalness: 0.6, roughness: 0.4, emissive: '#ff3d00', emissiveIntensity: 0.35 }), 0, 0, 0, g, 18); Cy(0.78, 0.78, 0.12, M('#cfd8dc', { metalness: 0.8, roughness: 0.3 }), 0, 0.3, 0, g, 18); ewBands.push(g); }
const ewLines = []; for (let i = 0; i < 10; i++) { const b = B(3.4, 0.09, 0.09, M('#ffffff', { transparent: true, opacity: 0.8 }), 0, 0, 0, scene); b.visible = false; ewLines.push(b); }
const ewFinish = new THREE.Group(); scene.add(ewFinish); { B(0.25, 9, 0.25, M('#eeeeee'), -3, 4.5, 0, ewFinish); B(0.25, 9, 0.25, M('#eeeeee'), 3, 4.5, 0, ewFinish); B(6.5, 1.6, 0.25, M('#ffffff'), 0, 8.3, 0, ewFinish);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) B(0.8, 0.8, 0.28, M('#111111'), -2.8 + i * 0.8, 7.9 + j * 0.8, 0, ewFinish); }
const ewTag = textSprite('1000 LB', { w: 3.2, color: '#ffffff', bg: null, font: 'bold 130px DejaVu Sans, sans-serif', stroke: '#37474f' });
const ewZoom = textSprite('ZOOM!', { w: 4.2, color: '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#c62828' });
const ewClang = textSprite('CLANG!', { w: 4.0, color: '#ffffff', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#455a64' });
const ewLast = textSprite('LAST PLACE', { w: 5.6, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#b71c1c' });
const ewRew = textSprite('⏪ REWIND', { w: 5.2, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#1565c0' });
const ewQ = textSprite('?!', { w: 2.2, color: '#ffe14d', bg: null, font: 'bold 160px DejaVu Sans, sans-serif', stroke: '#4a148c' });
const EWPROPS = [...ewBands, ...ewLines, ewFinish, ewTag, ewZoom, ewClang, ewLast, ewRew, ewQ];
function resetC() {
  EWPROPS.forEach(o => { o.visible = false; });
  env({ x: OX, z: OZ, sunC: '#fff0cf', sunI: 3.2, hemiI: 1.2, exp: 1.05, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe9c4', fog: '#dbe7f3', fogN: 60, fogF: 280, sunOff: [-26, 28, 24] });
}
const ewTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(opP(x, y, z)); };
// bands on John (n = how many of the 4 are still on: 4, 3 ...); the removed one lies on the ground
const ewOn = (x, z, n) => ewBands.forEach((g, i) => { g.visible = true; g.rotation.set(0, 0, 0);
  if (i < n) { const ank = i < 2; g.position.copy(opP(x + (i % 2 ? 0.6 : -0.6), ank ? 0.8 : 2.6, z + 0.2)); if (!ank) { g.position.x += (i % 2 ? 0.7 : -0.7); } }
  else { g.position.copy(opP(x + 2.0 + i * 0.4, 0.3, z + 0.6)); g.rotation.z = Math.PI / 2; } });
const ewSpeed = (x, y, z, k) => ewLines.forEach((b, i) => { b.visible = k > 0; b.scale.set(1 + (i % 3) * 0.5, 1, 1); b.position.copy(opP(x - 3 - (i % 5) * 1.2, 1.2 + i * 0.5, z + (i % 2 ? 0.6 : -0.6))); });
const ewCrowd = (T, cheer, ex) => { opCrowdAt(T, cheer, ex); };
const ewCams = (c = 0.5) => ({ wide: opCam([c, 6.2, 21], [c, 3.8, 1.8], 48), close: opCam([c, 5.4, 13], [c, 4.2, 1.8], 42) });

const SHOTSEW = {
  // 0 COLD OPEN: John at super speed, everything left behind
  ew_zoom(t, T, d, L) { const k = clamp01(t / d); const x = lerp(-11, 13, k);
    opAt(jon, x, 1.8, Math.PI / 2); animJon(jon, T, { expr: 'happy', run: 1 }); ewOn(x, 1.8, 2); ewSpeed(x, 3, 1.8, 1);
    opAt(opMayor, -2, 5.6, 0.2); animRbx(opMayor, T, { expr: 'shocked', talk: ewWho(L).ann ? 1 : 0, wave: 1 }); ewCrowd(T, 1, 'shocked');
    opAt(tank, -8, 3.4, 0.5); animTank(tank, T, { expr: 'shocked' }); ewTxt(ewZoom, 4.2, t, 0.05, x - 1, 8.4, 1.8); burst(OX + x - 2, 1.2, OZ + 1.8, T, 3, 30, 0.7);
    return { wide: opCam([2, 6.2, 24], [2, 3.8, 1.8], 50), close: opCam([x - 2, 5.0, 12], [x - 1, 4.0, 1.8], 42) }; },
  // 0b REWIND
  ew_rewind(t, T, d, L) { opAt(jon, 1.5, 1.8, 0.2); animJon(jon, 0.3, { expr: 'shocked' }); ewOn(1.5, 1.8, 4); opAt(tank, -2.5, 2.6, 0.4); animTank(tank, T, { expr: 'wink', talk: 1, stand: 1 }); ewCrowd(0.3, 0, 'happy'); ewTxt(ewRew, 5.2, t, 0.05, 0.5, 10.6, 1.8); const r = opCam([1, 6.4, 22], [0.5, 4.2, 1.8], 48); return { wide: r, close: r }; },
  // 1 HOOK: ten years of secret iron bands
  ew_hook(t, T, d, L) { opAt(jon, 0.8, 1.8, 0.4); animJon(jon, T, { expr: 'happy' }); ewOn(0.8, 1.8, 4); opAt(tank, 4.8, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: 1 }); ewCrowd(T, 0, 'happy');
    ewTxt(ewTag, 3.2, t, 0.3, 0.8, 8.2, 1.8); return ewCams(1.2); },
  // 2 RACE: John (heavy) loses to a kid
  ew_race(t, T, d, L) { const k = clamp01(t / d); const jx = lerp(-7, -1.5, k), kx = lerp(-7, 9, ease(k));
    opAt(jon, jx, 1.0, Math.PI / 2); animJon(jon, T, { expr: 'sad', walk: 1 }); ewOn(jx, 1.0, 4); opAt(opKid, kx, 3.2, Math.PI / 2); animRbx(opKid, T, { expr: 'happy', run: 1 });
    ewFinish.visible = true; ewFinish.position.copy(opP(10, 0, 2.2)); opAt(opMayor, 5, 5.6, -0.3); animRbx(opMayor, T, { expr: 'happy', talk: ewWho(L).ann ? 1 : 0 }); ewCrowd(T, 1, 'laugh');
    opAt(tank, -3.5, 4.8, 0.5); animTank(tank, T, { expr: 'laugh', laugh: 1 }); if (k > 0.55) ewTxt(ewLast, 5.6, t, d * 0.55, jx, 8.0, 1.0);
    return { wide: opCam([2, 6.2, 24], [1.5, 3.6, 2], 50), close: opCam([jx + 1, 5.0, 13], [jx + 1, 4.0, 1.5], 42) }; },
  // 3 SAD: "Why am I so slow?" / Tank: "Maybe take those off?"
  ew_sad(t, T, d, L) { const w = ewWho(L); opAt(jon, -0.8, 1.8, 0.5); animJon(jon, T, { expr: 'sad', talk: w.jon ? 1 : 0 }); ewOn(-0.8, 1.8, 4); opAt(tank, 3.8, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: w.tank ? 1 : 0, point: w.tank ? 1 : 0 }); return ewCams(1.0); },
  // 4 UNLOCK: one band off
  ew_unlock(t, T, d, L) { const w = ewWho(L); const off = t > d * 0.45; opAt(jon, -0.8, 1.8, 0.3); animJon(jon, T, { expr: off ? 'shocked' : 'angry', talk: w.jon ? 1 : 0 }); ewOn(-0.8, 1.8, off ? 3 : 4);
    opAt(tank, 4.2, 2.6, -0.5); animTank(tank, T, { expr: 'smug' }); if (off) { ewTxt(ewClang, 4.0, t, d * 0.45, 1.2, 6.8, 1.8); burst(OX + 1.2, 0.8, OZ + 2.4, t - d * 0.45, 4, 30, 0.7); } return ewCams(1.0); },
  // 5 LIGHT: "Whoa, I feel light!"
  ew_light(t, T, d, L) { const w = ewWho(L); opAt(jon, -0.8, 1.8, 0.3); animJon(jon, T, { expr: 'happy', cheer: 1, talk: w.jon ? 1 : 0 }); jon.position.y = Math.abs(Math.sin(T * 6)) * 0.9; ewOn(-0.8, 1.8, 3);
    opAt(tank, 4.2, 2.6, -0.5); animTank(tank, T, { expr: 'shocked' }); return ewCams(1.0); },
  // 6 RACE 2: ready set go, John zooms
  ew_race2(t, T, d, L) { const k = clamp01(t / d); const jx = lerp(-7, 14, ease(k) * 0.4 + k * 0.6), kx = lerp(-7, 5, k);
    ewFinish.visible = true; ewFinish.position.copy(opP(10, 0, 2.2)); opAt(jon, jx, 1.0, Math.PI / 2); animJon(jon, T, { expr: 'happy', run: 1 }); ewOn(jx, 1.0, 3); ewSpeed(jx, 3, 1.0, t > d * 0.25 ? 1 : 0);
    opAt(opKid, kx, 3.2, Math.PI / 2); animRbx(opKid, T, { expr: 'shocked', run: 1 }); opAt(opMayor, 5, 5.6, -0.3); animRbx(opMayor, T, { expr: 'happy', talk: ewWho(L).ann ? 1 : 0, wave: 1 }); ewCrowd(T, 1, 'shocked');
    opAt(tank, -3.5, 4.8, 0.5); animTank(tank, T, { expr: 'shocked' }); if (t > d * 0.3) ewTxt(ewZoom, 4.2, t, d * 0.3, jx - 1, 8.4, 1.0);
    return { wide: opCam([2, 6.2, 24], [2, 3.6, 2], 50), close: opCam([jx - 1, 5.0, 12], [jx, 4.0, 1.5], 42) }; },
  // 7 KID: "What was that?!"
  ew_kid(t, T, d, L) { opAt(opKid, 1.0, 2.0, 0.3); animRbx(opKid, T, { expr: 'shocked', talk: 1 }); opAt(jon, 7.5, 2.0, -0.6); animJon(jon, T, { expr: 'smug', flex: 1 }); ewOn(7.5, 2.0, 3); ewTxt(ewQ, 2.2, t, 0.15, 1.0, 8.0, 2.0); ewCrowd(T, 0, 'shocked');
    opAt(tank, -3.5, 3.6, 0.5); animTank(tank, T, { expr: 'meh' }); return ewCams(3.5); },
  // 8 PUNCH: Tank deadpan
  ew_end(t, T, d, L) { opAt(jon, -0.8, 2.0, 0.3); animJon(jon, T, { expr: 'smug', flex: 1 }); ewOn(-0.8, 2.0, 3); opAt(tank, 3.6, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: 1, stand: 1 }); ewCrowd(T, 1, 'happy'); return ewCams(1.4); },
};
