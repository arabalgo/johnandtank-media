// ===== JOHN & TANK: "OPPOSITE TOWN" (8 Dec 2026) — a town where everything works backwards. Prefix: op. Needs town_base.js + jt_world.js
const OX = 3500, OZ = 0;
const opP = (x, y, z) => V(OX + x, y, OZ + z);
const opAt = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(OX + x, y, OZ + z); o.rotation.set(0, ry, 0); return o; };
const opCam = (p, l, fov = 44) => { const f = 1.4; return rig(opP(l[0] + (p[0] - l[0]) * f, p[1] + (p[1] - l[1]) * 0.15, l[2] + (p[2] - l[2]) * f), opP(l[0], l[1], l[2]), fov); };

// ---------------------------------------------------------------- the plaza
const opG = new THREE.Group(); scene.add(opG);
const opGrass = B(260, 0.2, 260, M('#6cbf4b', { roughness: 1 }), OX, -0.1, OZ - 40, opG);
B(120, 0.22, 16, M('#5c6370', { roughness: 0.9 }), OX, 0, OZ + 2, opG);                       // road
for (let i = 0; i < 12; i++) B(4, 0.05, 0.6, M('#f9d835'), OX - 50 + i * 9, 0.13, OZ + 2, opG);    // road dashes
B(120, 0.3, 7, M('#d7d2c4', { roughness: 0.9 }), OX, 0.05, OZ - 6.5, opG);                    // sidewalk
const opHouseCols = ['#ef5350', '#fdd835', '#42a5f5', '#ab47bc', '#ff9800', '#26a69a'];
opHouseCols.forEach((c, i) => { const g = new THREE.Group(); opG.add(g); const h = 11 + (i % 3) * 3;
  B(12, h, 9, M(c), 0, h / 2, 0, g); B(12.8, 1, 9.8, M('#455a64'), 0, h + 0.5, 0, g); B(2.4, 4, 0.2, M('#4e342e'), 0, 2, 4.6, g);
  B(2.6, 2.6, 0.2, M('#b3e5fc'), -3.6, h * 0.6, 4.6, g); B(2.6, 2.6, 0.2, M('#b3e5fc'), 3.6, h * 0.6, 4.6, g);
  g.position.set(OX - 38 + i * 15.5, 0, OZ - 22); });
for (let i = 0; i < 8; i++) { const t = new THREE.Group(); opG.add(t); Cy(0.4, 0.5, 3, M('#6d4c41'), 0, 1.5, 0, t, 8); Sp(2.2, M('#388e3c'), 0, 4.2, 0, t, 10); t.position.set(OX - 56 + i * 16, 0, OZ - 11); }

// ---------------------------------------------------------------- upside-down props
// hot ice cream cart
const opCart = new THREE.Group(); scene.add(opCart);
{ R(5.0, 2.6, 3.0, M('#fafafa'), 0, 1.5, 0, opCart, 0.15); R(5.2, 0.4, 3.2, M('#e53935'), 0, 2.9, 0, opCart, 0.1);
  for (let i = 0; i < 6; i++) B(0.85, 0.3, 3.8, M(i % 2 ? '#ffffff' : '#e53935'), -2.1 + i * 0.85, 5.6, 0, opCart);
  B(0.18, 2.8, 0.18, M('#8d6e63'), -2.3, 4.2, 1.6, opCart); B(0.18, 2.8, 0.18, M('#8d6e63'), 2.3, 4.2, 1.6, opCart);
  const lbl = textSprite('HOT ICE CREAM', { w: 4.6, color: '#ffffff', bg: null, font: 'bold 96px DejaVu Sans, sans-serif', stroke: '#b71c1c' }); lbl.visible = true; lbl.position.set(0, 4.5, 1.9); opCart.add(lbl);
  for (const w of [-1.8, 1.8]) { Cy(0.7, 0.7, 0.4, M('#212121'), w, 0.7, 1.7, opCart, 14).rotation.x = Math.PI / 2; } }
const opCone = new THREE.Group(); scene.add(opCone);
{ const cn = mesh(new THREE.ConeGeometry(0.5, 1.3, 12), M('#d9a05b')); cn.rotation.x = Math.PI; cn.position.y = 0.65; opCone.add(cn);
  Sp(0.62, M('#ff7043', { emissive: '#ff3d00', emissiveIntensity: 0.5 }), 0, 1.5, 0, opCone, 14); Sp(0.45, M('#ffab40', { emissive: '#ff6d00', emissiveIntensity: 0.5 }), 0, 2.1, 0, opCone, 14); }
const opSteam = []; for (let i = 0; i < 6; i++) { const s = Sp(0.28, M('#ffffff', { transparent: true, opacity: 0.6 }), 0, 0, 0, scene, 8); s.visible = false; opSteam.push(s); }
// rain that falls UP
const opRain = []; for (let i = 0; i < 70; i++) { const d = B(0.12, 0.9, 0.12, M('#4fc3f7', { emissive: '#0288d1', emissiveIntensity: 0.4 }), 0, 0, 0, scene); d.visible = false; opRain.push(d); }
const opCloud = new THREE.Group(); scene.add(opCloud); [[-6, 0], [0, 0.6], [6, 0], [-2, -0.8], [3, -0.6]].forEach(([x, y]) => Sp(3.2, M('#8e9aa8'), x, y, 0, opCloud, 12));
const opUmb = new THREE.Group(); scene.add(opUmb);
{ const dome = mesh(new THREE.SphereGeometry(2.0, 18, 8, 0, 6.283, 0, 1.45), M('#e53935', { side: THREE.DoubleSide })); dome.position.y = 0.2; opUmb.add(dome); Cy(0.08, 0.08, 3.2, M('#6d4c41'), 0, 1.9, 0, opUmb, 6); }
// STOP / GO sign
const opSign = new THREE.Group(); scene.add(opSign);
{ Cy(0.14, 0.14, 4.6, M('#9e9e9e'), 0, 2.3, 0, opSign, 8); Cy(1.35, 1.35, 0.2, M('#d32f2f'), 0, 5.2, 0, opSign, 8).rotation.x = Math.PI / 2;
  const st = textSprite('STOP', { w: 2.6, color: '#ffffff', bg: null, font: 'bold 140px DejaVu Sans, sans-serif', stroke: '#7f0000' }); st.visible = true; st.position.set(0, 5.2, 0.3); opSign.add(st); }
const opGoTxt = textSprite('GO GO GO!', { w: 4, color: '#2e7d32', bg: '#ffffff' });
// trophy + sash
const opTrophy = new THREE.Group(); scene.add(opTrophy);
{ const gm = M('#ffca28', { metalness: 0.8, roughness: 0.25, emissive: '#ff8f00', emissiveIntensity: 0.25 }); Cy(0.35, 0.6, 0.5, gm, 0, 0.25, 0, opTrophy, 12); Cy(0.12, 0.12, 0.8, gm, 0, 0.9, 0, opTrophy, 8); Cy(0.8, 0.35, 1.0, gm, 0, 1.8, 0, opTrophy, 14); }
const opCrown = new THREE.Group(); scene.add(opCrown);
{ const gm = M('#ffca28', { metalness: 0.8, roughness: 0.25, emissive: '#ff8f00', emissiveIntensity: 0.3 }); Cy(0.7, 0.7, 0.5, gm, 0, 0, 0, opCrown, 12); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; const sp = mesh(new THREE.ConeGeometry(0.18, 0.55, 5), gm); sp.position.set(Math.cos(a) * 0.55, 0.5, Math.sin(a) * 0.55); opCrown.add(sp); } }
const opBanner = textSprite('NEW MAYOR!', { w: 5.4, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#6a1b9a' });
const opStart = textSprite('OPPOSITE TOWN', { w: 6.4, color: '#ffffff', bg: null, font: 'bold 120px DejaVu Sans, sans-serif', stroke: '#e65100' });
const opCoins = []; for (let i = 0; i < 5; i++) { const c = Cy(0.5, 0.5, 0.12, M('#ffca28', { metalness: 0.8, roughness: 0.25, emissive: '#ff8f00', emissiveIntensity: 0.3 }), 0, 0, 0, scene, 14); c.rotation.x = Math.PI / 2; c.visible = false; opCoins.push(c); }
const opOw = textSprite('HOT!', { w: 3.4, color: '#ffe14d', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#b71c1c' });

// ---------------------------------------------------------------- cast
const opMayor = makeRbx({ skin: '#e0ac84', shirt: '#2a2a35', shirtStyle: 'tee', sleeves: 'long', pants: '#1c1c24', shoes: '#111', hair: '#222', hairStyle: 'spiky', hatColor: '#15151c', face: { mustache: true } }); scene.add(opMayor);
const opVendor = makeRbx({ skin: '#c68a5b', shirt: '#fafafa', shirtStyle: 'apron', pants: '#37474f', shoes: '#3e2723', hair: '#4e342e', hairStyle: 'curly', face: { mustache: true } }); scene.add(opVendor);
const opKid = makeRbx({ skin: '#f2c49b', shirt: '#fdd835', shirtStyle: 'tee', pants: '#1565c0', hair: '#ffb74d', hairStyle: 'spiky', scale: 0.75 }); scene.add(opKid);
const opCrowd = [
  makeRbx({ skin: '#8d5a3c', shirt: '#e91e63', pants: '#263238', hair: '#111', hairStyle: 'curly' }),
  makeRbx({ skin: '#f2c49b', shirt: '#43a047', pants: '#37474f', hair: '#6d4c41', hairStyle: 'spiky' }),
  makeRbx({ skin: '#e0ac84', shirt: '#7e57c2', pants: '#212121', hair: '#212121', hairStyle: 'spiky' }),
  makeRbx({ skin: '#c68a5b', shirt: '#fb8c00', pants: '#1a237e', hair: '#3e2723', hairStyle: 'curly' })]; opCrowd.forEach(c => scene.add(c));
const OPCAST = [opMayor, opVendor, opKid, ...opCrowd];
const OPPROPS = [opCart, opCone, ...opSteam, ...opRain, opCloud, opUmb, opSign, opGoTxt, opTrophy, opCrown, opBanner, opStart, opOw, ...opCoins];

function resetN() {
  JT.visible = false; sign.visible = false; JTCAST.forEach(c => { c.visible = false; }); OPCAST.forEach(c => { c.visible = false; }); OPPROPS.forEach(o => { o.visible = false; o.rotation.set(0, 0, 0); if (o.scale) o.scale.set(o.userData.s0 || 1, o.userData.s0 || 1, o.userData.s0 || 1); });
  opCart.visible = false;
  env({ x: OX, z: OZ, sunC: '#fff0cf', sunI: 3.2, hemiI: 1.2, exp: 1.05, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe9c4', fog: '#dbe7f3', fogN: 60, fogF: 280, sunOff: [-26, 28, 24] });
}
const opCart0 = () => { opCart.visible = true; opCart.position.set(OX + 6.5, 0, OZ - 5.5); opCart.rotation.y = 0; };
const opCrowdAt = (T, cheer = 0, ex = 'happy') => opCrowd.forEach((c, i) => { opAt(c, [-5.5, -3.2, 6.8, 9.0][i], 4.2 + (i % 2) * 1.6, [0.35, 0.2, -0.2, -0.4][i]); animRbx(c, T + i, { expr: ex, cheer, talk: cheer ? 1 : 0 }); });
const opRainUp = (T, on = 1) => opRain.forEach((d, i) => { d.visible = !!on; d.scale.set(1.7, 1.7, 1.7); const y = ((T * 7 + hash(i) * 24) % 24); d.position.set(OX - 8 + hash(i + 5) * 16, y, OZ - 1 + hash(i + 9) * 8); });
const opSteamAt = (T, x, y, z) => opSteam.forEach((s, i) => { s.visible = true; const k = ((T * 1.4 + i / 6) % 1); s.position.set(x + Math.sin(i * 2 + T * 3) * 0.35, y + k * 2.6, z); s.scale.setScalar(0.6 + k * 1.0); s.material.opacity = 0.7 * (1 - k); });
const opWideRig = (c = 0) => opCam([c + 2, 6.8, 26], [c + 1, 3.6, 0], 48);
const opJonFace = (x = -1.5, fov = 36) => opCam([x + 0.8, 5.4, 10.5], [x, 4.7, 0], fov);

const SHOTSOP = {
  // 1 HOOK: "Welcome to Opposite Town! Everything works backwards!"
  op_hook(t, T, d) { const k = clamp01(t / (d * 0.5));
    opAt(jon, -4.5 + k * 1.2, 1.5, 0.3); animJon(jon, T, { expr: 'happy', walk: k < 1 ? 1 : 0 }); opAt(tank, 3.4, 2.4, -0.4); animTank(tank, T, { expr: 'smug', talk: 1 });
    opStart.visible = true; opStart.position.copy(opP(-1.5, 9.5, 2)); { const s = 6.4 * pop(t, 0.1); opStart.scale.set(s, s / 2, 1); }
    opCart0(); opCrowdAt(T); burst(OX - 1.5, 6, OZ + 2, t - 0.1, 5, 50, 0.9);
    return { wide: opWideRig(-1), close: opCam([-0.5, 6.2, 17], [-0.5, 4.8, 2], 40) }; },
  // 2 VENDOR: "One hot ice cream, fresh from the oven!"
  op_vendor(t, T, d) { opCart0(); opAt(opVendor, 6.5, -2.6, 0); animRbx(opVendor, T, { expr: 'happy', talk: 1, wave: t > d * 0.4 ? 1 : 0 });
    opAt(jon, 2.0, 1.2, 0.5); animJon(jon, T, { expr: 'happy', talk: 0, point: 1 }); opAt(tank, -2.6, 2.4, 0.4); animTank(tank, T, { expr: 'shocked' });
    opCone.visible = true; opCone.position.copy(opP(6.0, 3.0, -1.2)); opCone.scale.setScalar(1.2); opSteamAt(T, OX + 6.0, 5.4, OZ - 1.2);
    return { wide: opCam([4, 6.4, 20], [4, 3.4, 0], 46), close: opCam([5.6, 5.6, 9], [5.6, 4.2, -2], 38) }; },
  // 2b PAY: the vendor pays YOU
  op_pay(t, T, d) { opCart0(); opAt(opVendor, 6.5, -2.6, 0); animRbx(opVendor, T, { expr: 'happy', talk: 1, point: 1 });
    opAt(jon, 2.0, 1.2, 0.5); animJon(jon, T, { expr: t > d * 0.45 ? 'happy' : 'shocked', talk: t > d * 0.45 ? 1 : 0, cheer: 0 }); opAt(tank, -2.6, 2.4, 0.4); animTank(tank, T, { expr: 'meh' });
    opCoins.forEach((c, i) => { const k = clamp01((t - 0.1 * i) / (d * 0.5)); c.visible = k > 0; c.position.copy(opP(lerp(5.4, 2.9, k), 3.6 + Math.sin(k * 3.14) * 1.8, lerp(-1.6, 1.8, k))); c.rotation.z = T * 8; });
    return { wide: opCam([4, 6.4, 20], [4, 3.4, 0], 46), close: opCam([4, 6.0, 15], [4, 4.0, 0], 40) }; },
  // 3 OUCH: John bites the hot cone
  op_hot(t, T, d) { const bite = t > d * 0.35; const k = clamp01((t - d * 0.35) / 0.25);
    opAt(jon, -1.0, 1.0, 0); animJon(jon, T, { expr: bite ? 'scared' : 'happy', scare: bite ? 1 : 0, talk: bite ? 1 : 0 }); opAt(tank, 4.2, 2.6, -0.5); animTank(tank, T, { expr: bite ? 'laugh' : 'smug', laugh: bite ? 1 : 0 });
    opCone.visible = true; opCone.scale.setScalar(1.2); opCone.position.copy(opP(-1.0 + 1.1, 3.3 + k * 0.8, 1.7)); opSteamAt(T, OX + 0.1, 5.8, OZ + 1.7);
    if (bite) { opOw.visible = true; const s = 3.4 * pop(t, d * 0.35, 0.25); opOw.scale.set(s, s / 2, 1); opOw.position.copy(opP(-1.0, 7.6, 1)); }
    return { wide: opCam([1.2, 6.2, 18], [0.8, 3.8, 1], 44), close: opCam([-0.2, 5.5, 8.6], [-0.9, 4.7, 1.2], 36), shake: opCam([1.2, 6.2, 18], [0.8, 3.8, 1], 44) }; },
  // 4 RAIN falls UP
  op_rain(t, T, d) { opRainUp(T); opCloud.visible = false;
    opUmb.visible = true; opUmb.position.copy(opP(-3.2, 0.4, 3.4)); opUmb.rotation.x = Math.PI;
    opAt(jon, 0.5, 3.0, 0.2); animJon(jon, T, { expr: 'shocked', look: Math.sin(T * 2) * 0.3 }); opAt(tank, 5.0, 2.4, -0.4); animTank(tank, T, { expr: 'smug', talk: 1, point: 0 });
    opAt(opKid, -6, 4.6, 0.3); animRbx(opKid, T, { expr: 'happy', cheer: 1 });
    return { wide: opCam([1, 7.0, 24], [0.5, 6.4, 0], 52), close: opCam([1.2, 6.0, 13], [0.8, 5.2, 3], 40) }; },
  // 5 SIGN: STOP means GO (kid zooms past)
  op_stop(t, T, d) { opSign.visible = true; opSign.position.copy(opP(2.5, 0, 0.6)); opSign.rotation.y = -0.3;
    const x = lerp(-14, 12, clamp01(t / d)); opAt(opKid, x, 2.6, Math.PI / 2); animRbx(opKid, T, { expr: 'happy', run: 1 });
    opAt(jon, -3.2, 3.8, 0.4); animJon(jon, T, { expr: 'sus', talk: 0 }); opAt(tank, -6.4, 4.6, 0.5); animTank(tank, T, { expr: 'meh', talk: 1 });
    if (t > d * 0.45) { opGoTxt.visible = true; const s = 4 * pop(t, d * 0.45, 0.25); opGoTxt.scale.set(s, s / 2, 1); opGoTxt.position.copy(opP(2.5, 8.6, 1)); }
    return { wide: opCam([0, 6.4, 22], [0.4, 3.8, 1], 46), close: opCam([-3, 5.4, 11], [-2.4, 4.6, 3.8], 38) }; },
  // 6 SETUP: "And insults?" — John gets annoyed
  op_insult(t, T, d) { opAt(jon, -1.2, 1.4, 0.2); animJon(jon, T, { expr: 'angry', talk: 0, scare: 0 }); opAt(tank, 4.0, 2.2, -0.5); animTank(tank, T, { expr: 'smug', talk: 1 });
    opCrowdAt(T, 0, 'meh'); return { wide: opCam([1.2, 6.4, 18], [1, 3.8, 1], 44), close: opCam([3.0, 5.6, 14], [2.6, 4.0, 2.2], 38) }; },
  // 7 JOHN: "I HATE this town!"
  op_hate(t, T, d) { opAt(jon, -1.2, 1.4, 0.15); animJon(jon, T, { expr: 'angry', talk: 1, flex: t > d * 0.5 ? 1 : 0 }); opAt(tank, 4.0, 2.2, -0.5); animTank(tank, T, { expr: 'shocked' });
    opCrowdAt(T, 0, 'shocked'); return { wide: opCam([1.2, 6.4, 18], [0.6, 3.8, 1], 44), close: opJonFace(-1.2, 34), shake: opCam([1.2, 6.4, 18], [0.6, 3.8, 1], 44) }; },
  // 8 CHEER: everyone cheers, confetti, the mayor arrives
  op_cheer(t, T, d) { opAt(jon, -1.2, 1.4, 0.2); animJon(jon, T, { expr: 'shocked', scare: 0 }); opAt(tank, 4.8, 2.4, -0.5); animTank(tank, T, { expr: 'meh' });
    opCrowdAt(T, 1, 'happy'); opAt(opMayor, 2.6, 4.4, 0.2); animRbx(opMayor, T, { expr: 'happy', talk: 1, wave: 1 });
    burst(OX - 1, 7, OZ + 1, t, 8, 70, 1.4); return { wide: opCam([1.5, 6.8, 20], [0.6, 3.8, 2], 48), close: opCam([0.4, 5.6, 14], [0.4, 4.4, 3], 40) }; },
  // 9 MAYOR: "Thank you! You are our new mayor!" — crown + banner
  op_mayor(t, T, d) { opAt(jon, -1.0, 1.6, 0.1); animJon(jon, T, { expr: 'shocked' }); opAt(tank, 4.8, 2.6, -0.5); animTank(tank, T, { expr: 'meh' });
    opAt(opMayor, 2.6, 3.6, 0.35); animRbx(opMayor, T, { expr: 'happy', talk: 1, point: 1 }); opCrowdAt(T, 1, 'happy');
    const k = ease(clamp01((t - d * 0.25) / 0.4)); opCrown.visible = true; opCrown.position.copy(opP(-1.0, 8.6 + (1 - k) * 4, 1.6)); opCrown.scale.setScalar(1.4);
    opBanner.visible = true; { const s = 5.4 * pop(t, d * 0.35, 0.3); opBanner.scale.set(s, s / 2, 1); opBanner.position.copy(opP(-1.0, 10.6, 1.4)); }
    burst(OX, 8, OZ + 1, t - 0.2, 8, 70, 1.4); return { wide: opCam([1.2, 7.0, 21], [0.6, 4.4, 2], 48), close: opCam([-0.8, 6.4, 11], [-0.9, 5.6, 1.6], 38) }; },
  // 10 PUNCHLINE: Tank "Seriously?!"
  op_end(t, T, d) { opAt(jon, -0.8, 1.8, 0.1); animJon(jon, T, { expr: 'smug', flex: 1 }); opAt(tank, 4.0, 2.6, -0.6); animTank(tank, T, { expr: 'angry', talk: 1, point: 1 });
    opCrown.visible = true; opCrown.position.copy(opP(-0.8, 8.2, 1.8)); opCrown.scale.setScalar(1.4); opCrowdAt(T, 1, 'happy'); burst(OX, 7, OZ + 1, t, 6, 40, 1.2);
    const r = opCam([2.4, 6.2, 17], [1.6, 4.0, 2], 44); return { wide: r, close: opCam([1.6, 5.8, 15], [1.2, 4.4, 2.2], 40) }; },
};
