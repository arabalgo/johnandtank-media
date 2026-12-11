// ===== JOHN & TANK: the rich neighbour's dog "Princess" (standalone Short, 7-beat formula). Two front yards on one street.
const NX = 400; const N = (x, y, z) => V(NX + x, y, z);
const NW = new THREE.Group(); scene.add(NW);
const ng = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), MAT.grass); ng.rotation.x = -Math.PI / 2; ng.position.set(NX, 0.01, 0); ng.receiveShadow = true; NW.add(ng);
const road = new THREE.Mesh(new THREE.PlaneGeometry(220, 12), MAT.road); road.rotation.x = -Math.PI / 2; road.position.set(NX, 0.03, 20); NW.add(road);
const ourHouse = makeHouse({ x: NX - 16, z: -16, w: 12, d: 10, wall: '#9fc5e8', roof: '#5b4b49', parent: NW, sc: 1.6 });
const mansion = makeHouse({ x: NX + 18, z: -18, w: 18, d: 12, h: 9, tex: 'stone', roof: '#2b2b2b', trim: '#ffd54f', door: '#ffd54f', garage: true, parent: NW, sc: 1.8 });
for (let i = -3; i <= 3; i++) B(0.3, 2.2, 0.3, M('#ffffff'), NX, 1.1, -10 + i * 3, NW);   // white picket fence between the yards
B(0.2, 0.3, 18, M('#ffffff'), NX, 1.8, -10, NW); B(0.2, 0.3, 18, M('#ffffff'), NX, 0.9, -10, NW);
[[-34, -6], [-28, 6], [34, 2], [40, -8], [-40, -20], [44, 10]].forEach(([x, z], i) => makeTree(NX + x, z, i % 2 ? 'pine' : 'round', 1.4, NW));
const fetchTree = makeTree(NX + 30, -2, 'round', 1.2, NW);
// cast
const chad = makeRbx({ skin: '#f2c49b', shirt: '#ffc107', shirtStyle: 'tee', pants: '#ffc107', shoes: '#ffffff', hair: '#f5d76e', hairStyle: 'spiky', sleeves: 'long', face: { glasses: true } }); scene.add(chad);
const princess = makeTank({ fur: '#f3ece0', white: '#ffffff', collar: '#ff4fa3', spike: '#ffd54f', scale: 0.55 }); scene.add(princess);
const ball = Sp(0.45, M('#c6ff00', { roughness: 0.6 }), 0, 0, 0, scene, 16);
const tutu = mesh(new THREE.TorusGeometry(1.9, 0.55, 10, 28), M('#ff8fc8', { roughness: 0.7 })); tutu.position.set(0, 2.2, -0.8); tutu.visible = false; tank.add(tutu);
const rope = Cy(0.12, 0.12, 1, M('#c8a165'), 0, 0, 0, scene, 8);
const suitcase = new THREE.Group(); scene.add(suitcase); B(1.4, 1.0, 0.5, M('#6d4c41'), 0, 0, 0, suitcase); B(0.5, 0.15, 0.15, M('#212121'), 0, 0.6, 0, suitcase);
const heart = textSprite('★', { w: 1.6, color: '#ffc107' });
function resetC() { NW.visible = true; [chad, princess].forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); }); princess.scale.setScalar(0.55);
  ball.visible = false; tutu.visible = false; rope.visible = false; suitcase.visible = false; heart.visible = false; fetchTree.position.set(NX + 30, 0, -2); fetchTree.rotation.set(0, 0, 0); mansion.position.set(NX + 18, 0, -18); }
const TP = [-3.2, 2], PP = [3.2, 2.4], JP = [-6.8, 0.2], CP = [6.8, 0.4];
function lineup(T, o = {}) { at(tank, NX + TP[0], TP[1], 0.45); animTank(tank, T, o.tank || { expr: 'smug' }); at(princess, NX + PP[0], PP[1], -0.45); animTank(princess, T, o.prin || { expr: 'smug' });
  at(jon, NX + JP[0], JP[1], 0.4); animJon(jon, T, o.jon || { expr: 'happy' }); at(chad, NX + CP[0], CP[1], -0.4); animRbx(chad, T, o.chad || { expr: 'smug' }); }
const yardWide = () => rig(N(0, 5.8, 27), N(0, 3.4, 0), 46);
const prinFace = (fov = 34) => rig(N(PP[0] - 1.8, 2.8, PP[1] + 11), N(PP[0], 1.9, PP[1]), fov);
const tankFace = (fov = 32) => rig(N(TP[0] + 1.8, 3.8, TP[1] + 12.4), N(TP[0], 3.0, TP[1]), fov);

const SHOTSN = {
  // 1 HOOK
  n_hook(t, T) { lineup(T, { tank: { expr: 'angry' }, prin: { expr: 'smug' }, chad: { expr: 'smug', point: 1, talk: 1 } });
    return { wide: yardWide(), close: rig(N(0, 2.2, 15), N(0, 2.6, 2), 46) }; },
  // 2 PROOF GAG
  n_prin(t, T) { lineup(T, { prin: { expr: 'smug', talk: 0 } }); return { wide: prinFace(34), close: prinFace(28) }; },
  n_potato(t, T) { lineup(T, { chad: { expr: 'laugh', talk: 1, point: 1 }, tank: { expr: 'angry' } }); return { wide: rig(N(CP[0] - 2.6, 5.2, CP[1] + 7.5), N(CP[0], 4.6, CP[1]), 38), close: rig(N(CP[0] - 2.2, 5.2, CP[1] + 6.4), N(CP[0], 4.8, CP[1]), 34) }; },
  // 3 ESCALATION: fetch, tricks, beauty
  n_fetch1(t, T, d) { const k = clamp01(t / d); lineup(T); at(princess, NX + 12 - k * 8, 2.4, -Math.PI / 2); animTank(princess, T, { expr: 'happy', run: 1 });
    ball.visible = true; ball.position.set(princess.position.x - 1.9, 1.0, princess.position.z); return { wide: yardWide(), close: yardWide() }; },
  n_fetch2(t, T, d) { const k = clamp01(t / d); lineup(T, { prin: { expr: 'shocked' }, chad: { expr: 'shocked' } }); const z = -6 + k * 10; at(tank, NX - 3, z, 0); animTank(tank, T, { expr: 'smug', run: 1 });
    fetchTree.position.set(NX - 3, 2.9, z + 4.4); fetchTree.rotation.set(0, 0, Math.PI / 2); return { wide: rig(N(-2, 5.4, 24), N(-3, 3.4, z), 50), close: rig(N(-1.6, 4.2, z + 15), N(-3, 3.2, z + 2), 44) }; },
  n_roll(t, T, d) { lineup(T, { prin: { expr: 'happy' }, chad: { expr: 'happy', cheer: 1 } }); princess.rotation.z = clamp01(t / (d * 0.8)) * Math.PI * 2; princess.position.y = Math.sin(clamp01(t / (d * 0.8)) * Math.PI) * 0.8;
    return { wide: prinFace(36), close: prinFace(32) }; },
  n_push(t, T) { lineup(T, { prin: { expr: 'shocked' }, chad: { expr: 'shocked' } }); at(tank, NX + TP[0], TP[1], 0.45); animTank(tank, T, { expr: 'smug' }); tank.position.y = -Math.abs(Math.sin(T * 6)) * 0.5;
    at(jon, NX + TP[0] - 0.3, TP[1] - 1.2, 0.45); jon.position.y = 2.7 + tank.position.y; animJon(jon, T, { expr: 'laugh', sit: 1, cheer: 1 });
    const r = rig(N(-1.6, 5.4, 17), N(-3.2, 3.8, 1.5), 44); return { wide: r, close: r }; },
  n_tutu(t, T) { lineup(T, { tank: { expr: 'shocked' }, chad: { expr: 'laugh', talk: 1 }, prin: { expr: 'laugh' } }); tutu.visible = true;
    return { wide: yardWide(), close: tankFace(34) }; },
  // 4 ROAST
  n_roast(t, T) { lineup(T, { tank: { expr: 'angry', talk: 1 } }); tutu.visible = true; jon.visible = false; return { wide: tankFace(34), close: tankFace(30) }; },
  // 5 SET-PIECE
  n_tug(t, T) { lineup(T, { tank: { expr: 'angry' }, prin: { expr: 'angry' }, chad: { expr: 'angry' } }); at(tank, NX - 6, 3, Math.PI / 2); animTank(tank, T, { expr: 'angry', walk: 0.4 });
    at(princess, NX + 3, 3, -Math.PI / 2); animTank(princess, T, { expr: 'angry' }); at(chad, NX + 6.5, 3, -Math.PI / 2); animRbx(chad, T, { expr: 'angry', point: 1 });
    rope.visible = true; rope.position.set(NX - 0.4, 2.0, 3); rope.scale.set(1, 8.4, 1); rope.rotation.set(0, 0, Math.PI / 2);
    const r = rig(N(0, 4.6, 19), N(0, 2.8, 3), 46); return { wide: r, close: r }; },
  n_slide(t, T, d) { const k = ease(clamp01(t / d)); at(tank, NX - 6 - k * 3, 3, Math.PI / 2); animTank(tank, T, { expr: 'angry', walk: 1 }); at(princess, NX + 3 - k * 6, 3, -Math.PI / 2); animTank(princess, T, { expr: 'shocked' });
    at(chad, NX + 6.5 - k * 6, 3, -Math.PI / 2); animRbx(chad, T, { expr: 'scared', scare: 1 }); mansion.position.set(NX + 18 - k * 10, 0, -18 + k * 30);
    rope.visible = true; rope.position.set(NX - 0.4 - k * 4.5, 2.0, 3); rope.scale.set(1, 8.4, 1); rope.rotation.set(0, 0, Math.PI / 2); jon.visible = false;
    return { wide: rig(N(-18, 9, 44), N(4, 6, -6), 54), close: rig(N(-18, 9, 44), N(4, 6, -6), 54) }; },
  n_prinsad(t, T) { lineup(T); at(tank, NX - 6, 3, Math.PI / 2); animTank(tank, T, { expr: 'angry', walk: 0.4 }); at(princess, NX + 3, 3, -Math.PI / 2 + 0.5); animTank(princess, T, { expr: 'sad' });
    at(chad, NX + 6.5, 3, -Math.PI / 2); animRbx(chad, T, { expr: 'angry', point: 1, talk: 1 }); jon.visible = false;
    rope.visible = true; rope.position.set(NX - 0.4, 2.0, 3); rope.scale.set(1, 8.4, 1); rope.rotation.set(0, 0, Math.PI / 2);
    const r = rig(N(-4.2, 2.3, 8.4), N(1.8, 1.7, 3), 30); return { wide: r, close: r }; },
  // 6 TWIST
  n_moveout(t, T, d) { const k = clamp01(t / d); at(chad, NX + 6 + k * 4, 4 + k * 10, 0.5); animRbx(chad, T, { expr: 'sad', walk: 1 }); suitcase.visible = true; suitcase.position.set(chad.position.x + 1.3, 1.6, chad.position.z);
    at(jon, NX - 8, 2, 0.6); animJon(jon, T, { expr: 'laugh', wave: 1 }); at(tank, NX - 4, 3, 0.6); animTank(tank, T, { expr: 'smug' });
    return { wide: rig(N(0, 5.4, 26), N(4, 3.6, 8), 48), close: rig(N(4, 5.0, 24), N(NX ? 8 : 8, 4.4, 10), 40) }; },
  n_stay(t, T) { jon.visible = false; at(tank, NX - 2.4, 3, 0.35); animTank(tank, T, { expr: 'meh' }); at(princess, NX + 2.2, 3.6, -0.5); animTank(princess, T, { expr: 'happy' });
    heart.visible = false; heart.position.set(NX + 2.0, 4.0 + Math.sin(T * 4) * 0.2, 3.6);
    return { wide: rig(N(0, 3.6, 15), N(0, 2.4, 3), 40), close: rig(N(1.6, 2.6, 10.5), N(2.2, 1.9, 3.6), 32) }; },
  n_gf(t, T) { at(jon, NX - 7, 4, 0.7); animJon(jon, T, { expr: 'laugh', talk: 1, point: 1 }); at(tank, NX - 2.4, 3, 0.35); animTank(tank, T, { expr: 'shocked' }); at(princess, NX + 2.2, 3.6, -0.5); animTank(princess, T, { expr: 'happy' });
    return { wide: rig(N(-4, 5.4, 15), N(-5, 4.4, 4), 42), close: rig(N(-5.4, 5.2, 11), N(-7, 4.8, 4), 36) }; },
  n_end(t, T) { jon.visible = false; at(tank, NX - 2.4, 3, 0.1); animTank(tank, T, { expr: 'smug', talk: 1 }); at(princess, NX + 2.2, 3.6, -0.5); animTank(princess, T, { expr: 'happy' });
    heart.visible = false; heart.position.set(NX + 2.0, 4.0 + Math.sin(T * 4) * 0.2, 3.6);
    return { wide: rig(N(-1.2, 3.8, 15.4), N(-1.4, 3.0, 3), 36), close: rig(N(-2.0, 3.8, 15.2), N(-2.4, 3.1, 3), 32) }; },
  n_gym(t, T) { jon.visible = false; at(tank, NX - 2.4, 3, 0.35); animTank(tank, T, { expr: 'smug' }); tank.position.y = -Math.abs(Math.sin(T * 5)) * 0.5;
    at(princess, NX + 2.2, 3.6, -0.5); animTank(princess, T, { expr: 'happy' }); princess.position.y = -Math.abs(Math.sin(T * 5 + 1)) * 0.3;
    heart.visible = false; heart.position.set(NX + 0, 5.6 + Math.sin(T * 4) * 0.2, 3.4);
    return { wide: rig(N(0, 3.8, 15), N(0, 2.6, 3), 40), close: rig(N(0, 3.8, 15), N(0, 2.6, 3), 40) }; },
};
