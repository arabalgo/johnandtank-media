// ===== JOHN & TANK: "My human licked Grandma's cake TWENTY times" (gc1) — first story in the LIBRARY living room (LBL, x = 1300).
// Needs lib_world.js. Cake that shrinks (full -> 1 lick -> 5 -> 20 -> half gone), DON'T TOUCH sign, numbers, frosting on Tank's nose and John's face.
LB.find('cake', lbLiv).forEach(g => { g.visible = false; }); LB.find('pizza', lbLiv).forEach(g => { g.visible = false; });
const GC = { x: 0, y: 1.9, z: -3.0 };          // cake spot on the coffee table (room coords)
const gcSponge = M('#f6d9a4', { roughness: 0.8 }), gcCream = M('#fff6ec', { roughness: 0.6 }), gcPink = M('#f48fb1', { roughness: 0.45 }), gcBerry = M('#d81b60', { roughness: 0.3 });
// one cake with a missing wedge: frac = part of the cake still there (1 = whole)
function gcMakeCake(frac, licks = 0) {
  const g = new THREE.Group(); const th = Math.PI * 2 * frac, st = Math.PI * 0.5 - th / 2;   // keep the missing side away from the camera? no: show it to the camera
  const layer = (r, h, y, mat) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, false, st, th), mat); c.position.y = y; c.castShadow = c.receiveShadow = true; g.add(c);
    if (frac < 0.999) for (const a of [st, st + th]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(r, h), gcSponge); pl.position.set(Math.sin(a) * r / 2, y, Math.cos(a) * r / 2); pl.rotation.y = a + Math.PI / 2; pl.material.side = THREE.DoubleSide; g.add(pl);
      const st2 = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.98, h * 0.12), gcCream); st2.material = gcCream.clone(); st2.material.side = THREE.DoubleSide; st2.position.copy(pl.position).multiplyScalar(1.001); st2.position.y = y; st2.rotation.y = pl.rotation.y; g.add(st2); }
  };
  layer(1.25, 0.75, 0.38, gcPink); layer(0.85, 0.6, 1.05, gcCream);
  // frosting drips + berries only on the part that is left
  for (let i = 0; i < 14; i++) { const a = st + (i + 0.5) / 14 * th; const d = mesh(new THREE.SphereGeometry(0.16, 8, 6), gcCream); d.position.set(Math.sin(a) * 1.22, 0.7 - hash(i) * 0.2, Math.cos(a) * 1.22); d.scale.set(1, 1.6, 1); g.add(d); }
  for (let i = 0; i < 6; i++) { const a = st + (i + 0.5) / 6 * th; Sp(0.15, gcBerry, Math.sin(a) * 0.62, 1.42, Math.cos(a) * 0.62, g, 10); }
  if (frac > 0.6) Sp(0.24, gcBerry, 0, 1.52, 0, g, 12);
  // lick marks: little dents of sponge colour on the front of the top layer
  for (let i = 0; i < licks; i++) { const a = Math.PI * 0.5 + (hash(i + 3) - 0.5) * 1.6; const m = mesh(new THREE.SphereGeometry(0.18, 8, 6), gcSponge); m.position.set(Math.sin(a) * 0.86, 0.85 + hash(i + 9) * 0.35, Math.cos(a) * 0.86); m.scale.set(1, 0.7, 0.45); g.add(m); }
  Cy(1.55, 1.55, 0.08, M('#ffffff', { roughness: 0.2 }), 0, 0.02, 0, g, 40);   // plate
  scene.add(g); g.visible = false; return g;
}
const gcCakes = { full: gcMakeCake(1), one: gcMakeCake(1, 1), five: gcMakeCake(0.86, 4), twenty: gcMakeCake(0.5, 6), fresh: gcMakeCake(1) };
const gcSign = new THREE.Group(); scene.add(gcSign); { B(0.1, 1.3, 0.1, M('#8d6e63'), 0, 0.65, 0, gcSign); const sp = textSprite("DON'T TOUCH", { w: 2.8, color: '#c62828', bg: '#fff59d' }); sp.visible = true; sp.scale.set(2.8, 1.4, 1); sp.position.y = 1.9; gcSign.add(sp); }
const gcN = {}; for (const n of ['1', '5', '20']) gcN[n] = textSprite(n, { w: n.length > 1 ? 3.6 : 2.6, color: '#ffe14d', bg: null, font: 'bold 190px DejaVu Sans, sans-serif', stroke: '#c62828' });
const gcGran = textSprite('FOR GRANDMA', { w: 3.4, color: '#ad1457', bg: '#fce4ec' });
// frosting blobs: one on Tank's nose, a mask of them on John's face, one on John's finger
const gcBlob = (r = 0.2) => { const g = new THREE.Group(); Sp(r, gcCream, 0, 0, 0, g, 10); Sp(r * 0.7, gcCream, r * 0.6, r * 0.3, 0, g, 8); Sp(r * 0.6, gcPink, -r * 0.5, r * 0.4, r * 0.2, g, 8); g.visible = false; return g; };
const gcNose = gcBlob(0.34); tank.userData.neck.add(gcNose); gcNose.position.set(0.05, 0.2, 1.7);
const gcFace = new THREE.Group(); jon.userData.head.add(gcFace); gcFace.visible = false;
[[-0.32, -0.12], [0.3, -0.18], [0, -0.32], [-0.1, 0.05], [0.25, 0.12], [-0.38, 0.18]].forEach(([x, y], i) => { const b = gcBlob(0.13 + hash(i) * 0.06); b.visible = true; b.position.set(x, y, 0.6); gcFace.add(b); });
const gcFinger = gcBlob(0.18); scene.add(gcFinger);
const GCPROPS = [...Object.values(gcCakes), gcSign, ...Object.values(gcN), gcGran, gcFinger];
function resetR() { GCPROPS.forEach(o => { o.visible = false; }); lbMom.visible = false; gcNose.visible = false; gcFace.visible = false; jon.userData.body.rotation.x = 0; }
// stage
const GJ = [-4.8, -2.2], GJL = [-0.4, -6.1], GM = [5.4, -1.2], GT = [6.6, 2.6];
const gcCake = (k) => { const c = gcCakes[k]; c.visible = true; c.position.set(LBL.x + GC.x, GC.y, LBL.z + GC.z); c.scale.setScalar(1.25); return c; };
const gcNum = (n, t, t0 = 0.05) => { const sp = gcN[n]; const k = pop(t, t0); sp.visible = t >= t0; sp.scale.set((n.length > 1 ? 3.6 : 2.6) * k * 1.4, (n.length > 1 ? 1.8 : 1.3) * k * 1.4, 1); sp.position.set(LBL.x + GC.x + 2.0, 6.6, LBL.z + GC.z + 0.6); };
function gcStage(T, { cake = 'full', j = null, m = null, k = null, jPos = GJ, jry = 1.15, sign = true } = {}) {
  lbEnv(LBL); gcCake(cake);
  if (sign) { gcSign.visible = true; gcSign.position.set(LBL.x + GC.x + 0.25, GC.y + 1.75, LBL.z + GC.z - 0.2); }
  if (j) { lbPut(jon, LBL, jPos[0], jPos[1], jry); animJon(jon, T, j); } else jon.visible = false;
  if (m) { lbPut(lbMom, LBL, GM[0], GM[1], -0.95); animRbx(lbMom, T, m); }
  if (k) { lbPut(tank, LBL, GT[0], GT[1], -0.55); animTank(tank, T, k); } else tank.visible = false;
}
const gcWide = (z = 19) => lbCam(LBL, 0.5, 8.0, z, 0.3, 2.8, -2.2, 46);
const gcCakeCam = (fov = 34) => lbCam(LBL, 0.0, 5.2, 4.6, 0.0, 2.9, -3.0, fov);
const gcFaceCam = (p, ry, y = 4.7, dist = 7.8, fov = 34) => lbCam(LBL, p[0] + Math.sin(ry) * dist, y + 0.35, p[1] + Math.cos(ry) * dist, p[0], y, p[1], fov);
const gcMomFace = (fov = 32) => gcFaceCam(GM, -0.95, 4.7, 7.8, fov);
const gcTankFace = (fov = 32) => lbCam(LBL, GT[0] - 5.4, 4.5, GT[1] + 9.2, GT[0] - 0.8, 3.7, GT[1] + 1.4, fov);

const SHOTSGC = {
  gc_hook(t, T) { gcStage(T, { k: { expr: 'meh' } }); gcGran.visible = true; gcGran.position.set(LBL.x + GC.x, 7.1, LBL.z + GC.z + 0.4); gcGran.scale.set(2.8, 1.4, 1);
    return { wide: lbCam(LBL, 0.0, 6.4, 8.6, 0.0, 4.7, -3.0, 40), close: lbCam(LBL, 0.0, 5.6, 6.0, 0.0, 4.4, -3.0, 40) }; },
  gc_mom(t, T) { gcStage(T, { m: { expr: 'angry', talk: 1, point: 1 }, j: { expr: 'happy' }, k: { expr: 'meh' } });
    return { wide: gcWide(), close: gcMomFace(30) }; },
  gc_never(t, T) { gcStage(T, { m: { expr: 'sus' }, j: { expr: 'proud', talk: 1 }, k: { expr: 'meh' } });
    return { wide: gcFaceCam(GJ, 1.15, 4.7, 9, 36), close: gcFaceCam(GJ, 1.15, 4.7, 7.6, 32) }; },
  gc_one(t, T) { gcStage(T, { cake: t > 0.35 ? 'one' : 'full', j: { expr: 'tongue' }, jPos: GJL, jry: 0, sign: false, k: { expr: 'shocked' } }); jon.userData.body.rotation.x = 0.4 * ease(t / 0.3); gcNum('1', t);
    return { wide: lbCam(LBL, 1.0, 6.0, 8.5, 0.2, 4.0, -4.0, 42), close: lbCam(LBL, 0.3, 6.4, 2.4, -0.3, 4.8, -5.6, 36) }; },
  gc_five(t, T) { gcStage(T, { cake: 'five', j: { expr: 'tongue', talk: 1 }, jPos: GJL, jry: 0, sign: false, k: { expr: 'shocked' } }); jon.userData.body.rotation.x = 0.4 + Math.sin(T * 14) * 0.08; gcNum('5', t);
    return { wide: lbCam(LBL, 1.0, 6.0, 8.5, 0.2, 4.0, -4.0, 42), close: lbCam(LBL, 0.3, 6.4, 2.4, -0.3, 4.8, -5.6, 36) }; },
  gc_twenty(t, T) { gcStage(T, { cake: 'twenty', j: { expr: 'tongue' }, jPos: GJL, jry: 0, sign: false, k: { expr: 'scared' } }); jon.userData.body.rotation.x = 0.25; gcNum('20', t);
    return { wide: lbCam(LBL, 1.0, 6.0, 8.5, 0.2, 4.0, -4.0, 42), close: lbCam(LBL, 0.3, 6.4, 2.4, -0.3, 4.8, -5.6, 36) }; },
  gc_idea(t, T) { gcStage(T, { cake: 'twenty', j: { expr: 'evil', look: -0.4 }, jry: 1.4, k: { expr: 'happyclosed' } });
    return { wide: gcFaceCam(GJ, 1.15, 4.7, 9, 36), close: gcFaceCam(GJ, 1.15, 4.7, 7.2, 30) }; },
  gc_smear(t, T, d) { gcStage(T, { cake: 'twenty', j: { expr: 'evil', point: 1 }, jPos: [GT[0] + 1.9, GT[1] + 2.9], jry: -1.2, k: { expr: 'happyclosed' } });
    const k = clamp01(t / (d * 0.55)); if (k < 1) { jon.updateMatrixWorld(true); const hp = jon.userData.armR.localToWorld(V(0, -1.9, 0.2)); gcFinger.visible = true; gcFinger.position.copy(hp); } else gcNose.visible = true;
    return { wide: lbCam(LBL, GT[0] + 0.2, 5.8, GT[1] + 17, GT[0] + 0.2, 3.8, GT[1] + 1.6, 46), close: gcTankFace(30) }; },
  gc_blame(t, T) { gcStage(T, { cake: 'twenty', j: { expr: 'shocked', talk: 1, point: 1 }, jry: 1.45, k: { expr: 'happyclosed' } }); gcNose.visible = true; gcFace.visible = true;
    return { wide: gcWide(), close: gcFaceCam(GJ, 1.15, 4.7, 7.6, 32) }; },
  gc_tank(t, T) { gcStage(T, { cake: 'twenty', m: { expr: 'angry', talk: t < 0.6 ? 1 : 0, point: 1 }, j: { expr: 'smug' }, k: { expr: t < 0.6 ? 'shocked' : 'sus' } }); gcNose.visible = true; gcFace.visible = true; lbMom.rotation.y = -0.55;
    return { wide: gcTankFace(28), close: gcMomFace(26) }; },   // cam: [close, wide] = Mom yells, then the silent beat on Tank
  gc_beat(t, T) { gcStage(T, { cake: 'twenty', m: { expr: 'angry' }, j: { expr: 'worried' }, k: { expr: 'sus' } }); gcNose.visible = true; gcFace.visible = true;
    return { wide: gcTankFace(32), close: gcTankFace(26) }; },
  gc_like(t, T, d) { const k = t / d; gcStage(T, { cake: 'twenty', m: { expr: k > 0.45 ? 'shocked' : 'angry' }, j: { expr: k > 0.45 ? 'dizzy' : 'smug' }, k: { expr: 'meh', talk: k < 0.45 ? 1 : 0 } }); gcNose.visible = true; gcFace.visible = true;
    if (k > 0.45) lbMom.rotation.y = -1.3;
    return k < 0.45 ? { wide: gcTankFace(30), close: gcTankFace(26) } : { wide: gcFaceCam(GJ, 1.15, 4.7, 7.6, 32), close: gcFaceCam(GJ, 1.15, 4.6, 6.6, 28) }; },
  gc_end(t, T) { gcStage(T, { cake: 'fresh', sign: false, j: { expr: 'love' }, jPos: GJL, jry: 0, k: { expr: 'meh', talk: 1 } }); jon.userData.body.rotation.x = 0.15; gcGran.visible = true; gcGran.position.set(LBL.x + GC.x + 2.2, 4.6, LBL.z + GC.z + 0.6); gcGran.scale.set(2.8, 1.4, 1);
    return { wide: gcWide(17), close: lbCam(LBL, 0.6, 6.0, 7.0, 0.0, 4.6, -4.2, 38) }; },
};
