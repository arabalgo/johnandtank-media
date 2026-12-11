// ===== JOHN & TANK REACT: "Tank tries the dog agility course" — Bobo's main street.
const AGZ = 4; const AGW = (x, y, z) => V(x, y, AGZ + z);
function agRing(col) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.13, 10, 32), M(col, { roughness: 0.4 })); m.castShadow = true; g.add(m); scene.add(g); return g; }
const agHoops = ['#fdd835', '#fdd835', '#fdd835', '#fdd835', '#fdd835'].map(agRing);
const agCones = [0, 1, 2].map(i => { const g = new THREE.Group(); Cy(0.05, 0.55, 1.4, M(['#fbc02d', '#1e88e5', '#43a047'][i]), 0, 0.7, 0, g, 16); scene.add(g); return g; });
const agTunnel = new THREE.Group(); scene.add(agTunnel);
{ const t = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 4.2, 24, 1, true), M('#1e88e5', { roughness: 0.6, side: THREE.DoubleSide })); t.rotation.x = Math.PI / 2; t.castShadow = true; agTunnel.add(t);
  for (const z of [-1.4, 0, 1.4]) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.08, 6, 28), M('#0d47a1')); r.position.z = z; agTunnel.add(r); } }
const agPillar = new THREE.Group(); scene.add(agPillar);
{ Cy(0.9, 0.9, 2.6, M('#212121', { roughness: 0.5 }), 0, 1.3, 0, agPillar, 20); Cy(0.92, 0.92, 0.35, M('#e53935'), 0, 2.0, 0, agPillar, 20); }
const agPhone = new THREE.Group(); scene.add(agPhone);
{ R(0.9, 1.7, 0.1, M('#212121'), 0, 0, 0, agPhone, 0.08); B(0.78, 1.5, 0.02, M('#81d4fa', { emissive: '#81d4fa', emissiveIntensity: 0.9 }), 0, 0, 0.06, agPhone); }
const agBar = new THREE.Group(); scene.add(agBar);
{ Cy(0.08, 0.08, 4.0, M('#e53935'), 0, 1.6, 0, agBar, 8).rotation.z = Math.PI / 2; for (const x of [-2, 2]) Cy(0.1, 0.1, 1.8, M('#eeeeee'), x, 0.9, 0, agBar, 8); }
const AGPROPS = [...agHoops, ...agCones, agTunnel, agPillar, agPhone, agBar];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  jon.visible = false; tank.visible = false; AGPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  tank.scale.setScalar(0.86); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: AGZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
const agput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, AGZ + z); o.rotation.set(0, ry, 0); return o; };
// the course in the background: hoops on cones + a bar
function agCourse(z0 = -7) { agCones.forEach((c, i) => { agput(c, -3 + i * 3, z0); agput(agHoops[i], -3 + i * 3, z0, 0, 2.4); }); agput(agBar, 0, z0 - 4); }
// hoop(s) stuck around Tank's belly. stand=1: Tank upright -> rings horizontal
function agBelt(n, stand) { for (let i = 0; i < n; i++) { const h = agHoops[i]; h.visible = true; h.scale.setScalar(stand ? 1.55 : 1.9);
    if (stand) { h.position.copy(tank.position).add(V(0, 2.3 + i * 0.32, 0)); h.rotation.set(Math.PI / 2, 0, 0); }
    else { h.position.copy(tank.position).add(V(0, 1.9, -0.4 - i * 0.7)); h.rotation.set(0, tank.rotation.y, 0); } } }
const agTankSolo = (fov = 40) => rig(AGW(0.5, 4.4, 15.5), AGW(0.5, 3.4, 1.5), fov);
const agJonFace = (fov = 36) => rig(AGW(0.6, 5.0, 8.6), AGW(0, 4.7, 0), fov);
const SHOTSAG = {
  a_phone(t, T) { agput(jon, 0, 0, 0.6); animJon(jon, T, { expr: 'laugh' }); agput(tank, 3.4, 1.0, -0.6); animTank(tank, T, { expr: 'shocked', talk: 1 });
    agPhone.visible = true; agPhone.position.copy(AGW(2.5, 4.4, 1.6)); agPhone.rotation.set(0, 0.2, 0);
    return { wide: rig(AGW(1.6, 5.0, 13), AGW(1.6, 3.8, 0.6), 40), close: rig(AGW(1.8, 4.6, 11), AGW(1.6, 3.8, 0.6), 38) }; },
  a_jon(t, T) { agput(jon, 0, 0, 0.15); animJon(jon, T, { expr: 'laugh', talk: 1, point: 1 });
    return { wide: agJonFace(40), close: agJonFace(34) }; },
  a_flex(t, T) { agCourse(); agput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1, flex: 1, stand: 1 }); return { wide: agTankSolo(42), close: agTankSolo(38) }; },
  a_hoop(t, T) { agCones.forEach((c, i) => agput(c, -3 + i * 3, -7)); agput(agHoops[3], 3, -7, 0, 2.4);
    const k = Math.min(1, t / 0.45); agput(tank, 0.5, -4 + 5.5 * k, 0, Math.sin(k * Math.PI) * 2.2); animTank(tank, T, { expr: k < 1 ? 'happy' : 'shocked', jump: k < 1 ? 1 : 0 });
    if (k < 1) { agput(agHoops[0], 0.5, 0.2, 0, 2.4); agHoops[0].scale.setScalar(1.3); } else agBelt(1, 0);
    return { wide: rig(AGW(0.8, 5.0, 15), AGW(0.5, 2.6, 0.5), 44), close: rig(AGW(0.8, 4.6, 13), AGW(0.5, 2.4, 0.8), 42) }; },
  a_hoop2(t, T) { agCones.forEach((c, i) => agput(c, -3 + i * 3, -7)); agput(tank, 0.5, 1.5, 0); animTank(tank, T, { expr: 'meh', talk: 1 }); agBelt(2, 0);
    return { wide: rig(AGW(1.8, 5.0, 14.5), AGW(0.5, 2.6, 1.0), 44), close: rig(AGW(1.8, 4.8, 13.5), AGW(0.5, 2.6, 1.0), 42) }; },
  a_bar(t, T, d) { const k = Math.min(1, t / Math.max(0.01, d)); agput(agBar, 0.5, 0); const z = -4 + 7 * k; agput(tank, 0.5, z, 0); animTank(tank, T, { expr: 'meh', walk: 1 }); agBelt(2, 0);
    const hit = z > -1.2; agBar.children[0].rotation.set(hit ? 0.9 : 0, 0, Math.PI / 2); agBar.children[0].position.set(0, hit ? 0.9 : 1.6, hit ? 0.8 : 0);
    return { wide: rig(AGW(2.0, 5.0, 14.5), AGW(0.5, 2.6, 0), 44), close: rig(AGW(2.0, 5.0, 14.5), AGW(0.5, 2.6, 0), 42) }; },
  a_tunnel(t, T, d) { const z = -3 + 4 * Math.min(1, t / Math.max(0.01, d)); agput(tank, 0.5, z, 0); animTank(tank, T, { expr: 'happy', walk: 1, talk: 1 }); agBelt(2, 0);
    agput(agTunnel, 0.5, z - 0.5, 0, 2.2); agTunnel.scale.setScalar(1.1); return { wide: rig(AGW(2.0, 5.2, z + 14), AGW(0.5, 2.6, z), 44), close: rig(AGW(2.0, 5.2, z + 14), AGW(0.5, 2.6, z), 42) }; },
  a_pillar(t, T) { const k = Math.min(1, t / 0.4); agput(agPillar, 0.5, 1.0); agPillar.scale.set(1, k < 1 ? 1 : 0.14, 1);
    agput(tank, 0.5, 1.0, 0, k < 1 ? 2.6 + Math.sin(k * Math.PI) * 1.4 : 0.36); animTank(tank, T, { expr: k < 1 ? 'happy' : 'shocked', jump: k < 1 ? 1 : 0 }); agBelt(2, 0);
    return { wide: rig(AGW(0.8, 6.4, 18), AGW(0.5, 3.8, 1.0), 50), close: rig(AGW(0.8, 6.0, 16.5), AGW(0.5, 3.6, 1.0), 48) }; },
  a_broke(t, T) { agput(jon, 0, 0, 0.15); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 });
    agput(agPillar, -2.6, -3); agPillar.scale.set(1, 0.14, 1); agput(agTunnel, 2.8, -4, 0.6, 2.2); return { wide: agJonFace(42), close: agJonFace(36) }; },
  a_roast(t, T, d) { agput(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); agBelt(2, 1); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(AGW(5.0, 5.0, 15.5), AGW(0.7, 4.4, 2), 40) : rig(AGW(0.5, 5.2, 17.5), AGW(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  a_leap(t, T, d) { const k = Math.min(1, t / Math.max(0.01, d * 0.85)); agput(jon, 0, 0.5, 0.2); animJon(jon, T, { expr: 'scared', crouch: 1 });
    agput(tank, -3.6 + 7.2 * k, 0.5, Math.PI / 2, Math.sin(k * Math.PI) * 5.4); animTank(tank, T, { expr: 'laugh', laugh: 1 }); tank.rotation.set(0, Math.PI / 2, 0); agBelt(2, 0);
    agHoops.slice(0, 2).forEach((h, i) => { h.position.copy(tank.position).add(V(-0.4 - i * 0.7, 1.9, 0)); h.rotation.set(0, Math.PI / 2, 0); });
    const c = rig(AGW(0, 7.2, 22), AGW(0, 5.0, 0.5), 58); return { wide: c, close: c }; },
  a_duck(t, T) { agput(jon, 0, 0, 0.15); animJon(jon, T, { expr: 'scared', crouch: 1, talk: 1 }); return { wide: rig(AGW(0.4, 4.0, 9.5), AGW(0, 3.4, 0), 40), close: rig(AGW(0.4, 4.0, 8.5), AGW(0, 3.4, 0), 36) }; },
  a_belts(t, T) { agput(tank, 1.6, 2, -0.2); animTank(tank, T, { expr: 'smug', talk: 1, flex: 1, stand: 1 }); agBelt(5, 1);
    agput(jon, -2.6, 0.6, 0.4); animJon(jon, T, { expr: 'laugh', cheer: 1 });
    return { wide: rig(AGW(-0.4, 5.0, 17), AGW(-0.2, 3.8, 1.2), 44), close: rig(AGW(0.2, 4.8, 15), AGW(0.4, 3.8, 1.4), 42) }; },
};
