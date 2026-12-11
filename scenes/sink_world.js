// ===== JOHN & TANK: "Every time my human is bad, the ground SINKS!" — own plaza far from the town (x = 700).
// Characters can never go below y=0 (director clamp), so John stays at y=0 on the pit floor and the STREET RISES around him (looks the same as sinking).
const SKX = 700, SKZ = 0;
const SKP = (x, y, z) => V(SKX + x, y, SKZ + z);
const stG = new THREE.Group(); scene.add(stG);               // the street level (position.y = how deep John has sunk)
const SKSTREET = M('#6e7480', { roughness: 0.9 }), SKDIRT = M('#6d4c41', { roughness: 1 }), SKLAVA = M('#ff6d00', { emissive: '#ff5200', emissiveIntensity: 1.4, roughness: 0.6 });
const skSlab = [B(80, 6, 170, SKSTREET, 0, -3, 0, stG), B(80, 6, 170, SKSTREET, 0, -3, 0, stG), B(170, 6, 80, SKSTREET, 0, -3, 0, stG), B(170, 6, 80, SKSTREET, 0, -3, 0, stG)];
const skWall = [0, 1, 2, 3].map(() => B(1, 1, 1, SKDIRT, 0, 0, 0, stG));
const skFloor = B(1, 0.4, 1, SKSTREET, 0, 0, 0, scene);       // pit floor stays at world y = 0
// plaza dressing (rises with the street)
for (let i = 0; i < 9; i++) B(0.9, 0.04, 4, M('#f9d835'), SKX + (i - 4) * 9, 0.03, -14, stG);
const skHouses = []; [['#ef5350', -30], ['#fdd835', -16], ['#42a5f5', 0], ['#66bb6a', 16], ['#ab47bc', 30]].forEach(([c, x], i) => { const g = new THREE.Group(); stG.add(g); B(11, 12 + (i % 2) * 4, 9, M(c), 0, 6 + (i % 2) * 2, 0, g); B(11.6, 1, 9.6, M('#455a64'), 0, 12.6 + (i % 2) * 4, 0, g); B(2.4, 4, 0.2, M('#4e342e'), 0, 2, 4.6, g); B(2.6, 2.6, 0.2, M('#b3e5fc'), -3.4, 7, 4.6, g); B(2.6, 2.6, 0.2, M('#b3e5fc'), 3.4, 7, 4.6, g); g.position.set(SKX + x, 0, SKZ - 34); skHouses.push(g); });
// table + giant burger
const skTable = new THREE.Group(); stG.add(skTable); { R(3.6, 0.3, 2.4, M('#8d6e63'), 0, 2.2, 0, skTable, 0.05); [[-1.5, -0.9], [1.5, -0.9], [-1.5, 0.9], [1.5, 0.9]].forEach(([x, z]) => B(0.3, 2.1, 0.3, M('#5d4037'), x, 1.05, z, skTable)); skTable.position.set(SKX - 5.6, 0, SKZ + 0.5); }
const skBurger = new THREE.Group(); scene.add(skBurger); { Cy(1.15, 1.25, 0.55, M('#e0a458'), 0, 0.28, 0, skBurger, 18); Cy(1.3, 1.3, 0.22, M('#6d3b1f'), 0, 0.62, 0, skBurger, 18); Cy(1.35, 1.35, 0.1, M('#fdd835'), 0, 0.78, 0, skBurger, 18); Cy(1.3, 1.3, 0.12, M('#66bb6a'), 0, 0.88, 0, skBurger, 18); Sp(1.2, M('#e0a458'), 0, 1.05, 0, skBurger, 16).scale.y = 0.55; }
const skWrap = B(0.7, 0.08, 0.5, M('#ffffff'), 0, 0, 0, scene);
const skSignG = new THREE.Group(); scene.add(skSignG); { B(0.16, 3.2, 0.16, M('#8d6e63'), 0, 0, 0, skSignG); const sb = textSprite('BE NICE', { w: 3.4, color: '#1b5e20', bg: '#fff59d' }); sb.position.set(0, 1.9, 0.12); skSignG.add(sb); }
const skRope = Cy(0.1, 0.1, 1, M('#d7ccc8'), 0, 0, 0, scene, 8);
const skBone = new THREE.Group(); scene.add(skBone); { Cy(0.16, 0.16, 1.5, M('#fffde7'), 0, 0, 0, skBone, 10).rotation.z = Math.PI / 2; [[-0.75, 0.16], [-0.75, -0.16], [0.75, 0.16], [0.75, -0.16]].forEach(([x, y]) => Sp(0.22, M('#fffde7'), x, y, 0, skBone, 10)); }
const skBalloon = new THREE.Group(); scene.add(skBalloon); { Sp(1.5, M('#e53935', { roughness: 0.3 }), 0, 4.6, 0, skBalloon, 20).scale.y = 1.2; Cy(0.03, 0.03, 4.2, M('#eeeeee'), 0, 2.2, 0, skBalloon, 6); }
const skLavaPlane = B(400, 0.5, 400, SKLAVA, SKX, -9, SKZ, scene);
const skRock = [0, 1, 2].map(i => B(60, 70, 8, M('#4e342e', { roughness: 1 }), SKX + (i - 1) * 56, 10, SKZ - 30, scene));
const skWarn = textSprite('SINK!', { w: 3.2, color: '#c62828' });
const SKPROPS = [skBurger, skWrap, skSignG, skRope, skBone, skBalloon, skLavaPlane, skFloor, skWarn, ...skRock];
// state of the street per frame
let skHole = 3.0, skH = 0, skCave = 0;
function skApply() {
  stG.position.set(0, skH, 0);
  skSlab[0].position.set(SKX - skHole - 40, -3, SKZ); skSlab[1].position.set(SKX + skHole + 40, -3, SKZ);
  skSlab[2].position.set(SKX, -3, SKZ + skHole + 40); skSlab[3].position.set(SKX, -3, SKZ - skHole - 40);
  const hh = Math.max(0.01, skH);
  skWall[0].scale.set(0.3, hh, skHole * 2); skWall[0].position.set(SKX - skHole + 0.15, -hh / 2, SKZ);
  skWall[1].scale.set(0.3, hh, skHole * 2); skWall[1].position.set(SKX + skHole - 0.15, -hh / 2, SKZ);
  skWall[2].scale.set(skHole * 2, hh, 0.3); skWall[2].position.set(SKX, -hh / 2, SKZ + skHole - 0.15);
  skWall[3].scale.set(skHole * 2, hh, 0.3); skWall[3].position.set(SKX, -hh / 2, SKZ - skHole + 0.15);
  skWall.forEach(w => { w.visible = skH > 0.05; });
  skFloor.visible = true; skFloor.scale.set(skHole * 2 + 0.4, 1, skHole * 2 + 0.4); skFloor.position.set(SKX, -0.2, SKZ);
  skFloor.material = skCave > 0 ? SKLAVA : (skH > 0.05 ? SKDIRT : SKSTREET);
}
const skEnv = (dark = 0) => env({ x: SKX, z: SKZ, sunC: dark ? '#ffab40' : '#ffe0b2', sunI: dark ? 1.6 : 3.2, hemiI: dark ? 0.8 : 1.15, exp: 1.04, top: dark ? '#3e2723' : '#3f86e0', mid: dark ? '#6d4c41' : '#9cc8f2', bot: dark ? '#ff7043' : '#ffe0b2', fog: dark ? '#5a2710' : '#dbe7f3', fogN: 40, fogF: dark ? 160 : 260, sunOff: [-30, 26, 30] });
function resetC() {
  JT.visible = false; sign.visible = false; CAST.forEach(c => { c.visible = false; }); ALL.forEach(o => { o.visible = false; });
  SKPROPS.forEach(o => { o.visible = false; o.rotation.set(0, 0, 0); }); skRock.forEach(r => { r.visible = false; });
  skHole = 3.0; skH = 0; skCave = 0; skEnv(0); skApply();
}
const skPut = (o, x, z, ry = 0, y = 0) => { o.visible = true; o.position.set(SKX + x, y, SKZ + z); o.rotation.set(0, ry, 0); return o; };
const JK = [-1.2, 0.4], TK = [5.0, 1.6];
const ease2 = x => { x = clamp01(x); return x * x * (3 - 2 * x); };
const skWide = (h = 0) => rig(SKP(1.2, 6.4 + h, 25), SKP(0.4, 3.0 + h * 0.6, 0), 46);
const skJonFace = (h = 0, fov = 36) => rig(SKP(JK[0] + 0.6, 4.8, 9.2), SKP(JK[0], 4.3, JK[1]), fov);
const skTankFace = (h = 0, fov = 32) => rig(SKP(TK[0], h + 3.8, TK[1] + 12.8), SKP(TK[0], h + 3.1, TK[1]), fov);
function skDuo(T, jo, to, jh = 0) { skPut(jon, JK[0], JK[1], 0); animJon(jon, T, jo); skPut(tank, TK[0], TK[1], -0.3, skH); animTank(tank, T, to); }
const skInHand = () => { skBurger.visible = true; skBurger.scale.setScalar(0.9); skBurger.position.copy(SKP(JK[0] + 1.5, 2.7, JK[1] + 1.3)); };

const SHOTSSK = {
  // 1 HOOK: John takes the burger, BOOM, the street rises 1.2 around him
  sk_hook(t, T, d) { const k = ease2((t - d * 0.4) / 0.25); skH = 1.2 * k; skHole = 3.2; skApply(); const took = t > d * 0.3;
    skDuo(T, { expr: took ? 'smug' : 'happy', point: 0, talk: took ? 0 : 1 }, { expr: k > 0.2 ? 'shocked' : 'meh' }); tank.position.y = skH;
    skBalloon.visible = true; skBalloon.position.set(SKX + TK[0] + 1.6, skH + 2.2, SKZ + TK[1] - 0.2);
    if (took) skInHand(); else { skBurger.visible = true; skBurger.scale.setScalar(0.9); skBurger.position.set(SKX - 5.6, 2.6, SKZ + 0.5); }
    return { wide: skWide(), close: skJonFace(0, 38) }; },
  // 2 PROOF: the wrapper → he sinks to the knees
  sk_wrap(t, T, d) { const k = ease2((t - d * 0.55) / 0.3); skH = 1.2 + 0.9 * k; skHole = 3.2; skApply(); skDuo(T, { expr: k > 0.2 ? 'scared' : 'smug', scare: k > 0.2 ? 1 : 0, talk: 1 }, { expr: 'shocked' }); tank.position.y = skH;
    skBalloon.visible = true; skBalloon.position.set(SKX + TK[0] + 1.6, skH + 2.2, SKZ + TK[1] - 0.2);
    const f = clamp01(t / (d * 0.5)); skWrap.visible = true; skWrap.position.set(SKX + JK[0] + 1.2 + f * 2.2, 3.2 - f * 3.2 + skH * (f > 0.9 ? 1 : 0) * 0 + (f >= 1 ? skH : 0), SKZ + JK[1] + 0.8); skWrap.rotation.set(f * 7, 0, f * 5);
    return { wide: skWide(1), close: skJonFace(1, 38) }; },
  // 3 ESCALATION: Tank shows BE NICE, John kicks it, sinks to the waist
  sk_sign(t, T, d) { const k = ease2((t - d * 0.6) / 0.3); skH = 2.1 + 0.8 * k; skHole = 3.2; skApply(); const kick = t > d * 0.55;
    skDuo(T, { expr: kick ? 'smug' : 'meh', kick: kick ? 1 : 0 }, { expr: 'angry', point: 1, talk: 1 }); tank.position.y = skH;
    skSignG.visible = true; skSignG.position.set(SKX + TK[0] - 2.0 - (kick ? (t - d * 0.55) * 14 : 0), skH + 1.6 + (kick ? Math.min(3, (t - d * 0.55) * 9) : 0), SKZ + TK[1] + 1.2); skSignG.rotation.z = kick ? (t - d * 0.55) * 9 : 0;
    return { wide: skWide(2), close: rig(SKP(2.4, skH + 4.6, 13), SKP(2.0, skH + 3.2, 1.0), 40) }; },
  // 4 ROAST
  sk_roast(t, T, d) { skH = 2.9; skHole = 3.2; skApply(); jon.visible = false; skPut(tank, TK[0] - 3.0, TK[1] + 1.0, 0, skH); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(SKP(TK[0] + 1.5, skH + 5.0, 15.5), SKP(TK[0] - 2.4, skH + 4.4, 2), 40) : rig(SKP(TK[0] - 2.5, skH + 5.2, 17.5), SKP(TK[0] - 2.5, skH + 4.4, 2), 40); return { wide: r, close: r }; },
  // 5 SET-PIECE: the whole street drops into a canyon, only his head is left
  sk_canyon(t, T, d) { const k = ease2(t / (d * 0.6)); skH = 2.9 + 1.0 * k; skHole = 3.2 + 5.0 * k; skApply(); skDuo(T, { expr: 'scared', scare: 1, talk: 0 }, { expr: 'shocked' }); tank.position.set(SKX + skHole + 3.0, skH, SKZ + 2.2);
    skBalloon.visible = true; skBalloon.position.set(SKX + skHole + 4.6, skH + 2.2, SKZ + 2.0); skWarn.visible = true; skWarn.position.set(SKX - 0.5, 9.2, SKZ - 2);
    return { wide: rig(SKP(2.5, 9.0, 24), SKP(1.0, 2.8, 0), 48), close: rig(SKP(JK[0] + 0.6, 6.4, 11), SKP(JK[0], 3.6, JK[1]), 38) }; },
  sk_beg(t, T) { skH = 3.9; skHole = 8.2; skApply(); skPut(jon, JK[0], JK[1], 0); animJon(jon, T, { expr: 'sad', talk: 1, scare: 0.5 }); skPut(tank, SKX * 0 + 11.4, 2.2, -0.4, skH); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(SKP(2.5, 7.5, 22), SKP(1.0, 2.8, 0), 48), close: rig(SKP(JK[0] + 0.4, 5.2, 9.2), SKP(JK[0], 4.2, JK[1]), 34) }; },
  // 6 HEART: Tank drops the rope, John grabs it
  sk_rope(t, T, d) { skH = 3.9; skHole = 8.2; skApply(); const k = clamp01(t / (d * 0.6)); skPut(jon, JK[0], JK[1], 0); animJon(jon, T, { expr: k > 0.9 ? 'happy' : 'sad', talk: 0, scare: 0 }); skPut(tank, 4.6, 0.8, -0.5, skH); animTank(tank, T, { expr: 'smug', stand: 0 });
    const top = SKP(4.2, skH + 3.0, 1.0), bot = SKP(JK[0] + 1.7, 3.9 + 3.0 * (1 - k), JK[1] + 1.2);
    const len = top.distanceTo(bot); skRope.visible = true; skRope.scale.set(1, len, 1); skRope.position.copy(top.clone().lerp(bot, 0.5)); skRope.quaternion.setFromUnitVectors(V(0, 1, 0), top.clone().sub(bot).normalize());
    return { wide: rig(SKP(2.0, 7.0, 21), SKP(1.2, 3.8, 0.4), 46), close: rig(SKP(JK[0] + 0.4, 5.2, 9.0), SKP(JK[0], 4.2, JK[1]), 34) }; },
  sk_thanks(t, T) { skH = 3.9; skHole = 8.2; skApply(); skPut(jon, JK[0], JK[1], 0); animJon(jon, T, { expr: 'happy', talk: 1 }); skPut(tank, 4.6, 0.8, -0.5, skH); animTank(tank, T, { expr: 'happy' });
    skRope.visible = true; const top = SKP(4.2, skH + 3.0, 1.0), bot = SKP(JK[0] + 1.7, 3.9, JK[1] + 1.2); skRope.scale.set(1, top.distanceTo(bot), 1); skRope.position.copy(top.clone().lerp(bot, 0.5)); skRope.quaternion.setFromUnitVectors(V(0, 1, 0), top.clone().sub(bot).normalize());
    return { wide: skJonFace(0, 38), close: skJonFace(0, 32) }; },
  // 7 TWIST: John steals the bone
  sk_bone(t, T, d) { skH = 3.9; skHole = 8.2; skApply(); const k = clamp01(t / (d * 0.5)); skPut(jon, JK[0], JK[1], 0); animJon(jon, T, { expr: k > 0.5 ? 'smug' : 'happy', point: 0 }); skPut(tank, 4.6, 0.8, -0.5, skH); animTank(tank, T, { expr: k > 0.7 ? 'shocked' : 'smug' });
    skBone.visible = true; skBone.position.copy(k < 0.5 ? SKP(4.2, skH + 2.6, 1.6) : SKP(JK[0] + 0.9, 3.4, JK[1] + 1.4)); skBone.rotation.z = 0.5;
    return { wide: rig(SKP(1.8, 7.0, 21), SKP(1.6, 3.8, 0.6), 46), close: rig(SKP(1.8, 5.2, 12.5), SKP(1.6, 3.8, 1.0), 40) }; },
  // 8 SET-PIECE: the town drops into a lava cave, Tank floats away on the balloon
  sk_lava(t, T, d) { const k = ease2(t / (d * 0.8)); skCave = 1; skHole = 24; skH = 3.9 + k * 16; skEnv(1); skApply(); skLavaPlane.visible = true; skLavaPlane.position.set(SKX, -5.0 + k * 1.5, SKZ); skRock.forEach(r => { r.visible = true; r.position.y = 6; });
    skPut(jon, 0, 0, 0); animJon(jon, T, { expr: 'scared', scare: 1, talk: 1 }); skPut(tank, 3.4, 1.0, -0.3, 0.0 + k * 9.0 + 0.2); animTank(tank, T, { expr: 'smug' });
    skBalloon.visible = true; skBalloon.position.set(SKX + 3.4, 0.2 + k * 9.0 + 2.4, SKZ + 1.0);
    return { wide: rig(SKP(0.6, 6.5 + k * 3, 20), SKP(1.6, 4.0 + k * 4, 0), 52), close: rig(SKP(1.6, 6.0 + k * 3, 13), SKP(1.7, 4.4 + k * 4, 0.5), 46) }; },
  sk_hot(t, T) { skCave = 1; skHole = 24; skH = 19.9; skEnv(1); skApply(); skLavaPlane.visible = true; skLavaPlane.position.set(SKX, -3.5, SKZ); skRock.forEach(r => { r.visible = true; r.position.y = 6; });
    skPut(jon, 0, 0, 0); animJon(jon, T, { expr: 'scared', scare: 1, talk: 1 }); skPut(tank, 3.4, 1.0, -0.3, 9.2); animTank(tank, T, { expr: 'laugh', laugh: 1 }); skBalloon.visible = true; skBalloon.position.set(SKX + 3.4, 11.6, SKZ + 1.0);
    return { wide: rig(SKP(0.6, 6.5, 14), SKP(0.5, 4.2, 0.5), 38), close: rig(SKP(0.6, 5.4, 9.5), SKP(0.1, 4.5, 0.5), 32) }; },
  // 9 BUTTON (loops to the start): John pops out and grabs another burger
  sk_end(t, T, d) { const k = ease2(t / (d * 0.5)); skH = 1.2; skHole = 3.2; skApply(); skPut(jon, JK[0], JK[1], 0); animJon(jon, T, { expr: t > d * 0.35 ? 'smug' : 'scared', scare: t > d * 0.35 ? 0 : 1 }); skPut(tank, TK[0], TK[1], -0.3, skH); animTank(tank, T, { expr: 'angry', talk: 1, point: 1 });
    skBalloon.visible = true; skBalloon.position.set(SKX + TK[0] + 1.6, skH + 2.2, SKZ + TK[1] - 0.2);
    skBurger.visible = true; skBurger.scale.setScalar(0.7); { const g = clamp01((t - d * 0.15) / (d * 0.2)); skBurger.position.copy(SKP(-5.6, skH + 2.6, 0.5).lerp(SKP(JK[0] + 1.6, 2.9, JK[1] + 1.2), g)); }
    const r = rig(SKP(1.9, 6.8, 23), SKP(1.9, 3.8, 0.8), 46); return { wide: r, close: r }; },
};
