// ===== JOHN & TANK: "Everything my human says comes TRUE!" — Bobo's main street; dusk + night for the heart beat.
const MZ = 4; const QW = (x, y, z) => V(x, y, MZ + z);
// the microphone (old gold, readable on a phone)
const micG = new THREE.Group(); scene.add(micG);
{ Sp(0.55, M('#cfd8dc', { metalness: 0.6, roughness: 0.3 }), 0, 0.9, 0, micG, 16); Cy(0.6, 0.6, 0.18, M('#ffca28', { metalness: 0.7, roughness: 0.3 }), 0, 0.42, 0, micG, 16);
  Cy(0.2, 0.26, 1.6, M('#ffb300', { metalness: 0.7, roughness: 0.35 }), 0, -0.45, 0, micG, 12); }
const micTag = textSprite('THE LAST ONE STAYS FOREVER!', { w: 2.8, color: '#c62828' });
const wzzz = textSprite('Zzz', { w: 1.6, color: '#1565c0', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#ffffff' });
const clock11 = textSprite('11:59', { w: 2.2, color: '#c62828', font: 'bold 150px DejaVu Sans, sans-serif' });
// raining cats and dogs
function kitty(col) { const g = new THREE.Group(); const m = M(col, { roughness: 0.6 });
  R(1.4, 1.0, 2.2, m, 0, 1.2, 0, g, 0.22); const h = new THREE.Group(); h.position.set(0, 2.1, 1.1); g.add(h); R(1.3, 1.1, 1.1, m, 0, 0, 0, h, 0.25);
  for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.28, 0.6, 4), m); e.position.set(s * 0.4, 0.75, 0); h.add(e); Sp(0.16, M('#c6ff00', { emissive: '#76ff03', emissiveIntensity: 0.4 }), s * 0.32, 0.12, 0.55, h, 10); }
  for (const [x, z] of [[-0.45, 0.75], [0.45, 0.75], [-0.45, -0.75], [0.45, -0.75]]) R(0.38, 0.9, 0.38, m, x, 0.45, z, g, 0.1);
  scene.add(g); return g; }
const wcats = ['#ff9f43', '#9e9e9e', '#212121', '#fff3e0', '#ff9f43'].map(kitty);
const wdogs = [['#f3ece0', '#ffffff', '#ff4fa3'], ['#6d4c41', '#d7ccc8', '#1565c0'], ['#fbc02d', '#fff8e1', '#43a047'], ['#424242', '#bdbdbd', '#e53935']].map(([f, w, c]) => { const d = makeTank({ fur: f, white: w, collar: c, spike: '#ffd54f', scale: 0.32 }); scene.add(d); return d; });
const poodle = wdogs[0];
// ice, trophy, homework, bowl, wpoof, moon
const iceBlk = new THREE.Group(); scene.add(iceBlk); { R(2.9, 7.2, 2.6, M('#b3e5fc', { transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false }), 0, 3.6, 0, iceBlk, 0.2);
  for (let i = 0; i < 5; i++) { const c = mesh(new THREE.ConeGeometry(0.16, 0.7, 6), M('#e1f5fe', { transparent: true, opacity: 0.8 })); c.rotation.x = Math.PI; c.position.set(-1.1 + i * 0.55, 6.95, 1.3); iceBlk.add(c); } }
const trophy = new THREE.Group(); scene.add(trophy); { const gold = M('#ffc107', { metalness: 0.8, roughness: 0.25, emissive: '#ff8f00', emissiveIntensity: 0.15 });
  Cy(0.9, 0.45, 1.3, gold, 0, 1.9, 0, trophy, 18); Cy(0.14, 0.14, 0.8, gold, 0, 0.95, 0, trophy, 10); B(1.1, 0.4, 1.1, M('#5d4037'), 0, 0.4, 0, trophy);
  for (const s of [-1, 1]) { const h = mesh(new THREE.TorusGeometry(0.35, 0.08, 8, 16), gold); h.position.set(s * 0.95, 2.0, 0); trophy.add(h); } }
const hw = B(1.0, 0.05, 1.3, M('#fafafa'), 0, 0, 0, scene); const hwLines = B(0.7, 0.06, 0.04, M('#1565c0'), 0, 0.01, 0.2, hw);
const bowl = new THREE.Group(); scene.add(bowl); { Cy(0.75, 0.55, 0.45, M('#e53935'), 0, 0.22, 0, bowl, 18); Cy(0.62, 0.62, 0.06, M('#8d6e63'), 0, 0.44, 0, bowl, 18); }
const wpoof = new THREE.Group(); scene.add(wpoof); for (let i = 0; i < 16; i++) Sp(0.5 + (i % 3) * 0.18, M('#ffffff', { transparent: true, opacity: 0.9 }), Math.sin(i * 2.1) * 1.4, 1.2 + (i % 4) * 0.8, Math.cos(i * 2.1) * 1.0, wpoof, 10);
const moon = Sp(4, M('#fff9c4', { emissive: '#fff59d', emissiveIntensity: 0.9 }), 0, 0, 0, scene, 20);
const wmom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(wmom);
const WPROPS = [micG, micTag, wzzz, clock11, iceBlk, trophy, hw, bowl, wpoof, moon, wmom, ...wcats, ...wdogs];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  WPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); }); micG.scale.setScalar(1); wpoof.scale.setScalar(1); wdogs.forEach(d => d.scale.setScalar(0.32));
  tank.scale.setScalar(0.86); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: MZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
function dusk() { env({ x: 0, z: MZ, sunC: '#ffab91', sunI: 2.2, hemiI: 0.95, exp: 1.0, top: '#5c6bc0', mid: '#f48fb1', bot: '#ffcc80', fog: '#d1b3c4', fogN: 80, fogF: 380, sunOff: [-40, 10, 20] }); }
function night() { env({ x: 0, z: MZ, sunC: '#9fa8da', sunI: 1.5, hemiI: 0.85, exp: 1.0, top: '#0d1b3e', mid: '#283c6e', bot: '#4a5a8a', fog: '#26345a', fogN: 70, fogF: 360, sunOff: [30, 30, 20] });
  moon.visible = true; moon.position.copy(QW(-14, 30, -60)); }
const wput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, MZ + z); o.rotation.set(0, ry, 0); return o; };
const WJ = [0, 0], WT = [3.4, 1.0], WM = [-3.2, 2.4];
const wWide = () => rig(QW(0.6, 6.2, 24), QW(0.2, 3.4, 0), 46);
const wJonFace = (fov = 36) => rig(QW(0.6, 5.0, 8.6), QW(0, 4.7, 0), fov);
const wTankFace = (fov = 32) => rig(QW(WT[0], 3.8, WT[1] + 12.8), QW(WT[0], 3.1, WT[1]), fov);
function wduo(T, jo, to) { wput(jon, WJ[0], WJ[1], 0); animJon(jon, T, jo); wput(tank, WT[0], WT[1], -0.25); animTank(tank, T, to); }
const micHand = (s = 0.42) => { micG.visible = true; micG.scale.setScalar(s); micG.position.copy(QW(0.75, 4.1, 1.2)); micG.rotation.set(0.5, 0, 0); };
const micMouth = () => { micG.visible = true; micG.scale.setScalar(0.42); micG.position.copy(QW(0.55, 4.15, 1.25)); micG.rotation.set(1.1, 0, -0.3); };
const hwMouth = () => { const h = tank.userData.head; if (hw.parent !== h) h.add(hw); hw.visible = true; hw.scale.setScalar(1.3); hw.position.set(0.35, -0.62, 1.15); hw.rotation.set(0.15, 0.2, 0.15); };
const hwGround = () => { if (hw.parent !== scene) scene.add(hw); hw.scale.setScalar(1); hw.visible = true; };

const SHOTSM = {
  // 1 HOOK + RULE
  w_hook(t, T) { wduo(T, { expr: 'happy', talk: 1 }, { expr: 'shocked' }); micHand(); return { wide: wWide(), close: wJonFace(38) }; },
  w_tag(t, T) { wduo(T, { expr: 'smug' }, { expr: 'meh' }); micG.visible = true; micG.scale.setScalar(1); micG.position.copy(QW(0.4, 4.4, 5.0)); micG.rotation.set(0, Math.sin(T * 1.5) * 0.2, 0);
    micTag.visible = true; micTag.position.copy(QW(0.4, 6.6, 5.2)); const r = rig(QW(0.6, 5.2, 13.2), QW(0.4, 5.1, 5.0), 34); return { wide: r, close: r }; },
  w_plant(t, T) { wduo(T, { expr: 'happy' }, { expr: 'smug', talk: 1 }); micHand(); return { wide: wTankFace(36), close: wTankFace(32) }; },
  // 2 WISHES
  w_say(t, T) { wduo(T, { expr: 'laugh', talk: 1, point: 1 }, { expr: 'meh' }); micMouth(); return { wide: wJonFace(40), close: wJonFace(34) }; },
  w_say2(t, T) { wduo(T, { expr: 'smug', talk: 1 }, { expr: 'meh' }); micMouth(); return { wide: wJonFace(38), close: wJonFace(32) }; },
  w_rain(t, T) { wduo(T, { expr: 'shocked', cheer: 1 }, { expr: 'shocked' }); micHand();
    const fall = (o, i, n) => { const ph = ((T * 0.55 + i / n) % 1); o.visible = true; o.position.copy(QW(-9 + (i * 4.3) % 18, 22 - ph * 22, -4 + (i % 3) * 3)); o.rotation.set(ph * 5 + i, i, ph * 3); };
    wcats.forEach((c, i) => fall(c, i, wcats.length)); wdogs.forEach((d, i) => { fall(d, i + 0.5, wdogs.length); animTank(d, T, { expr: 'shocked' }); });
    return { wide: rig(QW(0.4, 4.2, 22), QW(0, 9, -2), 54), close: rig(QW(0.4, 4.2, 22), QW(0, 9, -2), 54) }; },
  w_poodle(t, T, d) { const k = clamp01(t / (d * 0.25)); wduo(T, { expr: 'laugh', laugh: 1 }, { expr: k < 1 ? 'shocked' : 'happyclosed' });
    poodle.visible = true; poodle.position.copy(QW(WT[0] + 0.1, 3.75 + (1 - k) * 8, WT[1] + 1.3)); poodle.rotation.set(0, -0.25, 0); animTank(poodle, T, { expr: 'happy' });
    return { wide: rig(QW(WT[0] - 1.5, 6.6, WT[1] + 12), QW(WT[0], 3.7, WT[1] + 0.8), 38), close: rig(QW(WT[0] - 1.5, 6.6, WT[1] + 12), QW(WT[0], 3.7, WT[1] + 0.8), 38) }; },
  w_lazy(t, T, d) { wduo(T, { expr: 'laugh', laugh: 1 }, { expr: 'happyclosed', sit: 1 }); micHand();
    wzzz.visible = true; wzzz.position.copy(QW(WT[0] + 0.8, 5.6 + Math.sin(T * 2) * 0.3, WT[1])); return { wide: wTankFace(36), close: wTankFace(32) }; },
  w_ice(t, T) { wput(jon, 0, 0, 0.1); animJon(jon, 0.37, { expr: 'shocked', cheer: 1 }); wput(iceBlk, 0, 0, 0.1); wput(tank, WT[0], WT[1], -0.35); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    micG.visible = true; micG.scale.setScalar(0.42); micG.position.copy(QW(0.75, 4.1, 1.2)); return { wide: rig(QW(1.6, 5.0, 15), QW(1.2, 3.6, 0.5), 42), close: rig(QW(0.4, 4.7, 10.5), QW(0, 4.4, 0), 38) }; },
  w_lick(t, T) { wput(jon, 0, 0, 0.1); animJon(jon, 0.37, { expr: 'shocked', cheer: 1 }); wput(iceBlk, 0, 0, 0.1); wput(tank, 2.0, 1.4, -0.75); animTank(tank, T, { expr: 'happyclosed' });
    const r = rig(QW(-2.8, 4.6, 11.5), QW(1.0, 3.6, 0.8), 38); return { wide: r, close: r }; },
  w_mom(t, T) { wduo(T, { expr: 'happy', cheer: 1 }, { expr: 'happy' }); wput(wmom, WM[0], WM[1], 0.6); animRbx(wmom, T, { expr: 'laugh', wave: 1, talk: 1 });
    trophy.visible = true; trophy.position.copy(QW(WM[0] + 0.2, 6.6, WM[1] + 0.3)); trophy.scale.setScalar(1.2);
    const crowd = [girl, kidRocket, kidCastle, kidBoy, dad, poolMan]; crowd.forEach((c, i) => { wput(c, -10 + i * 3.6, -6 - (i % 2) * 2.5, 0.3 - i * 0.1); animRbx(c, T + i * 0.3, { expr: ['laugh', 'happy', 'happy', 'laugh', 'happy', 'laugh'][i], cheer: 1 }); });
    return { wide: rig(QW(0, 7.0, 24), QW(-2, 4.6, -1), 48), close: rig(QW(WM[0] + 1.8, 6.4, WM[1] + 10.5), QW(WM[0], 6.1, WM[1]), 40) }; },
  // 3 ROAST
  w_roast(t, T, d) { jon.visible = false; wput(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(QW(5.0, 5.0, 15.5), QW(0.7, 4.4, 2), 40) : rig(QW(0.5, 5.2, 17.5), QW(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  // 4 TURN
  w_homework(t, T) { dusk(); wduo(T, { expr: 'angry', point: 1, talk: 1 }, { expr: 'smug' }); hwMouth(); micHand(); return { wide: wWide(), close: rig(QW(1.8, 4.8, 13), QW(1.8, 3.8, 0.5), 40) }; },
  w_wish(t, T) { dusk(); wduo(T, { expr: 'angry', talk: 1 }, { expr: 'shocked' }); micMouth(); return { wide: wJonFace(34), close: rig(QW(0.5, 4.95, 6.6), QW(0, 4.75, 0), 34) }; },
  w_gone(t, T, d) { dusk(); const k = clamp01(t / 0.45); wput(jon, WJ[0], WJ[1], 0.2); animJon(jon, T, { expr: 'shocked', scare: 1 }); micHand(); tank.visible = false;
    if (k < 1) { wput(tank, WT[0], WT[1], -0.25); animTank(tank, T, { expr: 'shocked' }); tank.scale.setScalar(0.86 * (1 - k)); }
    wpoof.visible = t < 1.4; wpoof.position.copy(QW(WT[0], 0, WT[1])); wpoof.scale.setScalar(0.6 + clamp01(t / 1.2) * 1.2);
    return { wide: rig(QW(1.2, 5.0, 17), QW(1.4, 3.4, 0.5), 44), close: rig(QW(1.2, 5.0, 17), QW(1.4, 3.4, 0.5), 44) }; },
  w_alone(t, T) { dusk(); wput(jon, 0, 0, 0.3); tank.visible = false; animJon(jon, T, { expr: 'sad' }); wput(bowl, WT[0] - 0.4, WT[1] + 1.5, 0); micHand();
    hwGround(); hw.position.copy(QW(WT[0] + 0.7, 0.05, WT[1] + 1.0)); hw.rotation.set(0, 0.5, 0);
    return { wide: rig(QW(3.4, 4.2, 14), QW(1.0, 2.8, 0.5), 44), close: rig(QW(3.4, 4.2, 14), QW(1.0, 2.8, 0.5), 44) }; },
  w_alone2(t, T) { dusk(); wput(jon, 0, 0, 0.3); tank.visible = false; animJon(jon, T, { expr: 'sad', talk: 1 }); micHand(); return { wide: wJonFace(38), close: wJonFace(34) }; },
  w_clock(t, T) { night(); wput(jon, 0, 0, 0); tank.visible = false; animJon(jon, T, { expr: 'scared' }); micHand(); clock11.visible = Math.floor(T * 2) % 2 === 0 || T < 0.5; clock11.position.copy(QW(0.2, 7.0, 0.6));
    const r = rig(QW(0.5, 5.6, 12), QW(0.1, 5.4, 0), 38); return { wide: r, close: r }; },
  w_say3(t, T) { night(); wput(jon, 0, 0, 0); tank.visible = false; animJon(jon, T, { expr: 'sad', talk: 1 }); micMouth(); return { wide: wJonFace(36), close: wJonFace(32) }; },
  // 5 HEART + ECHO
  w_back(t, T, d) { night(); const k = clamp01(t / 0.45); wput(jon, 0, 0, 0.25); animJon(jon, T, { expr: k < 1 ? 'shocked' : 'laugh', cheer: k < 1 ? 0 : 1 });
    wput(tank, 2.4, 1.0, -0.4); animTank(tank, T, { expr: 'happy' }); tank.scale.setScalar(0.86 * k); wpoof.visible = t < 1.2; wpoof.position.copy(QW(2.4, 0, 1.0)); wpoof.scale.setScalar(1.6 - clamp01(t / 1.2));
    if (k >= 1) hwMouth();
    return { wide: rig(QW(1.2, 5.4, 17), QW(1.2, 4.0, 0.5), 44), close: rig(QW(1.2, 5.4, 17), QW(1.2, 4.0, 0.5), 44) }; },
  w_midnight(t, T) { night(); wduo(T, { expr: 'happy' }, { expr: 'happyclosed' }); clock11.visible = false;
    return { wide: rig(QW(0.4, 9.0, 30), QW(-1.0, 6.0, -6), 52), close: rig(QW(0.4, 9.0, 30), QW(-1.0, 6.0, -6), 52) }; },
  w_midnight2(t, T) { night(); wduo(T, { expr: 'happy', talk: 1 }, { expr: 'happy' }); return { wide: rig(QW(1.6, 4.8, 15), QW(1.6, 3.8, 0.5), 40), close: rig(QW(1.6, 4.8, 15), QW(1.6, 3.8, 0.5), 40) }; },
  w_end(t, T) { wduo(T, { expr: 'laugh', cheer: 1 }, { expr: 'smug', talk: 1 }); return { wide: wTankFace(36), close: wTankFace(32) }; },
  w_end2(t, T, d) { jon.visible = false; wput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1, flex: t > d * 0.5 ? 1 : 0, stand: t > d * 0.5 ? 1 : 0 });
    return { wide: rig(QW(0.5, 3.8, 14.8), QW(0.5, 3.1, 2), 34), close: rig(QW(0.5, 3.8, 14.8), QW(0.5, 3.1, 2), 32) }; },
};
