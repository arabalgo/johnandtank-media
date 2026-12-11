// ===== JOHN & TANK: "My human found a remote that PAUSES the world!" — Bobo's main street, afternoon.
const PZ = 4; const PP = (x, y, z) => V(x, y, PZ + z);
const PD = new THREE.Group(); scene.add(PD);
const FT = 0.37;   // frozen moment: paused characters are animated at this fixed time
// the remote (big, readable on a phone)
const remote = new THREE.Group(); scene.add(remote);
{ R(1.1, 2.6, 0.32, M('#263238', { roughness: 0.5 }), 0, 0, 0, remote, 0.12); B(0.8, 0.45, 0.05, M('#80deea', { emissive: '#4dd0e1', emissiveIntensity: 0.6 }), 0, 0.8, 0.17, remote);
  const red = Cy(0.22, 0.22, 0.12, M('#e53935', { emissive: '#e53935', emissiveIntensity: 0.3 }), -0.22, 0.05, 0.18, remote, 16); red.rotation.x = Math.PI / 2;
  const grn = Cy(0.22, 0.22, 0.12, M('#43a047', { emissive: '#43a047', emissiveIntensity: 0.3 }), 0.22, 0.05, 0.18, remote, 16); grn.rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const b = Cy(0.12, 0.12, 0.1, M('#90a4ae'), -0.2 + j * 0.4, -0.55 - i * 0.32, 0.18, remote, 10); b.rotation.x = Math.PI / 2; } }
const pauseIcon = textSprite('II', { w: 1.2, color: '#0d47a1', bg: null, font: 'bold 150px DejaVu Sans, sans-serif', stroke: '#ffffff' });
const warnTxt = textSprite("DON'T PAUSE TOO LONG!", { w: 2.6, color: '#c62828' });
const lowBat = textSprite('LOW BATTERY', { w: 2.5, color: '#c62828' });
const ball = Sp(0.5, M('#ff7043', { roughness: 0.5 }), 0, 0, 0, scene, 16);
const iceCone = new THREE.Group(); scene.add(iceCone); { const c = mesh(new THREE.ConeGeometry(0.32, 1.0, 14), M('#d7a35a')); c.rotation.x = Math.PI; c.position.y = -0.3; iceCone.add(c); Sp(0.38, M('#f8bbd0'), 0, 0.3, 0, iceCone, 14); }
const birds = new THREE.Group(); scene.add(birds); for (let i = 0; i < 6; i++) { const b = new THREE.Group(); birds.add(b); B(0.9, 0.12, 0.3, M('#37474f'), 0, 0, 0, b); B(0.3, 0.3, 0.3, M('#37474f'), 0, 0.05, 0.1, b); b.position.set((i - 2.5) * 2.4, 13 + (i % 3) * 1.4, -4 - (i % 2) * 3); b.rotation.z = (i % 2 ? 0.4 : -0.4); }
const spray = new THREE.Group(); scene.add(spray); for (let i = 0; i < 14; i++) Sp(0.14, M('#81d4fa', { transparent: true, opacity: 0.85 }), Math.sin(i) * 0.6, 4.6 + i * 0.12, 1.5 + i * 0.2, spray, 8);
// cast (own names: town_sets already has a `mom`)
const pmom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(pmom);
const pmail = makeRbx({ skin: '#8d5524', shirt: '#1565c0', shirtStyle: 'suit', pants: '#0d47a1', hair: '#212121', hairStyle: 'cap', hatColor: '#0d47a1' }); scene.add(pmail);
const PCAST = [pmom, pmail];
const PROPS = [remote, pauseIcon, warnTxt, lowBat, ball, iceCone, birds, spray];
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  PCAST.forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); }); PROPS.forEach(o => { o.visible = false; o.rotation.set(0, 0, 0); });
  remote.scale.setScalar(1); parked[0].position.set(-6, 0, 20); mayorCar.position.set(-5.5, 0, -150);
  env({ x: 0, z: PZ, sunC: '#ffe0b2', sunI: 3.2, hemiI: 1.15, exp: 1.06, top: '#3f86e0', mid: '#9cc8f2', bot: '#ffe0b2', fog: '#dbe7f3', fogN: 90, fogF: 420, sunOff: [-30, 26, 30] });
}
// paused look: cooler, flatter light + the pause icon over the scene
function paused(x = 0, y = 9.5, z = 0) { env({ x: 0, z: PZ, sunC: '#dfe8ff', sunI: 2.2, hemiI: 1.3, exp: 0.98, top: '#5f7fb0', mid: '#b8c7df', bot: '#d9e2f0', fog: '#c9d5e8', fogN: 80, fogF: 360, sunOff: [-30, 26, 30] });
  pauseIcon.visible = false; }
const put = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(x, y, PZ + z); o.rotation.set(0, ry, 0); return o; };
const JP2 = [0, 0], TP2 = [3.4, 1.0], MP = [-3.0, 2.6];
const pWide = () => rig(PP(0.6, 6.2, 24), PP(0.2, 3.4, 0), 46);
const jonFace = (fov = 36) => rig(PP(0.6, 5.0, 8.6), PP(0, 4.7, 0), fov);
const momFace = () => rig(PP(MP[0] + 1.6, 5.4, MP[1] + 7.2), PP(MP[0], 5.0, MP[1]), 36);
const tankFace2 = (fov = 32) => rig(PP(TP2[0], 3.8, TP2[1] + 12.8), PP(TP2[0], 3.1, TP2[1]), fov);
function duo(T, jo, to) { put(jon, JP2[0], JP2[1], 0); animJon(jon, T, jo); put(tank, TP2[0], TP2[1], -0.25); animTank(tank, T, to); }
const inHand = (s = 0.55) => { remote.visible = true; remote.scale.setScalar(s); remote.position.copy(PP(0.75, 3.9, 1.3)); remote.rotation.set(-0.3, 0, 0); };

const SHOTSP = {
  // 1 HOOK: the whole street frozen, only John and Tank move
  p_hook(t, T) { paused(0, 10, -2); duo(T, { expr: 'smug', point: 1, talk: 1 }, { expr: 'shocked' }); inHand();
    put(kidBoy, -3.8, 4.5, 0.6, 1.4); animRbx(kidBoy, FT, { expr: 'laugh', jump: 1 }); ball.visible = true; ball.position.copy(PP(-2.4, 3.2, 5.2));
    put(girl, -6.5, -1.5, 0.5); animRbx(girl, FT, { expr: 'happy', wave: 1 }); put(pmail, 6.5, -2.5, -0.5); animRbx(pmail, FT, { expr: 'meh', walk: 1 }); birds.visible = true; birds.position.copy(PP(0, 0, 0));
    return { wide: pWide(), close: jonFace(38) }; },
  p_remote(t, T) { duo(T, { expr: 'smug' }, { expr: 'meh' }); remote.visible = true; remote.scale.setScalar(1); remote.position.copy(PP(0.4, 4.6, 5.0)); remote.rotation.set(0, Math.sin(T * 1.5) * 0.15, 0);
    warnTxt.visible = true; warnTxt.position.copy(PP(0.4, 6.75, 5.2));
    const r = rig(PP(0.6, 5.4, 13.2), PP(0.4, 5.4, 5.0), 34); return { wide: r, close: r }; },
  // 2 PROOF: Mom mid-yell → paused
  p_mom(t, T) { duo(T, { expr: 'meh' }, { expr: 'meh' }); put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, T, { expr: 'angry', point: 1, talk: 1 });
    return { wide: pWide(), close: momFace() }; },
  p_click(t, T, d) { const k = t > d * 0.35; if (k) paused(MP[0], 8.5, MP[1]); duo(T, { expr: 'smug', point: 1 }, { expr: 'shocked' }); inHand(); put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, k ? FT : T, { expr: 'angry', point: 1, talk: 1 });
    return { wide: rig(PP(-0.8, 5.4, 15), PP(-1.4, 4.2, 1.2), 42), close: rig(PP(-0.8, 5.4, 15), PP(-1.4, 4.2, 1.2), 42) }; },
  p_games(t, T) { paused(MP[0], 8.5, MP[1]); put(jon, 1.2, 4.5, -0.4); animJon(jon, T, { expr: 'laugh', sit: 1 }); jon.position.y = 0; put(tank, 4.2, 2.6, -0.5); animTank(tank, T, { expr: 'meh' });
    put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, FT, { expr: 'angry', point: 1, talk: 1 });
    return { wide: rig(PP(0.2, 6.0, 20), PP(-0.2, 3.4, 2), 44), close: rig(PP(0.2, 6.0, 20), PP(-0.2, 3.4, 2), 44) }; },
  // the plant: Tank sits on the remote by accident → Mom un-pauses mid-word
  p_sit1(t, T, d) { const k = clamp01((t - d * 0.25) / 0.35); const on = k >= 1; if (!on) paused(MP[0], 8.5, MP[1]);
    remote.visible = true; remote.scale.setScalar(0.55); remote.position.copy(PP(2.2, 0.2, 3.4)); remote.rotation.set(-Math.PI / 2, 0, 0.4);
    put(tank, 2.2, 3.4 - (1 - k) * 2.5, 0); animTank(tank, T, { expr: on ? 'shocked' : 'meh' }); tank.position.y = Math.sin(k * Math.PI) * 1.2;
    put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, on ? T : FT, { expr: 'angry', point: 1, talk: 1 }); put(jon, 0, 0.5, 0.3); animJon(jon, T, { expr: on ? 'scared' : 'laugh', scare: on ? 1 : 0 });
    return { wide: rig(PP(0.6, 4.8, 17), PP(0, 3.0, 2), 44), close: rig(PP(0.6, 4.8, 17), PP(0, 3.0, 2), 44) }; },
  // 3 ESCALATION: the ball, the ice cream
  p_ball(t, T, d) { const k = clamp01(t / (d * 0.4)); const stop = k >= 1; if (stop) paused(-1, 9, 3); duo(stop ? T : T, { expr: stop ? 'smug' : 'scared', point: stop ? 1 : 0, scare: stop ? 0 : 1 }, { expr: 'shocked' }); if (stop) inHand();
    put(kidBoy, -4.2, 7.5, 2.6); animRbx(kidBoy, stop ? FT : T, { expr: 'laugh', kick: 1, point: 1 }); ball.visible = true; ball.position.copy(PP(-3.6 + k * 3.5, 1.2 + Math.sin(k * Math.PI) * 3.0 + k * 3.4, 6.8 - k * 5.9));
    return { wide: rig(PP(3.2, 5.0, 14), PP(-1.0, 4.0, 2.5), 46), close: rig(PP(3.2, 5.0, 14), PP(-1.0, 4.0, 2.5), 46) }; },
  p_ballback(t, T, d) { const k = clamp01(t / (d * 0.6)); duo(T, { expr: 'laugh' }, { expr: 'laugh', laugh: 1 }); put(kidBoy, -4.2, 7.5, 2.6); animRbx(kidBoy, T, { expr: k > 0.9 ? 'shocked' : 'laugh', cheer: k > 0.9 ? 1 : 0 });
    ball.visible = true; ball.position.copy(PP(-0.1 - k * 4.1, 4.6 + Math.sin(k * Math.PI) * 1.5 - k * 0.8, 0.9 + k * 6.6));
    return { wide: rig(PP(1.6, 5.2, 17), PP(-2.0, 3.6, 4), 44), close: rig(PP(1.6, 5.2, 17), PP(-2.0, 3.6, 4), 44) }; },
  p_ice(t, T) { duo(T, { expr: 'sad' }, { expr: 'meh' }); put(carMan, -3.4, 3.0, 0.7); animRbx(carMan, T, { expr: 'sad', talk: 1 }); iceCone.visible = true; iceCone.position.copy(PP(-2.7, 3.6, 3.9));
    parked[0].visible = true; parked[0].position.set(-7.5, 0, PZ + 1); parked[0].rotation.set(0, 0, 0);
    return { wide: pWide(), close: rig(PP(-2.0, 5.4, 10.5), PP(-3.4, 5.0, 3.0), 36) }; },
  p_ice2(t, T, d) { paused(-3, 9, 3); const k = clamp01(t / (d * 0.5)); put(jon, -1.6, 2.2 - k * 1.2, 0.5); animJon(jon, T, { expr: 'happy', walk: k < 1 ? 1 : 0 }); put(tank, 2.4, 1.0, -0.4); animTank(tank, T, { expr: 'meh' });
    put(carMan, -3.4, 3.0, 0.7); animRbx(carMan, FT, { expr: 'sad', talk: 1 }); parked[0].visible = true; parked[0].position.set(-7.5, 0, PZ + 1); parked[0].rotation.set(0, 0, 0);
    iceCone.visible = true; iceCone.position.copy(k < 0.5 ? PP(-2.7, 3.6, 3.9) : PP(jon.position.x + 0.8, 3.7, jon.position.z - PZ + 0.9));
    return { wide: rig(PP(0, 5.6, 16), PP(-1.4, 3.8, 2), 42), close: rig(PP(0, 5.6, 16), PP(-1.4, 3.8, 2), 42) }; },
  // 4 ROAST
  p_roast(t, T, d) { jon.visible = false; put(tank, 0.5, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(PP(5.0, 5.0, 15.5), PP(0.7, 4.4, 2), 40) : rig(PP(0.5, 5.2, 17.5), PP(0.5, 4.4, 2), 40); return { wide: r, close: r }; },
  // 5 SET-PIECE: the whole town paused
  p_town(t, T) { paused(0, 13, -4); duo(T, { expr: 'smug', point: 1, cheer: 0 }, { expr: 'shocked' }); inHand(); birds.visible = true; birds.position.copy(PP(0, 0, 0));
    const crowd = [girl, kidRocket, kidCastle, kidBoy, dad, poolMan, pmail];
    crowd.forEach((c, i) => { put(c, -9 + i * 3.0, -6 - (i % 2) * 3, 0.3 - i * 0.1, i === 3 ? 1.2 : 0); animRbx(c, FT + i * 0.21, { expr: ['laugh', 'shocked', 'happy', 'laugh', 'meh', 'happy', 'meh'][i], walk: i % 2, wave: (i + 1) % 2, jump: i === 3 ? 1 : 0 }); });
    put(mayor, -4.5, 4.5, 0.7); animRbx(mayor, FT, { expr: 'shocked', talk: 1 }); spray.visible = true; spray.position.copy(PP(-4.5, 0, 4.5)); spray.rotation.y = 0.7;
    return { wide: rig(PP(0.4, 9.0, 30), PP(-1.0, 4.4, -2), 52), close: rig(PP(-2.2, 5.6, 12.5), PP(-4.5, 5.0, 4.5), 38) }; },
  p_battery(t, T) { paused(0, 10, -2); duo(T, { expr: 'scared' }, { expr: 'shocked' }); remote.visible = true; remote.scale.setScalar(1); remote.position.copy(PP(0.4, 4.6, 5.0)); remote.rotation.set(0, 0, Math.sin(T * 30) * 0.06);
    lowBat.visible = Math.floor(T * 3) % 2 === 0; lowBat.position.copy(PP(0.4, 6.75, 5.2));
    const r = rig(PP(0.6, 5.4, 13.2), PP(0.4, 5.4, 5.0), 34); return { wide: r, close: r }; },
  p_panic(t, T) { paused(0, 10, -2); duo(T, { expr: 'scared', talk: 1 }, { expr: 'shocked' }); inHand(); return { wide: jonFace(38), close: jonFace(34) }; },
  // 6 HEART: John next to frozen Mom
  p_miss(t, T) { paused(MP[0], 8.5, MP[1]); put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, FT, { expr: 'angry', point: 1, talk: 1 }); put(jon, MP[0] + 1.8, MP[1] + 1.8, 0.35); animJon(jon, T, { expr: 'sad', talk: 1 });
    put(tank, 2.6, 0.2, -0.6); animTank(tank, T, { expr: 'sad' });
    return { wide: rig(PP(1.2, 5.4, 15), PP(-1.8, 4.6, 3.5), 40), close: rig(PP(1.2, 5.4, 15), PP(-1.8, 4.6, 3.5), 40) }; },
  // the payoff: Tank sits on it on purpose → PLAY
  p_sit2(t, T, d) { const k = clamp01((t - d * 0.2) / 0.4); const on = k >= 1; if (!on) paused(0, 10, 0);
    remote.visible = true; remote.scale.setScalar(0.55); remote.position.copy(PP(1.0, 0.2, 2.6)); remote.rotation.set(-Math.PI / 2, 0, 0.4);
    put(tank, 1.0, 2.6, 0); animTank(tank, T, { expr: on ? 'smug' : 'angry', stand: on ? 0 : 1 }); tank.position.y = on ? 0 : 2.4 * (1 - k) + 0.2;
    put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, on ? T : FT, { expr: 'angry', point: 1, talk: 1 }); put(jon, -0.6, 0.2, 0.4); animJon(jon, T, { expr: on ? 'laugh' : 'scared', cheer: on ? 1 : 0 });
    birds.visible = true; birds.position.copy(PP(0, on ? (t - d * 0.6) * 6 : 0, 0));
    return { wide: rig(PP(0.6, 4.6, 17), PP(-0.4, 3.4, 2), 44), close: rig(PP(0.6, 4.6, 17), PP(-0.4, 3.4, 2), 44) }; },
  p_momback(t, T) { duo(T, { expr: 'happy', cheer: 1, talk: 1 }, { expr: 'laugh', laugh: 1 }); put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, T, { expr: 'angry', point: 1, talk: 1 });
    return { wide: pWide(), close: momFace() }; },
  p_jonyes(t, T) { duo(T, { expr: 'happy', cheer: 1, talk: 1 }, { expr: 'happy' }); put(pmom, MP[0], MP[1], 0.7); animRbx(pmom, T, { expr: 'shocked' });
    return { wide: jonFace(38), close: jonFace(34) }; },
  // 7 BUTTON: Tank, paused mid-flex
  p_end(t, T, d) { const on = t > d * 0.55; if (on) paused(0.5, 7.6, 2); jon.visible = false; put(tank, 0.5, 2, 0); animTank(tank, on ? FT : T, { expr: on ? 'shocked' : 'smug', talk: on ? 0 : 1, flex: on ? 1 : 0, stand: on ? 1 : 0 });
    return { wide: rig(PP(0.5, 3.8, 14.8), PP(0.5, 3.1, 2), 34), close: rig(PP(0.5, 3.8, 14.8), PP(0.5, 3.1, 2), 32) }; },
};
