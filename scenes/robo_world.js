// ===== JOHN & TANK: "My human got a ROBOT dog to replace me!" — Bobo's main street; one night beat.
const RZ = 4; const RW = (x, y, z) => V(x, y, RZ + z);
// Robo Dog: a silver Tank with a glowing visor and an antenna
const robo = makeTank({ fur: '#9eaab3', white: '#dfe6ea', collar: '#00b8d4', spike: '#00e5ff', scale: 0.62 }); scene.add(robo);
{ const h = robo.userData.head; const glow = M('#00e5ff', { emissive: '#00e5ff', emissiveIntensity: 1.2 });
  B(2.0, 0.42, 0.12, M('#102027'), 0, 0.22, 0.98, h); B(1.6, 0.16, 0.14, glow, 0, 0.22, 1.0, h);
  Cy(0.05, 0.05, 1.0, M('#607d8b'), 0.6, 1.4, 0, h, 8); Sp(0.16, M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 1 }), 0.6, 1.95, 0, h, 10); }
const jets = new THREE.Group(); robo.add(jets); for (const s of [-1, 1]) { const f = mesh(new THREE.ConeGeometry(0.35, 1.4, 10), M('#ffab00', { emissive: '#ff6d00', emissiveIntensity: 1.2, transparent: true, opacity: 0.85 })); f.rotation.x = Math.PI; f.position.set(s * 1.0, 0.2, 0); jets.add(f); }
const lasers = new THREE.Group(); scene.add(lasers); for (const s of [-1, 1]) { const l = Cy(0.06, 0.06, 1, M('#ff1744', { emissive: '#ff1744', emissiveIntensity: 2 }), s * 0.35, 0, 0, lasers, 8); l.rotation.x = Math.PI / 2; l.position.z = 0.5; }
const pbowl = new THREE.Group(); scene.add(pbowl); { Cy(0.9, 0.6, 0.6, M('#e53935'), 0, 0.3, 0, pbowl, 18); for (let i = 0; i < 14; i++) Sp(0.2, M('#fff8e1'), Math.sin(i * 1.7) * 0.55, 0.65 + (i % 3) * 0.12, Math.cos(i * 1.7) * 0.55, pbowl, 8); }
const pops = new THREE.Group(); scene.add(pops); for (let i = 0; i < 12; i++) Sp(0.18, M('#fffde7'), 0, 0, 0, pops, 8);
const rball = Sp(0.45, M('#ff7043', { roughness: 0.5 }), 0, 0, 0, scene, 16);
const bee = new THREE.Group(); scene.add(bee); { Sp(0.22, M('#fdd835'), 0, 0, 0, bee, 10); B(0.46, 0.08, 0.1, M('#212121'), 0, 0, 0.12, bee); for (const s of [-1, 1]) B(0.3, 0.02, 0.2, M('#e3f2fd', { transparent: true, opacity: 0.7 }), s * 0.22, 0.2, 0, bee); }
const rpaper = B(1.0, 0.05, 1.3, M('#fafafa'), 0, 0, 0, scene);
const aplus = textSprite('A+', { w: 2.0, color: '#2e7d32', font: 'bold 150px DejaVu Sans, sans-serif' });
const oneDog = textSprite('ONLY ONE DOG!', { w: 2.4, color: '#c62828' });
const cans = new THREE.Group(); scene.add(cans); for (let i = 0; i < 3; i++) { const c = new THREE.Group(); cans.add(c); Cy(0.7, 0.6, 1.8, M('#558b2f'), 0, 0.9, 0, c, 14); Cy(0.78, 0.78, 0.14, M('#33691e'), 0, 1.86, 0, c, 14); c.position.set(i * 1.7, 0, 0); }
const rbike = new THREE.Group(); scene.add(rbike); { for (const s of [-1, 1]) { const w = mesh(new THREE.TorusGeometry(0.75, 0.1, 8, 20), M('#212121')); w.position.set(s * 1.2, 0.75, 0); rbike.add(w); }
  B(2.4, 0.14, 0.14, M('#1e88e5'), 0, 1.3, 0, rbike); B(0.14, 1.0, 0.14, M('#1e88e5'), 0.9, 1.6, 0, rbike); B(0.9, 0.12, 0.12, M('#424242'), 0.9, 2.1, 0, rbike); }
const shades = new THREE.Group(); { const k = M('#111111', { roughness: 0.2 }); B(0.8, 0.42, 0.1, k, -0.5, 0.25, 1.0, shades); B(0.8, 0.42, 0.1, k, 0.5, 0.25, 1.0, shades); B(0.3, 0.08, 0.08, k, 0, 0.3, 1.0, shades); }
const rmom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(rmom);
const RPROPS = [robo, lasers, pbowl, pops, rball, bee, rpaper, aplus, oneDog, cans, rbike, rmom, shades];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  RPROPS.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); }); jets.visible = false; robo.scale.setScalar(0.62);
  cans.children.forEach((c, i) => { c.rotation.set(0, 0, 0); c.position.set(i * 1.7, 0, 0); }); if (rpaper.parent !== scene) scene.add(rpaper); if (shades.parent) shades.parent.remove(shades);
  parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: RZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
function rnight() { env({ x: 0, z: RZ, sunC: '#9fa8da', sunI: 1.5, hemiI: 0.85, exp: 1.0, top: '#0d1b3e', mid: '#283c6e', bot: '#4a5a8a', fog: '#26345a', fogN: 70, fogF: 360, sunOff: [30, 30, 20] }); }
const rput = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, RZ + z); o.rotation.set(0, ry, 0); return o; };
const RJ = [0, 0], RT = [3.6, 1.2], RR = [-3.0, 1.6], RM = [-5.6, -1.0];
const rWide = () => rig(RW(0.2, 6.2, 24), RW(0, 3.4, 0), 48);
const rJonFace = (fov = 36) => rig(RW(0.6, 5.0, 8.6), RW(0, 4.7, 0), fov);
const rTankFace = (fov = 32) => rig(RW(RT[0], 3.8, RT[1] + 12.8), RW(RT[0], 3.1, RT[1]), fov);
const rRoboFace = (fov = 30) => rig(RW(RR[0] + 0.6, 3.0, RR[1] + 10), RW(RR[0], 2.4, RR[1]), fov);
const rMomFace = () => rig(RW(RM[0] + 1.0, 5.8, RM[1] + 8.5), RW(RM[0], 5.2, RM[1]), 36);
function trio(T, jo, to, ro) { rput(jon, RJ[0], RJ[1], 0); animJon(jon, T, jo); rput(tank, RT[0], RT[1], -0.3); animTank(tank, T, to); rput(robo, RR[0], RR[1], 0.3); animTank(robo, T, ro); }

const SHOTSR2 = {
  // 1 HOOK + RULE
  r_hook(t, T) { trio(T, { expr: 'happy', cheer: 1 }, { expr: 'shocked' }, { expr: 'smug' }); rput(rmom, RM[0], RM[1], 0.45); animRbx(rmom, T, { expr: 'happy', talk: 1 });
    return { wide: rWide(), close: rTankFace(36) }; },
  r_rule(t, T) { trio(T, { expr: 'shocked' }, { expr: 'shocked' }, { expr: 'smug' }); rput(rmom, RM[0], RM[1], 0.45); animRbx(rmom, T, { expr: 'meh', point: 1, talk: 1 });
    oneDog.visible = true; oneDog.position.copy(RW(RM[0], 7.4, RM[1] + 0.4)); const r = rig(RW(RM[0] + 1.0, 6.4, RM[1] + 9.5), RW(RM[0], 6.0, RM[1]), 38); return { wide: r, close: r }; },
  r_robo(t, T) { trio(T, { expr: 'meh' }, { expr: 'angry' }, { expr: 'smug', talk: 1 }); return { wide: rRoboFace(34), close: rRoboFace(30) }; },
  r_plant(t, T) { trio(T, { expr: 'happy' }, { expr: 'smug', talk: 1 }, { expr: 'smug' }); return { wide: rTankFace(36), close: rTankFace(32) }; },
  // 2 ROUNDS
  r_fetch(t, T, d) { const k = clamp01(t / d); rput(jon, 0, 4, 0.3); animJon(jon, T, { expr: 'happy', point: 1 }); rput(tank, -1 + k * 4, -2 - k * 6, Math.PI * 0.9); animTank(tank, T, { expr: 'angry', run: 1 });
    rput(robo, -4 + k * 6, -3 - k * 10, Math.PI * 0.9, 2.5 + Math.sin(k * Math.PI) * 4); animTank(robo, T, { expr: 'smug', run: 1 }); jets.visible = true;
    rball.visible = true; rball.position.copy(RW(-1 + k * 5, 2 + Math.sin(k * Math.PI) * 8, -2 - k * 14));
    return { wide: rig(RW(1.5, 6.5, 16), RW(0, 4, -6), 52), close: rig(RW(1.5, 6.5, 16), RW(0, 4, -6), 52) }; },
  r_bee(t, T) { rput(tank, RT[0], RT[1], -0.3); animTank(tank, T, { expr: 'scared' }); bee.visible = true; bee.position.copy(RW(RT[0] - 0.45 + Math.sin(T * 9) * 0.15, 3.2 + Math.sin(T * 13) * 0.08, RT[1] + 2.7));
    rput(robo, RR[0] + 1.0, RR[1] - 1.5, 0.4); animTank(robo, T, { expr: 'smug' }); rball.visible = true; rball.position.copy(RW(RR[0] + 1.35, 1.7, RR[1] - 0.2));
    return { wide: rig(RW(1.4, 4.8, 15), RW(0.6, 3.0, 0.5), 42), close: rTankFace(30) }; },
  r_hw(t, T) { trio(T, { expr: 'happy', cheer: 1 }, { expr: 'happy' }, { expr: 'smug' }); aplus.visible = true; aplus.position.copy(RW(RR[0], 5.0 + Math.sin(T * 3) * 0.15, RR[1]));
    const h = tank.userData.head; h.add(rpaper); rpaper.visible = true; rpaper.scale.setScalar(1.3); rpaper.position.set(0.35, -0.62, 1.15); rpaper.rotation.set(0.15, 0.2, 0.15);
    return { wide: rWide(), close: rig(RW(0.4, 4.6, 14), RW(0.3, 3.4, 1), 44) }; },
  r_robo2(t, T) { trio(T, { expr: 'meh' }, { expr: 'angry' }, { expr: 'smug', talk: 1 }); return { wide: rRoboFace(32), close: rRoboFace(28) }; },
  r_laser(t, T) { trio(T, { expr: 'shocked', cheer: 1 }, { expr: 'shocked' }, { expr: 'angry' }); rput(pbowl, RR[0] + 0.4, RR[1] + 3.6, 0);
    lasers.visible = Math.floor(T * 8) % 3 !== 0; lasers.position.copy(RW(RR[0] + 0.05, 2.75, RR[1] + 1.4)); lasers.lookAt(RW(RR[0] + 0.4, 0.8, RR[1] + 3.6)); lasers.scale.set(1, 1, 2.6);
    pops.visible = true; pops.children.forEach((p, i) => { const ph = (T * 1.6 + i / 12) % 1; p.position.copy(RW(RR[0] + 0.4 + Math.sin(i * 2.3) * ph * 1.4, 0.9 + Math.sin(ph * Math.PI) * 2.4, RR[1] + 3.6 + Math.cos(i * 2.3) * ph * 1.4)); });
    return { wide: rig(RW(-1.0, 4.4, 12.5), RW(-2.2, 2.2, 2.4), 42), close: rig(RW(-1.0, 4.4, 12.5), RW(-2.2, 2.2, 2.4), 42) }; },
  r_mom(t, T) { trio(T, { expr: 'meh' }, { expr: 'angry' }, { expr: 'smug' }); rput(rmom, RM[0], RM[1], 0.45); animRbx(rmom, T, { expr: 'laugh', cheer: 1, talk: 1 }); rput(pbowl, RM[0] + 1.1, RM[1] + 0.9, 0, 3.6);
    return { wide: rWide(), close: rMomFace() }; },
  // 3 ROAST + Tank tries to be a robot
  r_roast(t, T, d) { jon.visible = false; rput(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(RW(5.0, 5.0, 15.5), RW(0.7, 4.4, 2), 40) : rig(RW(0.5, 5.2, 17.5), RW(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  r_beep(t, T) { const s = Math.floor(T * 2.5) % 2; rput(tank, 0.5 + Math.sin(T * 0.8) * 0.5, 2, s ? 0.25 : -0.25); animTank(tank, T * 0.3, { expr: 'meh', stand: 1, walk: 1 }); tank.position.y = s * 0.2;
    rput(robo, -3.2, 0.5, 0.5); animTank(robo, T, { expr: 'smug' }); return { wide: rig(RW(0.5, 4.6, 16), RW(-0.6, 3.6, 1.5), 44), close: rig(RW(0.5, 4.6, 16), RW(-0.6, 3.6, 1.5), 44) }; },
  r_trash(t, T, d) { jon.visible = false; const k = clamp01(t / (d * 0.35)); rput(cans, 4.0, 2.2, 0); rput(tank, -1.6 + k * 2.4, 1.6, 0.9); animTank(tank, T, { expr: k < 1 ? 'meh' : 'shocked', walk: k < 1 ? 1 : 0 });
    if (k >= 1) cans.children.forEach((c, i) => { const f = clamp01((t - d * 0.35) / 0.4); c.rotation.z = -f * (1.3 + i * 0.15); c.position.x = i * 1.7 + f * (0.5 + i * 0.5); });
    return { wide: rig(RW(3.2, 5.2, 18), RW(3.2, 2.4, 1.5), 50), close: rig(RW(3.2, 5.2, 18), RW(3.2, 2.4, 1.5), 50) }; },
  // 4 THE NIGHT + THE TEST
  r_night(t, T) { rnight(); trio(T, { expr: 'sad' }, { expr: 'sad' }, { expr: 'meh' }); rput(rmom, RM[0], RM[1], 0.45); animRbx(rmom, T, { expr: 'sad', talk: 1 });
    return { wide: rWide(), close: rMomFace() }; },
  r_night2(t, T) { rnight(); rput(jon, 0, 0, 0.4); animJon(jon, T, { expr: 'happyclosed', sit: 1 }); jon.position.y = 0; rput(tank, 2.6, 1.6, -0.7); animTank(tank, T, { expr: 'sad' });
    const r = rig(RW(-2.5, 4.4, 10), RW(1.2, 2.8, 0.8), 42); return { wide: r, close: r }; },
  r_bike(t, T) { tank.visible = false; robo.visible = false; rput(rbike, -2.4, 1.2, 0.3); rbike.rotation.z = Math.PI / 2 - 0.05; rbike.position.y = 0.2; rput(jon, 0, 1.0, 0.3); animJon(jon, T, { expr: 'sad', sit: 1 }); jon.position.y = 0;
    return { wide: rig(RW(0.6, 4.8, 15), RW(-0.6, 2.6, 0.8), 42), close: rig(RW(0.6, 4.4, 10), RW(0, 3.4, 1), 38) }; },
  r_robo3(t, T) { tank.visible = false; rput(jon, 0, 1.0, 0.3); animJon(jon, T, { expr: 'sad', sit: 1 }); jon.position.y = 0; rput(robo, RR[0], RR[1], 0.1); animTank(robo, T, { expr: 'meh', talk: 1 });
    return { wide: rRoboFace(34), close: rRoboFace(30) }; },
  r_lap(t, T) { rput(jon, 0, 1.0, 0.3); animJon(jon, T, { expr: 'sad', sit: 1 }); jon.position.y = 0; rput(tank, 2.9, 1.4, -0.45); animTank(tank, T, { expr: 'sad', sit: 1 });
    const r = rig(RW(1.4, 4.4, 14), RW(1.4, 3.0, 1.0), 42); return { wide: r, close: r }; },
  r_lap2(t, T) { rput(jon, 0, 1.0, -0.35); animJon(jon, T, { expr: 'happy', sit: 1, talk: 1 }); jon.position.y = 0; rput(tank, 2.9, 1.4, -0.45); animTank(tank, T, { expr: 'happyclosed', sit: 1 });
    const r = rig(RW(-3.8, 4.6, 7.0), RW(0.6, 3.6, 1.0), 40); return { wide: r, close: r }; },
  r_momstay(t, T) { rput(rmom, RM[0], RM[1], 0.45); animRbx(rmom, T, { expr: 'happy', talk: 1 }); rput(jon, 0, 1.0, 0.3); animJon(jon, T, { expr: 'happy', sit: 1 }); jon.position.y = 0;
    return { wide: rMomFace(), close: rMomFace() }; },
  // 5 BUTTON
  r_boss(t, T) { rput(tank, 1.0, 1.0, -0.2); animTank(tank, T, { expr: 'smug', sit: 1 }); rput(robo, -2.0, 2.0, 0.6); animTank(robo, T, { expr: 'happy' }); rput(pbowl, -1.2, 2.9, 0, 1.5);
    const h = tank.userData.head; h.add(shades); shades.visible = true; return { wide: rig(RW(0, 5.0, 15), RW(-0.4, 3.2, 1.2), 42), close: rig(RW(0, 5.0, 15), RW(-0.4, 3.2, 1.2), 42) }; },
  r_boss2(t, T) { rput(tank, 1.0, 1.0, -0.2); animTank(tank, T, { expr: 'smug', sit: 1 }); rput(robo, RR[0], RR[1], 0.5); animTank(robo, T, { expr: 'happy', talk: 1 }); rput(pbowl, RR[0] + 0.6, RR[1] + 1.6, 0, 1.4);
    const h = tank.userData.head; h.add(shades); shades.visible = true; return { wide: rRoboFace(34), close: rRoboFace(30) }; },
  r_end(t, T, d) { const k = (T * 0.5) % 1; rput(tank, 1.6, 3, -0.2); animTank(tank, T, { expr: 'smug', sit: 1 }); const h = tank.userData.head; h.add(shades); shades.visible = true;
    rput(robo, -4 + Math.sin(k * Math.PI * 2) * 3, -8, Math.cos(k * Math.PI * 2) > 0 ? Math.PI / 2 : -Math.PI / 2, 1.5); animTank(robo, T, { expr: 'happy', run: 1 }); jets.visible = true;
    rput(jon, -1.6, -1, 0.3); animJon(jon, T, { expr: 'laugh', point: 1 }); return { wide: rig(RW(0.6, 5.6, 20), RW(-0.8, 3.4, -2), 48), close: rig(RW(0.6, 5.6, 20), RW(-0.8, 3.4, -2), 48) }; },
  r_end2(t, T) { jon.visible = false; rput(tank, 0.5, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1 }); const h = tank.userData.head; h.add(shades); shades.visible = true;
    return { wide: rig(RW(0.5, 3.8, 14.8), RW(0.5, 3.1, 2), 34), close: rig(RW(0.5, 3.8, 14.8), RW(0.5, 3.1, 2), 32) }; },
};
