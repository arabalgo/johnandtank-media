// ===== JOHN & TANK: "The rich dog opened a CAFÉ" (11 Dec 2026). Prefix: cf. Sequel to j17 (rival_world.js: Princess, Chad, mansion, our house).
// Portrait framing budget: a wide rig at distance d shows about 1.125*d*tan(fov/2) units of width. Keep everyone inside x -8..+8.
const CFJ = -6.8, CFT = -3.2, CFP = 3.2, CFC = 6.8;   // same lineup slots as j17 (proven framing): John / Tank / Princess / Chad
const cfCafe = new THREE.Group(); scene.add(cfCafe);
{ const cream = M('#fff3e0', { roughness: 0.8 }), gold = M('#ffca28', { metalness: 0.7, roughness: 0.3, emissive: '#ff8f00', emissiveIntensity: 0.2 });
  R(11, 9, 8, cream, 0, 4.5, 0, cfCafe, 0.25); B(11.8, 0.7, 8.8, gold, 0, 9.3, 0, cfCafe);
  B(3.0, 4.6, 0.2, M('#8d6e63'), -2.8, 2.3, 4.05, cfCafe);
  B(3.6, 2.8, 0.2, M('#b3e5fc'), 2.6, 4.8, 4.05, cfCafe);
  for (let i = 0; i < 9; i++) B(1.3, 0.3, 2.8, M(i % 2 ? '#e53935' : '#ffffff'), -5.2 + i * 1.3, 8.2, 5.2, cfCafe);
  R(9.5, 2.2, 1.4, M('#6d4c41'), 0, 1.1, 4.8, cfCafe, 0.15);
  const crown = new THREE.Group(); cfCafe.add(crown); crown.position.set(0, 10.2, 0);
  Cy(0.8, 0.8, 0.55, gold, 0, 0, 0, crown, 12); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; const sp = mesh(new THREE.ConeGeometry(0.2, 0.62, 5), gold); sp.position.set(Math.cos(a) * 0.64, 0.55, Math.sin(a) * 0.64); crown.add(sp); }
  const lbl = textSprite('PRINCESS CAFÉ', { w: 8.4, color: '#ffffff', bg: null, font: 'bold 104px DejaVu Sans, sans-serif', stroke: '#6a1b9a' }); lbl.visible = true; lbl.position.set(0, 10.0, 4.3); lbl.scale.set(8.4, 4.2, 1); cfCafe.add(lbl); }
const cfStand = new THREE.Group(); scene.add(cfStand);
{ R(4.2, 2.0, 1.3, M('#ffd54f'), 0, 1.0, 0, cfStand, 0.12); B(4.4, 0.25, 1.5, M('#fb8c00'), 0, 2.1, 0, cfStand);
  B(0.18, 2.6, 0.18, M('#8d6e63'), -1.8, 3.4, 0, cfStand); B(0.18, 2.6, 0.18, M('#8d6e63'), 1.8, 3.4, 0, cfStand);
  const s = textSprite('LEMONADE $1', { w: 4.2, color: '#ffffff', bg: null, font: 'bold 100px DejaVu Sans, sans-serif', stroke: '#2e7d32' }); s.visible = true; s.position.set(0, 4.9, 0.1); s.scale.set(5.0, 2.5, 1); cfStand.add(s);
  Cy(0.5, 0.6, 1.2, M('#fff176', { roughness: 0.3 }), 1.2, 2.7, 0.1, cfStand, 14); }
const cfCups = []; for (let i = 0; i < 4; i++) { const c = Cy(0.22, 0.17, 0.5, M('#ffffff'), 0, 0, 0, scene, 10); c.visible = false; cfCups.push(c); }
const cfHat = Cy(0.45, 0.45, 0.7, M('#ffffff', { roughness: 0.9 }), 0, 0, 0, scene, 14); cfHat.visible = false;
const cfEars = new THREE.Group(); scene.add(cfEars);
{ for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.32, 0.9, 10), M('#8d6e63')); e.position.set(s * 0.58, 0.28, 0); e.rotation.z = s * 0.35; cfEars.add(e); } }
const cfCrowd = []; const CFCOL = ['#e91e63', '#43a047', '#7e57c2', '#fb8c00', '#26a69a', '#5c6bc0', '#ef5350', '#00897b'];
CFCOL.forEach((c, i) => { const p = makeRbx({ skin: ['#8d5a3c', '#f2c49b', '#e0ac84', '#c68a5b'][i % 4], shirt: c, pants: '#37474f', hair: ['#111', '#6d4c41', '#3e2723', '#ffb74d'][i % 4], hairStyle: i % 2 ? 'curly' : 'spiky', scale: i === 3 ? 0.78 : 1 }); scene.add(p); cfCrowd.push(p); });
const cfTS = (s, stroke, w, color = '#ffffff', px = 120) => textSprite(s, { w, color, bg: null, font: `bold ${px}px DejaVu Sans, sans-serif`, stroke });
const cfHook = cfTS('A DOG CAFÉ?!', '#b71c1c', 6.4, '#ffe14d', 118);
const cfZero = cfTS('ZERO CUSTOMERS', '#1565c0', 5.6, '#ffffff', 100);
const cfNine = cfTS('$9 !!', '#2e7d32', 3.0, '#ffe14d', 150);
const cfWoof = cfTS('WOOF?!', '#6a1b9a', 3.4, '#ffffff', 140);
const cfPart = cfTS('PART 2?', '#b71c1c', 4.4, '#ffe14d', 140);
const CFPROPS = [cfCafe, cfStand, cfHat, cfEars, cfHook, cfZero, cfNine, cfWoof, cfPart, ...cfCups];

resetC = function () {
  NW.visible = true; [chad, princess].forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); }); princess.scale.setScalar(0.55);
  ball.visible = false; tutu.visible = false; rope.visible = false; suitcase.visible = false; heart.visible = false;
  fetchTree.position.set(NX + 30, 0, -2); fetchTree.rotation.set(0, 0, 0); mansion.position.set(NX + 20, 0, -26);
  CFPROPS.forEach(o => { o.visible = false; }); cfCrowd.forEach(c => { c.visible = false; });
  cfCafe.visible = true; cfCafe.position.set(NX + 11, 0, -11); cfCafe.rotation.set(0, -0.32, 0);
  cfStand.visible = true; cfStand.position.set(NX - 11, 0, -1.5); cfStand.rotation.set(0, 0.35, 0);
};
const cfTxt = (s, w, t, t0, x, y, z) => { s.visible = true; const k = w * pop(t, t0, 0.25); s.scale.set(k, k / 2, 1); s.position.copy(N(x, y, z)); };
// the queue recedes AWAY from the camera (portrait-friendly): 8 people behind the café counter line
const cfQueue = (T, n = 8, ex = 'happy') => cfCrowd.forEach((c, i) => {
  if (i >= n) { c.visible = false; return; }
  at(c, NX + 6.2 + (i % 3) * 2.3 + Math.sin(i * 1.7) * 0.5, -4.6 - Math.floor(i / 3) * 2.5, 3.1 + Math.sin(i) * 0.3);
  animRbx(c, T + i * 0.7, { expr: ex, talk: i % 3 === 0 ? 1 : 0 });
});
const cfPrin = (T, x, z, ry, o = {}) => { at(princess, NX + x, z, ry); animTank(princess, T, o); cfHat.visible = true; cfHat.position.set(NX + x, princess.position.y + 2.95, z + 0.1); };
const cfJohn = (T, x, z, ry, o = {}, dog = false) => { at(jon, NX + x, z, ry); animJon(jon, T, o); if (dog) { cfEars.visible = true; cfEars.position.set(NX + x, 5.3, z); cfEars.rotation.y = ry; } };
const cfWide = (cx = 0) => rig(N(cx, 5.8, 27), N(cx, 3.4, 0), 46);          // = j17 yardWide
const cfTankFace = (fov = 32) => rig(N(CFT + 1.9, 7.1, 2 + 11.5), N(CFT, 6.4, 2), fov);   // Tank stands up in this story: his face is high
const cfJonFace = (fov = 34) => rig(N(CFJ + 2.0, 5.2, 0.2 + 9.5), N(CFJ, 4.6, 0.2), fov);
const cfPrinFace = (fov = 32) => rig(N(CFP - 1.8, 2.8, 2.4 + 11), N(CFP, 1.9, 2.4), fov);
const cfChadFace = (fov = 34) => rig(N(CFC - 2.4, 5.2, 0.4 + 7.5), N(CFC, 4.6, 0.4), fov);
// the cast stands in the j17 slots
const cfLine = (T, o = {}) => { at(tank, NX + CFT, 2, 0.45); animTank(tank, T, o.tank || { expr: 'smug' });
  cfPrin(T, CFP, 2.4, -0.45, o.prin || { expr: 'smug' });
  cfJohn(T, CFJ, 0.2, 0.4, o.jon || { expr: 'happy' }, !!o.dog);
  at(chad, NX + CFC, 0.4, -0.4); animRbx(chad, T, o.chad || { expr: 'smug' }); };


const SHOTSCF = {
  // 1 HOOK (1-3)
  cf_hook(t, T, d, L) { cfQueue(T, 8); cfLine(T, { tank: { expr: 'angry', talk: L.i !== 2 ? 1 : 0, stand: 1 }, prin: { expr: 'smug', talk: L.i === 1 ? 1 : 0 },
      jon: { expr: L.i === 2 ? 'shocked' : 'sad', talk: L.i === 2 ? 1 : 0, hit: L.i === 2 ? 1 : 0 }, chad: { expr: 'smug' } });
    if (L.i === 1) { cfHook.visible = true; const k = 6.4 * (0.95 + 0.05 * Math.sin(T * 9)); cfHook.scale.set(k, k / 2, 1); cfHook.position.copy(N(4.2, 6.2, -5));
      const c = rig(N(-5.0, 6.8, 12.5), N(7.6, 3.6, -7), 48); return { wide: c, close: c, shake: c }; }
    return { wide: cfWide(1), close: L.i === 2 ? cfJonFace(32) : cfTankFace(30) }; },
  // 2 OUR STAND (4, 5, 9)
  cf_stand(t, T, d, L) { cfQueue(T, 8); cfLine(T, { tank: { expr: 'meh', talk: L.i === 4 ? 1 : 0, stand: 1 },
      jon: { expr: L.i === 9 ? 'angry' : 'happy', talk: L.i !== 4 ? 1 : 0, wave: L.i === 5 ? 1 : 0, point: L.i === 9 ? 1 : 0 } });
    if (L.i === 4) cfTxt(cfZero, 4.6, t, d * 0.45, -5.5, 8.0, 1);
    return { wide: cfWide(-2), close: L.i === 4 ? cfTankFace(30) : cfJonFace(32) }; },
  // 3 NINE DOLLARS (6, 7)
  cf_coffee(t, T, d, L) { cfQueue(T, 8); cfLine(T, { tank: { expr: 'angry', talk: L.i === 6 ? 1 : 0, stand: 1 }, prin: { expr: 'smug', talk: 1 },
      chad: { expr: 'smug', talk: L.i === 7 ? 1 : 0, point: L.i === 7 ? 1 : 0 } });
    cfCups.forEach((c, i) => { c.visible = i < 2; c.position.set(NX + CFP - 0.6 + i * 0.7, 1.9, 3.4); });
    if (L.i === 6) cfTxt(cfNine, 2.8, t, d * 0.5, 4.2, 7.4, 2);
    return { wide: cfWide(2), close: L.i === 7 ? cfChadFace(32) : cfPrinFace(28) }; },
  // 4 THE LINE (8): high angle on the crowd
  cf_bigline(t, T, d, L) { cfQueue(T, 8); cfLine(T, { tank: { expr: 'shocked', talk: 1, stand: 1 }, prin: { expr: 'happy' }, jon: { expr: 'sad' } });
    return { wide: rig(N(0, 9.5, 14), N(9, 3.0, -8), 50), close: rig(N(2, 7.0, 11), N(9, 3.2, -7), 44) }; },
  // 5 THE PET (10, 11)
  cf_pet(t, T, d, L) { const k = ease(clamp01(t / d)); cfQueue(T, 6);
    cfLine(T, { tank: { expr: 'meh', talk: L.i === 10 ? 1 : 0, stand: 1 }, prin: { expr: 'happy' }, jon: { expr: 'angry', wave: 1 } });
    at(cfCrowd[3], NX + CFP + 1.9 - k * 0.4, 3.4, 3.1); animRbx(cfCrowd[3], T, { expr: 'happy', talk: L.i === 11 ? 1 : 0, point: L.i === 11 ? 1 : 0 });
    return { wide: cfWide(2), close: rig(N(CFP + 3.2, 3.6, 12), N(CFP + 0.8, 2.6, 2.8), 34) }; },
  // 6 THE COSTUME (12-16)
  cf_costume(t, T, d, L) { cfQueue(T, L.i >= 15 ? 4 : 6, L.i >= 14 ? 'shocked' : 'happy'); const bark = L.i === 13 || L.i === 14;
    cfLine(T, { dog: true, tank: { expr: L.i === 15 ? 'laugh' : 'meh', laugh: L.i === 15 ? 1 : 0, talk: (L.i === 12 || L.i === 14 || L.i === 15) ? 1 : 0, stand: 1 },
      jon: { expr: bark ? 'angry' : 'happy', talk: (L.i === 13 || L.i === 16) ? 1 : 0, cheer: L.i === 13 ? 1 : 0, hit: bark ? 1 : 0 }, prin: { expr: 'smug' } });
    if (L.i === 13) cfTxt(cfWoof, 3.0, t, 0.15, -5.2, 8.0, 1);
    return { wide: cfWide(-2), close: (L.i === 13 || L.i === 16) ? cfJonFace(32) : cfTankFace(30) }; },
  // 7 TANK WALKS OVER (17, 18)
  cf_walk(t, T, d, L) { const k = ease(clamp01(t / d)); cfQueue(T, 4);
    cfLine(T, { dog: true, jon: { expr: 'shocked' }, prin: { expr: 'meh' } });
    const tx = CFT + k * 5.2; at(tank, NX + tx, 2 + k * 1.2, Math.PI / 2 - 0.35); animTank(tank, T, { expr: 'sus', walk: 1, stand: 1, talk: 1 });
    return { wide: cfWide(1), close: rig(N(tx + 5.6, 7.0, 10.5), N(tx, 6.3, 2.8), 36) }; },
  // 8 THE TRUTH (19-22)
  cf_sad(t, T, d, L) { cfQueue(T, L.i === 19 ? 4 : 0);
    cfPrin(T, CFP, 2.4, -0.55, { expr: 'sad' }); princess.position.y = -0.2 + Math.sin(T * 1.6) * 0.05;
    at(chad, NX + CFC, 0.6, -0.5); animRbx(chad, T, { expr: 'angry', talk: L.i === 20 ? 1 : 0, point: L.i === 20 ? 1 : 0 });
    at(tank, NX + CFP - 4.6, 3.4, -0.5); animTank(tank, T, { expr: 'sad', talk: L.i !== 20 ? 1 : 0, stand: 1 }); jon.visible = false;
    cfCups.forEach((c, i) => { c.visible = true; c.position.set(NX + CFP - 1.2 + i * 0.6, 1.9, 3.6); });
    return { wide: cfWide(2), close: L.i === 20 ? cfChadFace(32) : rig(N(CFP - 3.4, 3.2, 9.5), N(CFP - 0.3, 2.0, 2.4), 34) }; },
  // 9 THE LIFT (23, 24)
  cf_lift(t, T, d, L) { const k = ease(clamp01((t - d * 0.15) / (d * 0.6))); jon.visible = false; chad.visible = false;
    at(tank, NX + 9.5, 1.5, -0.15); animTank(tank, T, { expr: 'angry', stand: 1, talk: L.i === 23 ? 1 : 0 });
    { const u = tank.userData; u.armL.rotation.set(-2.5, 0, 0.35); u.armR.rotation.set(-2.5, 0, -0.35); }
    cfCafe.position.set(NX + 11, k * 7.0, -11 + k * 8); cfCafe.rotation.set(0, -0.32, Math.sin(T * 3) * 0.02 * k);
    cfJohn(T, CFJ, 1.0, 0.4, { expr: 'shocked', talk: L.i === 24 ? 1 : 0, hit: L.i === 24 ? 1 : 0 }, true);
    cfPrin(T, 5.5, 4.2, 0.2, { expr: 'shocked' }); if (k > 0.1) burst(NX + 10.5, 0.6, 0, t - d * 0.15, 5, 45, 1.0);
    const r = rig(N(4, 9.5, 30), N(6, 6.5, -4), 54); return { wide: r, close: rig(N(7, 8.5, 22), N(9, 6.0, -4), 46), shake: r }; },
  // 10 THE CARRY (25)
  cf_carry(t, T, d, L) { const k = ease(clamp01(t / d)); const x = 9.5 - k * 19; chad.visible = false;
    at(tank, NX + x, 1.5, Math.PI / 2 - 0.2); animTank(tank, T, { expr: 'smug', stand: 1, walk: 1, talk: 1 });
    { const u = tank.userData; u.armL.rotation.set(-2.5, 0, 0.35); u.armR.rotation.set(-2.5, 0, -0.35); }
    cfCafe.position.set(NX + x + 1.5, 7.0 + Math.sin(T * 4) * 0.12, -3); cfCafe.rotation.set(0, -0.3, 0);
    cfPrin(T, x + 5.5, 3.2, -0.5, { expr: 'happy', run: 1 }); cfJohn(T, CFJ - 2.5, 2.4, 0.5, { expr: 'shocked' }, true);
    burst(NX + x, 0.5, 1.5, T, 3, 26, 0.7);
    return { wide: rig(N(0, 10.5, 33), N(0, 7.0, -3), 54), close: rig(N(x + 3, 9.0, 23), N(x + 1, 6.6, -3), 46) }; },
  // 11 ONE CAFÉ, OURS (26-28)
  cf_new(t, T, d, L) { cfCafe.position.set(NX - 11, 0, -11); cfCafe.rotation.set(0, 0.32, 0); cfStand.position.set(NX + 1.5, 0, -2); cfStand.rotation.set(0, -0.2, 0);
    cfQueue(T, 7); cfCrowd.forEach((c, i) => { if (i < 7) c.position.x -= 17; });
    cfPrin(T, -8.5, 1.6, 0.2, { expr: 'happy' }); at(tank, NX - 4.2, 2.6, 0.3); animTank(tank, T, { expr: 'smug', stand: 1, talk: L.i !== 27 ? 1 : 0 });
    at(chad, NX + 6.5, 1.6, -0.5); animRbx(chad, T, { expr: 'angry', talk: L.i === 27 ? 1 : 0, point: L.i === 27 ? 1 : 0 }); jon.visible = false;
    return { wide: cfWide(-3), close: L.i === 27 ? rig(N(CFC - 2.4, 5.2, 8), N(6.5, 4.6, 1.6), 32) : rig(N(-2.4, 4.4, 10), N(-4.2, 3.6, 2.6), 34) }; },
  // 12 END (29-31) + PART 2?
  cf_end(t, T, d, L) { cfCafe.position.set(NX - 11, 0, -11); cfCafe.rotation.set(0, 0.32, 0); cfStand.position.set(NX + 1.5, 0, -2); cfStand.rotation.set(0, -0.2, 0);
    cfQueue(T, 5); cfCrowd.forEach((c, i) => { if (i < 5) c.position.x -= 17; }); chad.visible = false;
    cfPrin(T, -8.5, 1.6, 0.25, { expr: 'happy' }); at(tank, NX - 4.6, 2.8, 0.25); animTank(tank, T, { expr: 'smug', stand: 1, talk: L.i !== 30 ? 1 : 0 });
    cfJohn(T, 1.5, 1.2, 0.3, { expr: L.i === 31 ? 'sad' : 'happy', talk: L.i === 30 ? 1 : 0 });
    cfCups.forEach((c, i) => { c.visible = true; c.position.set(NX + 0.8 + i * 0.6, 2.2, -1.2); });
    if (L.i === 31 && t > d * 0.45) cfTxt(cfPart, 4.2, t, d * 0.45, -2.0, 8.4, 1);
    return { wide: cfWide(-2), close: L.i === 30 ? rig(N(3.5, 5.2, 10), N(1.5, 4.6, 1.2), 34) : rig(N(-2.8, 4.4, 10.5), N(-4.6, 3.6, 2.8), 34) }; },
};
