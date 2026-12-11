// ===== JOHN & TANK REACT: "Tank tries the skateboard backpack trend" — Bobo's main street.
const KZ = 4; const KW = (x, y, z) => V(x, y, KZ + z);
function board(col) { const g = new THREE.Group(); R(1.2, 0.14, 3.6, M(col, { roughness: 0.5 }), 0, 0.42, 0, g, 0.06);
  for (const [x, z] of [[-0.42, 1.2], [0.42, 1.2], [-0.42, -1.2], [0.42, -1.2]]) { const w = Cy(0.18, 0.18, 0.2, M('#fafafa'), x, 0.18, z, g, 12); w.rotation.z = Math.PI / 2; }
  scene.add(g); return g; }
const kBoard = board('#e53935'); const kTiny = board('#1e88e5');
const kHalfA = new THREE.Group(), kHalfB = new THREE.Group(); scene.add(kHalfA, kHalfB);
R(1.2, 0.14, 1.8, M('#1e88e5'), 0, 0.1, 0, kHalfA, 0.06); R(1.2, 0.14, 1.8, M('#1e88e5'), 0, 0.1, 0, kHalfB, 0.06);
const kBag = new THREE.Group(); scene.add(kBag);
{ const red = M('#ff7043', { roughness: 0.7 }); R(2.0, 2.2, 1.1, red, 0, 0, 0, kBag, 0.3); R(1.6, 0.9, 0.3, M('#f4511e'), 0, -0.4, 0.62, kBag, 0.12);
  for (const s of [-1, 1]) B(0.18, 2.0, 0.12, M('#424242'), s * 0.6, 0, -0.6, kBag); }
const kPhone = new THREE.Group(); scene.add(kPhone);
{ R(0.9, 1.7, 0.1, M('#212121'), 0, 0, 0, kPhone, 0.08); B(0.78, 1.5, 0.02, M('#29b6f6', { emissive: '#29b6f6', emissiveIntensity: 0.9 }), 0, 0, 0.06, kPhone); }
const kSign = textSprite('KAIDO 10/10', { w: 2.4, color: '#2e7d32' });
const kSpeed = new THREE.Group(); scene.add(kSpeed); for (let i = 0; i < 10; i++) B(2.5 + (i % 3), 0.06, 0.06, M('#ffffff', { transparent: true, opacity: 0.7 }), 0, 0.6 + (i % 5) * 0.9, -1 + (i % 4) * 0.7, kSpeed);
const kBits = new THREE.Group(); scene.add(kBits); for (let i = 0; i < 10; i++) B(0.2, 0.08, 0.3, M('#90caf9'), 0, 0, 0, kBits);
const KPROPS = [kBoard, kTiny, kHalfA, kHalfB, kBag, kPhone, kSign, kSpeed, kBits];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  KPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); }); kTiny.scale.setScalar(0.55);
  tank.scale.setScalar(0.86); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: KZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
const kput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, KZ + z); o.rotation.set(0, ry, 0); return o; };
const KJ = [0, 0], KT = [3.4, 1.0];
const kWide = () => rig(KW(0.6, 6.2, 24), KW(0.6, 3.4, 0), 46);
const kJonFace = (fov = 36) => rig(KW(0.6, 5.0, 8.6), KW(0, 4.7, 0), fov);
const kTankFace = (fov = 32) => rig(KW(KT[0], 3.8, KT[1] + 12.8), KW(KT[0], 3.1, KT[1]), fov);
function kduo(T, jo, to) { kput(jon, KJ[0], KJ[1], 0.15); animJon(jon, T, jo); kput(tank, KT[0], KT[1], -0.3); animTank(tank, T, to); }
// Tank wearing the backpack with John inside, riding the big board at (x, z), heading ry; hop = extra height
function kRider(T, x, z, ry, hop, jo, to) {
  kput(kBoard, x, z, ry, hop); kBoard.scale.setScalar(1.5);
  kput(tank, x, z, ry, 0.62 + hop); animTank(tank, T, to);
  const bx = Math.sin(ry), bz = Math.cos(ry);
  kput(kBag, x + bx * 1.55, z - bz * 1.55, ry, 3.0 + hop);
  kput(jon, x + bx * 1.75, z - bz * 1.75, ry, 1.35 + hop); animJon(jon, T, jo);
}
const SHOTSK = {
  k_phone(t, T) { kduo(T, { expr: 'laugh', talk: 0 }, { expr: 'shocked', talk: 1 }); jon.rotation.y = 0.6; tank.rotation.y = -0.6;
    kPhone.visible = true; kPhone.position.copy(KW(1.0, 3.9, 1.3)); kPhone.rotation.set(0, 0.2, 0);
    return { wide: rig(KW(1.6, 5.0, 13), KW(1.6, 3.8, 0.6), 40), close: rig(KW(1.8, 4.6, 11), KW(1.6, 3.8, 0.6), 38) }; },
  k_jon(t, T) { kduo(T, { expr: 'laugh', talk: 1, cheer: 1 }, { expr: 'meh' }); return { wide: kJonFace(40), close: kJonFace(34) }; },
  k_flex(t, T) { jon.visible = false; kput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1, flex: 1, stand: 1 });
    return { wide: rig(KW(0.5, 4.2, 15.5), KW(0.5, 3.4, 2), 38), close: rig(KW(0.5, 4.2, 15.5), KW(0.5, 3.4, 2), 36) }; },
  k_bag(t, T) { kduo(T, { expr: 'happy', talk: 1, point: 1 }, { expr: 'meh' }); kput(kBoard, KJ[0], KJ[1], 1.2); kput(jon, KJ[0], KJ[1], -1.2, 0.55);
    kput(kBag, KJ[0] + 0.95, KJ[1] - 0.35, -1.2, 3.2); kBag.scale.setScalar(0.7);
    return { wide: kWide(), close: rig(KW(0.4, 4.8, 11), KW(0.2, 3.6, 0), 40) }; },
  k_flat(t, T) { kput(kBoard, 0, 0.5, 0); kput(jon, 0, 0.5, 0, 0.75); jon.rotation.set(-Math.PI / 2, 0, 0); animJon(jon, 0.37, { expr: 'shocked' });
    kput(tank, 0.2, -0.3, 0.2, 1.0); animTank(tank, T, { expr: 'happyclosed', sit: 1 });
    kBits.visible = false; return { wide: rig(KW(3.2, 5.4, 12), KW(0.2, 1.6, 0), 42), close: rig(KW(3.2, 5.4, 12), KW(0.2, 1.6, 0), 40) }; },
  k_tiny(t, T) { jon.visible = true; kput(jon, -3.4, 1.2, 0.5); animJon(jon, T, { expr: 'shocked' });
    const w = Math.sin(T * 9) * 0.06; kput(kTiny, 0.6, 1.6, 0.3); kput(tank, 0.6, 1.6, 0.3 + w, 0.45); animTank(tank, T, { expr: 'smug', stand: 1 });
    return { wide: rig(KW(0.4, 4.6, 15), KW(-0.4, 2.8, 1.2), 42), close: rig(KW(1.2, 3.4, 10.5), KW(0.6, 2.2, 1.6), 38) }; },
  k_snap(t, T) { kput(jon, -3.4, 1.2, 0.5); animJon(jon, T, { expr: 'laugh', laugh: 1 }); kput(tank, 0.6, 1.6, 0.3); animTank(tank, T, { expr: 'shocked' });
    const k = clamp01(t / 0.4); kput(kHalfA, 0.0 - k * 0.8, 3.0, 0.4, 0.1); kHalfA.rotation.z = 0.35 * k; kput(kHalfB, 1.4 + k * 0.8, 3.1, 0.2, 0.1); kHalfB.rotation.z = -0.35 * k;
    kBits.visible = t < 1.2; kBits.children.forEach((b, i) => { b.position.copy(KW(0.7 + Math.sin(i * 2.4) * k * 2, 0.3 + Math.sin(k * Math.PI) * (1 + i % 3), 3.1 + Math.cos(i * 2.4) * k * 1.5)); b.rotation.set(i, i * 2, k * 4); });
    return { wide: rig(KW(0.4, 4.6, 15), KW(-0.2, 2.6, 1.6), 42), close: rig(KW(0.4, 4.4, 14), KW(0.2, 2.6, 1.8), 40) }; },
  k_roast(t, T, d) { jon.visible = false; kput(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(KW(5.0, 5.0, 15.5), KW(0.7, 4.4, 2), 40) : rig(KW(0.5, 5.2, 17.5), KW(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  k_switch(t, T) { kRider(T, 0.6, 1.0, -0.45, 0, { expr: 'shocked' }, { expr: 'smug', talk: 1 });
    return { wide: rig(KW(1.6, 5.2, 15), KW(0.4, 3.6, 0.4), 42), close: rig(KW(1.6, 5.2, 15), KW(0.4, 3.6, 0.4), 42) }; },
  k_ride(t, T, d) { const z = -18 + 16 * clamp01(t / d); kRider(T, 0.4, z, -0.2, 0, { expr: 'scared' }, { expr: 'laugh', laugh: 1 });
    kSpeed.visible = true; kSpeed.position.copy(KW(0.4, 0, z - 4)); kSpeed.rotation.set(0, Math.PI / 2, 0); const c = rig(KW(1.6, 5.0, z + 13), KW(0.4, 3.6, z), 44); return { wide: c, close: c }; },
  k_flip(t, T, d) { const ph = (t % 1.2) / 1.2; const hop = Math.sin(ph * Math.PI) * 3.2; kRider(T, 0.4, 0.5, -0.5, hop, { expr: 'scared' }, { expr: 'laugh', laugh: 1 });
    kBoard.rotation.z = ph * Math.PI * 2; return { wide: rig(KW(1.4, 6.0, 17), KW(0.4, 4.4, 0.5), 46), close: rig(KW(1.4, 6.0, 17), KW(0.4, 4.4, 0.5), 46) }; },
  k_happy(t, T) { kRider(T, 0.4, 0.5, -0.5, 0, { expr: 'laugh', cheer: 1, talk: 1 }, { expr: 'happy' });
    const c = rig(KW(-1.6, 6.4, 9.5), KW(0.9, 5.4, -0.6), 36); return { wide: c, close: c }; },
  k_rate(t, T) { jon.visible = false; kput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'happy', talk: 1, point: 1 });
    kSign.visible = true; kSign.position.copy(KW(0.5, 6.4, 2.4)); return { wide: rig(KW(0.5, 4.6, 15.5), KW(0.5, 4.0, 2), 40), close: rig(KW(0.5, 4.6, 15.5), KW(0.5, 4.0, 2), 38) }; },
  k_end(t, T) { kRider(T, 0.4, 0.5, -0.3, 0, { expr: 'laugh' }, { expr: 'smug', talk: 1 });
    return { wide: rig(KW(0.8, 4.6, 13.5), KW(0.4, 3.8, 0.4), 40), close: rig(KW(0.8, 4.6, 13.5), KW(0.4, 3.8, 0.4), 38) }; },
};
