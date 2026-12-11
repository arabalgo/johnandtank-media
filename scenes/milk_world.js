// ===== JOHN & TANK REACT: "Puppy wanted milk" — Tank wants the milk too. Bobo's main street.
const MKZ = 4; const MKW = (x, y, z) => V(x, y, MKZ + z);
const mkBottle = new THREE.Group(); scene.add(mkBottle);
{ Cy(0.42, 0.42, 1.5, M('#fafafa', { transparent: true, opacity: 0.9, roughness: 0.2 }), 0, 0, 0, mkBottle, 18);
  mkBottle.userData.milk = Cy(0.38, 0.38, 1.3, M('#ffffff', { roughness: 0.6 }), 0, -0.08, 0, mkBottle, 18);
  Cy(0.46, 0.46, 0.25, M('#f48fb1'), 0, 0.85, 0, mkBottle, 18); Cy(0.12, 0.2, 0.45, M('#ffe0b2'), 0, 1.18, 0, mkBottle, 12); }
const mkBowl = new THREE.Group(); scene.add(mkBowl);
{ Cy(1.5, 1.1, 0.6, M('#8d6e63', { roughness: 0.6 }), 0, 0.3, 0, mkBowl, 28); mkBowl.userData.milk = Cy(1.38, 1.38, 0.06, M('#ffffff', { roughness: 0.4 }), 0, 0.56, 0, mkBowl, 28); }
const mkCarton = new THREE.Group(); scene.add(mkCarton);
{ B(1.6, 2.6, 1.6, M('#ffffff', { roughness: 0.5 }), 0, 1.3, 0, mkCarton); B(1.62, 0.9, 1.62, M('#1e88e5'), 0, 1.0, 0, mkCarton);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.8, 4), M('#ffffff')); roof.position.y = 3.0; roof.rotation.y = Math.PI / 4; mkCarton.add(roof);
  const lbl = textSprite('MILK', { w: 1.4, color: '#1565c0' }); lbl.position.set(0, 1.9, 0.85); mkCarton.add(lbl); }
const mkStache = new THREE.Group(); { R(1.5, 0.28, 0.3, M('#ffffff', { roughness: 0.5 }), 0, 0, 0, mkStache, 0.12); }
const mkSplash = new THREE.Group(); scene.add(mkSplash); for (let i = 0; i < 10; i++) Sp(0.16 + (i % 3) * 0.05, M('#ffffff'), 0, 0, 0, mkSplash, 8);
const MKPROPS = [mkBottle, mkBowl, mkCarton, mkSplash];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  jon.visible = false; tank.visible = false; mkStache.visible = false; if (mkBottle.parent !== scene) scene.add(mkBottle); if (mkCarton.parent !== scene) scene.add(mkCarton);
  MKPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  mkBottle.userData.milk.scale.set(1, 1, 1); mkBottle.userData.milk.position.y = -0.08; mkBowl.userData.milk.position.y = 0.56;
  tank.scale.setScalar(0.86); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: MKZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
const mkput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, MKZ + z); o.rotation.set(0, ry, 0); return o; };
const mkStacheOn = () => { const h = tank.userData.head; if (mkStache.parent !== h) h.add(mkStache); mkStache.visible = true; mkStache.position.set(0, -0.5, 1.3); mkStache.rotation.set(0, 0, 0); };
const mkHandBottle = () => { if (mkBottle.parent !== scene) scene.add(mkBottle); mkBottle.visible = true; mkBottle.scale.setScalar(0.8); mkBottle.position.copy(MKW(0.75, 4.1, 1.2)); mkBottle.rotation.set(0.3, 0, -0.25); };
const mkJonFace = (fov = 36) => rig(MKW(0.6, 5.0, 8.6), MKW(0, 4.7, 0), fov);
const mkTankSolo = (fov = 40) => rig(MKW(0.5, 4.4, 15.5), MKW(0.5, 3.4, 1.5), fov);
const MKJ = [0, 0], MKT = [3.4, 1.0];
function mkduo(T, jo, to) { mkput(jon, MKJ[0], MKJ[1], 0.15); animJon(jon, T, jo); mkput(tank, MKT[0], MKT[1], -0.3); animTank(tank, T, to); }
const mkDuoCam = () => ({ wide: rig(MKW(1.6, 5.0, 14), MKW(1.4, 3.8, 0.6), 40), close: rig(MKW(1.6, 4.8, 12), MKW(1.2, 3.8, 0.6), 38) });
const SHOTSMK = {
  m_puppy(t, T) { mkput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'happyclosed', talk: 1, sit: 1 }); tank.rotation.z = Math.sin(T * 3) * 0.05;
    return { wide: rig(MKW(0.5, 3.8, 13.5), MKW(0.5, 2.8, 2), 38), close: rig(MKW(0.5, 3.6, 12.5), MKW(0.5, 2.8, 2), 36) }; },
  m_sip(t, T, d) { mkduo(T, { expr: 'shocked' }, { expr: 'happyclosed', stand: 1 }); const k = Math.min(1, t / Math.max(0.01, d * 0.6));
    const u = tank.userData; u.armR.rotation.set(-1.5, 0, -1.0); u.armR.userData.elbow.rotation.set(-1.6, 0, 0);   // paw up to the mouth
    const el = u.armR.userData.elbow; if (mkBottle.parent !== el) el.add(mkBottle); mkBottle.visible = true; mkBottle.scale.setScalar(1.15);
    mkBottle.position.set(0, -1.45, 0.55); mkBottle.rotation.set(-0.3, 0, 1.6);
    mkBottle.userData.milk.scale.set(1, Math.max(0.02, 1 - k), 1); mkBottle.userData.milk.position.y = -0.08 - 0.65 * k;
    return { wide: rig(MKW(2.4, 5.0, 14), MKW(2.6, 4.2, 1.0), 42), close: rig(MKW(2.6, 4.8, 12.5), MKW(2.8, 4.4, 1.0), 40) }; },
  m_rule(t, T) { mkput(jon, MKJ[0], MKJ[1], 0.15); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 }); mkHandBottle(); return { wide: mkJonFace(40), close: mkJonFace(34) }; },
  m_fridge(t, T) { mkput(jon, MKJ[0], MKJ[1], 0.15); animJon(jon, T, { expr: 'shocked', talk: 1, point: 1 }); mkHandBottle(); return { wide: mkJonFace(42), close: mkJonFace(36) }; },
  m_bowl(t, T, d) { mkput(mkBowl, 0.5, 3.6); mkBowl.scale.setScalar(1.3); const k = Math.min(1, t / Math.max(0.01, d * 0.7)); mkBowl.userData.milk.position.y = 0.56 - 0.45 * k;
    mkput(tank, 0.5, 0.4, 0, 0.55); animTank(tank, T, { expr: 'happyclosed' }); tank.rotation.x = 0.18;
    mkSplash.visible = k < 1; mkSplash.children.forEach((p, i) => { const q = ((T * 2) + i / 10) % 1; p.position.copy(MKW(0.5 + Math.sin(i * 2.3) * 1.2 * q, 0.8 + Math.sin(q * Math.PI) * 1.2, 3.6 + Math.cos(i * 2.3) * 1.0 * q)); });
    return { wide: rig(MKW(2.6, 9.5, 13.5), MKW(0.5, 1.0, 2.6), 44), close: rig(MKW(2.4, 9.0, 12.5), MKW(0.5, 1.0, 2.8), 42) }; },
  m_carton(t, T) { mkput(mkCarton, 2.4, 1.8, -0.3); mkCarton.scale.setScalar(1.7); mkput(tank, 0.0, 1.6, 0.3); animTank(tank, T, { expr: 'smug', talk: 1, flex: 1, stand: 1 });
    return { wide: rig(MKW(1.0, 4.8, 15), MKW(1.0, 3.6, 1.6), 42), close: rig(MKW(1.0, 4.6, 13.5), MKW(1.0, 3.6, 1.6), 40) }; },
  m_month(t, T) { mkput(jon, 0, 0, 0.15); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 }); mkput(mkCarton, -2.4, -2.5, 0.4); mkCarton.rotation.z = 1.4; return { wide: mkJonFace(42), close: mkJonFace(36) }; },
  m_roast(t, T, d) { mkput(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(MKW(5.0, 5.0, 15.5), MKW(0.7, 4.4, 2), 40) : rig(MKW(0.5, 5.2, 17.5), MKW(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  m_stache(t, T) { mkput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1, stand: 1 });
    const h = tank.userData.head; if (mkCarton.parent !== h) h.add(mkCarton); mkCarton.visible = true; mkCarton.scale.setScalar(0.55); mkCarton.position.set(0, 0.55, -0.1); mkCarton.rotation.set(0, 0, 0.12);
    return { wide: rig(MKW(0.5, 5.0, 14.5), MKW(0.5, 4.4, 2), 38), close: rig(MKW(0.5, 5.0, 13.5), MKW(0.5, 4.5, 2), 36) }; },
};
