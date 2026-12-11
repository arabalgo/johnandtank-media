// ===== JOHN & TANK REACT: "Dog trying not to bark" — Tank tries not to talk. Bobo's main street, early morning.
const QTZ = 4; const QTW = (x, y, z) => V(x, y, QTZ + z);
const qtWind = new THREE.Group(); scene.add(qtWind);
for (let i = 0; i < 14; i++) B(3 + (i % 3), 0.07, 0.07, M('#ffffff', { transparent: true, opacity: 0.75 }), 0, 0.8 + (i % 7) * 0.8, -1 + (i % 4) * 0.6, qtWind);
const qtBird = new THREE.Group(); scene.add(qtBird);
{ Sp(0.35, M('#42a5f5'), 0, 0, 0, qtBird, 12); Sp(0.22, M('#42a5f5'), 0.28, 0.25, 0, qtBird, 10); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 6), M('#ffb300')); bk.rotation.z = -Math.PI / 2; bk.position.set(0.55, 0.25, 0); qtBird.add(bk);
  for (const s of [-1, 1]) { const w = B(0.4, 0.06, 0.25, M('#1e88e5'), 0, 0.05, s * 0.3, qtBird); w.rotation.x = s * 0.4; } }
const qtLeaves = new THREE.Group(); scene.add(qtLeaves); for (let i = 0; i < 12; i++) B(0.3, 0.05, 0.2, M(['#43a047', '#fbc02d', '#e64a19'][i % 3]), 0, 0, 0, qtLeaves);
const QTPROPS = [qtWind, qtBird, qtLeaves];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  jon.visible = false; tank.visible = false; if (qtBird.parent !== scene) scene.add(qtBird);
  QTPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  tank.scale.setScalar(0.86); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  // soft early-morning light (7 AM)
  env({ x: 0, z: QTZ, sunC: '#ffd59e', sunI: 3.2, hemiI: 1.2, exp: 1.08, top: '#5c8fd6', mid: '#ffcc99', bot: '#ffe0b2', fog: '#f3dcc5', fogN: 80, fogF: 400, sunOff: [-30, 26, 30] });
}
const qtput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, QTZ + z); o.rotation.set(0, ry, 0); return o; };
const qtJonFace = (fov = 36) => rig(QTW(0.6, 5.0, 8.6), QTW(0, 4.7, 0), fov);
const qtTankFace = (fov = 38) => rig(QTW(0.5, 4.8, 14.5), QTW(0.5, 4.0, 2), fov);
// Tank holding it in: mouth shut, body trembling harder as k goes 0 -> 1
function qtHold(T, k, expr = 'meh') { qtput(tank, 0.5, 2, 0); animTank(tank, T, { expr, stand: 1 });
  const a = 0.01 + 0.06 * k; tank.rotation.z = Math.sin(T * 40) * a; tank.position.x += Math.sin(T * 33) * a * 2; tank.scale.setScalar(0.86 * (1 + 0.05 * k * (0.5 + 0.5 * Math.sin(T * 12)))); }
const SHOTSQT = {
  q7_shh(t, T) { qtput(jon, 0, 0, 0.15); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 }); return { wide: qtJonFace(40), close: qtJonFace(34) }; },
  q7_pro(t, T) { qtHold(T, 0, 'smug'); return { wide: qtTankFace(38), close: qtTankFace(34) }; },
  q7_bird(t, T, d) { qtHold(T, 0.35, 'meh'); const k = Math.min(1, t / Math.max(0.01, d * 0.5));
    const h = tank.userData.head; if (qtBird.parent !== h) h.add(qtBird); qtBird.visible = true; qtBird.position.set(0.2, 1.0 + (1 - k) * 4, 0.2); qtBird.rotation.set(0, Math.sin(T * 6) * 0.4, 0);
    return { wide: rig(QTW(0.5, 5.6, 15), QTW(0.5, 4.8, 2), 38), close: rig(QTW(0.5, 5.6, 14), QTW(0.5, 4.9, 2), 36) }; },
  q7_sneeze(t, T) { qtput(jon, 0, 0, 0.15); animJon(jon, T, { expr: t < 0.5 ? 'scared' : 'shocked', jump: t > 0.5 ? 1 : 0, talk: 1 }); return { wide: qtJonFace(42), close: qtJonFace(36) }; },
  q7_hold(t, T, d) { qtHold(T, Math.min(1, t / Math.max(0.01, d)), 'angry'); return { wide: qtTankFace(36), close: rig(QTW(0.5, 4.8, 12.5), QTW(0.5, 4.4, 2), 32) }; },
  q7_bro(t, T) { qtput(tank, 2.8, 2.4, -0.35); animTank(tank, T, { expr: 'shocked', talk: 1, stand: 1 });
    const k = Math.min(1, t / 0.6); qtput(jon, -2.4 - k * 2.6, -1.2, 0.6); animJon(jon, T, { expr: 'scared', scare: 1 }); jon.rotation.z = 0.35 * k;
    qtWind.visible = true; qtWind.position.copy(QTW(-1.0, 0, 0.6)); qtWind.children.forEach((b, i) => { b.position.x = -((T * 18 + i * 1.7) % 9); });
    qtLeaves.visible = true; qtLeaves.children.forEach((l, i) => { l.position.copy(QTW(-((T * 10 + i * 1.3) % 10), 1 + (i % 5) * 1.1, -1 + (i % 3))); l.rotation.set(T * 7 + i, T * 5, 0); });
    return { wide: rig(QTW(-0.8, 6.0, 20), QTW(-0.8, 4.0, 0.6), 50), close: rig(QTW(-0.8, 6.0, 19), QTW(-0.8, 4.0, 0.6), 48) }; },
  q7_awake(t, T) { qtput(jon, -0.4, 0, 0.3); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 }); jon.rotation.z = -0.08; return { wide: qtJonFace(42), close: qtJonFace(36) }; },
  q7_whisper(t, T) { qtput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'happyclosed', talk: 1 }); return { wide: qtTankFace(38), close: rig(QTW(0.5, 4.4, 13.0), QTW(0.5, 3.8, 2), 34) }; },
};
