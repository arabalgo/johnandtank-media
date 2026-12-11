// ===== JOHN & TANK: "John is selling me at a yard sale!" — outdoor, on Bobo's main street (town_sets.js), golden-hour light.
const YX = 0, YZ = 52; const Y = (x, y, z) => V(YX + x, y, YZ + z);
const YD = new THREE.Group(); scene.add(YD);
// yard sale table + junk
const tblM = M('#8d6e63', { roughness: 0.8 }), clothM = M('#e3f2fd', { roughness: 0.9 });
B(7, 0.25, 2.6, clothM, YX, 2.6, YZ - 1.2, YD); for (const sx of [-3.2, 3.2]) for (const sz of [-0.9, 0.9]) B(0.25, 2.5, 0.25, tblM, YX + sx, 1.25, YZ - 1.2 + sz, YD);
const lamp = new THREE.Group(); lamp.position.set(YX - 2.4, 2.75, YZ - 1.2); YD.add(lamp); Cy(0.35, 0.45, 0.2, M('#455a64'), 0, 0.1, 0, lamp); Cy(0.08, 0.08, 1.6, M('#455a64'), 0, 0.9, 0, lamp); Cy(0.45, 0.8, 0.9, M('#ffcc80', { emissive: '#ffb74d', emissiveIntensity: 0.3 }), 0, 1.9, 0, lamp);
for (let i = 0; i < 4; i++) B(0.9, 0.22, 0.65, M(['#e53935', '#43a047', '#1e88e5', '#fdd835'][i]), YX - 0.6 + (i % 2) * 0.1, 2.85 + i * 0.22, YZ - 1.2, YD);
B(1.4, 0.9, 1.0, M('#a1887f'), YX + 2.1, 3.2, YZ - 1.3, YD);   // box of stuff
const toy = Sp(0.35, M('#ff7043'), YX + 1.0, 2.95, YZ - 0.9, YD);
// lawn sign on a stake
const stake = new THREE.Group(); stake.position.set(YX + 4.6, 0, YZ - 2.6); YD.add(stake); B(0.18, 3.2, 0.18, M('#6d4c41'), 0, 1.6, 0, stake); B(3.6, 2.0, 0.15, M('#ffffff'), 0, 3.5, 0, stake);
const signTank = textSprite('TANK $4', { w: 3.3, color: '#d32f2f' }); stake.add(signTank); signTank.position.set(0, 3.5, 0.12);
const signJohn = textSprite('JOHN 50¢', { w: 3.3, color: '#1565c0' }); stake.add(signJohn); signJohn.position.set(0, 3.5, 0.12);
// cast
const lady = makeRbx({ skin: '#e0ac69', shirt: '#7e57c2', shirtStyle: 'tee', pants: '#3e2723', hair: '#bdbdbd', hairStyle: 'bun', sleeves: 'long', face: { glasses: true, lashes: true } }); scene.add(lady);
const mailman = makeRbx({ skin: '#8d5524', shirt: '#1565c0', shirtStyle: 'suit', pants: '#0d47a1', hair: '#212121', hairStyle: 'cap', hatColor: '#0d47a1' }); scene.add(mailman);
const jmom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(jmom);
const YCAST = [lady, mailman, jmom];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  YCAST.forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); });
  signTank.visible = true; signJohn.visible = false; toy.visible = true; parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: YX, z: YZ, sunC: '#ffc27a', sunI: 3.2, hemiI: 1.0, exp: 1.05, top: '#3d6fc4', mid: '#f0b98c', bot: '#ffcf8f', fog: '#f2c9a0', fogN: 80, fogF: 380, sunOff: [26, 20, 34] });
}
const show = (o, x, z, ry = 0) => { o.visible = true; o.position.set(YX + x, 0, YZ + z); o.rotation.set(0, ry, 0); };
const TP = [3.4, 1.2], JP = [-0.6, -3.3];   // Tank next to the sign, John behind the table
const yWide = () => rig(Y(1.2, 6.4, 25), Y(1.2, 3.6, -1), 46);
const tankF = (x, z, fov = 32) => rig(Y(x, 3.8, z + 12.8), Y(x, 3.1, z), fov);
const jonF = () => rig(Y(JP[0] + 0.5, 5.0, JP[1] + 9), Y(JP[0], 4.7, JP[1]), 36);
function base(T, jo = { expr: 'happy', cheer: 1 }, to = { expr: 'meh' }) { show(jon, JP[0], JP[1], 0); animJon(jon, T, jo); jon.position.y = 0; at(tank, YX + TP[0], YZ + TP[1], -0.25); animTank(tank, T, to); }
function buyer(c, T, o, x = -2.6, z = 3.2, ry = 0.7) { show(c, x, z, ry); animRbx(c, T, o); }

const SHOTSY = {
  y_hook(t, T) { base(T, { expr: 'happy', cheer: 1, talk: 1 }, { expr: 'shocked' });
    return { wide: yWide(), close: rig(Y(4.2, 4.6, 12), Y(4.6, 3.6, 1.2), 38) }; },
  y_bestdog(t, T) { base(T, { expr: 'smug', talk: 1, point: 1 }, { expr: 'meh' }); return { wide: jonF(), close: jonF() }; },
  y_lady(t, T) { base(T, { expr: 'happy', talk: 1 }, { expr: 'shocked' }); buyer(lady, T, { expr: 'happy', talk: 1, point: 1 });
    return { wide: yWide(), close: rig(Y(-1.6, 5.2, 10), Y(-2.6, 4.8, 3.2), 36) }; },
  y_flex(t, T, d) { base(T, { expr: 'shocked' }, { expr: 'angry', flex: 1 }); const k = clamp01((t - d * 0.4) / 0.4);
    buyer(lady, T, { expr: k > 0 ? 'scared' : 'shocked', run: k > 0 ? 1 : 0, scare: k > 0 ? 0 : 1 }, -2.6 - k * 6, 3.2 + k * 4, k > 0 ? 2.4 : 0.7);
    return { wide: rig(Y(1.5, 4.4, 16), Y(1.0, 3.8, 0.5), 44), close: tankF(TP[0], TP[1], 34) }; },
  y_mailman(t, T) { base(T, { expr: 'happy', talk: 1 }, { expr: 'meh' }); buyer(mailman, T, { expr: 'happy', talk: 1, point: 1 });
    return { wide: yWide(), close: rig(Y(-1.6, 5.4, 10), Y(-2.6, 5.0, 3.2), 36) }; },
  y_sock(t, T) { base(T, { expr: 'happy', cheer: 1 }, { expr: 'angry' }); buyer(kidBoy, T, { expr: 'happy', talk: 1, point: 1 }, -2.4, 3.4, 0.7);
    return { wide: yWide(), close: rig(Y(-1.4, 3.9, 9.5), Y(-2.4, 3.4, 3.4), 38) }; },
  y_roast(t, T, d) { jon.visible = false; at(tank, YX + 0.5, YZ + 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(Y(5.0, 5.0, 15.5), Y(0.7, 4.4, 2), 40) : rig(Y(0.5, 5.2, 17.5), Y(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  y_resell(t, T) { base(T, { expr: 'shocked' }, { expr: 'smug', talk: 1 }); signTank.visible = false; signJohn.visible = true;
    return { wide: rig(Y(3.2, 5.4, 18), Y(3.6, 3.8, -0.5), 42), close: yWide() }; },
  y_line(t, T) { base(T, { expr: 'shocked', scare: 1 }, { expr: 'smug' }); signTank.visible = false; signJohn.visible = true;
    const crowd = [girl, kidRocket, kidCastle, carMan, poolMan, dad, mailman, lady];
    crowd.forEach((c, i) => { show(c, -2.5 - (i % 4) * 2.2, 5 + Math.floor(i / 4) * 3.0 - Math.min(1, t) * 0.8, Math.PI + 0.2); animRbx(c, T + i, { expr: 'happy', cheer: i % 2, wave: (i + 1) % 2 }); c.rotation.y = 2.6; });
    return { wide: rig(Y(0.5, 8.5, 30), Y(-2.0, 3.0, 2), 50), close: rig(Y(0.5, 8.5, 30), Y(-2.0, 3.0, 2), 50) }; },
  y_whyme(t, T) { base(T, { expr: 'scared', talk: 1 }, { expr: 'laugh', laugh: 1 }); signTank.visible = false; signJohn.visible = true; return { wide: jonF(), close: jonF() }; },
  y_mom(t, T) { base(T, { expr: 'shocked' }, { expr: 'shocked' }); signTank.visible = false; signJohn.visible = true; buyer(jmom, T, { expr: 'smug', talk: 1, point: 1 }, -2.6, 3.2, 0.7);
    return { wide: yWide(), close: rig(Y(-1.6, 5.4, 10), Y(-2.6, 5.0, 3.2), 36) }; },
  y_wash(t, T) { const parkedCar = parked[0]; parkedCar.position.set(YX - 3.5, 0, YZ + 4); parkedCar.rotation.set(0, 0, 0); jon.visible = true; at(jon, YX + 1.0, YZ + 8.5, 0.4); animJon(jon, T, { expr: 'sad', talk: 0 }); at(tank, YX + 4.6, YZ + 7.5, -0.5); animTank(tank, T, { expr: 'sad' });
    show(jmom, -2.6, 10.5, 0.6); animRbx(jmom, T, { expr: 'happy', cheer: 1 });
    return { wide: rig(Y(1.5, 6.0, 26), Y(1.5, 3.0, 8), 46), close: rig(Y(1.5, 6.0, 26), Y(1.5, 3.0, 8), 46) }; },
  y_insult(t, T) { base(T, { expr: 'happy', cheer: 1 }, { expr: 'angry', talk: 1 }); return { wide: tankF(TP[0], TP[1], 34), close: tankF(TP[0], TP[1], 30) }; },
  y_growl(t, T, d) { base(T, { expr: 'shocked' }, { expr: 'angry', stand: 1, talk: 1 }); const k = clamp01((t - d * 0.35) / 0.4);
    buyer(mailman, T, { expr: k > 0 ? 'scared' : 'shocked', run: k > 0 ? 1 : 0 }, -2.6 - k * 7, 3.2 + k * 5, k > 0 ? 2.4 : 0.7);
    return { wide: rig(Y(1.0, 4.6, 17), Y(0.4, 3.8, 1.0), 44), close: tankF(TP[0], TP[1], 34) }; },
  y_icecream(t, T) { base(T, { expr: 'happy', talk: 1 }, { expr: 'meh' }); buyer(carMan, T, { expr: 'happy', talk: 1, point: 1 });
    return { wide: yWide(), close: rig(Y(-1.6, 5.4, 10), Y(-2.6, 5.0, 3.2), 36) }; },
  y_mayor(t, T) { base(T, { expr: 'shocked' }, { expr: 'meh' }); signTank.visible = false; signJohn.visible = true; mayorCar.visible = true; mayorCar.position.set(YX - 5.2, 0, YZ + 6); mayorCar.rotation.set(0, 0, 0);
    buyer(mayor, T, { expr: 'smug', talk: 1, point: 1 }, -2.4, 4.2, 0.6);
    return { wide: rig(Y(0.5, 6.0, 22), Y(-1.8, 3.6, 3), 46), close: rig(Y(-1.4, 5.4, 11), Y(-2.4, 5.0, 4.2), 36) }; },
  y_end(t, T) { jon.visible = false; at(tank, YX + 0.5, YZ + 2, 0); animTank(tank, T, { expr: 'smug', talk: 1 }); return { wide: tankF(0.5, 2, 34), close: tankF(0.5, 2, 30) }; },
};
