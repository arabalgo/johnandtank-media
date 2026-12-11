// ===== JOHN & TANK: "In this town, every COMPLIMENT makes you float" (10 Dec 2026). Prefix: fl. Reuses the Opposite Town plaza (opp_world.js).
// Cold open = John floating high; the ending loops back to it. Faces act (talk levels + hit) via rbx.js v2.
const FLV = [null, 'jon', 'kid', 'tank', 'tank', 'tank', 'jon', 'omar', 'jon', 'jon', 'tank', 'jon', 'tank', 'jon', 'tank'];   // speaker by 1-based line index, matches stories/fl1_float.yaml
const flWho = (L) => { const v = L ? FLV[L.i] : null; return { jon: v === 'jon', tank: v === 'tank', kid: v === 'kid', ven: v === 'omar' }; };
// [from, to] height of John for each line
const FLH = [null, [9, 9], [9, 9], [9, 9], [0, 0], [0, 2.5], [2.5, 5], [5, 9], [9, 12], [12, 15], [15, 0], [0, 0], [0, 0], [0, 20], [9, 9]];
const flShadow = Cy(1.3, 1.3, 0.05, M('#000000', { transparent: true, opacity: 0.35 }), 0, 0.2, 0, scene, 20); flShadow.visible = false;
const flHook = textSprite('WHY AM I FLOATING?!', { w: 6.0, color: '#ffe14d', bg: null, font: 'bold 110px DejaVu Sans, sans-serif', stroke: '#b71c1c' });
const flRew = textSprite('REWIND', { w: 4.6, color: '#ffffff', bg: null, font: 'bold 130px DejaVu Sans, sans-serif', stroke: '#1565c0' });
const flRule = textSprite('COMPLIMENT = FLOAT', { w: 6.4, color: '#ffffff', bg: null, font: 'bold 105px DejaVu Sans, sans-serif', stroke: '#00838f' });
const flNice = textSprite('NICE!', { w: 3.4, color: '#ffffff', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#2e7d32' });
const flOuch = textSprite('OUCH!', { w: 3.4, color: '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#b71c1c' });
const flTrue = textSprite('TRUE!', { w: 3.4, color: '#ffffff', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#6a1b9a' });
const FLPROPS = [flShadow, flHook, flRew, flRule, flNice, flOuch, flTrue];
function resetC() { FLPROPS.forEach(o => { o.visible = false; }); opCloud.visible = false; env({ x: OX, z: OZ, sunC: '#fff0cf', sunI: 3.2, hemiI: 1.2, exp: 1.05, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe9c4', fog: '#dbe7f3', fogN: 60, fogF: 280, sunOff: [-26, 28, 24] }); }
const flTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * 1.5 * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(opP(x, y, z)); };
const flY = (L, t, d) => { const h = FLH[L ? L.i : 1] || [0, 0]; return lerp(h[0], h[1], ease(clamp01(t / Math.max(0.01, d)))); };
// the fall: John stays up for the first half of line 10, then drops
const flYfix = (L, t, d) => { if (L && L.i === 10) { const k = clamp01((t - d * 0.5) / (d * 0.3)); return lerp(15, 0, k * k); } return flY(L, t, d); };
const flCrowd = (T, ex = 'happy') => { opCrowdAt(T, 0, ex); };
const flJon = (L, t, T, d, ex, extra = {}) => { const y = flYfix(L, t, d); const w = flWho(L); opAt(jon, -0.6, 1.8, 0.3, y); animJon(jon, T, { expr: ex, talk: w.jon ? 1 : 0, ...extra });
  if (y > 0.3) { flShadow.visible = true; flShadow.position.copy(opP(-0.6, 0.2, 1.8)); const s = Math.max(0.35, 1.4 - y * 0.07); flShadow.scale.set(s, 1, s); jon.rotation.z = Math.sin(T * 2.2) * 0.07; } return y; };
const flCamLow = () => ({ wide: opCam([1.2, 6.4, 22], [1.2, 3.8, 1.8], 48), close: opCam([0.8, 5.4, 13], [0.6, 4.2, 1.8], 42) });
const flCamHigh = (y) => ({ wide: opCam([1.0, 6 + y * 0.7, 26], [0.6, 4 + y * 0.8, 1.8], 52), close: opCam([0.4, 5.8 + y * 0.8, 15], [-0.4, 4.6 + y * 0.9, 1.8], 44) });
const flGround = (T, L, ex) => { const w = flWho(L); opAt(opKid, 4.4, 2.6, -0.5); animRbx(opKid, T, { expr: ex || 'happy', talk: w.kid ? 1 : 0, point: w.kid ? 1 : 0 });
  opAt(opVendor, -6.4, 3.6, 0.4); animRbx(opVendor, T, { expr: 'happy', talk: w.ven ? 1 : 0, wave: w.ven ? 1 : 0 }); };

const SHOTSFL = {
  // 0 COLD OPEN: John floating high. "WHY am I floating?!" / kid: "Somebody complimented you!"
  fl_cold(t, T, d, L) { const w = flWho(L); const y = flJon(L, t, T, d, w.jon ? 'shocked' : 'scared', { hit: w.jon ? 1 : 0, scare: L.i === 1 ? 0 : 1 });
    opAt(opKid, 4.4, 2.6, -0.5); animRbx(opKid, T, { expr: 'happy', talk: w.kid ? 1 : 0, point: w.kid ? 1 : 0 }); flCrowd(T, 'shocked'); opCloud.visible = true; opCloud.position.copy(opP(-8, 13, -9)); opCloud.scale.setScalar(0.6);
    if (L && L.i === 1) { flHook.visible = true; const k = 4.6 * (0.94 + 0.06 * Math.sin(T * 9)); flHook.scale.set(k, k / 2, 1); flHook.position.copy(opP(-0.2, 6.4, 3.2));
      const c = opCam([-0.2, 11.2, 15.5], [-0.4, 10.6, 1.8], 44); return { wide: c, close: c, shake: c }; }
    return flCamHigh(y * 0.8); },
  // 0b REWIND
  fl_rewind(t, T, d, L) { flJon(L, 0.4, 0.4, d, 'shocked'); opAt(tank, 4.6, 3.0, 0.5); animTank(tank, T, { expr: 'wink', talk: 1, stand: 1 }); flTxt(flRew, 4.6, t, 0.05, 1.6, 8.0, 3.0);
    flGround(T, L); const c = flCamHigh(6); return c; },
  // 1 HOOK: the rule on the sunny ground
  fl_hook(t, T, d, L) { flJon(L, t, T, d, 'happy'); opAt(tank, 4.4, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: 1 }); opCart0(); flCrowd(T); flGround(T, L); flTxt(flRule, 6.2, t, 0.2, 1.2, 10.0, 1.8); return flCamLow(); },
  // 2 first compliment: "Nice shirt, bro." / "Whoa! I'm rising!"
  fl_up1(t, T, d, L) { const w = flWho(L); const y = flJon(L, t, T, d, w.jon ? 'shocked' : 'happy', { hit: w.jon ? 0.6 : 0, cheer: w.jon ? 1 : 0 }); opAt(tank, 4.4, 2.6, -0.5); animTank(tank, T, { expr: 'smug', talk: w.tank ? 1 : 0, point: w.tank ? 1 : 0 });
    flGround(T, L); flCrowd(T); if (L.i === 5) flTxt(flNice, 3.0, t, d * 0.4, 0.8, 7.6, 2.4); return flCamHigh(y); },
  // 3 crowd + vendor compliments, John keeps rising
  fl_up2(t, T, d, L) { const w = flWho(L); const y = flJon(L, t, T, d, w.jon ? 'happy' : 'shocked', { hit: w.jon ? 0.7 : 0, cheer: 1 }); opAt(tank, 4.4, 2.6, -0.5); animTank(tank, T, { expr: 'meh' });
    flGround(T, L); opCrowdAt(T, 1, 'happy'); if (y > 6) { opCloud.visible = true; opCloud.position.copy(opP(-6, y + 3, -8)); opCloud.scale.setScalar(0.5); } return flCamHigh(y); },
  // 4 TOO HIGH: "Okay, TOO high! Tank, insult me!"
  fl_high(t, T, d, L) { const y = flJon(L, t, T, d, 'scared', { scare: 1, hit: 1 }); opAt(tank, 4.4, 2.6, -0.5); animTank(tank, T, { expr: 'shocked' }); flGround(T, L, 'shocked'); flCrowd(T, 'shocked');
    opCloud.visible = true; opCloud.position.copy(opP(-5, y + 4, -8)); opCloud.scale.setScalar(0.7); return flCamHigh(y); },
  // 5 DROP: insult -> John falls and lands. "OUCH! Thanks!"
  fl_drop(t, T, d, L) { const w = flWho(L); const y0 = flYfix(L, t, d); const y = flJon(L, t, T, d, L.i === 10 ? 'shocked' : 'happy', { hit: L.i === 11 ? 1 : 0, scare: L.i === 10 && y0 > 1 ? 1 : 0 });
    opAt(tank, 4.4, 2.6, -0.5); animTank(tank, T, { expr: L.i === 10 ? 'smug' : 'laugh', talk: w.tank ? 1 : 0, laugh: L.i === 11 ? 1 : 0, point: w.tank ? 1 : 0 });
    flGround(T, L); if (L.i === 10 && t > d * 0.78) burst(OX - 0.6, 1.2, OZ + 1.8, t - d * 0.78, 6, 40, 0.8);
    if (L.i === 11) flTxt(flOuch, 3.0, t, 0.1, 0.4, 7.6, 2.4); return L.i === 10 ? flCamHigh(Math.max(0, 14 - Math.max(0, t - d * 0.5) * 30)) : flCamLow(); },
  // 6 SWEET: Tank gets sincere. "Bro... honestly? You're my best friend."
  fl_sweet(t, T, d, L) { flJon(L, t, T, d, 'love'); opAt(tank, 3.4, 2.4, -0.5); animTank(tank, T, { expr: 'love', talk: 1 }); flGround(T, L); flCrowd(T, 'love');
    if (t > d * 0.55) flTxt(flTrue, 2.8, t, d * 0.55, 1.6, 7.6, 2.4); return flCamLow(); },
  // 7 SKY: John zooms up again. "NOOO! Why would you say that?!"
  fl_sky(t, T, d, L) { const y = flJon(L, t, T, d, 'scared', { scare: 1, hit: 1 }); opAt(tank, 3.4, 2.4, -0.5); animTank(tank, T, { expr: 'smug' }); flGround(T, L, 'shocked'); flCrowd(T, 'shocked');
    if (y > 8) { opCloud.visible = true; opCloud.position.copy(opP(-4, y + 3, -8)); opCloud.scale.setScalar(0.7); } return flCamHigh(y * 0.9); },
  // 8 PUNCH + LOOP: Tank "Sorry. That one was true." ends on the cold-open frame
  fl_end(t, T, d, L) { flJon(L, t, T, d, 'shocked', { scare: 1 }); opAt(tank, -4.6, 3.0, 0.5); animTank(tank, T, { expr: 'smug', talk: 1, stand: 1, hit: t > d * 0.5 ? 0.6 : 0 });
    flGround(T, L); flCrowd(T, 'shocked'); opCloud.visible = true; opCloud.position.copy(opP(-8, 13, -9)); opCloud.scale.setScalar(0.6); return flCamHigh(7); },
};
