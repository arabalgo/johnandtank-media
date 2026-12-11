// ===== JOHN & TANK REACT: "Owner eats the dog's sausage" — Bobo's main street.
const TQZ = 4; const TQW = (x, y, z) => V(x, y, TQZ + z);
const tqSaus = new THREE.Group(); scene.add(tqSaus);
{ Cy(0.05, 0.05, 2.4, M('#d7b98e', { roughness: 0.8 }), 0, -0.4, 0, tqSaus, 8);
  const s = Cy(0.32, 0.32, 1.6, M('#c0502a', { roughness: 0.45 }), 0, 0.55, 0, tqSaus, 14);
  Sp(0.32, M('#c0502a', { roughness: 0.45 }), 0, 1.35, 0, tqSaus, 14); Sp(0.32, M('#c0502a', { roughness: 0.45 }), 0, -0.25, 0, tqSaus, 14);
  for (const y of [0.1, 0.5, 0.9]) B(0.66, 0.06, 0.12, M('#7a2e14'), 0, y, 0.28, tqSaus); }
const tqStick = new THREE.Group(); scene.add(tqStick); Cy(0.05, 0.05, 2.4, M('#d7b98e', { roughness: 0.8 }), 0, -0.4, 0, tqStick, 8);
const tqSteam = new THREE.Group(); scene.add(tqSteam);
for (let i = 0; i < 6; i++) Sp(0.28 + (i % 3) * 0.08, M('#ffffff', { transparent: true, opacity: 0.75 }), 0, 0, 0, tqSteam, 10);
const tqPhone = new THREE.Group(); scene.add(tqPhone);
{ R(0.9, 1.7, 0.1, M('#212121'), 0, 0, 0, tqPhone, 0.08); B(0.78, 1.5, 0.02, M('#ffb74d', { emissive: '#ffb74d', emissiveIntensity: 0.9 }), 0, 0, 0.06, tqPhone); }
const tqPlate = new THREE.Group(); scene.add(tqPlate);
{ Cy(1.3, 1.1, 0.14, M('#fafafa', { roughness: 0.3 }), 0, 0.07, 0, tqPlate, 24); for (let i = 0; i < 5; i++) Sp(0.09, M('#ffcc80'), Math.sin(i * 2) * 0.7, 0.18, Math.cos(i * 2) * 0.6, tqPlate, 6); }
const tqTable = new THREE.Group(); scene.add(tqTable);
{ B(4.2, 0.25, 2.6, M('#8d6e63', { roughness: 0.7 }), 0, 2.2, 0, tqTable); for (const [x, z] of [[-1.8, -1.0], [1.8, -1.0], [-1.8, 1.0], [1.8, 1.0]]) B(0.22, 2.1, 0.22, M('#6d4c41'), x, 1.05, z, tqTable); }
const tqCourt = textSprite('DOG COURT', { w: 4.4, color: '#b71c1c' });
const tqRate = textSprite('CORGI 10/10', { w: 3.6, color: '#2e7d32' });
const TQPROPS = [tqSaus, tqStick, tqSteam, tqPhone, tqPlate, tqTable, tqCourt, tqRate];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  TQPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  tank.scale.setScalar(0.86); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: TQZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
const tqput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, TQZ + z); o.rotation.set(0, ry, 0); return o; };
const TQJ = [0, 0], TQT = [3.4, 1.0];
const tqJonFace = (fov = 36) => rig(TQW(0.6, 5.0, 8.6), TQW(0, 4.7, 0), fov);
const tqTankSolo = (fov = 38) => rig(TQW(0.5, 4.4, 15.5), TQW(0.5, 3.6, 2), fov);
function tqduo(T, jo, to) { tqput(jon, TQJ[0], TQJ[1], 0.15); animJon(jon, T, jo); tqput(tank, TQT[0], TQT[1], -0.3); animTank(tank, T, to); }
const tqHand = (s = 0.8) => { tqSaus.visible = true; tqSaus.scale.setScalar(s); tqSaus.position.copy(TQW(0.75, 4.1, 1.2)); tqSaus.rotation.set(0.4, 0, -0.2); };
const tqMouth = () => { tqSaus.visible = true; tqSaus.scale.setScalar(0.8); tqSaus.position.copy(TQW(0.45, 4.6, 1.4)); tqSaus.rotation.set(1.2, 0, -0.4); };
function tqDinner(T, jo, to) { tqput(tqTable, -0.6, 0.6, 0); tqput(tqPlate, -0.6, 0.6, 0, 2.33); tqPlate.scale.setScalar(1.2);
  tqput(jon, -0.9, -1.5, 0.15); animJon(jon, T, jo); tqput(tank, 2.4, 1.9, -0.4); animTank(tank, T, to); }
const SHOTSQ = {
  q_phone(t, T) { tqduo(T, { expr: 'laugh', talk: 0 }, { expr: 'shocked', talk: 1 }); jon.rotation.y = 0.6; tank.rotation.y = -0.6;
    tqPhone.visible = true; tqPhone.position.copy(TQW(2.5, 4.4, 1.6)); tqPhone.rotation.set(0, 0.2, 0);
    return { wide: rig(TQW(1.6, 5.0, 13), TQW(1.6, 3.8, 0.6), 40), close: rig(TQW(1.8, 4.6, 11), TQW(1.6, 3.8, 0.6), 38) }; },
  q_trust(t, T) { jon.visible = false; tqput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'sad', talk: 1 });
    return { wide: rig(TQW(0.5, 4.0, 12.5), TQW(0.5, 3.2, 2), 34), close: rig(TQW(0.5, 4.0, 12.5), TQW(0.5, 3.2, 2), 32) }; },
  q_jon(t, T) { tqduo(T, { expr: 'laugh', talk: 1, cheer: 1 }, { expr: 'meh' }); return { wide: tqJonFace(40), close: tqJonFace(34) }; },
  q_court(t, T) { jon.visible = false; tqput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'angry', talk: 1, stand: 1 });
    tqCourt.visible = true; tqCourt.position.copy(TQW(0.5, 7.0, 2.4)); return { wide: tqTankSolo(42), close: tqTankSolo(40) }; },
  q_give(t, T) { tqduo(T, { expr: 'happy', point: 1 }, { expr: 'smug', talk: 1 }); tqHand(); return { wide: rig(TQW(1.6, 5.0, 14), TQW(1.4, 3.8, 0.6), 40), close: rig(TQW(1.6, 4.8, 12), TQW(1.2, 3.8, 0.6), 38) }; },
  q_jsaus(t, T) { tqduo(T, { expr: 'laugh', talk: 1, point: 1 }, { expr: 'meh' }); tqHand(); return { wide: tqJonFace(40), close: tqJonFace(34) }; },
  q_hold(t, T) { tqduo(T, { expr: 'smug', point: 1 }, { expr: 'smug', talk: 1, stand: 1 }); tqHand(); return { wide: rig(TQW(1.6, 5.0, 14), TQW(1.4, 3.8, 0.6), 40), close: rig(TQW(1.6, 4.8, 12), TQW(1.2, 3.8, 0.6), 38) }; },
  q_chomp(t, T) { const gone = t > 0.35; tqduo(T, { expr: gone ? 'happyclosed' : 'smug', talk: gone ? 1 : 0 }, { expr: 'shocked', jump: gone ? 0.6 : 0 });
    if (gone) { tqStick.visible = true; tqStick.scale.setScalar(0.8); tqStick.position.copy(TQW(0.75, 4.1, 1.2)); tqStick.rotation.set(0.4, 0, -0.2); } else tqMouth();
    return { wide: rig(TQW(1.6, 5.0, 13), TQW(1.4, 3.9, 0.6), 40), close: rig(TQW(1.2, 4.9, 10.5), TQW(1.0, 4.0, 0.6), 36) }; },
  q_hot(t, T) { tqduo(T, { expr: 'scared', jump: 1, talk: 1 }, { expr: 'meh' });
    tqSteam.visible = true; tqSteam.children.forEach((p, i) => { const k = ((T * 1.4) + i / 6) % 1; p.position.copy(TQW(Math.sin(i * 2.1) * 0.5, 5.6 + k * 2.4 + Math.sin(T * 9) * 0.05, 0.9)); p.scale.setScalar(0.6 + k); });
    return { wide: tqJonFace(42), close: tqJonFace(38) }; },
  q_same(t, T) { jon.visible = false; tqput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'meh', talk: 1 }); return { wide: tqTankSolo(38), close: rig(TQW(0.5, 4.0, 12.5), TQW(0.5, 3.3, 2), 34) }; },
  q_roast(t, T, d) { jon.visible = false; tqput(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(TQW(5.0, 5.0, 15.5), TQW(0.7, 4.4, 2), 40) : rig(TQW(0.5, 5.2, 17.5), TQW(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  q_lesson(t, T) { jon.visible = false; tqput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1, stand: 1 }); return { wide: tqTankSolo(40), close: tqTankSolo(36) }; },
  q_plate(t, T) { tqDinner(T, { expr: 'shocked' }, { expr: 'happyclosed', talk: 1 }); tqRate.visible = true; tqRate.position.copy(TQW(0.6, 8.2, -0.6));
    return { wide: rig(TQW(0.6, 6.8, 16.5), TQW(0.6, 3.8, 0), 46), close: rig(TQW(0.6, 6.4, 14.5), TQW(0.6, 3.8, 0), 44) }; },
  q_end(t, T) { tqDinner(T, { expr: 'angry', talk: 1, point: 1 }, { expr: 'smug', talk: 1 });
    return { wide: rig(TQW(0.6, 6.4, 15), TQW(0.6, 4.0, 0), 44), close: rig(TQW(0.6, 6.4, 15), TQW(0.6, 4.0, 0), 42) }; },
};
