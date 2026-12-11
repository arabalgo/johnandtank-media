// ===== JOHN & TANK: "Every time my human lies, I get bigger" (standalone Short, 7-beat formula). School hallway from jt_world.js.
const mom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(mom);
const teach = makeRbx({ shirt: '#f5f5f5', shirtStyle: 'suit', pants: '#455a64', hair: '#bdbdbd', hairStyle: 'curly', sleeves: 'long', face: { glasses: true, mustache: true } }); scene.add(teach);
const bully = makeRbx({ skin: '#c68642', shirt: '#212121', shirtStyle: 'tee', pants: '#37474f', hair: '#3b2412', hairStyle: 'cap', hatColor: '#d32f2f' }); bully.scale.setScalar(1.15); scene.add(bully);
const gran = makeRbx({ shirt: '#9ccc65', shirtStyle: 'stripes', pants: '#6a1b9a', hair: '#eeeeee', hairStyle: 'bun', sleeves: 'long', face: { glasses: true, lashes: true } }); scene.add(gran);
const schoolSign = textSprite('SCHOOL', { w: 9, color: '#1565c0' });
const LCAST = [mom, teach, bully, gran];
function resetC() { LCAST.forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); }); schoolSign.visible = false; tank.scale.setScalar(0.86); }
const TS = 0.86;   // Tank's normal size
const big = (s) => tank.scale.setScalar(TS * s);
// camera on Tank's face for any size s (tank at x,z facing +z)
const tankFace = (x, z, s, fov = 34, y = 1) => rig(V(x, 3.8 * s * y, z + 12.8 * s), V(x, 3.1 * s, z), fov);
const J0 = [-1.6, 0], P0 = [1.7, -0.6];
const talkWide = () => rig(V(0.2, 5.0, 15), V(0.3, 4.0, -1), 44);
const jonClose = () => rig(V(-0.5, 5.2, 8.2), V(-1.6, 4.8, 0), 36);
const partClose = (h = 4.8) => rig(V(0.7, h + 0.4, 7.6), V(1.7, h, -0.6), 36);
function pair(p, T, jo, po) { at(jon, J0[0], J0[1], 0.5); animJon(jon, T, jo); at(p, P0[0], P0[1], -0.6); animRbx(p, T, po); }
function tankBack(T, s, o = {}) { big(s); at(tank, 3.8, -2 - 5 * s, -0.25); animTank(tank, T, o); }

const SHOTSL = {
  // 1 HOOK: the rule in one picture (huge Tank squeezed in the hallway, tiny nervous John)
  l_hook(t, T) { big(2.4); at(tank, 0.2, -9, 0); animTank(tank, T, { expr: 'smug', talk: 1 }); at(jon, -1.8, 3.2, 0.25); animJon(jon, T, { expr: 'scared' });
    return { wide: rig(V(1.2, 2.2, 19), V(0, 6.5, -6), 52), close: tankFace(0.2, -9, 2.4 / TS * 0.86, 36) }; },
  // 2 PROOF GAG
  l_mom1(t, T) { pair(mom, T, { expr: 'smug', talk: 1 }, { expr: 'meh' }); tankBack(T, 1.0, { expr: 'meh' });
    return { wide: talkWide(), close: jonClose() }; },
  l_collar(t, T, d) { const s = 1.0 + ease(t / 0.8) * 0.25; big(s); at(tank, 0.4, 2, 0); animTank(tank, T, { expr: 'shocked' }); jon.visible = false;
    return { wide: tankFace(0.4, 2, 1.25, 38), close: tankFace(0.4, 2, 1.0, 30) }; },
  // 3 ESCALATION: teacher, bully, grandma
  l_teacher(t, T) { pair(teach, T, { expr: 'sad', talk: 1 }, { expr: 'meh' }); tankBack(T, 1.4, { expr: 'angry' });
    return { wide: talkWide(), close: partClose() }; },
  l_paper(t, T) { big(1.5); at(tank, 0.4, 1, 0.1); animTank(tank, T, { expr: 'meh', talk: 1 }); jon.visible = false;
    return { wide: tankFace(0.4, 1, 1.5, 38), close: tankFace(0.4, 1, 1.5, 32) }; },
  l_bully(t, T) { at(jon, J0[0], J0[1], 0.5); animJon(jon, T, { expr: 'scared', scare: 1 }); at(bully, P0[0], P0[1] - 0.4, -0.6); animRbx(bully, T, { expr: 'angry', point: 1 }); tankBack(T, 1.5, { expr: 'meh' });
    return { wide: talkWide(), close: partClose(5.4) }; },
  l_karate(t, T) { at(jon, J0[0], J0[1], 0.5); animJon(jon, T, { expr: 'angry', talk: 1, punch: t > 0.3 ? 1 : 0 }); at(bully, P0[0], P0[1] - 0.4, -0.6); animRbx(bully, T, { expr: 'laugh' }); tankBack(T, 1.5, { expr: 'meh' });
    return { wide: jonClose(), close: jonClose() }; },
  l_grow(t, T, d) { const s = 1.5 + ease(t / d) * 1.3; at(jon, J0[0], J0[1], 0.5); animJon(jon, T, { expr: 'smug' }); at(bully, P0[0], P0[1] - 0.4, -0.6); animRbx(bully, T, { expr: t > d * 0.4 ? 'scared' : 'laugh', scare: t > d * 0.4 ? 1 : 0, look: 1 });
    big(s); at(tank, 3.4, -2 - 5 * s, -0.25); animTank(tank, T, { expr: 'angry' });
    return { wide: rig(V(0.4, 2.0, 16), V(1.4, 6.5, -4), 52), close: rig(V(0.4, 2.0, 16), V(1.4, 6.5, -4), 52) }; },
  l_runaway(t, T) { const z = -1 + t * 5; at(bully, 1.2, z, 0); animRbx(bully, T, { expr: 'scared', run: 1 }); at(jon, J0[0], J0[1], 0.4); animJon(jon, T, { expr: 'laugh' });
    big(2.8); at(tank, 3.4, -16, -0.25); animTank(tank, T, { expr: 'smug' });
    return { wide: rig(V(0.4, 4.2, 17), V(0.6, 5.0, -2), 50), close: rig(V(0.4, 4.2, 17), V(0.6, 5.0, -2), 50) }; },
  l_gran(t, T) { pair(gran, T, { expr: 'happy' }, { expr: 'happy', talk: 1, wave: 1 }); tankBack(T, 2.0, { expr: 'meh' });
    return { wide: talkWide(), close: partClose() }; },
  l_sweater(t, T) { pair(gran, T, { expr: 'laugh', talk: 1, cheer: 1 }, { expr: 'happy' }); tankBack(T, 2.0, { expr: 'shocked' });
    return { wide: jonClose(), close: jonClose() }; },
  l_ceiling(t, T, d) { const s = 2.0 + ease(t / (d * 0.6)) * 2.4; big(s); at(tank, 0.4, -18 + (4.4 - s) * 2, 0); animTank(tank, T, { expr: 'shocked' }); at(jon, -2.0, 4, 0.2); animJon(jon, T, { expr: 'shocked' }); at(gran, 2.2, 4.4, -0.2); animRbx(gran, T, { expr: 'shocked' });
    return { wide: rig(V(0.6, 2.0, 21), V(0.2, 8.0, -6), 56), close: rig(V(0.6, 2.0, 21), V(0.2, 8.0, -6), 56) }; },
  // 4 ROAST
  l_roast(t, T, d) { big(1.5); at(tank, 0.3, -4, 0); animTank(tank, T, roastOpts(t, d)); jon.visible = false; const k = t / Math.max(0.01, d), f = 1.5 / TS;
    const r = k > 0.45 ? rig(V(3.4, 5.0 * f, -4 + 14.5 * f), V(0.3, 4.4 * f, -4), 40) : rig(V(0.3, 5.2 * f, -4 + 15.5 * f), V(0.3, 4.4 * f, -4), 40); return { wide: r, close: r }; },
  // 5 SET-PIECE
  l_million(t, T) { at(jon, -0.4, 2, 0); animJon(jon, T, { expr: 'smug', talk: 1, cheer: 1 }); big(2.4); at(tank, 2.8, -9, -0.2); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(V(0.2, 5.2, 13), V(0.4, 5.0, -2), 46), close: rig(V(-0.2, 5.3, 8.4), V(-0.4, 4.9, 2), 36) }; },
  l_giant(t, T, d) { const s = 6 + ease(t / d) * 3; big(s); at(tank, 50, -40, -0.5); animTank(tank, T, { expr: 'smug' }); jon.visible = false;
    schoolSign.visible = true; schoolSign.position.set(-7.4, 14.5, 4); env({ sunI: 2.2, hemiI: 1.3, exp: 1.05, sunOff: [-30, 40, 30], fog: '#d9ecff', fogN: 250, fogF: 900 });
    return { wide: rig(V(-28, 6, 70), V(22, 20, -18), 56), close: rig(V(-18, 4, 52), V(24, 22, -18), 54) }; },
  // 6 TWIST
  l_truth(t, T) { big(9); at(tank, 50, -40, -0.5); animTank(tank, T, { expr: 'meh' }); env({ sunI: 2.2, hemiI: 1.3, exp: 1.05, sunOff: [-30, 40, 30], fog: '#d9ecff', fogN: 250, fogF: 900 }); at(jon, 14, 8, 2.21); animJon(jon, T, { expr: 'sad', talk: 1 }); at(gran, 15.6, 10.2, 2.4); animRbx(gran, T, { expr: 'sad', look: 1 });
    return { wide: rig(V(8, 1.6, 16), V(28, 22, -8), 60), close: rig(V(8, 1.6, 16), V(28, 22, -8), 60) }; },
  l_granq(t, T) { big(9); at(tank, 50, -40, -0.5); animTank(tank, T, { expr: 'meh' }); env({ sunI: 2.2, hemiI: 1.3, exp: 1.05, sunOff: [-30, 40, 30], fog: '#d9ecff', fogN: 250, fogF: 900 });
    at(jon, 14, 8, 0.63); animJon(jon, T, { expr: 'sad' }); at(gran, 15.6, 10.2, 3.05); animRbx(gran, T, { expr: 'sad', talk: 1 });
    const r = rig(V(16.9, 5.0, 4.85), V(15.6, 4.5, 10.2), 36); return { wide: r, close: r }; },
  l_feel(t, T) { big(9); at(tank, 50, -40, -0.5); animTank(tank, T, { expr: 'meh' }); env({ sunI: 2.2, hemiI: 1.3, exp: 1.05, sunOff: [-30, 40, 30], fog: '#d9ecff', fogN: 250, fogF: 900 });
    at(jon, 14, 8, 0.63); animJon(jon, T, { expr: 'sad', talk: 1 }); at(gran, 15.6, 10.2, -2.51); animRbx(gran, T, { expr: 'sad' });
    const r = rig(V(19.5, 5.0, 8.4), V(14, 4.5, 8), 34); return { wide: r, close: r }; },
  l_cake(t, T) { big(9); at(tank, 50, -40, -0.5); animTank(tank, T, { expr: 'shocked' }); env({ sunI: 2.2, hemiI: 1.3, exp: 1.05, sunOff: [-30, 40, 30], fog: '#d9ecff', fogN: 250, fogF: 900 }); at(jon, 14, 8, 2.21); animJon(jon, T, { expr: 'scared', talk: 1 });
    const r = rig(V(18.7, 4.9, 4.3), V(14, 4.7, 8), 38); return { wide: r, close: r }; },
  l_tiny(t, T, d) { const s = 0.25; big(s); at(tank, 0.6, 3.2, -0.2); animTank(tank, T, { expr: 'angry', talk: 1 }); at(jon, -1.4, 2, 0.3); animJon(jon, T, { expr: 'laugh' });
    return { wide: rig(V(1.2, 1.0, 8.4), V(-0.6, 3.2, 2.4), 50), close: tankFace(0.6, 3.2, s, 30) }; },
  // 7 BUTTON (loops back to the hook)
  l_promise(t, T) { big(0.25); at(tank, 0.6, 3.2, -0.2); animTank(tank, T, { expr: 'meh' }); at(jon, -1.4, 2, 0.3); animJon(jon, T, { expr: 'happy', talk: 1 });
    return { wide: jonClose(), close: rig(V(-0.9, 5.0, 8.4), V(-1.4, 4.8, 2), 34) }; },
  l_pop(t, T, d) { const s = 0.25 + clamp01((t - 0.4) / 0.25) * 0.3; big(s); at(tank, 0.6, 3.2, -0.2); animTank(tank, T, { expr: 'smug' }); at(jon, -1.4, 2, 0.3); animJon(jon, T, { expr: 'shocked' });
    return { wide: rig(V(1.2, 1.2, 8.8), V(-0.4, 2.6, 2.6), 50), close: rig(V(1.2, 1.2, 8.8), V(-0.4, 2.6, 2.6), 50) }; },
};
